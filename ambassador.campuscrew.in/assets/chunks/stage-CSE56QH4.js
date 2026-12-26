import {
  a as d,
  b as c,
  c as l,
  d as u,
  e as m,
  f as w,
  g as v,
  h as y,
} from "./chunk-CF3UMIEP.js";
import { d as x } from "./chunk-MAHJP3QE.js";
import "./chunk-WO6GVWRT.js";
import "./chunk-B4LCVTQL.js";
var a = (p, t = 0, e = 1) => Math.min(e, Math.max(t, p));
function H() {
  try {
    let t = document
      .createElement("canvas")
      .getContext("webgl2", { failIfMajorPerformanceCaveat: !1 });
    if (!t) return !1;
    let e = t.getExtension("WEBGL_lose_context");
    return e && e.loseContext(), !0;
  } catch {
    return !1;
  }
}
var g = class {
  constructor({
    canvas: t,
    name: e,
    wordmark: s,
    straight: i = !1,
    on: r = {},
  }) {
    (this.canvas = t), (this.on = r), (this.moves = []), (this.age = 0);
    let o = navigator.deviceMemory || 4;
    this.quality = o <= 2 ? 0.5 : 1;
    let h = (this.renderer = new u({
      canvas: t,
      antialias: !0,
      alpha: !0,
      powerPreference: "high-performance",
      preserveDrawingBuffer: !!window.__steps,
    }));
    (h.shadowMap.enabled = !0),
      (h.shadowMap.type = d),
      (h.shadowMap.autoUpdate = !1),
      (h.toneMapping = c),
      h.setClearColor(0, 0);
    let n = matchMedia("(pointer: coarse)").matches;
    (this.dpr = Math.min(devicePixelRatio || 1, this.quality < 1 ? 1.5 : 2)),
      (this.top = this.dpr),
      (this.low = Math.min(this.dpr, n ? (this.quality < 1 ? 1 : 1.25) : 1)),
      (this.folder = i
        ? null
        : new v({ renderer: h, name: e, wordmark: s, quality: this.quality })),
      (this.scene = this.folder),
      (this.mode = i ? "press" : "folder"),
      (this.slow = 0),
      (this.count = 0),
      this.size(),
      (this.run = this.run.bind(this)),
      (this.last = 0),
      (this.lost = !1),
      t.addEventListener("webglcontextlost", (f) => {
        f.preventDefault(), (this.lost = !0), r.lost && r.lost();
      }),
      this.pointer(),
      window.__steps || (this.raf = requestAnimationFrame(this.run));
  }
  size() {
    let t = this.canvas.clientWidth || innerWidth,
      e = this.canvas.clientHeight || innerHeight;
    (this.vw = t),
      (this.vh = e),
      this.renderer.setPixelRatio(this.dpr),
      this.renderer.setSize(t, e, !1),
      this.folder && this.folder.resize(t, e),
      this.press && this.press.resize(t, e, this.frame),
      (this.dirty = !0);
  }
  setFrame(t) {
    (this.frame = t),
      this.press &&
        ((this.press.frame = t),
        this.press.state === "done" && this.press.live && !this.press.big
          ? (this.press.cam.jump(this.press.finalShot()), (this.dirty = !0))
          : this.press.state === "done" &&
            this.press.shot(this.press.finalShot()));
  }
  run(t) {
    if (
      ((this.raf = requestAnimationFrame(this.run)),
      this.lost || document.hidden)
    ) {
      this.last = t;
      return;
    }
    let e = (t - (this.last || t)) / 1e3;
    this.last = t;
    let s = Math.min(0.05, e);
    if (
      (this.step(s),
      this.scene !== this.watched &&
        ((this.watched = this.scene),
        (this.from = t + 2200),
        (this.count = this.slow = this.sum = 0)),
      t > this.from &&
        e < 0.25 &&
        !this.resting &&
        !this.settled &&
        !(this.press && this.press.state === "done"))
    ) {
      this.count++, (this.sum += e), e > 0.0245 && this.slow++;
      let i = (r) => {
        (this.dpr = r), this.size(), (this.from = t + 400);
      };
      if (this.count >= 45) {
        let r = this.sum / this.count;
        this.before && r > this.before.avg * 0.86
          ? (i(this.before.dpr),
            (this.before = null),
            (this.settled = !0),
            (this.light = !1))
          : this.slow >= 30 && this.dpr > this.low
          ? ((this.before = { avg: r, dpr: this.dpr }),
            (this.light = !0),
            i(Math.max(this.low, this.dpr * 0.78)))
          : (this.before = null),
          (this.count = this.slow = this.sum = 0);
      }
    }
  }
  sharp() {
    this.dpr < this.top && ((this.dpr = this.top), this.size()),
      (this.dirty = !0);
  }
  step(t) {
    if ((this.pull && this.stepPull(t), this.moves.length)) {
      let i = this.moves,
        r = this.age;
      this.moves = [];
      let o = i.filter((h) => {
        if (r !== this.age) return !1;
        h.t += t;
        let n = a((h.t - h.delay) / h.dur);
        return h.t >= h.delay && h.fn(n), n >= 1 && h.done && h.done(), n < 1;
      });
      r === this.age && (this.moves = [...o, ...this.moves]);
    }
    let e = this.scene;
    if (!e || (this.mode === "press" && !e.plate)) return;
    if (
      (e.tiltTo.set(this.tx || 0, this.ty || 0),
      e.update(t),
      this.mode === "press" &&
        e.state === "done" &&
        !e.tweens.length &&
        !e.moving() &&
        Math.abs(e.tilt.x - e.tiltTo.x) + Math.abs(e.tilt.y - e.tiltTo.y) <
          8e-4 &&
        Math.abs(e.kick) < 0.001 &&
        !this.dirty)
    ) {
      this.resting = !0;
      return;
    }
    (this.resting = !1), (this.dirty = !1), e.render();
  }
  move(t, e, s, i) {
    this.moves.push({ t: 0, delay: t, dur: e, fn: s, done: i });
  }
  pointer() {
    let t = this.canvas,
      e = matchMedia("(pointer: coarse)").matches;
    e ||
      addEventListener(
        "pointermove",
        (o) => {
          (this.tx = (o.clientX / innerWidth - 0.5) * 0.5),
            (this.ty = -(o.clientY / innerHeight - 0.5) * 0.4);
        },
        { passive: !0 }
      );
    let s = null,
      i = null,
      r =
        typeof DeviceOrientationEvent < "u" &&
        typeof DeviceOrientationEvent.requestPermission == "function";
    e &&
      !r &&
      addEventListener(
        "deviceorientation",
        (o) => {
          o.beta == null ||
            this.finger ||
            (s == null && ((s = o.beta), (i = o.gamma)),
            (s += (o.beta - s) * 0.006),
            (i += (o.gamma - i) * 0.006),
            (this.tx = a((o.gamma - i) / 60, -0.34, 0.34)),
            (this.ty = a((o.beta - s) / 70, -0.28, 0.28)));
        },
        { passive: !0 }
      ),
      (this.el = t);
  }
  finger_(t, e, s, i) {
    (this.finger = !0),
      (this.tx = a((t / s - 0.5) * 0.8, -0.4, 0.4)),
      (this.ty = a(-(e / i - 0.5) * 0.7, -0.35, 0.35));
  }
  letGo() {
    (this.finger = !1), (this.tx = 0), (this.ty = 0);
  }
  enter(t) {
    this.move(
      0.05,
      1.5,
      (e) => {
        this.folder.shown = e;
      },
      t
    ),
      this.move(0.7, 1.9, (e) => {
        this.folder.foil.userData.glint.value = -0.9 + e * 2.2;
      }),
      (this.folder.nudge = !0);
  }
  glint() {
    this.move(0, 1.7, (t) => {
      this.folder.foil.userData.glint.value = -0.9 + t * 2.2;
    });
  }
  grab(t, e) {
    let s = this.folder;
    if (s.state !== "tied" || this.pull) return !1;
    let i = s.toScreen(new l(0.75, -0.68, 0.1)),
      r = s.toScreen(new l(-0.75, -0.68, 0.1)),
      o = (i.x - r.x) ** 2 + (i.y - r.y) ** 2,
      h = a(((t - r.x) * (i.x - r.x) + (e - r.y) * (i.y - r.y)) / o, 0, 1.25);
    if (
      Math.hypot(t - r.x - h * (i.x - r.x), e - r.y - h * (i.y - r.y)) >
      Math.max(76, this.vw * 0.2)
    )
      return !1;
    let f = s.toScreen(new l(1, -1, 0.1)).x - s.toScreen(new l(0, -1, 0.1)).x;
    return (
      (this.g = {
        x: t,
        y: e,
        tip: s.tip.clone(),
        need: a((this.vh - 26 - e) * 0.82, 70, f * 1.15),
        unit: f,
      }),
      (s.nudge = !1),
      !0
    );
  }
  drag(t, e) {
    let { g: s, folder: i } = this;
    if (!s || i.state !== "tied") return 0;
    let r = t - s.x,
      o = e - s.y,
      h = a((r * 1.15 + Math.abs(o) * 0.35) / Math.max(80, s.unit * 0.92)),
      n = 1.18 * h;
    return (
      i.hold(new l(s.tip.x + (r / s.unit) * 0.9, i.bow.rest.y - n, 0.16)),
      (i.pull = h),
      h >= 1 ? (this.untie(), 1) : h
    );
  }
  drop() {
    let t = this.folder,
      e = t.pull;
    (this.g = null),
      t.state === "tied" &&
        (e > 0.55 ? this.pullNow(e) : (t.letGo(), (t.nudge = !0)));
  }
  pullNow(t = 0) {
    this.folder.state !== "tied" ||
      this.pull ||
      ((this.folder.nudge = !1), (this.pull = { t: 0, from: t }));
  }
  stepPull(t) {
    let e = this.pull,
      s = this.folder;
    e.t += t;
    let i = a(e.t / (0.85 * (1 - e.from) + 0.12)),
      r = e.from + (1 - e.from) * (i * i * (3 - 2 * i));
    s.hold(new l(s.bow.rest.x + 0.12 * r, s.bow.rest.y - 1.18 * r, 0.16)),
      (s.pull = r),
      this.on.pull && this.on.pull(r),
      i >= 1 && ((this.pull = null), this.untie());
  }
  untie() {
    let t = this.folder;
    t.state === "tied" &&
      ((this.g = null),
      (t.p = Math.max(t.p, 0.9)),
      t.release(),
      this.on.untied && this.on.untied(),
      this.openCover());
  }
  openCover() {
    let t = this.folder,
      e = this.vw / this.vh > 0.95 ? 0.42 : 0.38;
    this.move(e, 1.55, (s) => {
      t.opened = s;
    }),
      this.move(
        e + 0.02,
        0.01,
        () => {},
        () => this.on.cover && this.on.cover()
      ),
      this.move(
        e + 1.48,
        0.01,
        () => {},
        () => this.on.slip && this.on.slip()
      );
  }
  screenRect() {
    let t = this.folder,
      e = t && t.screenMesh;
    if (!e) return null;
    e.updateWorldMatrix(!0, !1);
    t.camera.updateMatrixWorld();
    let hw = (3.16 / 2) * 0.90,
      hhTop = (2.08 / 2) * 0.87,
      hhBot = (2.08 / 2) * 0.82;
    let pts = [
      t.toScreen(new l(-hw, hhTop, 0.01).applyMatrix4(e.matrixWorld)),
      t.toScreen(new l(hw, hhTop, 0.01).applyMatrix4(e.matrixWorld)),
      t.toScreen(new l(-hw, -hhBot, 0.01).applyMatrix4(e.matrixWorld)),
      t.toScreen(new l(hw, -hhBot, 0.01).applyMatrix4(e.matrixWorld)),
    ];
    let left = Math.max(pts[0].x, pts[2].x),
      right = Math.min(pts[1].x, pts[3].x),
      top = Math.min(pts[0].y, pts[1].y),
      bottom = Math.max(pts[2].y, pts[3].y);
    return {
      left,
      top,
      width: Math.max(0, right - left),
      height: Math.max(0, bottom - top),
    };
  }
  slipRect() {
    let t = this.folder,
      e = t.slip;
    e.updateWorldMatrix(!0, !1);
    let s = (n, f) => t.toScreen(new l(n, f, 0).applyMatrix4(e.matrixWorld)),
      i = s(-0.5, 0.5),
      r = s(0.5, 0.5),
      o = s(-0.5, -0.5),
      h = s(0.5, -0.5);
    return {
      x: (i.x + r.x + o.x + h.x) / 4,
      y: (i.y + r.y + o.y + h.y) / 4,
      w: Math.hypot(r.x - i.x, r.y - i.y),
      h: Math.hypot(o.x - i.x, o.y - i.y),
      turn: Math.atan2(r.y - i.y, r.x - i.x),
    };
  }
  pageCentre() {
    let t = this.folder,
      e = t.opened,
      s = t.tilt.clone();
    (t.opened = 1), t.tilt.set(0, 0), t.place(), t.camera.updateMatrixWorld();
    let i = t.toScreen(new l(0.03, 0, -0.03)).x,
      r = t.toScreen(new l(-m / 2, 0, -0.03)).x;
    return (
      (t.opened = e),
      t.tilt.copy(s),
      t.place(),
      t.camera.updateMatrixWorld(),
      { x: i, fold: r }
    );
  }
  hideSlip() {
    this.folder.slip.visible = !1;
  }
  makePress(t) {
    if (!this.press) {
      (this.press = new y({
        renderer: this.renderer,
        art: t,
        quality: this.quality,
      })),
        this.press.resize(this.vw, this.vh, this.frame);
      for (let [e, s] of Object.entries(this.on.press || {}))
        this.press.on(e, s);
    }
    return this.press;
  }
  warm(t, e, s) {
    this.makePress(t).prepare(e, s);
  }
  async early(t, e, s) {
    let i = (r) => new Promise((o) => setTimeout(o, r));
    this.makePress(t).prepare(e, s), await i(40), await this.press.warm(i);
  }
  toPress() {
    let t = this.folder;
    (t.nudge = !1),
      this.move(0.12, 0.86, (e) => {
        (t.dive = e * 0.97),
          e > 0.9 && this.folder && (this.leaveFolder(), this.press.start());
      });
  }
  leaveFolder() {
    (this.mode = "press"),
      (this.scene = this.press),
      (this.pull = null),
      (this.moves = []),
      this.age++,
      (this.renderer.shadowMap.enabled = !1),
      this.folder && (this.folder.dispose(), (this.folder = null));
  }
  showFinished() {
    this.folder && this.leaveFolder(),
      (this.scene = this.press),
      this.press.finish(),
      (this.dirty = !0);
  }
  zoom(t) {
    this.press.zoom(t), (this.dirty = !0);
  }
  again(t, e) {
    this.press.prepare(t, e);
  }
};
export { w as H, g as Stage, m as W, x as mk, H as webglWorks };
