import { a as L } from "./chunk-WO6GVWRT.js";
import { c as B } from "./chunk-B4LCVTQL.js";
var R = B(L()),
  u = 1600,
  w = 1e3,
  W = [
    [262, 12, 40],
    [226, 11, 34],
    [190, 10, 28],
    [154, 9, 22],
  ],
  G = [
    [0, "#fffbf0"],
    [0.45, "#f4e8be"],
    [1, "#d4af37"],
  ],
  Z = "#0b0b0d",
  j = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ],
  q = (t) =>
    new Promise((n, e) => {
      let i = new Image();
      (i.decoding = "async"),
        (i.onload = () => n(i)),
        (i.onerror = () => e(new Error(`picture ${t}`))),
        (i.src = t);
    }),
  P = (t, n) => {
    let e = document.createElement("canvas");
    return (e.width = Math.round(t)), (e.height = Math.round(n)), e;
  },
  J = {
    CrewName: "n860",
    CrewDate: "n800",
    Crew750: "b750",
    Crew700: "b700",
    Crew600: "b600",
    Crew520: "b520",
  };
async function dt(t, n) {
  await Promise.all(
    Object.entries(J)
      .filter(([e]) => !n || n === e)
      .map(async ([e, i]) => {
        let a = new FontFace(e, `url(${t(`${i}.woff2`)})`);
        await a.load(), document.fonts.add(a);
      })
  );
}
var H = new Set([
  "of",
  "and",
  "the",
  "for",
  "in",
  "at",
  "on",
  "de",
  "da",
  "di",
  "bin",
  "binti",
  "al",
]);
function mt(t, { college: n = !1 } = {}) {
  let e = String(t || "")
    .normalize("NFC")
    .replace(/[\u200b-\u200f\u2028-\u202e\ufeff]/g, "")
    .replace(/\s+/g, " ")
    .trim();
  if (!e) return "";
  let i = e === e.toUpperCase(),
    a = e === e.toLowerCase();
  return !i && !a
    ? e
    : e
        .split(" ")
        .map((r, o) => {
          let s = r.replace(/[^A-Za-z]/g, "");
          return !s ||
            (n &&
              i &&
              s.length <= 4 &&
              !/^(OF|AND|THE|FOR|IN|AT|ON)$/.test(s) &&
              (!/[AEIOU]/.test(s) ||
                /^(IIT|IIM|IIIT|NIT|BIT|VIT|MIT|KIIT|AIIMS|IGNOU|AKTU|IISC|IISER)$/.test(
                  s
                )))
            ? r
            : n &&
              a &&
              /^(iit|iim|iiit|nit|bit|vit|mit|kiit|srm|lpu|dtu|ignou|aktu|bits|nmims)$/.test(
                s
              )
            ? r.toUpperCase()
            : o && n && H.has(s.toLowerCase())
            ? r.toLowerCase()
            : r
                .toLowerCase()
                .replace(
                  new RegExp("(^|[^\\p{L}\\p{M}'’])(\\p{L})", "gu"),
                  (l, c, h) => c + h.toUpperCase()
                )
                .replace(
                  new RegExp("^(O|D)(['’])(\\p{L})", "u"),
                  (l, c, h, d) => c + h + d.toUpperCase()
                );
        })
        .join(" ");
}
function K(t) {
  let n = String(t || "")
    .trim()
    .split(/\s+/);
  return (
    (n[1] &&
    /^(.|.\.|md\.?|mohd\.?|sk\.?|dr\.?|mr\.?|ms\.?|mrs\.?|smt\.?|km\.?)$/i.test(
      n[0]
    )
      ? n[1]
      : n[0]) || ""
  );
}
var Y = (t) => {
    let n = new Date(t || "2026-12-25T12:00:00+05:30"),
      e = new Date(n.getTime() + 330 * 6e4);
    return `${j[e.getUTCMonth()]} ${e.getUTCFullYear()}`;
  },
  Q = (t, n = "https://insyraa.com") => `${n}/`,
  A = (t, n, e) => {
    let i = t.createLinearGradient(0, n, 0, n + e);
    return G.forEach(([a, r]) => i.addColorStop(a, r)), i;
  },
  p = (t, n, e, i = 0) => (
    (t.font = e), t.measureText(n).width + i * Array.from(n).length
  );
