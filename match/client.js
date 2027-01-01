import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
const $ = (id) => document.getElementById(id),
  pi = Math.PI,
  cl = (v, a, b) => Math.min(b, Math.max(a, v)),
  V = (...a) => new T.Vector3(...a),
  mix = (a, b, k) => a + (b - a) * k;
const scene = new T.Scene(),
  behind = new T.PerspectiveCamera(43, 1, 0.12, 85),
  gpu = createDisplay();
// Keep one simulation, camera and pose rig for both rendering paths.
function createDisplay() {
  let canvas = $("court"),
    gl;
  try {
    gl = canvas.getContext("webgl2", {
      antialias: true,
      powerPreference: "high-performance",
    });
    if (gl)
      return new T.WebGLRenderer({ antialias: true, context: gl, canvas });
  } catch {
    const fresh = canvas.cloneNode(false);
    canvas.replaceWith(fresh);
    canvas = fresh;
  }
  const c = canvas.getContext("2d", { alpha: false });
  if (!c) {
    $("error").hidden = false;
    throw Error("Canvas unavailable");
  }
  document.body.classList.add("lite");
  let ratio = 1;
  return {
    lite: true,
    shadowMap: {},
    setPixelRatio(r) {
      ratio = Math.min(2, r);
      this.setSize(innerWidth, innerHeight);
    },
    setSize(w, h) {
      const W = Math.round(w * ratio),
        H = Math.round(h * ratio);
      if (canvas.width !== W || canvas.height !== H) {
        canvas.width = W;
        canvas.height = H;
      }
      c.setTransform(W / w, 0, 0, H / h, 0, 0);
    },
    render() {
      paintLite(c);
    },
  };
}
function paintLite(c) {
  const W = innerWidth,
    H = innerHeight,
    side = cam === lateral;
  const point = (x, y, z) => screen(V(x, y, z)),
    joint = (mesh, x = 0, y = 0, z = 0) =>
      screen(V(x, y, z).applyMatrix4(mesh.matrixWorld));
  const mid = (a, b, t) => [mix(a[0], b[0], t), mix(a[1], b[1], t)];
  function line(a, b, color, w) {
    c.beginPath();
    c.moveTo(...a);
    c.lineTo(...b);
    c.lineWidth = w;
    c.strokeStyle = color;
    c.stroke();
  }
  function oval(a, w, h, color, stroke = 0) {
    c.beginPath();
    c.ellipse(...a, w, h, 0, 0, pi * 2);
    if (stroke) {
      c.lineWidth = stroke;
      c.strokeStyle = color;
      c.stroke();
    } else {
      c.fillStyle = color;
      c.fill();
    }
  }
  c.lineCap = "round";
  c.lineJoin = "round";
  c.fillStyle = "#09677a";
  c.fillRect(0, 0, W, H);
  const im = parquet.image;
  if (side && im?.width) {
    const r = parquet.repeat,
      o = parquet.offset;
    c.drawImage(
      im,
      (-o.x * W) / r.x,
      ((r.y + o.y - 1) * H) / r.y,
      W / r.x,
      H / r.y,
    );
  } else {
    if (im?.width)
      c.drawImage(im, 0, 0, im.width, im.height * 0.29, 0, 0, W, H * 0.23);
    c.beginPath();
    for (let [x, z] of [
      [-4.5, -9],
      [4.5, -9],
      [4.5, 9],
      [-4.5, 9],
    ])
      c.lineTo(...point(x, 0, z));
    c.closePath();
    c.fillStyle = "#f29650";
    c.fill();
    c.strokeStyle = "white";
    c.lineWidth = 2;
    c.stroke();
    for (let z of [-3, 0, 3])
      line(point(-4.5, 0, z), point(4.5, 0, z), "white", 2);
  }
  const visible = people
    .filter((p) => p.r.visible)
    .sort((a, b) => (side ? a.x - b.x : a.z - b.z));
  for (const p of visible) {
    p.r.updateMatrixWorld(true);
    const g = point(p.x, 0, p.z),
      u = Math.max(7, Math.abs(g[1] - point(p.x, 1, p.z)[1]));
    oval(g, u * 0.55, u * 0.16, "#11132d45");
  }
  const ballPos = ball.position;
  oval(point(ballPos.x, 0, ballPos.z), 6, 2.5, "#11132d55");
  for (const ring of [
    select,
    outer,
    redring,
    aim,
    aimCore,
    target,
    timer,
    tipTarget,
    tipCenter,
  ]) {
    if (!ring.visible) continue;
    const { x, y, z } = ring.position,
      R = ring.geometry.parameters,
      r = R.outerRadius * ring.scale.x;
    const g = point(x, y, z),
      edge = side ? point(x, y, z + r) : point(x + r, y, z);
    const w = Math.max(2, Math.abs(g[0] - edge[0]));
    oval(
      g,
      w,
      w * (side ? 0.36 : 0.45),
      "#" + ring.material.color.getHexString(),
      Math.max(1, w * (1 - R.innerRadius / R.outerRadius)),
    );
  }
  function netting() {
    const pos = (x, y) => point(x, y, 0);
    if (!side) {
      for (let i = -20; i <= 20; i++)
        line(pos(i * 0.25, 1.45), pos(i * 0.25, 2.4), "#03163355", 0.8);
      for (let y = 1.45; y < 2.4; y += 0.15)
        line(pos(-5, y), pos(5, y), "#03163355", 0.8);
    }
    for (const x of [-5.2, 5.2]) {
      line(pos(x, 0), pos(x, 2.52), "#142757", 8);
      line(pos(x, 0), pos(x, 2.5), "#1860c6", 5);
      line(pos(x, 2.4), pos(x, 3.2), "white", 2);
      for (let k = 0; k < 4; k++)
        line(pos(x, 2.4 + k * 0.2), pos(x, 2.49 + k * 0.2), "#ef2444", 2);
    }
    line(pos(-5.2, 2.43), pos(5.2, 2.43), "#10254266", 4);
    line(pos(-5.2, 2.43), pos(5.2, 2.43), "#fff", 2);
  }
  function player(p) {
    const anchor = point(p.x, 0, p.z),
      u = Math.max(9, Math.abs(anchor[1] - point(p.x, 1, p.z)[1]) * p.height);
    const ink = "#0b1735",
      shirt = p.s > 0 ? "#1458d0" : "#dc2539",
      stripe = p.s > 0 ? "#61edff" : "#ffcf62",
      skin = "#" + skinTones[who(p).id].toString(16);
    const hip = joint(p.r),
      chest = joint(p.body, 0, 0.46),
      face = joint(p.body, 0, 0.738, -0.031);
    // The same skeleton drives the light renderer. Round caps cover each joint.
    const limb = (a, b, color, w) => {
      line(a, b, ink, u * w + 1.15);
      line(a, b, color, u * w);
    };
    const sideShade = p.s > 0 ? "#0a3183" : "#99162f";
    for (const { thigh, shin, foot } of p.legs) {
      const a = joint(thigh),
        k = joint(shin),
        f = joint(foot),
        tip = joint(foot, 0, 0, -0.18);
      limb(a, k, skin, 0.144);
      line(a, mid(a, k, 0.4), ink, u * 0.225);
      line(mid(a, k, 0.43), mid(a, k, 0.46), stripe, u * 0.184);
      limb(k, f, skin, 0.103);
      line(mid(k, f, 0.6), f, "#f7fbff", u * 0.114);
      line(mid(k, f, 0.55), mid(k, f, 0.58), shirt, u * 0.114);
      line(mid(a, k, 0.87), mid(k, f, 0.09), ink, u * 0.158);
      limb(f, tip, "white", 0.119);
      line(f, mid(f, tip, 0.39), shirt, u * 0.078);
    }
    const arm = ({ arm, fore, hand, u: sign }) => {
      const a = joint(arm),
        e = joint(fore),
        w = joint(hand);
      limb(a, e, skin, 0.112);
      limb(e, w, p.n === 2 || (p.n === 3 && sign < 0) ? ink : skin, 0.096);
      line(w, joint(hand, 0, -0.106), skin, u * 0.095);
      line(a, mid(a, e, 0.41), shirt, u * 0.173);
      line(mid(a, e, 0.4), mid(a, e, 0.48), stripe, u * 0.135);
    };
    const near =
      p.arms[0].arm.matrixWorld.elements[side ? 12 : 14] >
      p.arms[1].arm.matrixWorld.elements[side ? 12 : 14]
        ? 0
        : 1;
    arm(p.arms[1 - near]);
    line(chest, face, skin, u * 0.165);
    const mark = mid(hip, chest, 0.58);
    c.save();
    c.translate(...hip);
    c.rotate(Math.atan2(chest[0] - hip[0], hip[1] - chest[1]));
    const length = Math.max(
      0.23,
      Math.hypot(chest[0] - hip[0], chest[1] - hip[1]) / u,
    );
    c.scale(u, u);
    c.beginPath();
    c.moveTo(-0.16, 0);
    c.quadraticCurveTo(-0.145, -length * 0.35, -0.2, -length * 0.8);
    c.bezierCurveTo(
      -0.237,
      -length - 0.16,
      0.208,
      -length - 0.16,
      0.193,
      -length * 0.91,
    );
    c.quadraticCurveTo(0.145, -length * 0.48, 0.169, 0);
    c.closePath();
    c.fillStyle = shirt;
    c.fill();
    c.strokeStyle = ink;
    c.lineWidth = 0.038;
    c.stroke();
    c.beginPath();
    c.moveTo(-0.174, -length * 0.79);
    c.lineTo(-0.091, -0.15);
    c.lineTo(0.135, 0);
    c.lineTo(-0.155, 0);
    c.closePath();
    c.fillStyle = sideShade;
    c.fill();
    c.beginPath();
    c.moveTo(-0.154, -length * 0.83);
    c.lineTo(-0.092, -0.124);
    c.lineTo(-0.135, -0.045);
    c.strokeStyle = stripe;
    c.lineWidth = 0.032;
    c.stroke();
    c.restore();
    c.font = "900 " + Math.max(6, u * 0.24) + "px Arial";
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillStyle = "white";
    c.fillText([11, 2, 7, 3, 5, 1][p.n], ...mark);
    const mat = p.portrait.material,
      map = mat.map;
    if (map?.image) {
      c.save();
      c.translate(...face);
      c.rotate(-mat.rotation);
      if (map.repeat.x < 0) c.scale(-1, 1);
      c.drawImage(map.image, -u * 0.243, -u * 0.257, u * 0.486, u * 0.514);
      c.restore();
    } else {
      oval(face, u * 0.15, u * 0.18, skin);
      oval([face[0], face[1] - u * 0.12], u * 0.16, u * 0.09, ink);
    }
    arm(p.arms[near]);
  }
  if (side) netting();
  for (const p of visible) if (side || p.z < 0) player(p);
  if (!side) {
    netting();
    for (const p of visible) if (p.z >= 0) player(p);
  }
  const ballScreen = screen(ballPos),
    radius = Math.max(4, H * 0.014);
  c.save();
  c.translate(...ballScreen);
  c.rotate(ball.rotation.x);
  oval([0, 0], radius, radius, "#ffe04d");
  oval([0, 0], radius, radius, "#0b1840", 1.2);
  for (let i = 0; i < 3; i++) {
    c.rotate((2 * pi) / 3);
    c.beginPath();
    c.moveTo(0, 0);
    c.quadraticCurveTo(radius * 0.3, -radius * 0.6, 0, -radius * 0.85);
    c.lineWidth = radius * 0.31;
    c.strokeStyle = i === 0 ? "white" : "#174dbc";
    c.stroke();
  }
  c.restore();
}

const lateral = new T.PerspectiveCamera(36, 1, 0.15, 90);
let cam = lateral;
scene.background = new T.Color(0x101a30);
scene.fog = new T.FogExp2(0x25304c, 0.004);
const light = new T.DirectionalLight(0xffedd9, 2.05);
light.position.set(-6, 14, 4);
const rim = new T.DirectionalLight(0xa4daff, 1.6);
rim.position.set(4, 6, -6);
scene.add(light, rim, new T.HemisphereLight(0xfafaff, 0xffdfce, 1.53));
function group(parent = scene, x = 0, y = 0, z = 0) {
  let g = new T.Group();
  parent.add(g);
  g.position.set(x, y, z);
  return g;
}
function tex(w, h, fn) {
  let c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  fn(c.getContext("2d"), w, h);
  let t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
const plain = (color) => new T.MeshBasicMaterial({ color }),
  pic = (map, transparent = false) =>
    new T.MeshBasicMaterial({
      map,
      transparent,
      depthWrite: !transparent,
      side: T.DoubleSide,
    }),
  mats = new Map();
function mat(c) {
  if (c.isMaterial) return c;
  if (!mats.has(c)) mats.set(c, new T.MeshLambertMaterial({ color: c }));
  return mats.get(c);
}
const cube = new T.BoxGeometry(),
  orb = new T.SphereGeometry(1, 8, 6),
  tinyOrb = new T.SphereGeometry(1, 6, 4),
  plane = new T.PlaneGeometry(1, 1);
function mesh(g, geo, c, x = 0, y = 0, z = 0, w = 1, h = 1, d = 1) {
  const o = new T.Mesh(geo, mat(c));
  o.position.set(x, y, z);
  o.scale.set(w, h, d);
  g.add(o);
  return o;
}
const box = (g, c, x, y, z, w, h, d) => mesh(g, cube, c, x, y, z, w, h, d),
  egg = (g, c, x, y, z, w, h, d) =>
    mesh(g, Math.max(w, h, d) < 0.082 ? tinyOrb : orb, c, x, y, z, w, h, d),
  sheet = (g, c, x, y, z, w, h) => mesh(g, plane, c, x, y, z, w, h),
  flat = (g, c, x, y, z, w, d) => {
    let o = sheet(g, c, x, y, z, w, d);
    o.rotation.x = -pi / 2;
    return o;
  };
function batch(g) {
  const items = new Map();
  for (let o of [...g.children]) {
    if (!o.isMesh || o.material.transparent) continue;
    let a = items.get(o.material) || [];
    o.updateMatrix();
    let geo = o.geometry.clone().applyMatrix4(o.matrix);
    if (!geo.index) geo = geo.toNonIndexed();
    a.push(geo);
    items.set(o.material, a);
    g.remove(o);
  }
  for (let [m, a] of items) mesh(g, mergeGeometries(a), m);
}
let seed = 415;
const rand = () =>
  (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296;
const arena = group();
function label(
  txt,
  fg = "#ffffff",
  bg = null,
  font = "italic 900",
  size = 105,
  w = 1024,
) {
  return pic(
    tex(w, 152, (c, W, H) => {
      if (bg) {
        c.fillStyle = bg;
        c.fillRect(0, 0, W, H);
      }
      c.fillStyle = fg;
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.font = font + " " + size + "px Arial, sans-serif";
      c.fillText(txt, W / 2, H / 2 + 5, W * 0.94);
    }),
    !bg,
  );
}
const floor = gpu.lite
  ? null
  : tex(2048, 3072, (c, w, h) => {
      c.scale(102.4, 102.4);
      c.translate(10, 15);
      c.fillStyle = "#087e8e";
      c.fillRect(-10, -15, 20, 30);
      for (let i = -40; i < 40; i++)
        for (let j = -6; j < 6; j++) {
          let x = i * 0.25,
            y = j * 3 + (i % 3);
          c.fillStyle = "hsl(32,73%," + (64 + rand() * 7) + "%)";
          c.fillRect(x, y, 0.25, 3);
          c.fillStyle = "#784e3115";
          c.fillRect(x, y, 0.008, 3);
          c.fillRect(x, y, 0.25, 0.008);
          for (let k = 0; k < 18; k++) {
            c.fillStyle = rand() > 0.5 ? "#fff9cf14" : "#91501f0b";
            c.fillRect(x + 0.249 * rand(), y, 0.004, rand() * 3);
          }
        }
      c.fillStyle = "#007f8b";
      for (let s of [-1, 1]) {
        c.fillRect(-10, s * 9, 20, 6 * s);
        c.fillRect(4.5 * s, -15, 6 * s, 30);
      }
      c.fillStyle = "#005e72";
      for (let s of [-1, 1]) {
        c.fillRect(-10, 12.3 * s, 20, 3 * s);
        c.fillRect(7.5 * s, -15, 3 * s, 30);
      }
      c.fillStyle = "#ff833c38";
      c.fillRect(-4.5, -3, 9, 6);
      c.strokeStyle = "#fff";
      c.lineWidth = 0.06;
      c.strokeRect(-4.5, -9, 9, 18);
      c.fillStyle = "#fff";
      for (let y of [-3, 0, 3]) {
        c.fillRect(-4.5, y - 0.03, 9, 0.06);
        for (let s of [-1, 1])
          for (let i = 0; i < 5; i++)
            c.fillRect((4.7 + i * 0.35) * s, y - 0.03, 0.15 * s, 0.06);
      }
      for (let s of [-1, 1]) {
        c.save();
        c.translate(s * 5.55, 0);
        c.rotate((-s * pi) / 2);
        c.font = "italic 900 .58px Arial";
        c.textAlign = "center";
        c.fillStyle = "#a9f4ee";
        c.fillText("COURT   /   LEGACY", 0, 0.2);
        c.restore();
        c.fillStyle = "#ffffff";
        c.fillRect(4.5 * s, -9.36, 0.055, 0.18);
        c.fillRect(4.5 * s, 9.18, 0.055, 0.18);
      }
      c.font = "italic 900 .82px Arial";
      c.textAlign = "center";
      c.fillStyle = "#c2f6f0";
      c.fillText("C O U R T    L E G A C Y", 0, -10.25);
      for (let x of [-7, -4, -2, 2, 4, 7])
        for (let z of [-9, -3, 4, 10]) {
          c.save();
          c.translate(x, z);
          c.scale(0.55, 3);
          let a = c.createRadialGradient(0, 0, 0, 0, 0, 1.5);
          a.addColorStop(0, "#ffffef4a");
          a.addColorStop(1, "#ffffef00");
          c.fillStyle = a;
          c.fillRect(-1.5, -1.5, 3, 3);
          c.restore();
        }
    });
flat(arena, pic(floor), 0, 0, 0, 20, 30);
const parquet = new T.TextureLoader().load("/g0.webp");
parquet.colorSpace = T.SRGBColorSpace;
parquet.wrapS = T.MirroredRepeatWrapping;
parquet.wrapT = T.ClampToEdgeWrapping;
const realFloor = arena.children[0];
arena.remove(realFloor);
scene.add(realFloor);
const contactMat = new T.ShadowMaterial({
  color: 0x262042,
  opacity: 0.42,
  transparent: true,
  depthWrite: false,
});
const contactPlane = flat(scene, contactMat, 0, 0.008, 0, 20, 30);
contactPlane.receiveShadow = true;
gpu.shadowMap.enabled = true;
gpu.shadowMap.type = T.PCFShadowMap;
light.castShadow = true;
light.position.set(-5, 18, 8);
Object.assign(light.shadow.camera, {
  left: -12,
  right: 12,
  top: 12,
  bottom: -12,
  near: 0.4,
  far: 42,
});
light.shadow.mapSize.set(1024, 1024);
light.shadow.bias = -0.0004;
light.shadow.normalBias = 0.012;
light.shadow.radius = 1.65;
function setCourt(ar) {
  let lateralMode = focus || online || (!high && ar > 1.1);
  cam = lateralMode ? lateral : behind;
  realFloor.visible = !lateralMode;
  // The side view already has soft contact shadows under the athletes.
  // Only the rear camera needs a second geometry pass for directional shadows.
  contactPlane.visible = gpu.shadowMap.enabled =
    !lateralMode && pictureMode !== "light";
  for (let i = 0; i < 4; i++)
    scene.getObjectByName("wall" + i).visible = !lateralMode && i !== 3;
  scene.background = lateralMode ? parquet : new T.Color(0x152238);
  if (!lateralMode) return false;
  const w = 9.55,
    h = 5.35;
  let rx = w / 9.55;
  parquet.repeat.set(rx, 1);
  parquet.offset.set((1 - rx) / 2, 0);
  cam.position.set(31, 17.2, 0);
  cam.lookAt(0, 0, 0);
  cam.updateMatrixWorld();
  const D = cam.position.length();
  cam.aspect = ar;
  cam.fov = (2 * Math.atan(h / D) * 180) / pi;
  cam.updateProjectionMatrix();
  const m = cam.projectionMatrix.elements;
  m[0] = D / w;
  m[9] = 0.121;
  cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
  return true;
}

const ads = [
    label("///  COURT LEGACY", "#fff", "#12284c"),
    label("SKYLINE", "#142849", "#e7ffff"),
    label("V  /  LEAGUE", "#fff", "#075bab"),
    label("APEX   SPORT", "#fff", "#ef4b33"),
  ],
  led = plain(0x99faff),
  white = plain(0xf7ffff),
  dark = plain(0x162439);
const crowd = tex(2048, 768, (c, w, h) => {
  c.fillStyle = "#14223b";
  c.fillRect(0, 0, w, h);
  function oval(x, y, a, b, col) {
    c.fillStyle = col;
    c.beginPath();
    c.ellipse(x, y, a, b, 0, 0, 2 * pi);
    c.fill();
  }
  for (let j = 0; j < 10; j++) {
    let y = 70 + j * 76;
    c.fillStyle = "#435679";
    c.fillRect(0, y - 3, w, 4);
    for (let i = 0; i < 57; i++) {
      let x = i * 36 + rand() * 7;
      if (i % 14 < 2) continue;
      oval(x, y - 20, 16, 26, "#26395c");
      if (rand() < 0.11) continue;
      let a = y - 40 - rand() * 14,
        col = [
          "#96bdd2",
          "#4a70b4",
          "#d3e3df",
          "#db8062",
          "#122347",
          "#e2d4af",
          "#284064",
          "#3265aa",
        ][Math.floor(rand() * 8)];
      oval(x, y - 20, 15, 21, col);
      oval(x, a + 6, 10, 12, rand() < 0.5 ? "#b78672" : "#eac2a1");
      oval(x, a, 11, 7, "#221f29");
      if (rand() < 0.23) {
        c.fillStyle = col;
        c.fillRect(x - 17, a - 8, 4, 33);
        c.fillRect(x + 12, a - 6, 4, 31);
      }
    }
  }
  let gr = c.createLinearGradient(0, 0, 0, h);
  gr.addColorStop(0, "#020b20da");
  gr.addColorStop(1, "#03112c63");
  c.fillStyle = gr;
  c.fillRect(0, 0, w, h);
});
const seats = pic(crowd),
  banner = label(
    "C O U R T     L E G A C Y",
    "#cbeeff",
    "#132745",
    "italic 900",
    70,
  );
for (let i = 0; i < 4; i++) {
  let wall = group();
  wall.name = "wall" + i;
  wall.rotation.y = i === 0 ? 0 : i === 1 ? pi / 2 : i === 2 ? -pi / 2 : pi;
  let z = i === 0 || i === 3 ? -13 : -8.6;
  for (let n = -4; n <= 4; n++) {
    box(wall, 0x112a46, 4 * n, 0.47, z, 4, 0.95, 0.24);
    sheet(wall, ads[(n + 8 + i) % 4], 4 * n, 0.49, z + 0.13, 3.94, 0.79);
  }
  box(wall, dark, 0, 0.75, z - 1, 38, 1.5, 0.4);
  box(wall, led, 0, 1.48, z - 0.78, 38, 0.03, 0.05);
  for (let k = -1; k <= 1; k++) {
    let o = sheet(wall, seats, k * 15, 4.42, z - 4.48, 15, 8.9);
    o.rotation.x = -0.86;
  }
  box(wall, dark, 0, 9.3, z - 8.1, 42, 6, 0.4);
  box(wall, led, 0, 7.58, z - 7.8, 39, 0.08, 0.08);
  for (let k = -7; k <= 7; k++) {
    box(wall, 0x41516a, k * 2.6, 9.5, z - 7.78, 0.14, 4, 0.24);
    box(wall, white, k * 2.6, 8.8, z - 7.6, 2.13, 0.21, 0.13);
    if (k % 4 === 0) sheet(wall, banner, k * 2.6, 6.84, z - 7.18, 9.85, 1.04);
  }
  batch(wall);
}
const net = tex(1200, 120, (c, w, h) => {
  c.fillStyle = "#0a173bd0";
  for (let x = 0; x <= 1200; x += 12) c.fillRect(x, 0, 1.2, 120);
  for (let y = 0; y <= 120; y += 12) c.fillRect(0, y, w, 1.3);
});
sheet(arena, pic(net, true), 0, 1.93, 0, 9.95, 1);
for (let s of [-1, 1]) {
  box(arena, 0x114687, s * 5.22, 1.31, 0, 0.27, 2.62, 0.32);
  box(arena, 0x1252c9, 5.22 * s, 0.99, 0, 0.35, 1.99, 0.34);
  box(arena, 0x347ffc, 5.41 * s, 1, -0.116, 0.032, 1.98, 0.034);
  for (let k of [0.19, 1.77])
    box(arena, 0x0e3896, 5.22 * s, k, 0, 0.37, 0.04, 0.355);
  box(arena, white, s * 4.5, 1.96, 0, 0.06, 1, 0.04);
  for (let k = 0; k < 9; k++)
    box(
      arena,
      k % 2 ? white : plain(0xff3828),
      s * 4.53,
      2.46 + k * 0.1,
      0,
      0.037,
      0.1,
      0.036,
    );
}
box(arena, white, 0, 2.4, 0, 10.4, 0.065, 0.055);
box(arena, white, 0, 1.44, 0, 10.4, 0.028, 0.026);
batch(arena);
const shadow = pic(
  tex(128, 128, (c) => {
    let a = c.createRadialGradient(64, 64, 1, 64, 64, 64);
    a.addColorStop(0, "#0e0b25ac");
    a.addColorStop(0.42, "#0c12385b");
    a.addColorStop(1, "#14244700");
    c.fillStyle = a;
    c.fillRect(0, 0, 128, 128);
  }),
  true,
);
const tube = (a, b, h) => new T.CylinderGeometry(a, b, h, 8);
function taper(g, c, x, y, z, a, b, h, d = 1) {
  return mesh(g, tube(a, b, h), c, x, y, z, 1, 1, d);
}
const cloth = new T.MeshLambertMaterial({ vertexColors: true });
cloth.onBeforeCompile = (sh) =>
  (sh.fragmentShader = sh.fragmentShader.replace(
    "#include <opaque_fragment>",
    `
float l=dot(outgoingLight,vec3(.21,.72,.07))/max(.008,dot(diffuseColor.rgb,vec3(.21,.72,.07)));
float bands=.48+.43*smoothstep(.585,.82,l)+.29*smoothstep(.88,1.115,l)+.26*smoothstep(1.24,1.52,l);
float rim=pow(1.-max(0.,dot(normalize(vViewPosition),normal)),3.);
outgoingLight=mix(outgoingLight,diffuseColor.rgb*bands,.82)+rim*vec3(.063,.093,.15);
#include <opaque_fragment>`,
  ));
const outline = new T.ShaderMaterial({
  side: T.BackSide,
  vertexShader:
    "void main(){vec4 v=modelViewMatrix*vec4(position+normal*.0075,1.);gl_Position=projectionMatrix*v;}",
  fragmentShader: "void main(){gl_FragColor=vec4(.045,.055,.125,1.);}",
});
function pack(g) {
  let geo = [];
  for (let o of [...g.children]) {
    if (!o.isMesh || o.material.transparent) continue;
    o.updateMatrix();
    let a = o.geometry.clone().applyMatrix4(o.matrix);
    if (a.index) a = a.toNonIndexed();
    if (!a.attributes.color) {
      let arr = new Float32Array(a.attributes.position.count * 3);
      for (let i = 0; i < arr.length; i += 3) o.material.color.toArray(arr, i);
      a.setAttribute("color", new T.BufferAttribute(arr, 3));
    }
    geo.push(a);
    g.remove(o);
  }
  if (!geo.length) return;
  let model = mergeGeometries(geo);
  mesh(g, model, cloth).castShadow = true;
  mesh(g, model, outline);
}
// name, role, height, attack, serve, pass, set, block, agility, scouting note
const cast = [
  [
    "黒瀬 迅",
    "エース",
    186,
    96,
    87,
    68,
    62,
    79,
    81,
    "速いクロスが武器。奥の空いたコースを狙おう。",
  ],
  [
    "白羽 澪",
    "セッター",
    178,
    65,
    79,
    84,
    99,
    65,
    88,
    "乱れたレシーブからでも打ちやすいトスを上げる。",
  ],
  [
    "火野 剛",
    "パワー型",
    193,
    99,
    90,
    58,
    54,
    90,
    65,
    "強打で押し切る。守備の広い仲間と組ませよう。",
  ],
  [
    "紫藤 律",
    "セッター",
    183,
    71,
    89,
    72,
    95,
    84,
    68,
    "ネット際の攻防に強く、次の攻撃も組み立てる。",
  ],
  [
    "波多野 陸",
    "万能型",
    184,
    87,
    84,
    82,
    78,
    79,
    83,
    "攻守ともに安定。どのポジションでも活躍できる。",
  ],
  [
    "朝海 翔",
    "守備型",
    169,
    64,
    75,
    98,
    86,
    55,
    99,
    "広い守備範囲で短いフェイントにも追いつく。",
  ],
  [
    "鳴海 琉生",
    "速攻型",
    180,
    91,
    78,
    76,
    69,
    74,
    97,
    "一歩目が速い。サイドへ動いて速攻を仕掛けよう。",
  ],
  [
    "岩城 大地",
    "ブロッカー",
    199,
    87,
    70,
    64,
    55,
    99,
    66,
    "高い壁で強打を止める。相手の正面に入ろう。",
  ],
  [
    "金森 凪",
    "セッター",
    177,
    68,
    93,
    81,
    96,
    60,
    84,
    "サーブで隅を突き、返球を正確なトスでつなぐ。",
  ],
  [
    "鷹野 燎",
    "サーブ型",
    185,
    89,
    99,
    62,
    63,
    79,
    85,
    "速くて鋭いサーブで試合の主導権を握る。",
  ],
  [
    "榊 悠真",
    "万能型",
    189,
    82,
    76,
    86,
    78,
    91,
    75,
    "レシーブからブロックまで対応する守備の軸。",
  ],
  [
    "三枝 慧",
    "セッター",
    181,
    62,
    85,
    91,
    98,
    73,
    75,
    "拾ってつなぐ堅実派。長いラリーが得意。",
  ],
  [
    "氷室 透",
    "サーブ型",
    179,
    78,
    98,
    83,
    81,
    68,
    84,
    "ライン際のサーブが得意。守備からの切り替えも速い。",
  ],
  [
    "久我 レオン",
    "ブロッカー",
    196,
    94,
    78,
    61,
    59,
    97,
    72,
    "高さとパワーを生かし、ブロックから強打へ。",
  ],
  [
    "橘 晴",
    "万能型",
    182,
    85,
    83,
    85,
    84,
    70,
    86,
    "乱れたボールも拾い、チャンスに変える。",
  ],
  [
    "鋼 蒼士",
    "ブロッカー",
    201,
    82,
    82,
    67,
    61,
    99,
    60,
    "チーム最長身。ネット中央で相手の強打を止める。",
  ],
  [
    "御影 壮",
    "守備型",
    174,
    68,
    83,
    97,
    89,
    64,
    90,
    "強打を受け止めて、次の一球を丁寧につなぐ。",
  ],
  [
    "緋山 焔",
    "エース",
    188,
    98,
    92,
    66,
    58,
    81,
    80,
    "速いサーブと鋭いスパイクで連続得点を狙う。",
  ],
  [
    "風間 湊",
    "守備型",
    171,
    71,
    71,
    99,
    78,
    59,
    98,
    "飛び込みで際どい球まで拾う。後衛の守りに。",
  ],
  [
    "夜凪 零",
    "速攻型",
    184,
    92,
    83,
    73,
    72,
    76,
    94,
    "移動の速さを生かしてサイドから攻め込む。",
  ],
].map(([name, role, cm, ...v], id) => ({
  id,
  name,
  role,
  cm,
  note: v.pop(),
  v,
}));
const lineups = [
    [5, 1, 0, 18, 6, 9],
    [17, 3, 13, 16, 14, 12],
  ],
  abilityNames = [
    "スパイク",
    "サーブ",
    "レシーブ",
    "トス",
    "ブロック",
    "移動速度",
  ];
const slots = ["左翼", "中央", "右翼", "後左", "後中", "後右"];
const who = (p) => cast[lineups[p.s === 1 ? 0 : 1][p.n]];
const tech = [
  ["高速クロス", "クロスの強打が速くなり、相手の反応時間を削る。"],
  ["ハイトス", "通常トスが高く上がり、助走の時間が延びる。"],
  ["ブロック破り", "芯で捉えた強打はブロックの端を抜ける。"],
  ["速い平行", "速攻トスの到達が早く、相手の壁が遅れやすい。"],
  ["ライン狙い", "両サイドを狙う強打は、タイミングがずれても外に流れにくい。"],
  ["追い足", "遠いボールを追うとき、レシーブの初速と最高速が上がる。"],
  ["速攻一閃", "速攻トスから強打すると、球速が大きく上がる。"],
  ["ライン封鎖", "ストレートを選んだブロックは、横の守備範囲が広い。"],
  ["サイド精度", "左右を指定したトスは、崩れた体勢でもネット際に上がる。"],
  ["弾丸サーブ", "強いサーブを黄色で打つと、球速が上がる。"],
  ["ワンタッチ", "強打を指先に当てて、球速を落とし味方につなぐ。"],
  ["片手トス", "遠いパスにも手が届き、トスをつなげられる。"],
  ["フローター", "安全サーブがネットを越えてから横に揺れる。"],
  ["クロス封鎖", "クロスを選んだブロックは、斜めの強打を広く止める。"],
  ["ショートフェイント", "フェイントがネットのすぐ裏に落ちる。"],
  ["遅れ跳び", "ブロックの入力が遅れても高さと幅を保てる。"],
  ["強打吸収", "スパイクを拾うと、セッターへの返球が安定する。"],
  ["高速ストレート", "ストレートの強打が速くなり、奥まで一気に届く。"],
  ["ロングダイブ", "飛び込みレシーブで、さらに遠くの球まで届く。"],
  ["滞空打ち", "遅めにスパイクを打ってもコースと威力が落ちにくい。"],
];
const has = (p, id) => !focus && p && who(p).id === id;
function proc(p) {
  if (!focus && localSide(p.s)) {
    highlight = who(p).name.split(" ")[0] + "　/　" + tech[who(p).id][0];
    until = clock + 0.87;
  }
}
function dial(p, i) {
  return focus || !p ? 0 : (who(p).v[i] - 80) / 20;
}
const skinTones = [
  0xffbd8d, 0xffceae, 0xeaa46e, 0xffc9a2, 0xd99562, 0xffc89f, 0xffbd8a,
  0xbc7646, 0xffc79e, 0xffc394, 0xf3b985, 0xfec295, 0xffc295, 0xbd7846,
  0xfabc8d, 0xf2b687, 0xffc693, 0xffb77d, 0xffc096, 0xffbb92,
];
function suit(p) {
  if (p.worn === who(p).id) return;
  p.worn = who(p).id;
  const a = who(p),
    h = 1.057 + (a.cm - 183) * 0.0033;
  p.height = h;
  p.r.scale.set(h * (1.11 + 0.036 * dial(p, 0)), h, h * 1.115);
  const tone = new T.Color(skinTones[a.id]);
  for (const [attr, indices] of p.paint) {
    for (const i of indices) attr.setXYZ(i, tone.r, tone.g, tone.b);
    attr.needsUpdate = true;
  }
  p.col = undefined;
  p.facing = undefined;
  p.faceAt = undefined;
}
function skinMap(r, skin) {
  let paint = [],
    c = new T.Color(skin);
  r.traverse((o) => {
    if (o.material !== cloth) return;
    const attr = o.geometry.attributes.color,
      indices = [];
    for (let i = 0; i < attr.count; i++)
      if (
        Math.abs(attr.getX(i) - c.r) +
          Math.abs(attr.getY(i) - c.g) +
          Math.abs(attr.getZ(i) - c.b) <
        0.001
      )
        indices.push(i);
    if (indices.length) paint.push([attr, indices]);
  });
  return paint;
}
let inDraft = true,
  attackMode = 0,
  course = 0,
  trainingSide = 1;
const modes = ["助走補助", "自動助走", "手動助走"];
const modeHint = [
  "円の方へ動くと踏み切りまで補助",
  "移動とジャンプは自動。打つことに集中",
  "自分で円まで走る。打てる範囲は広め",
];
const labels = ["", "ストレート", "クロス", "中央奥"];
const heads = [];
const atlas = (src) =>
  new Promise((resolve, reject) => {
    const im = new Image();
    im.onload = () => resolve(im);
    im.onerror = reject;
    im.src = src;
  });
const sheets = ["/g1.webp", "/g2.webp", "/g3.webp"];
const facesReady = Promise.all(sheets.map(atlas)).then(async (images) => {
  for (let i = 0; i < 20; i++) {
    if (i && i % 2 === 0) await new Promise((r) => setTimeout(r, 0));
    const row = [];
    for (const im of images) {
      const size = 144,
        sw = im.width / 5,
        sh = im.height / 4;
      const face = tex(size, size, (c) => {
        c.drawImage(
          im,
          (i % 5) * sw,
          Math.floor(i / 5) * sh,
          sw,
          sh,
          0,
          0,
          size,
          size,
        );
        const pixels = c.getImageData(0, 0, size, size),
          a = pixels.data;
        for (let j = 0; j < a.length; j += 4) {
          const v = a[j + 1] - Math.max(a[j], a[j + 2]);
          if (v > 12) {
            a[j + 3] = Math.max(0, 255 - (v - 12) * 4);
            a[j + 1] = Math.max(a[j], a[j + 2]);
          }
        }
        c.putImageData(pixels, 0, 0);
      });
      face.minFilter = T.LinearMipmapLinearFilter;
      const flip = face.clone();
      flip.wrapS = T.RepeatWrapping;
      flip.repeat.x = -1;
      flip.offset.x = 1;
      flip.needsUpdate = true;
      row.push(face, flip);
    }
    heads.push(row);
    if (star === i && inDraft) paintBust();
  }
  if (!inDraft) render();
});
const faceDir = V(),
  facePoint = V(),
  faceCam = V();
// Account for the forward lean of the entire torso, not just the player's feet.
const testHead = V(),
  tiltAxis = V(),
  tiltFix = new T.Quaternion();
function protectNet(p) {
  if (Math.abs(p.z) > 1.64) return;
  const { r, body, s } = p;
  testHead
    .set(0, 0.738, -0.031)
    .applyQuaternion(body.quaternion)
    .multiply(r.scale)
    .applyQuaternion(r.quaternion);
  const safe = 0.29 * p.height + 0.064,
    depth = s * testHead.z,
    need = safe - s * r.position.z;
  if (depth >= need + 0.07) return;
  // Lift the chest around the planted hips. Leave the root and both shoes in place.
  const span = Math.hypot(testHead.y, depth);
  const desired = need + 0.07 * smooth(-0.07, 0.07, depth - need);
  const pitch =
    Math.asin(cl(desired / Math.max(0.001, span), -0.999, 0.999)) -
    Math.atan2(depth, testHead.y);
  if (pitch > 0) {
    const yaw = r.rotation.y;
    tiltAxis.set(s * Math.cos(yaw), 0, s * Math.sin(yaw));
    body.quaternion.premultiply(tiltFix.setFromAxisAngle(tiltAxis, pitch));
    testHead
      .set(0, 0.738, -0.031)
      .applyQuaternion(body.quaternion)
      .multiply(r.scale)
      .applyQuaternion(r.quaternion);
    // A very low dive may still need a small safety margin.
    const delta = need - s * testHead.z;
    if (delta > 0) {
      r.position.z += s * delta;
      p.shade.position.z = r.position.z;
    }
  }
}
function animateFace(p) {
  if (heads.length !== 20) return;
  const { r, body, head, portrait } = p;
  head.visible = false;
  portrait.visible = true;
  const spin = r.rotation.y + body.rotation.y * 0.39 + head.rotation.y * 0.16;
  faceDir.set(-Math.sin(spin), 0, -Math.cos(spin));
  faceCam.copy(cam.position).sub(facePoint.set(p.x, 1, p.z));
  faceCam.y = 0;
  faceCam.normalize();
  const cross = faceDir.x * faceCam.z - faceDir.z * faceCam.x;
  let d = faceCam.dot(faceDir);
  if (p.facing === undefined || Math.abs(cross) > 0.16) p.facing = cross < 0;
  const left = p.facing;
  let col = d > 0.39 ? 0 : d > -0.33 ? 1 : d > -0.84 ? 2 : 3;
  if (
    p.col !== undefined &&
    Math.abs(d - [0.39, -0.33, -0.84][Math.min(p.col, col)]) < 0.066
  )
    col = p.col;
  p.col = col;
  const f = portrait.material,
    atlasId = who(p).id;
  if (!f.map) f.needsUpdate = true;
  const frame = col === 0 ? 0 : col === 3 ? 2 : 1;
  f.map = heads[atlasId][frame * 2 + Number(left)];
  let til = cl(
    (ball.position.y - 1.7) /
      Math.max(2.3, dist(p, ball.position.x, ball.position.z)),
    -0.23,
    0.45,
  );
  let pitching = body.rotation.x * 0.42 + til + 0.076;
  if (p.run)
    pitching +=
      (0.17 - 0.27 * smooth(-0.09, 0.12, p.run.time)) *
      smooth(-0.45, -0.27, p.run.time) *
      (1 - smooth(0.23, 0.38, p.run.time));
  const target =
    (left ? -1 : 1) * pitching * (col === 3 ? 0.12 : col === 0 ? 0.72 : 1);
  const dt = clock - p.faceAt;
  f.rotation =
    dt >= 0 && dt < 0.2
      ? mix(f.rotation, target, 1 - Math.exp(-dt * 24))
      : target;
  p.faceAt = clock;
  portrait.position.set(0, 0.738, -0.031);
}
function kit(g, n, s, base, trim) {
  const lib = n === 4,
    clothColor = new T.Color(base);
  const jersey = tex(512, 512, (c, w, h) => {
    c.fillStyle = "#" + clothColor.getHexString();
    c.fillRect(0, 0, w, h);
    const poly = (fill, ...pts) => {
      c.beginPath();
      for (let i = 0; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]);
      c.closePath();
      c.fillStyle = fill;
      c.fill();
    };
    const panel = s > 0 ? "#50e6ff" : "#ffcd67";
    const shadow = s > 0 ? "#0b266e" : "#8f1530";
    const grad = c.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, "#ffffff44");
    grad.addColorStop(0.4, "#ffffff00");
    grad.addColorStop(1, "#07103e77");
    c.fillStyle = grad;
    c.fillRect(0, 0, w, h);
    for (const i of [128, 384]) {
      c.save();
      c.translate(i, 0);
      poly(
        "#07133e68",
        -62,
        65,
        -26,
        221,
        -61,
        420,
        -36,
        483,
        -8,
        355,
        12,
        229,
        3,
        91,
      );
      poly(
        shadow,
        -48,
        0,
        -48,
        194,
        -24,
        359,
        -43,
        511,
        45,
        511,
        27,
        384,
        49,
        170,
        45,
        0,
      );
      poly(
        panel,
        -38,
        4,
        -26,
        148,
        15,
        257,
        -12,
        479,
        25,
        364,
        36,
        211,
        7,
        114,
        33,
        4,
      );
      poly("#ffffffdf", -46, 84, -19, 222, -34, 427, -12, 318, -7, 235);
      poly(panel, -8, 475, 12, 377, 16, 408);
      c.fillStyle = shadow;
      c.fillRect(-22, 94, 44, 99);
      c.textAlign = "center";
      c.fillStyle = "white";
      c.font = "900 70px Arial";
      c.fillText([11, 2, 7, 3, 5, 1][n], 0, 169, 39);
      poly(panel, 22, 194, 44, 99, 57, 76, 26, 202, 15, 320);
      poly("#ffffff8c", -58, 11, -45, 18, -35, 102);
      poly("#16294a80", -64, 440, 4, 375, -16, 419, -49, 464);
      c.restore();
    }
    for (let i of [0, 256, 512]) {
      c.save();
      c.translate(i, 0);
      for (let d of [1, -1]) {
        c.save();
        c.scale(d, 1);
        poly(panel, 23, 25, 97, 49, 105, 66, 35, 41);
        poly("#08153668", 95, 91, 70, 158, 50, 190, 76, 172);
        poly("#09154169", 95, 184, 45, 256, 97, 202);
        poly("#05123a80", 110, 274, 50, 391, -7, 422, 74, 362);
        poly("#05123a63", 99, 328, 87, 393, 17, 464, 100, 415);
        poly("#f4faff73", 28, 430, 96, 385, 87, 401);
        poly("#ffffff65", 45, 116, 66, 56, 73, 78);
        poly("#07183859", 96, 456, -8, 491, 55, 468);
        c.restore();
      }
      c.fillStyle = lib && s > 0 ? "#103574" : "white";
      c.textAlign = "center";
      c.font = "900 32px Arial";
      c.fillText(s > 0 ? "AONAGI" : "AKATSUKI", 0, 125, 142);
      c.lineWidth = 9;
      c.strokeStyle = shadow;
      c.font = "900 211px Arial";
      c.strokeText([11, 2, 7, 3, 5, 1][n], 0, 334, 135);
      c.fillText([11, 2, 7, 3, 5, 1][n], 0, 334, 135);
      poly(shadow, -61, 0, 0, 82, 61, 0);
      poly(panel, -48, 0, 0, 60, 48, 0);
      poly("#091536", -30, 0, 0, 38, 30, 0);
      c.restore();
    }
  });
  const ys = [
    [0.17, -0.015],
    [0.183, 0.018],
    [0.17, 0.042],
    [0.185, 0.065],
    [0.165, 0.103],
    [0.16, 0.165],
    [0.176, 0.255],
    [0.204, 0.35],
    [0.218, 0.432],
    [0.215, 0.483],
    [0.154, 0.527],
    [0.087, 0.556],
  ];
  const geo = new T.LatheGeometry(
    ys.map(([a, b]) => new T.Vector2(a, b)),
    20,
  );
  let pos = geo.attributes.position,
    uv = geo.attributes.uv;
  for (let i = 0; i < pos.count; i++) {
    let a = pos.getX(i),
      y = pos.getY(i),
      z = pos.getZ(i);
    uv.setY(i, (y + 0.015) / 0.571);
    z *= 0.715 + 0.061 * Math.sin(22 * y + 3 * a) * cl((0.24 - y) * 7, 0, 1);
    pos.setXYZ(i, a, y + (y < 0.1 ? 0.016 * Math.sin(17 * a + 8 * y) : 0), z);
  }
  geo.computeVertexNormals();
  const shirt = new T.MeshLambertMaterial({ map: jersey });
  shirt.onBeforeCompile = cloth.onBeforeCompile;
  mesh(g, geo, shirt).castShadow = true;
  mesh(g, geo, outline);
}

