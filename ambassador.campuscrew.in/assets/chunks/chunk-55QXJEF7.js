var e = null,
  B = null,
  b = () => B ?? e.currentTime,
  w = null,
  T = null,
  G = null,
  k = !0;
try {
  k = localStorage.getItem("crew-certificate-sound") !== "off";
} catch {}
var Q = () => k;
function I(t) {
  k = t;
  try {
    localStorage.setItem("crew-certificate-sound", t ? "on" : "off");
  } catch {}
  w && e && w.gain.setTargetAtTime(t ? 0.85 : 0, e.currentTime, 0.04);
}
function L() {
  if (e) {
    e.state === "suspended" && e.resume().catch(() => {});
    return;
  }
  let t = window.AudioContext || window.webkitAudioContext;
  if (t)
    try {
      (e = new t()), D();
    } catch {
      e = null;
    }
}
var O = new Map();
function z(t) {
  let n = t.sampleRate * 2,
    a = t.createBuffer(1, n, t.sampleRate),
    r = a.getChannelData(0),
    l = 0;
  for (let o = 0; o < n; o++) {
    let f = Math.random() * 2 - 1;
    (l = 0.86 * l + 0.14 * f), (r[o] = f * 0.5 + l * 1.1);
  }
  let m = Math.floor(t.sampleRate * 0.9),
    d = t.createBuffer(2, m, t.sampleRate);
  for (let o = 0; o < 2; o++) {
    let f = d.getChannelData(o),
      u = 0;
    for (let c = 0; c < m; c++) {
      let i = Math.pow(1 - c / m, 3.4);
      (u += (Math.random() * 2 - 1 - u) * (0.55 - (0.42 * c) / m)),
        (f[c] = u * i);
    }
  }
  return { noise: a, ir: d };
}
function D() {
  (w = e.createGain()), (w.gain.value = k ? 0.85 : 0);
  let t = e.createDynamicsCompressor();
  (t.threshold.value = -14),
    (t.ratio.value = 4),
    w.connect(t),
    t.connect(e.destination);
  let n = O.get(e.sampleRate) || O.set(e.sampleRate, z(e)).get(e.sampleRate);
  G = n.noise;
  let { ir: a } = n;
  (T = e.createConvolver()), (T.buffer = a);
  let r = e.createGain();
  (r.gain.value = 0.5), T.connect(r), r.connect(w);
}
var E = {
  rub: 1.1,
  undone: 1.6,
  cover: 2.4,
  paper: 1.3,
  letter: 1.2,
  shine: 2.8,
  pen: (t) => t + 1.1,
  lace: 3.3,
  card: 1.7,
  ribbon: 1.4,
  stamp: 3.3,
  reveal: 5.4,
  tap: 0.9,
  rise: (t) => t + 0.2,
  bed: (t) => t.end,
};
async function J(t, n, a = 44100) {
  let r = window.OfflineAudioContext || window.webkitOfflineAudioContext,
    l = Math.ceil(n * a),
    m = new Map(),
    d = (i, s) => {
      let p = E[i],
        A = [e, w, T, G, k],
        V = (e = new r(
          2,
          Math.ceil(Math.max(0.2, typeof p == "function" ? p(s) : p) * a),
          a
        ));
      (k = !0), (B = 0), (S = -1);
      try {
        D(), F[i](s);
      } finally {
        (B = null), (S = 0), ([e, w, T, G, k] = A);
      }
      return new Promise((v, q) => {
        V.oncomplete = (x) => v(x.renderedBuffer);
        let y = V.startRendering();
        y && y.then && y.then(v, q);
      });
    },
    o = (i, s) =>
      i === "letter"
        ? `letter ${s % 5}`
        : i === "rub"
        ? `rub ${Math.round(Math.min(1, s) * 5)}`
        : `${i} ${JSON.stringify(s)}`;
  for (let [, i, s] of t) m.has(o(i, s)) || m.set(o(i, s), d(i, s));
  let f = new r(2, 1, a).createBuffer(2, l, a),
    u = f.getChannelData(0),
    c = f.getChannelData(1);
  for (let [i, s, p, A] of t) {
    let V = await m.get(o(s, p)),
      v = V.getChannelData(0),
      q = V.getChannelData(1),
      y = A || 1,
      x = Math.round(i * a),
      $ = Math.min(v.length, l - x);
    for (let M = 0; M < $; M++) (u[x + M] += v[M] * y), (c[x + M] += q[M] * y);
  }
  return f;
}
var h = () => e && k && e.state !== "closed";
function g({
  at: t = 0,
  dur: n = 0.2,
  from: a = 2e3,
  to: r = a,
  q: l = 1,
  gain: m = 0.2,
  attack: d = 0.01,
  wet: o = 0.3,
  rate: f = 1,
  type: u = "bandpass",
}) {
  let c = b() + t,
    i = e.createBufferSource();
  (i.buffer = G), (i.playbackRate.value = f);
  let s = e.createBiquadFilter();
  (s.type = u),
    (s.Q.value = l),
    s.frequency.setValueAtTime(a, c),
    s.frequency.exponentialRampToValueAtTime(Math.max(40, r), c + n);
  let p = e.createGain();
  if (
    (p.gain.setValueAtTime(1e-4, c),
    p.gain.linearRampToValueAtTime(m, c + d),
    p.gain.exponentialRampToValueAtTime(1e-4, c + n),
    i.connect(s),
    s.connect(p),
    p.connect(w),
    o && T)
  ) {
    let A = e.createGain();
    (A.gain.value = o), p.connect(A), A.connect(T);
  }
  i.start(c, Math.random()), i.stop(c + n + 0.05);
}
function R({
  at: t = 0,
  from: n = 120,
  to: a = 45,
  dur: r = 0.25,
  gain: l = 0.6,
  wet: m = 0.2,
  type: d = "sine",
}) {
  let o = b() + t,
    f = e.createOscillator();
  (f.type = d),
    f.frequency.setValueAtTime(n, o),
    f.frequency.exponentialRampToValueAtTime(a, o + r * 0.6);
  let u = e.createGain();
  if (
    (u.gain.setValueAtTime(1e-4, o),
    u.gain.linearRampToValueAtTime(l, o + 0.004),
    u.gain.exponentialRampToValueAtTime(1e-4, o + r),
    f.connect(u),
    u.connect(w),
    m && T)
  ) {
    let c = e.createGain();
    (c.gain.value = m), u.connect(c), c.connect(T);
  }
  f.start(o), f.stop(o + r + 0.05);
}
var C = (t, { at: n = 0, dur: a = 1.6, gain: r = 0.05, attack: l = 0.01 }) =>
    t.forEach((m, d) => {
      let o = b() + n + d * 0.012,
        f = e.createOscillator();
      (f.type = "sine"), (f.frequency.value = m);
      let u = e.createGain();
      u.gain.setValueAtTime(1e-4, o),
        u.gain.linearRampToValueAtTime(r / (1 + d * 0.5), o + l),
        u.gain.exponentialRampToValueAtTime(1e-4, o + a * (1 - d * 0.08)),
        f.connect(u),
        u.connect(w);
      let c = e.createGain();
      (c.gain.value = 0.8),
        u.connect(c),
        c.connect(T),
        f.start(o),
        f.stop(o + a + 0.1);
    }),
  S = 0,
  F = {
    rub(t) {
      if (!h() || b() - S < 0.045) return;
      S = b();
      let n = Math.min(1, t);
      n < 0.05 ||
        g({
          dur: 0.11,
          from: 2600 + n * 2600,
          q: 0.8,
          gain: 0.018 + n * 0.05,
          attack: 0.03,
          wet: 0.2,
        });
    },
    undone() {
      h() &&
        (g({
          dur: 0.42,
          from: 1500,
          to: 6200,
          q: 0.7,
          gain: 0.26,
          attack: 0.05,
        }),
        g({
          at: 0.16,
          dur: 0.5,
          from: 5200,
          to: 900,
          q: 0.6,
          gain: 0.15,
          attack: 0.08,
        }),
        R({ from: 420, to: 160, dur: 0.1, gain: 0.16, type: "triangle" }));
    },
    cover() {
      h() &&
        (g({
          dur: 1,
          from: 260,
          to: 900,
          q: 0.8,
          gain: 0.16,
          attack: 0.35,
          type: "lowpass",
        }),
        g({
          at: 0.1,
          dur: 0.7,
          from: 3200,
          to: 1800,
          q: 0.5,
          gain: 0.03,
          attack: 0.3,
        }),
        R({ at: 1.12, from: 95, to: 52, dur: 0.26, gain: 0.42 }),
        R({
          at: 1.12,
          from: 330,
          to: 150,
          dur: 0.09,
          gain: 0.2,
          type: "triangle",
        }),
        g({
          at: 1.12,
          dur: 0.12,
          from: 1400,
          to: 400,
          gain: 0.2,
          type: "lowpass",
        }));
    },
    paper() {
      h() &&
        (g({
          dur: 0.34,
          from: 3800,
          to: 6400,
          q: 0.5,
          gain: 0.17,
          attack: 0.09,
        }),
        g({
          at: 0.08,
          dur: 0.22,
          from: 1700,
          to: 2600,
          q: 0.8,
          gain: 0.13,
          attack: 0.05,
        }));
    },
    letter(t) {
      if (!h()) return;
      let n = 1 + (t % 5) * 0.03;
      R({ from: 185 * n, to: 70, dur: 0.11, gain: 0.44, wet: 0.35 }),
        R({
          from: 560 * n,
          to: 230,
          dur: 0.055,
          gain: 0.24,
          type: "triangle",
          wet: 0.4,
        }),
        g({
          dur: 0.045,
          from: 3600 * n,
          to: 1500,
          q: 1.2,
          gain: 0.26,
          attack: 0.002,
          wet: 0.35,
        }),
        g({
          at: 0.03,
          dur: 0.24,
          from: 6800,
          to: 4200,
          q: 0.8,
          gain: 0.022,
          attack: 0.02,
        });
    },
    shine() {
      h() && C([1318.5, 1975.5, 2637], { dur: 1.7, gain: 0.034, attack: 0.25 });
    },
    pen(t) {
      if (!h()) return;
      let n = Math.round(t / 0.075);
      for (let a = 0; a < n; a++) {
        let r = a * 0.075,
          l = 0.5 + 0.5 * Math.sin(a * 1.7) * Math.cos(a * 0.6);
        a % 9 !== 8 &&
          g({
            at: r,
            dur: 0.085,
            from: 2900 + l * 2300,
            to: 2500 + l * 1600,
            q: 1.6,
            gain: 0.085 + l * 0.13,
            attack: 0.02,
            wet: 0.25,
          });
      }
    },
    lace() {
      h() &&
        C([659.3, 987.8, 1318.5, 1480], { dur: 2.2, gain: 0.024, attack: 0.7 });
    },
    card() {
      h() &&
        (R({ from: 150, to: 62, dur: 0.2, gain: 0.44, wet: 0.3 }),
        R({ from: 480, to: 190, dur: 0.08, gain: 0.26, type: "triangle" }),
        g({ dur: 0.09, from: 2600, to: 800, gain: 0.22, attack: 0.002 }),
        C([2093, 3136], { dur: 0.6, gain: 0.01 }));
    },
    ribbon() {
      h() &&
        g({ dur: 0.4, from: 1800, to: 5200, q: 0.8, gain: 0.23, attack: 0.08 });
    },
    stamp() {
      h() &&
        (R({ from: 130, to: 34, dur: 0.62, gain: 0.72, wet: 0.5 }),
        R({
          from: 440,
          to: 120,
          dur: 0.17,
          gain: 0.55,
          type: "triangle",
          wet: 0.5,
        }),
        g({
          dur: 0.14,
          from: 2400,
          to: 300,
          gain: 0.55,
          attack: 0.002,
          type: "lowpass",
          wet: 0.6,
        }),
        C([1174.7, 1760, 2349.3, 3520], {
          at: 0.03,
          dur: 2.2,
          gain: 0.022,
          attack: 0.01,
        }));
    },
    reveal() {
      h() &&
        ([
          [146.8, 0],
          [220, 0.03],
          [293.7, 0.06],
          [370, 0.09],
          [440, 0.12],
          [587.3, 0.2],
        ].forEach(([t, n], a) => {
          [0, 3].forEach((r) =>
            C([t * Math.pow(2, r / 1200)], {
              at: n,
              dur: 4.2,
              gain: 0.052 / (1 + a * 0.1),
              attack: 0.5,
            })
          );
        }),
        g({ dur: 1.6, from: 500, to: 5200, q: 0.4, gain: 0.03, attack: 0.9 }));
    },
    bed({ stamp: t, end: n }) {
      let a = (r, l, m, d, o, f) => {
        let u = b() + r,
          c = b() + l,
          i = e.createBiquadFilter();
        (i.type = "lowpass"),
          (i.Q.value = 0.5),
          i.frequency.setValueAtTime(d[0], u),
          i.frequency.exponentialRampToValueAtTime(d[1], c);
        let s = e.createGain();
        s.gain.setValueAtTime(1e-4, u),
          s.gain.linearRampToValueAtTime(o[0], u + Math.min(1.4, (l - r) / 3)),
          s.gain.linearRampToValueAtTime(o[1], c - f),
          s.gain.linearRampToValueAtTime(1e-4, c),
          i.connect(s),
          s.connect(w);
        let p = e.createGain();
        (p.gain.value = 0.5), s.connect(p), p.connect(T);
        for (let [A, V] of m)
          for (let v of [-6, 5]) {
            let q = e.createOscillator();
            (q.type = "sawtooth"),
              (q.frequency.value = A * Math.pow(2, v / 1200));
            let y = e.createGain();
            (y.gain.value = V),
              q.connect(y),
              y.connect(i),
              q.start(u),
              q.stop(c + 0.05);
          }
      };
      a(
        0,
        t + 0.02,
        [
          [73.42, 0.1],
          [110, 0.075],
          [146.83, 0.05],
          [220, 0.02],
        ],
        [190, 1250],
        [0.34, 0.8],
        0.05
      ),
        a(
          t + 0.6,
          n,
          [
            [73.42, 0.08],
            [146.83, 0.05],
            [185, 0.035],
            [220, 0.035],
            [293.66, 0.018],
          ],
          [900, 420],
          [0.5, 0.34],
          1.3
        );
    },
    rise(t) {
      let n = b(),
        a = e.createBufferSource();
      (a.buffer = G), (a.loop = !0);
      let r = e.createBiquadFilter();
      (r.type = "bandpass"),
        (r.Q.value = 0.8),
        r.frequency.setValueAtTime(260, n),
        r.frequency.exponentialRampToValueAtTime(4200, n + t);
      let l = e.createGain();
      l.gain.setValueAtTime(1e-4, n),
        l.gain.exponentialRampToValueAtTime(0.11, n + t - 0.03),
        l.gain.linearRampToValueAtTime(1e-4, n + t),
        a.connect(r),
        r.connect(l),
        l.connect(w),
        a.start(n),
        a.stop(n + t + 0.05);
    },
    tap() {
      h() &&
        g({
          dur: 0.03,
          from: 2600,
          to: 1800,
          q: 1.5,
          gain: 0.34,
          attack: 0.002,
        });
    },
  },
  N = (t) => {
    try {
      navigator.vibrate && navigator.vibrate(t);
    } catch {}
  };
export { Q as a, I as b, L as c, J as d, F as e, N as f };