function v(t, n, e, i, a = 0) {
  if (!a) {
    t.fillText(n, e, i);
    return;
  }
  if ("letterSpacing" in t) {
    let o = t.letterSpacing;
    (t.letterSpacing = `${a}px`), t.fillText(n, e, i), (t.letterSpacing = o);
    return;
  }
  let r = "";
  for (let o of Array.from(n))
    t.fillText(o, e + t.measureText(r).width + a * Array.from(r).length, i),
      (r += o);
}
function D(t, n, e, i, a) {
  let r = n.split(" ");
  if (p(t, n, e) <= i || r.length < 2) return [n];
  if (a === 2) {
    let s = null;
    for (let l = 1; l < r.length; l++) {
      let c = r.slice(0, l).join(" "),
        h = r.slice(l).join(" "),
        d = Math.max(p(t, c, e), p(t, h, e));
      (!s || d < s.m) && (s = { m: d, l: [c, h] });
    }
    return s.l;
  }
  let o = [""];
  for (let s of r) {
    let l = o[o.length - 1] ? `${o[o.length - 1]} ${s}` : s;
    p(t, l, e) > i && o[o.length - 1] ? o.push(s) : (o[o.length - 1] = l);
  }
  return o;
}
var V = P(4, 4).getContext("2d");
function X({ name: t, college: n, uid: e, issued: i }) {
  let a = V,
    r = {
      name: t,
      college: n,
      uid: String(e || "").trim(),
      month: "Oct 2026",
      first: K(t),
    },
    o = (f, m = "CrewName") => `${f}px ${m}`,
    s = 846,
    l = (f, m) => p(a, m, o(f)) - 0.005 * f * Array.from(m).length,
    c = 120;
  l(120, t) > s && (c = Math.floor((120 * s) / l(120, t)));
  let h = [t];
  c < 78 &&
    /\s/.test(t) &&
    ((h = D(a, t, o(100), 1, 2)),
    (c = Math.min(
      84,
      Math.floor((100 * s) / Math.max(...h.map((f) => l(100, f))))
    )));
  let d = 245,
    x = c * 1.02,
    $ = x * h.length + c * 0.04,
    U = d + x / 2 + c * 0.4767;
  if (
    ((r.nameSize = c),
    (r.nameLines = h.map((f, m) => ({
      t: f,
      x: 96,
      y: h.length === 1 && c === 120 ? 363 : U + m * x - 0,
    }))),
    (r.nameTop = d),
    (r.nameBox = $),
    (r.nameWidth = Math.max(...h.map((f) => l(c, f)))),
    h.length === 1)
  ) {
    let f = 127.2 - $;
    (r.nameLines[0].y += c === 120 ? 0 : f * 0.55),
      (r.shift = 0),
      (r.nameTop += c === 120 ? 0 : f * 0.55);
  } else r.shift = Math.max(0, $ - 127.2) - 4;
  let y = 26,
    E = 136,
    S = [n],
    M = 800 - (E - 96);
  if (p(a, n, o(26, "Crew700")) > M) {
    S = D(a, n, o(26, "Crew700"), M, 2);
    let f = Math.max(...S.map((m) => p(a, m, o(100, "Crew700"))));
    (y = Math.min(26, Math.floor((1e3 * M) / f) / 10)),
      p(a, n, o(20, "Crew700")) <= M &&
        ((S = [n]),
        (y = Math.floor((260 * M) / p(a, n, o(26, "Crew700"))) / 10));
  }
  (r.collegeSize = y),
    (r.collegeLines = S.map((f, m) => ({
      t: f,
      x: E,
      y: 556 + r.shift + m * y * 1.24 - (S.length > 1 ? 1 : 0),
    })));
  let C = 46,
    T = 436,
    N = (f) => p(a, t, o(f));
  N(46) > T && (C = Math.max(30, Math.floor((46 * T) / N(46))));
  let k = [t];
  if (N(C) > T && /\s/.test(t)) {
    k = D(a, t, o(C), 1, 2);
    let f = Math.max(...k.map((m) => p(a, m, o(100))));
    C = Math.min(36, Math.floor((100 * T) / f));
  }
  (r.cardNameSize = C),
    (r.cardName = k.map((f, m) => ({
      t: f,
      x: 32,
      y: 190.8 - (k.length - 1 - m) * C * 0.98,
    })));
  let F = 15,
    O = p(a, n, o(15, "Crew520"));
  O > 420 && (F = Math.max(10.5, (15 * 420) / O));
  let b = n;
  for (; p(a, b, o(F, "Crew520")) > 424 && b.length > 8; )
    b = `${b.replace(/…$/, "").slice(0, -1).trimEnd()}…`;
  return (r.cardCollege = { t: b, size: F }), r;
}
function _(t, n) {
  let e = (0, R.default)(0, "M");
  e.addData(Q(t, n)), e.make();
  let i = e.getModuleCount(),
    a = [];
  for (let r = 0; r < i; r++)
    for (let o = 0; o < i; o++)
      if (e.isDark(r, o)) {
        let s = o;
        for (; s + 1 < i && e.isDark(r, s + 1); ) s++;
        a.push([o, r, s - o + 1]), (o = s);
      }
  return { n: i, runs: a };
}
function g(t, n, e, i, a, r) {
  let { n: o, runs: s } = _(n, r),
    l = a / o;
  t.fillStyle = Z;
  for (let [c, h, d] of s) {
    let x = Math.round((e + c * l) * 8) / 8;
    t.fillRect(x, i + h * l, d * l + 0.02, l + 0.02);
  }
}
function tt(t) {
  (t.fillStyle = "#0b0b0d"), t.fillRect(0, 0, u, w);
  for (let [n, e, i, a, r, o] of [
    [1600, 1e3, 0.42 * u, 0.52 * w, "212,175,55", 0.20],
    [96, 0, 0.48 * u, 0.6 * w, "240,214,126", 0.12],
    [1280, 380, 0.58 * u, 0.72 * w, "168,132,36", 0.26],
  ]) {
    t.save(), t.translate(n, e), t.scale(i, a);
    let s = t.createRadialGradient(0, 0, 0, 0, 0, 0.7);
    for (let l = 0; l <= 10; l++)
      s.addColorStop(l / 10, `rgba(${r},${o * (1 - l / 10)})`);
    (t.fillStyle = s), t.fillRect(-n / i, -e / a, u / i, w / a), t.restore();
  }
}
var I = (t, n, e, i, a, r) => {
    t.beginPath(),
      t.moveTo(n + r, e),
      t.arcTo(n + i, e, n + i, e + a, r),
      t.arcTo(n + i, e + a, n, e + a, r),
      t.arcTo(n, e + a, n, e, r),
      t.arcTo(n, e, n + i, e, r),
      t.closePath();
  },
  et =
    "M20 0 C21.5 12 28 18.5 40 20 C28 21.5 21.5 28 20 40 C18.5 28 12 21.5 0 20 C12 18.5 18.5 12 20 0 Z";