// Smooth cross-sections share normals. Cuffs and seams are vertex colours,
// so each rigid body part still fits into one outlined mesh.
function contour(g, sections, depth = 1, count = 10) {
  const path = sections.map(([y, r]) => new T.Vector2(r, y));
  const geo = new T.LatheGeometry(path, count).toNonIndexed();
  const rgb = new Float32Array(geo.attributes.position.count * 3);
  const colors = sections.map((a) => mat(a[2]).color);
  const strips = sections.length - 1;
  for (let i = 0; i < rgb.length / 3; i++) {
    const idx = Math.floor(i / 6) % strips;
    colors[idx].toArray(rgb, 3 * i);
  }
  geo.setAttribute("color", new T.BufferAttribute(rgb, 3));
  mesh(g, geo, sections[0][2], 0, 0, 0, 1, 1, depth);
}
function athlete(s, n, x, z) {
  let r = group(),
    body = group(r),
    head = group(body, 0, 0.694, 0),
    skin = [0xffc593, 0xf9bf96, 0xffbd8b, 0xf8b182, 0xffc790, 0xfbc18f][
      (n + (s < 0 ? 2 : 0)) % 6
    ],
    hair = [0x201b23, 0x211f28, 0x9c632d, 0x171623, 0x603622, 0x251f1e][n],
    color =
      n === 4 ? (s === 1 ? 0xf3faff : 0x29334a) : s === 1 ? 0x1554cb : 0xdc2338,
    accent = n === 4 ? 0x234b9a : 0xf2f6ff,
    navy = s > 0 ? 0x0b1b3e : 0x241934;
  const top = group(body);
  const portrait = new T.Sprite(
    new T.SpriteMaterial({
      alphaTest: 0.16,
      transparent: false,
      alphaToCoverage: true,
      depthWrite: true,
      fog: false,
    }),
  );
  portrait.scale.set(0.447, 0.468, 1);
  portrait.visible = false;
  body.add(portrait);
  taper(top, skin, 0, 0.598, 0, 0.069, 0.078, 0.155);
  taper(top, accent, 0, 0.555, 0, 0.089, 0.116, 0.032, 0.84);
  egg(top, navy, 0, -0.035, 0, 0.177, 0.121, 0.128);
  egg(head, skin, 0, 0, -0.01, 0.111, 0.138, 0.111);
  egg(head, hair, 0, 0.064, 0.003, 0.12, 0.101, 0.128);
  egg(head, hair, 0, 0.009, 0.061, 0.11, 0.107, 0.069);
  for (let k = 0; k < 9; k++)
    egg(
      head,
      hair,
      (rand() - 0.5) * 0.158,
      0.123 + rand() * 0.035,
      (rand() - 0.5) * 0.146,
      0.045,
      0.043,
      0.06,
    ).rotation.z = rand() - 0.5;
  for (let j = 0; j < 13; j++) {
    let a = j * 2.4 + 0.14 * n,
      h = j % 3 === 0 ? 0.138 : 0.102;
    let tuft = taper(
      head,
      j % 3 === 1 ? hair + 0x101118 : hair,
      Math.sin(a) * 0.082,
      0.1 + rand() * 0.036,
      Math.cos(a) * 0.087,
      0.002,
      0.048,
      h,
    );
    tuft.rotation.z = -Math.sin(a) * 0.95 + 0.21;
    tuft.rotation.x = Math.cos(a) * 0.95;
  }
  head.scale.setScalar(1.17);
  egg(head, skin, 0, -0.023, -0.118, 0.016, 0.024, 0.017);
  const arms = [],
    legs = [];
  for (let u of [-1, 1]) {
    egg(head, skin, u * 0.108, -0.008, 0, 0.02, 0.036, 0.024);
    egg(head, 0xffffff, u * 0.043, 0.001, -0.113, 0.024, 0.013, 0.007);
    egg(head, 0x162438, u * 0.042, 0, -0.12, 0.012, 0.015, 0.005);
    egg(head, hair, u * 0.043, 0.021, -0.119, 0.025, 0.006, 0.007).rotation.z =
      0.21 * u;

    let arm = group(body, u * 0.196, 0.46, 0),
      fore = group(arm, 0, -0.305, 0);
    const piping = s > 0 ? 0x40edff : 0xffc552,
      sleeve = n % 3 === 2 || (n === 3 && u < 0);
    contour(
      arm,
      [
        [-0.351, 0, skin],
        [-0.332, 0.04, skin],
        [-0.287, 0.049, skin],
        [-0.214, 0.061, skin],
        [-0.152, 0.066, skin],
        [-0.149, 0.078, piping],
        [-0.131, 0.082, accent],
        [-0.117, 0.082, color],
        [-0.045, 0.092, color],
        [0.018, 0.095, color],
        [0.056, 0.075, color],
        [0.083, 0.036, color],
        [0.09, 0, color],
      ],
      1.02,
    );
    const cover = sleeve ? navy : skin;
    contour(
      fore,
      [
        [-0.295, 0.018, skin],
        [-0.267, 0.036, accent],
        [-0.236, 0.04, sleeve ? piping : cover],
        [-0.222, 0.042, cover],
        [-0.135, 0.053, cover],
        [-0.076, 0.062, cover],
        [-0.034, 0.057, cover],
        [0.001, 0.046, cover],
        [0.032, 0.022, cover],
      ],
      1.02,
      9,
    );
    let hand = group(fore, 0, -0.276, 0);
    egg(hand, skin, 0, -0.049, -0.005, 0.048, 0.082, 0.032);
    for (let i = 0; i < 4; i++) {
      let digit = mesh(
        hand,
        tinyOrb,
        skin,
        (i - 1.5) * 0.019,
        -0.111,
        0,
        0.011,
        0.04 - Math.abs(i - 1.5) * 0.004,
        0.012,
      );
      digit.rotation.z = (i - 1.5) * 0.105;
    }
    egg(hand, skin, -u * 0.04, -0.06, -0.01, 0.016, 0.041, 0.018).rotation.z =
      -u * 0.55;
    let thigh = group(r, u * 0.096, -0.016, 0),
      shin = group(thigh, 0, -0.436, 0);
    contour(
      thigh,
      [
        [-0.514, 0, navy],
        [-0.489, 0.062, navy],
        [-0.443, 0.076, navy],
        [-0.394, 0.077, 0x344665],
        [-0.376, 0.074, navy],
        [-0.354, 0.069, skin],
        [-0.295, 0.082, skin],
        [-0.226, 0.092, skin],
        [-0.218, 0.109, piping],
        [-0.205, 0.111, navy],
        [-0.18, 0.112, navy],
        [-0.09, 0.119, navy],
        [-0.007, 0.12, navy],
        [0.066, 0.073, navy],
        [0.084, 0, navy],
      ],
      1.145,
    );
    contour(
      shin,
      [
        [-0.415, 0.039, 0xf1f6ff],
        [-0.34, 0.047, 0xf1f6ff],
        [-0.274, 0.057, color],
        [-0.254, 0.06, accent],
        [-0.239, 0.061, color],
        [-0.222, 0.061, skin],
        [-0.158, 0.066, skin],
        [-0.113, 0.074, skin],
        [-0.067, 0.065, navy],
        [-0.049, 0.068, navy],
        [0, 0.073, navy],
        [0.042, 0.034, navy],
      ],
      1.1,
    );
    let foot = group(shin, 0, -0.413, 0);
    egg(foot, 0xf6fbff, 0, 0.008, -0.054, 0.071, 0.066, 0.143);
    egg(foot, navy, 0, -0.034, -0.056, 0.074, 0.031, 0.15);
    egg(foot, color, 0, 0.026, 0.028, 0.072, 0.053, 0.064);
    egg(foot, accent, 0, 0.035, -0.035, 0.071, 0.038, 0.064);
    egg(foot, piping, 0, -0.035, -0.067, 0.075, 0.017, 0.147);
    egg(foot, color, u * 0.062, 0.008, -0.074, 0.014, 0.019, 0.071).rotation.x =
      -0.44;
    for (let g of [arm, fore, hand, thigh, shin, foot]) pack(g);
    arms.push({ arm, fore, hand, u });
    legs.push({ thigh, shin, foot, u });
  }
  pack(top);
  pack(head);
  kit(top, n, s, color, accent);
  let height = [1.068, 1.08, 1.065, 1.025, 1, 1.045][n];
  r.scale.set(height * 1.115, height, height * 1.13);
  return {
    r,
    body,
    head,
    portrait,
    arms,
    legs,
    paint: skinMap(r, skin),
    s,
    n,
    x,
    z,
    hx: x,
    hz: z,
    tx: x,
    tz: z,
    height,
    shade: flat(scene, shadow, x, 0.014, z, 1.48, 0.92),
    step: rand() * 6,
    spd: 0,
    anim: "",
    age: 5,
    yaw: 0,
    jump: 0,
  };
}
seed = 415;
const people = [];
for (let s of [1, -1])
  for (let n = 0; n < 6; n++)
    people.push(
      athlete(
        s,
        n,
        [-3.03, -0.26, 2.98, -2.79, 0.04, 2.79][n] * s,
        [2.64, 1.56, 2.15, 5.48, 7.06, 5.97][n] * s,
      ),
    );
let audioCtx,
  soundOn = true,
  buffer;
