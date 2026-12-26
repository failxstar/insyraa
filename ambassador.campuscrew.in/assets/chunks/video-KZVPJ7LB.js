import {
  a as z,
  b as H,
  c as L,
  d as B,
  e as D,
  g as N,
  h as V,
} from "./chunk-CF3UMIEP.js";
import { c as W, f as _, g as G, h as U, i as $, j } from "./chunk-M5NOQPD3.js";
import { d as R } from "./chunk-55QXJEF7.js";
import { d as u } from "./chunk-MAHJP3QE.js";
import "./chunk-WO6GVWRT.js";
import "./chunk-B4LCVTQL.js";
var m = 30,
  S = 405,
  F = 720,
  Q = 1080 / S,
  tt = { x: 10, y: 150, w: 385, h: 385 / 1.6 },
  M = 0.8,
  g = 1.75,
  y = 2.08,
  v = 4.25,
  O = 1.18,
  K = 2.9,
  C = (a, e = 0, t = 1) => Math.min(t, Math.max(e, a)),
  w = (a, e, t) => a + (e - a) * t,
  X = (a, e, t) => {
    let s = C((t - a) / (e - a));
    return s * s * (3 - 2 * s);
  },
  et = (a) => (a < 0.5 ? 4 * a * a * a : 1 - Math.pow(-2 * a + 2, 3) / 2),
  b = (a) => 1 - Math.pow(1 - a, 4),
  d = (a, e, t, s = et) => s(C((t - a) / (e - a))),
  E = class {
    constructor({
      art: e,
      wordmark: t,
      data: s,
      site: o,
      width: r = 1080,
      quality: i = 1,
    }) {
      (this.view = u(r, (r * 16) / 9)),
        (this.g = this.view.getContext("2d", { alpha: !1 })),
        (this.gl = u(this.view.width, this.view.height)),
        (this.art = e),
        (this.t = 0),
        (this.n = 0),
        (this.heard = []),
        (this.over = !1),
        (this.dot = { a: 0, x: 0, y: 0, k: 1 });
      let n = (this.renderer = new B({
        canvas: this.gl,
        antialias: !0,
        alpha: !0,
        powerPreference: "high-performance",
      }));
      (n.shadowMap.enabled = !0),
        (n.shadowMap.type = z),
        (n.shadowMap.autoUpdate = !1),
        (n.toneMapping = H),
        n.setClearColor(0, 0),
        n.setPixelRatio(r / S),
        n.setSize(S, F, !1);
      let l = (this.folder = new N({
        renderer: n,
        name: s.name,
        wordmark: t,
        quality: i,
      }));
      (l.slip.visible = !1),
        (l.shown = 1),
        (l.film = { x: 0, y: 0.62, z: 0.97 }),
        l.resize(S, F);
      for (let c = 0; c < 3; c++) l.update(1 / 60), l.render();
      this.o = { data: s, site: o, quality: i };
      let f =
          Math.min(48, Array.from(String(s.name).replace(/\s/g, "")).length) ||
          1,
        h = (c, k) => this.heard.push([this.t, c, k]);
      (this.hear = h),
        (this.length =
          v +
          0.8 +
          0.66 +
          (0.28 +
            f * C(2.3 / f, 0.085, 0.2) +
            0.12 +
            1.35 +
            1.55 +
            2.15 +
            2.75) /
            O +
          0.78 +
          0.85 +
          2.95 +
          K),
        (this.sky = this.backdrop(!1)),
        (this.night = this.backdrop(!0));
    }
    makePress() {
      if (this.press)
        this.press.plate || this.press.prepare(this.o.data, this.o.site);
      else {
        let e = (this.press = new V({
          renderer: this.renderer,
          art: this.art,
          quality: this.o.quality,
        }));
        e.resize(S, F, tt);
        let { hear: t } = this;
        e.on("letter", (s) => t("letter", s))
          .on("name", () => t("shine"))
          .on("sign", (s) => t("pen", s / O))
          .on("lace", () => t("lace"))
          .on("card", () => t("card"))
          .on("ribbon", () => t("ribbon"))
          .on("seal", () => {
            this.sealAt = this.t;
          })
          .on("stamp", () => {
            t("stamp");
          })
          .on("reveal", () => {
            t("reveal"),
              (this.revealAt = this.t),
              (this.endsAt = this.t + 2.95 + K);
          });
      }
    }
    backdrop(e) {
      let t = u(270, 480),
        s = t.getContext("2d"),
        o = (r, i, n, l, f) => {
          let h = s.createRadialGradient(r, i, 0, r, i, n);
          for (let c = 0; c <= 8; c++)
            h.addColorStop(c / 8, `rgba(${l},${f * (1 - c / 8) ** 1.6})`);
          (s.fillStyle = h), s.fillRect(0, 0, 270, 480);
        };
      if (e)
        (s.fillStyle = "#0b0b0d"),
          s.fillRect(0, 0, 270, 480),
          o(262, 150, 230, "168,132,36", 0.30),
          o(10, 20, 180, "240,214,126", 0.14),
          o(250, 470, 200, "212,175,55", 0.24);
      else {
        (s.fillStyle = "#0b0b0d"),
          s.fillRect(0, 0, 270, 480),
          s.save(),
          s.scale(1, 1.35);
        let r = s.createRadialGradient(108, 150, 0, 108, 150, 270);
        r.addColorStop(0, "#1c1c20"),
          r.addColorStop(0.45, "#111114"),
          r.addColorStop(1, "#08080a"),
          (s.fillStyle = r),
          s.fillRect(0, 0, 270, 480),
          s.restore();
      }
      return t;
    }
    step() {
      let e = 1 / m;
      for (let t = 0; t < 2; t++) this.move(e / 2);
      this.paint(), this.n++;
    }
    move(e) {
      this.t += e;
      let t = this.t,
        s = this.folder;
      if (
        (((t > 0.5 && !this.press) || (t > 0.8 && !this.press.plate)) &&
          this.makePress(),
        s)
      ) {
        s.tiltTo.set(0.2 * Math.sin(t * 1.15 - 0.5), 0.13 * Math.cos(t * 0.9)),
          (s.foil.userData.glint.value =
            -0.9 + 2.2 * d(0.12, 1.75, t, (h) => h));
        let i = d(y + 0.12, y + 1.5, t),
          n = d(v, v + 0.72, t);
        if (
          ((s.film.x = w(w(0, -D * 0.97, i), 0.02, n)),
          (s.film.y = w(w(w(0.62, 0.36, d(g, y + 0.5, t)), -0.34, i), 0.05, n)),
          (s.film.z = w(
            w(0.97 - 0.05 * X(0, 2.1, t), 0.8 - 0.02 * X(y + 1.4, v, t), i),
            0.74,
            n
          )),
          t >= M && s.state === "tied")
        ) {
          let h = d(M, g, t, (c) => c * c * (3 - 2 * c));
          s.hold(new L(s.bow.rest.x + 0.12 * h, s.bow.rest.y - 1.18 * h, 0.16)),
            (s.pull = h),
            h - (this.k || 0) > 0.004 &&
              this.hear("rub", (h - (this.k || 0)) * 30),
            (this.k = h),
            h >= 1 &&
              ((s.p = Math.max(s.p, 0.9)), s.release(), this.hear("undone"));
        }
        t >= y &&
          (this.opening || ((this.opening = !0), this.hear("cover")),
          (s.opened = C((t - y) / 1.55))),
          t >= v + 0.06 &&
            (this.diving || ((this.diving = !0), this.hear("paper")),
            (s.dive = C((t - v - 0.06) / 0.86) * 0.97)),
          s.update(e);
        let l = s.bow.tails[1],
          f = s.toScreen(l.c[Math.round(l.n * 0.46)]);
        this.touch(
          f.x,
          f.y,
          d(M - 0.42, M - 0.12, t, b) * (1 - d(g - 0.02, g + 0.2, t, b)),
          1
        ),
          s.dive > 0.9 &&
            (s.dispose(),
            (this.folder = null),
            (this.renderer.shadowMap.enabled = !1),
            this.press.start());
        return;
      }
      let o = this.press,
        r = o.state === "making" || o.state === "seal";
      if ((o.update(e * (r ? (o.t < 1 ? 1.5 : O) : 1)), this.sealAt != null)) {
        let i = t - this.sealAt,
          n = o.sealOnScreen();
        i >= 0.78 && !this.pressed && (this.pressed = o.pressSeal()),
          this.touch(
            n.x,
            n.y + n.r * 0.1,
            d(0.3, 0.6, i, b) * (1 - d(0.98, 1.2, i, b)),
            1 - 0.18 * d(0.62, 0.8, i)
          );
      }
      this.revealAt != null && t > this.endsAt && (this.over = !0);
    }
    touch(e, t, s, o) {
      this.dot = { x: e * Q, y: t * Q, a: s, k: o };
    }
    paint() {
      let { g: e, view: t } = this,
        s = t.width / 1080;
      e.setTransform(1, 0, 0, 1, 0, 0),
        (e.globalAlpha = 1),
        (e.imageSmoothingQuality = "high"),
        e.drawImage(
          this.folder ? this.sky : this.night,
          0,
          0,
          t.width,
          t.height
        ),
        (this.folder || this.press).render(),
        e.drawImage(this.gl, 0, 0),
        e.setTransform(s, 0, 0, s, 0, 0),
        (e.textBaseline = "alphabetic");
      let o = this.t,
        r = 1 - d(g + 0.02, g + 0.4, o, (i) => i);
      if (
        (r > 0 &&
          ((e.globalAlpha = r),
          (e.fillStyle = "#f4f1e8"),
          (e.font = "132px CrewName"),
          e.fillText("Meet INSYRAA.", 70, 372),
          e.fillText("Built for what’s next.", 70, 500),
          (e.globalAlpha = 1)),
        this.dot.a > 0.01)
      ) {
        let { x: i, y: n, a: l, k: f } = this.dot,
          h = 62 * f * (0.7 + 0.3 * l);
        (e.globalAlpha = l),
          (e.fillStyle = "rgba(244,246,247,.26)"),
          e.beginPath(),
          e.arc(i, n, h, 0, Math.PI * 2),
          e.fill(),
          (e.lineWidth = 4),
          (e.strokeStyle = "rgba(244,246,247,.75)"),
          e.stroke(),
          (e.globalAlpha = 1);
      }
      if (this.revealAt != null) {
        let i = o - this.revealAt - 3;
        i > 0 && this.ending(i);
      }
    }
    ending(e) {
      let { g: t, art: s } = this,
        o = (i, n) => {
          let l = d(i, i + 0.55, e, b);
          l <= 0 ||
            (t.save(),
            (t.globalAlpha = l),
            t.translate(0, (1 - l) * 34),
            n(),
            t.restore());
        },
        r = s.ink.width / 1600;
      o(0, () =>
        t.drawImage(s.ink, 92 * r, 72 * r, 192 * r, 42 * r, 66, 262, 302, 66)
      ),
        o(0.08, () => {
          (t.fillStyle = "#f4f1e8"),
            (t.font = "136px CrewName"),
            t.fillText("We build ideas", 66, 1206),
            t.fillText("into real software.", 66, 1336, 948);
        }),
        o(0.2, () => {
          (t.fillStyle = "#c9c2b2"),
            (t.font = "42px Crew600"),
            t.fillText("Software development, product design", 70, 1414),
            t.fillText("and AI automation.", 70, 1470);
        }),
        o(0.32, () => {
          (t.fillStyle = "#d4af37"),
            t.beginPath(),
            t.moveTo(94, 1512),
            t.arcTo(786, 1512, 786, 1616, 28),
            t.arcTo(786, 1616, 66, 1616, 28),
            t.arcTo(66, 1616, 66, 1512, 28),
            t.arcTo(66, 1512, 786, 1512, 28),
            t.closePath(),
            t.fill(),
            (t.fillStyle = "#0b0b0d"),
            (t.font = "44px Crew750");
          let c = "insyraa.com";
          t.fillText(c, 66 + (720 - t.measureText(c).width) / 2, 1579);
        });
    }
    score(e) {
      let t = {
          rub: 2.2,
          undone: 1.3,
          cover: 0.7,
          paper: 1.6,
          letter: 1.7,
          shine: 0.9,
          pen: 2.3,
          lace: 0.75,
          card: 1.2,
          ribbon: 1.8,
          stamp: 1.15,
          reveal: 0.62,
        },
        s = (this.heard.find((o) => o[1] === "stamp") || [e * 0.7])[0];
      return [
        [0, "bed", { stamp: s, end: e }, 0.3],
        [Math.max(0, s - 1.5), "rise", 1.5, 0.7],
        ...this.heard.map((o) => [o[0], o[1], o[2], t[o[1]] || 1]),
        ...this.heard
          .filter((o) => o[1] === "letter")
          .map((o) => [o[0], "tap", 0, 1.3]),
      ];
    }
    dispose() {
      this.folder && this.folder.dispose(),
        this.press && this.press.dispose(),
        this.renderer.dispose(),
        this.renderer.forceContextLoss(),
        (this.gl.width = this.gl.height = 1);
    }
  };
