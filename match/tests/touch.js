// Appended to client.js in a temporary test bundle only.
window.testWindows = () => {
  const assert = (b, msg) => {
    if (!b) throw Error(msg);
  };
  const stats = {};
  const go = (test) => {
    setup();
    server = owner = 1;
    if (test === "set") toss(1, at(1, 3), 1);
    else {
      let s = test === "block" ? -1 : 1;
      owner = s;
      ball.position.set(s * 0.5, 2.1, s * 1.3);
      lift(s, at(s, 1), 1, 0.8, false);
    }
    render();
  };
  $("lobby").hidden = true;
  inDraft = paused = training = stop = false;
  four = true;
  attackMode = 1;
  control = 2;
  for (const name of ["set", "spike", "block"]) {
    const lane = { set: "passLane", spike: "aimLane", block: "wallLane" }[name];
    for (const kind of ["normal", "retap", "soft", "change", "manual"]) {
      go(name);
      thumbChoose(lane, 1);
      if (kind !== "manual") tapAction(kind === "soft");
      if (kind === "change") thumbChoose(lane, 2);
      const win = timingWindow(me);
      let first = 0,
        last = 0,
        ms = 0,
        applied = false;
      while (rem > 0.012) {
        if (rem <= win.open && rem >= win.close) {
          if (!first) first = ms;
          if (
            !applied &&
            rem < win.open - 0.02 &&
            ["retap", "manual"].includes(kind)
          ) {
            tapAction(false);
            applied = true;
          }
          last = ms;
        }
        commitTouch();
        step(0.001 * 0.76 * rallyRate());
        ms++;
      }
      const cmd = name === "block" ? defense : queue;
      assert(cmd, name + kind + " missing action");
      assert(!!cmd.soft === (kind === "soft"), name + kind + " wrong action");
      assert(
        !!cmd.reserved === !["retap", "manual"].includes(kind),
        name + kind + " wrong booking",
      );
      if (cmd.reserved) assert(cmd.q < 0.89, name + kind + " unbalanced");
      else assert(cmd.q > 0.8, name + kind + " perfect input");
      if (kind === "change") {
        if (name === "set") assert(cmd.x === 1, "set changed");
        if (name === "spike")
          assert(cmd.aim.x === laneAim(2, 1).x, "spike changed");
        if (name === "block")
          assert(wall.choice === 2 && wall.coverer, "wall or cover wrong");
      }
      stats[name] = [last - first + 1, ms];
      stats.passed = (stats.passed || 0) + 1;
    }
  }
  go("spike");
  tapAction(true);
  go("set");
  assert(!pendingTouch, "booking survived phase change");
  return stats;
};
window.netLab = () => {
  const out = [];
  for (const role of [1, -1]) {
    me = role;
    beginMatch([
      [5, 7, 0, 18],
      [17, 13, 6, 16],
    ]);
    clearInterval(pump);
    game.tick = 60;
    game.sent = 60;
    $("curtain").hidden = true;
    for (const kind of ["set", "spike", "block"]) {
      for (const cmd of ["early", "switch", "retap"]) {
        setup();
        server = owner = role;
        control = 2;
        attackMode = 1;
        if (kind === "set") toss(role, at(role, 3), 1);
        else {
          let s = kind === "block" ? -role : role;
          owner = s;
          ball.position.set(s * 0.5, 2.1, s * 1.3);
          lift(s, at(s, 1), 1, 0.8, false);
        }
        render();
        const window = timingWindow(role);
        const lane = { set: "passLane", spike: "aimLane", block: "wallLane" }[
          kind
        ];
        thumbChoose(lane, 1);
        tapAction(false);
        if (!pendingTouch) throw Error("not reserved " + kind + " " + role);
        if (cmd === "switch") {
          tapAction(true);
          thumbChoose(lane, 2);
        }
        const buffer = [];
        let secondTap = false,
          received = false,
          lead = 0;
        for (let i = 0; i < 160 && rem > 0.013; i++) {
          if (cmd === "retap" && rem <= window.open && !secondTap) {
            tapAction(false);
            secondTap = true;
          }
          const send = frame();
          buffer.push(send);
          const blank = [0, 0, 0, 0, 0, 0, 0, 0, stage, 0, 0];
          const input = buffer.length > 3 ? buffer.shift() : blank;
          stepping = true;
          runBoth(...(role === 1 ? [input, blank] : [blank, input]));
          if (input[3]) {
            received = true;
            lead = rem;
          }
          for (let k = 0; k < 5 && rem > 0.013; k++) step(0.0076 * rallyRate());
          stepping = false;
        }
        const z = kind === "block" ? defense : queue;
        if (
          !received ||
          !z ||
          !!z.reserved !== (cmd !== "retap") ||
          !!z.soft !== (cmd === "switch")
        )
          throw Error("command " + JSON.stringify([role, kind, cmd, z]));
        if (
          cmd === "switch" &&
          ((kind === "set" && z.x !== 1) ||
            (kind === "spike" && z.aim.x !== laneAim(2, role).x) ||
            (kind === "block" && wall.choice !== 2))
        )
          throw Error("wrong change " + role + " " + kind);
        out.push([kind, cmd, z.q, lead]);
      }
    }
  }
  return { passes: out.length, minimumLead: Math.min(...out.map((r) => r[3])) };
};
window.verifyOnline = () => {
  let stats = {};
  const digest = [];
  for (let role of [1, -1]) {
    me = role;
    beginMatch([
      [5, 7, 0, 18],
      [17, 13, 6, 16],
    ]);
    clearInterval(pump);
    game.tick = 60;
    let phases = [],
      prev = "",
      hits = 0;
    for (let i = 0; i < 5000 && !game.finished; i++) {
      const packets = [1, -1].map((s) => {
        let x = 0,
          z = 0,
          a = 0,
          w = 0,
          tx = 0,
          tz = 0,
          pick = 0;
        if (s === owner) {
          if (phase === "serve" && i % 21 === 19) {
            a = 1;
            tx = 85;
            tz = -s * 619;
          }
          if (["hit", "set", "dig"].includes(phase)) {
            const pt = receiverGoal(actor);
            x = cl((pt.x - actor.x) * 2, -1, 1);
            z = cl((pt.z - actor.z) * 2, -1, 1);
            if (rem < 0.21 && !queue) {
              a = 1;
              if (phase === "set") pick = 2;
              if (phase === "hit") {
                tx = -Math.sign(flight.to.x) * 344;
                tz = -s * 572;
                hits++;
              }
            }
          }
        } else if (phase === "hit") {
          w = hits % 3 === 0 ? 1 : 2;
          if (rem < 0.18 && !defense) a = 1;
        }
        return [
          i,
          Math.round(x * 100),
          Math.round(z * 100),
          a,
          w,
          tx,
          tz,
          pick,
          stage,
          i % 2,
          phase === "serve"
            ? 851
            : phase === "hit" || phase === "set"
              ? 221
              : 0,
        ];
      });
      if (phase === "serve") serveMeter = me > 0 ? 0.02 : 0.97;
      stepping = true;
      runBoth(...packets);
      for (let k = 0; k < 5 && !game.finished; k++) step(0.0076 * rallyRate());
      stepping = false;
      if (phase !== prev) {
        prev = phase;
        phases.push([i, phase, owner, actor.n, ...scores]);
        stats[phase] = (stats[phase] || 0) + 1;
      }
    }
    digest.push(JSON.stringify(phases));
  }
  return { same: digest[0] === digest[1], stats };
};