function initSound() {
  if (!soundOn) return;
  try {
    if (!audioCtx) {
      audioCtx = new AudioContext();
      buffer = audioCtx.createBuffer(
        1,
        audioCtx.sampleRate,
        audioCtx.sampleRate,
      );
      let a = buffer.getChannelData(0);
      for (let i = 0; i < a.length; i++) a[i] = Math.random() * 2 - 1;
    }
    if (audioCtx.state === "suspended") audioCtx.resume();
  } catch {}
}
addEventListener("pointerdown", initSound, { capture: true });
addEventListener("keydown", initSound, { capture: true });
function sound(kind) {
  if (!audioCtx || !soundOn || focus) return;
  let ctx = audioCtx,
    t = ctx.currentTime;
  function noise(freq, len, vol, sweep = 1, delay = 0, q = 1) {
    let b = ctx.createBufferSource(),
      f = ctx.createBiquadFilter(),
      g = ctx.createGain(),
      start = t + delay;
    b.buffer = buffer;
    b.loop = true;
    f.type = "bandpass";
    f.Q.value = q;
    f.frequency.setValueAtTime(freq, start);
    f.frequency.exponentialRampToValueAtTime(freq * sweep, start + len);
    g.gain.setValueAtTime(0.0001, start);
    g.gain.exponentialRampToValueAtTime(
      vol,
      start + Math.min(0.03, len * 0.05),
    );
    g.gain.exponentialRampToValueAtTime(0.0001, start + len);
    b.connect(f).connect(g).connect(ctx.destination);
    b.start(start);
    b.stop(start + len);
  }
  if (kind === "point") {
    noise(990, 0.92, 0.24, 1.08);
    noise(2140, 0.29, 0.19, 1.06, 0.05, 65);
    return;
  }
  if (kind === "winner") {
    // A low floor impact and the crowd response, using the existing noise buffer.
    noise(260, 0.185, 0.39, 0.42, 0, 1.8);
    noise(1220, 0.28, 0.17, 1.54, 0.075, 0.65);
    noise(1950, 0.46, 0.098, 0.91, 0.17, 0.86);
    return;
  }
  if (kind === "floor") {
    noise(390, 0.21, 0.34, 0.38, 0, 2);
    noise(1600, 0.075, 0.3, 0.3);
    return;
  }
  if (kind === "shoe") {
    noise(1310, 0.128, 0.084, 1.75, 0, 27);
    return;
  }
  if (kind === "clean") {
    noise(3500, 0.055, 0.29, 0.44, 0, 0.9);
    noise(670, 0.128, 0.24, 0.33, 0.004, 1.55);
    noise(1450, 0.18, 0.085, 0.67, 0.064, 1.3);
    return;
  }
  let k = kind === "smash" ? 1 : kind === "block" ? 0.81 : 0.44;
  noise(2100, 0.096, 0.37 * k, 0.18);
  noise(380, 0.28, 0.39 * k, 0.5, 0.008, 3);
  noise(1800, 0.25, 0.09 * k, 0.4, 0.066);
  let o = ctx.createOscillator(),
    g = ctx.createGain();
  o.frequency.setValueAtTime(184, t);
  o.frequency.exponentialRampToValueAtTime(62, t + 0.14);
  g.gain.setValueAtTime(k * 0.39, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
  o.connect(g).connect(ctx.destination);
  o.start(t);
  o.stop(t + 0.19);
}
let burst = null,
  trail = [],
  freeze = 0,
  level = 1,
  slow = true;
const overlay = $("effects"),
  ctx = overlay.getContext("2d");
function bang(kind, s) {
  sound(kind);
  let big = kind === "smash" || kind === "block";
  burst = {
    pos: ball.position.clone(),
    c: s > 0 ? "#47edff" : "#ff7948",
    t: clock,
    big,
  };
  if (big && !focus) freeze = 0.013;
}
const projected = V();
function screen(v) {
  const q = projected.copy(v).project(cam);
  return [(1 + q.x) * innerWidth * 0.5, (1 - q.y) * innerHeight * 0.5];
}
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const trailPoint = V();
// A single filled path for the spray off the floor. No particles or timers.
function floorSpray(c, x, y, scale, u) {
  const fade = 1 - u;
  c.save();
  c.translate(x, y);
  c.scale(scale, scale);
  c.globalAlpha = fade * fade;
  c.fillStyle = "#fff8bf";
  c.beginPath();
  for (let i = -4; i <= 4; i++) {
    const dx = i * 12,
      dy = -11 - (4 - Math.abs(i)) * 6 - (i % 2 ? 13 : 0);
    const len = (i % 2 ? 0.84 : 1.18) + u;
    c.moveTo(dx * u * 0.85 - 2, dy * u);
    c.lineTo(dx * len, dy * len);
    c.lineTo(dx * u * 0.85 + 2, dy * u);
  }
  c.fill();
  c.restore();
}
function effects() {
  const c = ctx,
    w = innerWidth,
    h = innerHeight,
    scale = Math.min(w / 1100, h / 600);
  c.clearRect(0, 0, w, h);
  if (phase === "serve" || phase === "point" || !flight) trail.length = 0;
  const [bx, by] = screen(ball.position);
  if (flight && phase !== "point") {
    let last = [bx, by];
    c.lineCap = "round";
    // Preserve the arc through the receiver's missed contact instead of
    // starting a second trail just above the floor.
    const line = flight.through,
      vec = trailPoint;
    const f = line ? line.original : flight;
    const elapsed = line && phase === "fall" ? f.d + flight.t : flight.t;
    const clear = line && elapsed >= line.crossAt && !reducedMotion.matches;
    if (clear) {
      // Two tapered strokes along the outgoing direction, behind the ball.
      const a = Math.max(0, (elapsed - 0.144) / f.d);
      vec.lerpVectors(f.from, f.to, a);
      vec.y += 4.905 * f.d * f.d * a * (1 - a) * f.gravity;
      const [x0, y0] = screen(vec);
      const dx = bx - x0,
        dy = by - y0;
      const inv = scale / Math.max(1, Math.hypot(dx, dy));
      c.fillStyle = "#ffd45d";
      c.globalAlpha = 0.88;
      c.beginPath();
      for (let side = -1; side <= 1; side += 2) {
        const nx = -side * dy * inv,
          ny = side * dx * inv;
        c.moveTo(bx - 0.12 * dx + 4 * nx, by - 0.12 * dy + 4 * ny);
        c.lineTo(bx - 0.28 * dx + 9 * nx, by - 0.28 * dy + 9 * ny);
        c.lineTo(x0 + 15 * nx, y0 + 15 * ny);
      }
      c.fill();
    }
    for (let i = 1; i <= 13; i++) {
      let t = (elapsed - i * (clear ? 0.012 : 0.009)) / f.d;
      if (t < 0) break;
      vec.lerpVectors(f.from, f.to, t);
      vec.y += 4.905 * f.d * f.d * t * (1 - t) * f.gravity;
      let next = screen(vec);
      // Start behind the ball so its panels stay readable against the streak.
      if (
        clear &&
        (bx - last[0]) ** 2 + (by - last[1]) ** 2 < (12 * scale) ** 2
      ) {
        last = next;
        continue;
      }
      c.globalAlpha =
        (clear ? 0.93 : burst?.clean && clock - burst.t < 0.22 ? 0.77 : 0.48) *
        (1 - i / 14);
      c.strokeStyle = clear
        ? i < 4
          ? "#fffde0"
          : "#ffbd2c"
        : phase === "dig"
          ? owner < 0
            ? "#66faff"
            : "#ffb241"
          : "#fffbea";
      c.lineWidth = Math.max(1, scale * (14 - i));
      c.beginPath();
      c.moveTo(...last);
      c.lineTo(...next);
      c.stroke();
      last = next;
    }
    c.globalAlpha = 1;
  }
  if (phase === "hit" && owner === me && gestureMode() && aim.visible) {
    const start = screen(flight.to),
      end = screen(aim.position);
    const stroke = strokeNow();
    const editing = stroke && !stroke.done;
    const soft = editing
      ? stroke.soft
      : (queue?.soft ?? pendingForBall()?.soft);
    const tint =
      outMargin(aim.position.x, aim.position.z) > 0
        ? "#ff4357"
        : soft
          ? "#41ffed"
          : "#ffdf48";
    c.save();
    if (editing || pendingForBall()) {
      c.strokeStyle = tint;
      c.globalAlpha = editing ? 0.8 : 0.48;
      c.setLineDash([4, 6]);
      c.lineWidth = 1.65;
      c.beginPath();
      c.moveTo(...start);
      c.lineTo(...end);
      c.stroke();
      c.setLineDash([]);
    }
    // Mark the flanks of the target, leaving players visible at its centre.
    c.globalAlpha = 0.92;
    const pad = cl(w * 0.025, 14, 26);
    c.beginPath();
    for (const side of [-1, 1]) {
      const x = end[0] + side * pad,
        y = end[1];
      c.moveTo(x + 4 * side, y - 3);
      c.lineTo(x, y);
      c.lineTo(x + 4 * side, y + 3);
    }
    c.strokeStyle = "#12234cb5";
    c.lineWidth = 3.6;
    c.stroke();
    c.strokeStyle = tint;
    c.lineWidth = 1.9;
    c.stroke();
    c.restore();
  }
  flightMark();
  if (focus && clip === 3) tactical(c);
  if (!focus && !high && phase === "hit" && actor.jump > 0.15) {
    const [ax, ay] = screen(V(actor.x, actor.jump + 1.48, actor.z)),
      d = actor.s * scale;
    c.save();
    c.globalAlpha = Math.min(0.78, actor.jump);
    c.strokeStyle = actor.s === 1 ? "#7effff" : "#ffa56b";
    c.shadowColor = c.strokeStyle;
    c.shadowBlur = 8;
    for (let j = 0; j < 4; j++) {
      c.lineWidth = scale * (1.3 + j * 0.55);
      c.beginPath();
      c.moveTo(ax - 20 * d, ay + j * 8 * scale);
      c.quadraticCurveTo(
        ax - (39 + j * 6) * d,
        ay + (j * 13 + 6) * scale,
        ax - (57 + j * 8) * d,
        ay + (j * 13 + 49) * scale,
      );
      c.stroke();
    }
    c.restore();
  }
  if (!burst || focus) return;
  if (burst.ground) {
    const u = (clock - burst.t) / 0.36;
    if (u >= 1) return;
    const [x, y] = screen(burst.pos);
    c.save();
    c.globalAlpha = (1 - u) ** 2;
    c.lineWidth = 3.5 * scale;
    c.strokeStyle = "#ffe878";
    c.beginPath();
    c.ellipse(x, y, (12 + u * 84) * scale, (6 + u * 36) * scale, 0, 0, 2 * pi);
    c.stroke();
    c.restore();
    if (burst.lane && !reducedMotion.matches) floorSpray(c, x, y, scale, u);
    return;
  }
  let t = (clock - burst.t) / (burst.big ? 0.29 : 0.18);
  if (t >= 1) return;
  let [x, y] = screen(burst.pos);
  c.save();
  c.translate(x, y);
  c.globalAlpha = (1 - t) ** 1.5;
  c.strokeStyle = burst.clean ? "#fff5ab" : burst.c;
  c.lineWidth = (1 - t) * scale * 6;
  c.beginPath();
  c.arc(0, 0, (0.3 + t) * scale * (burst.big ? 68 : 32), 0, 2 * pi);
  c.stroke();
  let n = burst.big ? 16 : 10;
  for (let j = 0; j < n; j++) {
    c.rotate((2 * pi) / n);
    let d =
      (burst.big ? 44 : 15) *
      scale *
      (0.54 + Math.sin(j * 21) ** 2) *
      (0.5 + t);
    c.fillStyle = j % 3 ? burst.c : "#fff";
    c.beginPath();
    c.moveTo(d, -2 * scale);
    c.lineTo(d * (1.6 + Math.cos(j * 7) * 0.59), 0);
    c.lineTo(d, 2 * scale);
    c.fill();
  }
  if (burst.big && !focus) {
    c.globalAlpha = 0.35 * (1 - t);
    c.fillStyle = "#fff";
    c.beginPath();
    for (let i = 0; i < 46; i++) {
      c.rotate((2 * pi) / 46);
      let d = (0.4 + 0.15 * Math.cos(i * 43) + t * 0.13) * w;
      c.moveTo(d, 0);
      c.lineTo(w * 1.3, -6);
      c.lineTo(w * 1.3, 6);
    }
    c.fill();
  }
  c.restore();
}

function smooth(a, b, t) {
  let u = cl((t - a) / (b - a), 0, 1);
  return u * u * (3 - 2 * u);
}
// Shape-preserving cubic through the preparation, plant, flight, and recovery poses.
function track(t, keys) {
  let i = 0;
  if (t <= keys[0][0]) return keys[0].slice(1);
  while (i + 1 < keys.length && t > keys[i + 1][0]) i++;
  if (i + 1 === keys.length) return keys[i].slice(1);
  let a = keys[i],
    b = keys[i + 1],
    dt = b[0] - a[0],
    u = (t - a[0]) / dt,
    u2 = u * u,
    u3 = u2 * u;
  function slope(n, j) {
    if (n === 0 || n === keys.length - 1) return 0;
    let x = keys[n - 1],
      v = keys[n],
      y = keys[n + 1],
      l = (v[j] - x[j]) / (v[0] - x[0]),
      r = (y[j] - v[j]) / (y[0] - v[0]);
    return l * r <= 0 ? 0 : (2 * l * r) / (l + r);
  }
  let out = [];
  for (let j = 1; j < a.length; j++)
    out.push(
      (2 * u3 - 3 * u2 + 1) * a[j] +
        (u3 - 2 * u2 + u) * dt * slope(i, j) +
        (-2 * u3 + 3 * u2) * b[j] +
        (u3 - u2) * dt * slope(i + 1, j),
    );
  return out;
}
// The marker, manual guidance and the approach spline share one takeoff point.
// Horizontal speed is preserved through the 400 ms between plant and contact.
const hitOffset = 0.207,
  hitDepth = 0.488,
  takeoffSpeed = 0.91,
  jumpTravel = takeoffSpeed * 0.4,
  plantDepth = hitDepth + jumpTravel;
function planRun(p) {
  let lane = flight.to.x - p.s * hitOffset,
    depth = flight.to.z * p.s + hitDepth;
  let gap = cl(p.z * p.s - depth, 1.28, 2.4);
  p.contact = null;
  p.run = {
    time: -rem,
    fromX: p.x,
    fromZ: p.z,
    lane,
    depth,
    duration: rem,
    approachTime: rem,
    automatic: !controlled(p) || attackMode === 1,
    contact: flight.to.clone(),
    gap,
    velocity: takeoffSpeed,
    yaw: p.yaw,
    inX: p.vx,
    inZ: p.vz,
  };
  if (p.run.automatic) limitApproach(p, p.run);
  p.tip = !humanSide(p.s) && cpuSoft;
}
function limitApproach(p, plan) {
  const span = Math.max(0.02, plan.duration - 0.4),
    dz = (plan.depth + jumpTravel) * p.s - p.z,
    dx = plan.lane - p.x;
  const stride = Math.min(
    1,
    (span * 6.2) / Math.max(0.001, Math.hypot(dx, dz)),
  );
  plan.lane = p.x + dx * stride;
  plan.depth = (p.z + dz * stride) * p.s - jumpTravel;
  if (flight.back && plan.depth + jumpTravel < 3.14) plan.footFault = true;
  plan.inX = cl(p.vx, -4.8, 4.8);
  plan.inZ = cl(p.vz, -5.6, 5.6);
}
function runStep(p, dt) {
  const plan = p.run,
    t = (plan.time += dt),
    sign = p.s,
    auto = plan.automatic;
  if (t > 0.74) {
    p.run = null;
    if (!plan.recovering) p.vx = p.vz = 0;
    return false;
  }
  // Once the knees have absorbed the landing, blend back into normal footwork.
  // Preserve momentum when the upper-body follow-through finishes.
  if (
    t > 0.565 &&
    (plan.recovering ||
      (phase !== "point" && p !== actor && p !== guard && p !== second))
  ) {
    plan.recovering = true;
    p.jump = 0;
    return false;
  }
  if (!auto) startAssist(p, plan, t);
  if (!plan.automatic) return jumpDrive(p, plan, t, dt);
  let x0 = p.x,
    z0 = p.z;
  if (plan.automatic) {
    // Decelerate during the two-foot plant, then preserve the horizontal takeoff speed.
    let D = plan.duration,
      X = plan.lane,
      Z = plan.depth,
      forward = plan.velocity;
    if (t < -0.4) {
      const span = Math.max(0.02, D - 0.4),
        u = cl((t + D) / span, 0, 1);
      // Cubic Hermite interpolation starts with the current stride and ends
      // with takeoff velocity, without snapping to the jump on a late input.
      const a = u * (1 - u) * (1 - u) * span,
        b = u * u * (u - 1) * span,
        f = u * u * (3 - 2 * u);
      const offset = 0.062 * Math.min(1, span / 0.42) * Math.sin(pi * u) ** 2;
      p.x = mix(plan.fromX, X, f) + a * plan.inX + offset * sign;
      p.z =
        mix(plan.fromZ, sign * (Z + jumpTravel), f) +
        a * plan.inZ -
        b * forward * sign;
    } else {
      p.x = X;
      const travel =
        t < 0.36
          ? t * forward
          : 0.36 * forward + 0.091 * (1 - Math.exp(-10 * (t - 0.36)));
      p.z = sign * (Z - travel + 0.115 * smooth(0.565, 0.758, t));
    }
    p.vx = (p.x - x0) / dt;
    p.vz = (p.z - z0) / dt;
    const speed = Math.hypot(p.vx, p.vz);
    p.spd = mix(p.spd, cl(speed / 6.9, 0, 1), dt * 18);
    advanceStride(p, speed, dt);
    p.yaw =
      mix(
        plan.yaw,
        0,
        smooth(-plan.duration, Math.max(-0.52, -plan.duration + 0.11), t),
      ) +
      0.17 * Math.sin(pi * cl((t + 0.92) / 0.6, 0, 1));
  }
  p.age = t;
  p.anim = "hit";
  p.jump =
    Math.max(0, 4.905 * (t + 0.4) * (0.422 - t)) * (1 + 0.066 * dial(p, 0));
  if (t >= 0.422 && t - dt < 0.422) sound("shoe");
  return plan.automatic;
}
function attackLegs(p, t, y, wgt) {
  let plan = p.run;
  for (let { thigh, shin, foot, u } of p.legs) {
    let right = u > 0;
    // Explicit ankle positions during the last two ground contacts.
    const g = plan.gap,
      dz0 = p.s * p.z - plan.depth;
    let anchor = right
      ? track(t, [
          [-1.03, g + 0.08, 0],
          [-0.887, g + 0.065, 0],
          [-0.727, (g + 0.49) * 0.5 + 0.104, 0.206],
          [-0.573, 0.49, 0],
          [-0.47, 0.49, 0],
          [-0.405, 0.49, 0.073],
        ])
      : track(t, [
          [-1.03, g - 0.12, 0],
          [-0.86, g - 0.34, 0.07],
          [-0.807, g - 0.46, 0],
          [-0.699, g - 0.46, 0],
          [-0.596, (g - 0.227) * 0.5, 0.212],
          [-0.484, 0.233, 0],
          [-0.426, 0.233, 0],
          [-0.4, 0.24, 0.063],
        ]);
    let ankleZ = (anchor[0] - dz0) / p.height,
      ankleY = 0.063 - y + 0.016 + anchor[1] / p.height;
    let air = track(
      t,
      right
        ? [
            [-0.4, -0.783, 0.09, -0.24],
            [-0.28, -0.732, 0.321, -0.71],
            [-0.115, -0.553, 0.526, -1.06],
            [0.036, -0.573, 0.488, -1.02],
            [0.227, -0.714, 0.225, -0.75],
            [0.405, -0.8, -0.042, -0.18],
            [0.514, -0.66, -0.086, 0.01],
          ]
        : [
            [-0.4, -0.789, -0.1, -0.22],
            [-0.23, -0.776, 0.074, -0.63],
            [-0.046, -0.731, 0.075, -0.8],
            [0.106, -0.762, -0.054, -0.61],
            [0.3, -0.798, -0.18, -0.32],
            [0.421, -0.775, -0.258, -0.09],
            [0.52, -0.61, -0.189, 0.01],
          ],
    );
    let take = smooth(-0.444, -0.369, t),
      land = smooth(right ? 0.379 : 0.366, right ? 0.442 : 0.423, t);
    if (t > 0.25) {
      ankleZ = ((right ? -0.293 : -0.566) - dz0) / p.height;
      ankleY = 0.063 - y + 0.016 + (right ? 0.038 : 0) * (1 - land);
    }
    let airborne = take * (1 - land);
    let z = cl(mix(ankleZ, air[1], airborne), -0.54, 0.61),
      v = mix(ankleY, air[0], airborne);
    let x = u * (0.127 + 0.079 * smooth(0.16, 0.45, t));
    if (t > 0.442 && right) z += 0.048 * smooth(0.55, 0.706, t);
    let d = V(x, v, z),
      len = cl(d.length(), 0.08, 0.8489);
    d.normalize();
    let axis = V(0.26 * u, 0, -1);
    axis.addScaledVector(d, -axis.dot(d)).normalize();
    let h = (len * len + 0.436 ** 2 - 0.413 ** 2) / (2 * len),
      knee = d
        .clone()
        .multiplyScalar(h)
        .addScaledVector(axis, Math.sqrt(Math.max(0, 0.436 ** 2 - h * h)));
    let down = V(0, -1, 0);
    let q1 = new T.Quaternion().setFromUnitVectors(
      down,
      knee.clone().normalize(),
    );
    let q2 = new T.Quaternion().setFromUnitVectors(
      down,
      d.multiplyScalar(len).sub(knee).normalize(),
    );
    let q3 = new T.Quaternion().setFromEuler(
      new T.Euler(air[2] * airborne - u * 0.005, -u * 0.135, 0),
    );
    thigh.quaternion.slerp(q1, wgt);
    shin.quaternion.slerp(q1.clone().invert().multiply(q2), wgt);
    foot.quaternion.slerp(q2.invert().multiply(q3), wgt);
  }
}
const trunk = [
  [-1.08, 0.72, -0.33, -0.06, 0],
  [-0.86, 0.733, -0.49, -0.15, 0.034],
  [-0.754, 0.702, -0.51, 0.164, 0.014],
  [-0.617, 0.652, -0.64, 0.088, 0],
  [-0.512, 0.603, -0.752, -0.088, -0.034],
  [-0.455, 0.705, -0.543, -0.174, -0.06],
  [-0.4, 0.865, -0.185, -0.291, -0.075],
  [-0.271, 0.9, 0.055, -0.582, -0.084],
  [-0.158, 0.889, 0.232, -0.833, -0.085],
  [-0.081, 0.896, 0.124, -0.548, -0.035],
  [0, 0.912, -0.088, 0.095, 0.081],
  [0.104, 0.887, -0.399, 0.737, 0.134],
  [0.209, 0.872, -0.544, 0.841, 0.065],
  [0.333, 0.86, -0.385, 0.552, 0.019],
  [0.419, 0.804, -0.29, 0.337, 0],
  [0.477, 0.664, -0.486, 0.249, -0.037],
  [0.535, 0.568, -0.63, 0.168, -0.064],
  [0.61, 0.626, -0.517, 0.115, -0.032],
  [0.68, 0.726, -0.354, 0.104, 0.014],
  [0.737, 0.737, -0.326, 0.096, 0],
];
// Wrist targets are in the athlete's frame, relative to the shoulder, with the elbow on an anatomically constrained side.
const rightKeys = [
  [-1.02, 0.108, -0.45, 0.179, 0],
  [-0.833, 0.09, -0.437, -0.289, 0],
  [-0.716, 0.19, -0.442, 0.161, -0.09],
  [-0.58, 0.156, -0.301, 0.474, -0.11],
  [-0.504, 0.185, -0.275, 0.503, -0.125],
  [-0.449, 0.135, -0.524, 0.131, 0.02],
  [-0.398, 0.084, -0.418, -0.36, 0.094],
  [-0.301, 0.17, 0.14, -0.427, 0.18],
  [-0.238, 0.215, 0.322, -0.165, 0.22],
  [-0.158, 0.183, 0.345, 0.146, 0.17],
  [-0.098, 0.133, 0.35, 0.26, 0.16],
  [-0.054, 0.05, 0.531, 0.119, 0.096],
  [0, 0.012, 0.522, -0.249, -0.24],
  [0.056, -0.13, 0.102, -0.54, -0.48],
  [0.139, -0.353, -0.241, -0.36, -0.42],
  [0.235, -0.357, -0.394, -0.118, -0.18],
  [0.338, -0.159, -0.479, 0.062, 0.013],
  [0.42, 0.102, -0.447, -0.19, 0.048],
  [0.541, 0.183, -0.329, -0.332, 0.1],
  [0.731, 0.092, -0.489, -0.183, 0],
];
const leftKeys = [
  [-1.02, -0.142, -0.44, -0.19, 0],
  [-0.819, -0.145, -0.437, 0.21, 0],
  [-0.688, -0.158, -0.425, 0.258, 0.02],
  [-0.53, -0.21, -0.271, 0.483, 0],
  [-0.435, -0.172, -0.52, -0.071, 0.07],
  [-0.354, -0.111, -0.168, -0.52, 0.05],
  [-0.245, -0.091, 0.362, -0.404, 0.014],
  [-0.154, -0.07, 0.436, -0.365, 0.04],
  [-0.091, -0.113, 0.19, -0.473, 0.056],
  [0, -0.186, -0.367, -0.305, -0.03],
  [0.135, -0.236, -0.384, -0.122, -0.16],
  [0.29, -0.209, -0.46, 0.17, -0.181],
  [0.441, -0.169, -0.432, -0.225, 0.045],
  [0.53, -0.164, -0.33, -0.36, 0.072],
  [0.73, -0.108, -0.433, -0.21, 0],
];
function swingArms(p, t, weight) {
  let body = p.body,
    inv = body.quaternion.clone().invert();
  for (let { arm, fore, hand, u } of p.arms) {
    const R = u > 0;
    let [x, y, z, curl] = track(t, R ? rightKeys : leftKeys);
    const wind = smooth(-0.63, -0.27, t) * (1 - smooth(-0.22, -0.075, t));
    z += wind * (R ? 0.13 * dial(p, 0) : -0.095 * dial(p, 5));
    y += wind * 0.086 * dial(p, 3);
    let target = V(x, y, z);
    if (R) {
      let blend =
        smooth(-0.101, -0.007, t) *
        (1 - smooth(0.001, p.tip ? 0.153 : 0.095, t));
      let at = p.run.contact.clone().sub(p.r.position);
      at.applyQuaternion(p.r.quaternion.clone().invert())
        .divide(p.r.scale)
        .sub(arm.position.clone().applyQuaternion(body.quaternion));
      at.y -= 0.185;
      at.z += 0.088;
      // A missed swing follows the normal arc instead of reaching across the body.
      blend *= 1 - smooth(0.27, 0.765, Math.hypot(at.x, at.z + 0.22));
      target.lerp(at, blend);
      if (p.tip) {
        const soft = smooth(-0.044, 0.052, t) * (1 - smooth(0.079, 0.31, t));
        target.lerp(
          V(0.013, 0.41, -0.354),
          soft * 0.88 * smooth(0.004, 0.105, t),
        );
        curl = mix(curl, -0.08, soft);
      }
    }
    let L = cl(target.length(), 0.072, 0.5808),
      dir = target.normalize();
    let drawn = R
      ? smooth(-0.362, -0.16, t) * (1 - smooth(-0.013, 0.112, t))
      : 0;
    let axis = V(u * 0.5, -0.28, 1).lerp(V(0.83, -0.24, 0.78), drawn);
    axis.addScaledVector(dir, -dir.dot(axis)).normalize();
    let l = (0.305 ** 2 - 0.276 ** 2 + L * L) / (2 * L);
    let elbow = dir
      .clone()
      .multiplyScalar(l)
      .addScaledVector(axis, Math.sqrt(Math.max(0, 0.305 ** 2 - l * l)));
    let lower = dir.multiplyScalar(L).sub(elbow).normalize();
    let down = V(0, -1, 0),
      q1 = new T.Quaternion().setFromUnitVectors(
        down,
        elbow.normalize().applyQuaternion(inv),
      );
    let q2 = new T.Quaternion().setFromUnitVectors(
      down,
      lower.applyQuaternion(inv),
    );
    arm.quaternion.slerp(q1, weight);
    fore.quaternion.slerp(q1.invert().multiply(q2), weight);
    hand.rotation.set(curl * weight, 0, 0);
  }
}

// Rigs are timed to the ball, not to the instant the input button was pressed.
function cue(p, kind, seconds, location) {
  p.contact = {
    kind,
    at: clock + seconds,
    spot: location.clone(),
    push: 0,
    wide: false,
    started: clock,
    delay: 0,
    side: cl(((location.x - p.x) * p.s) / 1.3, -1, 1),
  };
}
function touchPose(p) {
  const c = p.contact;
  if (!c || p.run) return null;
  let t = clock - c.at;
  // Stay in a loaded stance until the jump, even on a late block.
  const manualBlock = c.kind === "block" && humanSide(p.s);
  const release = manualBlock && !c.active ? 1 - smooth(-0.065, 0.14, t) : 1;
  if (manualBlock && t > -0.422) {
    const rise = c.active
      ? smooth(c.command, c.command + cl(c.at - c.command + 0.025, 0.145, 0.238), clock)
      : 0;
    t = mix(-0.422, t, rise);
  }
  const dig = c.kind === "dig",
    set = c.kind === "set",
    block = c.kind === "block";
  const weight =
    release *
    smooth(
      dig ? -0.405 : set ? -0.545 : -0.67,
      dig ? -0.18 : set ? -0.205 : -0.41,
      t,
    ) *
    (1 -
      smooth(
        block ? 0.49 : dig ? 0.27 : 0.24,
        block ? 0.758 : dig ? 0.62 : 0.53,
        t,
      ));
  if (!weight) return null;
  const low = dig ? (c.sink || 0) * smooth(-0.29, -0.01, t) *
      (1 - smooth(0.10, 0.52, t)) : 0,
    y = cl(c.side, -1, 1);
  let post = dig
    ? track(t, [
        [-0.405, 0.716, -0.45, 0.32],
        [-0.24, 0.597, -0.607, 0.385],
        [-0.108, 0.496, -0.85, 0.415],
        [-0.035, 0.487, -0.79, 0.419],
        [0.022, 0.515, -0.713, 0.414],
        [0.126, 0.609, -0.553, 0.368],
        [0.267, 0.711, -0.369, 0.3],
        [0.44, 0.678, -0.399, 0.27],
      ])
    : set
      ? track(t, [
          [-0.52, 0.698, -0.247, 0.288],
          [-0.307, 0.612, -0.09, 0.248],
          [-0.167, 0.644, 0.072, 0.212],
          [-0.053, 0.759, 0.035, 0.187],
          [0, 0.832, -0.027, 0.167],
          [0.08, 0.865, -0.082, 0.162],
          [0.198, 0.789, -0.125, 0.194],
          [0.285, 0.669, -0.216, 0.242],
          [0.47, 0.719, -0.256, 0.247],
        ])
      : track(t, [
          [-0.68, 0.725, -0.164, 0.243],
          [-0.535, 0.647, -0.269, 0.242],
          [-0.456, 0.565, -0.409, 0.219],
          [-0.354, 0.876, -0.031, 0.151],
          [-0.202, 0.9, 0.046, 0.12],
          [-0.028, 0.913, -0.176, 0.097],
          [0.117, 0.9, -0.21, 0.11],
          [0.252, 0.883, -0.068, 0.14],
          [0.37, 0.824, -0.125, 0.174],
          [0.476, 0.572, -0.556, 0.268],
          [0.624, 0.725, -0.243, 0.215],
          [0.75, 0.71, -0.21, 0.224],
        ]);
  let [height, tilt, stance] = post;
  let turn = 0,
    lean = 0;
  if (dig) {
    const settle = smooth(0.025, 0.17, t) * (1 - smooth(0.19, 0.48, t));
    height -= settle * (0.046 + 0.048 * p.dive);
    tilt -= settle * (0.06 + 0.082 * p.dive);
    height -= low * 0.108;
    tilt -= low * 0.265;
    lean = -y * 0.16 - low * y * 0.155;
    turn = -y * 0.245 + c.push * 0.135 * smooth(0.01, 0.23, t);
    stance += 0.064 * low;
  }
  if (set) {
    turn = -c.push * 0.409 * smooth(-0.087, 0.16, t);
    lean = -c.push * 0.116 * smooth(-0.02, 0.105, t);
  }
  if (block) {
    lean = -0.078 * y;
    turn = -0.082 * y;
  }
  return { c, t, weight, height, tilt, stance, turn, lean, low };
}
function pointArm(limb, p, target, pole, palm, blend, spread) {
  const { arm, fore, hand, u } = limb,
    inv = p.body.quaternion.clone().invert();
  const shoulder = arm.position.clone().applyQuaternion(p.body.quaternion);
  const dir = target.sub(shoulder),
    len = cl(dir.length(), 0.054, 0.58098);
  dir.normalize();
  pole.addScaledVector(dir, -pole.dot(dir)).normalize();
  const along = (0.305 * 0.305 - 0.276 * 0.276 + len * len) / (2 * len);
  const elbow = dir
    .clone()
    .multiplyScalar(along)
    .addScaledVector(
      pole,
      Math.sqrt(Math.max(0, 0.305 * 0.305 - along * along)),
    );
  const lower = dir.multiplyScalar(len).sub(elbow);
  const down = V(0, -1, 0);
  const q1 = new T.Quaternion().setFromUnitVectors(
    down,
    elbow.normalize().applyQuaternion(inv),
  );
  const q2 = new T.Quaternion().setFromUnitVectors(
    down,
    lower.normalize().applyQuaternion(inv),
  );
  const q3 = new T.Quaternion().setFromUnitVectors(
    down,
    palm.normalize().applyQuaternion(inv),
  );
  // Interpolate the bone directions in the same space. Independent local rotations can flip at 180 degrees.
  const prevUpper = arm.quaternion.clone(),
    prevLower = prevUpper.clone().multiply(fore.quaternion);
  function toward(q, goal) {
    const base = down.clone().applyQuaternion(q),
      next = down.clone().applyQuaternion(goal);
    const delta = new T.Quaternion().setFromUnitVectors(base, next);
    return new T.Quaternion().slerp(delta, blend).multiply(q);
  }
  const upper = toward(prevUpper, q1),
    lowerQ = toward(prevLower, q2),
    palmQ = toward(prevLower.clone().multiply(hand.quaternion), q3);
  arm.quaternion.copy(upper);
  fore.quaternion.copy(upper).invert().multiply(lowerQ);
  hand.quaternion.copy(lowerQ).invert().multiply(palmQ);
  hand.scale.set(1 + blend * spread, 0.99, 1);
}
function contactArms(p, k) {
  const { t, c, weight, low } = k;
  const impact = c.spot
    .clone()
    .sub(p.r.position)
    .applyQuaternion(p.r.quaternion.clone().invert())
    .divide(p.r.scale);
  for (let limb of p.arms) {
    const u = limb.u;
    if (c.kind === "dig") {
      const [spread, high, fwd] = track(t, [
        [-0.39, 0.284, 0.081, -0.457],
        [-0.251, 0.176, 0.029, -0.63],
        [-0.115, 0.049, 0.013, -0.815],
        [0.015, 0.042, 0.061, -0.855],
        [0.147, 0.052, 0.249, -0.763],
        [0.31, 0.139, 0.135, -0.572],
        [0.508, 0.251, 0.013, -0.382],
      ]);
      const side = cl(impact.x, -0.29, 0.29);
      let wrist = V(
        u * spread + side * 0.53 + low * c.side * 0.11,
        high,
        -0.02 + fwd - 0.13 * low,
      );
      const position = V(
        u * 0.038 + side,
        impact.y - 0.19,
        cl(impact.z - 0.174, -1.06, -0.63),
      );
      wrist.lerp(
        position,
        smooth(-0.145, -0.021, t) * (1 - smooth(0.015, 0.161, t)),
      );
      if (c.reachSide) {
        const stretch = smooth(c.stretchAt, c.stretchAt + 0.095, clock) * (1 - smooth(0.08, 0.38, t));
        if (c.reachSide === u) {
          wrist.x += u * stretch * 0.12;
          wrist.z -= stretch * 0.06;
        } else wrist.lerp(V(u * 0.43, -0.09, -0.22), stretch);
      }
      const aim = V(-u * 0.055, 0.036 + high * 0.5, -0.234);
      pointArm(limb, p, wrist, V(u * 0.375, -1, 0.047), aim, weight, 0);
    } else if (c.kind === "set") {
      const [spread, h, fwd] = track(t, [
        [-0.505, 0.252, 0.28, -0.289],
        [-0.303, 0.193, 0.545, -0.317],
        [-0.153, 0.148, 0.757, -0.244],
        [-0.07, 0.129, 0.79, -0.21],
        [-0.026, 0.127, 0.753, -0.207],
        [0.082, 0.123, 0.982, -0.22],
        [0.167, 0.171, 0.947, -0.291],
        [0.27, 0.246, 0.685, -0.224],
        [0.44, 0.278, 0.344, -0.255],
      ]);
      let release = smooth(-0.027, 0.155, t) * (1 - smooth(0.217, 0.425, t));
      const wrist = V(u * spread + release * c.push * 0.289, h, fwd);
      const touch = V(
        u * 0.12 + cl(impact.x, -0.123, 0.123),
        cl(impact.y - 0.223, 0.708, 0.946),
        cl(impact.z + 0.016, -0.34, -0.126),
      );
      wrist.lerp(
        touch,
        smooth(-0.105, -0.031, t) * (1 - smooth(-0.008, 0.085, t)),
      );
      pointArm(
        limb,
        p,
        wrist,
        V(u * 0.72, -0.92, 0.37),
        V(
          -u * 0.056 + release * c.push * 0.134,
          0.12,
          -0.035 - 0.051 * release,
        ),
        weight,
        0.29,
      );
    } else {
      const [spread, h, fwd] = track(t, [
        [-0.69, 0.24, 0.417, -0.333],
        [-0.49, 0.198, 0.343, -0.408],
        [-0.408, 0.2, 0.539, -0.406],
        [-0.29, 0.205, 0.879, -0.28],
        [-0.184, 0.221, 1.021, -0.196],
        [-0.082, 0.225, 1.015, -0.256],
        [0.022, 0.238, 0.972, -0.375],
        [0.118, 0.236, 0.961, -0.351],
        [0.226, 0.214, 0.96, -0.264],
        [0.363, 0.218, 0.721, -0.303],
        [0.49, 0.233, 0.278, -0.417],
        [0.68, 0.308, 0.173, -0.32],
      ]);
      const press = smooth(-0.2, -0.012, t) * (1 - smooth(0.13, 0.3, t));
      const reach = cl(impact.x, -0.216, 0.216) * press;
      const target = V(
        u * (spread + (c.wide ? 0.098 : -0.084) * press) + reach,
        h - 0.066 * press,
        fwd - 0.13 * press,
      );
      pointArm(
        limb,
        p,
        target,
        V(u, 0.087, -0.48),
        V(u * 0.011, 0.149, -0.028 - 0.135 * press),
        weight,
        0.53,
      );
    }
  }
}
function contactClock(p, stepSeconds) {
  const c = p.contact;
  if (!c) return;
  const t = clock - c.at;
  if (t > 0.78) {
    p.contact = null;
    return;
  }
  if (c.kind === "dig") {
    const gap = (c.spot.x - p.x) * p.s;
    c.sink = mix(c.sink || 0, p.dive, Math.min(1, stepSeconds * 23));
    // Commit the reaching arm near contact. Keep it stable during recovery.
    if (t < 0 && !c.reachSide && t > -0.125 && p.dive && Math.abs(gap) > 0.47) {
      c.reachSide = Math.sign(gap);
      c.stretchAt = clock;
    }
  }
  if (c.kind === "block") {
    const jumped = c.active || !humanSide(p.s);
    const d = t - c.delay,
      alt = jumped ? Math.max(0, 4.905 * (d + 0.385) * (0.415 - d)) : 0;
    let rise = c.active
      ? smooth(c.command, c.command + (has(p, 15) ? 0.145 : 0.215), clock)
      : 1;
    p.jump = alt * (c.active ? 1.07 : 1.02) * rise * (1 + 0.072 * dial(p, 4));
  } else if (c.kind === "set") {
    p.jump = Math.max(0, 4.905 * (t + 0.069) * (0.224 - t));
  }
}

// A player's base lane is preserved while the formation follows the expected next contact.
function take(p, role, x, z) {
  p.role = role;
  p.tx = cl(x, -4.26, 4.26);
  p.tz = p.s * cl(z, 0.42, 8.87);
}
function route(p, role, x, z) {
  take(p, role, x * p.s, z);
}
function coverTeam(s, hitter, passer, hitX, quick) {
  if (smallGame()) return triCover(s, hitter, passer, hitX);
  let a = hitX * s,
    sign = Math.sign(a || 1);
  const front = side(s).filter((p) => p !== hitter && p !== passer && p.n < 3);
  route(passer, "cover", a - sign * 1.64, 2.61);
  for (let f of front)
    route(f, "cover", a - sign * (Math.abs(a) > 1.6 ? 3.36 : 2.76), 3.33);
  let backs = side(s)
    .filter((p) => p.n >= 3)
    .sort((l, r) => Math.abs(l.hx - hitX) - Math.abs(r.hx - hitX));
  route(backs[0], "short", a * 0.9 + sign * 0.5, quick ? 4.05 : 3.64);
  route(backs[1], "deep", a * 0.36, 5.53);
  route(backs[2], "deep", -sign * 2.42, 6.72);
}
function availableSetter(s, receiver) {
  const pref = [1, 2, 0].map((n) => at(s, n));
  return (
    pref.find(
      (p) =>
        p !== receiver &&
        !p.run &&
        p.jump < 0.04 &&
        !(p.contact?.kind === "block" && clock - p.contact.at < 0.455),
    ) ||
    pref.find((p) => p !== receiver && !p.run) ||
    pref.find((p) => p !== receiver)
  );
}
function organizePass(s, receiver, x, z, kind) {
  let a = x * s,
    d = Math.abs(z);
  const setter = availableSetter(s, receiver);
  const partner = side(s)
    .filter((p) => p !== receiver && p !== setter && !p.run)
    .sort((u, v) => dist(u, x, z) - dist(v, x, z))[0];
  for (const p of side(s)) {
    if (p === receiver) {
      p.role = kind === "cover" ? "pickup" : "pass";
      continue;
    }
    let lane = p.hx * s;
    if (p === setter)
      route(p, "setter", a * 0.12 + 0.48, 1.48 + cl((d - 5) * 0.1, 0, 0.5));
    else if (fourGame() && p.n === 3) route(p, "deep", a * 0.24, 7.3);
    else if (p === partner)
      route(
        p,
        "backup",
        a + (lane > a ? 1.33 : -1.33),
        cl(d + 1.72, 2.28, 8.63),
      );
    else if (p.n < 3) route(p, "approach", lane * 1.15, 3.77);
    else
      route(
        p,
        "balance",
        lane * 0.855 + a * 0.147,
        cl(5.33 + 0.22 * d, 4, 7.58),
      );
  }
  if (smallGame()) return triDefense(-s, -a);
  for (const p of side(-s)) {
    let lane = p.hx * p.s;
    if (p.n < 3)
      route(p, "read", lane * 0.827 - 0.16 * a, 1.23 + 0.19 * Math.abs(lane));
    else route(p, "base", lane - 0.105 * a, p.n === 4 ? 6.86 : 5.39);
  }
}
function organizeSet(s, passer, setter, x, z) {
  const lane = x * s;
  for (let p of side(s)) {
    if (p === setter) {
      p.role = "setter";
      continue;
    }
    if (fourGame() && p.n === 3) {
      route(p, "pipe", -0.32, 5.62);
      continue;
    }
    let a = p.hx * s;
    if (p.n < 3)
      route(
        p,
        "approach",
        a * 1.14 + (a === 0 ? 0.12 : 0),
        Math.max(3.83, Math.abs(z) + 1.39),
      );
    else if (p === passer) route(p, "balance", a * 0.77 + lane * 0.23, 5.44);
    else route(p, "deep", a * 0.87 + lane * 0.17, p.n === 4 ? 6.27 : 5.96);
  }
  if (smallGame()) return triDefense(-s, -lane);
  for (let p of side(-s)) {
    let a = p.hx * p.s;
    if (p.n < 3)
      route(p, "read", a * 0.81 - lane * 0.15, 0.94 + 0.08 * Math.abs(a));
    else route(p, "base", a - lane * 0.117, p.n === 4 ? 6.83 : 5.49);
  }
}
function trackPlay(p, dx, dz) {
  let x = dx,
    z = dz;
  if (!p.run && p !== actor && p !== guard && p !== second) {
    const eta = flight ? smooth(0.16, 0.86, flight.t / flight.d) : 0;
    if (phase === "hit") {
      if (p.role === "short" || p.role === "cover") {
        x += cl(flight.to.x - p.tx, -1.42, 1.42) * 0.19 * eta;
        z -= p.s * 0.195 * eta;
      } else if (p.role === "deep") z -= p.s * eta * 0.41;
      else if (p.s !== owner) {
        x += cl(blockX - p.tx, -2.17, 2.17) * 0.152 * eta;
        z -= p.s * 0.26 * eta;
      }
    } else if (phase === "dig" || phase === "set") {
      if (p.role === "read")
        x += cl(ball.position.x - p.tx, -2, 2) * 0.16 * eta;
      if (p.role === "balance" || p.role === "base")
        x += cl(ball.position.x - p.tx, -2, 2) * 0.13;
      if (p.role === "backup") z -= 0.34 * p.s * eta;
      // Yield the receiver's lane before arriving, including near the end line.
      if (
        phase === "dig" &&
        p.s === owner &&
        (p.role === "backup" || p.role === "deep" || p.role === "approach")
      ) {
        const dz = (p.tz - actor.tz) * p.s,
          dx = p.tx - actor.tx;
        if (Math.abs(dz) < 1.1 && Math.abs(dx) < 2.15) {
          const sign = actor.tz * p.s > 6.75 ? -1 : 1;
          z += sign * (1.44 - dz * sign) * smooth(0, 0.42, flight.t / flight.d);
        }
      }
    }
  }
  return [x, z];
}
function deflect(s, bx, bz, power, cover, reach, blocker) {
  const ratio = cover / Math.max(0.06, reach),
    angle = cl((bx - blocker.x) / Math.max(0.13, reach), -1, 1);
  const sign = Math.sign(bx || s);
  const steep =
    (ratio < 0.24 && power < 0.78) ||
    (ratio < 0.2 && combo >= 3 && power < 0.93) ||
    (humanSide(-s) && defense?.q > 0.86 && ratio < 0.33);
  const line = cl(
    bx - sign * (0.76 + 0.06 * Math.min(4, combo)) + angle * 0.91,
    -4.14,
    4.14,
  );
  const dest =
    (steep
      ? 0.96
      : 2.15 + 0.81 * ratio + 0.31 * Math.abs(Math.sin(combo * 1.8))) * s;
  const dt = steep ? 0.234 : 0.493 + 0.17 * ratio + 0.086 * power;
  memory[-s].soft = 0;
  phase = "rebound";
  aerial(bx, 2.94, 0, 0.128);
  owner = s;
  flight.blockReturn = {
    s,
    x: line,
    z: dest,
    dt,
    steep,
    blocker,
    hitter: actor,
  };
  if (blocker.contact) blocker.contact.spot.set(bx, 2.94, 0);
}
function beginCover(rebound) {
  let { s, x, z, dt, steep, hitter } = rebound;
  if (training && !focus) {
    phase = "drop";
    aerial(x, 0.14, z, 0.33);
    return;
  }
  // No teleporting to a stuffed ball. A teammate must be in position before the ball hits the ground.
  let pool = side(s)
    .filter((p) => p !== hitter && !p.run && p.jump < 0.08)
    .map((p) => {
      let ahead = p.role === "cover" || p.role === "short",
        latency = ahead ? 0.042 : 0.133;
      let travel = dist(p, x, z + s * 0.76),
        slack = (dt - latency - 0.076) * 5.4 + 0.58 - travel;
      return { p, travel, slack, latency };
    })
    .sort((a, b) => b.slack - a.slack);
  if (
    !pool.length ||
    pool[0].slack < -0.15 ||
    (steep && pool[0].travel > 0.62)
  ) {
    phase = "drop";
    aerial(x, 0.14, z, dt + 0.095);
    return;
  }
  const { p, slack, travel, latency } = pool[0];
  stance();
  owner = s;
  actor = p;
  selected = s === 1 ? p : at(1, 1);
  guard = second = defense = null;
  phase = "dig";
  p.dive = cl(0.92 - slack * 0.62, 0.18, 1);
  p.delay = latency;
  p.tx = x;
  p.tz = z + s * (0.84 + 0.102 * p.dive);
  teamHit = 0.75;
  organizePass(s, p, x, z, "cover");
  aerial(x, 0.84, z, dt);
  flight.kind = "cover";
  flight.pressure = -slack;
  flight.attacker = hitter;
  cue(p, "dig", dt, flight.to);
  say("カバー！", dt * 0.78);
}

// A full cycle is two steps. Short adjustment steps stay quick as the
// athlete slows down. The stance travels exactly speed * contact time.
function cadence(speed) {
  return Math.min(3.55, 1.12 + speed * 0.32);
}
function advanceStride(p, speed, dt) {
  p.step += 2 * pi * cadence(speed) * Math.min(1, speed / 0.65) * dt;
}
// Scratch space for sequential two-bone solves. Nothing is retained by a rig.
const downLeg = V(0, -1, 0),
  kneeDir = V(),
  shinDir = V(),
  shinQ = new T.Quaternion(),
  soleQ = new T.Quaternion(),
  soleAngle = new T.Euler();
function legsPose(p, y, up, wide, sideStep) {
  const yaw = p.r.rotation.y,
    C = Math.cos(yaw),
    S = Math.sin(yaw),
    r = p.r;
  const gx = p.gaitX ?? 0,
    gz = p.gaitZ ?? 0;
  const speed = Math.sqrt(gx * gx + gz * gz);
  const walk = smooth(0.06, 1.82, speed);
  // A shuffle stays wide and low. Shorten support to prevent feet crossing.
  const support = 0.47 - 0.105 * smooth(1, 6.5, speed) - 0.075 * sideStep;
  const planted = support / cadence(speed);
  const vx = cl(((C * gx - S * gz) * planted) / r.scale.x, -0.54, 0.54),
    vz = cl(((S * gx + C * gz) * planted) / r.scale.z, -0.74, 0.74);
  const spread = mix(wide, 0.085 + 0.184 * sideStep, walk);
  const height =
    (0.082 + 0.115 * cl(speed / 6.7, 0, 1)) * (1 - 0.42 * sideStep) * walk;
  const stagger =
    (0.136 + 0.05 * Math.sin(p.n * 8)) * (1 - walk) + 0.057 * sideStep;
  for (let { u, thigh, shin, foot } of p.legs) {
    const cycle = p.step / (2 * pi) + (u > 0 ? 0.5 : 0),
      phase = cycle - Math.floor(cycle),
      sw = cl((phase - support) / (1 - support), 0, 1);
    // Ease the heel up just after toe-off and unfold the shin before landing.
    const arc = sw * (1 - sw);
    const lift = 16 * arc * arc * height * (1.23 - 0.46 * sw);
    const stride =
      phase < support
        ? 0.5 - phase / support
        : sw * sw * (3 - 2 * sw) -
          0.5 -
          ((1 - support) / support) * arc * (1 - 2 * sw) * (1 - 3.6 * arc);
    let dx = u * spread + stride * vx,
      dz = u * stagger + stride * vz;
    let dy = 0.08 - y + lift;
    // Keep the trailing foot planted as the hips move into a lunge.
    if (p.contact?.kind === "dig") {
      const leanX = r.position.x - p.x,
        leanZ = r.position.z - p.z;
      const plant = (u === 1 ? 0.78 : 0.51) / p.height;
      dx -= (C * leanX - S * leanZ) * plant;
      dz -= (S * leanX + C * leanZ) * plant;
    }
    const k = cl(up * 2.3, 0, 1);
    const wall = p.contact?.kind === "block",
      platform = p.contact?.kind === "dig";
    dx += u * 0.065 * p.brake;
    dz -= u * 0.039 * p.brake;
    if (platform) dz += u * cl(clock - p.contact.at + 0.32, 0, 0.32) * 0.29;
    dx = mix(dx, u * 0.11, k);
    dy = mix(dy, wall ? -0.807 : -0.637 + u * 0.052, k);
    dz = mix(dz, wall ? 0.085 : 0.29 + 0.17 * u, k);
    let len = Math.hypot(dx, dy, dz),
      d = cl(len, 0.05, 0.848);
    let ux = dx / len,
      uy = dy / len,
      uz = dz / len;
    let ax = u * (0.362 + 0.21 * sideStep),
      az = -0.94,
      proj = ax * ux + az * uz;
    let px = ax - proj * ux,
      py = -proj * uy,
      pz = az - proj * uz;
    let h = (d * d + 0.436 ** 2 - 0.413 ** 2) / (2 * d),
      w = Math.sqrt(Math.max(0, 0.436 ** 2 - h * h)) / Math.hypot(px, py, pz);
    const knee = kneeDir.set(h * ux + w * px, h * uy + w * py, h * uz + w * pz);
    const q = shinQ.setFromUnitVectors(
      downLeg,
      shinDir
        .set(ux * d, uy * d, uz * d)
        .sub(knee)
        .normalize(),
    );
    thigh.quaternion.setFromUnitVectors(downLeg, knee.normalize());
    shin.quaternion.copy(thigh.quaternion).invert().multiply(q);
    foot.quaternion
      .copy(q)
      .invert()
      .multiply(
        soleQ.setFromEuler(
          soleAngle.set(
            lift * (3.75 * sw - 3.55) - 0.81 * k,
            -u * (0.165 + 0.1 * sideStep),
            0,
          ),
        ),
      );
  }
}
function pose(p) {
  let { s, r, arms, body, head, height, age: a, anim: m } = p,
    walk = cl(p.spd, 0, 1),
    up = p.jump;
  // Resolve velocity in the athlete's frame, including a retreat facing the net.
  const yaw = (s === 1 ? 0 : pi) + p.yaw;
  r.rotation.y = yaw;
  const gx = p.gaitX || 0,
    gz = p.gaitZ || 0;
  const along = -(gx * Math.sin(yaw) + gz * Math.cos(yaw)),
    sideStep = smooth(
      0.6,
      3.4,
      Math.abs(gx * Math.cos(yaw) - gz * Math.sin(yaw)) -
        0.48 * Math.abs(along),
    ),
    forward = cl(along / 1.7, -1, 1),
    pumpPhase = Math.cos(p.step - 0.14) * forward,
    loadPhase = Math.cos(2 * p.step - 2.48);
  const ease = (x) => {
      let t = cl(x, 0, 1);
      return t * t * (3 - 2 * t);
    },
    pulse = (early, late) => ease(1 - Math.abs(a) / (a < 0 ? early : late));
  let dig = m === "dig" ? pulse(0.29, 0.42) : 0,
    set = m === "set" ? pulse(0.35, 0.34) : 0,
    hit = m === "hit" ? pulse(0.4, 0.41) : 0,
    block =
      m === "block"
        ? ease((a + 0.368) / 0.246) * (1 - ease((a - 0.115) / 0.34))
        : 0,
    ready = m === "hold" ? 1 :
      m === "hit" && phase === "throw" && p === actor ? 1 - smooth(-0.51, -0.29, a) : 0;
  if (p.contact) {
    dig = 0;
    set = 0;
    block = 0;
  }
  let loading =
    m === "hit" || (m === "block" && !p.contact)
      ? ease(1 - Math.abs(Math.abs(a) - 0.41) / 0.18)
      : 0;
  loading *= 1 - ready;
  let dive = dig * p.dive,
    alert = p.alert ?? 0,
    relax = phase === "point" ? ease((1.85 - wait) * 3) : 0;
  let crouch = cl(
    0.32 +
      0.205 * p.brake +
      p.readiness * 0.176 +
      alert * 0.15 +
      0.07 * Math.sin(p.n * 3.75) +
      0.35 * dive +
      loading * 0.44 +
      0.12 * walk +
      0.35 * dig +
      0.044 * Math.sin(clock * 3 + p.n * 2) -
      up * 0.69 -
      0.35 * ready -
      0.2 * set -
      relax * 0.33,
    0,
    1,
  );
  let bend = 0.29 + 0.71 * crouch,
    wide = 0.155 + 0.318 * crouch;
  let thrust = ease((a + 0.15) / 0.31);
  body.rotation.x =
    -0.135 -
    0.26 * dive -
    crouch * 0.72 -
    0.32 * dig +
    0.167 * set +
    0.16 * block +
    0.14 * ready +
    (0.46 - thrust * (p.tip ? 0.39 : 0.78)) * hit +
    0.034 * walk * loadPhase +
    0.12 * walk * (1 - forward);
  body.rotation.y =
    hit * mix(-0.83, 0.74, thrust) +
    0.175 * pumpPhase * walk +
    p.s * 0.115 * (1 - hit);
  body.rotation.z =
    cl(-(p.gaitX || 0) * 0.027 * s + p.sway, -0.285, 0.285) + hit * 0.1;
  head.rotation.x =
    -body.rotation.x * 0.73 +
    0.08 +
    cl((ball.position.y - 1.5) * 0.13, -0.1, 0.31);
  head.rotation.y =
    -body.rotation.y * 0.62 + cl(p.turnSpeed * 0.046, -0.27, 0.27);
  let y =
    0.083 +
    0.84 * Math.cos(bend) * Math.cos(wide) -
    0.024 * walk * loadPhase -
    0.046 * walk;
  const running = walk * (1 - Math.max(dig, set, block, hit, ready, loading));
  y = mix(
    y,
    0.757 -
      0.081 * sideStep -
      0.051 * p.brake -
      (0.036 - 0.017 * sideStep) * loadPhase,
    running,
  );
  y = mix(y, 0.908, ease(up * 1.9));
  const t = p.run?.time ?? 9;
  const w = p.run
    ? smooth(
        -p.run.approachTime,
        Math.max(-0.73, -p.run.approachTime + 0.13),
        t,
      ) *
      smooth(-1.04, -0.754, t) *
      (1 - smooth(0.561, 0.734, t))
    : 0;
  if (w) {
    let [hips, pitch, turn, lean] = track(t, trunk);
    const coil = smooth(-0.85, -0.48, t) * (1 - smooth(-0.32, -0.07, t));
    const style = cl(dial(p, 0) - 0.6 * dial(p, 5), -1, 1) * coil;
    hips -= 0.048 * style;
    pitch -= 0.16 * style;
    turn -= 0.23 * style;
    // Show the outside shoulder and gather for the CPU's committed shot.
    if (
      !humanSide(s) &&
      !training &&
      phase === "hit" &&
      actor === p &&
      wall?.attack
    ) {
      const read = smooth(-1, -0.54, t) * (1 - smooth(-0.25, -0.068, t));
      const angle =
        wall.attack === 3
          ? 0
          : (wall.attack === 1 ? 1 : -1) * Math.sign(flight.to.x || s) * s;
      turn -= angle * 0.54 * read;
      lean -= angle * 0.154 * read;
      if (cpuSoft) pitch += 0.19 * read;
    }
    if (p.tip) {
      let k = smooth(-0.04, 0.078, t) * (1 - smooth(0.093, 0.344, t));
      pitch += 0.18 * k;
      turn -= 0.33 * k;
    }
    y = mix(y, hips, w);
    body.rotation.set(
      mix(body.rotation.x, pitch, w),
      mix(body.rotation.y, turn, w),
      mix(body.rotation.z, lean, w),
      "ZXY",
    );
    head.rotation.x = -body.rotation.x * 0.83 + 0.11;
  }
  for (const a of p.arms) a.hand.scale.setScalar(1);
  const action = touchPose(p);
  if (action) {
    const { weight: f, height: h, tilt, turn, lean, stance } = action;
    y = mix(y, h, f);
    wide = mix(wide, stance, f);
    body.rotation.set(
      mix(body.rotation.x, tilt, f),
      mix(body.rotation.y, turn, f),
      mix(body.rotation.z, lean, f),
      "ZXY",
    );
    head.rotation.x = mix(
      head.rotation.x,
      -body.rotation.x * 0.84 +
        cl((ball.position.y - 1.28) * 0.18, -0.15, 0.29),
      f,
    );
    head.rotation.y = mix(head.rotation.y, -body.rotation.y * 0.44, f);
  }
  const shading =
    p === guard && phase === "hit" && wall?.choice
      ? (wall.choice === 1 ? 1 : -1) *
        Math.sign(flight.to.x || owner) *
        p.s *
        smooth(0, 0.24, dur - rem) *
        (1 - smooth(-0.39, -0.105, -rem))
      : 0;
  if (shading) {
    body.rotation.z -= 0.22 * shading;
    body.rotation.y -= 0.27 * shading;
    head.rotation.y += 0.18 * shading;
    wide += Math.abs(shading) * 0.069;
  }
  const free =
    (1 - w) *
    (1 - (action?.weight || 0)) *
    (1 - relax) *
    (1 - ready) *
    (1 - Math.max(dig, set, block, hit));
  const prep = (p.prepare || 0) * free,
    open = (p.opening || 0) * free,
    help = (p.covering || 0) * free;
  const wing = p.hx * s >= 0 ? 1 : -1;
  // Shoulders open to the pass, wings turn out of the court, cover keeps arms apart.
  if (prep + open + help > 0.001) {
    const facing = cl((p.x - ball.position.x) * s * 0.38, -1, 1);
    const turn = prep * facing * 0.86 + open * wing * 0.64;
    body.rotation.y += turn;
    head.rotation.y -= turn * 0.44;
    const straighten = prep * 0.31 + open * 0.13 - help * 0.063;
    body.rotation.x += straighten;
    head.rotation.x -= straighten * 0.71;
    y +=
      prep * (0.869 - 0.055 * walk - y) +
      open * (0.81 - 0.075 * walk - y) +
      help * (0.682 - 0.05 * walk - y);
    wide = cl(wide - 0.105 * prep + 0.081 * help, 0.125, 0.48);
  }
  // Finish the stroke and land first. Offset each teammate's reaction.
  const won = p.s === server,
    variant = (p.n + scores[0] + 2 * scores[1]) % 4;
  const since = 1.85 - wait - 0.065 * ((p.n + 1) % 4);
  const settle =
    relax * (1 - w) * (1 - (action?.weight || 0)) * (1 - smooth(0, 0.16, up));
  const react =
    settle * smooth(0.09, 0.37, since) * (1 - smooth(1.03, 1.64, since));
  const pump =
    react * smooth(0.24, 0.46, since) * (1 - smooth(0.55, 0.84, since));
  if (react) {
    y += won ? 0.035 * react - 0.049 * pump : -0.074 * react;
    body.rotation.x += won ? 0.18 * react - 0.27 * pump : -0.22 * react;
    body.rotation.z +=
      (p.n % 2 ? 1 : -1) * (won ? 0.105 * pump : 0.065 * react);
    head.rotation.x += won ? 0.11 * react - 0.19 * pump : -0.33 * react;
    head.rotation.y += cl(p.x * s * 0.16, -0.45, 0.45) * react;
    if (variant === 3) {
      body.rotation.y += 0.48 * react;
      body.rotation.x -= won ? 0.27 * pump : 0.19 * react;
    }
    if (!won && variant === 1) {
      y -= 0.09 * react;
      body.rotation.x -= 0.28 * react;
      head.rotation.x += 0.13 * react;
    }
    if (won && variant === 2) {
      body.rotation.z += 0.16 * pump;
      head.rotation.y -= 0.26 * react;
    }
  }
  r.position.set(p.x, height * y + up, p.z);
  if (action?.c.kind === "dig") {
    // Reach with the trunk, follow the ball and then settle back over the feet.
    const t = action.t,
      spot = action.c.spot;
    const dx = spot.x - p.x,
      dz = spot.z + 0.827 * s - p.z;
    const reach =
      smooth(-0.275, -0.013, t) * (1 - smooth(0.043, 0.33 + 0.14 * action.low, t));
    const span = Math.min(
      1,
      (0.38 + 0.23 * action.low) / Math.max(0.01, Math.hypot(dx, dz)),
    );
    r.position.x += dx * span * reach;
    r.position.z += dz * span * reach;
  }
  p.shade.position.set(r.position.x, 0.018, r.position.z);
  legsPose(p, y, up, wide, sideStep);
  if (w && (p.run.automatic || p.run.plant)) {
    const weight = p.run.automatic ? w : w * smooth(-0.4, -0.31, t);
    attackLegs(p, t, y, weight);
  }
  const drive = walk * (1 - (action?.weight || 0));
  for (let { u, arm, fore } of arms) {
    // Opposite arm leads the advancing knee. Open the arms for balance
    // on a lateral chase instead of pumping both shoulders straight ahead.
    const stride = u * pumpPhase * drive;
    let ax =
        -0.11 +
        0.14 * u * (1 - drive) +
        0.42 * crouch +
        stride * 0.88 +
        0.17 * sideStep,
      az = u * (0.22 + 0.28 * crouch + sideStep * 0.27) + 0.35 * p.sway,
      el =
        0.64 +
        0.23 * u * (1 - drive) +
        0.65 * drive +
        0.28 * stride -
        0.29 * sideStep;
    if (prep + open + help > 0.001) {
      ax +=
        prep * (0.36 + 0.11 * u + 0.26 * stride - ax) +
        open * (-0.63 + 0.38 * stride + 0.14 * wing * u - ax) +
        help * (0.05 + 0.24 * stride - ax);
      el +=
        prep * (2.08 - 0.17 * drive - el) +
        open * (0.46 + 0.25 * drive - el) +
        help * (0.4 - el);
      az +=
        prep * (u * 0.17 - az) +
        open * (u * 0.29 - az) +
        help * (u * 0.79 - az);
    }
    if (dig) {
      ax = mix(ax, 2.32 + 0.32 * dive, dig);
      az = mix(az, -u * 0.31, dig);
      el *= 1 - dig;
    }
    if (set || block) {
      let f = Math.max(set, block);
      ax = mix(ax, 2.69 + 0.18 * block, f);
      el = mix(el, 0.47 - 0.33 * block, f);
      az = mix(az, -u * 0.145, f);
    }
    if (hit) {
      let k = ease((a + 0.115) / 0.227),
        tip = p.tip ? ease((a + 0.095) / 0.135) : 0;
      let swing = mix(3.88, 1.41, k) + tip * 0.98 * ease((a + 0.04) / 0.17);
      ax = mix(ax, u === 1 ? swing : 2.58 - k * 2.62, Math.min(1, hit * 1.45));
      el = mix(el, u === 1 ? 1.42 * (1 - ease((a + 0.15) / 0.14)) : 0.26, hit);
      az = mix(az, u === 1 ? 0.04 : -0.94, hit);
    }
    if (loading && a < 0) {
      ax = mix(ax, m === "block" ? 0.38 : -1.02, loading);
      el = mix(el, m === "block" ? 1.58 : 0.16, loading);
    }
    if (ready) {
      const toss = ready * (1 - ready) * 4;
      ax = mix(ax, u === -1 ? 1.05 : 0.075, ready);
      if (u === -1) ax += toss * 1.31;
      el = mix(el, u === -1 ? 0.62 : 0.55, ready);
      az = mix(az, -u * 0.13, ready);
    }
    if (react) {
      const raised = won && (variant === 0 || u === (variant === 1 ? 1 : -1));
      ax =
        mix(ax, raised ? 2.54 : won ? 0.35 : -0.32, react) -
        (raised ? 1.36 : 0) * pump;
      el =
        mix(el, raised ? 0.58 : won ? 1.21 : 0.24, react) +
        (raised ? 1.31 : 0) * pump;
      az = mix(az, u * (raised ? 0.55 : won ? 0.34 : 0.105), react);
      if (variant === 3 && won) {
        ax = mix(ax, 0.62 + 0.44 * pump, react);
        az = mix(az, u * 0.46, react);
        el = mix(el, 1.86, react);
      } else if (!won && variant === 2 && u === 1) {
        ax = mix(ax, 1.18, react);
        el = mix(el, 2.09, react);
        az = mix(az, -0.12, react);
      }
    }
    arm.rotation.set(ax, 0, az, "ZXY");
    fore.rotation.x = el;
    fore.rotation.y = fore.rotation.z = 0;
    p.arms[u > 0 ? 1 : 0].hand.rotation.set(0, 0, 0);
  }
  if (action) contactArms(p, action);
  if (shading) {
    for (const a of arms) a.arm.rotation.z += 0.174 * shading;
  }
  if (w) swingArms(p, t, w);
}
const ballTex = tex(768, 384, (c, w, h) => {
  c.fillStyle = "#fffafa";
  c.fillRect(0, 0, w, h);
  for (let i = -2; i <= 8; i++) {
    c.beginPath();
    c.moveTo(i * 128, 0);
    c.bezierCurveTo(i * 128 + 160, 122, i * 128 - 85, 263, i * 128 + 80, h);
    c.lineTo(i * 128 + 208, h);
    c.bezierCurveTo(i * 128 + 43, 263, i * 128 + 288, 122, i * 128 + 128, 0);
    c.fillStyle = ["#ffda14", "#10398d", "#fffce0"][(i + 6) % 3];
    c.fill();
    c.strokeStyle = "#1b284c";
    c.lineWidth = 3;
    c.stroke();
  }
});
const ball = mesh(
    scene,
    new T.SphereGeometry(0.173, 24, 18),
    new T.MeshStandardMaterial({ map: ballTex }),
  ),
  shade = flat(scene, shadow, 0, 0.025, 0, 0.58, 0.48);
function circle(c, a, b) {
  let o = mesh(scene, new T.RingGeometry(a, b, 64), plain(c));
  o.rotation.x = -pi / 2;
  return o;
}
const glow = flat(
  scene,
  pic(
    tex(128, 128, (c) => {
      let grad = c.createRadialGradient(64, 64, 9, 64, 64, 64);
      grad.addColorStop(0, "#0feeff02");
      grad.addColorStop(0.55, "#3bffff88");
      grad.addColorStop(0.7, "#baffffcc");
      grad.addColorStop(1, "#00ffff00");
      c.fillStyle = grad;
      c.fillRect(0, 0, 128, 128);
    }),
    true,
  ),
  0,
  0.021,
  0,
  1.69,
  1.69,
);
const tipTarget = circle(0xf4fdff, 0.29, 0.347),
  tipCenter = circle(0x10eeff, 0.04, 0.22);
const redring = circle(0xff594a, 0.53, 0.6),
  select = circle(0x00fff2, 0.53, 0.6),
  outer = circle(0xb3fffc, 0.6, 0.63),
  target = circle(0xffee4d, 0.41, 0.48),
  timer = circle(0xffffff, 0.66, 0.7),
  aim = circle(0xfefffc, 0.44, 0.5),
  aimCore = circle(0xffec38, 0.11, 0.26);
let focus = false;
let training = false,
  feed = 0;
let second = null,
  aimed = null,
  cpuSoft = false,
  reason = "",
  memory;
let lastWall, serveOrder;
function clearReads() {
  serveOrder = { 1: 2, "-1": 1 };
  lastWall = { 1: 0, "-1": 0 };
  memory = { 1: { soft: 0, hard: 0, x: 0 }, "-1": { soft: 0, hard: 0, x: 0 } };
}
clearReads();
let game = null,
  me = 1,
  online = false,
  stage = 0,
  stepping = false,
  room = "",
  link = null,
  locked = false,
  connectTimer,
  pump,
  peers = [];
const localSide = (s) => (online ? me === s : humanSide(s));
let duo = false,
  guard = null,
  defense = null;
const humanSide = (s) => s === 1 || duo || online;
let clock = 0,
  paused = false,
  high = innerWidth / innerHeight <= 1.1,
  assist = false,
  phase,
  owner,
  selected,
  actor,
  server = 1,
  scores = [0, 0],
  rem = 0,
  dur = 0,
  move = null,
  flight = null,
  wait = 0,
  flashTime = 0,
  queue = null,
  combo = 0,
  blockX = 0,
  stop = false,
  serveMeter = 0,
  tip = false,
  impact = 0,
  stick = { x: 0, z: 0 },
  key = {},
  quality = 1,
  teamHit = 0;
let passPick = 0,
  servePick = 0,
  swipe = null,
  serveElapsed = 0,
  courtFinger = null;
function resetServeGauge() {
  serveElapsed = 0;
  serveMeter = 0;
}
function holdingCourse() {
  return (
    swipe?.name === "serveLane" ||
    (strokeNow()?.serve && swipe.moved) ||
    courtFinger !== null
  );
}
function serveWaiting() {
  return !aimed || holdingCourse() || serveElapsed < 0.28;
}
async function landscapeOnTap() {
  if (!navigator.maxTouchPoints || !screenDevice.orientation?.lock) return;
  try {
    if (!document.fullscreenElement && document.fullscreenEnabled)
      await document.documentElement.requestFullscreen({
        navigationUI: "hide",
      });
    await screenDevice.orientation.lock("landscape");
  } catch {} // Safari and embedded views allow manual rotation.
}
const screenDevice = window.screen;
for (const id of ["cpuGame", "join", "make", "kickoff"]) {
  $(id).addEventListener("click", landscapeOnTap);
}

const thumbMode = () =>
  !duo &&
  (navigator.maxTouchPoints > 0 ||
    matchMedia("(pointer:coarse)").matches ||
    (innerHeight < 601 && innerWidth < 1110));
let trialQuick = false,
  four = true,
  blockPractice = false,
  lesson = 0,
  wall = null,
  highlight = "",
  until = -1;
const countNow = () => (trio ? 3 : four ? 4 : 6);
const fourGame = () => four && !trio && !focus,
  blockLab = () => blockPractice && !focus;
let trio = false,
  control = 1,
  serveDrill = false;
const servingDrill = () => serveDrill && !focus;
const smallGame = () => (trio || four) && !focus;
const side = (s) =>
  people.filter((p) => p.s === s && (!smallGame() || p.n < countNow()));
const at = (s, n) => people[(s === 1 ? 0 : 6) + n],
  dist = (p, x, z) => Math.hypot(p.x - x, p.z - z);
const libero = (s) =>
  at(s, fourGame() && !training ? serveOrder[s] : smallGame() ? 2 : 5);
function formation() {
  for (const p of people) {
    suit(p);
    const limited = smallGame(),
      n = p.n;
    p.r.visible = p.shade.visible = !limited || n < countNow();
    if (fourGame() && n < 4) {
      p.hx = [-2.47, 0.04, 2.47, 0][n] * p.s;
      p.hz = [4.88, 1.74, 4.88, 7.35][n] * p.s;
      continue;
    }
    p.hx =
      (limited && n < 3
        ? [-2.38, 0.04, 2.38][n]
        : [-3.03, -0.26, 2.98, -2.79, 0.04, 2.79][n]) * p.s;
    p.hz =
      (limited && n < 3
        ? [5.57, 1.74, 5.98][n]
        : [2.64, 1.56, 2.15, 5.48, 7.06, 5.97][n]) * p.s;
  }
}
function triDefense(s, lane) {
  for (let f of side(s)) {
    let x = f.hx * s;
    if (f.n === 1) route(f, "read", lane * 0.19, 1.27);
    else if (fourGame() && f.n === 3) route(f, "deep", lane * 0.21, 7.45);
    else
      route(
        f,
        "base",
        x * 0.91 + lane * 0.095,
        (fourGame() ? 4.72 : 5.77) + 0.27 * Math.sign(x * lane),
      );
  }
}
function triCover(s, hitter, passer, hitX) {
  const a = s * hitX,
    sign = Math.sign(a || 1);
  if (fourGame() && hitter.n === 3) {
    route(passer, "cover", sign * 1.23, 1.86);
    for (const p of side(s))
      if (p !== hitter && p !== passer)
        route(
          p,
          "deep",
          p.n === 0 || (p.n === 1 && passer.n === 2) ? -2.28 : 2.36,
          p.n === 0 || (p.n === 1 && passer.n === 2) ? 5.15 : 6.57,
        );
    return;
  }
  route(passer, "cover", a * 0.78 - 0.51 * sign, 2.43);
  const other = side(s).find((p) => p !== passer && p !== hitter);
  route(other, "deep", -0.9 * sign + 0.22 * a, 5.34);
  for (const f of side(s))
    if (f !== passer && f !== hitter && f !== other)
      route(f, "deep", a * 0.38, 7.38);
}
function triGuard(s) {
  const backs = side(s)
    .filter((p) => p !== guard)
    .sort((p, q) => p.x - q.x);
  if (fourGame()) {
    backs.forEach((p, i) =>
      take(
        p,
        i === 1 ? "deep" : "base",
        [-2.64, 0.05, 2.64][i] + 0.09 * blockX,
        i === 1 ? 7.4 : 5.19,
      ),
    );
    return;
  }
  for (let i = 0; i < backs.length; i++)
    take(
      backs[i],
      "base",
      (i ? 2.02 : -2.02) + 0.108 * blockX,
      5.84 - 0.32 * Math.sign((i ? 1 : -1) * blockX),
    );
}
function near(s, x, z, front = false, skip = null) {
  return side(s)
    .filter((p) => p !== skip && (!front || p.n < 3))
    .sort((a, b) => dist(a, x, z) - dist(b, x, z))[0];
}
function raw(s = 1) {
  if (s < 0)
    return {
      x: +!!key.ArrowRight - !!key.ArrowLeft,
      z: +!!key.ArrowDown - !!key.ArrowUp,
    };
  let x =
      stick.x +
      Number(!!(key.KeyD || (!duo && key.ArrowRight))) -
      Number(!!(key.KeyA || (!duo && key.ArrowLeft))),
    z =
      stick.z +
      Number(!!(key.KeyS || (!duo && key.ArrowDown))) -
      Number(!!(key.KeyW || (!duo && key.ArrowUp)));
  return { x: cl(x, -1, 1), z: cl(z, -1, 1) };
}
function axes(s = 1) {
  if (online && stepping) return game.axes[s === 1 ? 0 : 1];
  let a = raw(online ? 1 : s);
  return high ? a : { x: a.z, z: -a.x };
}
function say(msg, d = 0.65) {
  $("flash").textContent = msg;
  flashTime = d;
}
function animate(p, m, t = 0) {
  p.anim = m;
  p.age = t;
  p.heightJump = m === "hit" && phase === "throw" ? 0.58 : 0.86;
}
function setup() {
  pendingTouch = null;
  if (online) stage++;
  courtAim = false;
  swipe = null;
  passPick = 0;
  servePick = 0;
  courtFinger = null;
  resetServeGauge();
  wall = null;
  until = -1;
  formation();
  second = aimed = null;
  reason = "";
  burst = null;
  freeze = 0;
  defense = guard = null;
  owner = server;
  actor = libero(server);
  selected = server === 1 ? actor : at(1, smallGame() ? 1 : 4);
  for (let p of people) {
    p.role = "base";
    p.contact = null;
    p.readiness = 0;
    p.faceAt = undefined;
    p.gaitX = p.gaitZ = 0;
    p.prepare = p.s !== server && p.n === 1 ? 1 : 0;
    p.opening = p.covering = 0;
    p.alert = p.s === server ? 0 : 1;
    p.run = null;
    p.dive = p.jump = p.vx = p.vz = p.delay = p.takeoff = p.gather = 0;
    p.tip = false;
    p.victory = false;
    p.brake = p.turnSpeed = p.sway = 0;
    p.x = p.tx = p.hx;
    p.z = p.tz = p.hz;
    p.spd = p.yaw = 0;
    animate(p, "", 2);
  }
  actor.z = actor.tz = server * 9.42;
  actor.x = actor.tx = -2.36;
  animate(actor, "hold");
  phase = "serve";
  rem = dur = 1.35;
  flight = queue = null;
  combo = 0;
  quality = 1;
  serveMeter = 0;
  teamHit = 0;
  $("s1").textContent = server === 1 ? "●" : "";
  $("s2").textContent = server === -1 ? "●" : "";
}
function feedBall() {
  if (blockLab()) {
    server = -1;
    setup();
    const old = libero(-1);
    old.x = old.tx = old.hx;
    old.z = old.tz = old.hz;
    animate(old, "", 2);
    const p = at(-1, 1);
    p.x = -0.54;
    p.z = -1.54;
    actor = p;
    for (let i of [0, 2]) at(-1, i).z = -3.64;
    ball.position.set(-0.54, 2.11, -1.3);
    lift(-1, p, 1, feed % 2 ? 0.92 : -0.92, false);
    feed++;
    return;
  }
  setup();
  server = owner = 1;
  const p = at(1, 1);
  p.x = 0.54;
  p.z = 1.54;
  actor = p;
  const old = libero(1);
  old.x = old.hx;
  old.z = old.hz;
  animate(old, "", 2);
  for (let i of [0, 2]) at(1, i).z = 3.64;
  ball.position.set(0.54, 2.11, 1.3);
  lift(1, p, 1, focus ? 0.92 : trainingSide * 0.92, trialQuick && !focus);
  feed++;
  if (flight.quick) return;
  flight.d = dur = rem = has(p, 1) ? 1.68 : 1.44;
  flight.gravity = has(p, 1) ? 0.67 : 0.7;
  for (let g of [guard, second])
    if (g) g.contact.at = clock + dur + (g === guard ? 0.085 : 0.126);
}
function point(w, txt) {
  // Service stays with the current player until a side-out. Each side has its own index.
  if (fourGame() && !training && w !== server)
    serveOrder[w] = (serveOrder[w] + 1) % 4;
  for (const p of people) {
    p.tx = p.x;
    p.tz = p.z;
  }
  pendingTouch = null;
  sound("point");
  scores[w === 1 ? 0 : 1]++;
  $("a").textContent = scores[0];
  $("b").textContent = scores[1];
  phase = "point";
  server = w;
  wait = 1.85;
  queue = null;
  flight = null;
  say((w === 1 ? "青凪" : "暁星") + "　" + txt, wait);
  impact = 0.18;
}
function aerial(x, y, z, d) {
  pendingTouch = null;
  swipe = null;
  courtAim = false;
  if (online) stage++;
  let b = ball.position;
  flight = {
    from: b.clone(),
    to: V(x, y, z),
    d,
    t: 0,
    gravity: phase === "dig" && teamHit > 0.4 && d < 1.1 ? 0.76 : 1,
  };
  dur = rem = d;
  queue = null;
}
function stance() {
  for (let p of people) {
    p.role = "base";
    p.tx = p.hx;
    p.tz = p.hz;
  }
}
function incoming(s, x, z, d, strength, kind = "serve") {
  const oldGuard = guard,
    oldSecond = second,
    soft = kind === "tip",
    attacker = actor;
  const human = humanSide(s),
    read = memory[s];
  const prepared =
    (soft && read.soft > 0) ||
    (kind === "spike" && Math.abs(read.x - x) < 0.8 && read.hard > 0);
  let delay = kind === "serve" ? 0.09 : soft ? 0.498 : 0.163;
  if (!human) delay += 0.045 * (1 - level) - (prepared ? 0.115 : 0);
  if (human) delay *= 0.39;
  const reception = !human && !focus && kind === "serve";
  const pace = cl((strength - 0.53) * 1.85 + (1.2 - d) * 0.78, 0, 1.28);
  if (reception) delay += 0.115 + 0.145 * pace;

  let entries = side(s)
    .map((p) => {
      let blocked = p === oldGuard || p === oldSecond;
      let recovery = blocked && p.jump > 0.05 ? (soft ? 0.685 : 0.49) : 0;
      let travel = dist(p, x, z + s * 0.821);
      let latency = Math.max(delay, recovery);
      return { p, travel, latency, cost: travel + latency * 5.7 };
    })
    .sort((a, b) => a.cost - b.cost);
  let helper =
    kind === "spike" && wall?.side === s && wall.choice && humanSide(s)
      ? Math.abs(wall.openX - x) < 1.72
        ? wall.coverer
        : Math.abs(x) < 1.25
          ? wall.deep
          : null
      : null;
  // Let a teammate cover the open lane when they can form a stable platform.
  // For a wide deviation the nearest player keeps manual control and can dive.
  let backup =
    helper &&
    entries.find(
      (e) =>
        e.p === helper &&
        !e.p.run &&
        e.p.jump < 0.05 &&
        e.travel <
          Math.min(
            (d - e.latency) * 6.1 + 0.73,
            1.48 +
              0.32 * dial(e.p, 2) +
              0.23 * Number(has(e.p, 16)) -
              0.53 * smooth(0.82, 1, strength),
          ),
    );
  let chosen =
    backup || entries.find((e) => !e.p.run && e.p.jump < 0.05) || entries[0];
  phase = "dig";
  owner = s;
  defense = guard = second = null;
  stance();
  for (let p of people) {
    p.delay = 0;
  }
  actor = chosen.p;
  actor.dive = 0;
  actor.delay = chosen.latency;
  actor.tx = x;
  actor.tz = z + 0.827 * s;
  selected = s === 1 ? actor : at(1, 1);
  teamHit = strength;
  let window = Math.max(0, d - chosen.latency - 0.073),
    reach = window * (5.32 + level * 0.38) + 0.61;
  let pressure = chosen.travel - reach;
  pressure -= 0.31 * dial(actor, 2) + 0.26 * dial(actor, 5);
  if (kind === "spike" && has(actor, 16)) pressure -= 0.6;
  if (kind === "spike" && !human && !focus) {
    // A hard driven ball needs a set platform. A defender already waiting
    // at the target can still dig an ace's best shot.
    const planted = cl((d - 0.33) * 4, 0, 1);
    const rushed = cl((strength - 0.63) * 3.4, 0, 1);
    const setFeet = cl(
      0.43 +
        0.24 * level +
        0.26 * dial(actor, 2) +
        (prepared ? 0.36 : 0) +
        (has(actor, 16) ? 0.22 : 0),
      0.29,
      1.5,
    );
    // A powerful shot into the seam has to be handled outside the body.
    const seam = Math.abs(x) > 0.64 && Math.abs(x) < 1.22;
    const available =
      setFeet +
      planted * 0.53 +
      0.46 * (1 - rushed) -
      (seam && !prepared ? 0.22 * rushed : 0);
    pressure = Math.max(
      pressure,
      chosen.travel -
        available +
        0.29 * rushed +
        0.64 * smooth(4, 12, combo) * rushed,
    );
  }
  if (!human && pressure > -0.08) {
    actor.dive = 0.85;
    actor.tz += 0.128 * s;
  }
  if (kind !== "serve") {
    if (soft) read.cross = attacker.x * x < 0;
    read.soft = soft ? Math.min(3, read.soft + 1) : 0;
    read.hard = soft ? 0 : Math.abs(read.x - x) < 0.8 ? read.hard + 1 : 1;
    read.x = x;
  }
  organizePass(s, actor, x, z, kind);
  aerial(x, 0.84, z, d);
  cue(actor, "dig", d, flight.to);
  flight.help = !!backup;
  flight.kind = kind;
  flight.pressure = pressure;
  flight.prepared = prepared;
  flight.attacker = attacker;
  if (reception) {
    // A late, moving platform redirects the ball sideways even when the
    // defender gets both hands to it. Stationary passes stay predictable.
    const strain = cl(
      (chosen.travel - 0.55) / Math.max(0.45, d - chosen.latency),
      0,
      3.6,
    );
    flight.load =
      pace *
      (0.46 + 0.2 * strain - 0.215 * dial(actor, 2) - 0.05 * (level - 1));
  }
  if (kind === "tip") {
    let f = Math.abs(flight.from.z) / (Math.abs(flight.from.z) + Math.abs(z));
    flight.gravity = Math.max(
      1.18,
      (3.29 - mix(flight.from.y, 0.84, f)) / (4.905 * d * d * f * (1 - f)),
    );
  }
}
function toss(s, p, q) {
  passPick = 0;
  phase = "set";
  quality = q;
  actor =
    side(s).find((o) => o.role === "setter" && o !== p && !o.run) ||
    availableSetter(s, p);
  stance();
  let x = (p.n === 1 ? 1.55 : 0.5) * s + (1 - q) * p.x * 0.57,
    z = s * (1.31 + 1.65 * (1 - q));
  if (!humanSide(s) && !focus && q < 0.5) {
    x += cl(p.x, -3, 3) * (0.5 - q);
    z += s * 3.8 * (0.5 - q);
  }
  actor.tx = x;
  actor.tz = z + 0.223 * s;
  selected = s === 1 ? actor : at(1, 1);
  organizeSet(s, p, actor, x, z);
  if (p.contact) p.contact.push = cl(((x - p.x) * p.s) / 3, -1, 1);
  aerial(x, 2.1, z, 1.22 + 0.12 * q);
  cue(actor, "set", dur, flight.to);
}
function lift(s, p, q, u, quick, back = false) {
  back = back && fourGame() && p.n !== 3;
  stance();
  quality = (quality + q) / 2;
  if (has(p, 8) && Math.abs(u) > 0.24) {
    quality = Math.max(quality, 0.995);
    proc(p);
  }
  phase = "hit";
  let n = u < -0.24 ? (s === 1 ? 0 : 2) : u > 0.24 ? (s === 1 ? 2 : 0) : 1;
  if (p.n === n) n = p.n === 1 ? (p.x > 1 ? 0 : 2) : 1;
  if (back) n = 3;
  actor = at(s, n);
  actor.tip = false;
  let x = back ? 0.48 * s : actor.hx + 0.17 * s,
    z = s * (back ? 2.58 + 0.28 * (1 - quality) : 1.04 + 0.8 * (1 - quality));
  actor.tx = x - 0.21 * s;
  actor.tz = z + 0.35 * s;
  blockX = x * 0.91;
  if (p.contact) p.contact.push = cl(((x - p.x) * p.s) / 2.51, -1, 1);
  coverTeam(s, actor, p, x, quick);
  guard = smallGame() ? at(-s, 1) : near(-s, blockX, -s * 0.5, true);
  selected = s === 1 ? actor : guard;
  defense = null;
  let read = memory[-s],
    anticipate = read.soft >= 1;
  guard.tx = blockX;
  guard.tz = -s * 0.625;
  if (!humanSide(-s) && read.hard > 0)
    guard.tx = cl(blockX + (read.x - blockX) * 0.155, -4.1, 4.1);
  second =
    !smallGame() && !quick && !anticipate
      ? near(-s, blockX, -s * 0.53, true, guard)
      : null;
  if (second) {
    second.tx = guard.tx - Math.sign(blockX || 1) * 0.9;
    second.tz = -s * 0.65;
  }
  for (let a of side(-s)) {
    if (a === guard || a === second) continue;
    if (a.n < 3) {
      a.tz = -s * (anticipate ? 2.2 : 3.79);
      a.tx = a.hx * 0.82 + blockX * 0.17;
    } else {
      a.tz = -s * (anticipate ? 5.1 : 6.63 + Math.cos(a.n * 2.1) * 0.55);
      a.tx = a.hx * 0.99 + 0.11 * blockX;
    }
  }
  if (smallGame()) triGuard(-s);
  course = 0;
  aimed = null;
  cpuSoft = !humanSide(s) && Math.random() < (read.soft ? 0.11 : 0.28);
  let airTime = quick
    ? controlled(actor)
      ? 1.12
      : 0.94
    : controlled(actor)
      ? 1.42
      : 1.215;
  if (!back && controlled(actor) && control === 1 && attackMode === 0) {
    // Leave a reaction beat on a long route. No movement without steering,
    // and a poor approach can still miss. Both peers use simulation time.
    const travel = dist(actor, x - hitOffset * s, z + plantDepth * s);
    airTime = Math.max(
      airTime,
      Math.min(quick ? 1.25 : 1.56, 0.72 + travel / 6.14),
    );
  }
  if (!focus) airTime += 0.066 * dial(p, 3);
  if (!quick && has(p, 1)) {
    airTime += 0.33;
    proc(p);
  }
  if (quick && has(p, 3)) {
    airTime -= 0.19;
    proc(p);
  }
  if (back) {
    const travel = dist(actor, x - hitOffset * s, z + plantDepth * s);
    airTime = Math.max(quick ? 1.21 : 1.51, travel / 5.18 + 0.49);
  }
  if (blockLab()) airTime = 1.68;
  const highPoint = focus
    ? 3.08
    : 3.08 + (actor.height - 1.057) * 1.5 + 0.062 * dial(actor, 0);
  aerial(x, highPoint, z, airTime);
  flight.gravity =
    0.92 *
    Math.pow((!quick && has(p, 1) ? 1.39 : 1.215) / airTime, 2) *
    (quick ? 0.64 : 1);
  for (let g of [guard, second])
    if (g) {
      g.role = "block";
      cue(g, "block", dur + (g === guard ? 0.085 : 0.126), V(g.tx, 2.94, 0));
    }
  flight.quick = quick;
  flight.back = back;
  planWall(s);
}
function controlled(p) {
  return !focus && humanSide(p.s) && control !== 2;
}
function receiverGoal(p) {
  if (p === guard) return { x: blockX, z: p.s * 0.63 };
  if (phase === "hit")
    return { x: flight.to.x - 0.207 * p.s, z: flight.to.z + plantDepth * p.s };
  return { x: p.tx, z: p.tz };
}
function drift(p, roam) {
  if (!roam && p === guard && phase === "hit" && wall?.choice)
    return [p.tx - p.x, p.tz - p.z];
  let { x, z } = axes(p.s),
    mag = Math.hypot(x, z);
  if (mag < 0.145) x = z = 0;
  const u = 1 / Math.max(mag, 1);
  if (roam) return [x * u, z * u];
  let target = receiverGoal(p),
    dx = target.x - p.x,
    dz = target.z - p.z;
  const gap = Math.hypot(dx, dz),
    jump = phase === "hit" && p === actor,
    brake = jump ? 0.42 : p === guard ? 0.27 : phase === "set" ? 0.09 : 0.035;
  // Running into the marker slows the player down. A stationary player outside the small capture radius never moves.
  const closing = dx * x + dz * z > 0;
  const assistRange = jump && attackMode === 2 ? 0.73 : 0.62;
  if (control === 1 && gap <= assistRange && rem < brake + 0.225) {
    const mult = Math.min(1, 0.3 / Math.max(gap, 0.01));
    return [dx * mult, dz * mult];
  }
  if (
    control === 1 &&
    phase === "dig" &&
    closing &&
    gap < 1.45 &&
    mag > 0.145
  ) {
    // Preserve stick magnitude. Steer only when already running toward the ring.
    const aligned = (dx * x + dz * z) / (gap * mag);
    const guide =
      smooth(0.35, 0.86, aligned) * (1 - smooth(0.5, 1.45, gap)) * 0.68;
    x = mix(x, (dx * mag) / gap, guide);
    z = mix(z, (dz * mag) / gap, guide);
  }
  // A committed dive gets one last step, never a longer invisible arm.
  if (phase === "dig" && queue && rem < 0.235) {
    const range = queue.soft ? (has(p, 18) ? 2.55 : 1.91) : 0.81;
    if (gap < range && (queue.soft || (control === 1 && closing))) {
      const pull = Math.min(1, 1.85 / Math.max(0.01, gap));
      return [dx * pull, dz * pull];
    }
  }
  if (phase === "set" && rem < 0.34 && gap < 0.47) return [0, 0];
  if (control === 1 && gap < 0.125 && closing) return [0, 0];
  let factor =
    closing && control === 1
      ? cl((gap - 0.12) * (phase === "dig" ? 1.28 : 1.8), 0.04, 1)
      : 1;
  return [x * u * factor, z * u * factor];
}
function jumpDrive(p, plan, t, dt) {
  const s = p.s;
  if (t < -0.4) {
    p.jump = 0;
    return false;
  }
  if (!plan.plant) {
    if (flight?.back && phase === "hit" && p === actor && p.z * s < 3.14)
      plan.footFault = true;
    let vx = cl(p.vx * 0.112, -0.2, 0.2),
      vz = cl(p.vz * 0.115, -0.28, 0.28);
    const dx = plan.lane - p.x - vx,
      dz = plan.depth * s - p.z - vz,
      d = Math.hypot(dx, dz);
    if (control === 1 && d < (attackMode === 2 ? 0.83 : 0.78)) {
      let limit = Math.min(0.58 / Math.max(0.01, d), 1);
      vx += dx * limit;
      vz += dz * limit;
    }
    plan.plant = { x: p.x, z: p.z, vx, vz, yaw: p.yaw };
    plan.depth = (p.z + vz) * s;
  }
  const a = plan.plant,
    f = cl((t + 0.4) / 0.8, 0, 1);
  let x = p.x,
    z = p.z;
  p.x = cl(a.x + a.vx * f * 2, -4.78, 4.78);
  p.z = s * cl(s * (a.z + a.vz * f * 2), 0.74, 9.53);
  p.vx = (p.x - x) / dt;
  p.vz = (p.z - z) / dt;
  p.yaw = a.yaw * (1 - smooth(-0.4, -0.18, t));
  p.spd *= Math.exp(-14 * dt);
  p.age = t;
  p.anim = "hit";
  p.jump =
    Math.max(0, 4.905 * (t + 0.4) * (0.422 - t)) * (1 + 0.066 * dial(p, 0));
  if (t >= 0.422 && t - dt < 0.422) sound("shoe");
  return true;
}
function laneAim(i, s) {
  const lane = Math.sign(flight.to.x || s);
  return {
    x:
      i === 1
        ? lane * 3.61
        : i === 2
          ? -lane * 3.44
          : humanSide(s)
            ? -0.98 * lane
            : 0,
    z: -s * (i === 1 ? 7.22 : i === 2 ? 5.72 : 8.31),
  };
}
function chooseWall(i, s) {
  if (!wall || wall.side !== s || defense || i < 1 || i > 2 || rem < 0.09)
    return;
  const target = laneAim(i, owner),
    open = laneAim(3 - i, owner);
  let f = Math.abs(flight.to.z) / (Math.abs(flight.to.z) + Math.abs(target.z));
  guard.tx = blockX = mix(flight.to.x, target.x, f);
  if (!humanSide(s) && !focus) {
    const front = memory[s],
      familiar = front.hard > 0 && Math.abs(front.x - target.x) < 1.45;
    const drift =
      (familiar ? 0.04 : 0.144) *
      cl(1.04 - 0.135 * level - 0.15 * dial(guard, 4), 0.5, 1.32);
    guard.tx = blockX +=
      drift *
      Math.sin(
        2.71 * combo + 0.73 * flight.to.x + 1.43 * (scores[0] + scores[1]) + i,
      );
  }
  if (guard.contact) guard.contact.spot.x = blockX;
  if (second) {
    second.tx = blockX - Math.sign(blockX || 1) * 0.91;
    if (second.contact) second.contact.spot.x = second.tx;
  }
  const backs = side(s).filter((p) => p !== guard && p !== second);
  const nearest = (x, z) =>
    backs.sort((p, q) => dist(p, x, z * s) - dist(q, x, z * s)).shift();
  const reads = memory[s];
  // Read the past landing lane, never the current swipe. Stepping in leaves depth open.
  const shift = !humanSide(s) && !training && fourGame() && backs.length >= 3 &&
    reads.soft > 0 && Math.random() < 0.16 + 0.125 * level + 0.105 * reads.soft;
  if (shift) {
    const x = Math.sign(flight.to.x || 1) * (reads.cross ? -1 : 1) *
      Math.min(3.15, Math.abs(reads.x)) * (reads.soft >= 2 ? 0.96 : 0.71);
    take(nearest(x, 3.36), "short", x, reads.soft >= 2 ? 3.11 : 3.76);
  }
  const coverer = nearest(open.x, Math.abs(open.z));
  const advance =
    humanSide(s) || (reads.hard && Math.abs(reads.x - open.x) < 1);
  take(
    coverer,
    "seam",
    open.x * (advance ? 0.84 : 0.61),
    advance ? Math.abs(open.z) - 0.13 : 6.15,
  );
  let deep = null;
  if (backs.length > 1 || (shift && backs.length)) {
    deep = nearest(0, 7.55);
    take(deep, "deep", -0.14 * open.x, shift ? 6.86 : 7.48);
  }
  if (backs.length)
    take(nearest(flight.to.x, 3.25), "short", flight.to.x * 0.67, 3.16);
  if (backs.length) take(backs.shift(), "base", -open.x * 0.79, 5.77);
  Object.assign(wall, { choice: i, coverer, deep, openX: open.x });
}
function planWall(s) {
  if (focus) return;
  const lane =
    blockLab() && lesson < 2 ? lesson + 1 : Math.random() < 0.5 ? 1 : 2;
  wall = {
    side: -s,
    choice: 0,
    attack: !blockLab() && !humanSide(s) && Math.random() < 0.2 ? 3 : lane,
  };
  if (blockLab()) cpuSoft = false;
  if (!humanSide(s) && !focus && !training) {
    // Commit before the defender makes a choice. Do not read the current input.
    const habit = memory[-s].bias || 0;
    const tendency = 0.5 + 0.11 * dial(actor, 0) - 0.08 * dial(actor, 5);
    const line = Math.random() < tendency - 0.31 * habit ? 1 : 2;
    const deep = side(-s).filter((a) => a !== guard && a !== second);
    const nearNet = deep.some((a) => Math.abs(a.z) < 3.6);
    cpuSoft = Math.random() < (memory[-s].soft ? 0.055 : nearNet ? 0.09 : 0.24);
    wall.attack = Math.random() < 0.12 + 0.21 * (1 - quality) ? 3 : line;
    wall.cut = !cpuSoft && Math.random() < 0.42;
    wall.drive =
      !cpuSoft && quality > 0.59 && Math.random() < 0.15 + level * 0.265;
  }
  if (!humanSide(-s) && !training && smallGame()) {
    const read = memory[-s];
    chooseWall(
      read.hard > 0 && Math.random() < 0.7
        ? read.x * flight.to.x > 0
          ? 1
          : 2
        : Math.random() < 0.5
          ? 1
          : 2,
      -s,
    );
  }
}
function chooseLane(i, s = owner) {
  if (online && !stepping) {
    if (!game || game.finished || phase !== "hit") return;
    s = me;
    if (owner !== me) {
      if (i <= 2 && !defense) game.wall = i;
      return;
    }
  }
  if (
    !focus &&
    !paused &&
    !inDraft &&
    phase === "hit" &&
    humanSide(s) &&
    owner === -s
  )
    return chooseWall(i, s);
  if (
    !focus &&
    !paused &&
    !inDraft &&
    phase === "hit" &&
    humanSide(s) &&
    owner === s &&
    !queue
  ) {
    course = i;
    aimed = laneAim(i, s);
  }
}
function startAssist(p, plan, t) {
  if (
    focus ||
    !controlled(p) ||
    attackMode !== 0 ||
    phase !== "hit" ||
    p !== actor ||
    t >= -0.425
  )
    return;
  const input = axes(p.s),
    x = plan.lane - p.x,
    z = (plan.depth + jumpTravel) * p.s - p.z;
  let d = Math.hypot(x, z);
  if (input.x * x + input.z * z > 0.24 * d || d < 0.22) {
    if (flight.back && p.z * p.s < 3.14) return;
    const normal = Math.max(0.01, -0.4 - t);
    // The last fraction of a step may be short, within the contact tolerance.
    if (d > normal * 6.14 + (control === 1 ? 0.23 : 0.06)) return;
    plan.automatic = true;
    plan.guided = true;
    plan.fromX = p.x;
    plan.fromZ = p.z;
    plan.duration = -t;
    plan.yaw = p.yaw;
    plan.gap = Math.max(jumpTravel, p.z * p.s - plan.depth);
    limitApproach(p, plan);
  }
}
function uiActions(ready, bat) {
  const practice = training && !servingDrill() && !duo && !focus && !blockLab();
  const defending = !focus && phase === "hit" && owner !== me && !duo;
  $("lessons").hidden = !blockLab();
  $("wallLane").hidden = gestureMode() || !defending;
  if (blockLab() && phase === "hit")
    text("mode", "ブロック練習　/　" + feed + "球目");
  if (focus) $("skillRead").hidden = true;
  if (blockLab()) {
    pressed("lessons", lesson);
    if (phase === "feed") {
      text("title", "守るコースを選ぼう");
      text(
        "sub",
        thumbMode() ? "ストレート　/　クロス" : "1 ストレート　/　2 クロス",
      );
    }
    if (phase === "point") {
      text("title", "相手の強打　/　" + labels[wall?.attack || 0]);
      text("sub", "次のトスを待とう");
    }
  }
  if (defending) {
    const c = wall?.choice || 0;
    pressed("wallLane", c - 1);
    let hint = c
      ? who(wall.coverer).name.split(" ")[0] + "が" + labels[3 - c] + "をカバー"
      : "1・2 でコース選択　/　黄色で跳ぶ";
    text(
      "title",
      defense
        ? "ブロック　/　" + (labels[c] || "正面")
        : rem <= 0.35
          ? "今だ！　ブロック"
          : c
            ? labels[c] + "を塞ぐ"
            : "どちらを塞ぐ？",
    );
    text(
      "sub",
      c && !defense && rem < 0.55
        ? innerWidth < 900
          ? "黄色でブロック"
          : "黄色でブロック　/　Space"
        : hint,
    );
    if (!thumbMode()) {
      $("sweet").style.right = 6 / dur + "%";
      $("sweet").style.width = 19 / dur + "%";
    }
  }
  if (phase === "dig" && flight.help && !duo && owner === me) {
    text("title", who(actor).name.split(" ")[0] + "がカバー中");
    text("sub", blockLab() ? "着地点を確認" : "次はトス");
  }
  $("variants").hidden = !practice;
  $("aimLane").hidden = gestureMode() || !bat || focus || !!queue;
  $("playerName").hidden = focus;
  if (focus) return;
  const p = selected,
    a = who(p);
  text("playerName", a.name + "　/　" + tech[a.id][0]);
  if ($("playerName").title !== tech[a.id][1])
    $("playerName").title = tech[a.id][1];
  $("skillRead").hidden = clock >= until;
  if (clock < until) text("skillRead", highlight);
  if (practice) {
    Array.from($("variants").children).forEach((el, i) =>
      el.setAttribute("aria-pressed", i === 4 ? trialQuick : i === attackMode),
    );
  }
  if (bat) {
    const active = actor.run?.automatic;
    if (!$("aimLane").hidden) pressed("aimLane", aimed ? course - 1 : -1);
    if (queue) {
      text(
        "title",
        (queue.soft ? "フェイント" : "スパイク") +
          "　" +
          (labels[course] || "入力済み"),
      );
      text("sub", queue.q > 0.89 ? "ジャスト！" : "入力 OK");
    } else {
      const far =
        controlled(actor) &&
        !active &&
        rem > 0.404 &&
        dist(
          actor,
          flight.to.x - hitOffset * owner,
          flight.to.z + plantDepth * owner,
        ) > 0.55;
      if (flight.back && rem > 0.44)
        text("title", "バックアタック　/　3m線の後ろから");
      else if (far)
        text("title", attackMode === 0 ? "円に向かって動こう" : "円まで助走");
      else if (rem > 0.45)
        text(
          "title",
          (active ? "自動で踏み切り" : "踏み切り準備") +
            (course ? "　/　" + labels[course] : ""),
        );
      else text("title", rem > 0.06 ? "今だ！　スパイク" : "打とう！");
      if (aimed && outMargin(aimed.x, aimed.z) > 0.001)
        text(
          "title",
          "ラインの外　＋" +
            Math.round(outMargin(aimed.x, aimed.z) * 100) +
            " cm",
        );
      else if (aimed && Math.abs(aimed.z) < 3.54)
        text("title", "ネット際はフェイント");
      text(
        "sub",
        far
          ? high
            ? "スティックを上へ"
            : "ネットの方向へ移動"
          : aimed
            ? (labels[course] || "コース固定") + "　/　黄色で打つ"
            : innerWidth < 760
              ? "コースを選んで黄色で打つ"
              : "1・2・3 でコース予約　/　黄色で打つ",
      );
    }
    $("sweet").style.right = (100 * shotWindow.close) / dur + "%";
    $("sweet").style.width =
      (100 * (shotWindow.open - shotWindow.close)) / dur + "%";
    $("good").style.width = Math.min(100, 58 / dur) + "%";
  }
}

function aimAt(soft = false, s = owner) {
  if (aimed && (phase === "hit" || online || (s === 1 && !duo)))
    return {
      x: aimed.x,
      z: soft ? -s * cl(Math.abs(aimed.z), 1.25, 4.55) : aimed.z,
    };
  if (phase === "hit" && !stepping && gestureMode() && s === me && !aimed)
    return { x: 0, z: -s * (soft ? 2.36 : 6.43) };
  const aiming = phase !== "hit" || !controlled(actor) || rem <= 0.409;
  if (
    phase === "hit" &&
    actor.run?.guided &&
    rem < 0.413 &&
    Math.abs(axes(s).x) < 0.16 &&
    axes(s).z * s < -0.4 &&
    !soft
  )
    return laneAim(2, s);
  let { x, z } = aiming ? axes(s) : { x: 0, z: 0 };
  if (phase === "hit" && Math.abs(x) + Math.abs(z) < 0.09) {
    const lane = Math.sign(actor.hx || s);
    return soft
      ? { x: lane * 1.42, z: -s * 2.35 }
      : { x: -lane * 1.45, z: -s * 6.34 };
  }
  const depth = z * s;
  return {
    x: soft && Math.abs(x) < 0.09 ? actor.x * 0.73 : (soft ? 3.72 : 4.31) * x,
    z: soft
      ? -s * 2.55 + 1.11 * z
      : -s * (6.12 - depth * (depth > 0 ? 3.95 : 2.69)),
  };
}
function flightMark() {
  const receiving = phase === "dig" && flight.kind !== "cover" && !flight.help;
  if (
    focus ||
    !flight ||
    !["dig", "set", "hit"].includes(phase) ||
    (phase === "dig" && !receiving)
  )
    return;
  const c = ctx,
    scale = cl(innerWidth / 1100, 0.7, 1.35);
  const list = duo
    ? [actor, ...(phase === "hit" ? [guard] : [])]
    : [owner === me ? actor : phase === "hit" ? guard : null];
  for (const p of list) {
    if (!p || !controlled(p) || (p.run && (p.run.plant || p.run.automatic)))
      continue;
    const to = receiverGoal(p),
      gap = dist(p, to.x, to.z);
    const [sx, sy] = screen(V(p.x, 0.045, p.z)),
      [tx, ty] = screen(V(to.x, 0.045, to.z));
    const D = Math.hypot(tx - sx, ty - sy);
    c.save();
    if (D > 35 * scale) {
      c.translate(sx, sy);
      c.rotate(Math.atan2(ty - sy, tx - sx));
      c.strokeStyle = "#001e41b0";
      c.lineWidth = 5 * scale;
      c.beginPath();
      c.moveTo(0, 0);
      c.lineTo(D, 0);
      c.stroke();
      c.strokeStyle = p.s === 1 ? "#83fff4" : "#ff9f91";
      c.setLineDash([6 * scale, 6 * scale]);
      c.lineWidth = 2.8 * scale;
      c.stroke();
      c.setLineDash([]);
      c.translate(D * 0.62, 0);
      c.scale(scale, scale);
      c.fillStyle = p.s === 1 ? "#83fff4" : "#ff998e";
      c.beginPath();
      c.moveTo(9, 0);
      c.lineTo(-3, -6);
      c.lineTo(-3, 6);
      c.fill();
    }
    c.restore();
    c.save();
    c.translate(tx, ty);
    c.lineWidth = 2.8 * scale;
    c.strokeStyle = gap < 0.56 ? "#74ff9d" : "#ffe565";
    c.fillStyle = gap < 0.56 ? "#69ff9138" : "#ffda3a36";
    c.beginPath();
    c.ellipse(0, 0, 24 * scale, 11 * scale, 0, 0, pi * 2);
    c.fill();
    c.stroke();
    c.restore();
  }
}
function serve() {
  phase = "throw";
  let p = actor;
  animate(p, "hit", -0.51);
  aerial(p.x + 0.21 * owner, 2.85, p.z - 0.28 * owner, 0.51);
}
const NET = 2.43,
  RADIUS = 0.14;
const outMargin = (x, z) => Math.max(Math.abs(x) - 4.5, Math.abs(z) - 9);
function servePath(s, a, safe, meter) {
  const early = cl((0.739 - meter) / 0.739, 0, 1),
    late = cl((meter - 0.905) / 0.095, 0, 1);
  const err = safe
    ? 0
    : (early * 0.81 + late * 0.64) * (1 - 0.32 * dial(actor, 1));
  const x = a.x + Math.sign(a.x || s) * err * (0.31 + 0.16 * Math.abs(a.x));
  const deep = cl(
    -a.z * s + (safe ? 0 : 0.95 * late - 1.94 * early),
    0.42,
    11.1,
  );
  const z = -s * deep,
    arc = safe
      ? 9.4
      : 6.16 - early * 1.57 + late * 0.12 + 0.32 * dial(actor, 1);
  return trajectory(s, x, z, arc, "serve", safe ? 0.48 : quality);
}
function trajectory(s, x, z, arc, kind, power) {
  const b = ball.position,
    h = b.y,
    f = Math.abs(b.z) / (Math.abs(b.z) + Math.abs(z));
  const bx = mix(b.x, x, f);
  // Path from hand to floor, using a single vertical parabola and its descending intersection with the receiver's arms.
  const y = (u, k) => mix(h, RADIUS, u) + k * u * (1 - u);
  const netY = y(f, arc),
    netFault = netY < NET + 0.036,
    antenna = Math.abs(bx) > 4.5;
  const clipTape = !netFault && netY < NET + RADIUS;
  if (clipTape && !antenna) {
    const loss = cl((NET + RADIUS - netY) / 0.104, 0, 1);
    z *= 1 - 0.29 * loss;
    const ratio = Math.abs(b.z) / (Math.abs(b.z) + Math.abs(z));
    arc =
      (NET + RADIUS + 0.008 - mix(h, RADIUS, ratio)) / (ratio * (1 - ratio));
  }
  const delta = arc + RADIUS - h;
  const u = cl(
    (delta + Math.sqrt(delta * delta + 4 * arc * (h - 0.84))) / (2 * arc),
    0.03,
    1,
  );
  return {
    x,
    z,
    bx,
    netY,
    arc,
    kind,
    power,
    netFault,
    antenna,
    clipTape,
    f,
    u,
    margin: outMargin(x, z),
    s,
  };
}
function attackPath(s, q, soft, a, timing, power) {
  const early = cl((timing - 0.071) / 0.323, 0, 1),
    late = cl((-timing - 0.052) / 0.111, 0, 1);
  const drift = (early * 0.72 + late) * (soft ? 0.59 : 1);
  const x = a.x + Math.sign(a.x || s) * drift * (0.44 + 0.21 * Math.abs(a.x));
  const z =
    -s *
    cl(
      Math.abs(a.z) + (2.02 * late - 2.34 * early) * (soft ? 0.44 : 1),
      0.36,
      11.4,
    );
  let arc = 1.04 + 0.24 * (1 - power) - 0.6 * early;
  if (flight?.back && !soft) {
    const f =
      Math.abs(ball.position.z) / (Math.abs(ball.position.z) + Math.abs(z));
    // A deeper launch needs a higher arc; very short or mistimed shots can still hit the net.
    if (Math.abs(z) > 3.35)
      arc = Math.max(
        arc,
        (2.73 - mix(ball.position.y, RADIUS, f)) / (f * (1 - f)) - 0.94 * early,
      );
  }
  if (soft) {
    let f =
      Math.abs(ball.position.z) / (Math.abs(ball.position.z) + Math.abs(z));
    arc =
      Math.max(3.9, (2.98 - mix(ball.position.y, RADIUS, f)) / (f * (1 - f))) -
      early * 1.51;
  }
  return trajectory(s, x, z, arc, soft ? "tip" : "spike", power);
}
function sendPath(path, d) {
  const {
    s,
    x,
    z,
    arc,
    bx,
    f,
    u,
    netY,
    antenna,
    netFault,
    margin,
    clipTape,
    kind,
    power,
  } = path;
  const b = ball.position;
  if (netFault || antenna || margin > 0.00001) {
    owner = s;
    if (antenna || netFault) {
      phase = "net";
      aerial(bx, netY, 0, Math.max(0.075, (d * f) / u));
      flight.gravity = (arc * f * f) / (4.905 * dur * dur);
      flight.path = path;
    } else {
      phase = "out";
      aerial(x, RADIUS, z, d / u);
      flight.gravity = arc / (4.905 * dur * dur);
      flight.path = path;
      if (humanSide(-s)) say("見送る", Math.min(0.5, d * 0.48));
    }
    return;
  }
  if (servingDrill() && kind === "serve") {
    phase = "serveTest";
    owner = s;
    aerial(x, RADIUS, z, d / u);
    flight.gravity = arc / (4.905 * dur * dur);
    flight.path = path;
    if (clipTape) flight.tapeAt = f * dur;
    return;
  }
  const ix = mix(b.x, x, u),
    iz = mix(b.z, z, u);
  incoming(-s, ix, iz, d + (clipTape ? 0.14 : 0), power, kind);
  flight.gravity = (arc * u * u) / (4.905 * dur * dur);
  flight.path = path;
  if (clipTape)
    flight.tapeAt = Math.abs(flight.from.z / (flight.from.z - iz)) * dur;
}
function shotResult(path) {
  const label =
    path.kind === "serve"
      ? "サーブ"
      : path.kind === "tip"
        ? "フェイント"
        : "スパイク";
  if (path.antenna) return label + "・アンテナ外";
  if (path.netFault) return label + "・ネット";
  return (
    label + "・アウト　" + Math.max(1, Math.round(path.margin * 100)) + " cm"
  );
}
function launch() {
  let s = owner,
    human = humanSide(s);
  let a = human
    ? move
    : { x: Math.random() * 8.64 - 4.32, z: -s * (4.77 + Math.random() * 4.08) };
  let meter = human ? move.meter : 0.57 + 0.405 * Math.random();
  if (!human) quality = 0.64 + 0.22 * Math.random();
  const safe = human ? tip : has(actor, 12);
  const fast = has(actor, 9) && !safe && meter >= 0.79 && meter <= 0.9;
  const float = has(actor, 12) && safe;
  let time =
    (human && !safe ? 1.36 - 0.2 * quality : 1.46) * (1 - 0.1 * dial(actor, 1));
  if (fast || float) proc(actor);
  sendPath(servePath(s, a, safe, meter), time * (fast ? 0.74 : 1));
  impact = 0.09;
  if (float && (phase === "dig" || phase === "serveTest")) {
    flight.bend = -Math.sign(flight.to.x || s) * 0.92;
    flight.start = Math.abs(flight.from.z / (flight.from.z - flight.to.z));
    // A floater draws the receiver away before the late correction.
    if (phase === "dig" && !humanSide(owner)) {
      flight.load = cl(
        0.79 -
          0.19 * dial(actor, 2) -
          0.09 * (level - 1) +
          0.045 * dist(actor, actor.tx, actor.tz),
        0.46,
        1.14,
      );
    }
  }
}
function strike(s, q, soft, a, timing = 0) {
  bang(soft ? "pass" : "smash", s);
  combo++;
  let cpu = !humanSide(s),
    power = cl(q * 0.68 + quality * 0.32 + 0.087 * dial(actor, 0), 0, 1);
  if (has(actor, 4) && !soft && Math.abs(a.x) > 3.28) {
    timing *= 0.28;
    proc(actor);
  }
  if (soft && has(actor, 14)) {
    a = { ...a, z: -s * Math.min(1.42, Math.abs(a.z)) };
    proc(actor);
  }
  // Cut a well-timed hard cross inside the digger and drive a line shot deeper.
  // Preserve exact manually tapped targets; lane shots are identified by their coordinates.
  if (!cpu && !soft && !focus && q > 0.79 && Math.abs(a.x) > 3) {
    const line = a.x * ball.position.x > 0,
      ideal = laneAim(line ? 1 : 2, s);
    if (Math.hypot(a.x - ideal.x, a.z - ideal.z) < 0.02) {
      const crisp = smooth(0.79, 1, q);
      a = {
        x: a.x + Math.sign(a.x) * (0.08 + 0.29 * crisp),
        z: a.z + s * (line ? -0.52 : 0.81) * crisp,
      };
    }
  }
  const path = attackPath(s, q, soft, a, timing, power);
  let { x, z, bx } = path;
  let t = soft
    ? 0.77 + (1 - power) * 0.26 + Math.abs(z) * 0.016
    : humanSide(-s)
      ? 1.033 - 0.186 * power + (duo ? 0 : (1 - level) * 0.13)
      : 0.91 - 0.432 * power;
  if (!soft) {
    t *= 1 - 0.125 * dial(actor, 0);
    if (!cpu && !focus) t *= 1 - 0.11 * smooth(0.75, 0.99, power);
  }
  const lane = Math.abs(x) < 1.2 ? 3 : x * ball.position.x >= 0 ? 1 : 2;
  if (!soft) {
    if ((has(actor, 0) && lane === 2) || (has(actor, 17) && lane === 1)) {
      t *= 0.745;
      proc(actor);
    }
    if (has(actor, 6) && flight.quick) {
      t *= 0.7;
      proc(actor);
    }
  }
  if (cpu && !training && !focus && !soft) {
    // Vary pace by angle and quality. Keep time for the switch and a manual dive.
    const fast = wall?.drive || flight.quick;
    const floor = level === 0 ? 0.61 : level === 1 ? 0.49 : 0.45;
    t = Math.max(
      floor,
      t * (fast ? (wall?.cut ? 0.61 : 0.65) : wall?.cut ? 0.78 : 0.93),
    );
  }
  if (flight.back && !soft) t += 0.074;
  if (duo || online) t += 0.069;
  if (path.netFault || path.antenna) {
    sendPath(path, t);
    return;
  }
  if (cpu && !training && !focus) {
    lastWall[-s] = wall?.choice || 0;
    const bias = lastWall[-s] === 1 ? 1 : lastWall[-s] === 2 ? -1 : 0;
    const read = memory[-s];
    read.bias = mix(read.bias || 0, bias, 0.34);
  }
  let blocker = guard,
    cover = Math.abs(guard.x - bx);
  if (second && Math.abs(second.x - bx) < cover) {
    blocker = second;
    cover = Math.abs(second.x - bx);
  }
  let human = humanSide(-s),
    swing = human
      ? defense?.q || 0
      : cl(0.73 + level * 0.105 + 0.07 * Math.sin(combo), 0, 1);
  let height = blocker.jump;
  if (human && defense && blocker.contact)
    height = Math.max(
      height,
      0.801 * smooth(0.02, 0.25, clock - blocker.contact.command + 0.122),
    );
  let reach = human
    ? (defense?.soft ? 0.96 : 0.69) * swing
    : (0.37 + level * 0.07) * swing;
  reach *= 1 + 0.19 * dial(blocker, 4);
  height *= cl((1.32 - Math.abs(blocker.z)) / 0.56, 0, 1);
  const called = wall?.choice || 0,
    wrong = called && lane !== 3 && lane !== called;
  if (
    !soft &&
    has(blocker, 15) &&
    human &&
    defense &&
    rem <= 0.01 &&
    clock - blocker.contact.command < 0.115
  ) {
    height = Math.max(height, Math.abs(blocker.z) < 0.91 ? 0.82 : 0);
    reach *= 1.58;
    swing = Math.max(swing, 0.9);
    proc(blocker);
  }
  const specialist =
    called === lane &&
    ((lane === 1 && has(blocker, 7)) || (lane === 2 && has(blocker, 13)));
  if (!soft && specialist) {
    reach = reach * 1.58 + 0.245 * swing;
    if (swing) proc(blocker);
  }
  if (!soft && has(actor, 2) && power > 0.84) {
    reach *= 0.42;
    proc(actor);
  }
  if (human && defense && !focus) {
    const lead = clock - blocker.contact.command;
    if (!has(blocker, 15) && lead < 0.058) height *= smooth(0.006, 0.058, lead);
    if (lead > 0.29) height *= 1 - smooth(0.29, specialist ? 0.61 : 0.47, lead);
    if (specialist && lead > 0.04 && lead < 0.34) height *= 1.18;
  }
  if (wrong) reach = 0;
  if (!soft && !focus && !cpu && power > 0.8) {
    const clean = smooth(0.8, 0.98, power);
    const tight = called === lane && lane !== 3;
    reach *= 1 - clean * (tight ? 0.21 : 0.51);
    // A clean swing off the fingertips is playable, a square read still stuffs it.
    if (!human && tight && !specialist) height *= 1 - clean * 0.23;
  }
  // An imperfect block redirects a high-speed drive through a gap.
  if (!soft && human && called === lane && !specialist && power > 0.8) {
    reach *=
      1 - 0.32 * smooth(0.8, 1, power) * (1 - 0.62 * smooth(0.83, 0.99, swing));
  }
  const fatigue = smooth(4, 12, combo);
  if (!soft && power > 0.72 && fatigue > 0 && !specialist) {
    reach *= 1 - 0.19 * fatigue;
    t *= 1 - 0.16 * fatigue * smooth(0.72, 0.96, power);
  }
  let blocked =
    height > 0.48 &&
    cover < reach &&
    swing > 0.27 &&
    (power < 0.8 || cover < reach * (human ? 0.41 : 0.34));
  let edge =
    !soft &&
    height > 0.5 &&
    swing > 0.25 &&
    power > 0.83 &&
    cover > reach * 0.47 &&
    cover < reach * 0.83;
  // A precise drive through the outside of the hands can be tooled off the block.
  // Only the actual intercept, timing and block quality affect this decision.
  const tool =
    !cpu &&
    !soft &&
    q > 0.94 &&
    power > 0.8 &&
    Math.abs(x) > 3.22 &&
    path.margin <= 0 &&
    height > 0.54 &&
    swing > 0.34 &&
    reach > 0.06 &&
    cover >= reach * 0.43 &&
    cover <= reach * 0.98 &&
    (bx - blocker.x) * x > 0;
  if (tool) {
    edge = true;
    blocked = false;
  }
  let slowed = false;
  if (
    !soft &&
    has(blocker, 10) &&
    height > 0.42 &&
    swing > 0.3 &&
    reach > 0 &&
    cover < reach + 0.33 &&
    (!blocked || edge)
  ) {
    blocked = false;
    t *= 1.65;
    slowed = true;
    edge = false;
    proc(blocker);
  }
  let name = soft ? "フェイント" : labels[lane];
  let rating =
    timing > 0.24
      ? "早い"
      : timing < -0.106
        ? "遅い"
        : q > 0.84
          ? "PERFECT"
          : "GOOD";
  if (!cpu) say(rating + "　" + name, 0.53);
  if (!soft && !blocked && power > 0.82 && burst && !focus) {
    burst.clean = true;
    if (!cpu && q > 0.94) {
      sound("clean");
      if (!online && !duo) freeze = 0.021;
    }
  }
  if (edge && Math.abs(x) > 2.94) {
    memory[-s].soft = 0;
    phase = "wipe";
    owner = s;
    if (blocker.contact) blocker.contact.spot.set(bx, 2.98, 0);
    aerial(bx, 2.98, 0, 0.11);
    flight.wipeSide = Math.sign(x) || 1;
    return;
  }
  if (!soft && blocked) {
    deflect(s, bx, z, power, cover, reach, blocker);
    return;
  }
  sendPath(path, t);
  // Award a lane finish only when an actual jumping block was beaten.
  // A ball off a blocker, tape, out, tip, or uncontested swing never qualifies.
  if (
    !cpu &&
    !focus &&
    !soft &&
    !edge &&
    !slowed &&
    !path.clipTape &&
    lane !== 3 &&
    height > 0.48 &&
    swing > 0.27 &&
    cover > reach + 0.035 &&
    phase === "dig" &&
    flight.kind === "spike"
  ) {
    const { from, to, d, gravity } = flight;
    flight.through = {
      lane,
      original: { from, to, d, gravity },
      crossAt: (d * path.f) / path.u,
    };
  }
  impact = soft ? 0.055 : 0.15;
}
function touched() {
  let s = owner,
    p = actor,
    human = humanSide(s),
    b = ball.position,
    miss = dist(p, b.x, b.z);
  if (phase === "serveTest") {
    const path = flight.path,
      cm = Math.max(0, Math.round(-path.margin * 100));
    point(
      s,
      (path.clipTape ? "ネットイン" : "イン") +
        "　" +
        (cm === 0 ? "ライン上" : "内側 " + cm + " cm"),
    );
    return;
  }
  if (phase === "wipe") {
    bang("block", -s);
    phase = "wipeout";
    aerial(
      4.75 * (flight.wipeSide || Math.sign(b.x || 1)),
      0.15,
      -s * 2.68,
      0.48,
    );
    return;
  }
  if (phase === "wipeout") {
    point(s, "ブロックアウト");
    return;
  }
  if (phase === "out") {
    point(-s, shotResult(flight.path));
    return;
  }
  if (phase === "throw") {
    bang("smash", s);
    launch();
    return;
  }
  if (phase === "net") {
    const path = flight.path;
    bang("block", -s);
    phase = "netDrop";
    aerial(b.x * 0.98, 0.14, s * 0.57, 0.36);
    flight.gravity = 0.47;
    flight.path = path;
    return;
  }
  if (phase === "netDrop") {
    point(-s, shotResult(flight.path));
    return;
  }
  if (phase === "rebound") {
    bang("block", -s);
    beginCover(flight.blockReturn);
    return;
  }
  if (phase === "shank") {
    point(-s, "サービスエース");
    return;
  }
  if (phase === "drop") {
    point(-s, "ブロック！");
    return;
  }
  if (phase === "fall") {
    if (reason === "スパイク決定" && !focus) {
      const lane = flight.through?.lane || 0;
      sound("floor");
      if (lane) sound("winner");
      const dir = Math.max(0.001, dist(b, flight.from.x, flight.from.z));
      burst = {
        lane,
        dx: (b.x - flight.from.x) / dir,
        dz: (b.z - flight.from.z) / dir,
        pos: b.clone(),
        t: clock,
        c: "#ffe479",
        big: false,
        ground: true,
      };
    }
    point(
      -s,
      burst?.ground && burst.lane
        ? labels[burst.lane] + "決定！"
        : reason || "ポイント！",
    );
    return;
  }
  if (phase === "hit" && !human && miss <= 1.1) {
    let soft = cpuSoft;
    if (!focus && !training && wall?.attack) {
      const aim = laneAim(wall.attack, s);
      if (soft) {
        const sign = Math.sign(aim.x || -s);
        strike(s, 0.58 + 0.28 * Math.random(), true, {
          x: sign * (1.45 + Math.random() * 1.45),
          z: -s * (1.49 + Math.random() * 1.16),
        });
        return;
      }
      const hard = wall.cut,
        angle = Math.sign(aim.x || -s);
      const x =
        angle *
        (wall.attack === 3
          ? 0.68 + Math.random() * 0.59
          : wall.drive
            ? 4.14 + Math.random() * 0.29
            : hard
              ? 3.68 + Math.random() * 0.52
              : 2.88 + Math.random() * 1.19);
      const z = hard
        ? 3.8 + Math.random() * 1.21
        : wall.drive
          ? 8.86
          : 7.49 + Math.random() * 1.31;
      strike(s, 0.575 + level * 0.105 + Math.random() * 0.31, false, {
        x,
        z: -s * z,
      });
      return;
    }
    if (!soft && wall?.attack) {
      const shot = laneAim(wall.attack, -1);
      if (!blockLab()) {
        shot.x = cl(shot.x + Math.random() * 1.78 - 0.89, -4.45, 4.45);
        shot.z = cl(shot.z + Math.random() * 3.38 - 1.87, 3.85, 8.95);
      }
      strike(-1, 0.54 + level * 0.105 + Math.random() * 0.32, false, shot);
      return;
    }
    strike(-1, 0.51 + level * 0.1 + Math.random() * 0.29, soft, {
      x: cl(
        b.x * (Math.random() < 0.56 ? -0.95 : 0.85) + Math.random() * 2.6 - 1.3,
        -4,
        4,
      ),
      z: soft ? 2.7 : 5 + Math.random() * 3.44,
    });
    return;
  }
  const covering = phase === "dig" && (flight.kind === "cover" || flight.help);
  let cmd = covering
      ? { q: cl(0.745 - 0.21 * flight.pressure, 0.48, 0.91), soft: false }
      : human
        ? queue
        : {
            q: 0.68 + 0.29 * Math.random(),
            soft: false,
            x: Math.random() * 2 - 1,
            z: 0,
          },
    q = cmd?.q ?? 0;
  let reach = phase === "dig" ? (cmd?.soft || p.dive ? 1.62 : 1.19) : 1.1;
  const cut =
    phase === "dig" &&
    !human &&
    flight.kind !== "serve" &&
    flight.pressure > 0.28;
  const moving = controlled(p) && !covering;
  let gap = moving
    ? phase === "hit"
      ? dist(p, b.x - hitOffset * s, b.z + s * hitDepth)
      : dist(p, p.tx, p.tz)
    : 0;
  if (moving) {
    miss = gap;
    reach =
      phase === "dig"
        ? cmd?.soft
          ? 1.28
          : 0.79
        : phase === "hit"
          ? attackMode === 2
            ? 1.12
            : 0.95
          : 0.86;
  }
  if (phase === "dig") {
    reach += 0.168 * dial(p, 2);
    q = cl(q + 0.075 * dial(p, 2), 0.08, 1);
  }
  if (phase === "set") {
    reach += 0.116 * dial(p, 3);
    q = cl(q + 0.079 * dial(p, 3), 0.08, 1);
  }
  if (cmd && phase === "dig" && flight.kind === "spike" && has(p, 16)) {
    reach += 0.34;
    q = Math.max(0.96, q);
    if (miss <= reach) proc(p);
  }
  if (cmd && phase === "dig" && (cmd.soft || p.dive) && has(p, 18)) {
    reach += 0.72;
    if (miss <= reach) proc(p);
  }
  if (cmd && phase === "set" && has(p, 11)) {
    reach += 0.76;
    if (miss > 0.72 && miss <= reach) proc(p);
  }
  // Only register a contact when the player has brought their platform under the ball.
  if (phase === "dig") {
    const stretch = p.contact?.reachSide && p.dive && !cut;
    const limit = (stretch ? 0.82 : p.dive || cmd?.soft ? 0.67 : 0.51) + 0.055 * dial(p, 2);
    if (dist(p, p.tx, p.tz) > limit) miss = reach + 1;
  }
  if (
    phase === "hit" &&
    dist(p, b.x - hitOffset * s, b.z + hitDepth * s) > 0.32
  )
    miss = reach + 1;
  if (
    phase === "hit" &&
    flight.back &&
    p.run?.footFault &&
    cmd &&
    miss <= reach
  ) {
    point(-s, "踏み越し");
    return;
  }
  let fail = !cmd || miss > reach || cut;
  reason =
    phase === "dig"
      ? flight.kind === "tip"
        ? "フェイント成功"
        : flight.kind === "spike"
          ? "スパイク決定"
          : "サービスエース"
      : phase === "set"
        ? "トスミス"
        : "攻撃ミス";
  if (!fail && blockLab() && phase === "dig") {
    bang("pass", s);
    point(
      1,
      covering ? who(actor).name.split(" ")[0] + "がカバー" : "レシーブ成功",
    );
    return;
  }
  if (!fail && training && phase === "dig" && !covering) {
    bang("pass", s);
    point(-1, "レシーブ成功");
    return;
  }
  if (!fail && phase === "dig" && !human) {
    const load = flight.load || 0;
    const error =
      cl(load - 0.425, 0, 0.574) + 0.41 * cl(flight.pressure + 0.5, 0, 1);
    if (load) q += 0.24 * (q - 0.825 - 0.075 * dial(p, 2));
    q = cl(q - error, 0.04, 1);
    if (load && q < 0.2) {
      bang("pass", s);
      animate(p, "dig");
      phase = "shank";
      aerial(
        Math.sign(b.x || s) * 5.18,
        0.14,
        s * cl(Math.abs(b.z) + 2.35, 3, 9.75),
        0.53,
      );
      return;
    }
    cmd.q = q;
  }
  if (covering && !flight.help) reason = "ブロック！";
  if (fail) {
    if (human && !covering)
      say(!cmd ? "タイミングが遅い" : "ボールに届かない", 0.42);
    if (phase === "dig" && flight.path) {
      const { x, z, arc, u } = flight.path,
        through = flight.through,
        d = (dur * (1 - u)) / u;
      phase = "fall";
      aerial(x, 0.14, z, d);
      if (through) flight.through = through;
      flight.gravity = (arc * (1 - u) ** 2) / (4.905 * d * d);
      return;
    }
    let vz = cl((b.z - flight.from.z) / dur, -3, 3),
      d = phase === "dig" ? 0.16 : 0.54;
    phase = "fall";
    aerial(b.x, 0.14, b.z + vz * d, d);
    return;
  }
  if (covering && !fail) say(flight.help ? "カバー成功" : "カバー成功　反撃！", 0.55);
  if (human && !covering) {
    q = cl(
      q -
        Math.max(0, miss - (moving ? 0.27 : phase === "dig" ? 0.85 : 0.77)) *
          0.52,
      0,
      1,
    );
    say(q > 0.83 ? "PERFECT" : q > 0.45 ? "GOOD" : "EARLY", 0.51);
  }
  if (phase === "dig" && has(p, 16) && flight.kind === "spike")
    q = Math.max(0.96, q);
  if (phase === "dig" && p.dive && p.contact?.reachSide &&
      dist(p, p.tx, p.tz) > 0.57) {
    q = Math.min(0.49, q);
    say("片手でつないだ！", 0.58);
  }
  if (phase !== "hit") bang("pass", s);
  animate(p, phase);
  if (phase === "dig") {
    toss(s, p, cmd.soft ? q * 0.73 : q);
  } else if (phase === "set") {
    const cpu = !human && !focus && !training;
    const back =
      cmd.back || (cpu && fourGame() && quality > 0.53 && Math.random() < 0.22);
    const quick =
      cmd.soft ||
      (cpu &&
        quality > 0.45 &&
        Math.random() <
          (has(p, 3) || has(at(s, cmd.x < -0.24 ? 2 : cmd.x > 0.24 ? 0 : 1), 6)
            ? 0.47
            : 0.22));
    lift(s, p, q, cmd.x, quick, back);
  } else if (phase === "hit") {
    strike(s, q, cmd.soft, cmd.aim, cmd.timing);
  }
}
// Windows are expressed in simulation seconds before contact. Never depend
// on local input state for the rate of a networked match.
const digWindow = {
  open: 0.33,
  close: 0.071,
  commit: 0.215,
  normal: "レシーブ",
  soft: "ダイブ",
};
const shotWindow = {
  open: 0.34,
  close: 0.075,
  commit: 0.2,
  normal: "スパイク",
  soft: "フェイント",
};
const setWindow = {
  open: 0.3,
  close: 0.09,
  commit: 0.19,
  normal: "トス",
  soft: "速攻",
};
const wallWindow = {
  open: 0.27,
  close: 0.075,
  commit: 0.19,
  normal: "ブロック",
  soft: "ワイド",
};
const netWindows = new Map(
  [shotWindow, setWindow, wallWindow, digWindow].map((w) => [
    w,
    { ...w, open: w.open + 0.05, close: w.close + 0.05 },
  ]),
);
function bounds(w) {
  return online && netWindows.has(w) ? netWindows.get(w) : w;
}
function timingWindow(side) {
  if (
    phase === "dig" &&
    owner === side &&
    !flight.help &&
    flight.kind !== "cover"
  )
    return digWindow;
  if (phase === "set" && owner === side) return setWindow;
  if (phase === "hit") return owner === side ? shotWindow : wallWindow;
  return null;
}
function rallyRate() {
  if (focus) return 1;
  if (!online && !thumbMode())
    return phase === "hit" && humanSide(owner) && rem < 0.54 ? 0.71 : 1;
  if (phase === "dig" && humanSide(owner) && timingWindow(owner))
    return mix(0.68, 1, smooth(0.33, 0.54, rem));
  if (phase === "hit") {
    // Leave room for a late change of course. Both peers use the same clock.
    const rate =
      0.35 + 0.16 * smooth(0.095, 0.3, rem) + 0.49 * smooth(0.35, 0.65, rem);
    return mix(rate, 1, smooth(0.12, 0, rem) * 0.12);
  }
  if (phase === "set" && (online || owner === me))
    return mix(0.66, 1, smooth(0.31, 0.53, rem));
  return 1;
}
let pendingTouch = null;
function pendingForBall() {
  return pendingTouch &&
    pendingTouch.ball === flight &&
    pendingTouch.phase === phase &&
    pendingTouch.side === me
    ? pendingTouch
    : null;
}
function upgradeable(w, at = rem) {
  const picked = w === wallWindow ? defense : queue;
  const { open, close } = bounds(w);
  return !!picked?.reserved && at >= close && at <= open;
}
function lockedAction(w) {
  return w === wallWindow ? !!defense : !!queue;
}
function tapAction(soft) {
  if (inDraft || focus || paused || stop) return;
  const w = thumbMode() && timingWindow(me);
  if (w) {
    if (
      (lockedAction(w) && !upgradeable(w)) ||
      (online && (game?.action || game?.tick < 60 || !$("curtain").hidden))
    )
      return;
    if (rem > bounds(w).open) {
      // Keep the choice editable. Aim and the setter's target are sampled
      // at commit so a slide or a second tap can still change the play.
      pendingTouch = { soft, phase, ball: flight, side: me };
      return;
    }
    pendingTouch = null;
  }
  play(soft);
}
function gestureCutoff(win) {
  // A held shot is sampled only once. Allow for the input pipeline in a room.
  return win === shotWindow ? (online ? 0.087 : 0.012) : online ? 0.185 : 0.097;
}
function commitTouch() {
  const g = strokeNow();
  if (g?.dual && !g.serve && !paused && !stop && !inDraft &&
      rem <= (online ? 0.19 : 0.125)) releaseRight(g, true);
  if (g?.hot && !g.done && rem <= gestureCutoff(g.win)) finishStroke(g);
  if (!pendingTouch || paused || focus || inDraft) return;
  const w = timingWindow(me),
    intent = pendingForBall();
  if (!intent || !w || lockedAction(w)) {
    pendingTouch = null;
    return;
  }
  if (
    rem > (g && !g.done && w === shotWindow ? gestureCutoff(g.win) : w.commit)
  )
    return;
  pendingTouch = null;
  if (g) g.done = true;
  play(intent.soft, me, true);
}
function timingHud(w) {
  const locked = lockedAction(w),
    pending = pendingForBall();
  const { close, open } = bounds(w);
  const hot = rem <= open && rem >= close && (!locked || upgradeable(w));
  $("sweet").style.right = (100 * close) / dur + "%";
  $("sweet").style.width = (100 * (open - close)) / dur + "%";
  $("action").classList.toggle("now", hot);
  $("alt").classList.toggle("now", hot);
  $("action").classList.toggle("booked", !!pending && !pending.soft);
  $("alt").classList.toggle("booked", !!pending?.soft);
  if (locked && hot) {
    const cmd = w === wallWindow ? defense : queue;
    text("title", (cmd.soft ? w.soft : w.normal) + "　予約中");
    text("sub", "今押すとジャスト！");
    return;
  }
  if (w === digWindow) {
    const gap = dist(actor, actor.tx, actor.tz);
    const hint =
      controlled(actor) && gap > 0.64
        ? "左手で円へ　あと " + gap.toFixed(1) + " m"
        : "小ボタンでダイブ";
    if (locked || pending) {
      const cmd = queue || pending;
      text(
        "title",
        (cmd.soft ? w.soft : w.normal) +
          (locked ? (cmd.reserved ? "　予約で実行" : "　入力 OK") : "　予約中"),
      );
      text("sub", !locked && hot ? "今押すとジャスト！" : hint);
    } else {
      text("title", hot ? "今だ！　レシーブ" : "タップでレシーブ予約");
      text("sub", hint);
    }
    return;
  }
  if (locked) {
    const cmd = w === wallWindow ? defense : queue;
    text(
      "title",
      (cmd.soft ? w.soft : w.normal) +
        (cmd.reserved
          ? "　予約で実行"
          : cmd.q >= 0.94
            ? "　ジャスト！"
            : "　入力 OK"),
    );
    text(
      "sub",
      w === wallWindow
        ? labels[wall?.choice] || "正面"
        : w === shotWindow
          ? labels[course] || ""
          : "",
    );
    return;
  }
  if (pending) {
    text("title", (pending.soft ? w.soft : w.normal) + "　予約中");
    text(
      "sub",
      hot ? "今押すとジャスト！" : "コース変更 OK　/　黄色で再タップ",
    );
    return;
  }
  if (hot) {
    text("title", "今だ！　" + w.normal);
    text(
      "sub",
      w === wallWindow
        ? labels[wall?.choice] || "正面"
        : w === shotWindow
          ? labels[course] || "小ボタンでフェイント"
          : "小ボタンで速攻",
    );
  } else if (rem > open) {
    const chosen =
      w === wallWindow ? wall?.choice : w === shotWindow ? aimed : passPick;
    if (chosen) text("sub", "タップで予約　/　黄色でジャスト");
    else if (w === setWindow) text("sub", "トス先を選んで予約");
    else if (w === wallWindow) text("sub", "塞ぐ側を選んで予約");
    else if (actor.run?.automatic || !controlled(actor))
      text("sub", "コースを選んで予約");
  }
}

function play(soft, s = 1, reserved = false, pressedAt = rem) {
  if (
    !stepping &&
    !soft &&
    phase === "serve" &&
    owner === me &&
    thumbMode() &&
    !inDraft &&
    !paused &&
    !focus
  ) {
    if (!aimed) {
      thumbChoose("serveLane", 2);
      return;
    }
    if (serveWaiting()) return;
  }
  if (online && !stepping) return queueLocal(soft, reserved, pressedAt);
  if (inDraft && !focus) return;
  if (
    paused ||
    phase === "point" ||
    !humanSide(s) ||
    (phase === "dig" && (flight.kind === "cover" || flight.help))
  )
    return;
  const w = timingWindow(s);
  const upgrade = w && !reserved && !focus && upgradeable(w, pressedAt);
  if (owner !== s) {
    if (upgrade && w === wallWindow) {
      defense = { soft, reserved: false, q: 1 };
      for (const g of [guard, second]) if (g?.contact) g.contact.wide = soft;
      return;
    }
    if (phase === "hit" && !defense && rem <= 0.63) {
      defense = {
        soft,
        reserved,
        q: reserved
          ? 0.83
          : pressedAt >= bounds(wallWindow).close &&
              pressedAt <= bounds(wallWindow).open
            ? 1
            : cl(1 - Math.abs(pressedAt - 0.155) * 1.45, 0, 1),
      };
      animate(guard, "block", -rem);
      for (let g of [guard, second])
        if (g && g.contact) {
          g.contact.active = true;
          g.contact.wide = soft;
          g.contact.command = clock;
        }
    } else if (phase === "hit" && rem > 0.63 && !duo)
      say("もう少し待とう", 0.33);
    return;
  }
  if (queue && !upgrade) {
    // An additional swipe may redirect a confirmed shot. Keep the first
    // timing and shot type, and never restart the swing or score twice.
    if (
      w === shotWindow &&
      !reserved &&
      !queue.reserved &&
      queue.soft === soft &&
      aimed &&
      (stepping || gestureMode())
    ) {
      queue.aim = aimAt(soft, s);
    }
    return;
  }
  if (phase === "serve") {
    move = { ...aimAt(), meter: serveMeter };
    tip = soft;
    quality = soft ? 0.53 : cl(1 - Math.abs(serveMeter - 0.85) * 1.23, 0.21, 1);
    serve();
    return;
  }
  if (!["dig", "set", "hit"].includes(phase)) return;
  if (rem > (phase === "hit" ? 0.58 : 0.66)) {
    say("もう少し待とう", 0.33);
    return;
  }
  let timing = pressedAt - 0.163;
  if (phase === "hit" && !focus) {
    const { open, close } = bounds(shotWindow);
    timing =
      pressedAt > open
        ? 0.044 + (pressedAt - open) * 0.62
        : pressedAt < close
          ? -0.044 - (close - pressedAt) * 1.4
          : (pressedAt - (open + close) / 2) * (0.088 / (open - close));
  } else if (!focus && (phase === "set" || phase === "dig")) {
    const { open, close } = bounds(phase === "dig" ? digWindow : setWindow);
    timing = (pressedAt - (open + close) / 2) * (0.088 / (open - close));
  } else if (!focus) timing *= 0.82;
  if (phase === "hit" && !soft && has(actor, 19) && timing < -0.044) {
    timing *= 0.12;
    proc(actor);
  }
  queue = {
    soft,
    reserved,
    ...axes(s),
    aim: aimAt(soft, s),
    timing,
    q: reserved
      ? 0.84
      : cl(
          1 -
            Math.max(0, Math.abs(timing) - 0.044) * (timing < 0 ? 4.85 : 2.68),
          0,
          1,
        ),
  };
  if (phase === "set" && passPick && passPick <= (fourGame() ? 3 : 2)) {
    queue.back = fourGame() && passPick === 3;
    queue.x = queue.back ? 0 : passPick === 1 ? -1 : 1;
  }
  if (phase === "hit") actor.tip = soft;
  actor.dive = soft && phase === "dig" ? 1 : 0;
  if (!upgrade) animate(actor, phase, -rem);
}
// Resolve crossings with teammates, preserving ball carriers, planted feet and manual input.
function giveRoom(dt) {
  if (phase === "serve" || phase === "point" || phase === "feed" || !dt) return;
  for (let i = 0; i < people.length; i++) {
    const p = people[i];
    if (!p.r.visible) continue;
    for (let j = i + 1; j < people.length; j++) {
      const o = people[j];
      if (!o.r.visible || p.s !== o.s) continue;
      let x = p.x - o.x,
        z = p.z - o.z,
        r2 = x * x + z * z;
      if (r2 >= 0.96 * 0.96) continue;
      const free = (a) =>
        !a.run && a !== actor && a !== guard && a !== second && a.jump < 0.055;
      let left = free(p),
        right = free(o);
      // Protect landing space for both the hitter and the blocker.
      if (!left && !right) {
        if (
          ((o.run && o.run.time > 0) || o.jump > 0.054) &&
          p.jump < 0.04 &&
          !p.run
        )
          left = true;
        else if (
          ((p.run && p.run.time > 0) || p.jump > 0.054) &&
          o.jump < 0.04 &&
          !o.run
        )
          right = true;
        else continue;
      }
      if (left && right) {
        if (p.n === 1 && p.s !== owner && controlled(p)) left = false;
        else if (o.n === 1 && o.s !== owner && controlled(o)) right = false;
      }
      const d = Math.sqrt(r2);
      if (d < 0.001) {
        x = -1;
        z = 0;
      } else {
        x /= d;
        z /= d;
      }
      const speed = Math.max(0, -(p.vx - o.vx) * x - (p.vz - o.vz) * z);
      const amount =
        Math.min(
          dt * 6.55,
          Math.max(0, 0.76 - d) + speed * dt * smooth(0.96, 0.69, d),
        ) / (left && right ? 2 : 1);
      if (left) {
        p.x = cl(p.x + x * amount, -4.75, 4.75);
        p.z = p.s * cl((p.z + z * amount) * p.s, 0.585, 9.54);
      }
      if (right) {
        o.x = cl(o.x - x * amount, -4.75, 4.75);
        o.z = o.s * cl((o.z - z * amount) * o.s, 0.585, 9.54);
      }
    }
  }
}
function step(dt) {
  clock += dt;
  flashTime -= dt;
  impact = Math.max(0, impact - dt);
  if (flashTime <= 0 && $("flash").textContent) $("flash").textContent = "";
  let b = ball.position;
  for (let p of people) {
    if (!p.r.visible) continue;
    let ready =
      (phase === "hit" &&
        (p.role === "short" || p.role === "cover" || p.s !== owner)) ||
      (phase === "dig" && p.role === "backup")
        ? 1
        : 0;
    // Carry the preparation through the change of possession. The ball contact rig always wins.
    const waiting = (phase === "serve" || phase === "throw") && p.s !== owner;
    const receive = phase === "dig" && p.s === owner && p !== actor;
    const half = phase === "set" && p.s === owner;
    const trackRole = Math.min(1, dt * 12);
    p.prepare +=
      trackRole *
      (((waiting && p.n === 1) ||
      (receive && p.role === "setter") ||
      (half && p === actor)
        ? 1
        : 0) -
        p.prepare);
    p.opening +=
      trackRole *
      (((receive && p.role === "approach") ||
      (half && (p.role === "approach" || p.role === "pipe"))
        ? 1
        : waiting && p.n === 2
          ? 0.43
          : 0) -
        p.opening);
    p.covering +=
      trackRole *
      (((receive && (p.role === "backup" || p.role === "deep")) ||
      (waiting && p.n === 3)
        ? 1
        : 0) -
        p.covering);
    p.alert +=
      dt * 8 * ((phase !== "point" && p.s !== owner ? 1 : 0) - p.alert);
    p.readiness += dt * 9 * (ready - p.readiness);
    const gait = 1 - Math.exp(-dt * 21);
    p.gaitX = mix(p.gaitX || 0, p.vx, gait);
    p.gaitZ = mix(p.gaitZ || 0, p.vz, gait);
    if (phase === "hit" && actor === p && !p.run) planRun(p);
    if (p.run && runStep(p, dt)) {
      p.turnSpeed = p.brake = p.sway = 0;
      continue;
    }
    let roaming =
      p.s !== owner &&
      humanSide(p.s) &&
      p === (online ? at(p.s, 1) : p.s === 1 ? selected : at(-1, 1)) &&
      ["serve", "set", "dig"].includes(phase);
    let manual =
      controlled(p) &&
      ((p === actor &&
        ["dig", "set", "hit"].includes(phase) &&
        flight.kind !== "cover" &&
        !flight.help) ||
        (p === guard && phase === "hit"));
    let [dx, dz] = trackPlay(p, p.tx - p.x, p.tz - p.z);
    if (!manual && p === actor && phase === "dig" && flight.bend) {
      dx +=
        flight.bend *
        0.81 *
        smooth(flight.start, 0.88, flight.t / dur) *
        (1 - smooth(0.87, 0.997, flight.t / dur));
    }
    if (manual || (roaming && controlled(p))) {
      [dx, dz] = drift(p, roaming);
    } else if (
      humanSide(p.s) &&
      p === guard &&
      phase === "hit" &&
      !wall?.choice
    ) {
      const input = axes(p.s);
      dx += input.x * 0.52;
      dz += input.z * 0.33;
    }
    if (!roaming && !manual && p === actor && phase === "dig" && queue?.soft)
      dz += 0.12 * p.s;
    if (
      !roaming &&
      p !== actor &&
      p !== guard &&
      p !== second &&
      phase !== "point" &&
      phase !== "serve"
    ) {
      for (let o of people) {
        if (!o.r.visible || p === o || o.s !== p.s) continue;
        let ax = p.x - o.x,
          az = p.z - o.z,
          d = Math.hypot(ax, az);
        if (d > 0.001 && d < 2.09) {
          // Steer around a body about to cross the route instead of colliding and reversing.
          const closing = -(dx * ax + dz * az) / d;
          // Yield before a passing player arrives, without changing human movement.
          if (o === actor && d < 1.58) {
            const cut =
              cl((o.vx * ax + o.vz * az) / d, 0, 6) * smooth(1.58, 0.8, d);
            dx += (ax / d) * 0.31 * cut;
            dz += (az / d) * 0.31 * cut;
          }
          if (closing > 0) {
            const cross = (dx * az - dz * ax) / d;
            const side = Math.abs(cross) > 0.08 ? Math.sign(cross) : 1;
            const steer =
              side *
              smooth(1.9, 0.66, d) *
              Math.max(0, 1 - Math.abs(cross) / 1.19) *
              Math.min(2.6, closing + 0.35);
            dx += (az / d) * steer;
            dz -= (ax / d) * steer;
          }
          if (d < 1.17) {
            const force = ((1.17 - d) * 1.28) / d;
            dx += ax * force;
            dz += az * force;
          }
        }
      }
    }
    let len = Math.hypot(dx, dz),
      cap = humanSide(p.s) ? 6.8 : 5.32 + level * 0.38;
    if (p === actor && phase === "dig" && queue?.soft)
      cap = has(p, 18) ? 9.22 : 8.2;
    cap *= 1 + 0.126 * dial(p, 5);
    if (p.run?.recovering) cap *= smooth(0.565, 0.74, p.run.time);
    const relative = p.contact ? clock - p.contact.at : 5;
    if (p !== actor && p !== guard && p !== second && !roaming)
      cap *= p.role === "short" || p.role === "cover" ? 0.95 : 0.81;
    if (p.contact && relative >= 0 && relative < 0.46) {
      const c = p.contact,
        lock =
          c.kind === "block"
            ? 0.418
            : c.kind === "set"
              ? 0.201
              : p.dive
                ? 0.206
                : 0.147;
      cap *= smooth(lock, lock + 0.18, relative);
    }
    const sprint =
      phase === "dig" &&
      p === actor &&
      has(p, 5) &&
      dist(p, p.tx, p.tz) > 1.45 &&
      len > 0.18;
    if (sprint) {
      cap = Math.min(9.25, cap * 1.41);
      if (!flight.sprinted) {
        proc(p);
        flight.sprinted = true;
      }
    }
    let speed = Math.min(cap, len * (manual ? 18 : 9.6));
    if (p.delay > 0) {
      p.delay -= dt;
      speed = 0;
    }
    if (
      p.contact?.kind === "block" &&
      (p.contact.active || !humanSide(p.s)) &&
      relative > -0.308 &&
      relative < 0.399
    )
      speed *= 0.02;
    let goalX = (speed * dx) / (len || 1),
      goalZ = (speed * dz) / (len || 1);
    if (
      p.jump > 0.025 &&
      p.contact?.kind !== "block" &&
      p.contact?.kind !== "set"
    ) {
      goalX = p.vx * 0.93;
      goalZ = p.vz * 0.95;
      if (p === actor && !p.run && phase === "hit" && p.age < 0) {
        goalX = cl(dx * 5, -1.3, 1.3);
        goalZ = cl(dz * 6, -1.62, 1.62);
      }
    }
    const priorVX = p.vx,
      priorVZ = p.vz;
    let accel = manual
      ? 32
      : p.contact?.kind === "block" && relative >= -0.375 && relative <= 0.4
        ? 28
        : p.jump > 0.025
          ? 10
          : len < 0.42
            ? 20
            : 13;
    let aMax = (manual ? 84 : 42) * dt * (sprint ? 1.59 : 1);
    if (manual && p === actor && phase === "dig" && queue?.soft && rem < 0.235)
      aMax = dt * 108;
    p.vx += cl((goalX - p.vx) * accel * dt, -aMax, aMax);
    p.vz += cl((goalZ - p.vz) * accel * dt, -aMax, aMax);
    p.x = cl(p.x + p.vx * dt, -4.75, 4.75);
    p.z = p.s * cl((p.z + p.vz * dt) * p.s, 0.585, 9.54);
    let v = Math.hypot(p.vx, p.vz);
    p.spd = mix(p.spd, v / 6.9, dt * 19);
    advanceStride(p, v, dt);
    let turn = cl((p.x - b.x) * p.s * 0.125 - p.vx * p.s * 0.13, -1.17, 1.17);
    if ((p === actor && phase === "hit") || (p === guard && phase === "hit"))
      turn *= 0.24;
    if (p.contact && relative > -0.31 && relative < 0.24) {
      const c = p.contact;
      let fixed =
        c.kind === "dig"
          ? cl((p.x - c.spot.x) * p.s * 0.82, -0.49, 0.49)
          : c.kind === "set"
            ? -c.push * 0.24
            : 0;
      turn = mix(
        turn,
        fixed,
        smooth(-0.31, -0.043, relative) * (1 - smooth(0.08, 0.24, relative)),
      );
    }
    // Keep input immediate. Let the plant leg and upper body absorb changes in velocity.
    const dvx = p.vx - priorVX,
      dvz = p.vz - priorVZ;
    const stopLoad = cl(
      -(dvx * priorVX + dvz * priorVZ) / Math.max(dt * 232, 0.001),
      0,
      1,
    );
    p.brake = mix(
      p.brake,
      stopLoad,
      1 - Math.exp(-dt * (stopLoad > p.brake ? 27 : 9)),
    );
    p.sway = mix(
      p.sway,
      cl((-dvx * p.s * 0.003) / Math.max(0.001, dt), -0.18, 0.18),
      1 - Math.exp(-dt * 13),
    );
    if (phase === "point" && !p.run) {
      const face = cl(p.x * p.s * 0.34, -1.07, 1.07);
      turn = mix(turn, face, smooth(0.23, 0.72, 1.85 - wait));
    }
    p.turnSpeed += dt * (242 * (turn - p.yaw) - 30 * p.turnSpeed);
    p.yaw += cl(p.turnSpeed, -8, 8) * dt;
    if (p.age < 0.355 && p.age + dt >= 0.355 && p.jump > 0) sound("shoe");
    p.age += dt;
    if (
      p === actor &&
      !p.run &&
      humanSide(owner) &&
      phase === "hit" &&
      !queue &&
      rem < 0.54
    )
      animate(p, "hit", -rem);
    if (
      (p === guard || p === second) &&
      phase === "hit" &&
      rem < 0.52 &&
      (!humanSide(p.s) || defense)
    )
      animate(p, "block", -rem);
    if (p === actor && phase === "hit" && !humanSide(p.s)) {
      p.tip = cpuSoft;
      if (rem < 0.52) animate(p, "hit", -rem);
    }

    if (
      p === actor &&
      humanSide(owner) &&
      ["dig", "set"].includes(phase) &&
      !queue &&
      rem < 0.32
    )
      animate(p, phase, -rem);
    if (
      p === actor &&
      !humanSide(owner) &&
      ["dig", "set", "hit"].includes(phase) &&
      rem < 0.38
    )
      animate(p, phase, -rem);

    p.jump = p.run
      ? 0
      : p.anim === "hit" || p.anim === "block"
        ? Math.max(0, 1 - (p.age / 0.38) ** 2) * p.heightJump
        : 0;
    contactClock(p, dt);
  }
  giveRoom(dt);
  if (phase === "feed") {
    if ((wait -= dt) <= 0) feedBall();
    return;
  }
  if (phase === "point") {
    wait -= dt;
    // Visual follow-through only: the point is already awarded, with the
    // same reset time on both clients. Two diminishing ballistic bounces.
    if (burst?.ground) {
      const age = clock - burst.t,
        t = Math.min(age, 0.94);
      const first = burst.lane ? 0.64 : 0.51;
      const u = t < first ? t : t - first;
      const span = t < first ? first : first * 0.45;
      const travel = (burst.lane ? 1.75 : 1.23) * (1 - Math.exp(-2.15 * t));
      b.set(
        burst.pos.x + burst.dx * travel,
        RADIUS + 4.905 * u * Math.max(0, span - u),
        burst.pos.z + burst.dz * travel,
      );
      if (age < 0.94) ball.rotation.x += dt * 8 * owner;
    } else b.y = Math.max(0.15, b.y - dt * 5);
    if (wait <= 0) {
      if (servingDrill()) {
        const lock = aimed;
        server = 1;
        setup();
        aimed = lock;
      } else if (training) {
        server = 1;
        feedBall();
      } else if (Math.max(...scores) >= 5) {
        if (online) return endMatch();
        stop = true;
        pause(true);
      } else setup();
    }
    return;
  }
  if (phase === "serve") {
    b.set(actor.x - 0.14 * owner, 1.27, actor.z - 0.62 * owner);
    if (thumbMode() && owner === me && !focus) {
      if (!aimed || holdingCourse()) resetServeGauge();
      else if (!game?.action) {
        serveElapsed += dt;
        serveMeter =
          (1 - Math.cos(Math.max(0, serveElapsed - 0.28) * 1.94)) * 0.5;
      }
    } else serveMeter = (1 - Math.cos(clock * 3.55)) * 0.5;
    if (!humanSide(owner) && (rem -= dt) <= 0) serve();
    return;
  }
  if (flight) {
    let f = flight;
    f.t += dt;
    let t = cl(f.t / f.d, 0, 1);
    rem = Math.max(0, f.d - f.t);
    b.lerpVectors(f.from, f.to, t);
    if (f.bend && t > f.start) {
      const k = (t - f.start) / (1 - f.start);
      b.x += f.bend * Math.sin(Math.PI * k) ** 2;
    }
    b.y += 4.905 * f.d * f.d * t * (1 - t) * f.gravity;
    ball.rotation.z += dt * 9;
    ball.rotation.x += dt * 7 * owner;
    if (f.tapeAt && f.t >= f.tapeAt) {
      f.tapeAt = 0;
      say("ネットイン", 0.34);
      sound("pass");
    }
    if (t >= 1) touched();
  }
}
function pause(v) {
  if (online && v) return;
  paused = v;
  if (v) $("gestureGuide").hidden = true;
  if (swipe?.dual) cancelRight();
  swipe = null;
  text("approach", "操作　" + modes[attackMode]);
  $("servePractice").hidden = duo;
  text("servePractice", servingDrill() ? "試合に戻る" : "サーブ練習を開始");
  $("swap").textContent = (trio ? "4" : four ? "6" : "3") + "人制で最初から";
  $("modal").hidden = !v;
  $("resume").hidden = stop;
  $("heading").textContent = stop
    ? (scores[0] > scores[1] ? "勝利　" : "敗北　") + scores.join("  –  ")
    : "タイムアウト";
  key = {};
  resetStick();
}
$("servePractice").onclick = () => {
  blockPractice = false;
  serveDrill = !serveDrill;
  training = serveDrill;
  feed = 0;
  text("practice", training ? "試合に戻る" : "攻撃練習");
  $("duo").hidden = training;
  $("reset").click();
};
$("practice").onclick = () => {
  blockPractice = false;
  serveDrill = false;
  training = !training;
  feed = 0;
  text("practice", training ? "試合に戻る" : "攻撃練習");
  $("duo").hidden = training;
  text("mode", training ? "攻撃練習　/　決定・失敗" : "CPU MATCH　/　5点先取");
  $("reset").click();
};
$("duo").onclick = () => {
  duo = !duo;
  document.body.classList.toggle("touchUI", thumbMode());
  $("form").hidden = duo;
  $("practice").hidden = duo;
  document.body.classList.toggle("duo", duo);
  text("mode", duo ? "1P vs 2P　/　5点先取" : "CPU MATCH　/　5点先取");
  text("duo", duo ? "CPU戦に戻る" : "2人対戦");
  text(
    "guide",
    duo
      ? "1P 青凪は WASD・Space・左Shift、2P 暁星は矢印・Enter・右Shift。攻撃側のスパイクに合わせて守備側も同時にブロックできます。"
      : "相手のトス中に 1 でストレート、2 でクロスを塞ぎ、黄色で Space。空いた側は味方が守ります。",
  );
  $("reset").click();
};
$("difficulty").onclick = () => {
  level = (level + 1) % 3;
  text("difficulty", "CPU　" + ["やさしい", "標準", "強い"][level]);
};
$("speed").onclick = () => {
  slow = !slow;
  text("speed", "試合速度　" + (slow ? "ゆっくり" : "標準"));
};
$("sound").onclick = () => {
  soundOn = !soundOn;
  text("sound", "効果音　" + (soundOn ? "ON" : "OFF"));
  if (soundOn) {
    initSound();
    sound("pass");
  }
};
$("resume").onclick = () => pause(false);
$("pause").onclick = () => pause(true);
$("assist").onclick = () => {
  control = (control + 1) % 3;
  assist = control === 2;
  if (actor?.run && actor.run.time < -0.4 && humanSide(actor.s)) {
    actor.run = null;
  }
  text("assist", "移動補助　" + ["なし", "弱", "自動"][control]);
};
function sizeSwitch() {
  [trio, four] = [!trio && !four, trio];
  $("reset").click();
  render();
}
$("size").onclick = () => {
  if ((phase === "serve" && scores[0] + scores[1] === 0) || training)
    sizeSwitch();
  else pause(true);
};
$("swap").onclick = sizeSwitch;
$("reset").onclick = () => {
  clearReads();
  scores = [0, 0];
  $("a").textContent = $("b").textContent = "0";
  server = 1;
  stop = false;
  say("");
  setup();
  if (training && !servingDrill()) {
    phase = "feed";
    feed = 0;
    wait = 1.32;
    say(blockLab() ? "ブロック練習" : "攻撃練習", 1.15);
  }
  pause(false);
};
$("camera").onclick = () => {
  if (innerWidth / innerHeight <= 1.1) {
    say("横向きで視点切替", 1.1);
    return;
  }
  high = !high;
  resize();
  say(high ? "背後視点　3D" : "横視点　2.5D", 0.8);
};
function pick(e) {
  if (dualMode()) return;
  if (
    focus ||
    paused ||
    duo ||
    owner !== me ||
    queue ||
    !["serve", "hit"].includes(phase)
  )
    return;
  let ray = new T.Raycaster();
  ray.setFromCamera(
    new T.Vector2(
      (e.clientX / innerWidth) * 2 - 1,
      1 - (e.clientY / innerHeight) * 2,
    ),
    cam,
  );
  let v = ray.ray.intersectPlane(new T.Plane(V(0, 1, 0), 0), V());
  if (v && v.z * me < 0 && v.z * me >= -11.4 && Math.abs(v.x) < 6.1) {
    if (phase === "serve" && thumbMode()) {
      courtFinger = e.pointerId;
      resetServeGauge();
    }
    courtAim = true;
    servePick = 0;
    course = 0;
    aimed = { x: cl(v.x, -5.48, 5.48), z: me * cl(v.z * me, -10.8, -0.63) };
  }
}
$("court").onpointerdown = (e) => {
  $("court").setPointerCapture(e.pointerId);
  pick(e);
};
$("court").onpointerup =
  $("court").onpointercancel =
  $("court").onlostpointercapture =
    (e) => {
      if (e.pointerId === courtFinger) courtFinger = null;
    };
$("court").onpointermove = (e) => {
  if ($("court").hasPointerCapture(e.pointerId)) pick(e);
};
let stickId = null,
  padBounds = null;
function resetStick() {
  stickId = null;
  stick = { x: 0, z: 0 };
  padBounds = null;
  const pad = $("stick");
  pad.classList.remove("active");
  pad.style.removeProperty("left");
  pad.style.removeProperty("top");
  pad.style.removeProperty("bottom");
  $("knob").style.transform = "";
}
function steer(e) {
  if (stickId !== e.pointerId) return;
  if (phase === "serve" && !thumbMode()) aimed = null;
  const r = padBounds,
    x = e.clientX - r.x - r.width / 2,
    z = e.clientY - r.y - r.height / 2;
  const v = Math.hypot(x, z),
    dead = thumbMode() ? Math.min(7, r.width * 0.067) : 0,
    limit = thumbMode() ? Math.min(35, r.width * 0.29) : r.width * 0.31;
  const u = cl((v - dead) / (limit - dead), 0, 1);
  const scale = v <= dead ? 0 : (u * (0.74 + 0.26 * u)) / v;
  stick = { x: x * scale, z: z * scale };
  $("knob").style.transform =
    "translate(" + stick.x * 61 + "%," + stick.z * 61 + "%)";
}
for (let el of [$("stick"), $("padZone")]) {
  el.onpointerdown = (e) => {
    if (stickId !== null || paused || inDraft || focus) return;
    e.preventDefault();
    stickId = e.pointerId;
    el.setPointerCapture(stickId);
    let pad = $("stick"),
      r = pad.getBoundingClientRect();
    if (el === $("padZone")) {
      const cx = cl(e.clientX, r.width * 0.54, innerWidth * 0.27),
        cy = cl(e.clientY, innerHeight * 0.58, innerHeight - r.height * 0.55);
      pad.style.left = cx - r.width / 2 + "px";
      pad.style.top = cy - r.height / 2 + "px";
      pad.style.bottom = "auto";
    }
    pad.classList.add("active");
    padBounds = pad.getBoundingClientRect();
    steer(e);
  };
  el.onpointermove = steer;
  el.onlostpointercapture =
    el.onpointerup =
    el.onpointercancel =
      (e) => {
        if (e.pointerId === stickId) resetStick();
      };
}
// A gesture belongs to one flight only. Neither movement nor a held finger may
// choose a course for the next player after an automatic switch.
let inputMode = "dual";
try {
  const stored = localStorage.getItem("court.controls");
  if (stored === "buttons" || stored === "swipe") inputMode = stored;
} catch {}
const dualMode = () => inputMode === "dual" && thumbMode() && !focus;
const gestureMode = () => inputMode !== "buttons" && thumbMode() && !focus;
function selectControls(value, save = true) {
  cancelRight();
  inputMode = value;
  document.body.classList.toggle("dualInput", value === "dual");
  document.body.classList.toggle("swipeInput", value === "swipe");
  swipe = null;
  resetStick();
  for (const b of document.querySelectorAll("[data-control]"))
    b.setAttribute("aria-pressed", String(b.dataset.control === value));
  text(
    "toggleControls",
    value === "dual" ? "操作　左右スティック　→　スワイプに変更" : value === "swipe"
      ? "操作　スワイプ　→　ボタンに変更"
      : "操作　ボタン　→　左右スティックに変更",
  );
  $("defenseHelp").textContent = value === "dual"
    ? "レシーブはタップ、遠い球は深く倒す。ブロックは上でストレート、下でクロス。"
    : "レシーブを先に押して円へ移動。遠い球はダイブ。ブロックの逆側は味方がカバー。";
  $("rightHelp").textContent =
    value === "dual" ? "右半分で狙い、黄色で離す。浅くフェイント、深く強打。トスは上下で選択、横でバック。深く倒すと速攻。" : value === "swipe"
      ? "大ボタンを押して滑らせる。早押しで予約、黄色で再タップ。小ボタンで特殊技。"
      : "コースを選んで大ボタン。早押しで予約、黄色で再タップ。";
  if (save)
    try {
      localStorage.setItem("court.controls", value);
    } catch {}
}
for (const b of document.querySelectorAll("[data-control]"))
  b.onclick = () => selectControls(b.dataset.control);
$("toggleControls").onclick = () =>
  selectControls(inputMode === "dual" ? "swipe" : inputMode === "swipe" ? "buttons" : "dual");

// The right thumb owns one ball. Reuse the existing aim, buffering and packet format.
const zone = $("aimZone"), ring = $("aimStick"), nub = $("aimKnob");
function centerRight() {
  ring.classList.remove("tracking", "light");
  ring.style.removeProperty("left");
  ring.style.removeProperty("top");
  nub.style.transform = "";
}
function moveRight(e, g) {
  const dx = e.clientX - g.x, dy = e.clientY - g.y;
  const distance = Math.hypot(dx, dy), r = g.radius;
  const force = distance / r;
  const gain = Math.min(1, r / Math.max(1, distance));
  nub.style.transform = "translate(" + dx * gain + "px," + dy * gain + "px)";
  // Separate entry and exit thresholds so a rolling thumb cannot flicker.
  if (g.serve || g.win === shotWindow) {
    const across = high ? dx : dy;
    const forward = high ? -dy : dx;
    g.soft = g.serve ? force < (g.soft ? 0.67 : 0.52)
      : distance > (g.soft ? 5 : 9) && force < (g.soft ? 0.65 : 0.51);
    const tip = g.soft && !g.serve;
    const reach = tip ? 0.49 : 1;
    const x = cl(across / (r * reach), -1.15, 1.15) * (tip ? 3.55 : 4.08);
    const z = (tip ? 2.67 : 6.48) +
      cl(forward / (r * reach), -1.15, 1.15) * (tip ? 1.16 : 2.42);
    aimed = { x: distance < 6 ? 0 : x, z: -me * z };
    course = servePick = 0;
  } else {
    g.soft = force > (g.soft ? 0.78 : 0.93);
    if (g.win === setWindow && distance > 7)
      passPick = fourGame() && Math.abs(dx) > Math.abs(dy)*1.25 ? 3 : dy < 0 ? 1 : 2;
    if (g.win === wallWindow && Math.abs(dy) > 7) {
      const lane = dy < 0 ? 1 : 2;
      if (g.lane !== lane) chooseLane(lane, me);
      g.lane = lane;
    }
  }
  ring.classList.toggle("light", g.soft);
}
function releaseRight(g, assisted = false) {
  swipe = null;
  centerRight();
  if (g.serve) {
    // A quick release is a safe serve. Holding and steering never resets the gauge.
    tapAction(g.soft || serveElapsed < 0.28);
  } else if (assisted) {
    pendingTouch = null;
    play(g.soft, me, true);
  } else tapAction(g.soft);
}
function cancelRight() {
  const g = strokeNow();
  if (g?.dual) {
    aimed = g.target;
    passPick = g.pick;
    course = g.course;
    pendingTouch = g.previous;
    if (g.serve) resetServeGauge();
    if (g.originalWall && g.lane) chooseLane(g.originalWall, me);
  }
  if (swipe?.dual) swipe = null;
  centerRight();
}
zone.onpointerdown = e => {
  const win = timingWindow(me), serve = phase === "serve" && owner === me;
  if (!dualMode() || paused || stop || inDraft || swipe || (!serve && !win) ||
      (online && (!game || game.tick < 60 || game.action || !$("curtain").hidden)) ||
      (win && lockedAction(win) && !upgradeable(win))) return;
  e.preventDefault();
  zone.setPointerCapture(e.pointerId);
  const g = swipe = {
    dual: true, name: "stroke", id: e.pointerId, phase, owner, flight, serve, win,
    x: e.clientX, y: e.clientY, radius: cl(innerHeight * 0.112, 37, 51),
    soft: serve, previous: pendingTouch, target: aimed, pick: passPick,
    course, originalWall: wall?.choice,
  };
  pendingTouch = null;
  if (serve) resetServeGauge();
  if (win === setWindow && !passPick) passPick = 1;
  ring.style.left = g.x + "px";
  ring.style.top = g.y + "px";
  ring.classList.add("tracking");
  moveRight(e, g);
};
zone.onpointermove = e => {
  const g = strokeNow();
  if (g?.dual && g.id === e.pointerId) moveRight(e, g);
};
zone.onpointerup = zone.onpointercancel = zone.onlostpointercapture = e => {
  if (!swipe?.dual || e.pointerId !== swipe.id) return;
  const g = strokeNow();
  if (!g || e.type !== "pointerup" || paused || stop || inDraft) return cancelRight();
  moveRight(e, g);
  releaseRight(g);
};
function rightHud(ready, can, bat, blocking) {
  const g = strokeNow();
  if (!g && ring.classList.contains("tracking")) cancelRight();
  const win = timingWindow(me);
  const live = !paused && !stop && !inDraft && (ready || (can && win));
  const locked = win && lockedAction(win) && !upgradeable(win);
  const active = live && !locked;
  ring.classList.toggle("waiting", !active);
  const hot = active && (ready ? serveMeter >= 0.74 && serveMeter <= 0.905 :
    rem <= bounds(win).open && rem >= bounds(win).close);
  ring.classList.toggle("hot", !!hot);
  if (!active) {
    if (locked && live) text("sub", "入力済み");
    return;
  }
  const pending = pendingForBall();
  const soft = g ? g.soft : pending?.soft;
  let label = ready ? (g ? soft ? "安全サーブ" : "強打サーブ" : "右側に触れて狙う")
    : soft ? win.soft : win.normal;
  if (bat && aimed) label += "　" + (Math.abs(aimed.x)<1.1 ? "中央" :
    labels[aimed.x * (flight.to.x || me) > 0 ? 1 : 2]);
  if (blocking && (g?.lane || wall?.choice)) label += "　" + labels[g?.lane || wall.choice];
  if (win === setWindow && passPick) label += "　" + setOptions()[passPick-1];
  if ((ready || bat) && aimed && outMargin(aimed.x,aimed.z)>0) label = "ラインの外";
  const hint = ready ? "浅く安全　深く強打" : bat ? "浅くフェイント　深く強打" :
    blocking ? "↑ ストレート　↓ クロス" :
    win === setWindow ? (fourGame() ? "上下で選択　横でバック" : "上下で打ち手を選択") :
    "タップで拾う　深くダイブ";
  text("title", label);
  text("sub", g ? hot ? "今、離す！" :
    ready && soft ? "離して安全サーブ" : win === setWindow ? "深く倒すと速攻" :
    blocking ? "深く倒すとワイド" : bat ? (high ? "左右で狙い、黄色で離す" : "上下で狙い、黄色で離す") : "黄色で離す" : pending ? "予約済み" : hint);
}

function strokeNow() {
  return swipe?.name === "stroke" &&
    swipe.phase === phase &&
    swipe.owner === owner &&
    swipe.flight === flight
    ? swipe
    : null;
}
function dragCourse(e, g) {
  if (!g || g.done) return;
  const dx = e.clientX - g.x,
    dy = e.clientY - g.y,
    d = Math.hypot(dx, dy);
  if (d < 8 && !g.moved) return;
  g.moved = true;
  if (g.serve || g.win === shotWindow) {
    const soft = g.soft && !g.serve;
    // A fixed radius per viewport, independent of the initial thumb position.
    // Ease out of the tap zone without stepping between two depths.
    const radius = cl(innerHeight * 0.105, 34, 46);
    const lateral = high ? dx : dy,
      along = high ? dy : dx;
    const gain = smooth(7, 18, d);
    const side = cl(lateral / radius, -1.12, 1.12);
    const x = side * (g.serve ? 3.65 : soft ? 3.74 : 4.12);
    const length = cl(
      (Math.hypot(along, lateral * 0.68) - 7) / (radius - 5),
      0,
      1.12,
    );
    const depth = g.serve
      ? 5.55 + 3.12 * length
      : soft
        ? 1.48 + 2.32 * length
        : 5.14 + 3.55 * length;
    const origin = g.base;
    aimed = { x: mix(origin.x, x, gain), z: mix(origin.z, -me * depth, gain) };
    course = servePick = 0;
    if (g.serve) resetServeGauge();
  } else if (g.win === setWindow) {
    if (d > 7)
      passPick =
        fourGame() && Math.abs(dx) > Math.abs(dy) * 1.26 ? 3 : dy < 0 ? 1 : 2;
  } else if (g.win === wallWindow && Math.abs(dy) > 6) {
    const i = dy < 0 ? 1 : 2;
    if (i !== g.lane) {
      chooseLane(i, me);
      g.lane = i;
    }
  }
}
function finishStroke(g) {
  if (!g || g.done) return;
  g.done = true;
  if (g.serve) {
    if (g.moved || (!g.armed && !g.soft)) {
      if (!aimed) aimed = { x: 0, z: -me * 7.13 };
      resetServeGauge();
      return;
    }
    if (!aimed) aimed = { x: 0, z: -me * 7.13 };
    if (!g.soft && g.elapsed < 0.28) return;
    serveMeter = g.meter;
    tapAction(g.soft);
    return;
  }
  if (g.redirect && !g.moved) return;
  if (g.hot) {
    pendingTouch = null;
    play(g.soft, me, false, g.at);
  }
}
for (const id of ["action", "alt"]) {
  const el = $(id),
    soft = id === "alt";
  el.onpointerdown = (e) => {
    e.preventDefault();
    const win = timingWindow(me),
      serve = phase === "serve" && owner === me;
    if (!gestureMode() || win === digWindow) return tapAction(soft);
    if (
      (!serve && !win) ||
      paused ||
      stop ||
      inDraft ||
      swipe ||
      (online && (!$("curtain").hidden || !game || game.action))
    )
      return;
    const redirect =
      win === shotWindow &&
      queue &&
      !queue.reserved &&
      queue.soft === soft &&
      rem > gestureCutoff(win);
    if (win && lockedAction(win) && !upgradeable(win) && !redirect) return;
    const g = (swipe = {
      id: e.pointerId,
      name: "stroke",
      phase,
      owner,
      flight,
      soft,
      serve,
      win,
      x: e.clientX,
      y: e.clientY,
      at: rem,
      hot: !!win && rem <= bounds(win).open,
      armed: !!aimed,
      elapsed: serveElapsed,
      meter: serveMeter,
      previous: pendingTouch,
      target: aimed,
      pick: passPick,
      course,
      redirect,
      originalWall: wall?.choice,
    });
    el.setPointerCapture(e.pointerId);
    g.base = aimed || { x: 0, z: -me * (serve ? 7.13 : soft ? 2.36 : 6.43) };
    if (serve) return;
    if (win === setWindow && !passPick) passPick = 1;
    if (win === shotWindow) {
      const current = queue || pendingForBall();
      if (current && current.soft !== soft && !courtAim) {
        g.base = {
          x: cl(g.base.x, -3.85, 3.85),
          z: -me * (soft ? 2.36 : 6.43),
        };
      }
      aimed = g.base;
      course = 0;
    }
    if (!g.hot) tapAction(soft);
    else {
      pendingTouch = null;
      if (rem <= gestureCutoff(g.win)) finishStroke(g);
    }
  };
  el.onpointermove = (e) => {
    const g = strokeNow();
    if (g && g.id === e.pointerId) dragCourse(e, g);
  };
  el.onpointerup =
    el.onpointercancel =
    el.onlostpointercapture =
      (e) => {
        if (swipe?.name !== "stroke" || e.pointerId !== swipe.id) return;
        const g = strokeNow();
        swipe = null;
        if (!g || g.done) return;
        if (e.type === "pointerup") {
          dragCourse(e, g);
          finishStroke(g);
        } else {
          pendingTouch = g.previous;
          aimed = g.target;
          passPick = g.pick;
          course = g.course;
          if (g.win === wallWindow && g.originalWall)
            chooseLane(g.originalWall, me);
        }
      };
}
let courtAim = false;
function gestureHud(ready, can, bat, blocking) {
  if (dualMode()) {
    $("gestureGuide").hidden = true;
    return rightHud(ready, can, bat, blocking);
  }
  const guide = $("gestureGuide"),
    active =
      gestureMode() &&
      !paused &&
      !inDraft &&
      (ready || (can && phase !== "dig")) &&
      (!queue || queue.reserved || (bat && rem > gestureCutoff(shotWindow))) &&
      (!blocking || !defense);
  if (guide.hidden === active) guide.hidden = !active;
  if (!active) {
    if (bat && gestureMode() && queue && !queue.reserved) {
      const x = queue.aim.x;
      text(
        "sub",
        Math.abs(x) < 1.2
          ? "中央"
          : x * (flight.to.x || me) > 0
            ? labels[1]
            : labels[2],
      );
    }
    return;
  }
  const g = strokeNow();
  let hint = "";
  if (ready) {
    hint =
      aimed && !g?.moved
        ? "黄色でタップ　/　なぞって変更"
        : high
          ? "← 左　右 →"
          : "↑ 奥側　↓ 手前側";
    text("actT", aimed ? "サーブ" : "狙う");
    text(
      "title",
      g?.moved
        ? "指を離すとゲージ開始"
        : !aimed
          ? "大ボタンをなぞって狙う"
          : serveWaiting()
            ? "コース決定"
            : "黄色でサーブ！",
    );
    text("sub", aimed ? "小ボタンで安全サーブ" : "タップなら中央へ");
  } else if (blocking) {
    const choice = g?.lane || wall?.choice;
    hint = "↑ ストレート　↓ クロス";
    if (choice && !defense) text("title", labels[choice] + "を塞ぐ");
  } else if (phase === "set") {
    const n = setOptions();
    hint = "↑ " + n[0] + "　↓ " + n[1] + (fourGame() ? "　↔ バック" : "");
    if (passPick && !queue)
      text(
        "title",
        n[passPick - 1] + "へ" + (pendingForBall() || g ? "　予約中" : ""),
      );
  } else if (bat) {
    // The sign of court X is the same on both clients. The attacking
    // wing changes which thumb direction is down the line.
    const lineFirst = (flight.to.x || me) < 0;
    const first = labels[lineFirst ? 1 : 2],
      last = labels[lineFirst ? 2 : 1];
    hint = (high ? "← " : "↑ ") + first + (high ? "　→ " : "　↓ ") + last;
    const editing = g && !g.done;
    const target = editing ? aimed : queue?.aim || aimed;
    if (target && (editing || pendingForBall() || queue)) {
      const lane =
        Math.abs(target.x) < 1.2 ? "中央" : target.x < 0 ? first : last;
      const outside = outMargin(target.x, target.z) > 0;
      const shot = (editing ? g.soft : (queue || pendingForBall())?.soft)
        ? "フェイント"
        : "スパイク";
      if (outside) text("title", "ラインの外");
      else if (editing) text("title", shot + "　" + lane);
      else if (!queue || queue.reserved) text("title", lane + "　予約中");
      else text("sub", lane + "　/　同じボタンで変更");
    }
  }
  if (guide.textContent !== hint) guide.textContent = hint;
  guide.classList.toggle("tracking", !!g && !g.done);
  if (!ready && !queue && !defense && rem > 0.42)
    text(
      "sub",
      g
        ? "指を離しても予約をキープ"
        : pendingForBall()
          ? "予約済み　/　黄色で再タップ"
          : "右ボタンをなぞって予約",
    );
}

function setOptions() {
  const wings = actor.n === 1 ? [0, 2] : actor.n === 0 ? [1, 2] : [0, 1];
  if (me < 0) wings.reverse();
  const names = wings.map((n) => who(at(me, n)).name.split(" ")[0]);
  if (fourGame()) names.push("バック");
  return names;
}
function thumbChoose(name, i) {
  if (paused || focus || inDraft || !thumbMode() || $(name).hidden) return;
  if (name === "serveLane" && phase === "serve" && owner === me) {
    resetServeGauge();
    servePick = i;
    aimed = { x: (i - 2) * 3.06, z: -7.13 * me };
  } else if (name === "passLane" && phase === "set" && owner === me && !queue) {
    passPick = i;
  } else if (phase === "hit") {
    chooseLane(i, 1);
  }
}
for (const name of ["aimLane", "wallLane", "serveLane", "passLane"]) {
  const group = $(name);
  Array.from(group.children).forEach((btn, i) => {
    btn.dataset.label = btn.textContent;
    btn.onpointerdown = (e) => {
      if (!thumbMode() || paused || inDraft || focus || swipe) return;
      e.preventDefault();
      thumbChoose(name, i + 1);
      swipe = { id: e.pointerId, phase, owner, flight, name, index: i + 1 };
      btn.setPointerCapture(e.pointerId);
    };
    btn.onpointermove = (e) => {
      if (!swipe || swipe.id !== e.pointerId) return;
      if (
        swipe.phase !== phase ||
        swipe.owner !== owner ||
        swipe.flight !== flight ||
        paused ||
        focus ||
        inDraft
      ) {
        swipe = null;
        return;
      }
      const under = document
        .elementFromPoint(e.clientX, e.clientY)
        ?.closest("button");
      if (under && under.parentElement === group) {
        const k = Array.from(group.children).indexOf(under) + 1;
        if (swipe.index !== k) {
          thumbChoose(name, k);
          swipe.index = k;
        }
      }
      if (under === $("action") || under === $("alt")) {
        if (name === "serveLane" && under === $("action")) return;
        swipe = null;
        tapAction(under === $("alt"));
      }
    };
    btn.onpointerup =
      btn.onpointercancel =
      btn.onlostpointercapture =
        (e) => {
          if (swipe?.id === e.pointerId) swipe = null;
        };
    btn.addEventListener(
      "click",
      (e) => {
        if (!thumbMode()) return;
        e.stopImmediatePropagation();
        if (e.detail === 0) thumbChoose(name, i + 1);
      },
      true,
    );
  });
}
let touchLabels = null;
function thumbUI(ready, can, bat, blocking) {
  const touch = thumbMode(),
    live = touch && !focus && !inDraft,
    gest = gestureMode();
  if (touchLabels !== touch) {
    touchLabels = touch;
    for (let id of ["aimLane", "wallLane"])
      for (let b of $(id).children)
        b.textContent = touch
          ? b.dataset.label.replace(/^\d　/, "").replace("を塞ぐ", "")
          : b.dataset.label;
  }
  $("padZone").hidden = !live || !landscape;
  $("serveLane").hidden = gest || !live || !ready;
  $("passLane").hidden = gest || !live || !can || phase !== "set" || !!queue;
  if (!live) return;
  if (ready) {
    pressed("serveLane", servePick - 1);
    const list = high ? ["左", "中央", "右"] : ["奥側", "中央", "手前側"];
    Array.from($("serveLane").children).forEach((b, i) => {
      if (b.textContent !== list[i]) b.textContent = list[i];
    });
    if (!aimed) text("title", "サーブのコースを選ぼう");
    text("actT", aimed ? "サーブ" : "中央で準備");
    text(
      "sub",
      !aimed
        ? "コートをタップしても狙える"
        : holdingCourse()
          ? "指を離すとゲージ開始"
          : "黄色でサーブ！",
    );
    if (holdingCourse()) text("title", "コースを選択中");
  } else if (can && phase === "set" && !queue) {
    const names = setOptions();
    Array.from($("passLane").children).forEach((b, i) => {
      b.hidden = i >= names.length;
      if (!b.hidden && b.textContent !== names[i]) b.textContent = names[i];
    });
    pressed("passLane", passPick - 1);
    if (!passPick) text("title", "トス先を選ぼう");
    if (passPick)
      text(
        "title",
        passPick === 3
          ? who(at(me, 3)).name.split(" ")[0] + "　バックアタック"
          : names[passPick - 1] + "にトス",
      );
    text(
      "sub",
      rem < 0.29
        ? "今だ！　トス"
        : passPick
          ? "小ボタンで速攻"
          : "右手で打ち手を選択",
    );
  } else if (blocking) {
    if (!wall?.choice)
      text("sub", defense ? "正面をブロック" : "右手で塞ぐ側を選択");
    else if (!defense && rem < 0.55) text("sub", "黄色でブロック");
  } else if (bat && !queue) {
    if (!aimed)
      text(
        "sub",
        actor.run?.automatic || !controlled(actor)
          ? "右手でコースを選択"
          : high
            ? "左スティックを上へ"
            : me === 1
              ? "左スティックを右へ"
              : "左スティックを左へ",
      );
  } else if (can && phase === "dig" && !queue) {
    text("sub", rem <= 0.32 ? "今だ！" : "左手で円へ　右手でレシーブ");
  }
  const win = timingWindow(me);
  if (win) timingHud(win);
  else {
    $("action").classList.toggle(
      "now",
      !!ready && serveMeter > 0.79 && serveMeter < 0.9,
    );
    $("action").classList.remove("booked");
    $("alt").classList.remove("booked", "now");
  }
  if (phase === "feed")
    text(
      "sub",
      blockLab() ? "塞ぐ側を選んで黄色で跳ぶ" : "左手で助走　右手でコース選択",
    );
}

onkeydown = (e) => {
  if (inDraft) return;
  if (online && ["KeyC", "Escape"].includes(e.code)) {
    if (e.code === "Escape") $("quit").click();
    return;
  }
  if (
    !focus &&
    !paused &&
    !inDraft &&
    phase === "set" &&
    !e.repeat &&
    !queue &&
    humanSide(owner) &&
    (!online || me === owner)
  ) {
    const i = (
      duo && owner === -1
        ? ["KeyJ", "KeyK", "KeyL"]
        : ["Digit1", "Digit2", "Digit3"]
    ).indexOf(e.code);
    if (i >= 0 && (i < 2 || fourGame())) {
      passPick = i + 1;
      return;
    }
  }
  if (!focus && !paused && phase === "hit" && !e.repeat) {
    const i = ["Digit1", "Digit2", "Digit3"].indexOf(e.code),
      j = Math.max(
        ["Numpad1", "Numpad2", "Numpad3"].indexOf(e.code),
        duo ? ["KeyJ", "KeyK", "KeyL"].indexOf(e.code) : -1,
      );
    if (i >= 0) {
      chooseLane(i + 1, 1);
      return;
    }
    if (j >= 0) {
      chooseLane(j + 1, duo ? -1 : 1);
      return;
    }
    if (e.code === "KeyR") course = 0;
  }
  if (focus) {
    e.preventDefault();
    if (e.code === "Escape") showFilm(false);
    if (e.code === "Space" && !e.repeat) $("run").click();
    if (e.code === "ArrowLeft") nudge(-1);
    if (e.code === "ArrowRight") nudge(1);
    return;
  }
  if (e.repeat) return;
  if (
    e.code === "KeyR" ||
    (phase === "serve" &&
      (["KeyA", "KeyS", "KeyW", "KeyD"].includes(e.code) ||
        e.code.startsWith("Arrow")))
  )
    aimed = null;
  if (e.code === "Enter" && duo && !paused) e.preventDefault();
  key[e.code] = true;
  if (e.code === "Escape" && !stop) pause(!paused);
  if (e.code === "KeyC") $("camera").click();
  if (duo && ["Enter", "NumpadEnter", "Slash", "ShiftRight"].includes(e.code)) {
    e.preventDefault();
    play(!e.code.includes("Enter"), -1);
    return;
  }
  if (e.code === "Space" || e.code.startsWith("Shift")) {
    e.preventDefault();
    play(e.code !== "Space");
  }
};
onkeyup = (e) => (key[e.code] = false);
onblur = () => {
  if (swipe?.dual) cancelRight();
  swipe = null;
  resetStick();
  if (inDraft) return;
  if (focus) {
    filmPause(true);
    return;
  }
  if (phase !== "serve" || owner < 0) pause(true);
  key = {};
  resetStick();
};
oncontextmenu = (e) => e.preventDefault();
let pictureMode = "auto",
  renderScale = 1,
  costTotal = 0,
  sampled = 0,
  lastAdjust = 0,
  fastWindows = 0;
const grades = ["high", "auto", "light"];
try {
  const saved = localStorage.getItem("court.picture");
  if (grades.includes(saved)) pictureMode = saved;
} catch {}
function baseRatio() {
  const max =
    pictureMode === "light" ? 1.1 : pictureMode === "high" ? 2.2 : 1.65;
  const budget =
    pictureMode === "high"
      ? 2150000
      : pictureMode === "light"
        ? 840000
        : 1500000;
  return Math.min(
    max,
    devicePixelRatio,
    Math.sqrt(budget / (innerWidth * innerHeight)),
  );
}
function freshDisplay() {
  costTotal = sampled = fastWindows = 0;
  lastAdjust = performance.now();
  renderScale = 1;
  for (const el of $("picture").querySelectorAll("button"))
    el.setAttribute("aria-pressed", el.dataset.grade === pictureMode);
  resize();
}
for (const el of $("picture").querySelectorAll("button"))
  el.onclick = () => {
    pictureMode = el.dataset.grade;
    try {
      localStorage.setItem("court.picture", pictureMode);
    } catch {}
    freshDisplay();
  };
function performanceControl(ms, now) {
  if (
    !thumbMode() ||
    document.hidden ||
    inDraft ||
    focus ||
    paused ||
    game?.until ||
    ms <= 0 ||
    now - lastAdjust < 1400
  )
    return;
  costTotal += Math.min(100, ms);
  sampled++;
  if (sampled < 22 || costTotal < 1000) return;
  const avg = costTotal / sampled,
    base = baseRatio();
  // Keep the court above the CSS pixel grid on phones. Recover promptly
  // when load subsides, without reallocating buffers every few frames.
  const floor = Math.min(
    1,
    (pictureMode === "light" ? 1 : pictureMode === "high" ? 1.45 : 1.22) / base,
  );
  const old = renderScale;
  fastWindows = avg < 21 ? fastWindows + 1 : 0;
  if (avg > 28) renderScale = Math.max(floor, renderScale - 0.14);
  else if (fastWindows >= 2) {
    renderScale = Math.min(1, renderScale + 0.14);
    fastWindows = 0;
  }
  if (Math.abs(old - renderScale) > 0.0001) {
    gpu.setPixelRatio(base * renderScale);
    lastAdjust = now;
  }
  sampled = costTotal = 0;
}
function resize() {
  document.body.classList.toggle("touchUI", thumbMode());
  let w = innerWidth,
    h = innerHeight,
    ar = w / h;
  gpu.setPixelRatio(baseRatio() * renderScale);
  gpu.setSize(w, h, false);
  const eff = Math.min(
    devicePixelRatio,
    pictureMode === "light" ? 1 : 1.6,
    Math.sqrt(1250000 / (w * h)),
  );
  overlay.width = Math.round(w * eff);
  overlay.height = Math.round(h * eff);
  overlay.style.width = w + "px";
  overlay.style.height = h + "px";
  ctx.setTransform(overlay.width / w, 0, 0, overlay.height / h, 0, 0);
  if (setCourt(ar)) return;
  cam.aspect = ar;
  cam.position.set(0, high ? 13.8 : 8.7, high ? 17.8 : 16.9);
  cam.lookAt(0, 0.8, high ? 2.95 : 3.65);
  cam.fov = Math.max(
    high ? 44 : 46,
    (Math.atan((high ? 0.392 : 0.461) / ar) * 360) / pi,
  );
  cam.updateProjectionMatrix();
  cam.updateMatrixWorld();
}
let landscape = innerWidth / innerHeight > 1.1;
onresize = () => {
  let next = innerWidth / innerHeight > 1.1;
  if (next !== landscape) {
    if (swipe?.dual) cancelRight();
    swipe = null;
    resetStick();
    landscape = next;
    high = focus || online ? false : !next;
    returnCamera = !next;
  }
  resize();
  if (paused) render();
};
freshDisplay();
// The base HUD, timing and touch hints can each refine a label in one frame.
// Commit only the final text to avoid invalidating layout on every overlay.
const hudLabels = ["title", "sub", "actT", "altT"];
const stagedLabels = Object.create(null);
let writingHud = false;
const text = (id, t) => {
  if (writingHud && hudLabels.includes(id)) stagedLabels[id] = t;
  else if ($(id).textContent !== t) $(id).textContent = t;
};
const playerMarker = V();
function render() {
  writingHud = true;
  if (!focus && !online) {
    const label = countNow() + " vs " + countNow();
    text("size", label);
    text(
      "mode",
      servingDrill()
        ? "サーブ練習　/　" + label
        : blockLab()
          ? "ブロック練習　/　" + label
          : training
            ? "攻撃練習　/　" + label
            : (duo ? "1P vs 2P" : "CPU戦") + "　/　5点先取",
    );
  }
  for (let p of people)
    if (p.r.visible) {
      pose(p);
      animateFace(p);
      protectNet(p);
    }
  let b = ball.position;
  shade.position.set(b.x, 0.024, b.z);
  if (!focus && !high && b.y > 3.3) {
    let k = cl((b.y - 3.3) * 0.022, 0, 0.044);
    cam.projectionMatrix.elements[9] = 0.121 + k * 2;
    parquet.offset.y = k;
  } else if (!high) {
    cam.projectionMatrix.elements[9] = 0.121;
    parquet.offset.y = 0;
  }
  if (!high) {
    const m = cam.projectionMatrix.elements,
      D = cam.position.length(),
      ar = innerWidth / innerHeight;
    const follow = smooth(0.54, 1.155, filmTime);
    const view = focus && clip < 4 ? director(ar) : null;
    const J = view
        ? view.zoom
        : focus
          ? ar < 1.1
            ? mix(1.37, 1.54, follow)
            : mix(1.48, 1.82, follow)
          : 1,
      X = view ? view.sx : focus ? J * cl(1.785 / ar, 0.84, 3.78) : 1;
    m[0] = (D / 9.55) * X;
    m[5] = (D / 5.35) * J;
    if (focus) {
      let move = smooth(0.37, 1.22, filmTime);
      let mid = ar > 1.1 ? -0.169 : mix(-0.342, -0.141, move);
      let shift =
        ar > 1.1 ? mix(-0.052, -0.144, follow) : mix(-0.065, -0.111, follow);
      if (view) {
        mid = view.mid;
        shift = view.shift;
      }
      m[8] = X * mid;
      m[9] = J * (0.121 + shift);
      parquet.repeat.set(1 / X, 1 / J);
      parquet.offset.set((1 - 1 / X + mid) / 2, (1 - 1 / J + shift) / 2);
    } else {
      m[8] = 0;
      parquet.repeat.set(1, 1);
      parquet.offset.x = 0;
    }
  }
  if (!high && !focus && thumbMode() && landscape) {
    const m = cam.projectionMatrix.elements,
      scale = cl(0.9 + (innerHeight - 390) * 0.00043, 0.86, 1);
    m[5] *= scale;
    m[9] = (1 + m[9]) * scale - 1;
    parquet.repeat.y = 1 / scale;
    parquet.offset.y = 1 - (1 - parquet.offset.y) / scale;
  }
  if (!high) cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
  if (online) {
    selected = owner === me ? actor : phase === "hit" ? guard : at(me, 1);
    text("mode", me === 1 ? "自分　青凪 / 左" : "自分　暁星 / 右");
  }
  let mark;
  if (
    (phase === "dig" || phase === "set" || phase === "hit") &&
    selected === actor
  ) {
    // Follow the head when the player lunges, instead of the old standing height over the feet.
    mark = playerMarker
      .set(0, 0.738, -0.031)
      .applyQuaternion(selected.body.quaternion)
      .multiply(selected.r.scale)
      .applyQuaternion(selected.r.quaternion)
      .add(selected.r.position);
    mark.y += 0.31;
    mark.project(cam);
    mark.y += 10 / innerHeight;
    if (phase === "hit")
      mark.x -= selected.s * smooth(0.0, 0.42, 0.61 - rem) * 0.039;
  } else
    mark = playerMarker
      .set(
        selected.x,
        2.05 + selected.jump - (phase === "hit" ? 0.35 : 0),
        selected.z + (phase === "hit" ? 0.22 : 0),
      )
      .project(cam);
  if (phase === "hit" && !high && selected !== actor) mark.x -= 0.012;
  mark.x = cl(mark.x, -0.934, 0.94);
  $("marker").style.left = (mark.x + 1) * 50 + "%";
  $("marker").style.top = (1 - mark.y) * 50 + "%";
  select.position.set(selected.x, 0.03, selected.z);
  outer.position.copy(select.position);
  glow.position.copy(select.position);
  glow.position.y = 0.035;
  const covering = phase === "dig" && (flight.kind === "cover" || flight.help);
  let ready = localSide(owner) && phase === "serve",
    can =
      !covering &&
      ((localSide(owner) && ["dig", "set", "hit"].includes(phase)) ||
        phase === "hit"),
    bat = localSide(owner) && phase === "hit",
    blocking = phase === "hit" && owner !== me && !duo;
  let opp = owner < 0 ? actor : phase === "hit" ? guard : at(-1, 1);
  let loc = V(opp.x, 2.16 + opp.jump, opp.z).project(cam);
  $("opp").hidden = !duo;
  $("opp").style.left = (loc.x + 1) * 50 + "%";
  $("opp").style.top = (1 - loc.y) * 50 + "%";
  redring.visible = duo;
  redring.position.set(opp.x, 0.03, opp.z);
  if (duo && phase === "hit")
    text(
      "p2hint",
      owner === 1
        ? "1P 攻撃 1・2・3　/　2P 壁 J・K ＋ Enter"
        : "1P 壁 1・2 ＋ Space　/　2P 攻撃 J・K・L",
    );
  else
    text(
      "p2hint",
      "1P　WASD ＋ Space / 左Shift　　 2P　矢印 ＋ Enter / 右Shift",
    );
  aim.visible = ready || bat;
  const activeStroke = bat && strokeNow();
  const editing =
    activeStroke && !activeStroke.done && activeStroke.win === shotWindow;
  const previewTip =
    bat &&
    (editing ? activeStroke.soft : (queue?.soft ?? pendingForBall()?.soft));
  let a = editing ? aimAt(previewTip) : (queue?.aim ?? aimAt(previewTip));
  aim.position.set(a.x, 0.032, a.z);
  aimCore.visible = aim.visible;
  aimCore.position.copy(aim.position);
  aimCore.scale.setScalar(1 + Math.sin(clock * 8) * 0.22);
  target.visible = timer.visible =
    can && !(bat && actor.run && (actor.run.plant || actor.jump > 0.02));
  if (can) {
    const goal = receiverGoal(blocking ? guard : actor);
    target.position.set(goal.x, 0.032, goal.z);
    timer.position.copy(target.position);
    timer.scale.setScalar(0.75 + rem * 1.53);
  }
  let isTip = bat && queue?.soft;
  tipTarget.visible = tipCenter.visible =
    bat && !gestureMode() && !queue && (!aimed || Math.abs(aimed.z) > 4.55);
  let tipAim = aimAt(true);
  tipTarget.position.set(tipAim.x, 0.052, tipAim.z);
  tipCenter.position.copy(tipTarget.position);
  if (bat && aimed && !queue) {
    aim.material.color.setHex(Math.abs(aimed.z) <= 4.55 ? 0x53fffd : 0xffed5a);
  } else aim.material.color.setHex(0xfffcee);

  let data = ready
    ? [
        "サーブ",
        "安全に",
        aimed ? "狙った場所へサーブ" : "相手コートをタップして狙う",
      ]
    : blocking
      ? ["ブロック", "ワイド", "相手のスパイクを止めよう"]
      : can && phase === "dig"
        ? ["レシーブ", "ダイブ", "落下点でレシーブ"]
        : can && phase === "set"
          ? ["トス", "速攻", high ? "左右で打ち手を選択" : "上下で打ち手を選択"]
          : bat
            ? ["スパイク", "フェイント", "強打かフェイントを選択"]
            : [
                "待機",
                "—",
                phase === "point"
                  ? scores.join("　–　")
                  : phase === "throw"
                    ? "サーブ"
                    : owner < 0
                      ? "相手の攻撃に備えよう"
                      : "ラリー中",
              ];
  aimCore.material.color.setHex(
    bat && ((aimed && Math.abs(aimed.z) <= 4.55) || queue?.soft)
      ? 0x13efff
      : 0xffe334,
  );
  select.material.color.setHex(can && rem <= 0.44 ? 0x6fff85 : 0x00fff2);
  text(
    "title",
    (duo && (ready || can) ? (owner === 1 ? "1P　" : "2P　") : "") +
      (queue || (!duo && defense && blocking)
        ? isTip
          ? "フェイント"
          : queue?.q > 0.84
            ? "ジャスト！"
            : "入力 OK"
        : data[2]),
  );
  if (phase === "feed") text("title", modes[attackMode] + "を試す");
  if (servingDrill() && phase === "point") {
    text("title", aimed ? "同じ照準でもう一球" : "次のサーブ");
    text("sub", "");
  } else if (training && phase === "point") {
    let feedback = $("flash").textContent;
    text(
      "title",
      server === 1
        ? feedback.includes("フェイント")
          ? "次は奥へ強打"
          : "次はネット際を狙おう"
        : feedback.includes("ブロック")
          ? "次はブロックの裏へ落とそう"
          : feedback.includes("攻撃ミス")
            ? "黄色の位置でボタンを押そう"
            : "次は守備の間を狙おう",
    );
  }
  if (training && bat && !queue && !aimed)
    text("title", "コートをタップして打ち分け");
  if (bat && aimed && !queue && Math.abs(aimed.z) <= 4.55)
    text("title", "手前を狙うならフェイント");
  text("actT", data[0]);
  text("altT", data[1]);
  text(
    "sub",
    ready
      ? duo
        ? owner === 1
          ? "緑で SPACE"
          : "緑で ENTER"
        : innerWidth < 900
          ? "緑でタップ"
          : "緑で SPACE　 /　矢印でコース指定"
      : can
        ? queue || (!duo && defense)
          ? ""
          : rem <= 0.44
            ? "今だ！"
            : bat
              ? "黄  強打　 /　水色  フェイント"
              : "緑で押そう"
        : "",
  );
  if (
    !focus &&
    phase === "point" &&
    ["アウト", "　イン　", "ネットイン"].some((v) =>
      $("flash").textContent.includes(v),
    )
  ) {
    aim.visible = true;
    aim.position.set(ball.position.x, 0.032, ball.position.z);
    aim.material.color.setHex(
      $("flash").textContent.includes("アウト") ? 0xff4f4f : 0x4affba,
    );
  }
  if ((ready || bat) && !focus) {
    let d = outMargin(a.x, a.z),
      danger = d > 0.00001,
      low = Math.abs(a.z) < (ready ? 5.38 : 3.59);
    let tint = danger
      ? 0xff3b48
      : low
        ? 0xff982e
        : d > -0.36
          ? 0xffde55
          : 0x80fff6;
    if (bat && gestureMode() && !danger)
      tint = previewTip ? 0x42fff0 : 0xffde46;
    aim.material.color.setHex(tint);
    aimCore.material.color.setHex(tint);
    aim.scale.setScalar(danger ? 1.19 : 1);
    if (!queue) {
      if (danger) text("title", "ラインの外　＋" + Math.round(100 * d) + " cm");
      else if (low)
        text(
          "title",
          ready ? "短すぎるとネットに注意" : "ネット際はフェイント",
        );
      else if (d > -0.36)
        text(
          "title",
          "ラインまで " + Math.max(0, Math.round(-100 * d)) + " cm",
        );
      else if (ready)
        text("title", aimed ? "照準を固定中" : "サーブのコースを狙おう");
      if (ready)
        text(
          "sub",
          duo
            ? owner === 1
              ? "1P　WASD ＋ Space"
              : "2P　矢印 ＋ Enter"
            : innerWidth < 760
              ? "タップで狙う　黄色でサーブ"
              : "相手コートをタップ / 方向キー　黄色で Space",
        );
    }
  }
  if (can && !covering && !focus && control !== 2) {
    const rider = blocking ? guard : actor,
      to = receiverGoal(rider);
    const d = dist(rider, to.x, to.z),
      takeoff = bat && rem <= 0.41;
    if (!queue && !(blocking && defense)) {
      if (takeoff) {
        if (!aimed && outMargin(a.x, a.z) < -0.36 && Math.abs(a.z) > 3.59)
          text("title", "空中でコースを狙う");
        text("sub", rem < 0.24 ? "今だ！" : "方向入力で狙う");
      } else if (d > 0.55) {
        text(
          "title",
          (duo ? (owner === 1 ? "1P　" : "2P　") : "") +
            (bat
              ? "助走"
              : blocking
                ? "ブロック"
                : phase === "set"
                  ? "トス"
                  : "レシーブ") +
            "　円まで " +
            d.toFixed(1) +
            " m",
        );
        text(
          "sub",
          rem < 0.33
            ? "今だ！"
            : innerWidth < 760
              ? "スティックで円へ移動"
              : "WASD / 矢印で円へ移動",
        );
      } else {
        text(
          "title",
          bat
            ? "踏み切り準備"
            : blocking
              ? "ブロック準備"
              : phase === "set"
                ? "トスの方向を選択"
                : "レシーブ準備",
        );
        text(
          "sub",
          rem < 0.33
            ? "今だ！"
            : bat
              ? "ジャンプ後に方向入力"
              : phase === "set"
                ? high
                  ? "左右で打ち手を選ぶ"
                  : "上下で打ち手を選ぶ"
                : "黄色で押そう",
        );
      }
    }
  }
  if (servingDrill() && phase === "serve") {
    text(
      "sub",
      aimed ? "照準固定　/　タップで変更" : "タップで照準固定　/　黄色でサーブ",
    );
  }
  if (phase === "serveTest") text("title", "着地点を確認");
  if (covering) {
    text("title", owner === me ? "味方がカバー中" : "相手がカバー中");
    text("actT", "カバー");
    text("sub", owner === me ? "次はトス" : "守備に備えよう");
    text("altT", "—");
  }
  if (!thumbMode() || focus || inDraft || !timingWindow(me)) {
    $("sweet").style.right = (ready ? 10 : 11.9 / dur) + "%";
    $("sweet").style.width = (ready ? 11 : 8.8 / dur) + "%";
  }
  $("bar").hidden = !(ready || can);
  $("tick").style.left = 100 * (ready ? serveMeter : 1 - rem / dur) + "%";
  $("good").style.width = ready ? "32%" : Math.min(100, 44 / dur) + "%";
  $("action").style.opacity = $("alt").style.opacity =
    ready || can ? "1" : ".45";
  $("action").style.background = can && rem < 0.44 ? "#087c56" : "";
  for (let obj of [select, glow, outer]) obj.visible = !focus;
  if (focus) {
    for (let obj of [aim, aimCore, target, timer, tipTarget, tipCenter])
      obj.visible = false;
  }
  uiActions(ready, bat);
  thumbUI(ready, can, bat, blocking);
  gestureHud(ready, can, bat, blocking);
  const laneWinner = !focus && phase === "point" && burst?.ground && burst.lane;
  $("flash").classList.toggle("finish", !!laneWinner);
  if (laneWinner && !training) text("sub", "ブロックをかわした！");
  writingHud = false;
  for (const id of hudLabels) {
    if (stagedLabels[id] !== undefined) text(id, stagedLabels[id]);
    stagedLabels[id] = undefined;
  }
  gpu.render(scene, cam);
  effects();
}
// The form viewer drives the actual training animation on the rally clock.
let restore;
function holdCourt() {
  const copy = people.map((p) => ({ ...p })),
    pos = ball.position.clone(),
    rotation = ball.rotation.clone();
  const snapshot = {
    serveOrder,
    lastWall,
    wall,
    highlight,
    until,
    course,
    clock,
    training,
    feed,
    assist,
    phase,
    owner,
    selected,
    actor,
    server,
    scores,
    rem,
    dur,
    move,
    flight,
    wait,
    flashTime,
    queue,
    combo,
    blockX,
    stop,
    serveMeter,
    tip,
    impact,
    quality,
    teamHit,
    second,
    aimed,
    cpuSoft,
    reason,
    memory,
    guard,
    defense,
    burst,
    freeze,
  };
  const oldFlash = $("flash").textContent;
  return () => {
    ({
      serveOrder,
      lastWall,
      wall,
      highlight,
      until,
      course,
      clock,
      training,
      feed,
      assist,
      phase,
      owner,
      selected,
      actor,
      server,
      scores,
      rem,
      dur,
      move,
      flight,
      wait,
      flashTime,
      queue,
      combo,
      blockX,
      stop,
      serveMeter,
      tip,
      impact,
      quality,
      teamHit,
      second,
      aimed,
      cpuSoft,
      reason,
      memory,
      guard,
      defense,
      burst,
      freeze,
    } = snapshot);
    people.forEach((p, i) => Object.assign(p, copy[i]));
    ball.position.copy(pos);
    ball.rotation.copy(rotation);
    $("a").textContent = scores[0];
    $("b").textContent = scores[1];
    $("s1").textContent = server === 1 ? "●" : "";
    $("s2").textContent = server === -1 ? "●" : "";
    $("flash").textContent = oldFlash;
    key = {};
    resetStick();
  };
}

let filmTime = 0,
  rate = 0.42,
  playing = true,
  tipClip = false,
  returnCamera = false;
let filmLength = 1.91,
  clip = 0;
const reels = [
  "レシーブ",
  "トス",
  "ブロック",
  "カバー",
  "スパイク",
  "フェイント",
];
const starts = [0.14, 1.59, 2.88, 1.24, 0.3, 0.3],
  lengths = [1.55, 1.39, 1.57, 4.87, 1.91, 1.91];
function resetFilm() {
  clock = 0;
  people.forEach((p, i) => {
    p.step = i * 0.81;
    p.col = undefined;
    p.facing = undefined;
    p.faceAt = undefined;
  });
  clearReads();
  server = owner = 1;
  feed = 0;
  training = clip >= 4;
  stop = paused = false;
  scores = [0, 0];
  key = {};
  resetStick();
  say("");
  tipClip = clip === 5;
  filmTime = -starts[clip];
  filmLength = lengths[clip];
  $("seek").max = Math.round(filmLength * 1000);
  document
    .querySelectorAll("[data-reel]")
    .forEach((el, i) => el.setAttribute("aria-pressed", i === clip));
  if (clip >= 4) {
    feedBall();
    aimed = tipClip ? { x: 1.1, z: -2.27 } : { x: -3.56, z: -7.87 };
  } else {
    setup();
    const old = libero(1);
    old.x = old.tx = old.hx;
    old.z = old.tz = old.hz;
    animate(old, "", 2);
    actor = at(-1, 0);
    ball.position.set(-2.6, 3.08, -1.29);
    incoming(1, 2.0, 5.3, 1.02, 0.71, "spike");
  }
  freeze = 0;
}
function filmStep(to) {
  if (to < filmTime - 0.00001) resetFilm();
  while (filmTime < to - 0.000001) {
    if (!queue && rem < 0.17 && owner === 1) {
      if (phase === "hit" && clip < 4) {
        let x = blockX + ((blockX - flight.to.x) * 6.2) / Math.abs(flight.to.z);
        aimed = { x, z: -6.2 };
      }
      if (["hit", "dig", "set"].includes(phase)) play(tipClip);
    }
    let part = Math.min(0.006, to - filmTime);
    step(part);
    filmTime += part;
  }
  freeze = 0;
  $("seek").value = Math.round(filmTime * 1000);
  let t = clock;
  const action =
    clip === 0
      ? t < 0.64
        ? "落下点へ移動"
        : t < 0.91
          ? "腰を落とす"
          : t < 1.105
            ? "両腕で受ける"
            : t < 1.36
              ? "脚で押し上げる"
              : "カバーへ移動"
      : clip === 1
        ? t < 1.92
          ? "ボールの下へ"
          : t < 2.28
            ? "膝を曲げて待つ"
            : t < 2.49
              ? "指先で送り出す"
              : "打ち手の後ろへ"
        : clip === 2
          ? t < 3.13
            ? "横移動"
            : t < 3.34
              ? "踏み切り"
              : t < 3.59
                ? "両腕を伸ばす"
                : t < 3.89
                  ? "ネットの先へ手を出す"
                  : t < 4.18
                    ? "着地"
                    : "守備へ戻る"
          : clip === 3
            ? t < 2.38
              ? "両サイドが助走の準備"
              : t < 3.6
                ? "打ち手の後ろをカバー"
                : t < 3.74
                  ? "ブロック"
                  : phase === "dig"
                    ? "跳ね返りに反応"
                    : phase === "hit"
                      ? "再び助走へ"
                      : "拾い直して再攻撃へ"
            : filmTime < 0.49
              ? "助走"
              : filmTime < 0.741
                ? "踏み切り"
                : filmTime < 1.064
                  ? "空中姿勢"
                  : filmTime < 1.212
                    ? tipClip
                      ? "フェイント"
                      : "インパクト"
                    : filmTime < 1.53
                      ? "振り抜き"
                      : filmTime < 1.746
                        ? "着地"
                        : "構え直し";
  text("motionName", action);
  text("elapsed", filmTime.toFixed(2) + "s");
}
function chooseClip(i) {
  clip = i;
  resetFilm();
  filmStep(0);
  filmPause(false);
  render();
}
function director(ar) {
  const portrait = ar <= 1.1;
  const zoom = (portrait ? [1.72, 1.6, 1.38, 1.05] : [2.5, 2.08, 1.82, 1.076])[
    clip
  ];
  const sx = zoom * cl(1.785 / ar, clip === 3 ? 0.98 : 0.86, 3.8);
  let mid = [-0.64, -0.174, 0.025, -0.105][clip],
    shift = [-0.143, 0.062, -0.092, -0.036][clip];
  if (clip === 3 && portrait)
    mid = mix(-0.346, -0.223, smooth(1.91, 3.41, clock));
  return { zoom, sx, mid: cl(mid, 1 / sx - 1, 1 - 1 / sx), shift };
}
function tactical(c) {
  const scale = cl(innerWidth / 1070, 0.64, 1.3);
  c.save();
  for (const p of side(1)) {
    let type =
      phase === "set" && p.role === "approach"
        ? "助走準備"
        : phase === "hit" && p.role === "cover" && p.n === 1
          ? "カバー"
          : phase === "hit" && p.role === "short"
            ? "後方カバー"
            : phase === "dig" && p === actor
              ? "カバー"
              : null;
    if (!type) continue;
    let [x, y] = screen(V(p.x, 0.02, p.z));
    if (x < 20 || x > innerWidth - 20 || y > innerHeight * 0.81) continue;
    c.save();
    c.translate(x, y);
    c.scale(scale, scale);
    c.strokeStyle = "#75fff4";
    c.lineWidth = 2;
    c.fillStyle = "#2dffe833";
    c.beginPath();
    c.ellipse(0, 0, 34, 10, 0, 0, Math.PI * 2);
    c.fill();
    c.stroke();
    if (phase === "dig") {
      c.translate(-52, 15);
    }
    c.fillStyle = "#032243ed";
    c.beginPath();
    c.roundRect(-36, 13, 72, 23, 6);
    c.fill();
    c.fillStyle = "#9ffff2";
    c.textAlign = "center";
    c.font = "bold 13px sans-serif";
    c.fillText(type, 0, 29);
    c.restore();
  }
  c.restore();
}
function showFilm(on) {
  if (on === focus) return;
  swipe = null;
  resetStick();
  if (on) {
    restore = holdCourt();
    returnCamera = high;
    high = false;
    assist = true;
    text("closeFilm", training ? "練習へ戻る" : "試合へ戻る");
  } else high = innerWidth / innerHeight <= 1.1 || returnCamera;
  focus = on;
  document.body.classList.toggle("film", focus);
  $("filmBar").hidden = !focus;
  $("filmTop").hidden = !focus;
  if (on) {
    playing = true;
    $("run").textContent = "停止";
    resetFilm();
    filmStep(0);
  } else {
    restore();
    restore = null;
    formation();
  }
  resize();
  render();
}
function filmPause(v) {
  playing = !v;
  $("run").textContent = v ? "再生" : "停止";
}
$("form").onclick = () => showFilm(true);
$("closeFilm").onclick = () => showFilm(false);
$("run").onclick = () => {
  filmPause(playing);
  if (playing && filmTime >= filmLength - 0.0001) filmStep(0);
};
$("seek").oninput = () => {
  filmPause(true);
  filmStep(Number($("seek").value) * 0.001);
  render();
};
$("rate").onclick = () => {
  rate = rate === 0.42 ? 1 : rate === 1 ? 0.2 : 0.42;
  text("rate", rate === 0.42 ? "スロー" : rate === 1 ? "等速" : "低速");
};
function nudge(d) {
  filmPause(true);
  filmStep(cl(filmTime + d / 60, 0, filmLength));
  render();
}
$("backFrame").onclick = () => nudge(-1);
$("nextFrame").onclick = () => nudge(1);
$("shot").onclick = () => chooseClip((clip + 1) % 6);
document
  .querySelectorAll("[data-reel]")
  .forEach((el, i) => (el.onclick = () => chooseClip(i)));
function filmFrame(dt) {
  if (!playing) return;
  let ahead = filmTime + dt * rate;
  if (ahead >= filmLength) {
    filmStep(filmLength);
    filmTime = ahead;
    if (filmTime > filmLength + 0.2) filmStep(0);
  } else filmStep(ahead);
  render();
}

let teamIndex = 0,
  spot = 2,
  star = 0,
  draftBackup = null;
function portrait(i) {
  return (
    '<div class="portraitArt" style="--spot:' +
    (i % 5) * 25 +
    "% " +
    (Math.floor(i / 5) * 100) / 3 +
    '%"></div>'
  );
}
function pressed(id, n) {
  const parent = $(id);
  if (parent.getAttribute("data-option") === String(n)) return;
  parent.setAttribute("data-option", n);
  Array.from(parent.children).forEach((e, i) =>
    e.setAttribute("aria-pressed", i === n),
  );
}
// The draft and the match share the same keyed character art.
// Chin anchors in the 220 px front-view sprites, measured separately for each player.
const chins = [
  [122, 208],
  [120, 206],
  [113, 209],
  [113, 205],
  [110, 203],
  [118, 203],
  [122, 203],
  [112, 201],
  [111, 202],
  [114, 203],
  [121, 198],
  [116, 198],
  [113, 198],
  [110, 198],
  [110, 198],
  [116, 196],
  [120, 196],
  [113, 196],
  [110, 196],
  [112, 196],
];
function paintBust() {
  const canvas = $("bust"),
    c = canvas.getContext("2d"),
    face = heads[star]?.[0].image;
  if (!face) {
    canvas.hidden = true;
    return;
  }
  const red = teamIndex === 1;
  c.clearRect(0, 0, 320, 320);
  const shape = (path, color, stroke) => {
    const line = new Path2D(path);
    c.fillStyle = color;
    c.fill(line);
    if (stroke) {
      c.lineWidth = 2;
      c.strokeStyle = stroke;
      c.stroke(line);
    }
  };
  const skin = "#" + skinTones[star].toString(16);
  const ink = "#10172b",
    dark = red ? "#70142c" : "#0b2768",
    base = red ? "#dd293c" : "#164fb3",
    accent = red ? "#ffab44" : "#66edff";
  // A tapered neck set behind the jaw, with a shadow that follows the chin.
  shape(
    "M123 151H197L198 187Q198 201 218 212L203 230L160 252L117 230L102 212Q122 201 122 187Z",
    skin,
    ink,
  );
  shape("M122 168L198 168L198 190L160 216L130 204L119 197Z", "#66242a77");
  shape("M122 186L145 234L114 215Z", "#81332c50");
  shape("M199 191L176 236L198 214L209 209Z", "#79352c42");
  shape("M143 223L159 227L175 223L161 231Z", "#75362c72");
  shape(
    "M107 199L115 220L160 244L205 220L213 199L232 209L292 233Q305 238 313 276L320 324H0L7 276Q15 238 28 233L88 209Z",
    base,
    ink,
  );
  for (const j of [0, 1]) {
    c.save();
    if (j) {
      c.translate(320, 0);
      c.scale(-1, 1);
    }
    shape("M0 320L9 273L29 241L50 270L74 284L55 273L80 320Z", dark);
    shape("M0 320L11 262L23 250L6 320Z", accent);
    shape("M25 240L94 210L107 220L42 242L57 262Z", "#ffffff");
    shape("M27 248L85 228L34 252Z", accent);
    shape("M94 208L107 199L115 217L160 240V266L105 229Z", ink);
    shape("M95 217L113 233L160 259V265L106 234Z", "#ffffff");
    shape("M78 247L90 282L87 260L128 274Z", "#ffffff20");
    shape("M57 320L71 294L95 320Z", dark);
    c.restore();
  }
  shape("M228 267L248 265L246 288L237 294L226 289Z", "#fff");
  shape("M229 270H245L237 288Z", accent);
  shape("M89 284L103 270L107 273L110 269L119 282L108 276Z", "#fff");
  c.fillStyle = "white";
  c.font = "italic 900 26px Arial";
  c.textAlign = "center";
  c.fillText(red ? "AKATSUKI" : "AONAGI", 160, 309, 135);
  const [cx, cy] = chins[star];
  // Keep hair from the next row out of the neckline.
  const zoom = 191 / cy,
    limit = (cy + 3) / 220;
  c.drawImage(
    face,
    0,
    0,
    face.width,
    face.height * limit,
    160 - cx * zoom,
    5,
    220 * zoom,
    220 * zoom * limit,
  );
  canvas.hidden = false;
}
let rosterKey = "",
  lastStar = -1,
  lastSide = -1,
  lastSpot = -1;
function showDraft() {
  slots[3] = four ? "後衛" : "後左";
  const count = countNow(),
    team = lineups[teamIndex],
    current = cast[star],
    taken = team.indexOf(star);
  pressed("format", trio ? 0 : four ? 1 : 2);
  pressed("myTeam", teamIndex);
  pressed("moveTypes", attackMode);
  if (room) updateRoom();
  else text("explain", modeHint[attackMode]);
  const label = duo ? "暁星　2P" : "暁星　CPU";
  if ($("myTeam").lastElementChild.textContent !== label)
    $("myTeam").lastElementChild.textContent = label;
  const cards = $("cards"),
    positions = $("positions");
  if (!cards.childElementCount) {
    cards.innerHTML = cast
      .map(
        (a, i) =>
          '<button class="card4" data-id="' +
          i +
          '" aria-pressed="false" aria-label="' +
          a.name +
          " " +
          a.role +
          '">' +
          portrait(i) +
          "<i></i><b>" +
          a.name +
          "</b></button>",
      )
      .join("");
    $("meter").innerHTML = abilityNames
      .map((name) => "<span>" + name + "<b></b><i></i></span>")
      .join("");
  }
  const key = team.slice(0, count).join(",");
  if (key !== rosterKey) {
    rosterKey = key;
    for (let i = 0; i < cast.length; i++) {
      const pos = team.indexOf(i),
        locked = pos >= 0 && pos < count,
        tag = cards.children[i].children[1];
      const role = locked ? slots[pos] : cast[i].role;
      if (tag.textContent !== role) tag.textContent = role;
      tag.classList.toggle("pick", locked);
    }
    if (positions.childElementCount !== count) {
      positions.innerHTML = team
        .slice(0, count)
        .map(
          (_, i) =>
            '<button data-slot="' +
            i +
            '" aria-pressed="false">' +
            portrait(0) +
            "<span><small></small><b></b></span></button>",
        )
        .join("");
      lastSpot = -1;
    }
    for (let i = 0; i < count; i++) {
      const b = positions.children[i],
        id = team[i];
      if (b.dataset.player === String(id)) continue;
      b.dataset.player = id;
      b.firstElementChild.style.setProperty(
        "--spot",
        (id % 5) * 25 + "% " + (Math.floor(id / 5) * 100) / 3 + "%",
      );
      b.querySelector("small").textContent =
        fourGame() && i === 2 ? "右翼・初球" : slots[i];
      b.querySelector("b").textContent = cast[id].name.split(" ")[0];
    }
  }
  if (lastSpot !== spot) {
    positions.children[lastSpot]?.setAttribute("aria-pressed", "false");
    positions.children[spot].setAttribute("aria-pressed", "true");
    lastSpot = spot;
  }
  if (lastStar !== star || lastSide !== teamIndex) {
    cards.children[lastStar]?.setAttribute("aria-pressed", "false");
    cards.children[star].setAttribute("aria-pressed", "true");
    lastStar = star;
    lastSide = teamIndex;
    $("hero").firstElementChild.style.setProperty(
      "--spot",
      (star % 5) * 25 + "% " + (Math.floor(star / 5) * 100) / 3 + "%",
    );
    paintBust();
    $("heroInk").firstElementChild.textContent =
      current.role + "　/　" + current.cm + " cm";
    $("heroInk").lastElementChild.textContent = current.name;
    current.v.forEach((v, i) => {
      const e = $("meter").children[i];
      e.style.setProperty("--rank", v + "%");
      e.style.setProperty("--hue", v >= 90 ? "#ffdd67" : "#66e8ff");
      e.firstElementChild.textContent = v;
    });
    $("note").innerHTML = "<b>" + tech[star][0] + "</b>　" + tech[star][1];
  }
  $("sign").disabled = spot === taken;
  text(
    "sign",
    spot === taken
      ? slots[spot] + "で出場中"
      : taken >= 0 && taken < count
        ? slots[taken] + " と " + slots[spot] + " を入れ替え"
        : slots[spot] + "の" + cast[team[spot]].name.split(" ")[0] + "と交代",
  );
}
function openDraft(cancelable) {
  draftBackup = JSON.stringify([lineups, trio, attackMode, four]);
  inDraft = true;
  key = {};
  resetStick();
  teamIndex = room && me === -1 ? 1 : 0;
  spot = 2;
  star = lineups[teamIndex][spot];
  $("draft").hidden = false;
  $("exitDraft").hidden = !cancelable;
  $("home").hidden = cancelable;
  showDraft();
}
$("exitDraft").onclick = () => {
  const [saved, size, mode, wasFour] = JSON.parse(draftBackup);
  lineups[0] = saved[0];
  lineups[1] = saved[1];
  trio = size;
  four = wasFour;
  attackMode = mode;
  inDraft = false;
  $("draft").hidden = true;
  if (!stop) pause(false);
};
$("cards").onclick = (e) => {
  const b = e.target.closest("[data-id]");
  if (!b) return;
  star = Number(b.dataset.id);
  showDraft();
};
$("positions").onclick = (e) => {
  const b = e.target.closest("[data-slot]");
  if (!b) return;
  spot = Number(b.dataset.slot);
  star = lineups[teamIndex][spot];
  showDraft();
};
$("sign").onclick = () => {
  const team = lineups[teamIndex],
    other = team.indexOf(star);
  if (other >= 0) team[other] = team[spot];
  team[spot] = star;
  showDraft();
};
const bindAll = (id, fn) =>
  Array.from($(id).children).forEach((b, i) => (b.onclick = () => fn(i)));
bindAll("format", (i) => {
  trio = i === 0;
  four = i === 1;
  if (spot >= countNow()) {
    spot = 2;
    star = lineups[teamIndex][spot];
  }
  showDraft();
});
bindAll("myTeam", (i) => {
  teamIndex = i;
  star = lineups[i][spot];
  showDraft();
});
bindAll("moveTypes", (i) => {
  attackMode = i;
  showDraft();
});
bindAll("aimLane", (i) => chooseLane(i + 1));
bindAll("variants", (i) => {
  if (i === 3) trainingSide *= -1;
  else if (i === 4) trialQuick = !trialQuick;
  else attackMode = i;
  $("reset").click();
  wait = 0.46;
  say(
    i === 3
      ? "左右交代"
      : i === 4
        ? trialQuick
          ? "速攻トス"
          : "通常トス"
        : modes[i],
    0.55,
  );
});
function draftStart(trial) {
  inDraft = false;
  $("draft").hidden = true;
  training = !!trial;
  blockPractice = trial === "block";
  trialQuick = false;
  serveDrill = false;
  trainingSide = teamIndex === 0 && spot === 0 ? -1 : 1;
  feed = 0;
  if (trial && duo) {
    duo = false;
    document.body.classList.remove("duo");
    $("form").hidden = false;
    $("practice").hidden = false;
    text("duo", "2人対戦");
  }
  $("duo").hidden = training;
  text("practice", training ? "試合に戻る" : "攻撃練習");
  text("approach", "操作　" + modes[attackMode]);
  $("reset").click();
  freshDisplay();
  step(0);
  render();
}
$("editTeam").onclick = () => openDraft(true);
$("approach").onclick = () => {
  attackMode = (attackMode + 1) % 3;
  text("approach", "操作　" + modes[attackMode]);
  if (actor?.run && actor.run.time < -0.42 && humanSide(actor.s))
    actor.run = null;
};
$("kickoff").onclick = () => readyUp();
$("trial").onclick = () => draftStart(true);
$("blockTrial").onclick = () => draftStart("block");
bindAll("lessons", (i) => {
  lesson = i;
  $("reset").click();
  wait = 0.48;
  say(["ストレート", "クロス", "ランダム"][i], 0.45);
});
bindAll("wallLane", (i) => chooseLane(i + 1, 1));
const reasons = {
  timeout: "復帰できる時間を過ぎました。新しいルームで対戦してください。",
  revision: "対戦バージョンが違います。2人ともページを再読み込みしてください。",
  full: "このルームは満員か、対戦中です。",
  missing: "ルームが見つかりません。番号を確認してください。",
  expired: "ルームの有効時間が過ぎました。",
  left: "相手が退出しました。",
  lost: "通信が切れました。ルームを作り直してください。",
  sync: "試合の同期が取れませんでした。再入室してください。",
};
const originalTeams = lineups.map((x) => x.slice());
const send = (x) => {
  if (link?.readyState === 1) link.send(JSON.stringify(x));
};
function message(v, warn = false) {
  text("notice", v);
  $("notice").classList.toggle("warn", warn);
}
function lobby(v = "") {
  high = innerWidth / innerHeight <= 1.1;
  const old = link;
  link = null;
  if (old) {
    if (old.readyState === 1 && game && !game.ended)
      old.send(JSON.stringify({ type: "leave" }));
    old.close(4000, "Leave");
  }
  clearTimeout(retry);
  clearTimeout(deadline);
  seat = "";
  clearTimeout(connectTimer);
  clearInterval(pump);
  game = null;
  online = false;
  room = "";
  me = 1;
  stage = 0;
  locked = false;
  inDraft = true;
  paused = stop = duo = training = serveDrill = blockPractice = focus = false;
  key = {};
  resetStick();
  swipe = null;
  $("gestureGuide").hidden = true;
  $("draft").classList.remove("locked");
  document.body.classList.remove("net", "film", "duo");
  $("modal").hidden =
    $("draft").hidden =
    $("curtain").hidden =
    $("roomNum").hidden =
    $("status").hidden =
    $("quit").hidden =
      true;
  $("lobby").hidden = false;
  $("home").hidden = false;
  for (let id of ["cpuGame", "make", "join", "practice", "form"])
    $(id).disabled = false;
  $("practice").hidden = $("form").hidden = false;
  $("duo").hidden = true;
  resize();
  text("practice", "攻撃練習");
  text("kickoff", "試合開始　▶");
  text("marker", "1P");
  lineups[0] = originalTeams[0].slice();
  lineups[1] = originalTeams[1].slice();
  document
    .querySelectorAll("#score span")
    .forEach((s) => s.classList.remove("mine"));
  message(v || "友だちと遊ぶときは、同じ番号で入室", !!v);
}
let seat = "",
  retry,
  deadline;
function holdGame(ms = 20000, partner = false) {
  const g = game;
  if (!g || g.ended) return;
  const now = Date.now();
  g.until = Math.min(g.until || Infinity, now + ms);
  clearTimeout(deadline);
  deadline = setTimeout(
    () => {
      if (game === g && g.until) lobby(reasons.timeout);
    },
    Math.max(0, g.until - now),
  );
  resetStick();
  key = {};
  swipe = null;
  curtain(
    partner ? "相手の通信を待っています" : "通信が切れました",
    "自動で再接続中…",
  );
}
function redial(conn) {
  if (link !== conn) return;
  if (!seat || !game || game.ended) return lobby(reasons.lost);
  const g = game;
  link = null;
  clearTimeout(connectTimer);
  if (conn && conn.readyState < 2) conn.close(4011, "Retry");
  holdGame();
  clearTimeout(retry);
  retry = setTimeout(
    () => {
      if (game === g && g.until && !link) openRoom(room, true);
    },
    Math.min(2100, 450 * (1 + g.attempts++)),
  );
}
function resumeGame() {
  const g = game;
  if (!g || g.ended) return;
  clearTimeout(deadline);
  clearTimeout(connectTimer);
  clearTimeout(retry);
  g.until = 0;
  g.attempts = 0;
  g.next = g.nextPart = g.last = performance.now();
  // Retain a bounded overlap. The receiver discards processed ticks, and
  // replay never restarts the five substeps of a partially consumed input.
  for (const packet of g.local.values()) send(packet);
  if (g.finished) {
    curtain(
      (scores[0] > scores[1] ? 1 : -1) === me ? "勝利" : "敗北",
      scores.join("　−　"),
    );
    send({ type: "end" });
  } else if (g.tick < 60) {
    curtain("通信が戻りました", String(Math.ceil((60 - g.tick) / 20)), true);
  } else {
    $("curtain").hidden = true;
    say("対戦再開", 0.8);
  }
}
function openRoom(id, resume = false) {
  if (link) return;
  let conn;
  try {
    const address =
      (location.protocol === "https:" ? "wss:" : "ws:") +
      "//" +
      location.host +
      "/live/" +
      id +
      "?v=13";
    conn = resume
      ? new WebSocket(address, ["court-v5", "seat." + seat])
      : new WebSocket(address);
  } catch {
    return resume ? redial(null) : lobby("接続できませんでした。");
  }
  link = conn;
  message("接続中…");
  for (let k of ["cpuGame", "make", "join"]) $(k).disabled = true;
  connectTimer = setTimeout(
    () => {
      if (link === conn) resume ? redial(conn) : lobby(reasons.lost);
    },
    resume ? 3800 : 12000,
  );
  conn.onclose = () => redial(conn);
  conn.onerror = () => {
    if (conn === link) redial(conn);
  };
  conn.onmessage = (e) => {
    if (conn !== link) return;
    const m = JSON.parse(e.data);
    if (Array.isArray(m)) {
      if (!game || game.finished) return;
      const i = m[0];
      if (i < game.tick || i > game.tick + 15) return;
      game.remote.set(i, m);
      game.last = performance.now();
      return;
    }
    if (m.type === "error") return lobby(reasons[m.why] || reasons.lost);
    if (m.type === "hello") {
      clearTimeout(connectTimer);
      me = m.slot ? -1 : 1;
      room = m.num;
      document.body.classList.add("net");
      $("lobby").hidden = true;
      $("roomNum").hidden = $("status").hidden = false;
      text("roomNum", "ROOM　" + room);
      text("home", "退出");
      text("kickoff", "準備完了");
      onlineDraft();
    }
    if (m.type === "lobby") {
      peers = m.ready;
      if (inDraft) updateRoom();
    }
    if (m.type === "start") {
      seat = m.key;
      beginMatch(m.teams);
    }
    if (m.type === "hold") {
      clearTimeout(connectTimer);
      holdGame(m.ms, true);
    }
    if (m.type === "resumed") resumeGame();
    if (m.type === "finished") {
      clearTimeout(deadline);
      seat = "";
      peers = [false, false];
      if (game) {
        game.ended = true;
        $("again").hidden = false;
      }
    }
  };
}
function onlineDraft() {
  online = false;
  game = null;
  stop = paused = false;
  locked = false;
  training = false;
  $("curtain").hidden = $("quit").hidden = true;
  attackMode = 0;
  trio = false;
  four = true;
  openDraft(false);
}
function updateRoom() {
  const slot = me === 1 ? 0 : 1;
  locked = !!peers[slot];
  $("draft").classList.toggle("locked", locked);
  text("kickoff", locked ? "準備を取り消す" : "準備完了　▶");
  text(
    "status",
    peers.length < 2
      ? "相手の入室待ち"
      : peers[1 - slot]
        ? "相手は準備完了"
        : "相手は編成中",
  );
  text("explain", me === 1 ? "青凪　/　左コート　▶" : "◀　暁星　/　右コート");
}
function readyUp() {
  if (!room) return draftStart(false);
  const list = lineups[me === 1 ? 0 : 1].slice(0, 4);
  if (new Set(list).size !== 4) return;
  send({ type: "ready", team: locked ? null : list });
}
function curtain(flag, title, count = false, back = false) {
  $("curtain").hidden = false;
  $("curtain").classList.toggle("count", count);
  text("flag", flag);
  text("countdown", title);
  $("again").hidden = !game?.ended;
  $("cancelQuit").hidden = !back;
}
function beginMatch(teams) {
  inDraft = false;
  online = true;
  locked = false;
  $("draft").hidden = true;
  $("draft").classList.remove("locked");
  $("quit").hidden = false;
  for (let i = 0; i < 2; i++)
    lineups[i] = [
      ...teams[i],
      ...cast.map((a) => a.id).filter((n) => !teams[i].includes(n)),
    ].slice(0, 6);
  document
    .querySelectorAll("#score span")
    .forEach((s, i) => s.classList.toggle("mine", i === (me === 1 ? 0 : 1)));
  text("marker", "自分");
  stage = 0;
  clock = 0;
  level = 1;
  control = 1;
  attackMode = 0;
  assist = false;
  slow = true;
  training = duo = false;
  four = true;
  trio = false;
  high = false;
  game = {
    attempts: 0,
    until: 0,
    remaining: 0,
    nextPart: 0,
    local: new Map(),
    remote: new Map(),
    tick: 0,
    sent: 0,
    last: performance.now(),
    next: performance.now(),
    axes: [
      { x: 0, z: 0 },
      { x: 0, z: 0 },
    ],
    action: null,
    wall: 0,
    finished: false,
  };
  $("reset").click();
  freshDisplay();
  step(0);
  render();
  curtain(me === 1 ? "青凪　/　左コート" : "暁星　/　右コート", "3", true);
  clearInterval(pump);
  pump = setInterval(advance, 10);
  advance();
}
function endMatch() {
  if (!game || game.finished) return;
  game.finished = true;
  paused = stop = true;
  clearInterval(pump);
  resetStick();
  const won = scores[0] > scores[1] ? 1 : -1;
  curtain(won === me ? "勝利" : "敗北", scores.join("　−　"));
  send({ type: "end" });
}
function queueLocal(soft, reserved = false, pressedAt = rem) {
  if (
    !game ||
    game.finished ||
    game.tick < 60 ||
    game.action ||
    !$("curtain").hidden
  )
    return;
  if (
    (owner !== me && phase !== "hit") ||
    !["serve", "hit", "set", "dig"].includes(phase)
  )
    return;
  if (phase !== "serve" && rem > 0.71) {
    say("もう少し待とう", 0.35);
    return;
  }
  const aim = owner === me ? aimAt(phase === "hit" && soft, me) : null;
  game.action = {
    a: soft ? 2 : 1,
    stage,
    reserved,
    meter:
      phase === "serve"
        ? 1 + Math.round(serveMeter * 1000)
        : timingWindow(me)
          ? 1 + Math.round(pressedAt * 1000)
          : 0,
    x: Math.round((aim?.x || 0) * 100),
    z: Math.round((aim?.z || 0) * 100),
    pick: passPick,
  };
}
function frame() {
  commitTouch();
  const a = game.action;
  game.action = null;
  const ax = axes(me);
  const b = game.wall;
  game.wall = 0;
  return [
    game.sent++,
    Math.round(ax.x * 100),
    Math.round(ax.z * 100),
    a?.a || 0,
    b,
    a?.x || 0,
    a?.z || 0,
    a?.pick || 0,
    a?.stage ?? stage,
    a?.reserved ? 1 : 0,
    a?.meter ?? 0,
  ];
}
function runBoth(first, secondPacket) {
  const packets = [first, secondPacket];
  for (let k = 0; k < 2; k++) {
    const a = packets[k],
      s = k ? -1 : 1;
    game.axes[k] = { x: a[1] / 100, z: a[2] / 100 };
    if (a[8] !== stage) continue;
    if (a[4] && phase === "hit" && owner !== s) chooseWall(a[4], s);
    if (a[3]) {
      const old = aimed,
        prior = passPick;
      aimed = a[6] ? { x: a[5] / 100, z: a[6] / 100 } : null;
      passPick = a[7];
      // Use the gauge seen at the moment the server tapped, independent of network delay.
      if (s === owner && phase === "serve" && a[10] >= 1 && a[10] <= 1001)
        serveMeter = (a[10] - 1) / 1000;
      // Both peers use the press time, not the time the packet arrived.
      const win = timingWindow(s);
      const pressed =
        win && a[10] > 0 ? cl((a[10] - 1) / 1000, rem, rem + 0.2) : rem;
      play(a[3] === 2, s, !!win && a[9] === 1, pressed);
      aimed = old;
      passPick = prior;
    }
  }
  game.remaining = 5;
}
function advance() {
  const g = game;
  if (!g || g.finished || g.until) return;
  const now = performance.now();
  if (now - g.last > 5500) return redial(link);
  if (now - g.last > 1900 && g.tick >= 60 && $("curtain").hidden)
    text("flash", "通信待ち…");
  if (now >= g.next && g.sent < g.tick + 4) {
    let f = frame();
    g.local.set(f[0], f);
    send(f);
    g.next = Math.max(now - 40, g.next + 50);
  }

  // The two peers must consume the same ordered inputs and the same number of physics steps.
  // Pace five 10 ms slices between packets; never drop a simulation tick on slow phones.
  if (!g.nextPart) g.nextPart = now;
  stepping = true;
  try {
    for (let n = 0; n < 28 && !g.finished && now >= g.nextPart; n++) {
      if (!g.remaining) {
        if (!g.remote.has(g.tick) || !g.local.has(g.tick)) {
          g.nextPart = Math.max(g.nextPart, now - 16);
          break;
        }
        const j = g.tick++,
          a = g.local.get(j),
          b = g.remote.get(j);
        g.local.delete(j - 12);
        g.remote.delete(j);
        if (g.tick < 60) {
          text("countdown", String(Math.ceil((60 - g.tick) / 20)));
          g.nextPart += 50;
          continue;
        }
        if (g.tick === 60) {
          $("curtain").hidden = true;
          text("flash", "");
        }
        if (me === 1) runBoth(a, b);
        else runBoth(b, a);
      }
      step(0.0076 * rallyRate());
      g.remaining--;
      g.nextPart += 10;
    }
  } finally {
    stepping = false;
  }
}
$("cpuGame").onclick = () => {
  $("lobby").hidden = true;
  trio = false;
  four = true;
  text("home", "‹ タイトル");
  openDraft(false);
};
$("make").onclick = () => openRoom("create");
$("pin").oninput = (e) => {
  e.target.value = e.target.value.replace(/[^0-9]/g, "").slice(0, 6);
};
$("joinForm").onsubmit = (e) => {
  e.preventDefault();
  const val = $("pin").value;
  if (/^[1-9]\d{5}$/.test(val)) openRoom(val);
};
$("home").onclick =
  $("homeCpu").onclick =
  $("leaveNow").onclick =
    () => lobby();
$("quit").onclick = () => {
  if (!game?.finished && !game?.until && game.tick >= 60)
    curtain("試合は進行中です", "退出しますか？", false, true);
};
$("cancelQuit").onclick = () => ($("curtain").hidden = true);
$("again").onclick = () => {
  if (game?.ended) onlineDraft();
};
$("roomNum").onclick = async () => {
  try {
    await navigator.clipboard.writeText(room);
    text("roomNum", "コピー済み");
    setTimeout(() => text("roomNum", "ROOM　" + room), 1050);
  } catch {
    text("roomNum", room);
  }
};

lobby();

selectControls(inputMode, false);
setup();
step(0);
cam.updateMatrixWorld();
let last = performance.now();
function loop(now) {
  performanceControl(now - last, now);
  let dt = Math.max(0, Math.min(0.09, (now - last) * 0.001));
  last = now;
  if (online) {
    if (!game.finished) render();
    requestAnimationFrame(loop);
    return;
  }
  if (inDraft) {
    requestAnimationFrame(loop);
    return;
  }
  if (focus) {
    filmFrame(dt);
    requestAnimationFrame(loop);
    return;
  }
  if (!paused) {
    if (freeze > 0) {
      let t = Math.min(freeze, dt);
      dt -= t;
      freeze -= t;
    }
    dt *= (slow ? 0.76 : 1) * (training ? 0.85 : 1);
    while (dt > 0 && !paused) {
      commitTouch();
      let t = Math.min(0.01, dt);
      step(t * rallyRate());
      dt -= t;
    }
    render();
  }
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