function nt(t) {
  (t.lineWidth = 1.5),
    (t.strokeStyle = "rgba(212,175,55,.42)"),
    I(t, 22, 22, 1556, 956, 18),
    t.stroke(),
    (t.lineWidth = 1),
    (t.strokeStyle = "rgba(212,175,55,.20)"),
    I(t, 32, 32, 1536, 936, 12),
    t.stroke(),
    (t.fillStyle = "#d4af37");
  let n = new Path2D(et);
  for (let [e, i] of [
    [15, 15],
    [1571, 15],
    [15, 971],
    [1571, 971],
  ])
    t.save(), t.translate(e, i), t.scale(0.36, 0.36), t.fill(n), t.restore();
}
function ot(t) {
  (t.lineWidth = 1), (t.strokeStyle = "rgba(212,175,55,.16)");
  for (let [n, e, i] of W)
    for (let a of [1, -1]) {
      t.beginPath();
      for (let r = 0; r <= 320; r++) {
        let o = (r / 320) * Math.PI * 2,
          s = n + a * e * Math.sin(i * o);
        t.lineTo(1250 + s * Math.cos(o), 360 + s * Math.sin(o));
      }
      t.closePath(), t.stroke();
    }
}
function rt(t) {
  // Sleek vertical anodized titanium mounting rail behind the tilted Studio Pass
  t.save(), t.translate(1250, 336), t.rotate((-6 * Math.PI) / 180);
  let n = t.createLinearGradient(-20, 0, 20, 0);
  [
    [0, "#0b0b0d"],
    [0.14, "#28282d"],
    [0.5, "#17171b"],
    [0.86, "#28282d"],
    [1, "#0b0b0d"],
  ].forEach(([e, i]) => n.addColorStop(e, i)),
    (t.fillStyle = n),
    I(t, -20, -210, 40, 426, 6),
    t.fill(),
    // Hairline sage bevel borders & central circuit trace
    (t.strokeStyle = "rgba(212,175,55,0.62)"),
    (t.lineWidth = 1.5),
    t.beginPath(),
    t.moveTo(-16, -202),
    t.lineTo(-16, 208),
    t.moveTo(16, -202),
    t.lineTo(16, 208),
    t.stroke(),
    (t.strokeStyle = "rgba(240,214,126,0.72)"),
    (t.lineWidth = 1.8),
    t.beginPath(),
    t.moveTo(0, -188),
    t.lineTo(0, 196),
    t.stroke(),
    t.restore();
}
function at(t) {
  // Precision-machined anodized magnetic top clip holding the Studio Pass
  t.save();
  // Outer bevel body
  I(t, 64, 42, 82, 34, 8);
  let g = t.createLinearGradient(64, 42, 64, 76);
  g.addColorStop(0, "#2b2b30");
  g.addColorStop(0.5, "#161619");
  g.addColorStop(1, "#0b0b0d");
  t.fillStyle = g;
  t.fill();
  t.lineWidth = 2;
  t.strokeStyle = "rgba(212,175,55,0.78)";
  t.stroke();

  // Inner brass/bronze locking bar strip
  I(t, 82, 54, 46, 10, 4);
  let br = t.createLinearGradient(82, 54, 128, 54);
  br.addColorStop(0, "#684f10");
  br.addColorStop(0.5, "#f0d67e");
  br.addColorStop(1, "#684f10");
  t.fillStyle = br;
  t.fill();

  // Corner Torx pin dots & glowing sage status LED
  for (let [px, py] of [[75, 59], [135, 59]]) {
    t.fillStyle = "#d4af37";
    t.beginPath();
    t.arc(px, py, 3.2, 0, Math.PI * 2);
    t.fill();
  }
  t.fillStyle = "#f0d67e";
  t.shadowColor = "rgba(240,214,126,0.95)";
  t.shadowBlur = 8;
  t.beginPath();
  t.arc(105, 49, 2.6, 0, Math.PI * 2);
  t.fill();
  t.restore();
}
function it(t, n, e, i = 0) {
  let a = (112 * Math.PI) / 180,
    r = Math.abs(n * Math.sin(a)) + Math.abs(e * Math.cos(a)),
    o = (Math.sin(a) * r) / 2,
    s = (-Math.cos(a) * r) / 2,
    l = t.createLinearGradient(n / 2 - o, e / 2 - s, n / 2 + o, e / 2 + s);
  [
    [0.32, 0],
    [0.41, 0.08],
    [0.48, 0.26],
    [0.56, 0.08],
    [0.66, 0],
  ].forEach(([c, h]) =>
    l.addColorStop(Math.min(1, Math.max(0, c + i)), `rgba(255,255,255,${h})`)
  ),
    (t.fillStyle = l),
    t.fillRect(0, 0, n, e);
}
function st(t, n, e) {
  (t.textBaseline = "alphabetic"), (t.font = `${n.nameSize}px CrewName`);
  let a = n.nameSize * 1.02 * n.nameLines.length + n.nameSize * 0.04;
  t.fillStyle = e || A(t, n.nameTop, a);
  for (let r of n.nameLines) v(t, r.t, r.x, r.y, -0.005 * n.nameSize);
}
function lt(t, n, e, { site: i } = {}) {
  if (e.shift) {
    let s = n.ink.width / u,
      l = 90,
      c = 398,
      h = 760,
      d = 172;
    t.save(),
      t.beginPath(),
      t.rect(0, 0, u, c),
      t.rect(0, c + d, u, w - c - d),
      t.rect(l + h, c, u, d),
      t.clip(),
      t.drawImage(n.ink, 0, 0, u, w),
      t.restore(),
      t.drawImage(n.ink, l * s, c * s, h * s, d * s, l, c + e.shift, h, d);
  } else t.drawImage(n.ink, 0, 0, u, w);
  (t.textBaseline = "alphabetic"),
    (t.fillStyle = "#f4f1e8"),
    (t.font = `${e.collegeSize}px Crew700`);
  for (let s of e.collegeLines) t.fillText(s.t, s.x, s.y);
  (t.font = "28px CrewDate"),
    t.fillText(e.month, 486, 693),
    e.uid &&
      ((t.font = "26px Crew750"),
      (t.fillStyle = A(t, 667.4, 28.6)),
      v(t, e.uid, 706, 691.41, 1.04));
  let a = 19,
    r = `An independent freelance company · Software, Design & AI Automation · insyraa.com`,
    o = p(t, r, "19px Crew600");
  o > 700 && (a = (19 * 700) / o),
    (t.font = `${a}px Crew600`),
    (t.fillStyle = "rgba(11,11,13,.88)"),
    t.fillText(r, 98, 903),
    g(t, e.uid, 1379, 807, 126, i);
}
function ct(t, n, e) {
  t.drawImage(n.card, 0, 0, 500, 316),
    (t.textBaseline = "alphabetic"),
    (t.font = `${e.cardNameSize}px CrewName`);
  let i = e.cardNameSize * 0.98,
    a =
      190.8 - i * e.cardName.length + 46 * 0.98 * 0.107 * (e.cardNameSize / 46);
  t.fillStyle = A(t, a, i * e.cardName.length + e.cardNameSize * 0.04);
  for (let r of e.cardName) t.fillText(r.t, r.x, r.y);
  (t.font = `${e.cardCollege.size}px Crew520`),
    (t.fillStyle = "rgba(240,240,240,.66)"),
    t.fillText(e.cardCollege.t, 32, 218.7),
    e.uid &&
      ((t.font = "22px Crew700"),
      (t.fillStyle = A(t, 265.5, 25.3)),
      v(t, e.uid, 32, 289, 1.1));
}
function ft(t, n) {
  t.drawImage(ht(n), 80, 633, 290, 90);
}
var z = null;
function ht(t, n = [244, 241, 232]) {
  if (z) return z;
  let e = P(t.sign.width, t.sign.height),
    i = e.getContext("2d", { willReadFrequently: !0 });
  i.drawImage(t.sign, 0, 0);
  let a = i.getImageData(0, 0, e.width, e.height),
    r = a.data;
  for (let o = 0; o < r.length; o += 4) {
    let s = r[o + 1];
    (r[o] = n[0]), (r[o + 1] = n[1]), (r[o + 2] = n[2]), (r[o + 3] = s);
  }
  return i.putImageData(a, 0, 0), (z = e), e;
}
function pt(t, n, { scale: e = 2, site: i } = {}) {
  let a = X(n),
    r = P(u * e, w * e),
    o = r.getContext("2d");
  (o.imageSmoothingQuality = "high"),
    o.scale(e, e),
    tt(o),
    ot(o),
    nt(o),
    lt(o, t, a, { site: i }),
    st(o, a),
    ft(o, t),
    rt(o);
  let s = (-6 * Math.PI) / 180;
  return (
    o.save(),
    o.translate(1250, 354),
    o.rotate(s),
    o.save(),
    (o.shadowColor = "rgba(0,0,0,.85)"),
    (o.shadowBlur = 70 * e),
    (o.shadowOffsetX = 50 * Math.sin(-s) * e),
    (o.shadowOffsetY = 50 * Math.cos(s) * e),
    (o.fillStyle = "#08080a"),
    I(o, -226, -134, 452, 268, 14),
    o.fill(),
    o.restore(),
    o.translate(-250, -158),
    o.save(),
    I(o, 0, 0, 500, 316, 26),
    o.clip(),
    ct(o, t, a),
    it(o, 500, 316),
    o.restore(),
    o.restore(),
    o.save(),
    o.translate(1234, 203),
    o.rotate(s),
    o.translate(-105, -62),
    at(o),
    o.restore(),
    o.save(),
    o.translate(1474, 489),
    o.rotate((8 * Math.PI) / 180),
    o.drawImage(t.seal, -90, -107, 180, 214),
    o.restore(),
    r
  );
}
async function ut(t) {
  let [n, e, i, a] = await Promise.all(
    ["ink", "card", "seal", "sign"].map((r) => q(t(`${r}.webp`)))
  );
  return { ink: n, card: e, seal: i, sign: a };
}
export {
  u as a,
  w as b,
  q as c,
  P as d,
  dt as e,
  mt as f,
  K as g,
  Q as h,
  X as i,
  rt as j,
  at as k,
  st as l,
  lt as m,
  ct as n,
  pt as o,
  ut as p,
};
