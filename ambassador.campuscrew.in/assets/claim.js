import {
  a as wt,
  b as Ft,
  c as B,
  e as A,
  f as W,
} from "./chunks/chunk-55QXJEF7.js";
import {
  c as Et,
  d as Rt,
  e as mt,
  f as gt,
  g as V,
  h as yt,
  o as q,
  p as Pt,
} from "./chunks/chunk-MAHJP3QE.js";
import "./chunks/chunk-WO6GVWRT.js";
import "./chunks/chunk-B4LCVTQL.js";
var K = window.CREW_CONFIG || {},
  X = !!(K.supabaseUrl && K.supabaseKey),
  Y = String(K.siteUrl || "https://insyraa.com").replace(
    /\/+$/,
    ""
  ),
  Nt = (t) => new Promise((n) => setTimeout(n, t));
async function bt(t, n, e = 4, o = {}) {
  let i;
  for (let s = 0; s < e; s++) {
    try {
      let r = await fetch(`${K.supabaseUrl}/rest/v1/rpc/${t}`, {
          method: "POST",
          headers: {
            apikey: K.supabaseKey,
            "content-type": "application/json",
          },
          body: JSON.stringify(n),
          ...o,
        }),
        u = await r.json().catch(() => null);
      if (r.ok) return u;
      if (
        ((i = Object.assign(new Error((u && u.message) || `http ${r.status}`), {
          status: r.status,
        })),
        r.status < 500 && r.status !== 429 && r.status !== 408)
      )
        throw i;
    } catch (r) {
      if (
        ((i = r),
        r.status && r.status < 500 && r.status !== 429 && r.status !== 408)
      )
        throw r;
    }
    s < e - 1 && (await Nt([700, 1800, 4e3][s]));
  }
  throw i;
}
function Ot(t = location.pathname) {
  let n = decodeURIComponent(t).match(/\/certificate\/([^/?#]+)/i);
  return (n ? n[1].trim() : "")
    .split("-")
    .pop()
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
}
var Wt = `crew-certificate-demo ${location.pathname}${location.search.replace(
    /[?&]again\b/,
    ""
  )}`,
  Ut = {
    get: () => {
      try {
        return JSON.parse(sessionStorage.getItem(Wt)) || {};
      } catch {
        return {};
      }
    },
    set: (t) => {
      try {
        sessionStorage.setItem(Wt, JSON.stringify(t));
      } catch {}
    },
  },
  ye = () => {
    let t = decodeURIComponent(location.pathname).match(
      /\/certificate\/([^/?#]+)-[^-/]+$/i
    );
    return t
      ? t[1].replace(/-/g, " ").replace(/(^|\s)\S/g, (n) => n.toUpperCase())
      : "";
  };
async function jt(t) {
  if (X) return bt("certificate_open", { p_code: t });
  if ((await Nt(150), t === "wrong"))
    throw Object.assign(new Error("not_found"), { status: 400 });
  let n = Ut.get(),
    e = new URLSearchParams(location.search),
    o = ye(),
    i = e.get("name") || "INSYRAA";
  return {
    name: n.name || i,
    college: n.college || e.get("college") || "Startups, Founders & Growing Teams",
    uid: "insyraa.com",
    issued: "2026-12-25T12:00:00+05:30",
    claimed: !!n.name,
  };
}
async function vt(t, n, e) {
  return X
    ? bt("certificate_confirm", { p_code: t, p_name: n, p_college: e })
    : (Ut.set({ name: n, college: e }), { ok: !0 });
}
function S(t, n) {
  X
    ? bt("certificate_note", { p_code: t, p_what: n }, 2, {
        keepalive: !0,
      }).catch(() => {})
    : (window.__notes = window.__notes || []).push(n);
}
var J = (t) => yt(t.uid, Y),
  Bt = (t, n, e) =>
    new Promise((o, i) =>
      t.toBlob((s) => (s ? o(s) : i(new Error("picture"))), n, e)
    ),
  nt = (t) =>
    (t.name || "INSYRAA")
      .normalize("NFKD")
      .replace(/[^\w ]+/g, "")
      .trim()
      .replace(/\s+/g, " ") || "INSYRAA";
async function Yt(t, n) {
  let e;
  try {
    e = q(t, n, { scale: 2, site: Y });
  } catch {
    e = q(t, n, { scale: 1.25, site: Y });
  }
  let o = await Bt(e, "image/jpeg", 0.94);
  return (
    (e.width = e.height = 1),
    new File([o], `${nt(n)} - INSYRAA Studio Intro.jpg`, {
      type: "image/jpeg",
    })
  );
}
async function Ht(t, n) {
  let i = Rt(1080, 1920),
    s = i.getContext("2d");
  (s.fillStyle = "#0b0b0d"), s.fillRect(0, 0, 1080, 1920);
  let r = (h, m, x, C, g) => {
    let y = s.createRadialGradient(h, m, 0, h, m, x);
    for (let T = 0; T <= 8; T++)
      y.addColorStop(T / 8, `rgba(${C},${g * (1 - T / 8) ** 1.6})`);
    (s.fillStyle = y), s.fillRect(0, 0, 1080, 1920);
  };
  r(980, 760, 980, "168,132,36", 0.34),
    r(60, 120, 760, "240,214,126", 0.16),
    r(1e3, 1900, 760, "212,175,55", 0.26),
    (s.strokeStyle = "rgba(197,206,210,.13)"),
    (s.lineWidth = 1.6);
  for (let [h, m, x] of [
    [620, 26, 48],
    [540, 24, 42],
    [460, 22, 36],
    [380, 20, 30],
  ])
    for (let C of [1, -1]) {
      s.beginPath();
      for (let g = 0; g <= 720; g++) {
        let y = (g / 720) * Math.PI * 2,
          T = h + C * m * Math.sin(x * y);
        s.lineTo(980 + T * Math.cos(y), 640 + T * Math.sin(y));
      }
      s.stroke();
    }
  s.textBaseline = "alphabetic";
  let u = t.ink.width / 1600;
  s.drawImage(t.ink, 92 * u, 72 * u, 192 * u, 42 * u, 70, 268, 283, 62),
    (s.fillStyle = "#f4f1e8"),
    (s.font = "150px CrewName"),
    ["Built for bold", "ideas with"].forEach((h, m) =>
      s.fillText(h, 68, 520 + m * 148)
    ),
    (s.fillStyle = "#d4af37"),
    s.fillText("INSYRAA.", 68, 816);
  let p = q(t, n, { scale: 1e3 / 1600, site: Y }),
    d = 884;
  s.save(),
    s.translate(540, d + 312),
    s.rotate(-0.022),
    (s.shadowColor = "rgba(0,0,0,.75)"),
    (s.shadowBlur = 90),
    (s.shadowOffsetY = 46),
    (s.fillStyle = "#0b0b0d"),
    s.fillRect(-500, -312.5, 1e3, 625),
    (s.shadowColor = "transparent"),
    (s.imageSmoothingQuality = "high"),
    s.drawImage(p, -500, -312.5, 1e3, 625),
    s.restore();
  let c = 1626;
  (s.fillStyle = "#c9c2b2"),
    (s.font = "34px Crew600"),
    s.fillText("Software · Design · AI Automation", 70, c - 28),
    (s.fillStyle = "#d4af37");
  let f = 660,
    $ = 92;
  s.beginPath(),
    s.moveTo(94, c),
    s.arcTo(70 + f, c, 70 + f, c + $, 24),
    s.arcTo(70 + f, c + $, 70, c + $, 24),
    s.arcTo(70, c + $, 70, c, 24),
    s.arcTo(70, c, 70 + f, c, 24),
    s.closePath(),
    s.fill(),
    (s.fillStyle = "#0b0b0d"),
    (s.font = "40px Crew750");
  let I = "insyraa.com";
  s.fillText(I, 70 + (f - s.measureText(I).width) / 2, c + 60);
  let M = await Bt(i, "image/jpeg", 0.93);
  return new File([M], `${nt(n)} - INSYRAA story.jpg`, {
    type: "image/jpeg",
  });
}
async function N(t) {
  try {
    return await navigator.clipboard.writeText(t), !0;
  } catch {}
  let n = document.createElement("textarea");
  (n.value = t),
    (n.style.cssText = "position:fixed;left:0;top:0;opacity:0"),
    document.body.appendChild(n),
    n.focus(),
    n.select();
  let e = !1;
  try {
    e = document.execCommand("copy");
  } catch {}
  return n.remove(), e;
}
var H = (t) => {
    try {
      return !!(navigator.canShare && navigator.canShare({ files: [t] }));
    } catch {
      return !1;
    }
  },
  L =
    matchMedia("(pointer: coarse)").matches &&
    Math.min(screen.width, screen.height) < 820,
  at =
    /iPhone|iPad|iPod/.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
function _(t) {
  let n = URL.createObjectURL(t),
    e = document.createElement("a");
  (e.href = n),
    (e.download = t.name),
    document.body.appendChild(e),
    e.click(),
    e.remove(),
    setTimeout(() => URL.revokeObjectURL(n), 6e4);
}
async function z(t, n) {
  if (!H(t)) return "no";
  try {
    return (
      await navigator.share(n ? { files: [t], text: n } : { files: [t] }),
      "sent"
    );
  } catch (e) {
    return e && e.name === "AbortError" ? "closed" : "no";
  }
}
var Ct = null;
function ot() {
  return (
    Ct ||
      (Ct = (async () => {
        if (
          typeof VideoEncoder > "u" ||
          typeof VideoFrame > "u" ||
          !(window.OfflineAudioContext || window.webkitOfflineAudioContext)
        )
          return null;
        let t =
            (navigator.deviceMemory || 8) <= 2 ||
            (at &&
              Math.min(screen.width, screen.height) * (devicePixelRatio || 1) <
                1e3),
          n = [];
        for (let e of [!1, !0])
          for (let o of t ? [720] : [1080, 720])
            for (let i of o > 720
              ? ["avc1.640028", "avc1.4d0028", "avc1.42e028"]
              : ["avc1.64001f", "avc1.4d001f", "avc1.42e01f"])
              n.push({ w: o, turned: e, codec: i });
        for (let e of n) {
          let o = (e.w * 16) / 9;
          try {
            if (
              (
                await VideoEncoder.isConfigSupported({
                  codec: e.codec,
                  width: e.turned ? o : e.w,
                  height: e.turned ? e.w : o,
                  bitrate: e.w > 720 ? 6e6 : 34e5,
                  framerate: 30,
                })
              ).supported
            )
              return e;
          } catch {}
        }
        return null;
      })()),
    Ct
  );
}
var _t = (t) => {
  let n = new Date(new Date(t.issued || Date.now()).getTime() + 198e5);
  return `https://www.linkedin.com/profile/add?startTask=CERTIFICATION_NAME&name=${encodeURIComponent(
    "INSYRAA Ambassador"
  )}&organizationName=${encodeURIComponent(
    "INSYRAA"
  )}&issueYear=${n.getUTCFullYear()}&issueMonth=${
    n.getUTCMonth() + 1
  }&certId=${encodeURIComponent(t.uid)}&certUrl=${encodeURIComponent(J(t))}`;
};
var w = "INSYRAA — INDEPENDENT SOFTWARE, DESIGN & AI AUTOMATION STUDIO",
  it = [
    [
      "We turn ambitious ideas into exceptional digital experiences.",
      () => `From custom websites and full-stack platforms to AI-powered automation, INSYRAA builds reliable software that helps startups and businesses move forward.`,
    ],
    [
      "Need a product built properly — not just patched together?",
      () => `INSYRAA combines problem discovery, product design, full-stack TypeScript engineering, and cloud deployment under one disciplined workflow.`,
    ],
    [
      "Web & Apps. AI Systems. Product Design.",
      () => `We are an independent freelance technology company based in Tamil Nadu, India — partnering directly with founders, shops, studios, and growing teams.`,
    ],
    [
      "Most agencies hand off slides. We ship working systems.",
      () => `Custom web and mobile apps, UI/UX systems, secure APIs, SEO hardening, and intelligent AI workflows — built to scale from day one.`,
    ],
    [
      "Got an idea waiting to become a real product?",
      () => `Tell us what you are building and INSYRAA will design, engineer, and launch it cleanly — with direct founder-level communication.`,
    ],
    [
      "Independent engineering. Thoughtful design. Practical AI.",
      () => `Explore our work, tools, and guided project brief at insyraa.com or reach out directly at insyraatech@gmail.com.`,
    ],
  ],
  Gt = [
    (t) => `Start a project or explore our work: ${t}`,
    (t) => `Visit ${t} or call +91 96267 35840 to discuss your build.`,
    (t) => `Email insyraatech@gmail.com or start your brief at ${t}`,
    (t) => `Built in Tamil Nadu, India for teams everywhere — ${t}`,
  ],
  kt = (t) => {
    let n = Array.from({ length: t }, (e, o) => o);
    for (let e = t - 1; e > 0; e--) {
      let o = Math.floor(Math.random() * (e + 1));
      [n[e], n[o]] = [n[o], n[e]];
    }
    return n;
  },
  zt = (t, n) => (typeof t == "function" ? t(n.college, n.uid) : t);
function Dt(t) {
  let n = kt(it.length),
    e = 0,
    o = kt(Gt.length),
    i = (s) => zt(it[n[e]][0], s);
  return {
    get index() {
      return n[e];
    },
    next() {
      let s = n[e];
      e++,
        e >= n.length &&
          ((n = kt(it.length)), n[0] === s && n.push(n.shift()), (e = 0)),
        o.push(o.shift());
    },
    hook: i,
    post: (s) => `${i(s)}

${zt(it[n[e]][1], s)}

${Gt[o[0]](t(s))}

@insyraa_tech
#INSYRAA #SoftwareDevelopment #AIAutomation #ProductDesign`,
    reel: (s) => `${i(s)}

${w}

${Gt[o[0]](t(s))}

@insyraa_tech
#insyraa #webdevelopment #aiautomation #freelancestudio`,
    chat: (s) => `${i(s)}

${zt(it[n[e]][1], s)}

${Gt[o[0]](t(s))}`,
  };
}
var l = (t, n = document) => n.querySelector(t),
  v = document.body,
  lt = (t) =>
    String(t ?? "").replace(
      /[&<>"']/g,
      (n) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        }[n])
    ),
  Vt =
    (
      document.querySelector('script[src*="claim.js"]') || { src: "" }
    ).src.split("?")[1] || "",
  G = (t) => `/assets/claim/${t}${Vt ? `?${Vt}` : ""}`,
  qt = new URLSearchParams(location.search),
  Q = matchMedia("(prefers-reduced-motion: reduce)").matches,
  b = Ot(),
  P = (t) => new Promise((n) => setTimeout(n, t)),
  D = (t) => {
    v.dataset.at = t;
  },
  U = (t) => {
    l("#say").textContent = t;
  },
  O = (t, n = 1.9) =>
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${n}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${t}</svg>`,
  R = {
    out: O('<path d="M7 17 17 7M8.5 7H17v8.5"/>'),
    save: O('<path d="M12 4v11M7.2 10.6 12 15.4l4.8-4.8M5 19.5h14"/>'),
    x: O('<path d="M6 6l12 12M18 6 6 18"/>'),
    big: O('<path d="M14 5h5v5M10 19H5v-5M19 5l-6 6M5 19l6-6"/>'),
    again: O('<path d="M4.5 12a7.5 7.5 0 1 0 2.4-5.5M4.5 4v4.5H9"/>', 2.1),
    other: O(
      '<path d="M4 7.5h3.200c4.600 0 5.200 9 9.800 9H20M4 16.5h3.200c1.700 0 2.900-1.300 3.800-2.900M13.200 10.200c.9-1.5 2-2.700 3.800-2.700H20M17.600 5l2.600 2.5-2.600 2.5M17.600 14l2.600 2.5-2.600 2.5"/>'
    ),
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.200v13.600a.8.8 0 0 0 1.200.7l11-6.800a.8.8 0 0 0 0-1.400l-11-6.800A.8.8 0 0 0 8 5.200Z" fill="currentColor"/></svg>',
  },
  Kt = 0,
  st = (t) => {
    (Kt += t),
      l(".edge").style.setProperty("--load", Math.min(1, 0.06 + Kt).toFixed(3));
  },
  a = {
    data: null,
    art: null,
    stage: null,
    file: null,
    claimed: !1,
    canvas: null,
  },
  At = Dt(J);
window.__claim = X ? void 0 : Object.assign(a, { play: A });
function we() {
  let n = document.createElement("canvas");
  n.width = n.height = 120;
  let e = n.getContext("2d"),
    o = e.createImageData(120, 120),
    i = 9,
    s = () => ((i = (i * 16807) % 2147483647), i / 2147483647);
  for (let r = 0; r < o.data.length; r += 4) {
    let u = s();
    (o.data[r] = o.data[r + 1] = o.data[r + 2] = u > 0.5 ? 255 : 20),
      (o.data[r + 3] = Math.pow(Math.abs(u - 0.5) * 2, 2) * 13);
  }
  e.putImageData(o, 0, 0),
    document.documentElement.style.setProperty(
      "--grain",
      `url(${n.toDataURL("image/png")})`
    );
}
async function be() {
  if ((we(), !b)) return St("link");
  ot().then((c) => {
    a.able = c;
  });
  let t = jt(b).then((c) => (st(0.3), c)),
    n = mt(G, "CrewName").then(() => st(0.15)),
    e = Et(G("wordmark.webp")),
    o = import("./chunks/stage-CSE56QH4.js")
      .then((c) => (st(0.3), c))
      .catch(() => null),
    i;
  try {
    i = await t;
  } catch (c) {
    return St(c.status && c.status < 500 ? "link" : "net");
  }
  (a.data = {
    ...i,
    name: i.claimed ? i.name : i.name.toUpperCase() === "INSYRAA" ? "INSYRAA" : gt(i.name),
    college: i.claimed ? i.college : gt(i.college, { college: !0 }),
  }),
    (a.claimed = !!i.claimed),
    (a.site = Y),
    (document.title = "INSYRAA — Independent Software, Design & AI Studio");
  let [s, r] = await Promise.all([o, e.catch(() => null), n.catch(() => null)]);
  st(0.25), (a.wordmark = r);
  let u = qt.has("again"),
    p = s && s.webglWorks() && !qt.has("plain"),
    d = l("#snd");
  if (
    ((d.innerHTML = `<span class="on">${O(
      '<path d="M4 9.5v5h3.2L12 18.6V5.4L7.2 9.5Z"/><path d="M15.4 9a4.2 4.2 0 0 1 0 6M18 6.6a7.6 7.6 0 0 1 0 10.8"/>'
    )}</span><span class="off">${O(
      '<path d="M4 9.5v5h3.2L12 18.6V5.4L7.2 9.5Z"/><path d="m16 9.6 4.8 4.8M20.800 9.6 16 14.400"/>'
    )}</span>`),
    d.setAttribute("aria-pressed", wt()),
    (d.onclick = () => {
      let c = !wt();
      B(), Ft(c), d.setAttribute("aria-pressed", c);
    }),
    p)
  )
    try {
      ve(s, a.claimed && !u);
    } catch (c) {
      console.warn(c), (a.stage = null);
    }
  if (a.claimed && !u) return (a.artReady = Tt()), await a.artReady, ct(!0);
  await P(60), Ce(), (a.artReady = Tt()), a.artReady.catch(() => {});
}
function Tt() {
  return Promise.all([Pt(G), mt(G)]).then(([t]) => ((a.art = t), t));
}
function ve(t, n) {
  (a.canvas = l("#gl")),
    (a.stage = new t.Stage({
      canvas: a.canvas,
      name: a.data.name,
      wordmark: a.wordmark,
      straight: n,
      on: {
        untied() {
          S(b, "ribbon"),
            setTimeout(oe, 60),
            A.undone(),
            W([12, 30, 22]),
            l("#folder").classList.add("is-open"),
            U("The ribbon is undone. The folder is opening.");
        },
        cover() {
          A.cover();
        },
        slip() {
          se();
        },
        pull(e) {
          ne(e);
        },
        lost() {
          (a.lost = !0), v.dataset.at === "making" && ct(!1);
        },
        press: {
          letter(e) {
            A.letter(e), W(9);
          },
          name() {
            A.shine();
          },
          sign(e) {
            A.pen(e);
          },
          lace() {
            A.lace();
          },
          card() {
            A.card(), W(14);
          },
          ribbon() {
            A.ribbon();
          },
          bow() {
            W(8);
          },
          seal() {
            Ie();
          },
          stamp() {
            A.stamp(), W([45, 40, 20]);
          },
          reveal() {
            A.reveal();
          },
          done() {
            v.dataset.at === "making" && ct(!1);
          },
        },
      },
    }));
}
var $t = 0;
function ne(t) {
  let n = Math.abs(t - $t);
  A.rub(n * 14),
    Math.floor(t * 9) !== Math.floor($t * 9) && W(6),
    ($t = t),
    l("#folder").classList.toggle("is-held", t > 0.04);
}
function Ce() {
  let t = l("#folder");
  (t.hidden = !1),
    (l("#snd").hidden = !1),
    D("folder"),
    U(
      "Welcome to INSYRAA. Slide the lock to unlock our interactive studio introduction."
    );
  let n = l("#pull");
  if (!a.stage) {
    let p = document.createElement("div");
    (p.className = "plain"),
      (p.innerHTML = `<img src="${G("wordmark.webp")}" alt="INSYRAA"><b>${lt(
        a.data.name
      )}</b>`),
      t.appendChild(p),
      (l("span", n).textContent = "Open the folder"),
      (n.onclick = p.onclick =
        () => {
          t.classList.contains("is-open") ||
            (S(b, "ribbon"),
            B(),
            A.cover(),
            t.classList.add("is-open"),
            (p.style.transition = "opacity .5s"),
            (p.style.opacity = 0),
            setTimeout(se, 260));
        });
    return;
  }
  a.stage.enter(),
    (n.onclick = () => {
      B(), a.stage.pullNow();
    });
  let e = a.canvas,
    o = null,
    i = (p) => {
      let d = e.getBoundingClientRect();
      return [p.clientX - d.left, p.clientY - d.top];
    },
    s = (p) => {
      if (v.dataset.at !== "folder" || o != null) return;
      B();
      let [d, c] = i(p);
      if (a.stage.grab(d, c)) {
        o = p.pointerId;
        try {
          e.setPointerCapture(o);
        } catch {}
        (a.moved = 0), (a.from = [d, c]);
      }
    },
    r = (p) => {
      if (p.pointerId !== o) {
        p.pointerType === "mouse" &&
          v.dataset.at === "folder" &&
          (e.style.cursor = "grab");
        return;
      }
      p.preventDefault();
      let [d, c] = i(p);
      (a.moved = Math.max(a.moved, Math.hypot(d - a.from[0], c - a.from[1]))),
        (e.style.cursor = "grabbing"),
        ne(a.stage.drag(d, c));
    },
    u = (p) => {
      p.pointerId === o &&
        ((o = null),
        (e.style.cursor = ""),
        a.moved < 7 ? ((a.stage.g = null), a.stage.pullNow()) : a.stage.drop());
    };
  (e.style.touchAction = "none"),
    e.addEventListener("pointerdown", s),
    e.addEventListener("pointermove", r),
    e.addEventListener("pointerup", u),
    e.addEventListener("pointercancel", u),
    (l("#folder").dataset.ready = "1");
}
var ke = (t) => {
    let n = getComputedStyle(t);
    return Math.round(
      (t.scrollHeight -
        parseFloat(n.paddingTop) -
        parseFloat(n.paddingBottom)) /
        parseFloat(n.lineHeight)
    );
  },
  Xt = (t, n) => {
    t.style.height = "0px";
    for (let [e, o] of n)
      if (
        ((t.style.fontSize = `${e}px`),
        ke(t) <= o && t.scrollWidth <= t.clientWidth + 1)
      )
        break;
    t.style.height = `${t.scrollHeight + 2}px`;
  },
  $e = /^[\p{L}\p{M}][\p{L}\p{M}\p{Zs}.'’()-]*$/u;
function xe(t, n) {
  let e = t.replace(/\s+/g, " ").trim(),
    o = n.replace(/\s+/g, " ").trim(),
    i = {};
  return (
    e.length < 2
      ? (i.name = "Write a name or brand.")
      : /\d|@|https?:|www\./i.test(e)
      ? (i.name = "Use letters only, the way your name should read.")
      : $e.test(e)
      ? e.length > 60 && (i.name = "Keep it under 60 letters.")
      : (i.name = "Use letters, spaces, dots and hyphens."),
    o.length < 2
      ? (i.college = "Write a short tagline or team name.")
      : /https?:|www\.|@/i.test(o)
      ? (i.college = "Write just the name of it.")
      : o.length > 110 && (i.college = "Keep it under 110 letters."),
    { n: e, c: o, out: i }
  );
}
function ae(t) {
  return `<form class="slip${t ? "" : " inscreen"}" novalidate>
    ${t ? "" : '<div class="winbar" aria-hidden="true"><span class="dots"><b></b><b></b><b></b></span><span class="wt">insyraa.com · welcome</span><span class="wst">EST. 2026</span></div>'}
    <div class="winbody">
      <div class="winleft">
        <h2 id="slip-h">${
          t ? "Personalize your intro card" : "Who are we introducing INSYRAA to?"
        }</h2><p class="why">${
          t
            ? "We’ll re-stamp the card with your update."
            : "Keep it as INSYRAA, or click a line to stamp your own name or brand in foil."
        }</p>
        <button class="go" type="submit">${
          t ? "Stamp it again" : "Reveal INSYRAA"
        }</button>
      </div>
      <div class="set"><p class="sm ln">Crafted especially for<span class="ed" aria-hidden="true">Edit</span></p>
        <label class="field nm"><textarea name="name" rows="1" maxlength="60" autocomplete="off" autocapitalize="words" spellcheck="false" enterkeyhint="done" aria-label="Your name or company name">${lt(
          a.data.name
        )}</textarea><span class="er" role="alert"></span></label>
        <p class="sm">turning ambitious ideas into</p><p class="big">Exceptional Software</p><p class="sm ln">for<span class="ed" aria-hidden="true">Edit</span></p>
        <label class="field un"><textarea name="college" rows="1" maxlength="110" autocomplete="off" autocapitalize="words" spellcheck="false" enterkeyhint="done" aria-label="Who you are building for">${lt(
          a.data.college
        )}</textarea><span class="er" role="alert"></span></label></div>
    </div></form>`;
}
function Te(t) {
  let n = t.getBoundingClientRect(),
    e = 2,
    o = document.createElement("canvas");
  (o.width = Math.round(n.width * e)), (o.height = Math.round(n.height * e));
  let i = o.getContext("2d");
  i.scale(e, e);
  let s = i.createLinearGradient(0, 0, n.width * 0.2, n.height);
  s.addColorStop(0, "#fffdf8"),
    s.addColorStop(0.42, "#f8f5ee"),
    s.addColorStop(1, "#efeadf"),
    (i.fillStyle = s),
    i.fillRect(0, 0, n.width, n.height),
    (i.textBaseline = "alphabetic");
  let r = (h) => {
      let m = getComputedStyle(h),
        x = +m.fontWeight;
      return [
        `${m.fontSize} ${
          m.fontStretch === "75%"
            ? "CrewName"
            : x >= 660
            ? "Crew700"
            : x >= 580
            ? "Crew600"
            : "Crew520"
        }`,
        m.color,
        parseFloat(m.lineHeight) || parseFloat(m.fontSize) * 1.2,
      ];
    },
    u = (h, m, x, [C, g, y], T) => {
      (i.font = C), (i.fillStyle = g);
      let et = i.measureText("Hg"),
        F = et.fontBoundingBoxAscent || parseFloat(C) * 0.95,
        j = et.fontBoundingBoxDescent || parseFloat(C) * 0.25;
      (i.textAlign = T ? "center" : "left"),
        i.fillText(h, m - n.left, x - n.top + (y - F - j) / 2 + F);
    },
    p = (h, m) => {
      let x = "",
        C = null,
        g = 0,
        y = 0,
        T = document.createRange(),
        et = /\S+/g,
        F;
      for (; (F = et.exec(h.data)); ) {
        T.setStart(h, F.index), T.setEnd(h, F.index + F[0].length);
        let j = T.getBoundingClientRect();
        C != null &&
          Math.abs(j.top - C) > 4 &&
          (u(x, g, y, m), (x = ""), (C = null)),
          C == null &&
            ((C = j.top), (g = j.left), (y = j.top + j.height / 2 - m[2] / 2)),
          (x += (x ? " " : "") + F[0]);
      }
      x && u(x, g, y, m);
    };
  t.querySelectorAll("h2,.why,.sm,.big,.ed").forEach((h) => {
    for (let m of h.childNodes) m.nodeType === 3 && p(m, r(h));
  }),
    t.querySelectorAll("textarea").forEach((h) => {
      let m = getComputedStyle(h),
        x = r(h),
        C = h.getBoundingClientRect();
      i.font = x[0];
      let g = [""];
      for (let y of h.value.split(" ")) {
        let T = g[g.length - 1] ? `${g[g.length - 1]} ${y}` : y;
        i.measureText(T).width > C.width && g[g.length - 1]
          ? g.push(y)
          : (g[g.length - 1] = T);
      }
      g.forEach((y, T) =>
        u(y, C.left, C.top + parseFloat(m.paddingTop) + T * x[2], x)
      ),
        (i.fillStyle = "rgba(10,28,32,.4)");
      for (let y = 0; y < C.width; y += 4)
        i.fillRect(C.left - n.left + y, C.bottom - n.top - 2, 2, 2);
    });
  let d = l(".set", t).getBoundingClientRect();
  (i.fillStyle = "rgba(10,28,32,.16)"),
    i.fillRect(d.left - n.left, d.top - n.top, d.width, 1);
  let c = l(".go", t),
    f = c.getBoundingClientRect(),
    $ = f.left - n.left,
    I = f.top - n.top;
  (i.fillStyle = "#0A1C20"),
    i.beginPath(),
    i.moveTo($ + 14, I),
    i.arcTo($ + f.width, I, $ + f.width, I + f.height, 14),
    i.arcTo($ + f.width, I + f.height, $, I + f.height, 14),
    i.arcTo($, I + f.height, $, I, 14),
    i.arcTo($, I, $ + f.width, I, 14),
    i.fill();
  let M = r(c);
  return (
    (M[1] = "#fff"),
    u(
      c.textContent,
      f.left + f.width / 2,
      f.top + f.height / 2 - M[2] / 2,
      M,
      !0
    ),
    o
  );
}
function oe() {
  let t = l("#proof");
  if (
    !t.dataset.laid &&
    ((t.dataset.laid = "1"),
    (t.innerHTML = ae(!1)),
    (t.style.visibility = "hidden"),
    (t.hidden = !1),
    (a.slip = ie(t, Ae).f),
    !!a.stage)
  )
    try {
      let n = a.slip.getBoundingClientRect();
      a.stage.folder.setSlip(n.height / n.width, Te(a.slip));
    } catch (n) {
      console.warn(n);
    }
}
function ie(t, n) {
  let e = l("form", t),
    o = e.elements.name,
    i = e.elements.college,
    isWin = e.classList.contains("inscreen"),
    s = isWin
      ? 28
      : innerWidth >= 760 && innerWidth / innerHeight > 0.95
      ? innerHeight < 760
        ? 58
        : 66
      : Math.min(58, Math.round(innerWidth * 0.15)),
    r = [];
  for (let d = s; d >= (isWin ? 18 : 42); d -= 2) r.push([d, 1]);
  for (let d = Math.min(s, isWin ? 22 : 54); d >= (isWin ? 14 : 24); d -= 2) r.push([d, 2]);
  r.push([isWin ? 14 : 24, 4]);
  let u = () => {
    Xt(o, r),
      Xt(
        i,
        isWin
          ? [
              [10.5, 1],
              [10, 1],
              [10.5, 2],
              [10, 2],
            ]
          : [
              [20, 1],
              [19, 1],
              [20, 2],
              [18, 2],
              [17, 3],
              [16, 5],
            ]
      );
  };
  u(), document.fonts && document.fonts.ready && document.fonts.ready.then(u);
  let p = (d, c) => {
    let f = d.closest(".field");
    f.classList.toggle("bad", !!c), (l(".er", f).textContent = c || "");
  };
  for (let d of [o, i])
    d.addEventListener("input", () => {
      /\n/.test(d.value) && (d.value = d.value.replace(/\s*\n\s*/g, " ")),
        p(d, ""),
        u();
    }),
      d.addEventListener("keydown", (c) => {
        c.key === "Enter" && (c.preventDefault(), d.blur());
      });
  return (
    e.querySelectorAll(".ed").forEach((d, c) => {
      d.onclick = () => {
        let f = [o, i][c];
        f.focus(), f.setSelectionRange(f.value.length, f.value.length);
      };
    }),
    e.addEventListener("submit", (d) => {
      d.preventDefault();
      let c = xe(o.value, i.value);
      if ((p(o, c.out.name), p(i, c.out.college), c.out.name)) return o.focus();
      if (c.out.college) return i.focus();
      o.blur(), i.blur(), n(c.n, c.c);
    }),
    { f: e, fit: u }
  );
}
function fitScreenSlip() {
  let n = a.slip;
  if (!n || !n.classList.contains("inscreen") || !a.stage || !a.stage.screenRect) return;
  let sr = a.stage.screenRect();
  if (sr && sr.width >= 380 && sr.height >= 200) {
    n.dataset.docked = "1";
    n.style.position = "fixed";
    n.style.left = `${Math.round(sr.left)}px`;
    n.style.top = `${Math.round(sr.top)}px`;
    n.style.width = `${Math.round(sr.width)}px`;
    n.style.height = `${Math.round(sr.height)}px`;
    n.style.maxWidth = "none";
    n.style.margin = "0";
  } else {
    delete n.dataset.docked;
    n.style.position = "";
    n.style.left = "";
    n.style.top = "";
    n.style.width = "";
    n.style.height = "";
    n.style.maxWidth = "";
    n.style.margin = "";
  }
}
function se() {
  let t = l("#proof");
  if (v.dataset.at === "proof") return;
  oe(), (t.style.visibility = ""), D("proof");
  let n = a.slip;
  fitScreenSlip();
  U("INSYRAA studio intro is open on screen.");
  A.paper();
  setTimeout(Se, 1250);
  if (a.stage && !Q) {
    a.stage.hideSlip();
    n.animate(
      [
        { opacity: 0, transform: "scale(0.92)" },
        { opacity: 1, transform: "scale(1)" },
      ],
      {
        duration: 480,
        easing: "cubic-bezier(.22,1,.36,1)",
        fill: "backwards",
      }
    );
  } else
    n.animate(
      [
        { opacity: 0, transform: "translateY(20px)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: Q ? 1 : 400, easing: "cubic-bezier(.22,1,.36,1)" }
    );
}
async function Se() {
  if ((await a.artReady.catch(() => null), !a.art)) return;
  let t = () =>
      v.dataset.at === "proof" &&
      !(
        document.activeElement && document.activeElement.tagName === "TEXTAREA"
      ),
    n = { ...a.data };
  for (let e = 0; e < 40 && !t(); e++) {
    if (v.dataset.at !== "proof") return;
    await P(500);
  }
  a.stage && !a.lost && (await a.stage.early(a.art, n, a.site).catch(() => {})),
    await P(160),
    v.dataset.at === "proof" && ue(n);
}
async function Ae(t, n) {
  let e = l("#proof form");
  if (e.dataset.busy) return;
  (e.dataset.busy = "1"),
    (l(".go", e).textContent = "Stamping"),
    B(),
    A.tap(),
    W(12),
    (a.data.name !== t || a.data.college !== n) &&
      ((a.data.name = t), (a.data.college = n), de());
  let o = performance.now();
  if (
    ((a.saving = vt(b, t, n).catch((s) => {
      a.unsaved = s;
    })),
    await a.artReady
      .catch(() => ((a.artReady = Tt()), a.artReady))
      .catch(() => null),
    !a.art)
  ) {
    delete e.dataset.busy,
      (l(".go", e).textContent = "Try again"),
      E("That didn’t load. Check your internet and try again.");
    return;
  }
  if ((await P(Math.max(0, 90 - (performance.now() - o))), !a.stage || a.lost))
    return Jt(e), D("making"), await P(420), (l("#proof").hidden = !0), ct(!1);
  ft(),
    a.stage.warm(a.art, a.data, a.site),
    await P(30),
    Jt(e),
    D("making"),
    U("Crafting your INSYRAA intro card.");
  let i = l("#making");
  if (((i.hidden = !1), (l("#skip").onclick = Zt), Q))
    return await P(200), (l("#proof").hidden = !0), Zt();
  a.stage.toPress(), await P(600), (l("#proof").hidden = !0);
}
function Jt(t) {
  A.paper(),
    t.animate(
      [
        { transform: "none" },
        { transform: "translate(6vw, -118vh) rotate(7deg)" },
      ],
      {
        duration: Q ? 1 : 620,
        easing: "cubic-bezier(.6,-.05,.75,.4)",
        fill: "forwards",
      }
    );
}
function Zt() {
  v.dataset.at === "making" &&
    (S(b, "skip"),
    (l("#press").hidden = !0),
    delete v.dataset.seal,
    a.stage.showFinished());
}
function Ie() {
  let t = l("#press");
  (t.hidden = !1), (v.dataset.seal = "1"), U("One thing left. Press the seal.");
  let n = a.stage.press,
    e = () => {
      if (t.hidden) return;
      let i = n.sealOnScreen();
      t.style.setProperty("--px", `${i.x}px`),
        t.style.setProperty("--py", `${i.y}px`),
        t.style.setProperty("--pr", `${i.r * 2}px`),
        requestAnimationFrame(e);
    };
  e();
  let o = () => {
    B(),
      n.pressSeal() &&
        (S(b, "seal"), (t.hidden = !0), (v.dataset.seal = "done"));
  };
  (t.onpointerdown = (i) => {
    i.preventDefault(), o();
  }),
    (t.onclick = o),
    t.focus({ preventScroll: !0 });
}
function ft() {
  let t = l("#yours"),
    n = t.hidden;
  (t.hidden = !1), (t.style.visibility = "hidden"), l(".slot", t) || It();
  let e = l(".slot", t).getBoundingClientRect();
  (t.style.visibility = ""), (t.hidden = n);
  let o = { x: e.left, y: e.top + scrollY, w: e.width, h: e.height };
  return a.stage && a.stage.setFrame(o), o;
}
function It() {
  let t = a.data.name && a.data.name.toUpperCase() !== "INSYRAA" ? `Welcome, ${V(a.data.name)}.` : "Meet INSYRAA.";
  l("#yours").innerHTML = `<img class="brand" src="${G(
    "wordmark.webp"
  )}" alt="INSYRAA" width="640" height="118"><div class="slot"></div>${
    a.stage && !a.lost
      ? `<button type="button" class="seebig" data-do="big">See it full screen${R.big}</button>`
      : ""
  }
    <div class="col"><h1>${lt(t)}</h1><p class="lead">An independent freelance company turning ambitious ideas into exceptional websites, custom software, product design, and AI automation.</p>
      <div class="acts"><button type="button" class="go main" data-do="visit"><span>Start a project at insyraa.com</span>${
        R.out
      }</button><button type="button" class="row" data-do="email"><span>Email insyraatech@gmail.com</span>${
    R.out
  }</button><button type="button" class="row" data-do="whatsapp"><span>WhatsApp · +91 96267 35840</span>${
    R.out
  }</button><button type="button" class="row" data-do="instagram"><span>Instagram · @insyraa_tech</span>${
    R.out
  }</button><button type="button" class="row" data-do="download"><span>${
    L ? "Save intro card" : "Download intro card"
  }</span>${
    R.save
  }</button></div>
      <section class="cap" aria-labelledby="cap-h"><h2 id="cap-h">Share INSYRAA</h2><textarea id="cap" aria-label="INSYRAA company intro blurb. You can edit or copy it." spellcheck="false"></textarea><div class="pair"><button type="button" class="go" data-do="another">${
        R.other
      }<span>Another pitch</span></button><button type="button" class="go solid" data-do="copy"><span>Copy pitch</span></button></div></section>
      ${
        a.stage
          ? `<button type="button" class="go replay" data-do="replay">${R.again}<span>Replay the intro</span></button>`
          : ""
      }
      <div class="small"><button type="button" class="link" data-do="fix">Personalize with your name or brand</button><p>Tamil Nadu, India · <a class="link" href="tel:+919626735840">+91 96267 35840</a> · <a class="link" href="mailto:insyraatech@gmail.com">insyraatech@gmail.com</a></p></div></div>`;
  let n = l("#cap");
  re(),
    n.addEventListener("input", () => {
      (a.typed = !0), tt(n);
    }),
    (l("#yours").onclick = Me);
}
var tt = (t) => {
  (t.style.height = "auto"), (t.style.height = `${t.scrollHeight}px`);
};
function re() {
  let t = l("#cap");
  (t.value = At.post(a.data)), (a.typed = !1), l("#yours").hidden || tt(t);
}
async function ct(t) {
  let n = l("#yours");
  It(),
    (n.hidden = !1),
    delete v.dataset.seal,
    (l("#making").hidden = !0),
    (l("#folder").hidden = !0),
    (l("#proof").hidden = !0),
    ft(),
    D("yours"),
    scrollTo(0, 0),
    tt(l("#cap")),
    U(`Welcome to INSYRAA.`),
    t &&
      a.stage &&
      (a.stage.warm(a.art, a.data, a.site),
      a.stage.showFinished(),
      a.stage.press.tween(0.5, 1.7, (o) => a.stage.press.glint(o)));
  let e = l(".slot", n);
  (!a.stage || a.lost) && e.classList.add("flat"),
    a.canvas && (a.canvas.style.touchAction = ""),
    ce(e),
    setTimeout(dt, t ? 350 : a.fileNow ? 60 : 2600),
    ot().then((o) => {
      (a.can =
        o && a.stage && a.wordmark
          ? {
              ...o,
              ...(a.stage.light && o.w > 720
                ? { w: 720, codec: "avc1.42e01f" }
                : {}),
            }
          : null),
        me();
    }),
    a.stage && !a.lost && setTimeout(() => a.stage.sharp(), t ? 0 : 3400);
}
function le() {
  if (!a.stage || a.lost || l("#big")) return;
  S(b, "fullscreen"), scrollTo(0, 0), (v.dataset.big = "1"), a.stage.zoom(!0);
  let t = document.createElement("button");
  (t.type = "button"),
    (t.id = "big"),
    t.setAttribute("aria-label", "Back to sharing"),
    v.appendChild(t),
    t.focus({ preventScroll: !0 });
  let n = a.stage;
  (t.onpointermove = (i) => {
    i.pointerType !== "mouse" &&
      n.finger_(i.clientX, i.clientY, innerWidth, innerHeight);
  }),
    (t.onpointerup = t.onpointercancel = () => n.letGo());
  let e = () => {
      removeEventListener("keydown", o),
        delete v.dataset.big,
        n.zoom(!1),
        t.remove();
    },
    o = (i) => {
      i.key === "Escape" && e();
    };
  addEventListener("keydown", o), (t.onclick = e);
}
function ce(t) {
  let n = a.stage;
  if (!n) return;
  let e = null;
  (t.onpointerdown = (o) => {
    e = [o.clientX, o.clientY, Date.now()];
  }),
    (t.onclick = (o) => {
      e &&
        Math.hypot(o.clientX - e[0], o.clientY - e[1]) < 8 &&
        Date.now() - e[2] < 450 &&
        le();
    }),
    (t.onpointermove = (o) => {
      if (o.pointerType === "mouse") return;
      let i = t.getBoundingClientRect();
      n.finger_(o.clientX - i.left, o.clientY - i.top, i.width, i.height);
    }),
    (t.onpointerup =
      t.onpointercancel =
      t.onpointerleave =
        (o) => {
          o.pointerType !== "mouse" && n.letGo();
        });
}
var de = () => {
  (a.file = a.fileNow = a.story = a.storyNow = null), fe();
};
function ue(t = a.data) {
  if (!a.file) {
    let n = (a.file = Yt(a.art, { ...t }).then(
      (e) => (a.file === n && (a.fileNow = e), e)
    ));
    n.catch(() => {
      a.file === n && (a.file = null);
    });
  }
  if (!a.story) {
    let n = (a.story = a.file
      .then(() => P(260))
      .then(() => Ht(a.art, { ...t }))
      .then((e) => (a.story === n && (a.storyNow = e), e)));
    n.catch(() => {
      a.story === n && (a.story = null);
    });
  }
  return a.file;
}
function dt() {
  let t = ue();
  return (
    t
      .then((n) => {
        let e = l(".slot");
        if (!e || a.fileNow !== n) return;
        let o = l("img", e);
        o || ((o = new Image()), (o.draggable = !1), e.appendChild(o)),
          (o.alt = `INSYRAA Studio Introduction card — ${a.data.name}, ${a.data.college}`),
          (o.src = URL.createObjectURL(n));
      })
      .catch(() => {}),
    t
  );
}
function E(t) {
  let n = l(".toast");
  n && n.remove();
  let e = document.createElement("p");
  (e.className = "toast"),
    (e.textContent = t),
    v.appendChild(e),
    U(t),
    setTimeout(() => e.remove(), 2600);
}
function ht(t, n, e = null) {
  let o = !e;
  return (
    o &&
      ((e = document.createElement("dialog")),
      (e.className = "sheet"),
      v.appendChild(e),
      e.addEventListener("close", () => e.remove()),
      e.addEventListener("click", (i) => {
        i.target === e && e.close();
      })),
    (e.innerHTML = `<button type="button" class="x" aria-label="Close">${R.x}</button><div class="in">${t}</div>`),
    (l(".x", e).onclick = () => e.close()),
    n(e),
    o
      ? e.showModal()
      : ((e.scrollTop = 0),
        l(".in", e).animate(
          [
            { opacity: 0, transform: "translateX(28px)" },
            { opacity: 1, transform: "none" },
          ],
          { duration: Q ? 1 : 380, easing: "cubic-bezier(.22,1,.36,1)" }
        )),
    e
  );
}
var Qt = (t) =>
    `https://www.linkedin.com/feed/?shareActive=true&text=${encodeURIComponent(
      t
    )}`,
  pe = (t) => (a.typed ? l("#cap").value : At[t](a.data)),
  ut = (t) => window.open(t, "_blank", "noopener");
async function Me(t) {
  let n = t.target.closest("[data-do]");
  if (!n) return;
  let e = n.dataset.do,
    o = l("#cap");
  if (e === "another") {
    At.next(),
      re(),
      o.animate(
        [
          { opacity: 0.1, transform: "translateY(8px)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 320, easing: "cubic-bezier(.22,1,.36,1)" }
      ),
      S(b, "another");
    return;
  }
  if (e === "copy") {
    E(
      (await N(o.value))
        ? "Pitch copied"
        : "Press and hold the caption to copy it"
    ),
      S(b, "caption");
    return;
  }
  if (e === "big") return le();
  if (e === "replay") {
    S(b, "replay"),
      setTimeout(() => {
        location.href = `${location.pathname}?again`;
      }, 60);
    return;
  }
  if (e === "fix") return Pe();
  if (e === "visit") {
    S(b, "visit"), ut("https://insyraa.com/");
    return;
  }
  if (e === "email") {
    S(b, "email"), (location.href = "mailto:insyraatech@gmail.com?subject=Project%20Enquiry%20%E2%80%94%20INSYRAA");
    return;
  }
  if (e === "whatsapp") {
    S(b, "whatsapp"), ut("https://wa.me/919626735840?text=" + encodeURIComponent("Hi INSYRAA, I'd love to discuss a project."));
    return;
  }
  if (e === "instagram") {
    S(b, "instagram"), ut("https://www.instagram.com/insyraa_tech/");
    return;
  }
  if (e === "profile") {
    S(b, "profile"), ut(_t(a.data));
    return;
  }
  let i = a.fileNow || ((n.disabled = !0), await dt().catch(() => null));
  if (((n.disabled = !1), !i))
    return E("The picture didn’t load. Try once more.");
  if (e === "linkedin") return Le(i);
  let s =
    e === "download"
      ? i
      : a.storyNow ||
        ((n.disabled = !0),
        await (a.story || (dt(), a.story)).catch(() => null));
  if (((n.disabled = !1), !s))
    return E("The picture didn’t load. Try once more.");
  S(b, e), Re(e, i, s);
}
function Le(t) {
  let n = L && H(t),
    e = l("#cap").value;
  ht(
    n
      ? '<h2>Post it on LinkedIn</h2><ol><li>Tap the button. We copy your caption for you.</li><li>Pick LinkedIn from the list.</li><li>Paste the caption, tag @insyraa_tech, and post.</li></ol><button type="button" class="go" autofocus>Copy caption and pick LinkedIn</button>'
      : `<h2>Post it on LinkedIn</h2><ol><li>Tap the button. The picture saves${
          L ? " to your phone" : " to your computer"
        } and we copy your caption.</li><li>LinkedIn opens. Add the picture you just saved${
          L ? "" : ", and check that your caption is there"
        }.</li><li>Tag @insyraa_tech and post.</li></ol><button type="button" class="go" autofocus>Save picture and open LinkedIn</button>`,
    (o) => {
      l(".go", o).onclick = async () => {
        if ((S(b, "linkedin"), n)) {
          N(e);
          let i = await z(t, e);
          i === "sent" ? o.close() : i === "no" && (_(t), ut(Qt(e)));
          return;
        }
        N(e), _(t), ut(Qt(e)), o.close(), E("Picture saved, caption copied");
      };
    }
  );
}
var Ee = {
    instagram: {
      h: "What do you want to post?",
      video: "For Reels and stories",
      still: "One picture for your story",
    },
    whatsapp: {
      h: "What do you want to send?",
      video: "For your status or a chat",
      still: "One picture for your status",
    },
    download: {
      h: "What do you want to save?",
      video: "With sound, ready to post",
      still: "The full size picture",
    },
  },
  k = null,
  pt = 0;
function fe() {
  clearTimeout(pt), k && k.stop(), (k = null);
}
async function Mt(t = !1) {
  if ((clearTimeout(pt), k && !k.failed)) return k.go(t), k;
  let { Maker: n } = await import("./chunks/video-KZVPJ7LB.js");
  if (k && !k.failed) return k.go(t), k;
  let e = (k = new n({
    art: a.art,
    wordmark: a.wordmark,
    data: { ...a.data },
    site: a.site,
    can: a.can,
    name: nt(a.data),
    quiet: t,
  }));
  return (
    e.done.then(
      () => S(b, "video"),
      (o) => {
        (e.failed = !0),
          o.hopeless && (a.can = null),
          e.stopped || (console.warn(o), S(b, "video_failed"));
      }
    ),
    e
  );
}
var he =
    (navigator.deviceMemory || 0) >= 4 &&
    !(navigator.connection && navigator.connection.saveData),
  te = 0;
function me() {
  clearTimeout(te),
    he &&
      a.can &&
      (te = setTimeout(() => {
        !k &&
          v.dataset.at === "yours" &&
          !a.lost &&
          !a.stage.light &&
          Mt(!0).catch(() => {});
      }, 5200));
}
var Z = () => {
  if (!(!k || k.file)) {
    if ((clearTimeout(pt), he && !a.stage.light)) {
      k.go(!0);
      return;
    }
    k.hold(),
      (pt = setTimeout(() => {
        k && k.held && !k.file && fe();
      }, 9e4));
  }
};
async function Re(t, n, e) {
  if ((a.can === void 0 && (a.can = await ot()), !a.can)) return rt(t, n, e);
  let o = Ee[t],
    i = URL.createObjectURL(t === "download" ? n : e),
    s = !1;
  ht(
    `<h2>${
      o.h
    }</h2><div class="pick"><button type="button" data-is="video" autofocus><span class="pic"><i class="pl">${
      R.play
    }</i></span><b>Unboxing video</b><small>${
      o.video
    }</small></button><button type="button" data-is="still"><span class="pic ${
      t === "download" ? "wide" : ""
    }"><img src="${i}" alt=""></span><b>Just the intro card</b><small>${
      o.still
    }</small></button></div>`,
    (r) => {
      r.addEventListener("close", () => {
        URL.revokeObjectURL(i), s || Z();
      });
      let u = l(".pic", r);
      setTimeout(() => {
        r.open &&
          !s &&
          Mt()
            .then((p) => {
              r.open && !s ? Lt(u, p) : s || Z();
            })
            .catch(() => {});
      }, 520),
        (l('[data-is="video"]', r).onclick = () => {
          (s = !0), ge(t, r);
        }),
        (l('[data-is="still"]', r).onclick = () => {
          t === "instagram" ? (Z(), rt(t, n, e, r)) : (r.close(), rt(t, n, e));
        });
    }
  );
}
function Lt(t, n, e) {
  if ((t.classList.add("on"), !n.file)) {
    t.prepend(n.view),
      n.done
        .then(() => {
          t.isConnected && Lt(t, n, e);
        })
        .catch(() => {});
    return;
  }
  let o = document.createElement("video");
  if (
    ((o.muted = !0),
    (o.loop = !0),
    (o.autoplay = !0),
    (o.playsInline = !0),
    o.setAttribute("playsinline", ""),
    (n.url = n.url || URL.createObjectURL(n.file)),
    (o.src = n.url),
    o.addEventListener(
      "loadeddata",
      () => {
        t.querySelectorAll("canvas").forEach((i) => i.remove());
      },
      { once: !0 }
    ),
    o.addEventListener(
      "error",
      () => {
        o.remove();
        let i = l(".hear", t);
        i && i.remove();
      },
      { once: !0 }
    ),
    t.prepend(o),
    o.play().catch(() => {}),
    e)
  ) {
    let i = document.createElement("button");
    (i.type = "button"),
      (i.className = "hear"),
      (i.textContent = "Play sound"),
      t.appendChild(i),
      (t.onclick = () => {
        (o.muted = !o.muted),
          o.muted || (o.currentTime = 0),
          (i.textContent = o.muted ? "Play sound" : "Sound off"),
          o.play().catch(() => {});
      });
  }
}
async function ge(t, n) {
  let e = { instagram: "Instagram", whatsapp: "WhatsApp" }[t],
    o = pe(t === "whatsapp" ? "chat" : "reel"),
    i = (
      L
        ? {
            instagram: [
              "Tap the button, pick Instagram, then Reels or story.",
              "Paste your caption. We copy it for you.",
              "Share insyraa.com with friends interested in building with INSYRAA.",
            ],
            whatsapp: [
              "Tap the button and pick WhatsApp.",
              "Choose My status, a group or a friend.",
              "Paste the message. Your invite is in it.",
            ],
            download: [
              "It saves with sound, in full quality.",
              "Post it whenever you like. Your captions stay on this page.",
            ],
          }
        : {
            instagram: [
              "Save the video. We copy your caption too.",
              "Post it on instagram.com, or send it to your phone first.",
              "Share insyraa.com with friends interested in building with INSYRAA.",
            ],
            whatsapp: [
              "Save the video. We copy the message too.",
              "Open WhatsApp and add it to your status, a group or a chat.",
              "Paste the message. Your invite is in it.",
            ],
            download: [
              "It saves with sound, in full quality.",
              "Post it whenever you like. Your captions stay on this page.",
            ],
          }
    )[t];
  ht(
    `<h2>Your unboxing video</h2><div class="two reel"><div class="pic"></div><ol>${i
      .map((s) => `<li>${s}</li>`)
      .join(
        ""
      )}</ol></div><button type="button" class="go film" disabled><i></i><span>Getting it ready</span></button>${
      t === "instagram"
        ? '<button type="button" class="alt" data-link>Copy my invite link</button>'
        : ""
    }`,
    async (s) => {
      let r = l(".film", s),
        u = l("span", r);
      s.addEventListener("close", Z);
      let p = l("[data-link]", s);
      p &&
        (p.onclick = async () => {
          (await N(J(a.data))) && (p.textContent = "Invite link copied");
        });
      let d;
      try {
        d = await Mt();
      } catch {
        d = null;
      }
      if (!s.open) return Z();
      let c = () => {
        let M = !a.can;
        if (
          ((u.textContent = M ? "Share the intro card" : "Try again"),
          (r.disabled = !1),
          r.style.setProperty("--at", 0),
          r.classList.add("is-ready"),
          (r.onclick = () => {
            if (!M) return ge(t, s);
            t !== "instagram" && s.close(),
              rt(
                t,
                a.fileNow,
                a.storyNow || a.fileNow,
                t === "instagram" ? s : null
              );
          }),
          !l(".oh", s))
        ) {
          let h = document.createElement("p");
          (h.className = "oh"),
            (h.textContent = M
              ? "This device can’t make the video, but your intro card is ready."
              : "The video didn’t work this time. Try again, or share just the intro card."),
            r.before(h);
        }
      };
      if (!d) return c();
      Lt(l(".pic", s), d, !0);
      let f = () => {
        !s.open ||
          d.file ||
          d.failed ||
          (r.style.setProperty("--at", d.at.toFixed(3)),
          (u.textContent =
            d.at > 0.005
              ? `Making your video, ${Math.round(d.at * 100)}%`
              : "Getting it ready"),
          requestAnimationFrame(f));
      };
      f();
      let $;
      try {
        $ = await d.done;
      } catch {
        s.open && c();
        return;
      }
      if (!s.open) return;
      let I = L && H($);
      (r.disabled = !1),
        r.classList.add("is-ready"),
        r.style.setProperty("--at", 1),
        (u.textContent = e
          ? I
            ? `Copy caption and pick ${e}`
            : "Copy caption and save video"
          : "Save video"),
        r.focus({ preventScroll: !0 }),
        U("Your video is ready."),
        (r.onclick = async () => {
          if ((S(b, `${t}_video`), e && N(o), I && (e || at))) {
            let M = await z($);
            if (M === "sent") {
              s.close(), e && E("Caption copied. Paste it with your post");
              return;
            }
            if (M === "closed") return;
          }
          _($),
            s.close(),
            E(
              e
                ? "Video saved, caption copied"
                : L
                ? "Video saved to your phone"
                : "Video saved to your downloads"
            );
        });
    },
    n
  );
}
async function rt(t, n, e, o) {
  if (t === "download") {
    if ((S(b, "download_certificate"), at && H(n) && (await z(n)) !== "no"))
      return;
    _(n), E(L ? "Saved to your phone" : "Saved to your downloads");
    return;
  }
  if (t === "whatsapp") {
    S(b, "whatsapp_certificate");
    let r = pe("chat");
    if ((N(r), L && H(e) && (await z(e, r)) !== "no")) return;
    _(e),
      ut(`https://wa.me/?text=${encodeURIComponent(r)}`),
      E("Picture saved. Add it to your status");
    return;
  }
  let i = L && H(e),
    s = URL.createObjectURL(e);
  ht(
    `<h2>Put it on your story</h2><div class="two"><div class="pic on"><img src="${s}" alt="Your story picture"></div><ol><li>${
      i
        ? "Tap the button, pick Instagram, then Story."
        : "Save this picture and add it to your story."
    }</li><li>Add a Link sticker and paste. Your invite link is already copied.</li><li>Place the sticker on the blue button.</li></ol></div><button type="button" class="go" autofocus>${
      i ? "Copy link and pick Instagram" : "Copy link and save picture"
    }</button>`,
    (r) => {
      (l(".go", r).onclick = async () => {
        if ((S(b, "instagram_certificate"), N(J(a.data)), i)) {
          let u = await z(e);
          if (u === "sent") {
            r.close();
            return;
          }
          if (u === "closed") return;
        }
        _(e), E("Picture saved, link copied");
      }),
        r.addEventListener("close", () => URL.revokeObjectURL(s));
    },
    o
  );
}
function Pe() {
  let t = document.createElement("dialog");
  (t.className = "fixer"),
    (t.innerHTML = ae(!0)),
    (t.style.cssText =
      "border:0;padding:16px;background:none;max-width:464px;width:100%;margin:auto;overflow:visible"),
    v.appendChild(t),
    t.addEventListener("close", () => t.remove()),
    t.addEventListener("click", (n) => {
      n.target === t && t.close();
    }),
    t.showModal(),
    ie(t, async (n, e) => {
      let o = l(".go", t);
      o.textContent = "Stamping";
      try {
        await vt(b, n, e);
      } catch (i) {
        o.textContent = "Print it again";
        let s = String(i.message || "");
        l(".un .er", t).textContent = /limit/.test(s)
          ? "You’ve changed it a few times already. Write to insyraatech@gmail.com and we’ll fix it."
          : "That didn’t save. Check your internet and try again.";
        return;
      }
      (a.data.name = n),
        (a.data.college = e),
        de(),
        t.close(),
        It(),
        (l("#yours").hidden = !1),
        ft(),
        a.stage && !a.lost
          ? (a.stage.again(a.data, a.site),
            a.stage.press.finish(),
            a.stage.press.tween(0.2, 1.7, (i) => a.stage.press.glint(i)),
            (a.stage.dirty = !0))
          : l(".slot").classList.add("flat"),
        tt(l("#cap")),
        ce(l(".slot")),
        dt(),
        me(),
        E("Card updated");
    });
}
function St(t) {
  let n = l("#oops");
  (n.innerHTML = `<img src="${G(
    "wordmark.webp"
  )}" alt="INSYRAA" width="640" height="118"><h1>${
    t === "net"
      ? "We couldn’t open the studio intro."
      : "This link doesn’t open the studio intro."
  }</h1><p>${
    t === "net"
      ? "INSYRAA is still here. Check your internet and try again."
      : 'Open it from the email we sent you, using the whole link. If it still doesn’t work, write to <a href="mailto:insyraatech@gmail.com">insyraatech@gmail.com</a> from the email you applied with.'
  }</p>${
    t === "net" ? '<button type="button" class="go">Try again</button>' : ""
  }`),
    (n.hidden = !1),
    D("oops");
  let e = l(".go", n);
  e && (e.onclick = () => location.reload());
}
var ee = 0,
  xt = [innerWidth, innerHeight];
addEventListener("resize", () => {
  clearTimeout(ee),
    (ee = setTimeout(() => {
      let t =
        document.activeElement &&
        /TEXTAREA/.test(document.activeElement.tagName);
      (innerWidth === xt[0] && (t || Math.abs(innerHeight - xt[1]) < 160)) ||
        ((xt = [innerWidth, innerHeight]),
        a.stage &&
          (a.stage.size(),
          (!l("#proof").hidden && fitScreenSlip()),
          (!l("#yours").hidden || a.stage.mode === "press") && ft()),
        l("#yours").hidden || tt(l("#cap")));
    }, 120));
});
be().catch((t) => {
  console.error(t), St("net");
});
export { q as drawCertificate, yt as inviteLink };
