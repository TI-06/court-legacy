const fail = (status, msg) =>
  new Response(msg, { status, headers: { "Cache-Control": "no-store" } });
export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (url.pathname === "/live/version")
      return Response.json({ game: "court-legacy", version: 13, team: 4 });
    if (!/^\/live\/(create|[1-9]\d{5})$/.test(url.pathname))
      return fail(404, "Not found");
    if (req.headers.get("Upgrade")?.toLowerCase() !== "websocket")
      return fail(426, "WebSocket required");
    if (req.headers.get("Origin") !== url.origin)
      return fail(403, "Wrong origin");
    const create = url.pathname.endsWith("/create");
    // Only the upgrading player presents the private seat key. Keep it out of URLs.
    const protocols = (req.headers.get("Sec-WebSocket-Protocol") || "")
      .split(",")
      .map((v) => v.trim());
    const resume = protocols.includes("court-v5");
    const key = protocols
      .find((p) => /^seat\.[0-9a-f-]{36}$/.test(p))
      ?.slice(5);
    if (resume && (!key || create)) return fail(400, "Missing seat");
    const version = Number(url.searchParams.get("v") || 1);
    if (![1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].includes(version))
      return fail(409, "Version mismatch");
    for (let i = 0; i < 5; i++) {
      const num = create
        ? String(
            100000 + (crypto.getRandomValues(new Uint32Array(1))[0] % 900000),
          )
        : url.pathname.slice(-6);
      const stub = env.COURTS.get(env.COURTS.idFromName("duel1:" + num));
      const r = await stub.fetch(
        "https://room/" + num + (create ? "/host" : "/guest"),
        {
          headers: {
            Upgrade: "websocket",
            "X-Match-Version": String(version),
            "X-Resume": resume ? key : "",
          },
        },
      );
      if (!create || r.status !== 409) return r;
    }
    return fail(503, "Try again");
  },
};
const tell = (ws, x) => {
  if (ws.readyState === 1) ws.send(JSON.stringify(x));
};
const team = (x) =>
  Array.isArray(x) &&
  x.length === 4 &&
  new Set(x).size === 4 &&
  x.every((k) => Number.isInteger(k) && k >= 0 && k < 20);
