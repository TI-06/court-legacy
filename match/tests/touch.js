// Appended to client.js in a temporary test bundle only.
window.testWindows = () => {
  const assert = (b, msg) => {
    if (!b) throw Error(msg);
  };
  const stats = {};
  const go = (test) => {
    setup();
    server = owner = 1;
    if (test === "dig") incoming(1, 2, 5, 0.96, 0.86);
    else if (test === "set") toss(1, at(1, 3), 1);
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
  for (const name of ["dig", "set", "spike", "block"]) {
    const lane = { set: "passLane", spike: "aimLane", block: "wallLane" }[name];
    for (const kind of [
      "normal",
      "retap",
      "soft",
      "change",
      "manual",
      "late",
      "tooLate",
    ]) {
      go(name);
      if (lane) thumbChoose(lane, 1);
      if (kind !== "manual") tapAction(kind === "soft");
      if (kind === "change") if (lane) thumbChoose(lane, 2);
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
        if (!applied && kind === "late" && rem <= win.close + 0.004) {
          if (!(name === "block" ? defense : queue)?.reserved)
            throw Error("expected active reservation");
          tapAction(true);
          applied = true;
        }
        if (!applied && kind === "tooLate" && rem < win.close - 0.004) {
          tapAction(true);
          applied = true;
        }
        commitTouch();
        step(0.001 * 0.76 * rallyRate());
        ms++;
      }
      const cmd = name === "block" ? defense : queue;
      assert(cmd, name + kind + " missing action");
      assert(
        !!cmd.soft === (kind === "soft" || kind === "late"),
        name + kind + " wrong action",
      );
      assert(
        !!cmd.reserved === !["retap", "manual", "late"].includes(kind),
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
    for (const kind of ["dig", "set", "spike", "block"]) {
      for (const cmd of ["early", "switch", "retap", "late"]) {
        setup();
        server = owner = role;
        control = 2;
        attackMode = 1;
        if (kind === "dig") incoming(role, 2 * role, 5 * role, 0.96, 0.86);
        else if (kind === "set") toss(role, at(role, 3), 1);
        else {
          let s = kind === "block" ? -role : role;
          owner = s;
          ball.position.set(s * 0.5, 2.1, s * 1.3);
          lift(s, at(s, 1), 1, 0.8, false);
        }
        render();
        const window = bounds(timingWindow(role));
        const lane = { set: "passLane", spike: "aimLane", block: "wallLane" }[
          kind
        ];
        if (lane) thumbChoose(lane, 1);
        tapAction(false);
        if (!pendingTouch) throw Error("not reserved " + kind + " " + role);
        if (cmd === "switch") {
          tapAction(true);
          if (lane) thumbChoose(lane, 2);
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
          if (cmd === "late" && !secondTap && rem < window.close + 0.029) {
            if (rem < window.close) throw Error("missed window");
            tapAction(true);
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
          !!z.reserved !== (cmd !== "retap" && cmd !== "late") ||
          !!z.soft !== (cmd === "switch" || cmd === "late")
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
              if (phase === "set") pick = hits % 3 === 0 ? 3 : 2;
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
        if (phase === "hit" && flight.back && actor.n === 3)
          stats.pipe = (stats.pipe || 0) + 1;
      }
    }
    digest.push(JSON.stringify(phases));
  }
  return { same: digest[0] === digest[1], stats };
};
window.sample = () => {
  let seed = 731;
  Math.random = () =>
    (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const report = {};
  inDraft = false;
  training = false;
  paused = stop = false;
  control = 1;
  for (const n of [1, 2, 3])
    for (const safe of [true, false]) {
      const events = {};
      for (let k = 0; k < 12; k++) {
        clearReads();
        scores = [0, 0];
        server = 1;
        setup();
        step(0);
        servePick = n;
        aimed = { x: (n - 2) * 3.06, z: -7.13 };
        serveElapsed = 1;
        serveMeter = 0.85;
        play(safe);
        let result = "unresolved";
        for (let i = 0; i < 1300; i++) {
          if (phase === "point") {
            result = $("flash").textContent.split("　").at(-1);
            break;
          }
          if (phase === "dig" && owner === 1) {
            result = "返球";
            break;
          }
          if (phase === "hit" && owner === -1) {
            result = "相手の攻撃";
            break;
          }
          step(0.01);
        }
        events[result] = (events[result] || 0) + 1;
      }
      report[n + ":" + safe] = events;
    }
  return report;
};
window.stickDig = () => {
  const out = [];
  inDraft = paused = training = stop = false;
  control = 1;
  for (const moving of [false, true]) {
    server = -1;
    setup();
    ball.position.set(0, 2.8, -8);
    incoming(1, 1.7, 5.6, 1, 0.88);
    const p = actor,
      initial = dist(p, p.tx, p.tz);
    tapAction(false);
    while (phase === "dig") {
      const dx = p.tx - p.x,
        dz = p.tz - p.z;
      if (moving && rem < 0.76 && Math.hypot(dx, dz) > 0.09) {
        const f = 1 / Math.hypot(dx, dz);
        stick.x = (high ? dx : -dz) * f;
        stick.z = (high ? dz : dx) * f;
      } else stick.x = stick.z = 0;
      commitTouch();
      step(0.008);
    }
    out.push([initial, phase]);
    if (initial < 1.2 || phase !== (moving ? "set" : "fall"))
      throw Error(JSON.stringify(out));
  }
  return out;
};
window.checkMotion = () => {
  inDraft = paused = stop = training = false;
  $("lobby").hidden = true;
  server = 1;
  setup();
  step(0.01);
  const first = at(1, 0),
    f = at(-1, 0);
  let min = 9;
  for (const p of people) if (p.r.visible) animate(p, "", 2);
  point(1, "スパイク決定");
  let won = 0,
    lost = 0;
  for (let i = 0; i < 180; i++) {
    step(0.01);
    for (const p of people)
      if (p.r.visible) {
        pose(p);
        protectNet(p);
        p.r.updateMatrixWorld(true);
        p.r.traverse((o) => {
          if (!o.matrixWorld.elements.every(Number.isFinite))
            throw Error("invalid pose");
        });
        const h = V(0, 0.738, -0.031)
          .applyQuaternion(p.body.quaternion)
          .multiply(p.r.scale)
          .applyQuaternion(p.r.quaternion);
        min = Math.min(min, (p.r.position.z + h.z) * p.s - 0.29 * p.height);
      }
    won = Math.max(won, ...first.arms.map((a) => a.arm.rotation.x));
    lost = Math.min(lost, f.body.rotation.x);
  }
  function setTime(id, quick) {
    lineups[0][1] = id;
    setup();
    const p = at(1, 1);
    ball.position.set(0.5, 2.1, 1.3);
    lift(1, p, 1, 0.9, quick);
    return dur;
  }
  const normal = setTime(8, false),
    highBall = setTime(1, false),
    fast = setTime(3, true),
    usual = setTime(8, true);
  if (
    highBall - normal < 0.2 ||
    usual - fast < 0.14 ||
    min < 0.058 ||
    won < 1.8 ||
    lost > -0.31
  )
    throw Error(
      JSON.stringify({ highBall, normal, fast, usual, min, won, lost }),
    );
  return { won, lost, normal, highBall, usual, fast };
};

window.testPicture = () => {
  const assert = (ok, msg) => {
    if (!ok) throw Error(msg);
  };
  const width = () => $("court").width;
  const pick = (m) => {
    document.querySelector('[data-grade="' + m + '"]').click();
    assert(localStorage.getItem("court.picture") === m, "choice");
    return width();
  };
  let low = pick("light"),
    auto = pick("auto"),
    highRes = pick("high");
  assert(low < auto && auto < highRes, "different size");
  pick("auto");
  inDraft = paused = training = stop = false;
  let t = performance.now() + 2000;
  for (let i = 0; i < 180; i++) performanceControl(40, (t += 40));
  const floor = width();
  assert(floor >= innerWidth && floor < auto, "floor");
  for (let i = 0; i < 640; i++) performanceControl(16, (t += 16));
  assert(width() === auto, "restore");
  return { low, auto, highRes, floor };
};

window.coverAndPipe = () => {
  inDraft = paused = training = stop = trio = focus = false;
  four = true;
  $("lobby").hidden = true;
  const check = (ok, reason) => {
    if (!ok) throw Error(reason);
  };
  control = 2;
  server = -1;
  setup();
  step(0.01);
  ball.position.set(0, 2.7, -8);
  incoming(1, 0, 6.46, 1.2, 0.76);
  while (rem > 0.05) step(0.005);
  const team = side(1);
  for (const p of team) {
    pose(p);
    protectNet(p);
    p.r.updateMatrixWorld(true);
  }
  check(
    team.filter((p) => p.contact?.kind === "dig" && touchPose(p)?.weight > 0.05)
      .length === 1,
    "receiver count",
  );
  const setter = team.find((a) => a.role === "setter"),
    wing = team.find((a) => a.role === "approach"),
    backup = team.find((a) => a.role === "backup");
  const hands = (p) =>
    p.arms[0].hand
      .getWorldPosition(V())
      .distanceTo(p.arms[1].hand.getWorldPosition(V()));
  check(hands(actor) < 0.26 && hands(backup) > 0.6, "platform");
  check(
    setter.prepare > 0.85 && setter.r.position.y - actor.r.position.y > 0.19,
    "setter readiness",
  );
  check(
    wing.opening > 0.85 && wing.arms[0].arm.rotation.x < -0.16,
    "wing approach",
  );
  check(backup.covering > 0.9, "cover readiness");
  server = 1;
  for (const isQuick of [false, true]) {
    setup();
    step(0.01);
    toss(1, at(1, 3), 1);
    render();
    const opt = $("passLane").children[2],
      rect = opt.getBoundingClientRect();
    check(
      !opt.hidden &&
        rect.width >= 44 &&
        rect.height >= 36 &&
        document.elementFromPoint(
          rect.x + rect.width / 2,
          rect.y + rect.height / 2,
        ) === opt,
      "tap target",
    );
    thumbChoose("passLane", 1);
    tapAction(isQuick);
    thumbChoose("passLane", 3);
    for (let k = 0; k < 400 && phase === "set"; k++) {
      commitTouch();
      step(0.005);
    }
    check(
      phase === "hit" &&
        actor.n === 3 &&
        flight.back &&
        flight.quick === isQuick,
      "reserved back set",
    );
    while (rem > 0.396) step(0.005);
    check(actor.z > 3.14, "takeoff behind line");
    while (rem > 0.006) step(0.005);
    for (let i = 1; i <= 3; i++) {
      const path = attackPath(1, 1, false, laneAim(i, 1), 0, 0.9);
      check(
        !path.netFault && !path.antenna && path.margin <= 0,
        "back shot " + i,
      );
    }
  }
  return "pass / setter / approach / cover, regular + quick back attack, three lanes";
};

window.swipeLab = () => {
  let checks = 0;
  function ok(condition, name) {
    if (!condition) throw Error(name);
    checks++;
  }
  $("lobby").hidden = true;
  inDraft = paused = training = stop = high = false;
  four = true;
  server = 1;
  clearReads();
  setup();
  const action = $("action");
  const emit = (event, dx = 0, dy = 0, el = action) => {
    el.setPointerCapture = () => {};
    el.dispatchEvent(
      new PointerEvent("pointer" + event, {
        pointerType: "touch",
        pointerId: 9,
        clientX: 770 + dx,
        clientY: 323 + dy,
        cancelable: true,
      }),
    );
  };
  const hit = (s = 1) => {
    setup();
    owner = s;
    ball.position.set(0.5 * s, 2.1, s * 1.3);
    lift(s, at(s, 1), 1, 0.8, false);
  };
  const reserve = () => {
    rem = 0.189;
    commitTouch();
  };
  selectControls("swipe", false);
  ok(gestureMode(), "swipe selected");
  render();
  ok($("serveLane").hidden, "no overlap with buttons");
  emit("down");
  emit("move", 0, -37);
  for (let i = 0; i < 60; i++) step(0.01);
  ok(aimed.x < -2 && !serveMeter && !serveElapsed, "held serve");
  emit("up", 0, -37);
  step(0.01);
  ok(serveElapsed > 0 && serveWaiting(), "release starts grace period");
  emit("down");
  emit("up");
  ok(phase === "serve", "no premature serve");
  for (let i = 0; i < 116; i++) step(0.01);
  const before = serveMeter;
  emit("down");
  step(0.01);
  emit("up");
  ok(
    phase === "throw" && move.x < 0 && move.meter === before,
    "serve press time",
  );
  for (const [x, y, n] of [
    [0, -30, 1],
    [0, 30, 2],
    [-27, 1, 3],
  ]) {
    setup();
    toss(1, at(1, 3), 1);
    emit("down");
    emit("move", x, y);
    emit("up", x, y);
    reserve();
    ok(
      queue?.reserved && passPick === n && queue.back === (n === 3),
      "set " + n,
    );
  }
  for (const [y, n] of [
    [-30, 1],
    [30, 2],
  ]) {
    hit(-1);
    emit("down");
    emit("move", 0, y);
    emit("up", 0, y);
    reserve();
    ok(defense?.reserved && wall.choice === n && wall.coverer, "block " + n);
  }
  hit();
  stick = { x: 1, z: 1 };
  emit("down");
  emit("move", 0, -35);
  reserve();
  ok(!queue && pendingForBall(), "held shot is editable until impact");
  emit("move", 0, 32);
  rem = 0.01;
  commitTouch();
  ok(queue?.reserved && queue.aim.x > 0, "held shot beats movement");
  setup();
  emit("up", 0, -35);
  ok(!aimed && !pendingTouch, "old finger ignored");
  hit();
  emit("down");
  emit("up", 0, 30);
  rem = 0.275;
  emit("down");
  rem = 0.18;
  commitTouch();
  ok(!queue, "re-tap supersedes reservation");
  emit("up");
  ok(
    queue?.q === 1 && !queue.reserved && queue.aim.x > 0,
    "keeps aim and hot press",
  );

  const firstTiming = queue.timing;
  rem = 0.146;
  emit("down");
  emit("move", 0, -33);
  emit("cancel");
  ok(queue.aim.x > 0 && aimed.x > 0, "lost capture preserves first shot");
  emit("down");
  emit("up", 0, -33);
  ok(
    queue.aim.x < 0 && queue.timing === firstTiming && queue.q === 1,
    "retarget without regrading",
  );
  emit("down", 0, 0, $("alt"));
  emit("up", 0, 36, $("alt"));
  ok(!queue.soft && queue.aim.x < 0, "no accidental tip after confirmed spike");
  rem = 0.009;
  emit("down");
  emit("up", 0, 30);
  ok(queue.aim.x < 0, "direction stays locked at contact");
  hit();
  emit("down");
  emit("move", 0, 32);
  emit("cancel");
  ok(!aimed && !pendingTouch, "cancel");
  hit();
  emit("down", 0, 0, $("alt"));
  emit("up", 0, -25, $("alt"));
  reserve();
  ok(queue.soft && queue.aim.x < 0 && Math.abs(queue.aim.z) < 4, "tip");
  setup();
  emit("down");
  emit("up");
  ok(aimed.x === 0, "neutral tap");
  const order = [actor.n];
  for (const s of [1, -1, -1, 1, -1, 1]) {
    point(s, "test");
    setup();
    order.push(actor.n);
  }
  ok(order.join() === "2,2,2,2,3,3,0", "side out " + order);
  $("toggleControls").click();
  render();
  ok(
    !gestureMode() &&
      localStorage.getItem("court.controls") === "buttons" &&
      !$("serveLane").hidden,
    "button mode",
  );
  $("toggleControls").click();
  render();
  ok(dualMode() && $("serveLane").hidden, "dual restored");
  $("toggleControls").click();
  ok(inputMode === "swipe", "swipe restored");
  return { checks, order };
};

// Real pointer handlers with the simulation clock under test control.
window.courseLab = () => {
  const check = (x, msg) => {
    if (!x) throw Error(msg);
  };
  const el = $("action");
  el.setPointerCapture = () => {};
  const fire = (kind, dy = 0, offset = 0, dx = 0) => {
    el.dispatchEvent(
      new PointerEvent("pointer" + kind, {
        pointerType: "touch",
        pointerId: 42,
        clientX: 764 + dx,
        clientY: 321 + offset + dy,
        cancelable: true,
      }),
    );
  };
  selectControls("swipe");
  $("lobby").hidden = true;
  inDraft = paused = training = stop = high = false;
  four = true;
  function up(s) {
    server = s;
    setup();
    owner = s;
    ball.position.set(0.5 * s, 2.1, 1.3 * s);
    lift(s, at(s, 1), 1, -0.82, false);
  }
  const local = [];
  for (const at of [0.55, 0.285, 0.135, 0.089]) {
    for (const sign of [-1, 1]) {
      for (const offset of [-12, 0, 12]) {
        up(1);
        rem = at;
        fire("down", 0, offset);
        for (let i = 1; i <= 40; i++) {
          fire("move", sign * i * 0.75, offset);
          commitTouch();
          rem -= 0.005 * 0.76 * rallyRate();
        }
        fire("up", 30 * sign, offset);
        rem = 0.011;
        commitTouch();
        check(queue && queue.aim.x * sign > 2.9, "wrong swipe at " + at);
        check(
          (at > 0.34 && queue.reserved) || queue.q === 1,
          "press timing changed",
        );
        local.push([Math.abs(queue.aim.x), queue.aim.z]);
      }
    }
  }
  check(
    local.every((a) => a[0] === local[0][0] && a[1] === local[0][1]),
    "asymmetric gesture",
  );
  up(1);
  fire("down");
  fire("move", 7);
  const idle = aimed;
  fire("move", 8);
  check(
    Math.hypot(idle.x - aimed.x, idle.z - aimed.z) < 0.05,
    "tap dead zone jump",
  );
  fire("up", 8);
  up(1);
  fire("down");
  fire("move", -31);
  fire("move", 30);
  fire("up", 30);
  rem = 0.18;
  commitTouch();
  check(queue.aim.x > 2.9, "cutback lost");
  const base = queue.aim;
  fire("down");
  fire("up");
  check(!queue.reserved && base.x === queue.aim.x, "tap changed course");
  // A near-net landing should bend the torso, not slide the entire player.
  const p = at(1, 1);
  p.x = 0;
  p.z = 0.745;
  p.yaw = 0;
  p.r.position.set(0, 0.7, p.z);
  p.r.rotation.y = 0;
  p.body.rotation.set(-0.82, 0, 0);
  protectNet(p);
  const center = V(0, 0.738, -0.031)
    .applyQuaternion(p.body.quaternion)
    .multiply(p.r.scale)
    .applyQuaternion(p.r.quaternion)
    .add(p.r.position);
  check(
    center.z > 0.29 * p.height + 0.058 && p.r.position.z === p.z,
    "net landing",
  );
  let delayed = 0;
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
    for (const sign of [-1, 1]) {
      for (const at of [0.145, 0.205, 0.366]) {
        up(role);
        rem = at;
        flight.t = dur - rem;
        fire("down");
        const packets = [];
        for (let i = 0; i < 20 && !queue && rem > 0.01; i++) {
          fire("move", sign * Math.min(i * 10, 30));
          if (i === 3) fire("up", sign * 30);
          packets.push(frame());
          const zero = [0, 0, 0, 0, 0, 0, 0, 0, stage, 0, 0];
          const sent = packets.length > 3 ? packets.shift() : zero;
          stepping = true;
          runBoth(...(role === 1 ? [sent, zero] : [zero, sent]));
          for (let j = 0; j < 5; j++) step(0.0076 * rallyRate());
          stepping = false;
        }
        check(
          queue &&
            queue.q > 0.99 &&
            queue.aim.x * sign > 2.8 &&
            queue.aim.z * role < 0,
          "delayed spike " + role + " " + at,
        );
        if (at === 0.366) {
          const timing = queue.timing;
          fire("down");
          fire("up", -sign * 34);
          const changed = frame();
          const other = [0, 0, 0, 0, 0, 0, 0, 0, stage, 0, 0];
          stepping = true;
          runBoth(...(role === 1 ? [changed, other] : [other, changed]));
          stepping = false;
          check(
            queue.aim.x * sign < -2.8 &&
              queue.timing === timing &&
              queue.q === 1,
            "online direction-only edit",
          );
        }
        delayed++;
      }
    }
  }
  return { local: local.length, delayed };
};

window.approachLab = () => {
  selectControls("swipe");
  $("lobby").hidden = true;
  inDraft = paused = training = stop = high = false;
  four = true;
  server = 1;
  control = 1;
  attackMode = 0;
  const changes = new MutationObserver(() => {});
  for (const id of ["title", "sub", "actT", "altT"])
    changes.observe($(id), { childList: true });
  const stable = () => {
    render();
    changes.takeRecords();
    render();
    if (changes.takeRecords().length)
      throw Error("HUD changed without a simulation step");
  };
  setup();
  step(0.01);
  stable();
  for (const direction of [-1, 1]) {
    for (const input of [-1, 0, 1]) {
      setup();
      ball.position.set(0.5, 2.1, 1.3);
      const p = at(1, direction === 1 ? 2 : 0);
      p.x = p.hx;
      p.z = 5.75;
      lift(1, at(1, 1), 1, direction * 0.82, true);
      stick = { x: 0, z: 0 };
      step(0.0076);
      const target = receiverGoal(p);
      if (
        Math.abs(target.z - p.run.depth - 0.364) > 0.001 ||
        Math.abs(target.x - p.run.lane) > 0.001
      )
        throw Error("plant marker mismatch");
      if (input === 0) {
        stable();
        const hint = $("gestureGuide").textContent;
        if (!hint.startsWith(direction < 0 ? "↑ ストレート" : "↑ クロス"))
          throw Error(hint);
      }
      let t = 0.01;
      while (rem > 0.4) {
        if (t > 0.38) {
          const len = dist(p, target.x, target.z) || 1;
          stick = {
            x: (input * (p.z - target.z)) / len,
            z: (input * (target.x - p.x)) / len,
          };
        }
        step(0.0076 * rallyRate());
        t += 0.01;
      }
      if (!!p.run?.guided !== (input === 1))
        throw Error("incorrect assist " + direction + " / " + input);
    }
  }
  changes.disconnect();
  return "two wings, late steering, neutral, wrong way and stable HUD";
};
window.strideLab = () => {
  $("lobby").hidden = true;
  four = true;
  inDraft = stop = paused = training = focus = online = false;
  server = 1;
  setup();
  let worst = 0,
    narrowest = 9;
  const p = at(1, 1);
  p.alert = p.readiness = p.prepare = p.opening = p.covering = p.brake = 0;
  for (const speed of [1, 2.5, 4.5, 6.7]) {
    for (const side of [false, true]) {
      p.x = 0;
      p.step = 0;
      p.z = 5;
      p.spd = speed / 6.9;
      p.gaitX = side ? speed : 0;
      p.gaitZ = side ? 0 : -speed;
      let count = 0,
        slip = 0;
      const prev = {};
      for (let j = 0; j < 240; j++) {
        const dt = 1 / 120;
        p.x += p.gaitX * dt;
        p.z += p.gaitZ * dt;
        advanceStride(p, speed, dt);
        pose(p);
        p.r.updateMatrixWorld(true);
        for (const { foot, u } of p.legs) {
          const v = V().setFromMatrixPosition(foot.matrixWorld),
            a = prev[u];
          if (!Number.isFinite(v.x + v.y + v.z) || v.y < 0.058 * p.height)
            throw Error("shoe through floor");
          if (a && Math.max(a.y, v.y) < 0.071 * p.height) {
            slip += Math.hypot(v.x - a.x, v.z - a.z);
            count++;
          }
          prev[u] = v;
        }
        narrowest = Math.min(narrowest, prev[1].x - prev[-1].x);
      }
      if (count < 120) throw Error("insufficient foot support");
      worst = Math.max(worst, (slip * 120) / (count * speed));
    }
  }
  if (worst > 0.14 || narrowest < 0.12)
    throw Error(JSON.stringify({ worst, narrowest }));
  return { worst, narrowest };
};
window.finishLab = () => {
  const verify = (v, msg) => {
    if (!v) throw Error(msg);
  };
  $("lobby").hidden = true;
  four = true;
  inDraft = stop = paused = training = focus = online = high = false;
  me = server = 1;
  function fire(
    lane,
    { jump = 0.8, tip = false, out = false, block = false } = {},
  ) {
    scores = [0, 0];
    clearReads();
    setup();
    ball.position.set(0.5, 2.1, 1.3);
    lift(1, at(1, 1), 1, -0.82, false);
    ball.position.copy(flight.to);
    const aim = laneAim(lane, 1);
    if (out) aim.x = 4.9;
    if (block) aim.x = 2.85; // Avoid the extra cut on a preset when centering the block.
    const path = attackPath(1, 1, tip, aim, 0, 1);
    wall.choice = block ? lane : 3 - lane;
    guard.jump = jump;
    guard.z = -0.62;
    guard.x = path.bx + (block ? 0 : 1.18);
    strike(1, 1, tip, aim);
  }
  fire(2, { jump: 0 });
  verify(!flight.through, "uncontested shot");
  fire(1, { tip: true });
  verify(!flight.through, "tip");
  fire(1, { out: true });
  verify(phase === "out" && !flight.through, "out");
  fire(2, { block: true });
  verify(phase === "rebound" && !flight.through, "stuff block");
  fire(2);
  verify(flight.through && flight.through.crossAt < dur, "cross time");
  // The original arc survives the dig -> fall transition but its live clock
  // still comes from the current flight. Reject NaN endpoints on either side.
  const checkTrail = () => {
    const line = ctx.lineTo;
    let segments = 0;
    ctx.lineTo = function (x, y) {
      verify(Number.isFinite(x + y), "invalid trail position");
      segments++;
      line.call(this, x, y);
    };
    try {
      render();
    } finally {
      ctx.lineTo = line;
    }
    verify(segments >= 5, "missing ball trail");
  };
  flight.t = (flight.through.crossAt + dur) * 0.5;
  step(0);
  checkTrail();
  actor.x = actor.tx;
  actor.z = actor.tz;
  flight.pressure = -1;
  ball.position.copy(flight.to);
  touched();
  verify(
    phase === "set" && !flight.through && !burst?.ground,
    "saved by defense",
  );
  for (const lane of [1, 2]) {
    fire(lane);
    verify(flight.through?.lane === lane, "wrong lane");
    flight.pressure = 1;
    ball.position.copy(flight.to);
    touched();
    verify(phase === "fall" && scores[0] === 0, "premature score");
    step(0.008);
    checkTrail();
    for (let i = 0; phase === "fall" && i < 150; i++) step(0.008);
    render();
    verify(
      phase === "point" &&
        scores[0] === 1 &&
        burst?.lane === lane &&
        $("flash").textContent.includes(labels[lane]),
      "finish",
    );
    for (let i = 0; i < 100; i++) {
      step(0.01);
      if (i === 24) verify(ball.position.y > 0.5, "no bounce");
      verify(ball.position.y >= RADIUS, "bounce below floor");
    }
    verify(ball.position.y === RADIUS && scores[0] === 1, "second score");
    for (let i = 0; i < 90; i++) step(0.01);
    render();
    verify(
      phase === "serve" && !burst && !$("flash").classList.contains("finish"),
      "stale finish",
    );
  }
  return "line, cross, dig, no block, stuff, tip, out, next serve";
};

// Compare samples 30 ms apart, including the switch from hold to toss.
window.rallyLab = () => {
  $("lobby").hidden = true;
  four = true;
  inDraft = stop = paused = online = training = duo = focus = high = false;
  server = me = 1;
  const check = (ok, msg) => { if (!ok) throw Error(msg); };
  const position = (p, part) => {
    pose(p);
    protectNet(p);
    p.r.updateMatrixWorld(true);
    return V().setFromMatrixPosition(part.matrixWorld);
  };
  setup();
  const p = actor;
  let prior = position(p, p.head), head = 0, wrist = 0;
  serve();
  for (let i = 0; i < 9; i++) {
    for (let j = 0; j < 3; j++) step(0.01);
    const now = position(p, p.head);
    head = Math.max(head, prior.distanceTo(now));
    prior = now;
  }
  check(head < 0.25, "toss discontinuity");
  setup();
  const g = at(1, 1);
  g.x = 0;
  g.z = 0.65;
  cue(g, "block", 0.6, V(0, 2.94, 0));
  prior = null;
  for (let i = 0; i < 23; i++) {
    clock += 0.03;
    if (i === 12) Object.assign(g.contact, { active: true, command: clock });
    contactClock(g, 0.03);
    const now = position(g, g.arms[0].hand);
    if (prior) wrist = Math.max(wrist, prior.distanceTo(now));
    prior = now;
  }
  check(wrist < 0.42, "block wrist discontinuity");
  for (const sign of [-1, 1]) {
    cue(g, "dig", 0.12, V(sign * 0.72, 0.84, 0));
    g.dive = 1;
    contactClock(g, 0.01);
    check(g.contact.reachSide === sign, "wrong emergency hand");
    clock += 0.12;
    contactClock(g, 0.01);
    check(Number.isFinite(position(g, g.arms[0].hand).y), "invalid hand");
  }
  clearReads();
  setup();
  const save = Math.random;
  try {
    Math.random = () => 0.05;
    Object.assign(memory[-1], { soft: 3, cross: true, x: 3 });
    ball.position.set(0.5, 2.1, 1.3);
    lift(1, at(1, 1), 1, -0.82, false);
    const short = side(-1).find(o => o.role === "short");
    check(short && short.tx * flight.to.x < 0 && Math.abs(short.tz) < 3.5, "short read");
    clearReads();
    check(!memory[-1].soft && !memory[1].bias, "stale reads");
  } finally {
    Math.random = save;
  }
  return { head, wrist };
};

window.dualLab = () => {
  const check = (ok, why) => { if (!ok) throw Error(why); };
  $("lobby").hidden = true;
  inDraft = paused = training = online = duo = stop = high = false;
  four = true;
  server = me = 1;
  setup();
  render();
  check(dualMode() && zone.offsetWidth && !$("action").offsetWidth, "dual default");
  zone.setPointerCapture = () => {};
  function emit(kind, dx = 0, dy = 0, id = 7) {
    zone.dispatchEvent(new PointerEvent("pointer" + kind, {
      pointerType:"touch", pointerId:id, clientX:610+dx, clientY:245+dy, cancelable:true,
    }));
  }
  function hit(s = 1, time = 0.225) {
    server = s;
    setup();
    owner = s;
    ball.position.set(0.5*s,2.1,1.3*s);
    lift(s, at(s,1), 1, -0.82, false);
    rem = time;
    flight.t = dur-rem;
  }
  emit("down");
  emit("up");
  check(phase === "throw" && tip, "one tap serve");
  setup();
  emit("down");
  for (let i=0;i<145;i++) {
    emit("move", 10, i%2 ? 40 : 41);
    step(0.01);
  }
  emit("up", 10, 41);
  check(phase === "throw" && !tip && move.meter > 0.74, "steering reset meter");
  hit();
  emit("down");
  emit("move",0,16);
  check(strokeNow().soft && !queue, "premature action");
  emit("move",0,24);
  check(strokeNow().soft, "threshold jitter");
  emit("move",0,-41);
  emit("up",0,12,9);
  check(strokeNow() && !queue, "wrong pointer");
  emit("up",0,-41);
  check(queue && !queue.soft && queue.aim.x < -3 && queue.q > .99, "release shot");
  hit();
  emit("down");
  emit("up",0,16);
  check(queue.soft && Math.abs(queue.aim.z)<4, "tip depth");
  hit();
  emit("down");
  emit("move",0,40);
  emit("cancel");
  check(!queue && !pendingTouch && !aimed, "cancelled stroke");
  hit(1,0.64);
  emit("down");
  emit("up",0,-38);
  check(pendingForBall() && !queue, "early release");
  rem = 0.19;
  commitTouch();
  check(queue.reserved && queue.aim.x < -3,"reserved shot");
  hit();
  emit("down");
  emit("move",0,37);
  rem = 0.12;
  commitTouch();
  check(queue.reserved && queue.aim.x > 3,"hold assist");
  hit();
  emit("up",0,-18);
  check(!queue, "input leaked to next player");
  hit(-1);
  emit("down");
  emit("move",0,-18);
  check(wall.choice===1, "line");
  emit("up",0,55);
  check(wall.choice===2 && defense.soft, "wide cross");
  for (const s of [1,-1]) {
    me = s;
    beginMatch([[5,7,0,18],[17,13,6,16]]);
    clearInterval(pump);
    game.tick = game.sent = 60;
    $("curtain").hidden = true;
    for (const d of [-40,16]) {
      hit(s);
      emit("down");
      emit("up",0,d);
      const sent = frame(), zero = [0,0,0,0,0,0,0,0,stage,0,0];
      stepping = true;
      for (let i=0;i<15;i++) step(0.0076*rallyRate());
      runBoth(...(s===1?[sent,zero]:[zero,sent]));
      stepping = false;
      check(queue && queue.soft===(d===16) && queue.aim.x*d>0 && queue.aim.z*s<0,"delayed room shot");
    }
  }
  return "serve, direction, force, cancel, hold, early release, block, both room seats";
};