var q = (a) => new Promise((e) => setTimeout(e, a)),
  st = (a) => {
    let e;
    return Promise.race([
      a,
      new Promise((t, s) => {
        e = setTimeout(
          () => s(new Error("the recorder stopped answering")),
          3e4
        );
      }),
    ]).finally(() => clearTimeout(e));
  },
  it = (() => {
    let a = new MessageChannel(),
      e = [];
    return (
      (a.port1.onmessage = () => {
        let t = e.shift();
        t && t();
      }),
      () =>
        new Promise((t) => {
          e.push(t), a.port2.postMessage(0);
        })
    );
  })(),
  Y = 0;
for (let a of ["pointerdown", "touchmove", "scroll", "wheel", "keydown"])
  addEventListener(
    a,
    () => {
      Y = performance.now();
    },
    { passive: !0, capture: !0 }
  );
async function ot() {
  try {
    return (
      (await W("aac", {
        numberOfChannels: 2,
        sampleRate: 48e3,
        bitrate: 128e3,
      })) ||
        (
          await import("./mediabunny-aac-encoder-GJXMIF63.js")
        ).registerAacEncoder(),
      !0
    );
  } catch {
    return !1;
  }
}
function at(a) {
  let e = 0.01,
    t = Array.from({ length: a.numberOfChannels }, (o, r) =>
      a.getChannelData(r)
    );
  for (let o of t)
    for (let r = 0; r < o.length; r++) {
      let i = Math.abs(o[r]);
      i > e && (e = i);
    }
  let s = 2.3 / e;
  for (let o of t)
    for (let r = 0; r < o.length; r++) {
      let i = o[r] * s;
      o[r] = (0.92 * i) / Math.sqrt(Math.sqrt(1 + i * i * i * i));
    }
}
async function rt(a, e) {
  let s = a.numberOfChannels;
  for (let o = 0; o < a.length; o += 1024) {
    let r = new AudioBuffer({
      length: 1024,
      numberOfChannels: s,
      sampleRate: a.sampleRate,
    });
    for (let i = 0; i < s; i++)
      r.copyToChannel(
        a.getChannelData(i).subarray(o, Math.min(a.length, o + 1024)),
        i
      );
    await e.add(r);
  }
}
var J = class {
  constructor({
    art: e,
    wordmark: t,
    data: s,
    site: o,
    can: r,
    name: i,
    quiet: n = !1,
  }) {
    (this.o = { art: e, wordmark: t, data: s, site: o }),
      (this.can = r),
      (this.name = i),
      (this.at = 0),
      (this.held = !1),
      (this.quiet = n),
      (this.stopped = !1),
      (this.view = u(360, 640));
    let l = this.view.getContext("2d", { alpha: !1 });
    (l.fillStyle = "#0b0b0d"),
      l.fillRect(0, 0, 360, 640),
      (this.small = l),
      (this.file = null),
      (this.done = this.work().then((f) => ((this.file = f), f))),
      this.done.catch(() => {});
  }
  hold() {
    this.held = !0;
  }
  go(e = !1) {
    (this.held = !1), (this.quiet = e);
  }
  stop() {
    (this.stopped = !0), (this.held = !1);
  }
  get seconds() {
    return Math.round(this.length || 22);
  }
  async work() {
    try {
      return await this.record(this.can);
    } catch (e) {
      if (this.stopped || e.message !== "slow") throw e;
      return this.record({
        ...this.can,
        w: 720,
        codec: "avc1.42e01f",
        steady: !0,
      });
    }
  }
  async record({ w: e, turned: t, codec: s, steady: o }) {
    let r = ot();
    await q(30);
    let i = new E({ ...this.o, width: e, quality: e > 720 ? 1 : 0.5 });
    this.length = i.length;
    let n = null;
    try {
      let l = i.view.height,
        f = t ? u(l, e) : i.view,
        h = t ? f.getContext("2d", { alpha: !1 }) : null,
        c = new U();
      n = new j({ format: new $({ fastStart: "in-memory" }), target: c });
      let k = new _(f, {
        codec: "avc",
        fullCodecString: s,
        bitrate: e > 720 ? 6e6 : 34e5,
        keyFrameInterval: 1,
      });
      n.addVideoTrack(k, { frameRate: m, rotation: t ? 90 : 0 });
      let x = (await r) ? new G({ codec: "aac", bitrate: 128e3 }) : null;
      x && n.addAudioTrack(x), await n.start();
      let p = 0,
        I = 0,
        T = null,
        Z = () =>
          this.held ||
          document.hidden ||
          (this.quiet && performance.now() - Y < 1400);
      for (; !i.over && p < m * 40; p++) {
        for (; Z() && !this.stopped; ) await q(120);
        if (this.stopped) throw new Error("stopped");
        let A = performance.now();
        i.step(),
          h && (h.setTransform(0, -1, 1, 0, 0, e), h.drawImage(i.view, 0, 0)),
          await st(k.add(p / m, 1 / m)),
          p % 2 === 0 && this.small.drawImage(i.view, 0, 0, 360, 640),
          (this.at = Math.min(0.97, (i.t / i.length) * 0.97)),
          x &&
            !T &&
            i.endsAt &&
            ((T = R(i.score(i.endsAt), i.endsAt, 48e3)), T.catch(() => {})),
          await it(),
          p >= 4 && (I += performance.now() - A);
        let P = I / Math.max(1, p - 3);
        if (!o && e > 720 && ((p === 9 && P > 150) || (p === 32 && P > 48)))
          throw new Error("slow");
        if (p === 20 && P > 130 && !window.__patient)
          throw Object.assign(
            new Error("this device is too slow for a video"),
            { hopeless: !0 }
          );
        this.quiet && (await q(18));
      }
      if (x) {
        let A = await (T || R(i.score(p / m), p / m, 48e3));
        at(A), await rt(A, x);
      }
      return (
        await n.finalize(),
        (this.at = 1),
        new File([c.buffer], `${this.name} - INSYRAA Studio Intro.mp4`, {
          type: "video/mp4",
        })
      );
    } catch (l) {
      throw (n && (await n.cancel().catch(() => {})), l);
    } finally {
      i.dispose();
    }
  }
};
export { J as Maker, at as loud };