function valid(x) {
  if (!Array.isArray(x) || x.length !== 11 || !x.every(Number.isInteger))
    return false;
  const [t, dx, dz, a, b, x1, z1, p, stage, phase, stamp] = x;
  return (
    t >= 0 &&
    t < 80000 &&
    Math.abs(dx) <= 100 &&
    Math.abs(dz) <= 100 &&
    a >= 0 &&
    a < 3 &&
    b >= 0 &&
    b < 3 &&
    Math.abs(x1) <= 550 &&
    Math.abs(z1) <= 1100 &&
    p >= 0 &&
    p <= 3 &&
    stage >= 0 &&
    stage < 10000 &&
    phase >= 0 &&
    phase <= 5 &&
    Math.abs(stamp) < 2147483649
  );
}
export class MatchRoom {
  constructor(ctx) {
    this.ctx = ctx;
    this.limits = new Map();
  }
  players() {
    return this.ctx
      .getWebSockets()
      .filter((w) => w.readyState === 1 && !w.deserializeAttachment()?.gone)
      .sort(
        (a, b) =>
          a.deserializeAttachment().slot - b.deserializeAttachment().slot,
      );
  }
  async fetch(req) {
    const saved = await this.ctx.storage.get("match");
    const [, num, role] = new URL(req.url).pathname.split("/"),
      host = role === "host",
      socks = this.players();
    const version = Number(req.headers.get("X-Match-Version")) || 1;
    if (host && (socks.length || saved)) return fail(409, "Occupied");
    const [client, w] = Object.values(new WebSocketPair());
    const key = req.headers.get("X-Resume");
    const reply = () =>
      new Response(null, {
        status: 101,
        webSocket: client,
        headers: key ? { "Sec-WebSocket-Protocol": "court-v5" } : {},
      });
    if (key) {
      const now = Date.now();
      const slot = saved?.seats.findIndex((a) => a.key === key) ?? -1;
      if (
        slot < 0 ||
        version < 5 ||
        saved.seats[slot].version !== version ||
        now > saved.expires ||
        now > saved.until
      ) {
        w.accept();
        tell(w, { type: "error", why: "timeout" });
        w.close(1000, "Expired");
        return reply();
      }
      // A half-open mobile socket can linger after the device changes networks.
      for (const old of socks)
        if (old.deserializeAttachment().slot === slot) {
          old.serializeAttachment({ gone: true });
          old.close(1000, "Replaced");
          this.limits.delete(old);
        }
      this.ctx.acceptWebSocket(w);
      w.serializeAttachment(saved.seats[slot]);
      const peers = this.players();
      if (peers.length === 2) {
        saved.until = saved.expires;
        await this.ctx.storage.put("match", saved);
        await this.ctx.storage.setAlarm(saved.expires);
        for (const o of peers) tell(o, { type: "resumed" });
      } else {
        saved.until = Math.min(saved.until, now + 20000);
        await this.ctx.storage.put("match", saved);
        await this.ctx.storage.setAlarm(saved.until);
        tell(w, { type: "hold", ms: saved.until - now });
      }
      return reply();
    }
    // An old cached client must never run a different clock from its opponent.
    const mismatch =
      !host &&
      socks.length === 1 &&
      (socks[0].deserializeAttachment().version ?? 1) !== version;
    if (
      !host &&
      (saved ||
        mismatch ||
        socks.length !== 1 ||
        socks[0].deserializeAttachment().slot !== 0 ||
        socks[0].deserializeAttachment().started)
    ) {
      w.accept();
      tell(w, {
        type: "error",
        why: mismatch ? "revision" : saved || socks.length ? "full" : "missing",
      });
      w.close(1000, "Unavailable");
      return reply();
    }
    this.ctx.acceptWebSocket(w);
    w.serializeAttachment({
      version,
      slot: host ? 0 : 1,
      team: null,
      started: false,
      done: false,
    });
    tell(w, { type: "hello", num, slot: host ? 0 : 1 });
    this.status();
    if (host) await this.ctx.storage.setAlarm(Date.now() + 15 * 60000);
    return reply();
  }
  status() {
    const sockets = this.players();
    for (const w of sockets)
      tell(w, {
        type: "lobby",
        ready: sockets.map((o) => !!o.deserializeAttachment().team),
      });
  }
  async closeAll(why) {
    for (const w of this.players()) {
      w.serializeAttachment({ gone: true });
      tell(w, { type: "error", why });
      w.close(1000, why);
    }
    this.limits.clear();
    await this.ctx.storage.delete("match");
    await this.ctx.storage.deleteAlarm();
  }
  async alarm() {
    const saved = await this.ctx.storage.get("match");
    if (saved && saved.until > Date.now())
      return this.ctx.storage.setAlarm(saved.until);
    await this.closeAll(
      saved && saved.until < saved.expires ? "timeout" : "expired",
    );
  }
  webSocketError(w) {
    return this.webSocketClose(w, 1006);
  }
  async webSocketClose(w, code) {
    this.limits.delete(w);
    const a = w.deserializeAttachment();
    if (!a || a.gone) return;
    w.serializeAttachment({ ...a, gone: true });
    const rest = this.players().filter((o) => o !== w);
    if (a.started && a.key) {
      if (w.readyState < 2) w.close(1000, "Dropped");
      if (code === 4000 || code === 1008) return this.closeAll("left");
      const saved = await this.ctx.storage.get("match");
      if (!saved || saved.seats[a.slot].key !== a.key) return;
      if (this.players().some((o) => o.deserializeAttachment().slot === a.slot))
        return;
      const now = Date.now();
      saved.until = Math.min(saved.until, now + 20000);
      await this.ctx.storage.put("match", saved);
      await this.ctx.storage.setAlarm(saved.until);
      for (const o of rest) tell(o, { type: "hold", ms: saved.until - now });
      return;
    }
    if (a.started || a.slot === 0) {
      for (const o of rest) {
        tell(o, { type: "error", why: "left" });
        o.close(1000, "left");
      }
    } else if (rest.length)
      tell(rest[0], {
        type: "lobby",
        ready: [!!rest[0].deserializeAttachment().team],
      });
    if (w.readyState < 2) w.close(1000, "left");
  }
  async webSocketMessage(w, data) {
    const now = Date.now();
    let limit = this.limits.get(w);
    if (!limit || limit.time + 1000 <= now) {
      limit = { time: now, n: 0 };
      this.limits.set(w, limit);
    }
    if (++limit.n > 70 || typeof data !== "string" || data.length > 256) {
      w.close(1008, "Invalid");
      return;
    }
    let x;
    try {
      x = JSON.parse(data);
    } catch {
      return;
    }
    const me = w.deserializeAttachment();
    if (!me || me.gone) return;
    const socks = this.players(),
      other = socks.find((o) => o !== w);
    if (x?.type === "leave" && me.started) return this.closeAll("left");
    if (me.started) {
      if (!other) return;
      if (valid(x)) {
        other.send(data);
        return;
      }
      if (x?.type === "end") {
        me.done = true;
        w.serializeAttachment(me);
        if (other.deserializeAttachment().done) {
          for (const o of socks) {
            o.serializeAttachment({
              ...o.deserializeAttachment(),
              started: false,
              key: null,
              done: false,
              team: null,
            });
            tell(o, { type: "finished" });
          }
          if (me.key) await this.ctx.storage.delete("match");
          await this.ctx.storage.setAlarm(now + 15 * 60000);
        }
      }
      return;
    }
    if (x?.type !== "ready" || (x.team !== null && !team(x.team))) return;
    me.team = x.team;
    w.serializeAttachment(me);
    const teams = socks.map((o) => o.deserializeAttachment().team);
    if (teams.length === 2 && teams.every(team)) {
      const expires = now + 45 * 60000;
      const seats = socks.map((o) => ({
        ...o.deserializeAttachment(),
        started: true,
        key: me.version >= 5 ? crypto.randomUUID() : null,
      }));
      if (me.version >= 5)
        await this.ctx.storage.put("match", { seats, expires, until: expires });
      socks.forEach((o, i) => {
        o.serializeAttachment(seats[i]);
        tell(o, { type: "start", teams, key: seats[i].key });
      });
      await this.ctx.storage.setAlarm(expires);
    } else this.status();
  }
}
