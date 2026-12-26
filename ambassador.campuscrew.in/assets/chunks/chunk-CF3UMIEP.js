import {
  a as bn,
  b as Hn,
  d as wn,
  i as oc,
  j as cc,
  k as lc,
  l as hc,
  m as uc,
  n as dc,
} from "./chunk-MAHJP3QE.js";
var ih = 0,
  fc = 1,
  sh = 2;
var yl = 1,
  rh = 2,
  pn = 3,
  Un = 0,
  Re = 1,
  Ne = 2,
  Pn = 0,
  Ai = 1,
  pc = 2,
  mc = 3,
  gc = 4,
  Fo = 5,
  $n = 100,
  ah = 101,
  oh = 102,
  ch = 103,
  lh = 104,
  hh = 200,
  Oo = 201,
  uh = 202,
  dh = 203,
  da = 204,
  is = 205,
  fh = 206,
  ph = 207,
  mh = 208,
  gh = 209,
  _h = 210,
  xh = 211,
  vh = 212,
  yh = 213,
  Mh = 214,
  fa = 0,
  pa = 1,
  ma = 2,
  Pi = 3,
  ga = 4,
  _a = 5,
  xa = 6,
  va = 7,
  Ml = 0,
  Sh = 1,
  bh = 2,
  Ln = 0,
  wh = 1,
  Eh = 2,
  Th = 3,
  Ah = 4,
  Rh = 5,
  Ch = 6,
  Ih = 7;
var Sl = 300,
  Li = 301,
  Di = 302,
  ya = 303,
  Ma = 304,
  xr = 306,
  ss = 1e3,
  jn = 1001,
  Sa = 1002,
  ye = 1003,
  Ph = 1004;
var ys = 1005;
var we = 1006,
  Lr = 1007;
var $e = 1008;
var vn = 1009,
  bl = 1010,
  wl = 1011,
  rs = 1012,
  Bo = 1013,
  ti = 1014,
  gn = 1015,
  ps = 1016,
  zo = 1017,
  ko = 1018,
  Ui = 1020,
  El = 35902,
  Tl = 1021,
  Al = 1022,
  Fe = 1023,
  Rl = 1024,
  Cl = 1025,
  Ri = 1026,
  Ni = 1027,
  Il = 1028,
  Vo = 1029,
  Pl = 1030,
  Ho = 1031;
var Go = 1033,
  Xs = 33776,
  qs = 33777,
  Ys = 33778,
  Zs = 33779,
  ba = 35840,
  wa = 35841,
  Ea = 35842,
  Ta = 35843,
  Aa = 36196,
  Ra = 37492,
  Ca = 37496,
  Ia = 37808,
  Pa = 37809,
  La = 37810,
  Da = 37811,
  Ua = 37812,
  Na = 37813,
  Fa = 37814,
  Oa = 37815,
  Ba = 37816,
  za = 37817,
  ka = 37818,
  Va = 37819,
  Ha = 37820,
  Ga = 37821,
  Js = 36492,
  Wa = 36494,
  Xa = 36495,
  Ll = 36283,
  qa = 36284,
  Ya = 36285,
  Za = 36286;
var $s = 2300,
  Ja = 2301,
  Dr = 2302,
  _c = 2400,
  xc = 2401,
  vc = 2402;
var Lh = 3200,
  Dh = 3201;
var Dl = 0,
  Uh = 1,
  sn = "",
  he = "srgb",
  ki = "srgb-linear",
  vr = "linear",
  jt = "srgb";
var ui = 7680;
var yc = 519,
  Nh = 512,
  Fh = 513,
  Oh = 514,
  Ul = 515,
  Bh = 516,
  zh = 517,
  kh = 518,
  Vh = 519,
  Mc = 35044,
  Wo = 35048;
var Sc = "300 es",
  _n = 2e3,
  Ks = 2001,
  Nn = class {
    addEventListener(t, e) {
      this._listeners === void 0 && (this._listeners = {});
      let n = this._listeners;
      n[t] === void 0 && (n[t] = []), n[t].indexOf(e) === -1 && n[t].push(e);
    }
    hasEventListener(t, e) {
      if (this._listeners === void 0) return !1;
      let n = this._listeners;
      return n[t] !== void 0 && n[t].indexOf(e) !== -1;
    }
    removeEventListener(t, e) {
      if (this._listeners === void 0) return;
      let s = this._listeners[t];
      if (s !== void 0) {
        let r = s.indexOf(e);
        r !== -1 && s.splice(r, 1);
      }
    }
    dispatchEvent(t) {
      if (this._listeners === void 0) return;
      let n = this._listeners[t.type];
      if (n !== void 0) {
        t.target = this;
        let s = n.slice(0);
        for (let r = 0, a = s.length; r < a; r++) s[r].call(this, t);
        t.target = null;
      }
    }
  },
  _e = [
    "00",
    "01",
    "02",
    "03",
    "04",
    "05",
    "06",
    "07",
    "08",
    "09",
    "0a",
    "0b",
    "0c",
    "0d",
    "0e",
    "0f",
    "10",
    "11",
    "12",
    "13",
    "14",
    "15",
    "16",
    "17",
    "18",
    "19",
    "1a",
    "1b",
    "1c",
    "1d",
    "1e",
    "1f",
    "20",
    "21",
    "22",
    "23",
    "24",
    "25",
    "26",
    "27",
    "28",
    "29",
    "2a",
    "2b",
    "2c",
    "2d",
    "2e",
    "2f",
    "30",
    "31",
    "32",
    "33",
    "34",
    "35",
    "36",
    "37",
    "38",
    "39",
    "3a",
    "3b",
    "3c",
    "3d",
    "3e",
    "3f",
    "40",
    "41",
    "42",
    "43",
    "44",
    "45",
    "46",
    "47",
    "48",
    "49",
    "4a",
    "4b",
    "4c",
    "4d",
    "4e",
    "4f",
    "50",
    "51",
    "52",
    "53",
    "54",
    "55",
    "56",
    "57",
    "58",
    "59",
    "5a",
    "5b",
    "5c",
    "5d",
    "5e",
    "5f",
    "60",
    "61",
    "62",
    "63",
    "64",
    "65",
    "66",
    "67",
    "68",
    "69",
    "6a",
    "6b",
    "6c",
    "6d",
    "6e",
    "6f",
    "70",
    "71",
    "72",
    "73",
    "74",
    "75",
    "76",
    "77",
    "78",
    "79",
    "7a",
    "7b",
    "7c",
    "7d",
    "7e",
    "7f",
    "80",
    "81",
    "82",
    "83",
    "84",
    "85",
    "86",
    "87",
    "88",
    "89",
    "8a",
    "8b",
    "8c",
    "8d",
    "8e",
    "8f",
    "90",
    "91",
    "92",
    "93",
    "94",
    "95",
    "96",
    "97",
    "98",
    "99",
    "9a",
    "9b",
    "9c",
    "9d",
    "9e",
    "9f",
    "a0",
    "a1",
    "a2",
    "a3",
    "a4",
    "a5",
    "a6",
    "a7",
    "a8",
    "a9",
    "aa",
    "ab",
    "ac",
    "ad",
    "ae",
    "af",
    "b0",
    "b1",
    "b2",
    "b3",
    "b4",
    "b5",
    "b6",
    "b7",
    "b8",
    "b9",
    "ba",
    "bb",
    "bc",
    "bd",
    "be",
    "bf",
    "c0",
    "c1",
    "c2",
    "c3",
    "c4",
    "c5",
    "c6",
    "c7",
    "c8",
    "c9",
    "ca",
    "cb",
    "cc",
    "cd",
    "ce",
    "cf",
    "d0",
    "d1",
    "d2",
    "d3",
    "d4",
    "d5",
    "d6",
    "d7",
    "d8",
    "d9",
    "da",
    "db",
    "dc",
    "dd",
    "de",
    "df",
    "e0",
    "e1",
    "e2",
    "e3",
    "e4",
    "e5",
    "e6",
    "e7",
    "e8",
    "e9",
    "ea",
    "eb",
    "ec",
    "ed",
    "ee",
    "ef",
    "f0",
    "f1",
    "f2",
    "f3",
    "f4",
    "f5",
    "f6",
    "f7",
    "f8",
    "f9",
    "fa",
    "fb",
    "fc",
    "fd",
    "fe",
    "ff",
  ];
var Ur = Math.PI / 180,
  $a = 180 / Math.PI;
function Vi() {
  let i = (Math.random() * 4294967295) | 0,
    t = (Math.random() * 4294967295) | 0,
    e = (Math.random() * 4294967295) | 0,
    n = (Math.random() * 4294967295) | 0;
  return (
    _e[i & 255] +
    _e[(i >> 8) & 255] +
    _e[(i >> 16) & 255] +
    _e[(i >> 24) & 255] +
    "-" +
    _e[t & 255] +
    _e[(t >> 8) & 255] +
    "-" +
    _e[((t >> 16) & 15) | 64] +
    _e[(t >> 24) & 255] +
    "-" +
    _e[(e & 63) | 128] +
    _e[(e >> 8) & 255] +
    "-" +
    _e[(e >> 16) & 255] +
    _e[(e >> 24) & 255] +
    _e[n & 255] +
    _e[(n >> 8) & 255] +
    _e[(n >> 16) & 255] +
    _e[(n >> 24) & 255]
  ).toLowerCase();
}
function ve(i, t, e) {
  return Math.max(t, Math.min(e, i));
}
function Hh(i, t) {
  return ((i % t) + t) % t;
}
function Nr(i, t, e) {
  return (1 - e) * i + e * t;
}
function Yi(i, t) {
  switch (t.constructor) {
    case Float32Array:
      return i;
    case Uint32Array:
      return i / 4294967295;
    case Uint16Array:
      return i / 65535;
    case Uint8Array:
      return i / 255;
    case Int32Array:
      return Math.max(i / 2147483647, -1);
    case Int16Array:
      return Math.max(i / 32767, -1);
    case Int8Array:
      return Math.max(i / 127, -1);
    default:
      throw new Error("Invalid component type.");
  }
}
function Ae(i, t) {
  switch (t.constructor) {
    case Float32Array:
      return i;
    case Uint32Array:
      return Math.round(i * 4294967295);
    case Uint16Array:
      return Math.round(i * 65535);
    case Uint8Array:
      return Math.round(i * 255);
    case Int32Array:
      return Math.round(i * 2147483647);
    case Int16Array:
      return Math.round(i * 32767);
    case Int8Array:
      return Math.round(i * 127);
    default:
      throw new Error("Invalid component type.");
  }
}
var et = class i {
    constructor(t = 0, e = 0) {
      (i.prototype.isVector2 = !0), (this.x = t), (this.y = e);
    }
    get width() {
      return this.x;
    }
    set width(t) {
      this.x = t;
    }
    get height() {
      return this.y;
    }
    set height(t) {
      this.y = t;
    }
    set(t, e) {
      return (this.x = t), (this.y = e), this;
    }
    setScalar(t) {
      return (this.x = t), (this.y = t), this;
    }
    setX(t) {
      return (this.x = t), this;
    }
    setY(t) {
      return (this.y = t), this;
    }
    setComponent(t, e) {
      switch (t) {
        case 0:
          this.x = e;
          break;
        case 1:
          this.y = e;
          break;
        default:
          throw new Error("index is out of range: " + t);
      }
      return this;
    }
    getComponent(t) {
      switch (t) {
        case 0:
          return this.x;
        case 1:
          return this.y;
        default:
          throw new Error("index is out of range: " + t);
      }
    }
    clone() {
      return new this.constructor(this.x, this.y);
    }
    copy(t) {
      return (this.x = t.x), (this.y = t.y), this;
    }
    add(t) {
      return (this.x += t.x), (this.y += t.y), this;
    }
    addScalar(t) {
      return (this.x += t), (this.y += t), this;
    }
    addVectors(t, e) {
      return (this.x = t.x + e.x), (this.y = t.y + e.y), this;
    }
    addScaledVector(t, e) {
      return (this.x += t.x * e), (this.y += t.y * e), this;
    }
    sub(t) {
      return (this.x -= t.x), (this.y -= t.y), this;
    }
    subScalar(t) {
      return (this.x -= t), (this.y -= t), this;
    }
    subVectors(t, e) {
      return (this.x = t.x - e.x), (this.y = t.y - e.y), this;
    }
    multiply(t) {
      return (this.x *= t.x), (this.y *= t.y), this;
    }
    multiplyScalar(t) {
      return (this.x *= t), (this.y *= t), this;
    }
    divide(t) {
      return (this.x /= t.x), (this.y /= t.y), this;
    }
    divideScalar(t) {
      return this.multiplyScalar(1 / t);
    }
    applyMatrix3(t) {
      let e = this.x,
        n = this.y,
        s = t.elements;
      return (
        (this.x = s[0] * e + s[3] * n + s[6]),
        (this.y = s[1] * e + s[4] * n + s[7]),
        this
      );
    }
    min(t) {
      return (
        (this.x = Math.min(this.x, t.x)), (this.y = Math.min(this.y, t.y)), this
      );
    }
    max(t) {
      return (
        (this.x = Math.max(this.x, t.x)), (this.y = Math.max(this.y, t.y)), this
      );
    }
    clamp(t, e) {
      return (
        (this.x = Math.max(t.x, Math.min(e.x, this.x))),
        (this.y = Math.max(t.y, Math.min(e.y, this.y))),
        this
      );
    }
    clampScalar(t, e) {
      return (
        (this.x = Math.max(t, Math.min(e, this.x))),
        (this.y = Math.max(t, Math.min(e, this.y))),
        this
      );
    }
    clampLength(t, e) {
      let n = this.length();
      return this.divideScalar(n || 1).multiplyScalar(
        Math.max(t, Math.min(e, n))
      );
    }
    floor() {
      return (this.x = Math.floor(this.x)), (this.y = Math.floor(this.y)), this;
    }
    ceil() {
      return (this.x = Math.ceil(this.x)), (this.y = Math.ceil(this.y)), this;
    }
    round() {
      return (this.x = Math.round(this.x)), (this.y = Math.round(this.y)), this;
    }
    roundToZero() {
      return (this.x = Math.trunc(this.x)), (this.y = Math.trunc(this.y)), this;
    }
    negate() {
      return (this.x = -this.x), (this.y = -this.y), this;
    }
    dot(t) {
      return this.x * t.x + this.y * t.y;
    }
    cross(t) {
      return this.x * t.y - this.y * t.x;
    }
    lengthSq() {
      return this.x * this.x + this.y * this.y;
    }
    length() {
      return Math.sqrt(this.x * this.x + this.y * this.y);
    }
    manhattanLength() {
      return Math.abs(this.x) + Math.abs(this.y);
    }
    normalize() {
      return this.divideScalar(this.length() || 1);
    }
    angle() {
      return Math.atan2(-this.y, -this.x) + Math.PI;
    }
    angleTo(t) {
      let e = Math.sqrt(this.lengthSq() * t.lengthSq());
      if (e === 0) return Math.PI / 2;
      let n = this.dot(t) / e;
      return Math.acos(ve(n, -1, 1));
    }
    distanceTo(t) {
      return Math.sqrt(this.distanceToSquared(t));
    }
    distanceToSquared(t) {
      let e = this.x - t.x,
        n = this.y - t.y;
      return e * e + n * n;
    }
    manhattanDistanceTo(t) {
      return Math.abs(this.x - t.x) + Math.abs(this.y - t.y);
    }
    setLength(t) {
      return this.normalize().multiplyScalar(t);
    }
    lerp(t, e) {
      return (
        (this.x += (t.x - this.x) * e), (this.y += (t.y - this.y) * e), this
      );
    }
    lerpVectors(t, e, n) {
      return (
        (this.x = t.x + (e.x - t.x) * n), (this.y = t.y + (e.y - t.y) * n), this
      );
    }
    equals(t) {
      return t.x === this.x && t.y === this.y;
    }
    fromArray(t, e = 0) {
      return (this.x = t[e]), (this.y = t[e + 1]), this;
    }
    toArray(t = [], e = 0) {
      return (t[e] = this.x), (t[e + 1] = this.y), t;
    }
    fromBufferAttribute(t, e) {
      return (this.x = t.getX(e)), (this.y = t.getY(e)), this;
    }
    rotateAround(t, e) {
      let n = Math.cos(e),
        s = Math.sin(e),
        r = this.x - t.x,
        a = this.y - t.y;
      return (
        (this.x = r * n - a * s + t.x), (this.y = r * s + a * n + t.y), this
      );
    }
    random() {
      return (this.x = Math.random()), (this.y = Math.random()), this;
    }
    *[Symbol.iterator]() {
      yield this.x, yield this.y;
    }
  },
  Bt = class i {
    constructor(t, e, n, s, r, a, o, c, l) {
      (i.prototype.isMatrix3 = !0),
        (this.elements = [1, 0, 0, 0, 1, 0, 0, 0, 1]),
        t !== void 0 && this.set(t, e, n, s, r, a, o, c, l);
    }
    set(t, e, n, s, r, a, o, c, l) {
      let h = this.elements;
      return (
        (h[0] = t),
        (h[1] = s),
        (h[2] = o),
        (h[3] = e),
        (h[4] = r),
        (h[5] = c),
        (h[6] = n),
        (h[7] = a),
        (h[8] = l),
        this
      );
    }
    identity() {
      return this.set(1, 0, 0, 0, 1, 0, 0, 0, 1), this;
    }
    copy(t) {
      let e = this.elements,
        n = t.elements;
      return (
        (e[0] = n[0]),
        (e[1] = n[1]),
        (e[2] = n[2]),
        (e[3] = n[3]),
        (e[4] = n[4]),
        (e[5] = n[5]),
        (e[6] = n[6]),
        (e[7] = n[7]),
        (e[8] = n[8]),
        this
      );
    }
    extractBasis(t, e, n) {
      return (
        t.setFromMatrix3Column(this, 0),
        e.setFromMatrix3Column(this, 1),
        n.setFromMatrix3Column(this, 2),
        this
      );
    }
    setFromMatrix4(t) {
      let e = t.elements;
      return (
        this.set(e[0], e[4], e[8], e[1], e[5], e[9], e[2], e[6], e[10]), this
      );
    }
    multiply(t) {
      return this.multiplyMatrices(this, t);
    }
    premultiply(t) {
      return this.multiplyMatrices(t, this);
    }
    multiplyMatrices(t, e) {
      let n = t.elements,
        s = e.elements,
        r = this.elements,
        a = n[0],
        o = n[3],
        c = n[6],
        l = n[1],
        h = n[4],
        d = n[7],
        f = n[2],
        m = n[5],
        g = n[8],
        _ = s[0],
        p = s[3],
        u = s[6],
        b = s[1],
        v = s[4],
        y = s[7],
        L = s[2],
        A = s[5],
        R = s[8];
      return (
        (r[0] = a * _ + o * b + c * L),
        (r[3] = a * p + o * v + c * A),
        (r[6] = a * u + o * y + c * R),
        (r[1] = l * _ + h * b + d * L),
        (r[4] = l * p + h * v + d * A),
        (r[7] = l * u + h * y + d * R),
        (r[2] = f * _ + m * b + g * L),
        (r[5] = f * p + m * v + g * A),
        (r[8] = f * u + m * y + g * R),
        this
      );
    }
    multiplyScalar(t) {
      let e = this.elements;
      return (
        (e[0] *= t),
        (e[3] *= t),
        (e[6] *= t),
        (e[1] *= t),
        (e[4] *= t),
        (e[7] *= t),
        (e[2] *= t),
        (e[5] *= t),
        (e[8] *= t),
        this
      );
    }
    determinant() {
      let t = this.elements,
        e = t[0],
        n = t[1],
        s = t[2],
        r = t[3],
        a = t[4],
        o = t[5],
        c = t[6],
        l = t[7],
        h = t[8];
      return (
        e * a * h - e * o * l - n * r * h + n * o * c + s * r * l - s * a * c
      );
    }
    invert() {
      let t = this.elements,
        e = t[0],
        n = t[1],
        s = t[2],
        r = t[3],
        a = t[4],
        o = t[5],
        c = t[6],
        l = t[7],
        h = t[8],
        d = h * a - o * l,
        f = o * c - h * r,
        m = l * r - a * c,
        g = e * d + n * f + s * m;
      if (g === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
      let _ = 1 / g;
      return (
        (t[0] = d * _),
        (t[1] = (s * l - h * n) * _),
        (t[2] = (o * n - s * a) * _),
        (t[3] = f * _),
        (t[4] = (h * e - s * c) * _),
        (t[5] = (s * r - o * e) * _),
        (t[6] = m * _),
        (t[7] = (n * c - l * e) * _),
        (t[8] = (a * e - n * r) * _),
        this
      );
    }
    transpose() {
      let t,
        e = this.elements;
      return (
        (t = e[1]),
        (e[1] = e[3]),
        (e[3] = t),
        (t = e[2]),
        (e[2] = e[6]),
        (e[6] = t),
        (t = e[5]),
        (e[5] = e[7]),
        (e[7] = t),
        this
      );
    }
    getNormalMatrix(t) {
      return this.setFromMatrix4(t).invert().transpose();
    }
    transposeIntoArray(t) {
      let e = this.elements;
      return (
        (t[0] = e[0]),
        (t[1] = e[3]),
        (t[2] = e[6]),
        (t[3] = e[1]),
        (t[4] = e[4]),
        (t[5] = e[7]),
        (t[6] = e[2]),
        (t[7] = e[5]),
        (t[8] = e[8]),
        this
      );
    }
    setUvTransform(t, e, n, s, r, a, o) {
      let c = Math.cos(r),
        l = Math.sin(r);
      return (
        this.set(
          n * c,
          n * l,
          -n * (c * a + l * o) + a + t,
          -s * l,
          s * c,
          -s * (-l * a + c * o) + o + e,
          0,
          0,
          1
        ),
        this
      );
    }
    scale(t, e) {
      return this.premultiply(Fr.makeScale(t, e)), this;
    }
    rotate(t) {
      return this.premultiply(Fr.makeRotation(-t)), this;
    }
    translate(t, e) {
      return this.premultiply(Fr.makeTranslation(t, e)), this;
    }
    makeTranslation(t, e) {
      return (
        t.isVector2
          ? this.set(1, 0, t.x, 0, 1, t.y, 0, 0, 1)
          : this.set(1, 0, t, 0, 1, e, 0, 0, 1),
        this
      );
    }
    makeRotation(t) {
      let e = Math.cos(t),
        n = Math.sin(t);
      return this.set(e, -n, 0, n, e, 0, 0, 0, 1), this;
    }
    makeScale(t, e) {
      return this.set(t, 0, 0, 0, e, 0, 0, 0, 1), this;
    }
    equals(t) {
      let e = this.elements,
        n = t.elements;
      for (let s = 0; s < 9; s++) if (e[s] !== n[s]) return !1;
      return !0;
    }
    fromArray(t, e = 0) {
      for (let n = 0; n < 9; n++) this.elements[n] = t[n + e];
      return this;
    }
    toArray(t = [], e = 0) {
      let n = this.elements;
      return (
        (t[e] = n[0]),
        (t[e + 1] = n[1]),
        (t[e + 2] = n[2]),
        (t[e + 3] = n[3]),
        (t[e + 4] = n[4]),
        (t[e + 5] = n[5]),
        (t[e + 6] = n[6]),
        (t[e + 7] = n[7]),
        (t[e + 8] = n[8]),
        t
      );
    }
    clone() {
      return new this.constructor().fromArray(this.elements);
    }
  },
  Fr = new Bt();
function Nl(i) {
  for (let t = i.length - 1; t >= 0; --t) if (i[t] >= 65535) return !0;
  return !1;
}
function Qs(i) {
  return document.createElementNS("http://www.w3.org/1999/xhtml", i);
}
function Gh() {
  let i = Qs("canvas");
  return (i.style.display = "block"), i;
}
var bc = {};
function Qi(i) {
  i in bc || ((bc[i] = !0), console.warn(i));
}
function Wh(i, t, e) {
  return new Promise(function (n, s) {
    function r() {
      switch (i.clientWaitSync(t, i.SYNC_FLUSH_COMMANDS_BIT, 0)) {
        case i.WAIT_FAILED:
          s();
          break;
        case i.TIMEOUT_EXPIRED:
          setTimeout(r, e);
          break;
        default:
          n();
      }
    }
    setTimeout(r, e);
  });
}
function Xh(i) {
  let t = i.elements;
  (t[2] = 0.5 * t[2] + 0.5 * t[3]),
    (t[6] = 0.5 * t[6] + 0.5 * t[7]),
    (t[10] = 0.5 * t[10] + 0.5 * t[11]),
    (t[14] = 0.5 * t[14] + 0.5 * t[15]);
}
function qh(i) {
  let t = i.elements;
  t[11] === -1
    ? ((t[10] = -t[10] - 1), (t[14] = -t[14]))
    : ((t[10] = -t[10]), (t[14] = -t[14] + 1));
}
var Xt = {
  enabled: !0,
  workingColorSpace: ki,
  spaces: {},
  convert: function (i, t, e) {
    return (
      this.enabled === !1 ||
        t === e ||
        !t ||
        !e ||
        (this.spaces[t].transfer === jt &&
          ((i.r = xn(i.r)), (i.g = xn(i.g)), (i.b = xn(i.b))),
        this.spaces[t].primaries !== this.spaces[e].primaries &&
          (i.applyMatrix3(this.spaces[t].toXYZ),
          i.applyMatrix3(this.spaces[e].fromXYZ)),
        this.spaces[e].transfer === jt &&
          ((i.r = Ci(i.r)), (i.g = Ci(i.g)), (i.b = Ci(i.b)))),
      i
    );
  },
  fromWorkingColorSpace: function (i, t) {
    return this.convert(i, this.workingColorSpace, t);
  },
  toWorkingColorSpace: function (i, t) {
    return this.convert(i, t, this.workingColorSpace);
  },
  getPrimaries: function (i) {
    return this.spaces[i].primaries;
  },
  getTransfer: function (i) {
    return i === sn ? vr : this.spaces[i].transfer;
  },
  getLuminanceCoefficients: function (i, t = this.workingColorSpace) {
    return i.fromArray(this.spaces[t].luminanceCoefficients);
  },
  define: function (i) {
    Object.assign(this.spaces, i);
  },
  _getMatrix: function (i, t, e) {
    return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ);
  },
  _getDrawingBufferColorSpace: function (i) {
    return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace;
  },
  _getUnpackColorSpace: function (i = this.workingColorSpace) {
    return this.spaces[i].workingColorSpaceConfig.unpackColorSpace;
  },
};
function xn(i) {
  return i < 0.04045
    ? i * 0.0773993808
    : Math.pow(i * 0.9478672986 + 0.0521327014, 2.4);
}
function Ci(i) {
  return i < 0.0031308 ? i * 12.92 : 1.055 * Math.pow(i, 0.41666) - 0.055;
}
var wc = [0.64, 0.33, 0.3, 0.6, 0.15, 0.06],
  Ec = [0.2126, 0.7152, 0.0722],
  Tc = [0.3127, 0.329],
  Ac = new Bt().set(
    0.4123908,
    0.3575843,
    0.1804808,
    0.212639,
    0.7151687,
    0.0721923,
    0.0193308,
    0.1191948,
    0.9505322
  ),
  Rc = new Bt().set(
    3.2409699,
    -1.5373832,
    -0.4986108,
    -0.9692436,
    1.8759675,
    0.0415551,
    0.0556301,
    -0.203977,
    1.0569715
  );
Xt.define({
  [ki]: {
    primaries: wc,
    whitePoint: Tc,
    transfer: vr,
    toXYZ: Ac,
    fromXYZ: Rc,
    luminanceCoefficients: Ec,
    workingColorSpaceConfig: { unpackColorSpace: he },
    outputColorSpaceConfig: { drawingBufferColorSpace: he },
  },
  [he]: {
    primaries: wc,
    whitePoint: Tc,
    transfer: jt,
    toXYZ: Ac,
    fromXYZ: Rc,
    luminanceCoefficients: Ec,
    outputColorSpaceConfig: { drawingBufferColorSpace: he },
  },
});
var di,
  Ka = class {
    static getDataURL(t) {
      if (/^data:/i.test(t.src) || typeof HTMLCanvasElement > "u") return t.src;
      let e;
      if (t instanceof HTMLCanvasElement) e = t;
      else {
        di === void 0 && (di = Qs("canvas")),
          (di.width = t.width),
          (di.height = t.height);
        let n = di.getContext("2d");
        t instanceof ImageData
          ? n.putImageData(t, 0, 0)
          : n.drawImage(t, 0, 0, t.width, t.height),
          (e = di);
      }
      return e.width > 2048 || e.height > 2048
        ? (console.warn(
            "THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",
            t
          ),
          e.toDataURL("image/jpeg", 0.6))
        : e.toDataURL("image/png");
    }
    static sRGBToLinear(t) {
      if (
        (typeof HTMLImageElement < "u" && t instanceof HTMLImageElement) ||
        (typeof HTMLCanvasElement < "u" && t instanceof HTMLCanvasElement) ||
        (typeof ImageBitmap < "u" && t instanceof ImageBitmap)
      ) {
        let e = Qs("canvas");
        (e.width = t.width), (e.height = t.height);
        let n = e.getContext("2d");
        n.drawImage(t, 0, 0, t.width, t.height);
        let s = n.getImageData(0, 0, t.width, t.height),
          r = s.data;
        for (let a = 0; a < r.length; a++) r[a] = xn(r[a] / 255) * 255;
        return n.putImageData(s, 0, 0), e;
      } else if (t.data) {
        let e = t.data.slice(0);
        for (let n = 0; n < e.length; n++)
          e instanceof Uint8Array || e instanceof Uint8ClampedArray
            ? (e[n] = Math.floor(xn(e[n] / 255) * 255))
            : (e[n] = xn(e[n]));
        return { data: e, width: t.width, height: t.height };
      } else
        return (
          console.warn(
            "THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."
          ),
          t
        );
    }
  },
  Yh = 0,
  js = class {
    constructor(t = null) {
      (this.isSource = !0),
        Object.defineProperty(this, "id", { value: Yh++ }),
        (this.uuid = Vi()),
        (this.data = t),
        (this.dataReady = !0),
        (this.version = 0);
    }
    set needsUpdate(t) {
      t === !0 && this.version++;
    }
    toJSON(t) {
      let e = t === void 0 || typeof t == "string";
      if (!e && t.images[this.uuid] !== void 0) return t.images[this.uuid];
      let n = { uuid: this.uuid, url: "" },
        s = this.data;
      if (s !== null) {
        let r;
        if (Array.isArray(s)) {
          r = [];
          for (let a = 0, o = s.length; a < o; a++)
            s[a].isDataTexture ? r.push(Or(s[a].image)) : r.push(Or(s[a]));
        } else r = Or(s);
        n.url = r;
      }
      return e || (t.images[this.uuid] = n), n;
    }
  };
function Or(i) {
  return (typeof HTMLImageElement < "u" && i instanceof HTMLImageElement) ||
    (typeof HTMLCanvasElement < "u" && i instanceof HTMLCanvasElement) ||
    (typeof ImageBitmap < "u" && i instanceof ImageBitmap)
    ? Ka.getDataURL(i)
    : i.data
    ? {
        data: Array.from(i.data),
        width: i.width,
        height: i.height,
        type: i.data.constructor.name,
      }
    : (console.warn("THREE.Texture: Unable to serialize Texture."), {});
}
var Zh = 0,
  Ie = class i extends Nn {
    constructor(
      t = i.DEFAULT_IMAGE,
      e = i.DEFAULT_MAPPING,
      n = jn,
      s = jn,
      r = we,
      a = $e,
      o = Fe,
      c = vn,
      l = i.DEFAULT_ANISOTROPY,
      h = sn
    ) {
      super(),
        (this.isTexture = !0),
        Object.defineProperty(this, "id", { value: Zh++ }),
        (this.uuid = Vi()),
        (this.name = ""),
        (this.source = new js(t)),
        (this.mipmaps = []),
        (this.mapping = e),
        (this.channel = 0),
        (this.wrapS = n),
        (this.wrapT = s),
        (this.magFilter = r),
        (this.minFilter = a),
        (this.anisotropy = l),
        (this.format = o),
        (this.internalFormat = null),
        (this.type = c),
        (this.offset = new et(0, 0)),
        (this.repeat = new et(1, 1)),
        (this.center = new et(0, 0)),
        (this.rotation = 0),
        (this.matrixAutoUpdate = !0),
        (this.matrix = new Bt()),
        (this.generateMipmaps = !0),
        (this.premultiplyAlpha = !1),
        (this.flipY = !0),
        (this.unpackAlignment = 4),
        (this.colorSpace = h),
        (this.userData = {}),
        (this.version = 0),
        (this.onUpdate = null),
        (this.isRenderTargetTexture = !1),
        (this.pmremVersion = 0);
    }
    get image() {
      return this.source.data;
    }
    set image(t = null) {
      this.source.data = t;
    }
    updateMatrix() {
      this.matrix.setUvTransform(
        this.offset.x,
        this.offset.y,
        this.repeat.x,
        this.repeat.y,
        this.rotation,
        this.center.x,
        this.center.y
      );
    }
    clone() {
      return new this.constructor().copy(this);
    }
    copy(t) {
      return (
        (this.name = t.name),
        (this.source = t.source),
        (this.mipmaps = t.mipmaps.slice(0)),
        (this.mapping = t.mapping),
        (this.channel = t.channel),
        (this.wrapS = t.wrapS),
        (this.wrapT = t.wrapT),
        (this.magFilter = t.magFilter),
        (this.minFilter = t.minFilter),
        (this.anisotropy = t.anisotropy),
        (this.format = t.format),
        (this.internalFormat = t.internalFormat),
        (this.type = t.type),
        this.offset.copy(t.offset),
        this.repeat.copy(t.repeat),
        this.center.copy(t.center),
        (this.rotation = t.rotation),
        (this.matrixAutoUpdate = t.matrixAutoUpdate),
        this.matrix.copy(t.matrix),
        (this.generateMipmaps = t.generateMipmaps),
        (this.premultiplyAlpha = t.premultiplyAlpha),
        (this.flipY = t.flipY),
        (this.unpackAlignment = t.unpackAlignment),
        (this.colorSpace = t.colorSpace),
        (this.userData = JSON.parse(JSON.stringify(t.userData))),
        (this.needsUpdate = !0),
        this
      );
    }
    toJSON(t) {
      let e = t === void 0 || typeof t == "string";
      if (!e && t.textures[this.uuid] !== void 0) return t.textures[this.uuid];
      let n = {
        metadata: {
          version: 4.6,
          type: "Texture",
          generator: "Texture.toJSON",
        },
        uuid: this.uuid,
        name: this.name,
        image: this.source.toJSON(t).uuid,
        mapping: this.mapping,
        channel: this.channel,
        repeat: [this.repeat.x, this.repeat.y],
        offset: [this.offset.x, this.offset.y],
        center: [this.center.x, this.center.y],
        rotation: this.rotation,
        wrap: [this.wrapS, this.wrapT],
        format: this.format,
        internalFormat: this.internalFormat,
        type: this.type,
        colorSpace: this.colorSpace,
        minFilter: this.minFilter,
        magFilter: this.magFilter,
        anisotropy: this.anisotropy,
        flipY: this.flipY,
        generateMipmaps: this.generateMipmaps,
        premultiplyAlpha: this.premultiplyAlpha,
        unpackAlignment: this.unpackAlignment,
      };
      return (
        Object.keys(this.userData).length > 0 && (n.userData = this.userData),
        e || (t.textures[this.uuid] = n),
        n
      );
    }
    dispose() {
      this.dispatchEvent({ type: "dispose" });
    }
    transformUv(t) {
      if (this.mapping !== Sl) return t;
      if ((t.applyMatrix3(this.matrix), t.x < 0 || t.x > 1))
        switch (this.wrapS) {
          case ss:
            t.x = t.x - Math.floor(t.x);
            break;
          case jn:
            t.x = t.x < 0 ? 0 : 1;
            break;
          case Sa:
            Math.abs(Math.floor(t.x) % 2) === 1
              ? (t.x = Math.ceil(t.x) - t.x)
              : (t.x = t.x - Math.floor(t.x));
            break;
        }
      if (t.y < 0 || t.y > 1)
        switch (this.wrapT) {
          case ss:
            t.y = t.y - Math.floor(t.y);
            break;
          case jn:
            t.y = t.y < 0 ? 0 : 1;
            break;
          case Sa:
            Math.abs(Math.floor(t.y) % 2) === 1
              ? (t.y = Math.ceil(t.y) - t.y)
              : (t.y = t.y - Math.floor(t.y));
            break;
        }
      return this.flipY && (t.y = 1 - t.y), t;
    }
    set needsUpdate(t) {
      t === !0 && (this.version++, (this.source.needsUpdate = !0));
    }
    set needsPMREMUpdate(t) {
      t === !0 && this.pmremVersion++;
    }
  };
Ie.DEFAULT_IMAGE = null;
Ie.DEFAULT_MAPPING = Sl;
Ie.DEFAULT_ANISOTROPY = 1;
var qt = class i {
    constructor(t = 0, e = 0, n = 0, s = 1) {
      (i.prototype.isVector4 = !0),
        (this.x = t),
        (this.y = e),
        (this.z = n),
        (this.w = s);
    }
    get width() {
      return this.z;
    }
    set width(t) {
      this.z = t;
    }
    get height() {
      return this.w;
    }
    set height(t) {
      this.w = t;
    }
    set(t, e, n, s) {
      return (this.x = t), (this.y = e), (this.z = n), (this.w = s), this;
    }
    setScalar(t) {
      return (this.x = t), (this.y = t), (this.z = t), (this.w = t), this;
    }
    setX(t) {
      return (this.x = t), this;
    }
    setY(t) {
      return (this.y = t), this;
    }
    setZ(t) {
      return (this.z = t), this;
    }
    setW(t) {
      return (this.w = t), this;
    }
    setComponent(t, e) {
      switch (t) {
        case 0:
          this.x = e;
          break;
        case 1:
          this.y = e;
          break;
        case 2:
          this.z = e;
          break;
        case 3:
          this.w = e;
          break;
        default:
          throw new Error("index is out of range: " + t);
      }
      return this;
    }
    getComponent(t) {
      switch (t) {
        case 0:
          return this.x;
        case 1:
          return this.y;
        case 2:
          return this.z;
        case 3:
          return this.w;
        default:
          throw new Error("index is out of range: " + t);
      }
    }
    clone() {
      return new this.constructor(this.x, this.y, this.z, this.w);
    }
    copy(t) {
      return (
        (this.x = t.x),
        (this.y = t.y),
        (this.z = t.z),
        (this.w = t.w !== void 0 ? t.w : 1),
        this
      );
    }
    add(t) {
      return (
        (this.x += t.x), (this.y += t.y), (this.z += t.z), (this.w += t.w), this
      );
    }
    addScalar(t) {
      return (this.x += t), (this.y += t), (this.z += t), (this.w += t), this;
    }
    addVectors(t, e) {
      return (
        (this.x = t.x + e.x),
        (this.y = t.y + e.y),
        (this.z = t.z + e.z),
        (this.w = t.w + e.w),
        this
      );
    }
    addScaledVector(t, e) {
      return (
        (this.x += t.x * e),
        (this.y += t.y * e),
        (this.z += t.z * e),
        (this.w += t.w * e),
        this
      );
    }
    sub(t) {
      return (
        (this.x -= t.x), (this.y -= t.y), (this.z -= t.z), (this.w -= t.w), this
      );
    }
    subScalar(t) {
      return (this.x -= t), (this.y -= t), (this.z -= t), (this.w -= t), this;
    }
    subVectors(t, e) {
      return (
        (this.x = t.x - e.x),
        (this.y = t.y - e.y),
        (this.z = t.z - e.z),
        (this.w = t.w - e.w),
        this
      );
    }
    multiply(t) {
      return (
        (this.x *= t.x), (this.y *= t.y), (this.z *= t.z), (this.w *= t.w), this
      );
    }
    multiplyScalar(t) {
      return (this.x *= t), (this.y *= t), (this.z *= t), (this.w *= t), this;
    }
    applyMatrix4(t) {
      let e = this.x,
        n = this.y,
        s = this.z,
        r = this.w,
        a = t.elements;
      return (
        (this.x = a[0] * e + a[4] * n + a[8] * s + a[12] * r),
        (this.y = a[1] * e + a[5] * n + a[9] * s + a[13] * r),
        (this.z = a[2] * e + a[6] * n + a[10] * s + a[14] * r),
        (this.w = a[3] * e + a[7] * n + a[11] * s + a[15] * r),
        this
      );
    }
    divide(t) {
      return (
        (this.x /= t.x), (this.y /= t.y), (this.z /= t.z), (this.w /= t.w), this
      );
    }
    divideScalar(t) {
      return this.multiplyScalar(1 / t);
    }
    setAxisAngleFromQuaternion(t) {
      this.w = 2 * Math.acos(t.w);
      let e = Math.sqrt(1 - t.w * t.w);
      return (
        e < 1e-4
          ? ((this.x = 1), (this.y = 0), (this.z = 0))
          : ((this.x = t.x / e), (this.y = t.y / e), (this.z = t.z / e)),
        this
      );
    }
    setAxisAngleFromRotationMatrix(t) {
      let e,
        n,
        s,
        r,
        c = t.elements,
        l = c[0],
        h = c[4],
        d = c[8],
        f = c[1],
        m = c[5],
        g = c[9],
        _ = c[2],
        p = c[6],
        u = c[10];
      if (
        Math.abs(h - f) < 0.01 &&
        Math.abs(d - _) < 0.01 &&
        Math.abs(g - p) < 0.01
      ) {
        if (
          Math.abs(h + f) < 0.1 &&
          Math.abs(d + _) < 0.1 &&
          Math.abs(g + p) < 0.1 &&
          Math.abs(l + m + u - 3) < 0.1
        )
          return this.set(1, 0, 0, 0), this;
        e = Math.PI;
        let v = (l + 1) / 2,
          y = (m + 1) / 2,
          L = (u + 1) / 2,
          A = (h + f) / 4,
          R = (d + _) / 4,
          N = (g + p) / 4;
        return (
          v > y && v > L
            ? v < 0.01
              ? ((n = 0), (s = 0.707106781), (r = 0.707106781))
              : ((n = Math.sqrt(v)), (s = A / n), (r = R / n))
            : y > L
            ? y < 0.01
              ? ((n = 0.707106781), (s = 0), (r = 0.707106781))
              : ((s = Math.sqrt(y)), (n = A / s), (r = N / s))
            : L < 0.01
            ? ((n = 0.707106781), (s = 0.707106781), (r = 0))
            : ((r = Math.sqrt(L)), (n = R / r), (s = N / r)),
          this.set(n, s, r, e),
          this
        );
      }
      let b = Math.sqrt(
        (p - g) * (p - g) + (d - _) * (d - _) + (f - h) * (f - h)
      );
      return (
        Math.abs(b) < 0.001 && (b = 1),
        (this.x = (p - g) / b),
        (this.y = (d - _) / b),
        (this.z = (f - h) / b),
        (this.w = Math.acos((l + m + u - 1) / 2)),
        this
      );
    }
    setFromMatrixPosition(t) {
      let e = t.elements;
      return (
        (this.x = e[12]),
        (this.y = e[13]),
        (this.z = e[14]),
        (this.w = e[15]),
        this
      );
    }
    min(t) {
      return (
        (this.x = Math.min(this.x, t.x)),
        (this.y = Math.min(this.y, t.y)),
        (this.z = Math.min(this.z, t.z)),
        (this.w = Math.min(this.w, t.w)),
        this
      );
    }
    max(t) {
      return (
        (this.x = Math.max(this.x, t.x)),
        (this.y = Math.max(this.y, t.y)),
        (this.z = Math.max(this.z, t.z)),
        (this.w = Math.max(this.w, t.w)),
        this
      );
    }
    clamp(t, e) {
      return (
        (this.x = Math.max(t.x, Math.min(e.x, this.x))),
        (this.y = Math.max(t.y, Math.min(e.y, this.y))),
        (this.z = Math.max(t.z, Math.min(e.z, this.z))),
        (this.w = Math.max(t.w, Math.min(e.w, this.w))),
        this
      );
    }
    clampScalar(t, e) {
      return (
        (this.x = Math.max(t, Math.min(e, this.x))),
        (this.y = Math.max(t, Math.min(e, this.y))),
        (this.z = Math.max(t, Math.min(e, this.z))),
        (this.w = Math.max(t, Math.min(e, this.w))),
        this
      );
    }
    clampLength(t, e) {
      let n = this.length();
      return this.divideScalar(n || 1).multiplyScalar(
        Math.max(t, Math.min(e, n))
      );
    }
    floor() {
      return (
        (this.x = Math.floor(this.x)),
        (this.y = Math.floor(this.y)),
        (this.z = Math.floor(this.z)),
        (this.w = Math.floor(this.w)),
        this
      );
    }
    ceil() {
      return (
        (this.x = Math.ceil(this.x)),
        (this.y = Math.ceil(this.y)),
        (this.z = Math.ceil(this.z)),
        (this.w = Math.ceil(this.w)),
        this
      );
    }
    round() {
      return (
        (this.x = Math.round(this.x)),
        (this.y = Math.round(this.y)),
        (this.z = Math.round(this.z)),
        (this.w = Math.round(this.w)),
        this
      );
    }
    roundToZero() {
      return (
        (this.x = Math.trunc(this.x)),
        (this.y = Math.trunc(this.y)),
        (this.z = Math.trunc(this.z)),
        (this.w = Math.trunc(this.w)),
        this
      );
    }
    negate() {
      return (
        (this.x = -this.x),
        (this.y = -this.y),
        (this.z = -this.z),
        (this.w = -this.w),
        this
      );
    }
    dot(t) {
      return this.x * t.x + this.y * t.y + this.z * t.z + this.w * t.w;
    }
    lengthSq() {
      return (
        this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w
      );
    }
    length() {
      return Math.sqrt(
        this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w
      );
    }
    manhattanLength() {
      return (
        Math.abs(this.x) +
        Math.abs(this.y) +
        Math.abs(this.z) +
        Math.abs(this.w)
      );
    }
    normalize() {
      return this.divideScalar(this.length() || 1);
    }
    setLength(t) {
      return this.normalize().multiplyScalar(t);
    }
    lerp(t, e) {
      return (
        (this.x += (t.x - this.x) * e),
        (this.y += (t.y - this.y) * e),
        (this.z += (t.z - this.z) * e),
        (this.w += (t.w - this.w) * e),
        this
      );
    }
    lerpVectors(t, e, n) {
      return (
        (this.x = t.x + (e.x - t.x) * n),
        (this.y = t.y + (e.y - t.y) * n),
        (this.z = t.z + (e.z - t.z) * n),
        (this.w = t.w + (e.w - t.w) * n),
        this
      );
    }
    equals(t) {
      return (
        t.x === this.x && t.y === this.y && t.z === this.z && t.w === this.w
      );
    }
    fromArray(t, e = 0) {
      return (
        (this.x = t[e]),
        (this.y = t[e + 1]),
        (this.z = t[e + 2]),
        (this.w = t[e + 3]),
        this
      );
    }
    toArray(t = [], e = 0) {
      return (
        (t[e] = this.x),
        (t[e + 1] = this.y),
        (t[e + 2] = this.z),
        (t[e + 3] = this.w),
        t
      );
    }
    fromBufferAttribute(t, e) {
      return (
        (this.x = t.getX(e)),
        (this.y = t.getY(e)),
        (this.z = t.getZ(e)),
        (this.w = t.getW(e)),
        this
      );
    }
    random() {
      return (
        (this.x = Math.random()),
        (this.y = Math.random()),
        (this.z = Math.random()),
        (this.w = Math.random()),
        this
      );
    }
    *[Symbol.iterator]() {
      yield this.x, yield this.y, yield this.z, yield this.w;
    }
  },
  Qa = class extends Nn {
    constructor(t = 1, e = 1, n = {}) {
      super(),
        (this.isRenderTarget = !0),
        (this.width = t),
        (this.height = e),
        (this.depth = 1),
        (this.scissor = new qt(0, 0, t, e)),
        (this.scissorTest = !1),
        (this.viewport = new qt(0, 0, t, e));
      let s = { width: t, height: e, depth: 1 };
      n = Object.assign(
        {
          generateMipmaps: !1,
          internalFormat: null,
          minFilter: we,
          depthBuffer: !0,
          stencilBuffer: !1,
          resolveDepthBuffer: !0,
          resolveStencilBuffer: !0,
          depthTexture: null,
          samples: 0,
          count: 1,
        },
        n
      );
      let r = new Ie(
        s,
        n.mapping,
        n.wrapS,
        n.wrapT,
        n.magFilter,
        n.minFilter,
        n.format,
        n.type,
        n.anisotropy,
        n.colorSpace
      );
      (r.flipY = !1),
        (r.generateMipmaps = n.generateMipmaps),
        (r.internalFormat = n.internalFormat),
        (this.textures = []);
      let a = n.count;
      for (let o = 0; o < a; o++)
        (this.textures[o] = r.clone()),
          (this.textures[o].isRenderTargetTexture = !0);
      (this.depthBuffer = n.depthBuffer),
        (this.stencilBuffer = n.stencilBuffer),
        (this.resolveDepthBuffer = n.resolveDepthBuffer),
        (this.resolveStencilBuffer = n.resolveStencilBuffer),
        (this.depthTexture = n.depthTexture),
        (this.samples = n.samples);
    }
    get texture() {
      return this.textures[0];
    }
    set texture(t) {
      this.textures[0] = t;
    }
    setSize(t, e, n = 1) {
      if (this.width !== t || this.height !== e || this.depth !== n) {
        (this.width = t), (this.height = e), (this.depth = n);
        for (let s = 0, r = this.textures.length; s < r; s++)
          (this.textures[s].image.width = t),
            (this.textures[s].image.height = e),
            (this.textures[s].image.depth = n);
        this.dispose();
      }
      this.viewport.set(0, 0, t, e), this.scissor.set(0, 0, t, e);
    }
    clone() {
      return new this.constructor().copy(this);
    }
    copy(t) {
      (this.width = t.width),
        (this.height = t.height),
        (this.depth = t.depth),
        this.scissor.copy(t.scissor),
        (this.scissorTest = t.scissorTest),
        this.viewport.copy(t.viewport),
        (this.textures.length = 0);
      for (let n = 0, s = t.textures.length; n < s; n++)
        (this.textures[n] = t.textures[n].clone()),
          (this.textures[n].isRenderTargetTexture = !0);
      let e = Object.assign({}, t.texture.image);
      return (
        (this.texture.source = new js(e)),
        (this.depthBuffer = t.depthBuffer),
        (this.stencilBuffer = t.stencilBuffer),
        (this.resolveDepthBuffer = t.resolveDepthBuffer),
        (this.resolveStencilBuffer = t.resolveStencilBuffer),
        t.depthTexture !== null && (this.depthTexture = t.depthTexture.clone()),
        (this.samples = t.samples),
        this
      );
    }
    dispose() {
      this.dispatchEvent({ type: "dispose" });
    }
  },
  yn = class extends Qa {
    constructor(t = 1, e = 1, n = {}) {
      super(t, e, n), (this.isWebGLRenderTarget = !0);
    }
  },
  tr = class extends Ie {
    constructor(t = null, e = 1, n = 1, s = 1) {
      super(null),
        (this.isDataArrayTexture = !0),
        (this.image = { data: t, width: e, height: n, depth: s }),
        (this.magFilter = ye),
        (this.minFilter = ye),
        (this.wrapR = jn),
        (this.generateMipmaps = !1),
        (this.flipY = !1),
        (this.unpackAlignment = 1),
        (this.layerUpdates = new Set());
    }
    addLayerUpdate(t) {
      this.layerUpdates.add(t);
    }
    clearLayerUpdates() {
      this.layerUpdates.clear();
    }
  };
var ja = class extends Ie {
  constructor(t = null, e = 1, n = 1, s = 1) {
    super(null),
      (this.isData3DTexture = !0),
      (this.image = { data: t, width: e, height: n, depth: s }),
      (this.magFilter = ye),
      (this.minFilter = ye),
      (this.wrapR = jn),
      (this.generateMipmaps = !1),
      (this.flipY = !1),
      (this.unpackAlignment = 1);
  }
};
var Fn = class {
    constructor(t = 0, e = 0, n = 0, s = 1) {
      (this.isQuaternion = !0),
        (this._x = t),
        (this._y = e),
        (this._z = n),
        (this._w = s);
    }
    static slerpFlat(t, e, n, s, r, a, o) {
      let c = n[s + 0],
        l = n[s + 1],
        h = n[s + 2],
        d = n[s + 3],
        f = r[a + 0],
        m = r[a + 1],
        g = r[a + 2],
        _ = r[a + 3];
      if (o === 0) {
        (t[e + 0] = c), (t[e + 1] = l), (t[e + 2] = h), (t[e + 3] = d);
        return;
      }
      if (o === 1) {
        (t[e + 0] = f), (t[e + 1] = m), (t[e + 2] = g), (t[e + 3] = _);
        return;
      }
      if (d !== _ || c !== f || l !== m || h !== g) {
        let p = 1 - o,
          u = c * f + l * m + h * g + d * _,
          b = u >= 0 ? 1 : -1,
          v = 1 - u * u;
        if (v > Number.EPSILON) {
          let L = Math.sqrt(v),
            A = Math.atan2(L, u * b);
          (p = Math.sin(p * A) / L), (o = Math.sin(o * A) / L);
        }
        let y = o * b;
        if (
          ((c = c * p + f * y),
          (l = l * p + m * y),
          (h = h * p + g * y),
          (d = d * p + _ * y),
          p === 1 - o)
        ) {
          let L = 1 / Math.sqrt(c * c + l * l + h * h + d * d);
          (c *= L), (l *= L), (h *= L), (d *= L);
        }
      }
      (t[e] = c), (t[e + 1] = l), (t[e + 2] = h), (t[e + 3] = d);
    }
    static multiplyQuaternionsFlat(t, e, n, s, r, a) {
      let o = n[s],
        c = n[s + 1],
        l = n[s + 2],
        h = n[s + 3],
        d = r[a],
        f = r[a + 1],
        m = r[a + 2],
        g = r[a + 3];
      return (
        (t[e] = o * g + h * d + c * m - l * f),
        (t[e + 1] = c * g + h * f + l * d - o * m),
        (t[e + 2] = l * g + h * m + o * f - c * d),
        (t[e + 3] = h * g - o * d - c * f - l * m),
        t
      );
    }
    get x() {
      return this._x;
    }
    set x(t) {
      (this._x = t), this._onChangeCallback();
    }
    get y() {
      return this._y;
    }
    set y(t) {
      (this._y = t), this._onChangeCallback();
    }
    get z() {
      return this._z;
    }
    set z(t) {
      (this._z = t), this._onChangeCallback();
    }
    get w() {
      return this._w;
    }
    set w(t) {
      (this._w = t), this._onChangeCallback();
    }
    set(t, e, n, s) {
      return (
        (this._x = t),
        (this._y = e),
        (this._z = n),
        (this._w = s),
        this._onChangeCallback(),
        this
      );
    }
    clone() {
      return new this.constructor(this._x, this._y, this._z, this._w);
    }
    copy(t) {
      return (
        (this._x = t.x),
        (this._y = t.y),
        (this._z = t.z),
        (this._w = t.w),
        this._onChangeCallback(),
        this
      );
    }
    setFromEuler(t, e = !0) {
      let n = t._x,
        s = t._y,
        r = t._z,
        a = t._order,
        o = Math.cos,
        c = Math.sin,
        l = o(n / 2),
        h = o(s / 2),
        d = o(r / 2),
        f = c(n / 2),
        m = c(s / 2),
        g = c(r / 2);
      switch (a) {
        case "XYZ":
          (this._x = f * h * d + l * m * g),
            (this._y = l * m * d - f * h * g),
            (this._z = l * h * g + f * m * d),
            (this._w = l * h * d - f * m * g);
          break;
        case "YXZ":
          (this._x = f * h * d + l * m * g),
            (this._y = l * m * d - f * h * g),
            (this._z = l * h * g - f * m * d),
            (this._w = l * h * d + f * m * g);
          break;
        case "ZXY":
          (this._x = f * h * d - l * m * g),
            (this._y = l * m * d + f * h * g),
            (this._z = l * h * g + f * m * d),
            (this._w = l * h * d - f * m * g);
          break;
        case "ZYX":
          (this._x = f * h * d - l * m * g),
            (this._y = l * m * d + f * h * g),
            (this._z = l * h * g - f * m * d),
            (this._w = l * h * d + f * m * g);
          break;
        case "YZX":
          (this._x = f * h * d + l * m * g),
            (this._y = l * m * d + f * h * g),
            (this._z = l * h * g - f * m * d),
            (this._w = l * h * d - f * m * g);
          break;
        case "XZY":
          (this._x = f * h * d - l * m * g),
            (this._y = l * m * d - f * h * g),
            (this._z = l * h * g + f * m * d),
            (this._w = l * h * d + f * m * g);
          break;
        default:
          console.warn(
            "THREE.Quaternion: .setFromEuler() encountered an unknown order: " +
              a
          );
      }
      return e === !0 && this._onChangeCallback(), this;
    }
    setFromAxisAngle(t, e) {
      let n = e / 2,
        s = Math.sin(n);
      return (
        (this._x = t.x * s),
        (this._y = t.y * s),
        (this._z = t.z * s),
        (this._w = Math.cos(n)),
        this._onChangeCallback(),
        this
      );
    }
    setFromRotationMatrix(t) {
      let e = t.elements,
        n = e[0],
        s = e[4],
        r = e[8],
        a = e[1],
        o = e[5],
        c = e[9],
        l = e[2],
        h = e[6],
        d = e[10],
        f = n + o + d;
      if (f > 0) {
        let m = 0.5 / Math.sqrt(f + 1);
        (this._w = 0.25 / m),
          (this._x = (h - c) * m),
          (this._y = (r - l) * m),
          (this._z = (a - s) * m);
      } else if (n > o && n > d) {
        let m = 2 * Math.sqrt(1 + n - o - d);
        (this._w = (h - c) / m),
          (this._x = 0.25 * m),
          (this._y = (s + a) / m),
          (this._z = (r + l) / m);
      } else if (o > d) {
        let m = 2 * Math.sqrt(1 + o - n - d);
        (this._w = (r - l) / m),
          (this._x = (s + a) / m),
          (this._y = 0.25 * m),
          (this._z = (c + h) / m);
      } else {
        let m = 2 * Math.sqrt(1 + d - n - o);
        (this._w = (a - s) / m),
          (this._x = (r + l) / m),
          (this._y = (c + h) / m),
          (this._z = 0.25 * m);
      }
      return this._onChangeCallback(), this;
    }
    setFromUnitVectors(t, e) {
      let n = t.dot(e) + 1;
      return (
        n < Number.EPSILON
          ? ((n = 0),
            Math.abs(t.x) > Math.abs(t.z)
              ? ((this._x = -t.y),
                (this._y = t.x),
                (this._z = 0),
                (this._w = n))
              : ((this._x = 0),
                (this._y = -t.z),
                (this._z = t.y),
                (this._w = n)))
          : ((this._x = t.y * e.z - t.z * e.y),
            (this._y = t.z * e.x - t.x * e.z),
            (this._z = t.x * e.y - t.y * e.x),
            (this._w = n)),
        this.normalize()
      );
    }
    angleTo(t) {
      return 2 * Math.acos(Math.abs(ve(this.dot(t), -1, 1)));
    }
    rotateTowards(t, e) {
      let n = this.angleTo(t);
      if (n === 0) return this;
      let s = Math.min(1, e / n);
      return this.slerp(t, s), this;
    }
    identity() {
      return this.set(0, 0, 0, 1);
    }
    invert() {
      return this.conjugate();
    }
    conjugate() {
      return (
        (this._x *= -1),
        (this._y *= -1),
        (this._z *= -1),
        this._onChangeCallback(),
        this
      );
    }
    dot(t) {
      return this._x * t._x + this._y * t._y + this._z * t._z + this._w * t._w;
    }
    lengthSq() {
      return (
        this._x * this._x +
        this._y * this._y +
        this._z * this._z +
        this._w * this._w
      );
    }
    length() {
      return Math.sqrt(
        this._x * this._x +
          this._y * this._y +
          this._z * this._z +
          this._w * this._w
      );
    }
    normalize() {
      let t = this.length();
      return (
        t === 0
          ? ((this._x = 0), (this._y = 0), (this._z = 0), (this._w = 1))
          : ((t = 1 / t),
            (this._x = this._x * t),
            (this._y = this._y * t),
            (this._z = this._z * t),
            (this._w = this._w * t)),
        this._onChangeCallback(),
        this
      );
    }
    multiply(t) {
      return this.multiplyQuaternions(this, t);
    }
    premultiply(t) {
      return this.multiplyQuaternions(t, this);
    }
    multiplyQuaternions(t, e) {
      let n = t._x,
        s = t._y,
        r = t._z,
        a = t._w,
        o = e._x,
        c = e._y,
        l = e._z,
        h = e._w;
      return (
        (this._x = n * h + a * o + s * l - r * c),
        (this._y = s * h + a * c + r * o - n * l),
        (this._z = r * h + a * l + n * c - s * o),
        (this._w = a * h - n * o - s * c - r * l),
        this._onChangeCallback(),
        this
      );
    }
    slerp(t, e) {
      if (e === 0) return this;
      if (e === 1) return this.copy(t);
      let n = this._x,
        s = this._y,
        r = this._z,
        a = this._w,
        o = a * t._w + n * t._x + s * t._y + r * t._z;
      if (
        (o < 0
          ? ((this._w = -t._w),
            (this._x = -t._x),
            (this._y = -t._y),
            (this._z = -t._z),
            (o = -o))
          : this.copy(t),
        o >= 1)
      )
        return (this._w = a), (this._x = n), (this._y = s), (this._z = r), this;
      let c = 1 - o * o;
      if (c <= Number.EPSILON) {
        let m = 1 - e;
        return (
          (this._w = m * a + e * this._w),
          (this._x = m * n + e * this._x),
          (this._y = m * s + e * this._y),
          (this._z = m * r + e * this._z),
          this.normalize(),
          this
        );
      }
      let l = Math.sqrt(c),
        h = Math.atan2(l, o),
        d = Math.sin((1 - e) * h) / l,
        f = Math.sin(e * h) / l;
      return (
        (this._w = a * d + this._w * f),
        (this._x = n * d + this._x * f),
        (this._y = s * d + this._y * f),
        (this._z = r * d + this._z * f),
        this._onChangeCallback(),
        this
      );
    }
    slerpQuaternions(t, e, n) {
      return this.copy(t).slerp(e, n);
    }
    random() {
      let t = 2 * Math.PI * Math.random(),
        e = 2 * Math.PI * Math.random(),
        n = Math.random(),
        s = Math.sqrt(1 - n),
        r = Math.sqrt(n);
      return this.set(
        s * Math.sin(t),
        s * Math.cos(t),
        r * Math.sin(e),
        r * Math.cos(e)
      );
    }
    equals(t) {
      return (
        t._x === this._x &&
        t._y === this._y &&
        t._z === this._z &&
        t._w === this._w
      );
    }
    fromArray(t, e = 0) {
      return (
        (this._x = t[e]),
        (this._y = t[e + 1]),
        (this._z = t[e + 2]),
        (this._w = t[e + 3]),
        this._onChangeCallback(),
        this
      );
    }
    toArray(t = [], e = 0) {
      return (
        (t[e] = this._x),
        (t[e + 1] = this._y),
        (t[e + 2] = this._z),
        (t[e + 3] = this._w),
        t
      );
    }
    fromBufferAttribute(t, e) {
      return (
        (this._x = t.getX(e)),
        (this._y = t.getY(e)),
        (this._z = t.getZ(e)),
        (this._w = t.getW(e)),
        this._onChangeCallback(),
        this
      );
    }
    toJSON() {
      return this.toArray();
    }
    _onChange(t) {
      return (this._onChangeCallback = t), this;
    }
    _onChangeCallback() {}
    *[Symbol.iterator]() {
      yield this._x, yield this._y, yield this._z, yield this._w;
    }
  },
  I = class i {
    constructor(t = 0, e = 0, n = 0) {
      (i.prototype.isVector3 = !0), (this.x = t), (this.y = e), (this.z = n);
    }
    set(t, e, n) {
      return (
        n === void 0 && (n = this.z),
        (this.x = t),
        (this.y = e),
        (this.z = n),
        this
      );
    }
    setScalar(t) {
      return (this.x = t), (this.y = t), (this.z = t), this;
    }
    setX(t) {
      return (this.x = t), this;
    }
    setY(t) {
      return (this.y = t), this;
    }
    setZ(t) {
      return (this.z = t), this;
    }
    setComponent(t, e) {
      switch (t) {
        case 0:
          this.x = e;
          break;
        case 1:
          this.y = e;
          break;
        case 2:
          this.z = e;
          break;
        default:
          throw new Error("index is out of range: " + t);
      }
      return this;
    }
    getComponent(t) {
      switch (t) {
        case 0:
          return this.x;
        case 1:
          return this.y;
        case 2:
          return this.z;
        default:
          throw new Error("index is out of range: " + t);
      }
    }
    clone() {
      return new this.constructor(this.x, this.y, this.z);
    }
    copy(t) {
      return (this.x = t.x), (this.y = t.y), (this.z = t.z), this;
    }
    add(t) {
      return (this.x += t.x), (this.y += t.y), (this.z += t.z), this;
    }
    addScalar(t) {
      return (this.x += t), (this.y += t), (this.z += t), this;
    }
    addVectors(t, e) {
      return (
        (this.x = t.x + e.x), (this.y = t.y + e.y), (this.z = t.z + e.z), this
      );
    }
    addScaledVector(t, e) {
      return (
        (this.x += t.x * e), (this.y += t.y * e), (this.z += t.z * e), this
      );
    }
    sub(t) {
      return (this.x -= t.x), (this.y -= t.y), (this.z -= t.z), this;
    }
    subScalar(t) {
      return (this.x -= t), (this.y -= t), (this.z -= t), this;
    }
    subVectors(t, e) {
      return (
        (this.x = t.x - e.x), (this.y = t.y - e.y), (this.z = t.z - e.z), this
      );
    }
    multiply(t) {
      return (this.x *= t.x), (this.y *= t.y), (this.z *= t.z), this;
    }
    multiplyScalar(t) {
      return (this.x *= t), (this.y *= t), (this.z *= t), this;
    }
    multiplyVectors(t, e) {
      return (
        (this.x = t.x * e.x), (this.y = t.y * e.y), (this.z = t.z * e.z), this
      );
    }
    applyEuler(t) {
      return this.applyQuaternion(Cc.setFromEuler(t));
    }
    applyAxisAngle(t, e) {
      return this.applyQuaternion(Cc.setFromAxisAngle(t, e));
    }
    applyMatrix3(t) {
      let e = this.x,
        n = this.y,
        s = this.z,
        r = t.elements;
      return (
        (this.x = r[0] * e + r[3] * n + r[6] * s),
        (this.y = r[1] * e + r[4] * n + r[7] * s),
        (this.z = r[2] * e + r[5] * n + r[8] * s),
        this
      );
    }
    applyNormalMatrix(t) {
      return this.applyMatrix3(t).normalize();
    }
    applyMatrix4(t) {
      let e = this.x,
        n = this.y,
        s = this.z,
        r = t.elements,
        a = 1 / (r[3] * e + r[7] * n + r[11] * s + r[15]);
      return (
        (this.x = (r[0] * e + r[4] * n + r[8] * s + r[12]) * a),
        (this.y = (r[1] * e + r[5] * n + r[9] * s + r[13]) * a),
        (this.z = (r[2] * e + r[6] * n + r[10] * s + r[14]) * a),
        this
      );
    }
    applyQuaternion(t) {
      let e = this.x,
        n = this.y,
        s = this.z,
        r = t.x,
        a = t.y,
        o = t.z,
        c = t.w,
        l = 2 * (a * s - o * n),
        h = 2 * (o * e - r * s),
        d = 2 * (r * n - a * e);
      return (
        (this.x = e + c * l + a * d - o * h),
        (this.y = n + c * h + o * l - r * d),
        (this.z = s + c * d + r * h - a * l),
        this
      );
    }
    project(t) {
      return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(
        t.projectionMatrix
      );
    }
    unproject(t) {
      return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(
        t.matrixWorld
      );
    }
    transformDirection(t) {
      let e = this.x,
        n = this.y,
        s = this.z,
        r = t.elements;
      return (
        (this.x = r[0] * e + r[4] * n + r[8] * s),
        (this.y = r[1] * e + r[5] * n + r[9] * s),
        (this.z = r[2] * e + r[6] * n + r[10] * s),
        this.normalize()
      );
    }
    divide(t) {
      return (this.x /= t.x), (this.y /= t.y), (this.z /= t.z), this;
    }
    divideScalar(t) {
      return this.multiplyScalar(1 / t);
    }
    min(t) {
      return (
        (this.x = Math.min(this.x, t.x)),
        (this.y = Math.min(this.y, t.y)),
        (this.z = Math.min(this.z, t.z)),
        this
      );
    }
    max(t) {
      return (
        (this.x = Math.max(this.x, t.x)),
        (this.y = Math.max(this.y, t.y)),
        (this.z = Math.max(this.z, t.z)),
        this
      );
    }
    clamp(t, e) {
      return (
        (this.x = Math.max(t.x, Math.min(e.x, this.x))),
        (this.y = Math.max(t.y, Math.min(e.y, this.y))),
        (this.z = Math.max(t.z, Math.min(e.z, this.z))),
        this
      );
    }
    clampScalar(t, e) {
      return (
        (this.x = Math.max(t, Math.min(e, this.x))),
        (this.y = Math.max(t, Math.min(e, this.y))),
        (this.z = Math.max(t, Math.min(e, this.z))),
        this
      );
    }
    clampLength(t, e) {
      let n = this.length();
      return this.divideScalar(n || 1).multiplyScalar(
        Math.max(t, Math.min(e, n))
      );
    }
    floor() {
      return (
        (this.x = Math.floor(this.x)),
        (this.y = Math.floor(this.y)),
        (this.z = Math.floor(this.z)),
        this
      );
    }
    ceil() {
      return (
        (this.x = Math.ceil(this.x)),
        (this.y = Math.ceil(this.y)),
        (this.z = Math.ceil(this.z)),
        this
      );
    }
    round() {
      return (
        (this.x = Math.round(this.x)),
        (this.y = Math.round(this.y)),
        (this.z = Math.round(this.z)),
        this
      );
    }
    roundToZero() {
      return (
        (this.x = Math.trunc(this.x)),
        (this.y = Math.trunc(this.y)),
        (this.z = Math.trunc(this.z)),
        this
      );
    }
    negate() {
      return (this.x = -this.x), (this.y = -this.y), (this.z = -this.z), this;
    }
    dot(t) {
      return this.x * t.x + this.y * t.y + this.z * t.z;
    }
    lengthSq() {
      return this.x * this.x + this.y * this.y + this.z * this.z;
    }
    length() {
      return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
    }
    manhattanLength() {
      return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z);
    }
    normalize() {
      return this.divideScalar(this.length() || 1);
    }
    setLength(t) {
      return this.normalize().multiplyScalar(t);
    }
    lerp(t, e) {
      return (
        (this.x += (t.x - this.x) * e),
        (this.y += (t.y - this.y) * e),
        (this.z += (t.z - this.z) * e),
        this
      );
    }
    lerpVectors(t, e, n) {
      return (
        (this.x = t.x + (e.x - t.x) * n),
        (this.y = t.y + (e.y - t.y) * n),
        (this.z = t.z + (e.z - t.z) * n),
        this
      );
    }
    cross(t) {
      return this.crossVectors(this, t);
    }
    crossVectors(t, e) {
      let n = t.x,
        s = t.y,
        r = t.z,
        a = e.x,
        o = e.y,
        c = e.z;
      return (
        (this.x = s * c - r * o),
        (this.y = r * a - n * c),
        (this.z = n * o - s * a),
        this
      );
    }
    projectOnVector(t) {
      let e = t.lengthSq();
      if (e === 0) return this.set(0, 0, 0);
      let n = t.dot(this) / e;
      return this.copy(t).multiplyScalar(n);
    }
    projectOnPlane(t) {
      return Br.copy(this).projectOnVector(t), this.sub(Br);
    }
    reflect(t) {
      return this.sub(Br.copy(t).multiplyScalar(2 * this.dot(t)));
    }
    angleTo(t) {
      let e = Math.sqrt(this.lengthSq() * t.lengthSq());
      if (e === 0) return Math.PI / 2;
      let n = this.dot(t) / e;
      return Math.acos(ve(n, -1, 1));
    }
    distanceTo(t) {
      return Math.sqrt(this.distanceToSquared(t));
    }
    distanceToSquared(t) {
      let e = this.x - t.x,
        n = this.y - t.y,
        s = this.z - t.z;
      return e * e + n * n + s * s;
    }
    manhattanDistanceTo(t) {
      return (
        Math.abs(this.x - t.x) + Math.abs(this.y - t.y) + Math.abs(this.z - t.z)
      );
    }
    setFromSpherical(t) {
      return this.setFromSphericalCoords(t.radius, t.phi, t.theta);
    }
    setFromSphericalCoords(t, e, n) {
      let s = Math.sin(e) * t;
      return (
        (this.x = s * Math.sin(n)),
        (this.y = Math.cos(e) * t),
        (this.z = s * Math.cos(n)),
        this
      );
    }
    setFromCylindrical(t) {
      return this.setFromCylindricalCoords(t.radius, t.theta, t.y);
    }
    setFromCylindricalCoords(t, e, n) {
      return (
        (this.x = t * Math.sin(e)),
        (this.y = n),
        (this.z = t * Math.cos(e)),
        this
      );
    }
    setFromMatrixPosition(t) {
      let e = t.elements;
      return (this.x = e[12]), (this.y = e[13]), (this.z = e[14]), this;
    }
    setFromMatrixScale(t) {
      let e = this.setFromMatrixColumn(t, 0).length(),
        n = this.setFromMatrixColumn(t, 1).length(),
        s = this.setFromMatrixColumn(t, 2).length();
      return (this.x = e), (this.y = n), (this.z = s), this;
    }
    setFromMatrixColumn(t, e) {
      return this.fromArray(t.elements, e * 4);
    }
    setFromMatrix3Column(t, e) {
      return this.fromArray(t.elements, e * 3);
    }
    setFromEuler(t) {
      return (this.x = t._x), (this.y = t._y), (this.z = t._z), this;
    }
    setFromColor(t) {
      return (this.x = t.r), (this.y = t.g), (this.z = t.b), this;
    }
    equals(t) {
      return t.x === this.x && t.y === this.y && t.z === this.z;
    }
    fromArray(t, e = 0) {
      return (this.x = t[e]), (this.y = t[e + 1]), (this.z = t[e + 2]), this;
    }
    toArray(t = [], e = 0) {
      return (t[e] = this.x), (t[e + 1] = this.y), (t[e + 2] = this.z), t;
    }
    fromBufferAttribute(t, e) {
      return (
        (this.x = t.getX(e)), (this.y = t.getY(e)), (this.z = t.getZ(e)), this
      );
    }
    random() {
      return (
        (this.x = Math.random()),
        (this.y = Math.random()),
        (this.z = Math.random()),
        this
      );
    }
    randomDirection() {
      let t = Math.random() * Math.PI * 2,
        e = Math.random() * 2 - 1,
        n = Math.sqrt(1 - e * e);
      return (
        (this.x = n * Math.cos(t)),
        (this.y = e),
        (this.z = n * Math.sin(t)),
        this
      );
    }
    *[Symbol.iterator]() {
      yield this.x, yield this.y, yield this.z;
    }
  },
  Br = new I(),
  Cc = new Fn(),
  ei = class {
    constructor(
      t = new I(1 / 0, 1 / 0, 1 / 0),
      e = new I(-1 / 0, -1 / 0, -1 / 0)
    ) {
      (this.isBox3 = !0), (this.min = t), (this.max = e);
    }
    set(t, e) {
      return this.min.copy(t), this.max.copy(e), this;
    }
    setFromArray(t) {
      this.makeEmpty();
      for (let e = 0, n = t.length; e < n; e += 3)
        this.expandByPoint(Ye.fromArray(t, e));
      return this;
    }
    setFromBufferAttribute(t) {
      this.makeEmpty();
      for (let e = 0, n = t.count; e < n; e++)
        this.expandByPoint(Ye.fromBufferAttribute(t, e));
      return this;
    }
    setFromPoints(t) {
      this.makeEmpty();
      for (let e = 0, n = t.length; e < n; e++) this.expandByPoint(t[e]);
      return this;
    }
    setFromCenterAndSize(t, e) {
      let n = Ye.copy(e).multiplyScalar(0.5);
      return this.min.copy(t).sub(n), this.max.copy(t).add(n), this;
    }
    setFromObject(t, e = !1) {
      return this.makeEmpty(), this.expandByObject(t, e);
    }
    clone() {
      return new this.constructor().copy(this);
    }
    copy(t) {
      return this.min.copy(t.min), this.max.copy(t.max), this;
    }
    makeEmpty() {
      return (
        (this.min.x = this.min.y = this.min.z = 1 / 0),
        (this.max.x = this.max.y = this.max.z = -1 / 0),
        this
      );
    }
    isEmpty() {
      return (
        this.max.x < this.min.x ||
        this.max.y < this.min.y ||
        this.max.z < this.min.z
      );
    }
    getCenter(t) {
      return this.isEmpty()
        ? t.set(0, 0, 0)
        : t.addVectors(this.min, this.max).multiplyScalar(0.5);
    }
    getSize(t) {
      return this.isEmpty() ? t.set(0, 0, 0) : t.subVectors(this.max, this.min);
    }
    expandByPoint(t) {
      return this.min.min(t), this.max.max(t), this;
    }
    expandByVector(t) {
      return this.min.sub(t), this.max.add(t), this;
    }
    expandByScalar(t) {
      return this.min.addScalar(-t), this.max.addScalar(t), this;
    }
    expandByObject(t, e = !1) {
      t.updateWorldMatrix(!1, !1);
      let n = t.geometry;
      if (n !== void 0) {
        let r = n.getAttribute("position");
        if (e === !0 && r !== void 0 && t.isInstancedMesh !== !0)
          for (let a = 0, o = r.count; a < o; a++)
            t.isMesh === !0
              ? t.getVertexPosition(a, Ye)
              : Ye.fromBufferAttribute(r, a),
              Ye.applyMatrix4(t.matrixWorld),
              this.expandByPoint(Ye);
        else
          t.boundingBox !== void 0
            ? (t.boundingBox === null && t.computeBoundingBox(),
              Ms.copy(t.boundingBox))
            : (n.boundingBox === null && n.computeBoundingBox(),
              Ms.copy(n.boundingBox)),
            Ms.applyMatrix4(t.matrixWorld),
            this.union(Ms);
      }
      let s = t.children;
      for (let r = 0, a = s.length; r < a; r++) this.expandByObject(s[r], e);
      return this;
    }
    containsPoint(t) {
      return (
        t.x >= this.min.x &&
        t.x <= this.max.x &&
        t.y >= this.min.y &&
        t.y <= this.max.y &&
        t.z >= this.min.z &&
        t.z <= this.max.z
      );
    }
    containsBox(t) {
      return (
        this.min.x <= t.min.x &&
        t.max.x <= this.max.x &&
        this.min.y <= t.min.y &&
        t.max.y <= this.max.y &&
        this.min.z <= t.min.z &&
        t.max.z <= this.max.z
      );
    }
    getParameter(t, e) {
      return e.set(
        (t.x - this.min.x) / (this.max.x - this.min.x),
        (t.y - this.min.y) / (this.max.y - this.min.y),
        (t.z - this.min.z) / (this.max.z - this.min.z)
      );
    }
    intersectsBox(t) {
      return (
        t.max.x >= this.min.x &&
        t.min.x <= this.max.x &&
        t.max.y >= this.min.y &&
        t.min.y <= this.max.y &&
        t.max.z >= this.min.z &&
        t.min.z <= this.max.z
      );
    }
    intersectsSphere(t) {
      return (
        this.clampPoint(t.center, Ye),
        Ye.distanceToSquared(t.center) <= t.radius * t.radius
      );
    }
    intersectsPlane(t) {
      let e, n;
      return (
        t.normal.x > 0
          ? ((e = t.normal.x * this.min.x), (n = t.normal.x * this.max.x))
          : ((e = t.normal.x * this.max.x), (n = t.normal.x * this.min.x)),
        t.normal.y > 0
          ? ((e += t.normal.y * this.min.y), (n += t.normal.y * this.max.y))
          : ((e += t.normal.y * this.max.y), (n += t.normal.y * this.min.y)),
        t.normal.z > 0
          ? ((e += t.normal.z * this.min.z), (n += t.normal.z * this.max.z))
          : ((e += t.normal.z * this.max.z), (n += t.normal.z * this.min.z)),
        e <= -t.constant && n >= -t.constant
      );
    }
    intersectsTriangle(t) {
      if (this.isEmpty()) return !1;
      this.getCenter(Zi),
        Ss.subVectors(this.max, Zi),
        fi.subVectors(t.a, Zi),
        pi.subVectors(t.b, Zi),
        mi.subVectors(t.c, Zi),
        En.subVectors(pi, fi),
        Tn.subVectors(mi, pi),
        Gn.subVectors(fi, mi);
      let e = [
        0,
        -En.z,
        En.y,
        0,
        -Tn.z,
        Tn.y,
        0,
        -Gn.z,
        Gn.y,
        En.z,
        0,
        -En.x,
        Tn.z,
        0,
        -Tn.x,
        Gn.z,
        0,
        -Gn.x,
        -En.y,
        En.x,
        0,
        -Tn.y,
        Tn.x,
        0,
        -Gn.y,
        Gn.x,
        0,
      ];
      return !zr(e, fi, pi, mi, Ss) ||
        ((e = [1, 0, 0, 0, 1, 0, 0, 0, 1]), !zr(e, fi, pi, mi, Ss))
        ? !1
        : (bs.crossVectors(En, Tn),
          (e = [bs.x, bs.y, bs.z]),
          zr(e, fi, pi, mi, Ss));
    }
    clampPoint(t, e) {
      return e.copy(t).clamp(this.min, this.max);
    }
    distanceToPoint(t) {
      return this.clampPoint(t, Ye).distanceTo(t);
    }
    getBoundingSphere(t) {
      return (
        this.isEmpty()
          ? t.makeEmpty()
          : (this.getCenter(t.center),
            (t.radius = this.getSize(Ye).length() * 0.5)),
        t
      );
    }
    intersect(t) {
      return (
        this.min.max(t.min),
        this.max.min(t.max),
        this.isEmpty() && this.makeEmpty(),
        this
      );
    }
    union(t) {
      return this.min.min(t.min), this.max.max(t.max), this;
    }
    applyMatrix4(t) {
      return this.isEmpty()
        ? this
        : (ln[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(t),
          ln[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(t),
          ln[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(t),
          ln[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(t),
          ln[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(t),
          ln[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(t),
          ln[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(t),
          ln[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(t),
          this.setFromPoints(ln),
          this);
    }
    translate(t) {
      return this.min.add(t), this.max.add(t), this;
    }
    equals(t) {
      return t.min.equals(this.min) && t.max.equals(this.max);
    }
  },
  ln = [new I(), new I(), new I(), new I(), new I(), new I(), new I(), new I()],
  Ye = new I(),
  Ms = new ei(),
  fi = new I(),
  pi = new I(),
  mi = new I(),
  En = new I(),
  Tn = new I(),
  Gn = new I(),
  Zi = new I(),
  Ss = new I(),
  bs = new I(),
  Wn = new I();
function zr(i, t, e, n, s) {
  for (let r = 0, a = i.length - 3; r <= a; r += 3) {
    Wn.fromArray(i, r);
    let o = s.x * Math.abs(Wn.x) + s.y * Math.abs(Wn.y) + s.z * Math.abs(Wn.z),
      c = t.dot(Wn),
      l = e.dot(Wn),
      h = n.dot(Wn);
    if (Math.max(-Math.max(c, l, h), Math.min(c, l, h)) > o) return !1;
  }
  return !0;
}
var Jh = new ei(),
  Ji = new I(),
  kr = new I(),
  as = class {
    constructor(t = new I(), e = -1) {
      (this.isSphere = !0), (this.center = t), (this.radius = e);
    }
    set(t, e) {
      return this.center.copy(t), (this.radius = e), this;
    }
    setFromPoints(t, e) {
      let n = this.center;
      e !== void 0 ? n.copy(e) : Jh.setFromPoints(t).getCenter(n);
      let s = 0;
      for (let r = 0, a = t.length; r < a; r++)
        s = Math.max(s, n.distanceToSquared(t[r]));
      return (this.radius = Math.sqrt(s)), this;
    }
    copy(t) {
      return this.center.copy(t.center), (this.radius = t.radius), this;
    }
    isEmpty() {
      return this.radius < 0;
    }
    makeEmpty() {
      return this.center.set(0, 0, 0), (this.radius = -1), this;
    }
    containsPoint(t) {
      return t.distanceToSquared(this.center) <= this.radius * this.radius;
    }
    distanceToPoint(t) {
      return t.distanceTo(this.center) - this.radius;
    }
    intersectsSphere(t) {
      let e = this.radius + t.radius;
      return t.center.distanceToSquared(this.center) <= e * e;
    }
    intersectsBox(t) {
      return t.intersectsSphere(this);
    }
    intersectsPlane(t) {
      return Math.abs(t.distanceToPoint(this.center)) <= this.radius;
    }
    clampPoint(t, e) {
      let n = this.center.distanceToSquared(t);
      return (
        e.copy(t),
        n > this.radius * this.radius &&
          (e.sub(this.center).normalize(),
          e.multiplyScalar(this.radius).add(this.center)),
        e
      );
    }
    getBoundingBox(t) {
      return this.isEmpty()
        ? (t.makeEmpty(), t)
        : (t.set(this.center, this.center), t.expandByScalar(this.radius), t);
    }
    applyMatrix4(t) {
      return (
        this.center.applyMatrix4(t),
        (this.radius = this.radius * t.getMaxScaleOnAxis()),
        this
      );
    }
    translate(t) {
      return this.center.add(t), this;
    }
    expandByPoint(t) {
      if (this.isEmpty()) return this.center.copy(t), (this.radius = 0), this;
      Ji.subVectors(t, this.center);
      let e = Ji.lengthSq();
      if (e > this.radius * this.radius) {
        let n = Math.sqrt(e),
          s = (n - this.radius) * 0.5;
        this.center.addScaledVector(Ji, s / n), (this.radius += s);
      }
      return this;
    }
    union(t) {
      return t.isEmpty()
        ? this
        : this.isEmpty()
        ? (this.copy(t), this)
        : (this.center.equals(t.center) === !0
            ? (this.radius = Math.max(this.radius, t.radius))
            : (kr.subVectors(t.center, this.center).setLength(t.radius),
              this.expandByPoint(Ji.copy(t.center).add(kr)),
              this.expandByPoint(Ji.copy(t.center).sub(kr))),
          this);
    }
    equals(t) {
      return t.center.equals(this.center) && t.radius === this.radius;
    }
    clone() {
      return new this.constructor().copy(this);
    }
  },
  hn = new I(),
  Vr = new I(),
  ws = new I(),
  An = new I(),
  Hr = new I(),
  Es = new I(),
  Gr = new I(),
  to = class {
    constructor(t = new I(), e = new I(0, 0, -1)) {
      (this.origin = t), (this.direction = e);
    }
    set(t, e) {
      return this.origin.copy(t), this.direction.copy(e), this;
    }
    copy(t) {
      return this.origin.copy(t.origin), this.direction.copy(t.direction), this;
    }
    at(t, e) {
      return e.copy(this.origin).addScaledVector(this.direction, t);
    }
    lookAt(t) {
      return this.direction.copy(t).sub(this.origin).normalize(), this;
    }
    recast(t) {
      return this.origin.copy(this.at(t, hn)), this;
    }
    closestPointToPoint(t, e) {
      e.subVectors(t, this.origin);
      let n = e.dot(this.direction);
      return n < 0
        ? e.copy(this.origin)
        : e.copy(this.origin).addScaledVector(this.direction, n);
    }
    distanceToPoint(t) {
      return Math.sqrt(this.distanceSqToPoint(t));
    }
    distanceSqToPoint(t) {
      let e = hn.subVectors(t, this.origin).dot(this.direction);
      return e < 0
        ? this.origin.distanceToSquared(t)
        : (hn.copy(this.origin).addScaledVector(this.direction, e),
          hn.distanceToSquared(t));
    }
    distanceSqToSegment(t, e, n, s) {
      Vr.copy(t).add(e).multiplyScalar(0.5),
        ws.copy(e).sub(t).normalize(),
        An.copy(this.origin).sub(Vr);
      let r = t.distanceTo(e) * 0.5,
        a = -this.direction.dot(ws),
        o = An.dot(this.direction),
        c = -An.dot(ws),
        l = An.lengthSq(),
        h = Math.abs(1 - a * a),
        d,
        f,
        m,
        g;
      if (h > 0)
        if (((d = a * c - o), (f = a * o - c), (g = r * h), d >= 0))
          if (f >= -g)
            if (f <= g) {
              let _ = 1 / h;
              (d *= _),
                (f *= _),
                (m = d * (d + a * f + 2 * o) + f * (a * d + f + 2 * c) + l);
            } else
              (f = r),
                (d = Math.max(0, -(a * f + o))),
                (m = -d * d + f * (f + 2 * c) + l);
          else
            (f = -r),
              (d = Math.max(0, -(a * f + o))),
              (m = -d * d + f * (f + 2 * c) + l);
        else
          f <= -g
            ? ((d = Math.max(0, -(-a * r + o))),
              (f = d > 0 ? -r : Math.min(Math.max(-r, -c), r)),
              (m = -d * d + f * (f + 2 * c) + l))
            : f <= g
            ? ((d = 0),
              (f = Math.min(Math.max(-r, -c), r)),
              (m = f * (f + 2 * c) + l))
            : ((d = Math.max(0, -(a * r + o))),
              (f = d > 0 ? r : Math.min(Math.max(-r, -c), r)),
              (m = -d * d + f * (f + 2 * c) + l));
      else
        (f = a > 0 ? -r : r),
          (d = Math.max(0, -(a * f + o))),
          (m = -d * d + f * (f + 2 * c) + l);
      return (
        n && n.copy(this.origin).addScaledVector(this.direction, d),
        s && s.copy(Vr).addScaledVector(ws, f),
        m
      );
    }
    intersectSphere(t, e) {
      hn.subVectors(t.center, this.origin);
      let n = hn.dot(this.direction),
        s = hn.dot(hn) - n * n,
        r = t.radius * t.radius;
      if (s > r) return null;
      let a = Math.sqrt(r - s),
        o = n - a,
        c = n + a;
      return c < 0 ? null : o < 0 ? this.at(c, e) : this.at(o, e);
    }
    intersectsSphere(t) {
      return this.distanceSqToPoint(t.center) <= t.radius * t.radius;
    }
    distanceToPlane(t) {
      let e = t.normal.dot(this.direction);
      if (e === 0) return t.distanceToPoint(this.origin) === 0 ? 0 : null;
      let n = -(this.origin.dot(t.normal) + t.constant) / e;
      return n >= 0 ? n : null;
    }
    intersectPlane(t, e) {
      let n = this.distanceToPlane(t);
      return n === null ? null : this.at(n, e);
    }
    intersectsPlane(t) {
      let e = t.distanceToPoint(this.origin);
      return e === 0 || t.normal.dot(this.direction) * e < 0;
    }
    intersectBox(t, e) {
      let n,
        s,
        r,
        a,
        o,
        c,
        l = 1 / this.direction.x,
        h = 1 / this.direction.y,
        d = 1 / this.direction.z,
        f = this.origin;
      return (
        l >= 0
          ? ((n = (t.min.x - f.x) * l), (s = (t.max.x - f.x) * l))
          : ((n = (t.max.x - f.x) * l), (s = (t.min.x - f.x) * l)),
        h >= 0
          ? ((r = (t.min.y - f.y) * h), (a = (t.max.y - f.y) * h))
          : ((r = (t.max.y - f.y) * h), (a = (t.min.y - f.y) * h)),
        n > a ||
        r > s ||
        ((r > n || isNaN(n)) && (n = r),
        (a < s || isNaN(s)) && (s = a),
        d >= 0
          ? ((o = (t.min.z - f.z) * d), (c = (t.max.z - f.z) * d))
          : ((o = (t.max.z - f.z) * d), (c = (t.min.z - f.z) * d)),
        n > c || o > s) ||
        ((o > n || n !== n) && (n = o), (c < s || s !== s) && (s = c), s < 0)
          ? null
          : this.at(n >= 0 ? n : s, e)
      );
    }
    intersectsBox(t) {
      return this.intersectBox(t, hn) !== null;
    }
    intersectTriangle(t, e, n, s, r) {
      Hr.subVectors(e, t), Es.subVectors(n, t), Gr.crossVectors(Hr, Es);
      let a = this.direction.dot(Gr),
        o;
      if (a > 0) {
        if (s) return null;
        o = 1;
      } else if (a < 0) (o = -1), (a = -a);
      else return null;
      An.subVectors(this.origin, t);
      let c = o * this.direction.dot(Es.crossVectors(An, Es));
      if (c < 0) return null;
      let l = o * this.direction.dot(Hr.cross(An));
      if (l < 0 || c + l > a) return null;
      let h = -o * An.dot(Gr);
      return h < 0 ? null : this.at(h / a, r);
    }
    applyMatrix4(t) {
      return (
        this.origin.applyMatrix4(t), this.direction.transformDirection(t), this
      );
    }
    equals(t) {
      return t.origin.equals(this.origin) && t.direction.equals(this.direction);
    }
    clone() {
      return new this.constructor().copy(this);
    }
  },
  oe = class i {
    constructor(t, e, n, s, r, a, o, c, l, h, d, f, m, g, _, p) {
      (i.prototype.isMatrix4 = !0),
        (this.elements = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]),
        t !== void 0 &&
          this.set(t, e, n, s, r, a, o, c, l, h, d, f, m, g, _, p);
    }
    set(t, e, n, s, r, a, o, c, l, h, d, f, m, g, _, p) {
      let u = this.elements;
      return (
        (u[0] = t),
        (u[4] = e),
        (u[8] = n),
        (u[12] = s),
        (u[1] = r),
        (u[5] = a),
        (u[9] = o),
        (u[13] = c),
        (u[2] = l),
        (u[6] = h),
        (u[10] = d),
        (u[14] = f),
        (u[3] = m),
        (u[7] = g),
        (u[11] = _),
        (u[15] = p),
        this
      );
    }
    identity() {
      return this.set(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
    }
    clone() {
      return new i().fromArray(this.elements);
    }
    copy(t) {
      let e = this.elements,
        n = t.elements;
      return (
        (e[0] = n[0]),
        (e[1] = n[1]),
        (e[2] = n[2]),
        (e[3] = n[3]),
        (e[4] = n[4]),
        (e[5] = n[5]),
        (e[6] = n[6]),
        (e[7] = n[7]),
        (e[8] = n[8]),
        (e[9] = n[9]),
        (e[10] = n[10]),
        (e[11] = n[11]),
        (e[12] = n[12]),
        (e[13] = n[13]),
        (e[14] = n[14]),
        (e[15] = n[15]),
        this
      );
    }
    copyPosition(t) {
      let e = this.elements,
        n = t.elements;
      return (e[12] = n[12]), (e[13] = n[13]), (e[14] = n[14]), this;
    }
    setFromMatrix3(t) {
      let e = t.elements;
      return (
        this.set(
          e[0],
          e[3],
          e[6],
          0,
          e[1],
          e[4],
          e[7],
          0,
          e[2],
          e[5],
          e[8],
          0,
          0,
          0,
          0,
          1
        ),
        this
      );
    }
    extractBasis(t, e, n) {
      return (
        t.setFromMatrixColumn(this, 0),
        e.setFromMatrixColumn(this, 1),
        n.setFromMatrixColumn(this, 2),
        this
      );
    }
    makeBasis(t, e, n) {
      return (
        this.set(
          t.x,
          e.x,
          n.x,
          0,
          t.y,
          e.y,
          n.y,
          0,
          t.z,
          e.z,
          n.z,
          0,
          0,
          0,
          0,
          1
        ),
        this
      );
    }
    extractRotation(t) {
      let e = this.elements,
        n = t.elements,
        s = 1 / gi.setFromMatrixColumn(t, 0).length(),
        r = 1 / gi.setFromMatrixColumn(t, 1).length(),
        a = 1 / gi.setFromMatrixColumn(t, 2).length();
      return (
        (e[0] = n[0] * s),
        (e[1] = n[1] * s),
        (e[2] = n[2] * s),
        (e[3] = 0),
        (e[4] = n[4] * r),
        (e[5] = n[5] * r),
        (e[6] = n[6] * r),
        (e[7] = 0),
        (e[8] = n[8] * a),
        (e[9] = n[9] * a),
        (e[10] = n[10] * a),
        (e[11] = 0),
        (e[12] = 0),
        (e[13] = 0),
        (e[14] = 0),
        (e[15] = 1),
        this
      );
    }
    makeRotationFromEuler(t) {
      let e = this.elements,
        n = t.x,
        s = t.y,
        r = t.z,
        a = Math.cos(n),
        o = Math.sin(n),
        c = Math.cos(s),
        l = Math.sin(s),
        h = Math.cos(r),
        d = Math.sin(r);
      if (t.order === "XYZ") {
        let f = a * h,
          m = a * d,
          g = o * h,
          _ = o * d;
        (e[0] = c * h),
          (e[4] = -c * d),
          (e[8] = l),
          (e[1] = m + g * l),
          (e[5] = f - _ * l),
          (e[9] = -o * c),
          (e[2] = _ - f * l),
          (e[6] = g + m * l),
          (e[10] = a * c);
      } else if (t.order === "YXZ") {
        let f = c * h,
          m = c * d,
          g = l * h,
          _ = l * d;
        (e[0] = f + _ * o),
          (e[4] = g * o - m),
          (e[8] = a * l),
          (e[1] = a * d),
          (e[5] = a * h),
          (e[9] = -o),
          (e[2] = m * o - g),
          (e[6] = _ + f * o),
          (e[10] = a * c);
      } else if (t.order === "ZXY") {
        let f = c * h,
          m = c * d,
          g = l * h,
          _ = l * d;
        (e[0] = f - _ * o),
          (e[4] = -a * d),
          (e[8] = g + m * o),
          (e[1] = m + g * o),
          (e[5] = a * h),
          (e[9] = _ - f * o),
          (e[2] = -a * l),
          (e[6] = o),
          (e[10] = a * c);
      } else if (t.order === "ZYX") {
        let f = a * h,
          m = a * d,
          g = o * h,
          _ = o * d;
        (e[0] = c * h),
          (e[4] = g * l - m),
          (e[8] = f * l + _),
          (e[1] = c * d),
          (e[5] = _ * l + f),
          (e[9] = m * l - g),
          (e[2] = -l),
          (e[6] = o * c),
          (e[10] = a * c);
      } else if (t.order === "YZX") {
        let f = a * c,
          m = a * l,
          g = o * c,
          _ = o * l;
        (e[0] = c * h),
          (e[4] = _ - f * d),
          (e[8] = g * d + m),
          (e[1] = d),
          (e[5] = a * h),
          (e[9] = -o * h),
          (e[2] = -l * h),
          (e[6] = m * d + g),
          (e[10] = f - _ * d);
      } else if (t.order === "XZY") {
        let f = a * c,
          m = a * l,
          g = o * c,
          _ = o * l;
        (e[0] = c * h),
          (e[4] = -d),
          (e[8] = l * h),
          (e[1] = f * d + _),
          (e[5] = a * h),
          (e[9] = m * d - g),
          (e[2] = g * d - m),
          (e[6] = o * h),
          (e[10] = _ * d + f);
      }
      return (
        (e[3] = 0),
        (e[7] = 0),
        (e[11] = 0),
        (e[12] = 0),
        (e[13] = 0),
        (e[14] = 0),
        (e[15] = 1),
        this
      );
    }
    makeRotationFromQuaternion(t) {
      return this.compose($h, t, Kh);
    }
    lookAt(t, e, n) {
      let s = this.elements;
      return (
        De.subVectors(t, e),
        De.lengthSq() === 0 && (De.z = 1),
        De.normalize(),
        Rn.crossVectors(n, De),
        Rn.lengthSq() === 0 &&
          (Math.abs(n.z) === 1 ? (De.x += 1e-4) : (De.z += 1e-4),
          De.normalize(),
          Rn.crossVectors(n, De)),
        Rn.normalize(),
        Ts.crossVectors(De, Rn),
        (s[0] = Rn.x),
        (s[4] = Ts.x),
        (s[8] = De.x),
        (s[1] = Rn.y),
        (s[5] = Ts.y),
        (s[9] = De.y),
        (s[2] = Rn.z),
        (s[6] = Ts.z),
        (s[10] = De.z),
        this
      );
    }
    multiply(t) {
      return this.multiplyMatrices(this, t);
    }
    premultiply(t) {
      return this.multiplyMatrices(t, this);
    }
    multiplyMatrices(t, e) {
      let n = t.elements,
        s = e.elements,
        r = this.elements,
        a = n[0],
        o = n[4],
        c = n[8],
        l = n[12],
        h = n[1],
        d = n[5],
        f = n[9],
        m = n[13],
        g = n[2],
        _ = n[6],
        p = n[10],
        u = n[14],
        b = n[3],
        v = n[7],
        y = n[11],
        L = n[15],
        A = s[0],
        R = s[4],
        N = s[8],
        E = s[12],
        S = s[1],
        C = s[5],
        q = s[9],
        z = s[13],
        H = s[2],
        $ = s[6],
        G = s[10],
        tt = s[14],
        k = s[3],
        ot = s[7],
        pt = s[11],
        yt = s[15];
      return (
        (r[0] = a * A + o * S + c * H + l * k),
        (r[4] = a * R + o * C + c * $ + l * ot),
        (r[8] = a * N + o * q + c * G + l * pt),
        (r[12] = a * E + o * z + c * tt + l * yt),
        (r[1] = h * A + d * S + f * H + m * k),
        (r[5] = h * R + d * C + f * $ + m * ot),
        (r[9] = h * N + d * q + f * G + m * pt),
        (r[13] = h * E + d * z + f * tt + m * yt),
        (r[2] = g * A + _ * S + p * H + u * k),
        (r[6] = g * R + _ * C + p * $ + u * ot),
        (r[10] = g * N + _ * q + p * G + u * pt),
        (r[14] = g * E + _ * z + p * tt + u * yt),
        (r[3] = b * A + v * S + y * H + L * k),
        (r[7] = b * R + v * C + y * $ + L * ot),
        (r[11] = b * N + v * q + y * G + L * pt),
        (r[15] = b * E + v * z + y * tt + L * yt),
        this
      );
    }
    multiplyScalar(t) {
      let e = this.elements;
      return (
        (e[0] *= t),
        (e[4] *= t),
        (e[8] *= t),
        (e[12] *= t),
        (e[1] *= t),
        (e[5] *= t),
        (e[9] *= t),
        (e[13] *= t),
        (e[2] *= t),
        (e[6] *= t),
        (e[10] *= t),
        (e[14] *= t),
        (e[3] *= t),
        (e[7] *= t),
        (e[11] *= t),
        (e[15] *= t),
        this
      );
    }
    determinant() {
      let t = this.elements,
        e = t[0],
        n = t[4],
        s = t[8],
        r = t[12],
        a = t[1],
        o = t[5],
        c = t[9],
        l = t[13],
        h = t[2],
        d = t[6],
        f = t[10],
        m = t[14],
        g = t[3],
        _ = t[7],
        p = t[11],
        u = t[15];
      return (
        g *
          (+r * c * d -
            s * l * d -
            r * o * f +
            n * l * f +
            s * o * m -
            n * c * m) +
        _ *
          (+e * c * m -
            e * l * f +
            r * a * f -
            s * a * m +
            s * l * h -
            r * c * h) +
        p *
          (+e * l * d -
            e * o * m -
            r * a * d +
            n * a * m +
            r * o * h -
            n * l * h) +
        u *
          (-s * o * h -
            e * c * d +
            e * o * f +
            s * a * d -
            n * a * f +
            n * c * h)
      );
    }
    transpose() {
      let t = this.elements,
        e;
      return (
        (e = t[1]),
        (t[1] = t[4]),
        (t[4] = e),
        (e = t[2]),
        (t[2] = t[8]),
        (t[8] = e),
        (e = t[6]),
        (t[6] = t[9]),
        (t[9] = e),
        (e = t[3]),
        (t[3] = t[12]),
        (t[12] = e),
        (e = t[7]),
        (t[7] = t[13]),
        (t[13] = e),
        (e = t[11]),
        (t[11] = t[14]),
        (t[14] = e),
        this
      );
    }
    setPosition(t, e, n) {
      let s = this.elements;
      return (
        t.isVector3
          ? ((s[12] = t.x), (s[13] = t.y), (s[14] = t.z))
          : ((s[12] = t), (s[13] = e), (s[14] = n)),
        this
      );
    }
    invert() {
      let t = this.elements,
        e = t[0],
        n = t[1],
        s = t[2],
        r = t[3],
        a = t[4],
        o = t[5],
        c = t[6],
        l = t[7],
        h = t[8],
        d = t[9],
        f = t[10],
        m = t[11],
        g = t[12],
        _ = t[13],
        p = t[14],
        u = t[15],
        b =
          d * p * l - _ * f * l + _ * c * m - o * p * m - d * c * u + o * f * u,
        v =
          g * f * l - h * p * l - g * c * m + a * p * m + h * c * u - a * f * u,
        y =
          h * _ * l - g * d * l + g * o * m - a * _ * m - h * o * u + a * d * u,
        L =
          g * d * c - h * _ * c - g * o * f + a * _ * f + h * o * p - a * d * p,
        A = e * b + n * v + s * y + r * L;
      if (A === 0)
        return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
      let R = 1 / A;
      return (
        (t[0] = b * R),
        (t[1] =
          (_ * f * r -
            d * p * r -
            _ * s * m +
            n * p * m +
            d * s * u -
            n * f * u) *
          R),
        (t[2] =
          (o * p * r -
            _ * c * r +
            _ * s * l -
            n * p * l -
            o * s * u +
            n * c * u) *
          R),
        (t[3] =
          (d * c * r -
            o * f * r -
            d * s * l +
            n * f * l +
            o * s * m -
            n * c * m) *
          R),
        (t[4] = v * R),
        (t[5] =
          (h * p * r -
            g * f * r +
            g * s * m -
            e * p * m -
            h * s * u +
            e * f * u) *
          R),
        (t[6] =
          (g * c * r -
            a * p * r -
            g * s * l +
            e * p * l +
            a * s * u -
            e * c * u) *
          R),
        (t[7] =
          (a * f * r -
            h * c * r +
            h * s * l -
            e * f * l -
            a * s * m +
            e * c * m) *
          R),
        (t[8] = y * R),
        (t[9] =
          (g * d * r -
            h * _ * r -
            g * n * m +
            e * _ * m +
            h * n * u -
            e * d * u) *
          R),
        (t[10] =
          (a * _ * r -
            g * o * r +
            g * n * l -
            e * _ * l -
            a * n * u +
            e * o * u) *
          R),
        (t[11] =
          (h * o * r -
            a * d * r -
            h * n * l +
            e * d * l +
            a * n * m -
            e * o * m) *
          R),
        (t[12] = L * R),
        (t[13] =
          (h * _ * s -
            g * d * s +
            g * n * f -
            e * _ * f -
            h * n * p +
            e * d * p) *
          R),
        (t[14] =
          (g * o * s -
            a * _ * s -
            g * n * c +
            e * _ * c +
            a * n * p -
            e * o * p) *
          R),
        (t[15] =
          (a * d * s -
            h * o * s +
            h * n * c -
            e * d * c -
            a * n * f +
            e * o * f) *
          R),
        this
      );
    }
    scale(t) {
      let e = this.elements,
        n = t.x,
        s = t.y,
        r = t.z;
      return (
        (e[0] *= n),
        (e[4] *= s),
        (e[8] *= r),
        (e[1] *= n),
        (e[5] *= s),
        (e[9] *= r),
        (e[2] *= n),
        (e[6] *= s),
        (e[10] *= r),
        (e[3] *= n),
        (e[7] *= s),
        (e[11] *= r),
        this
      );
    }
    getMaxScaleOnAxis() {
      let t = this.elements,
        e = t[0] * t[0] + t[1] * t[1] + t[2] * t[2],
        n = t[4] * t[4] + t[5] * t[5] + t[6] * t[6],
        s = t[8] * t[8] + t[9] * t[9] + t[10] * t[10];
      return Math.sqrt(Math.max(e, n, s));
    }
    makeTranslation(t, e, n) {
      return (
        t.isVector3
          ? this.set(1, 0, 0, t.x, 0, 1, 0, t.y, 0, 0, 1, t.z, 0, 0, 0, 1)
          : this.set(1, 0, 0, t, 0, 1, 0, e, 0, 0, 1, n, 0, 0, 0, 1),
        this
      );
    }
    makeRotationX(t) {
      let e = Math.cos(t),
        n = Math.sin(t);
      return this.set(1, 0, 0, 0, 0, e, -n, 0, 0, n, e, 0, 0, 0, 0, 1), this;
    }
    makeRotationY(t) {
      let e = Math.cos(t),
        n = Math.sin(t);
      return this.set(e, 0, n, 0, 0, 1, 0, 0, -n, 0, e, 0, 0, 0, 0, 1), this;
    }
    makeRotationZ(t) {
      let e = Math.cos(t),
        n = Math.sin(t);
      return this.set(e, -n, 0, 0, n, e, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
    }
    makeRotationAxis(t, e) {
      let n = Math.cos(e),
        s = Math.sin(e),
        r = 1 - n,
        a = t.x,
        o = t.y,
        c = t.z,
        l = r * a,
        h = r * o;
      return (
        this.set(
          l * a + n,
          l * o - s * c,
          l * c + s * o,
          0,
          l * o + s * c,
          h * o + n,
          h * c - s * a,
          0,
          l * c - s * o,
          h * c + s * a,
          r * c * c + n,
          0,
          0,
          0,
          0,
          1
        ),
        this
      );
    }
    makeScale(t, e, n) {
      return this.set(t, 0, 0, 0, 0, e, 0, 0, 0, 0, n, 0, 0, 0, 0, 1), this;
    }
    makeShear(t, e, n, s, r, a) {
      return this.set(1, n, r, 0, t, 1, a, 0, e, s, 1, 0, 0, 0, 0, 1), this;
    }
    compose(t, e, n) {
      let s = this.elements,
        r = e._x,
        a = e._y,
        o = e._z,
        c = e._w,
        l = r + r,
        h = a + a,
        d = o + o,
        f = r * l,
        m = r * h,
        g = r * d,
        _ = a * h,
        p = a * d,
        u = o * d,
        b = c * l,
        v = c * h,
        y = c * d,
        L = n.x,
        A = n.y,
        R = n.z;
      return (
        (s[0] = (1 - (_ + u)) * L),
        (s[1] = (m + y) * L),
        (s[2] = (g - v) * L),
        (s[3] = 0),
        (s[4] = (m - y) * A),
        (s[5] = (1 - (f + u)) * A),
        (s[6] = (p + b) * A),
        (s[7] = 0),
        (s[8] = (g + v) * R),
        (s[9] = (p - b) * R),
        (s[10] = (1 - (f + _)) * R),
        (s[11] = 0),
        (s[12] = t.x),
        (s[13] = t.y),
        (s[14] = t.z),
        (s[15] = 1),
        this
      );
    }
    decompose(t, e, n) {
      let s = this.elements,
        r = gi.set(s[0], s[1], s[2]).length(),
        a = gi.set(s[4], s[5], s[6]).length(),
        o = gi.set(s[8], s[9], s[10]).length();
      this.determinant() < 0 && (r = -r),
        (t.x = s[12]),
        (t.y = s[13]),
        (t.z = s[14]),
        Ze.copy(this);
      let l = 1 / r,
        h = 1 / a,
        d = 1 / o;
      return (
        (Ze.elements[0] *= l),
        (Ze.elements[1] *= l),
        (Ze.elements[2] *= l),
        (Ze.elements[4] *= h),
        (Ze.elements[5] *= h),
        (Ze.elements[6] *= h),
        (Ze.elements[8] *= d),
        (Ze.elements[9] *= d),
        (Ze.elements[10] *= d),
        e.setFromRotationMatrix(Ze),
        (n.x = r),
        (n.y = a),
        (n.z = o),
        this
      );
    }
    makePerspective(t, e, n, s, r, a, o = _n) {
      let c = this.elements,
        l = (2 * r) / (e - t),
        h = (2 * r) / (n - s),
        d = (e + t) / (e - t),
        f = (n + s) / (n - s),
        m,
        g;
      if (o === _n) (m = -(a + r) / (a - r)), (g = (-2 * a * r) / (a - r));
      else if (o === Ks) (m = -a / (a - r)), (g = (-a * r) / (a - r));
      else
        throw new Error(
          "THREE.Matrix4.makePerspective(): Invalid coordinate system: " + o
        );
      return (
        (c[0] = l),
        (c[4] = 0),
        (c[8] = d),
        (c[12] = 0),
        (c[1] = 0),
        (c[5] = h),
        (c[9] = f),
        (c[13] = 0),
        (c[2] = 0),
        (c[6] = 0),
        (c[10] = m),
        (c[14] = g),
        (c[3] = 0),
        (c[7] = 0),
        (c[11] = -1),
        (c[15] = 0),
        this
      );
    }
    makeOrthographic(t, e, n, s, r, a, o = _n) {
      let c = this.elements,
        l = 1 / (e - t),
        h = 1 / (n - s),
        d = 1 / (a - r),
        f = (e + t) * l,
        m = (n + s) * h,
        g,
        _;
      if (o === _n) (g = (a + r) * d), (_ = -2 * d);
      else if (o === Ks) (g = r * d), (_ = -1 * d);
      else
        throw new Error(
          "THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + o
        );
      return (
        (c[0] = 2 * l),
        (c[4] = 0),
        (c[8] = 0),
        (c[12] = -f),
        (c[1] = 0),
        (c[5] = 2 * h),
        (c[9] = 0),
        (c[13] = -m),
        (c[2] = 0),
        (c[6] = 0),
        (c[10] = _),
        (c[14] = -g),
        (c[3] = 0),
        (c[7] = 0),
        (c[11] = 0),
        (c[15] = 1),
        this
      );
    }
    equals(t) {
      let e = this.elements,
        n = t.elements;
      for (let s = 0; s < 16; s++) if (e[s] !== n[s]) return !1;
      return !0;
    }
    fromArray(t, e = 0) {
      for (let n = 0; n < 16; n++) this.elements[n] = t[n + e];
      return this;
    }
    toArray(t = [], e = 0) {
      let n = this.elements;
      return (
        (t[e] = n[0]),
        (t[e + 1] = n[1]),
        (t[e + 2] = n[2]),
        (t[e + 3] = n[3]),
        (t[e + 4] = n[4]),
        (t[e + 5] = n[5]),
        (t[e + 6] = n[6]),
        (t[e + 7] = n[7]),
        (t[e + 8] = n[8]),
        (t[e + 9] = n[9]),
        (t[e + 10] = n[10]),
        (t[e + 11] = n[11]),
        (t[e + 12] = n[12]),
        (t[e + 13] = n[13]),
        (t[e + 14] = n[14]),
        (t[e + 15] = n[15]),
        t
      );
    }
  },
  gi = new I(),
  Ze = new oe(),
  $h = new I(0, 0, 0),
  Kh = new I(1, 1, 1),
  Rn = new I(),
  Ts = new I(),
  De = new I(),
  Ic = new oe(),
  Pc = new Fn(),
  rn = class i {
    constructor(t = 0, e = 0, n = 0, s = i.DEFAULT_ORDER) {
      (this.isEuler = !0),
        (this._x = t),
        (this._y = e),
        (this._z = n),
        (this._order = s);
    }
    get x() {
      return this._x;
    }
    set x(t) {
      (this._x = t), this._onChangeCallback();
    }
    get y() {
      return this._y;
    }
    set y(t) {
      (this._y = t), this._onChangeCallback();
    }
    get z() {
      return this._z;
    }
    set z(t) {
      (this._z = t), this._onChangeCallback();
    }
    get order() {
      return this._order;
    }
    set order(t) {
      (this._order = t), this._onChangeCallback();
    }
    set(t, e, n, s = this._order) {
      return (
        (this._x = t),
        (this._y = e),
        (this._z = n),
        (this._order = s),
        this._onChangeCallback(),
        this
      );
    }
    clone() {
      return new this.constructor(this._x, this._y, this._z, this._order);
    }
    copy(t) {
      return (
        (this._x = t._x),
        (this._y = t._y),
        (this._z = t._z),
        (this._order = t._order),
        this._onChangeCallback(),
        this
      );
    }
    setFromRotationMatrix(t, e = this._order, n = !0) {
      let s = t.elements,
        r = s[0],
        a = s[4],
        o = s[8],
        c = s[1],
        l = s[5],
        h = s[9],
        d = s[2],
        f = s[6],
        m = s[10];
      switch (e) {
        case "XYZ":
          (this._y = Math.asin(ve(o, -1, 1))),
            Math.abs(o) < 0.9999999
              ? ((this._x = Math.atan2(-h, m)), (this._z = Math.atan2(-a, r)))
              : ((this._x = Math.atan2(f, l)), (this._z = 0));
          break;
        case "YXZ":
          (this._x = Math.asin(-ve(h, -1, 1))),
            Math.abs(h) < 0.9999999
              ? ((this._y = Math.atan2(o, m)), (this._z = Math.atan2(c, l)))
              : ((this._y = Math.atan2(-d, r)), (this._z = 0));
          break;
        case "ZXY":
          (this._x = Math.asin(ve(f, -1, 1))),
            Math.abs(f) < 0.9999999
              ? ((this._y = Math.atan2(-d, m)), (this._z = Math.atan2(-a, l)))
              : ((this._y = 0), (this._z = Math.atan2(c, r)));
          break;
        case "ZYX":
          (this._y = Math.asin(-ve(d, -1, 1))),
            Math.abs(d) < 0.9999999
              ? ((this._x = Math.atan2(f, m)), (this._z = Math.atan2(c, r)))
              : ((this._x = 0), (this._z = Math.atan2(-a, l)));
          break;
        case "YZX":
          (this._z = Math.asin(ve(c, -1, 1))),
            Math.abs(c) < 0.9999999
              ? ((this._x = Math.atan2(-h, l)), (this._y = Math.atan2(-d, r)))
              : ((this._x = 0), (this._y = Math.atan2(o, m)));
          break;
        case "XZY":
          (this._z = Math.asin(-ve(a, -1, 1))),
            Math.abs(a) < 0.9999999
              ? ((this._x = Math.atan2(f, l)), (this._y = Math.atan2(o, r)))
              : ((this._x = Math.atan2(-h, m)), (this._y = 0));
          break;
        default:
          console.warn(
            "THREE.Euler: .setFromRotationMatrix() encountered an unknown order: " +
              e
          );
      }
      return (this._order = e), n === !0 && this._onChangeCallback(), this;
    }
    setFromQuaternion(t, e, n) {
      return (
        Ic.makeRotationFromQuaternion(t), this.setFromRotationMatrix(Ic, e, n)
      );
    }
    setFromVector3(t, e = this._order) {
      return this.set(t.x, t.y, t.z, e);
    }
    reorder(t) {
      return Pc.setFromEuler(this), this.setFromQuaternion(Pc, t);
    }
    equals(t) {
      return (
        t._x === this._x &&
        t._y === this._y &&
        t._z === this._z &&
        t._order === this._order
      );
    }
    fromArray(t) {
      return (
        (this._x = t[0]),
        (this._y = t[1]),
        (this._z = t[2]),
        t[3] !== void 0 && (this._order = t[3]),
        this._onChangeCallback(),
        this
      );
    }
    toArray(t = [], e = 0) {
      return (
        (t[e] = this._x),
        (t[e + 1] = this._y),
        (t[e + 2] = this._z),
        (t[e + 3] = this._order),
        t
      );
    }
    _onChange(t) {
      return (this._onChangeCallback = t), this;
    }
    _onChangeCallback() {}
    *[Symbol.iterator]() {
      yield this._x, yield this._y, yield this._z, yield this._order;
    }
  };
rn.DEFAULT_ORDER = "XYZ";
var er = class {
    constructor() {
      this.mask = 1;
    }
    set(t) {
      this.mask = ((1 << t) | 0) >>> 0;
    }
    enable(t) {
      this.mask |= (1 << t) | 0;
    }
    enableAll() {
      this.mask = -1;
    }
    toggle(t) {
      this.mask ^= (1 << t) | 0;
    }
    disable(t) {
      this.mask &= ~((1 << t) | 0);
    }
    disableAll() {
      this.mask = 0;
    }
    test(t) {
      return (this.mask & t.mask) !== 0;
    }
    isEnabled(t) {
      return (this.mask & ((1 << t) | 0)) !== 0;
    }
  },
  Qh = 0,
  Lc = new I(),
  _i = new Fn(),
  un = new oe(),
  As = new I(),
  $i = new I(),
  jh = new I(),
  tu = new Fn(),
  Dc = new I(1, 0, 0),
  Uc = new I(0, 1, 0),
  Nc = new I(0, 0, 1),
  Fc = { type: "added" },
  eu = { type: "removed" },
  xi = { type: "childadded", child: null },
  Wr = { type: "childremoved", child: null },
  Pe = class i extends Nn {
    constructor() {
      super(),
        (this.isObject3D = !0),
        Object.defineProperty(this, "id", { value: Qh++ }),
        (this.uuid = Vi()),
        (this.name = ""),
        (this.type = "Object3D"),
        (this.parent = null),
        (this.children = []),
        (this.up = i.DEFAULT_UP.clone());
      let t = new I(),
        e = new rn(),
        n = new Fn(),
        s = new I(1, 1, 1);
      function r() {
        n.setFromEuler(e, !1);
      }
      function a() {
        e.setFromQuaternion(n, void 0, !1);
      }
      e._onChange(r),
        n._onChange(a),
        Object.defineProperties(this, {
          position: { configurable: !0, enumerable: !0, value: t },
          rotation: { configurable: !0, enumerable: !0, value: e },
          quaternion: { configurable: !0, enumerable: !0, value: n },
          scale: { configurable: !0, enumerable: !0, value: s },
          modelViewMatrix: { value: new oe() },
          normalMatrix: { value: new Bt() },
        }),
        (this.matrix = new oe()),
        (this.matrixWorld = new oe()),
        (this.matrixAutoUpdate = i.DEFAULT_MATRIX_AUTO_UPDATE),
        (this.matrixWorldAutoUpdate = i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE),
        (this.matrixWorldNeedsUpdate = !1),
        (this.layers = new er()),
        (this.visible = !0),
        (this.castShadow = !1),
        (this.receiveShadow = !1),
        (this.frustumCulled = !0),
        (this.renderOrder = 0),
        (this.animations = []),
        (this.userData = {});
    }
    onBeforeShadow() {}
    onAfterShadow() {}
    onBeforeRender() {}
    onAfterRender() {}
    applyMatrix4(t) {
      this.matrixAutoUpdate && this.updateMatrix(),
        this.matrix.premultiply(t),
        this.matrix.decompose(this.position, this.quaternion, this.scale);
    }
    applyQuaternion(t) {
      return this.quaternion.premultiply(t), this;
    }
    setRotationFromAxisAngle(t, e) {
      this.quaternion.setFromAxisAngle(t, e);
    }
    setRotationFromEuler(t) {
      this.quaternion.setFromEuler(t, !0);
    }
    setRotationFromMatrix(t) {
      this.quaternion.setFromRotationMatrix(t);
    }
    setRotationFromQuaternion(t) {
      this.quaternion.copy(t);
    }
    rotateOnAxis(t, e) {
      return _i.setFromAxisAngle(t, e), this.quaternion.multiply(_i), this;
    }
    rotateOnWorldAxis(t, e) {
      return _i.setFromAxisAngle(t, e), this.quaternion.premultiply(_i), this;
    }
    rotateX(t) {
      return this.rotateOnAxis(Dc, t);
    }
    rotateY(t) {
      return this.rotateOnAxis(Uc, t);
    }
    rotateZ(t) {
      return this.rotateOnAxis(Nc, t);
    }
    translateOnAxis(t, e) {
      return (
        Lc.copy(t).applyQuaternion(this.quaternion),
        this.position.add(Lc.multiplyScalar(e)),
        this
      );
    }
    translateX(t) {
      return this.translateOnAxis(Dc, t);
    }
    translateY(t) {
      return this.translateOnAxis(Uc, t);
    }
    translateZ(t) {
      return this.translateOnAxis(Nc, t);
    }
    localToWorld(t) {
      return this.updateWorldMatrix(!0, !1), t.applyMatrix4(this.matrixWorld);
    }
    worldToLocal(t) {
      return (
        this.updateWorldMatrix(!0, !1),
        t.applyMatrix4(un.copy(this.matrixWorld).invert())
      );
    }
    lookAt(t, e, n) {
      t.isVector3 ? As.copy(t) : As.set(t, e, n);
      let s = this.parent;
      this.updateWorldMatrix(!0, !1),
        $i.setFromMatrixPosition(this.matrixWorld),
        this.isCamera || this.isLight
          ? un.lookAt($i, As, this.up)
          : un.lookAt(As, $i, this.up),
        this.quaternion.setFromRotationMatrix(un),
        s &&
          (un.extractRotation(s.matrixWorld),
          _i.setFromRotationMatrix(un),
          this.quaternion.premultiply(_i.invert()));
    }
    add(t) {
      if (arguments.length > 1) {
        for (let e = 0; e < arguments.length; e++) this.add(arguments[e]);
        return this;
      }
      return t === this
        ? (console.error(
            "THREE.Object3D.add: object can't be added as a child of itself.",
            t
          ),
          this)
        : (t && t.isObject3D
            ? (t.removeFromParent(),
              (t.parent = this),
              this.children.push(t),
              t.dispatchEvent(Fc),
              (xi.child = t),
              this.dispatchEvent(xi),
              (xi.child = null))
            : console.error(
                "THREE.Object3D.add: object not an instance of THREE.Object3D.",
                t
              ),
          this);
    }
    remove(t) {
      if (arguments.length > 1) {
        for (let n = 0; n < arguments.length; n++) this.remove(arguments[n]);
        return this;
      }
      let e = this.children.indexOf(t);
      return (
        e !== -1 &&
          ((t.parent = null),
          this.children.splice(e, 1),
          t.dispatchEvent(eu),
          (Wr.child = t),
          this.dispatchEvent(Wr),
          (Wr.child = null)),
        this
      );
    }
    removeFromParent() {
      let t = this.parent;
      return t !== null && t.remove(this), this;
    }
    clear() {
      return this.remove(...this.children);
    }
    attach(t) {
      return (
        this.updateWorldMatrix(!0, !1),
        un.copy(this.matrixWorld).invert(),
        t.parent !== null &&
          (t.parent.updateWorldMatrix(!0, !1),
          un.multiply(t.parent.matrixWorld)),
        t.applyMatrix4(un),
        t.removeFromParent(),
        (t.parent = this),
        this.children.push(t),
        t.updateWorldMatrix(!1, !0),
        t.dispatchEvent(Fc),
        (xi.child = t),
        this.dispatchEvent(xi),
        (xi.child = null),
        this
      );
    }
    getObjectById(t) {
      return this.getObjectByProperty("id", t);
    }
    getObjectByName(t) {
      return this.getObjectByProperty("name", t);
    }
    getObjectByProperty(t, e) {
      if (this[t] === e) return this;
      for (let n = 0, s = this.children.length; n < s; n++) {
        let a = this.children[n].getObjectByProperty(t, e);
        if (a !== void 0) return a;
      }
    }
    getObjectsByProperty(t, e, n = []) {
      this[t] === e && n.push(this);
      let s = this.children;
      for (let r = 0, a = s.length; r < a; r++)
        s[r].getObjectsByProperty(t, e, n);
      return n;
    }
    getWorldPosition(t) {
      return (
        this.updateWorldMatrix(!0, !1),
        t.setFromMatrixPosition(this.matrixWorld)
      );
    }
    getWorldQuaternion(t) {
      return (
        this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose($i, t, jh), t
      );
    }
    getWorldScale(t) {
      return (
        this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose($i, tu, t), t
      );
    }
    getWorldDirection(t) {
      this.updateWorldMatrix(!0, !1);
      let e = this.matrixWorld.elements;
      return t.set(e[8], e[9], e[10]).normalize();
    }
    raycast() {}
    traverse(t) {
      t(this);
      let e = this.children;
      for (let n = 0, s = e.length; n < s; n++) e[n].traverse(t);
    }
    traverseVisible(t) {
      if (this.visible === !1) return;
      t(this);
      let e = this.children;
      for (let n = 0, s = e.length; n < s; n++) e[n].traverseVisible(t);
    }
    traverseAncestors(t) {
      let e = this.parent;
      e !== null && (t(e), e.traverseAncestors(t));
    }
    updateMatrix() {
      this.matrix.compose(this.position, this.quaternion, this.scale),
        (this.matrixWorldNeedsUpdate = !0);
    }
    updateMatrixWorld(t) {
      this.matrixAutoUpdate && this.updateMatrix(),
        (this.matrixWorldNeedsUpdate || t) &&
          (this.matrixWorldAutoUpdate === !0 &&
            (this.parent === null
              ? this.matrixWorld.copy(this.matrix)
              : this.matrixWorld.multiplyMatrices(
                  this.parent.matrixWorld,
                  this.matrix
                )),
          (this.matrixWorldNeedsUpdate = !1),
          (t = !0));
      let e = this.children;
      for (let n = 0, s = e.length; n < s; n++) e[n].updateMatrixWorld(t);
    }
    updateWorldMatrix(t, e) {
      let n = this.parent;
      if (
        (t === !0 && n !== null && n.updateWorldMatrix(!0, !1),
        this.matrixAutoUpdate && this.updateMatrix(),
        this.matrixWorldAutoUpdate === !0 &&
          (this.parent === null
            ? this.matrixWorld.copy(this.matrix)
            : this.matrixWorld.multiplyMatrices(
                this.parent.matrixWorld,
                this.matrix
              )),
        e === !0)
      ) {
        let s = this.children;
        for (let r = 0, a = s.length; r < a; r++)
          s[r].updateWorldMatrix(!1, !0);
      }
    }
    toJSON(t) {
      let e = t === void 0 || typeof t == "string",
        n = {};
      e &&
        ((t = {
          geometries: {},
          materials: {},
          textures: {},
          images: {},
          shapes: {},
          skeletons: {},
          animations: {},
          nodes: {},
        }),
        (n.metadata = {
          version: 4.6,
          type: "Object",
          generator: "Object3D.toJSON",
        }));
      let s = {};
      (s.uuid = this.uuid),
        (s.type = this.type),
        this.name !== "" && (s.name = this.name),
        this.castShadow === !0 && (s.castShadow = !0),
        this.receiveShadow === !0 && (s.receiveShadow = !0),
        this.visible === !1 && (s.visible = !1),
        this.frustumCulled === !1 && (s.frustumCulled = !1),
        this.renderOrder !== 0 && (s.renderOrder = this.renderOrder),
        Object.keys(this.userData).length > 0 && (s.userData = this.userData),
        (s.layers = this.layers.mask),
        (s.matrix = this.matrix.toArray()),
        (s.up = this.up.toArray()),
        this.matrixAutoUpdate === !1 && (s.matrixAutoUpdate = !1),
        this.isInstancedMesh &&
          ((s.type = "InstancedMesh"),
          (s.count = this.count),
          (s.instanceMatrix = this.instanceMatrix.toJSON()),
          this.instanceColor !== null &&
            (s.instanceColor = this.instanceColor.toJSON())),
        this.isBatchedMesh &&
          ((s.type = "BatchedMesh"),
          (s.perObjectFrustumCulled = this.perObjectFrustumCulled),
          (s.sortObjects = this.sortObjects),
          (s.drawRanges = this._drawRanges),
          (s.reservedRanges = this._reservedRanges),
          (s.visibility = this._visibility),
          (s.active = this._active),
          (s.bounds = this._bounds.map((o) => ({
            boxInitialized: o.boxInitialized,
            boxMin: o.box.min.toArray(),
            boxMax: o.box.max.toArray(),
            sphereInitialized: o.sphereInitialized,
            sphereRadius: o.sphere.radius,
            sphereCenter: o.sphere.center.toArray(),
          }))),
          (s.maxInstanceCount = this._maxInstanceCount),
          (s.maxVertexCount = this._maxVertexCount),
          (s.maxIndexCount = this._maxIndexCount),
          (s.geometryInitialized = this._geometryInitialized),
          (s.geometryCount = this._geometryCount),
          (s.matricesTexture = this._matricesTexture.toJSON(t)),
          this._colorsTexture !== null &&
            (s.colorsTexture = this._colorsTexture.toJSON(t)),
          this.boundingSphere !== null &&
            (s.boundingSphere = {
              center: s.boundingSphere.center.toArray(),
              radius: s.boundingSphere.radius,
            }),
          this.boundingBox !== null &&
            (s.boundingBox = {
              min: s.boundingBox.min.toArray(),
              max: s.boundingBox.max.toArray(),
            }));
      function r(o, c) {
        return o[c.uuid] === void 0 && (o[c.uuid] = c.toJSON(t)), c.uuid;
      }
      if (this.isScene)
        this.background &&
          (this.background.isColor
            ? (s.background = this.background.toJSON())
            : this.background.isTexture &&
              (s.background = this.background.toJSON(t).uuid)),
          this.environment &&
            this.environment.isTexture &&
            this.environment.isRenderTargetTexture !== !0 &&
            (s.environment = this.environment.toJSON(t).uuid);
      else if (this.isMesh || this.isLine || this.isPoints) {
        s.geometry = r(t.geometries, this.geometry);
        let o = this.geometry.parameters;
        if (o !== void 0 && o.shapes !== void 0) {
          let c = o.shapes;
          if (Array.isArray(c))
            for (let l = 0, h = c.length; l < h; l++) {
              let d = c[l];
              r(t.shapes, d);
            }
          else r(t.shapes, c);
        }
      }
      if (
        (this.isSkinnedMesh &&
          ((s.bindMode = this.bindMode),
          (s.bindMatrix = this.bindMatrix.toArray()),
          this.skeleton !== void 0 &&
            (r(t.skeletons, this.skeleton), (s.skeleton = this.skeleton.uuid))),
        this.material !== void 0)
      )
        if (Array.isArray(this.material)) {
          let o = [];
          for (let c = 0, l = this.material.length; c < l; c++)
            o.push(r(t.materials, this.material[c]));
          s.material = o;
        } else s.material = r(t.materials, this.material);
      if (this.children.length > 0) {
        s.children = [];
        for (let o = 0; o < this.children.length; o++)
          s.children.push(this.children[o].toJSON(t).object);
      }
      if (this.animations.length > 0) {
        s.animations = [];
        for (let o = 0; o < this.animations.length; o++) {
          let c = this.animations[o];
          s.animations.push(r(t.animations, c));
        }
      }
      if (e) {
        let o = a(t.geometries),
          c = a(t.materials),
          l = a(t.textures),
          h = a(t.images),
          d = a(t.shapes),
          f = a(t.skeletons),
          m = a(t.animations),
          g = a(t.nodes);
        o.length > 0 && (n.geometries = o),
          c.length > 0 && (n.materials = c),
          l.length > 0 && (n.textures = l),
          h.length > 0 && (n.images = h),
          d.length > 0 && (n.shapes = d),
          f.length > 0 && (n.skeletons = f),
          m.length > 0 && (n.animations = m),
          g.length > 0 && (n.nodes = g);
      }
      return (n.object = s), n;
      function a(o) {
        let c = [];
        for (let l in o) {
          let h = o[l];
          delete h.metadata, c.push(h);
        }
        return c;
      }
    }
    clone(t) {
      return new this.constructor().copy(this, t);
    }
    copy(t, e = !0) {
      if (
        ((this.name = t.name),
        this.up.copy(t.up),
        this.position.copy(t.position),
        (this.rotation.order = t.rotation.order),
        this.quaternion.copy(t.quaternion),
        this.scale.copy(t.scale),
        this.matrix.copy(t.matrix),
        this.matrixWorld.copy(t.matrixWorld),
        (this.matrixAutoUpdate = t.matrixAutoUpdate),
        (this.matrixWorldAutoUpdate = t.matrixWorldAutoUpdate),
        (this.matrixWorldNeedsUpdate = t.matrixWorldNeedsUpdate),
        (this.layers.mask = t.layers.mask),
        (this.visible = t.visible),
        (this.castShadow = t.castShadow),
        (this.receiveShadow = t.receiveShadow),
        (this.frustumCulled = t.frustumCulled),
        (this.renderOrder = t.renderOrder),
        (this.animations = t.animations.slice()),
        (this.userData = JSON.parse(JSON.stringify(t.userData))),
        e === !0)
      )
        for (let n = 0; n < t.children.length; n++) {
          let s = t.children[n];
          this.add(s.clone());
        }
      return this;
    }
  };
Pe.DEFAULT_UP = new I(0, 1, 0);
Pe.DEFAULT_MATRIX_AUTO_UPDATE = !0;
Pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = !0;
var Je = new I(),
  dn = new I(),
  Xr = new I(),
  fn = new I(),
  vi = new I(),
  yi = new I(),
  Oc = new I(),
  qr = new I(),
  Yr = new I(),
  Zr = new I(),
  Jr = new qt(),
  $r = new qt(),
  Kr = new qt(),
  Kn = class i {
    constructor(t = new I(), e = new I(), n = new I()) {
      (this.a = t), (this.b = e), (this.c = n);
    }
    static getNormal(t, e, n, s) {
      s.subVectors(n, e), Je.subVectors(t, e), s.cross(Je);
      let r = s.lengthSq();
      return r > 0 ? s.multiplyScalar(1 / Math.sqrt(r)) : s.set(0, 0, 0);
    }
    static getBarycoord(t, e, n, s, r) {
      Je.subVectors(s, e), dn.subVectors(n, e), Xr.subVectors(t, e);
      let a = Je.dot(Je),
        o = Je.dot(dn),
        c = Je.dot(Xr),
        l = dn.dot(dn),
        h = dn.dot(Xr),
        d = a * l - o * o;
      if (d === 0) return r.set(0, 0, 0), null;
      let f = 1 / d,
        m = (l * c - o * h) * f,
        g = (a * h - o * c) * f;
      return r.set(1 - m - g, g, m);
    }
    static containsPoint(t, e, n, s) {
      return this.getBarycoord(t, e, n, s, fn) === null
        ? !1
        : fn.x >= 0 && fn.y >= 0 && fn.x + fn.y <= 1;
    }
    static getInterpolation(t, e, n, s, r, a, o, c) {
      return this.getBarycoord(t, e, n, s, fn) === null
        ? ((c.x = 0),
          (c.y = 0),
          "z" in c && (c.z = 0),
          "w" in c && (c.w = 0),
          null)
        : (c.setScalar(0),
          c.addScaledVector(r, fn.x),
          c.addScaledVector(a, fn.y),
          c.addScaledVector(o, fn.z),
          c);
    }
    static getInterpolatedAttribute(t, e, n, s, r, a) {
      return (
        Jr.setScalar(0),
        $r.setScalar(0),
        Kr.setScalar(0),
        Jr.fromBufferAttribute(t, e),
        $r.fromBufferAttribute(t, n),
        Kr.fromBufferAttribute(t, s),
        a.setScalar(0),
        a.addScaledVector(Jr, r.x),
        a.addScaledVector($r, r.y),
        a.addScaledVector(Kr, r.z),
        a
      );
    }
    static isFrontFacing(t, e, n, s) {
      return Je.subVectors(n, e), dn.subVectors(t, e), Je.cross(dn).dot(s) < 0;
    }
    set(t, e, n) {
      return this.a.copy(t), this.b.copy(e), this.c.copy(n), this;
    }
    setFromPointsAndIndices(t, e, n, s) {
      return this.a.copy(t[e]), this.b.copy(t[n]), this.c.copy(t[s]), this;
    }
    setFromAttributeAndIndices(t, e, n, s) {
      return (
        this.a.fromBufferAttribute(t, e),
        this.b.fromBufferAttribute(t, n),
        this.c.fromBufferAttribute(t, s),
        this
      );
    }
    clone() {
      return new this.constructor().copy(this);
    }
    copy(t) {
      return this.a.copy(t.a), this.b.copy(t.b), this.c.copy(t.c), this;
    }
    getArea() {
      return (
        Je.subVectors(this.c, this.b),
        dn.subVectors(this.a, this.b),
        Je.cross(dn).length() * 0.5
      );
    }
    getMidpoint(t) {
      return t
        .addVectors(this.a, this.b)
        .add(this.c)
        .multiplyScalar(1 / 3);
    }
    getNormal(t) {
      return i.getNormal(this.a, this.b, this.c, t);
    }
    getPlane(t) {
      return t.setFromCoplanarPoints(this.a, this.b, this.c);
    }
    getBarycoord(t, e) {
      return i.getBarycoord(t, this.a, this.b, this.c, e);
    }
    getInterpolation(t, e, n, s, r) {
      return i.getInterpolation(t, this.a, this.b, this.c, e, n, s, r);
    }
    containsPoint(t) {
      return i.containsPoint(t, this.a, this.b, this.c);
    }
    isFrontFacing(t) {
      return i.isFrontFacing(this.a, this.b, this.c, t);
    }
    intersectsBox(t) {
      return t.intersectsTriangle(this);
    }
    closestPointToPoint(t, e) {
      let n = this.a,
        s = this.b,
        r = this.c,
        a,
        o;
      vi.subVectors(s, n), yi.subVectors(r, n), qr.subVectors(t, n);
      let c = vi.dot(qr),
        l = yi.dot(qr);
      if (c <= 0 && l <= 0) return e.copy(n);
      Yr.subVectors(t, s);
      let h = vi.dot(Yr),
        d = yi.dot(Yr);
      if (h >= 0 && d <= h) return e.copy(s);
      let f = c * d - h * l;
      if (f <= 0 && c >= 0 && h <= 0)
        return (a = c / (c - h)), e.copy(n).addScaledVector(vi, a);
      Zr.subVectors(t, r);
      let m = vi.dot(Zr),
        g = yi.dot(Zr);
      if (g >= 0 && m <= g) return e.copy(r);
      let _ = m * l - c * g;
      if (_ <= 0 && l >= 0 && g <= 0)
        return (o = l / (l - g)), e.copy(n).addScaledVector(yi, o);
      let p = h * g - m * d;
      if (p <= 0 && d - h >= 0 && m - g >= 0)
        return (
          Oc.subVectors(r, s),
          (o = (d - h) / (d - h + (m - g))),
          e.copy(s).addScaledVector(Oc, o)
        );
      let u = 1 / (p + _ + f);
      return (
        (a = _ * u),
        (o = f * u),
        e.copy(n).addScaledVector(vi, a).addScaledVector(yi, o)
      );
    }
    equals(t) {
      return t.a.equals(this.a) && t.b.equals(this.b) && t.c.equals(this.c);
    }
  },
  Fl = {
    aliceblue: 15792383,
    antiquewhite: 16444375,
    aqua: 65535,
    aquamarine: 8388564,
    azure: 15794175,
    beige: 16119260,
    bisque: 16770244,
    black: 0,
    blanchedalmond: 16772045,
    blue: 255,
    blueviolet: 9055202,
    brown: 10824234,
    burlywood: 14596231,
    cadetblue: 6266528,
    chartreuse: 8388352,
    chocolate: 13789470,
    coral: 16744272,
    cornflowerblue: 6591981,
    cornsilk: 16775388,
    crimson: 14423100,
    cyan: 65535,
    darkblue: 139,
    darkcyan: 35723,
    darkgoldenrod: 12092939,
    darkgray: 11119017,
    darkgreen: 25600,
    darkgrey: 11119017,
    darkkhaki: 12433259,
    darkmagenta: 9109643,
    darkolivegreen: 5597999,
    darkorange: 16747520,
    darkorchid: 10040012,
    darkred: 9109504,
    darksalmon: 15308410,
    darkseagreen: 9419919,
    darkslateblue: 4734347,
    darkslategray: 3100495,
    darkslategrey: 3100495,
    darkturquoise: 52945,
    darkviolet: 9699539,
    deeppink: 16716947,
    deepskyblue: 49151,
    dimgray: 6908265,
    dimgrey: 6908265,
    dodgerblue: 2003199,
    firebrick: 11674146,
    floralwhite: 16775920,
    forestgreen: 2263842,
    fuchsia: 16711935,
    gainsboro: 14474460,
    ghostwhite: 16316671,
    gold: 16766720,
    goldenrod: 14329120,
    gray: 8421504,
    green: 32768,
    greenyellow: 11403055,
    grey: 8421504,
    honeydew: 15794160,
    hotpink: 16738740,
    indianred: 13458524,
    indigo: 4915330,
    ivory: 16777200,
    khaki: 15787660,
    lavender: 15132410,
    lavenderblush: 16773365,
    lawngreen: 8190976,
    lemonchiffon: 16775885,
    lightblue: 11393254,
    lightcoral: 15761536,
    lightcyan: 14745599,
    lightgoldenrodyellow: 16448210,
    lightgray: 13882323,
    lightgreen: 9498256,
    lightgrey: 13882323,
    lightpink: 16758465,
    lightsalmon: 16752762,
    lightseagreen: 2142890,
    lightskyblue: 8900346,
    lightslategray: 7833753,
    lightslategrey: 7833753,
    lightsteelblue: 11584734,
    lightyellow: 16777184,
    lime: 65280,
    limegreen: 3329330,
    linen: 16445670,
    magenta: 16711935,
    maroon: 8388608,
    mediumaquamarine: 6737322,
    mediumblue: 205,
    mediumorchid: 12211667,
    mediumpurple: 9662683,
    mediumseagreen: 3978097,
    mediumslateblue: 8087790,
    mediumspringgreen: 64154,
    mediumturquoise: 4772300,
    mediumvioletred: 13047173,
    midnightblue: 1644912,
    mintcream: 16121850,
    mistyrose: 16770273,
    moccasin: 16770229,
    navajowhite: 16768685,
    navy: 128,
    oldlace: 16643558,
    olive: 8421376,
    olivedrab: 7048739,
    orange: 16753920,
    orangered: 16729344,
    orchid: 14315734,
    palegoldenrod: 15657130,
    palegreen: 10025880,
    paleturquoise: 11529966,
    palevioletred: 14381203,
    papayawhip: 16773077,
    peachpuff: 16767673,
    peru: 13468991,
    pink: 16761035,
    plum: 14524637,
    powderblue: 11591910,
    purple: 8388736,
    rebeccapurple: 6697881,
    red: 16711680,
    rosybrown: 12357519,
    royalblue: 4286945,
    saddlebrown: 9127187,
    salmon: 16416882,
    sandybrown: 16032864,
    seagreen: 3050327,
    seashell: 16774638,
    sienna: 10506797,
    silver: 12632256,
    skyblue: 8900331,
    slateblue: 6970061,
    slategray: 7372944,
    slategrey: 7372944,
    snow: 16775930,
    springgreen: 65407,
    steelblue: 4620980,
    tan: 13808780,
    teal: 32896,
    thistle: 14204888,
    tomato: 16737095,
    turquoise: 4251856,
    violet: 15631086,
    wheat: 16113331,
    white: 16777215,
    whitesmoke: 16119285,
    yellow: 16776960,
    yellowgreen: 10145074,
  },
  Cn = { h: 0, s: 0, l: 0 },
  Rs = { h: 0, s: 0, l: 0 };
function Qr(i, t, e) {
  return (
    e < 0 && (e += 1),
    e > 1 && (e -= 1),
    e < 1 / 6
      ? i + (t - i) * 6 * e
      : e < 1 / 2
      ? t
      : e < 2 / 3
      ? i + (t - i) * 6 * (2 / 3 - e)
      : i
  );
}
var Vt = class {
    constructor(t, e, n) {
      return (
        (this.isColor = !0),
        (this.r = 1),
        (this.g = 1),
        (this.b = 1),
        this.set(t, e, n)
      );
    }
    set(t, e, n) {
      if (e === void 0 && n === void 0) {
        let s = t;
        s && s.isColor
          ? this.copy(s)
          : typeof s == "number"
          ? this.setHex(s)
          : typeof s == "string" && this.setStyle(s);
      } else this.setRGB(t, e, n);
      return this;
    }
    setScalar(t) {
      return (this.r = t), (this.g = t), (this.b = t), this;
    }
    setHex(t, e = he) {
      return (
        (t = Math.floor(t)),
        (this.r = ((t >> 16) & 255) / 255),
        (this.g = ((t >> 8) & 255) / 255),
        (this.b = (t & 255) / 255),
        Xt.toWorkingColorSpace(this, e),
        this
      );
    }
    setRGB(t, e, n, s = Xt.workingColorSpace) {
      return (
        (this.r = t),
        (this.g = e),
        (this.b = n),
        Xt.toWorkingColorSpace(this, s),
        this
      );
    }
    setHSL(t, e, n, s = Xt.workingColorSpace) {
      if (((t = Hh(t, 1)), (e = ve(e, 0, 1)), (n = ve(n, 0, 1)), e === 0))
        this.r = this.g = this.b = n;
      else {
        let r = n <= 0.5 ? n * (1 + e) : n + e - n * e,
          a = 2 * n - r;
        (this.r = Qr(a, r, t + 1 / 3)),
          (this.g = Qr(a, r, t)),
          (this.b = Qr(a, r, t - 1 / 3));
      }
      return Xt.toWorkingColorSpace(this, s), this;
    }
    setStyle(t, e = he) {
      function n(r) {
        r !== void 0 &&
          parseFloat(r) < 1 &&
          console.warn(
            "THREE.Color: Alpha component of " + t + " will be ignored."
          );
      }
      let s;
      if ((s = /^(\w+)\(([^\)]*)\)/.exec(t))) {
        let r,
          a = s[1],
          o = s[2];
        switch (a) {
          case "rgb":
          case "rgba":
            if (
              (r =
                /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(
                  o
                ))
            )
              return (
                n(r[4]),
                this.setRGB(
                  Math.min(255, parseInt(r[1], 10)) / 255,
                  Math.min(255, parseInt(r[2], 10)) / 255,
                  Math.min(255, parseInt(r[3], 10)) / 255,
                  e
                )
              );
            if (
              (r =
                /^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(
                  o
                ))
            )
              return (
                n(r[4]),
                this.setRGB(
                  Math.min(100, parseInt(r[1], 10)) / 100,
                  Math.min(100, parseInt(r[2], 10)) / 100,
                  Math.min(100, parseInt(r[3], 10)) / 100,
                  e
                )
              );
            break;
          case "hsl":
          case "hsla":
            if (
              (r =
                /^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(
                  o
                ))
            )
              return (
                n(r[4]),
                this.setHSL(
                  parseFloat(r[1]) / 360,
                  parseFloat(r[2]) / 100,
                  parseFloat(r[3]) / 100,
                  e
                )
              );
            break;
          default:
            console.warn("THREE.Color: Unknown color model " + t);
        }
      } else if ((s = /^\#([A-Fa-f\d]+)$/.exec(t))) {
        let r = s[1],
          a = r.length;
        if (a === 3)
          return this.setRGB(
            parseInt(r.charAt(0), 16) / 15,
            parseInt(r.charAt(1), 16) / 15,
            parseInt(r.charAt(2), 16) / 15,
            e
          );
        if (a === 6) return this.setHex(parseInt(r, 16), e);
        console.warn("THREE.Color: Invalid hex color " + t);
      } else if (t && t.length > 0) return this.setColorName(t, e);
      return this;
    }
    setColorName(t, e = he) {
      let n = Fl[t.toLowerCase()];
      return (
        n !== void 0
          ? this.setHex(n, e)
          : console.warn("THREE.Color: Unknown color " + t),
        this
      );
    }
    clone() {
      return new this.constructor(this.r, this.g, this.b);
    }
    copy(t) {
      return (this.r = t.r), (this.g = t.g), (this.b = t.b), this;
    }
    copySRGBToLinear(t) {
      return (this.r = xn(t.r)), (this.g = xn(t.g)), (this.b = xn(t.b)), this;
    }
    copyLinearToSRGB(t) {
      return (this.r = Ci(t.r)), (this.g = Ci(t.g)), (this.b = Ci(t.b)), this;
    }
    convertSRGBToLinear() {
      return this.copySRGBToLinear(this), this;
    }
    convertLinearToSRGB() {
      return this.copyLinearToSRGB(this), this;
    }
    getHex(t = he) {
      return (
        Xt.fromWorkingColorSpace(xe.copy(this), t),
        Math.round(ve(xe.r * 255, 0, 255)) * 65536 +
          Math.round(ve(xe.g * 255, 0, 255)) * 256 +
          Math.round(ve(xe.b * 255, 0, 255))
      );
    }
    getHexString(t = he) {
      return ("000000" + this.getHex(t).toString(16)).slice(-6);
    }
    getHSL(t, e = Xt.workingColorSpace) {
      Xt.fromWorkingColorSpace(xe.copy(this), e);
      let n = xe.r,
        s = xe.g,
        r = xe.b,
        a = Math.max(n, s, r),
        o = Math.min(n, s, r),
        c,
        l,
        h = (o + a) / 2;
      if (o === a) (c = 0), (l = 0);
      else {
        let d = a - o;
        switch (((l = h <= 0.5 ? d / (a + o) : d / (2 - a - o)), a)) {
          case n:
            c = (s - r) / d + (s < r ? 6 : 0);
            break;
          case s:
            c = (r - n) / d + 2;
            break;
          case r:
            c = (n - s) / d + 4;
            break;
        }
        c /= 6;
      }
      return (t.h = c), (t.s = l), (t.l = h), t;
    }
    getRGB(t, e = Xt.workingColorSpace) {
      return (
        Xt.fromWorkingColorSpace(xe.copy(this), e),
        (t.r = xe.r),
        (t.g = xe.g),
        (t.b = xe.b),
        t
      );
    }
    getStyle(t = he) {
      Xt.fromWorkingColorSpace(xe.copy(this), t);
      let e = xe.r,
        n = xe.g,
        s = xe.b;
      return t !== he
        ? `color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`
        : `rgb(${Math.round(e * 255)},${Math.round(n * 255)},${Math.round(
            s * 255
          )})`;
    }
    offsetHSL(t, e, n) {
      return this.getHSL(Cn), this.setHSL(Cn.h + t, Cn.s + e, Cn.l + n);
    }
    add(t) {
      return (this.r += t.r), (this.g += t.g), (this.b += t.b), this;
    }
    addColors(t, e) {
      return (
        (this.r = t.r + e.r), (this.g = t.g + e.g), (this.b = t.b + e.b), this
      );
    }
    addScalar(t) {
      return (this.r += t), (this.g += t), (this.b += t), this;
    }
    sub(t) {
      return (
        (this.r = Math.max(0, this.r - t.r)),
        (this.g = Math.max(0, this.g - t.g)),
        (this.b = Math.max(0, this.b - t.b)),
        this
      );
    }
    multiply(t) {
      return (this.r *= t.r), (this.g *= t.g), (this.b *= t.b), this;
    }
    multiplyScalar(t) {
      return (this.r *= t), (this.g *= t), (this.b *= t), this;
    }
    lerp(t, e) {
      return (
        (this.r += (t.r - this.r) * e),
        (this.g += (t.g - this.g) * e),
        (this.b += (t.b - this.b) * e),
        this
      );
    }
    lerpColors(t, e, n) {
      return (
        (this.r = t.r + (e.r - t.r) * n),
        (this.g = t.g + (e.g - t.g) * n),
        (this.b = t.b + (e.b - t.b) * n),
        this
      );
    }
    lerpHSL(t, e) {
      this.getHSL(Cn), t.getHSL(Rs);
      let n = Nr(Cn.h, Rs.h, e),
        s = Nr(Cn.s, Rs.s, e),
        r = Nr(Cn.l, Rs.l, e);
      return this.setHSL(n, s, r), this;
    }
    setFromVector3(t) {
      return (this.r = t.x), (this.g = t.y), (this.b = t.z), this;
    }
    applyMatrix3(t) {
      let e = this.r,
        n = this.g,
        s = this.b,
        r = t.elements;
      return (
        (this.r = r[0] * e + r[3] * n + r[6] * s),
        (this.g = r[1] * e + r[4] * n + r[7] * s),
        (this.b = r[2] * e + r[5] * n + r[8] * s),
        this
      );
    }
    equals(t) {
      return t.r === this.r && t.g === this.g && t.b === this.b;
    }
    fromArray(t, e = 0) {
      return (this.r = t[e]), (this.g = t[e + 1]), (this.b = t[e + 2]), this;
    }
    toArray(t = [], e = 0) {
      return (t[e] = this.r), (t[e + 1] = this.g), (t[e + 2] = this.b), t;
    }
    fromBufferAttribute(t, e) {
      return (
        (this.r = t.getX(e)), (this.g = t.getY(e)), (this.b = t.getZ(e)), this
      );
    }
    toJSON() {
      return this.getHex();
    }
    *[Symbol.iterator]() {
      yield this.r, yield this.g, yield this.b;
    }
  },
  xe = new Vt();
Vt.NAMES = Fl;
var nu = 0,
  On = class extends Nn {
    static get type() {
      return "Material";
    }
    get type() {
      return this.constructor.type;
    }
    set type(t) {}
    constructor() {
      super(),
        (this.isMaterial = !0),
        Object.defineProperty(this, "id", { value: nu++ }),
        (this.uuid = Vi()),
        (this.name = ""),
        (this.blending = Ai),
        (this.side = Un),
        (this.vertexColors = !1),
        (this.opacity = 1),
        (this.transparent = !1),
        (this.alphaHash = !1),
        (this.blendSrc = da),
        (this.blendDst = is),
        (this.blendEquation = $n),
        (this.blendSrcAlpha = null),
        (this.blendDstAlpha = null),
        (this.blendEquationAlpha = null),
        (this.blendColor = new Vt(0, 0, 0)),
        (this.blendAlpha = 0),
        (this.depthFunc = Pi),
        (this.depthTest = !0),
        (this.depthWrite = !0),
        (this.stencilWriteMask = 255),
        (this.stencilFunc = yc),
        (this.stencilRef = 0),
        (this.stencilFuncMask = 255),
        (this.stencilFail = ui),
        (this.stencilZFail = ui),
        (this.stencilZPass = ui),
        (this.stencilWrite = !1),
        (this.clippingPlanes = null),
        (this.clipIntersection = !1),
        (this.clipShadows = !1),
        (this.shadowSide = null),
        (this.colorWrite = !0),
        (this.precision = null),
        (this.polygonOffset = !1),
        (this.polygonOffsetFactor = 0),
        (this.polygonOffsetUnits = 0),
        (this.dithering = !1),
        (this.alphaToCoverage = !1),
        (this.premultipliedAlpha = !1),
        (this.forceSinglePass = !1),
        (this.visible = !0),
        (this.toneMapped = !0),
        (this.userData = {}),
        (this.version = 0),
        (this._alphaTest = 0);
    }
    get alphaTest() {
      return this._alphaTest;
    }
    set alphaTest(t) {
      this._alphaTest > 0 != t > 0 && this.version++, (this._alphaTest = t);
    }
    onBeforeRender() {}
    onBeforeCompile() {}
    customProgramCacheKey() {
      return this.onBeforeCompile.toString();
    }
    setValues(t) {
      if (t !== void 0)
        for (let e in t) {
          let n = t[e];
          if (n === void 0) {
            console.warn(
              `THREE.Material: parameter '${e}' has value of undefined.`
            );
            continue;
          }
          let s = this[e];
          if (s === void 0) {
            console.warn(
              `THREE.Material: '${e}' is not a property of THREE.${this.type}.`
            );
            continue;
          }
          s && s.isColor
            ? s.set(n)
            : s && s.isVector3 && n && n.isVector3
            ? s.copy(n)
            : (this[e] = n);
        }
    }
    toJSON(t) {
      let e = t === void 0 || typeof t == "string";
      e && (t = { textures: {}, images: {} });
      let n = {
        metadata: {
          version: 4.6,
          type: "Material",
          generator: "Material.toJSON",
        },
      };
      (n.uuid = this.uuid),
        (n.type = this.type),
        this.name !== "" && (n.name = this.name),
        this.color && this.color.isColor && (n.color = this.color.getHex()),
        this.roughness !== void 0 && (n.roughness = this.roughness),
        this.metalness !== void 0 && (n.metalness = this.metalness),
        this.sheen !== void 0 && (n.sheen = this.sheen),
        this.sheenColor &&
          this.sheenColor.isColor &&
          (n.sheenColor = this.sheenColor.getHex()),
        this.sheenRoughness !== void 0 &&
          (n.sheenRoughness = this.sheenRoughness),
        this.emissive &&
          this.emissive.isColor &&
          (n.emissive = this.emissive.getHex()),
        this.emissiveIntensity !== void 0 &&
          this.emissiveIntensity !== 1 &&
          (n.emissiveIntensity = this.emissiveIntensity),
        this.specular &&
          this.specular.isColor &&
          (n.specular = this.specular.getHex()),
        this.specularIntensity !== void 0 &&
          (n.specularIntensity = this.specularIntensity),
        this.specularColor &&
          this.specularColor.isColor &&
          (n.specularColor = this.specularColor.getHex()),
        this.shininess !== void 0 && (n.shininess = this.shininess),
        this.clearcoat !== void 0 && (n.clearcoat = this.clearcoat),
        this.clearcoatRoughness !== void 0 &&
          (n.clearcoatRoughness = this.clearcoatRoughness),
        this.clearcoatMap &&
          this.clearcoatMap.isTexture &&
          (n.clearcoatMap = this.clearcoatMap.toJSON(t).uuid),
        this.clearcoatRoughnessMap &&
          this.clearcoatRoughnessMap.isTexture &&
          (n.clearcoatRoughnessMap = this.clearcoatRoughnessMap.toJSON(t).uuid),
        this.clearcoatNormalMap &&
          this.clearcoatNormalMap.isTexture &&
          ((n.clearcoatNormalMap = this.clearcoatNormalMap.toJSON(t).uuid),
          (n.clearcoatNormalScale = this.clearcoatNormalScale.toArray())),
        this.dispersion !== void 0 && (n.dispersion = this.dispersion),
        this.iridescence !== void 0 && (n.iridescence = this.iridescence),
        this.iridescenceIOR !== void 0 &&
          (n.iridescenceIOR = this.iridescenceIOR),
        this.iridescenceThicknessRange !== void 0 &&
          (n.iridescenceThicknessRange = this.iridescenceThicknessRange),
        this.iridescenceMap &&
          this.iridescenceMap.isTexture &&
          (n.iridescenceMap = this.iridescenceMap.toJSON(t).uuid),
        this.iridescenceThicknessMap &&
          this.iridescenceThicknessMap.isTexture &&
          (n.iridescenceThicknessMap =
            this.iridescenceThicknessMap.toJSON(t).uuid),
        this.anisotropy !== void 0 && (n.anisotropy = this.anisotropy),
        this.anisotropyRotation !== void 0 &&
          (n.anisotropyRotation = this.anisotropyRotation),
        this.anisotropyMap &&
          this.anisotropyMap.isTexture &&
          (n.anisotropyMap = this.anisotropyMap.toJSON(t).uuid),
        this.map && this.map.isTexture && (n.map = this.map.toJSON(t).uuid),
        this.matcap &&
          this.matcap.isTexture &&
          (n.matcap = this.matcap.toJSON(t).uuid),
        this.alphaMap &&
          this.alphaMap.isTexture &&
          (n.alphaMap = this.alphaMap.toJSON(t).uuid),
        this.lightMap &&
          this.lightMap.isTexture &&
          ((n.lightMap = this.lightMap.toJSON(t).uuid),
          (n.lightMapIntensity = this.lightMapIntensity)),
        this.aoMap &&
          this.aoMap.isTexture &&
          ((n.aoMap = this.aoMap.toJSON(t).uuid),
          (n.aoMapIntensity = this.aoMapIntensity)),
        this.bumpMap &&
          this.bumpMap.isTexture &&
          ((n.bumpMap = this.bumpMap.toJSON(t).uuid),
          (n.bumpScale = this.bumpScale)),
        this.normalMap &&
          this.normalMap.isTexture &&
          ((n.normalMap = this.normalMap.toJSON(t).uuid),
          (n.normalMapType = this.normalMapType),
          (n.normalScale = this.normalScale.toArray())),
        this.displacementMap &&
          this.displacementMap.isTexture &&
          ((n.displacementMap = this.displacementMap.toJSON(t).uuid),
          (n.displacementScale = this.displacementScale),
          (n.displacementBias = this.displacementBias)),
        this.roughnessMap &&
          this.roughnessMap.isTexture &&
          (n.roughnessMap = this.roughnessMap.toJSON(t).uuid),
        this.metalnessMap &&
          this.metalnessMap.isTexture &&
          (n.metalnessMap = this.metalnessMap.toJSON(t).uuid),
        this.emissiveMap &&
          this.emissiveMap.isTexture &&
          (n.emissiveMap = this.emissiveMap.toJSON(t).uuid),
        this.specularMap &&
          this.specularMap.isTexture &&
          (n.specularMap = this.specularMap.toJSON(t).uuid),
        this.specularIntensityMap &&
          this.specularIntensityMap.isTexture &&
          (n.specularIntensityMap = this.specularIntensityMap.toJSON(t).uuid),
        this.specularColorMap &&
          this.specularColorMap.isTexture &&
          (n.specularColorMap = this.specularColorMap.toJSON(t).uuid),
        this.envMap &&
          this.envMap.isTexture &&
          ((n.envMap = this.envMap.toJSON(t).uuid),
          this.combine !== void 0 && (n.combine = this.combine)),
        this.envMapRotation !== void 0 &&
          (n.envMapRotation = this.envMapRotation.toArray()),
        this.envMapIntensity !== void 0 &&
          (n.envMapIntensity = this.envMapIntensity),
        this.reflectivity !== void 0 && (n.reflectivity = this.reflectivity),
        this.refractionRatio !== void 0 &&
          (n.refractionRatio = this.refractionRatio),
        this.gradientMap &&
          this.gradientMap.isTexture &&
          (n.gradientMap = this.gradientMap.toJSON(t).uuid),
        this.transmission !== void 0 && (n.transmission = this.transmission),
        this.transmissionMap &&
          this.transmissionMap.isTexture &&
          (n.transmissionMap = this.transmissionMap.toJSON(t).uuid),
        this.thickness !== void 0 && (n.thickness = this.thickness),
        this.thicknessMap &&
          this.thicknessMap.isTexture &&
          (n.thicknessMap = this.thicknessMap.toJSON(t).uuid),
        this.attenuationDistance !== void 0 &&
          this.attenuationDistance !== 1 / 0 &&
          (n.attenuationDistance = this.attenuationDistance),
        this.attenuationColor !== void 0 &&
          (n.attenuationColor = this.attenuationColor.getHex()),
        this.size !== void 0 && (n.size = this.size),
        this.shadowSide !== null && (n.shadowSide = this.shadowSide),
        this.sizeAttenuation !== void 0 &&
          (n.sizeAttenuation = this.sizeAttenuation),
        this.blending !== Ai && (n.blending = this.blending),
        this.side !== Un && (n.side = this.side),
        this.vertexColors === !0 && (n.vertexColors = !0),
        this.opacity < 1 && (n.opacity = this.opacity),
        this.transparent === !0 && (n.transparent = !0),
        this.blendSrc !== da && (n.blendSrc = this.blendSrc),
        this.blendDst !== is && (n.blendDst = this.blendDst),
        this.blendEquation !== $n && (n.blendEquation = this.blendEquation),
        this.blendSrcAlpha !== null && (n.blendSrcAlpha = this.blendSrcAlpha),
        this.blendDstAlpha !== null && (n.blendDstAlpha = this.blendDstAlpha),
        this.blendEquationAlpha !== null &&
          (n.blendEquationAlpha = this.blendEquationAlpha),
        this.blendColor &&
          this.blendColor.isColor &&
          (n.blendColor = this.blendColor.getHex()),
        this.blendAlpha !== 0 && (n.blendAlpha = this.blendAlpha),
        this.depthFunc !== Pi && (n.depthFunc = this.depthFunc),
        this.depthTest === !1 && (n.depthTest = this.depthTest),
        this.depthWrite === !1 && (n.depthWrite = this.depthWrite),
        this.colorWrite === !1 && (n.colorWrite = this.colorWrite),
        this.stencilWriteMask !== 255 &&
          (n.stencilWriteMask = this.stencilWriteMask),
        this.stencilFunc !== yc && (n.stencilFunc = this.stencilFunc),
        this.stencilRef !== 0 && (n.stencilRef = this.stencilRef),
        this.stencilFuncMask !== 255 &&
          (n.stencilFuncMask = this.stencilFuncMask),
        this.stencilFail !== ui && (n.stencilFail = this.stencilFail),
        this.stencilZFail !== ui && (n.stencilZFail = this.stencilZFail),
        this.stencilZPass !== ui && (n.stencilZPass = this.stencilZPass),
        this.stencilWrite === !0 && (n.stencilWrite = this.stencilWrite),
        this.rotation !== void 0 &&
          this.rotation !== 0 &&
          (n.rotation = this.rotation),
        this.polygonOffset === !0 && (n.polygonOffset = !0),
        this.polygonOffsetFactor !== 0 &&
          (n.polygonOffsetFactor = this.polygonOffsetFactor),
        this.polygonOffsetUnits !== 0 &&
          (n.polygonOffsetUnits = this.polygonOffsetUnits),
        this.linewidth !== void 0 &&
          this.linewidth !== 1 &&
          (n.linewidth = this.linewidth),
        this.dashSize !== void 0 && (n.dashSize = this.dashSize),
        this.gapSize !== void 0 && (n.gapSize = this.gapSize),
        this.scale !== void 0 && (n.scale = this.scale),
        this.dithering === !0 && (n.dithering = !0),
        this.alphaTest > 0 && (n.alphaTest = this.alphaTest),
        this.alphaHash === !0 && (n.alphaHash = !0),
        this.alphaToCoverage === !0 && (n.alphaToCoverage = !0),
        this.premultipliedAlpha === !0 && (n.premultipliedAlpha = !0),
        this.forceSinglePass === !0 && (n.forceSinglePass = !0),
        this.wireframe === !0 && (n.wireframe = !0),
        this.wireframeLinewidth > 1 &&
          (n.wireframeLinewidth = this.wireframeLinewidth),
        this.wireframeLinecap !== "round" &&
          (n.wireframeLinecap = this.wireframeLinecap),
        this.wireframeLinejoin !== "round" &&
          (n.wireframeLinejoin = this.wireframeLinejoin),
        this.flatShading === !0 && (n.flatShading = !0),
        this.visible === !1 && (n.visible = !1),
        this.toneMapped === !1 && (n.toneMapped = !1),
        this.fog === !1 && (n.fog = !1),
        Object.keys(this.userData).length > 0 && (n.userData = this.userData);
      function s(r) {
        let a = [];
        for (let o in r) {
          let c = r[o];
          delete c.metadata, a.push(c);
        }
        return a;
      }
      if (e) {
        let r = s(t.textures),
          a = s(t.images);
        r.length > 0 && (n.textures = r), a.length > 0 && (n.images = a);
      }
      return n;
    }
    clone() {
      return new this.constructor().copy(this);
    }
    copy(t) {
      (this.name = t.name),
        (this.blending = t.blending),
        (this.side = t.side),
        (this.vertexColors = t.vertexColors),
        (this.opacity = t.opacity),
        (this.transparent = t.transparent),
        (this.blendSrc = t.blendSrc),
        (this.blendDst = t.blendDst),
        (this.blendEquation = t.blendEquation),
        (this.blendSrcAlpha = t.blendSrcAlpha),
        (this.blendDstAlpha = t.blendDstAlpha),
        (this.blendEquationAlpha = t.blendEquationAlpha),
        this.blendColor.copy(t.blendColor),
        (this.blendAlpha = t.blendAlpha),
        (this.depthFunc = t.depthFunc),
        (this.depthTest = t.depthTest),
        (this.depthWrite = t.depthWrite),
        (this.stencilWriteMask = t.stencilWriteMask),
        (this.stencilFunc = t.stencilFunc),
        (this.stencilRef = t.stencilRef),
        (this.stencilFuncMask = t.stencilFuncMask),
        (this.stencilFail = t.stencilFail),
        (this.stencilZFail = t.stencilZFail),
        (this.stencilZPass = t.stencilZPass),
        (this.stencilWrite = t.stencilWrite);
      let e = t.clippingPlanes,
        n = null;
      if (e !== null) {
        let s = e.length;
        n = new Array(s);
        for (let r = 0; r !== s; ++r) n[r] = e[r].clone();
      }
      return (
        (this.clippingPlanes = n),
        (this.clipIntersection = t.clipIntersection),
        (this.clipShadows = t.clipShadows),
        (this.shadowSide = t.shadowSide),
        (this.colorWrite = t.colorWrite),
        (this.precision = t.precision),
        (this.polygonOffset = t.polygonOffset),
        (this.polygonOffsetFactor = t.polygonOffsetFactor),
        (this.polygonOffsetUnits = t.polygonOffsetUnits),
        (this.dithering = t.dithering),
        (this.alphaTest = t.alphaTest),
        (this.alphaHash = t.alphaHash),
        (this.alphaToCoverage = t.alphaToCoverage),
        (this.premultipliedAlpha = t.premultipliedAlpha),
        (this.forceSinglePass = t.forceSinglePass),
        (this.visible = t.visible),
        (this.toneMapped = t.toneMapped),
        (this.userData = JSON.parse(JSON.stringify(t.userData))),
        this
      );
    }
    dispose() {
      this.dispatchEvent({ type: "dispose" });
    }
    set needsUpdate(t) {
      t === !0 && this.version++;
    }
    onBuild() {
      console.warn("Material: onBuild() has been removed.");
    }
  },
  ni = class extends On {
    static get type() {
      return "MeshBasicMaterial";
    }
    constructor(t) {
      super(),
        (this.isMeshBasicMaterial = !0),
        (this.color = new Vt(16777215)),
        (this.map = null),
        (this.lightMap = null),
        (this.lightMapIntensity = 1),
        (this.aoMap = null),
        (this.aoMapIntensity = 1),
        (this.specularMap = null),
        (this.alphaMap = null),
        (this.envMap = null),
        (this.envMapRotation = new rn()),
        (this.combine = Ml),
        (this.reflectivity = 1),
        (this.refractionRatio = 0.98),
        (this.wireframe = !1),
        (this.wireframeLinewidth = 1),
        (this.wireframeLinecap = "round"),
        (this.wireframeLinejoin = "round"),
        (this.fog = !0),
        this.setValues(t);
    }
    copy(t) {
      return (
        super.copy(t),
        this.color.copy(t.color),
        (this.map = t.map),
        (this.lightMap = t.lightMap),
        (this.lightMapIntensity = t.lightMapIntensity),
        (this.aoMap = t.aoMap),
        (this.aoMapIntensity = t.aoMapIntensity),
        (this.specularMap = t.specularMap),
        (this.alphaMap = t.alphaMap),
        (this.envMap = t.envMap),
        this.envMapRotation.copy(t.envMapRotation),
        (this.combine = t.combine),
        (this.reflectivity = t.reflectivity),
        (this.refractionRatio = t.refractionRatio),
        (this.wireframe = t.wireframe),
        (this.wireframeLinewidth = t.wireframeLinewidth),
        (this.wireframeLinecap = t.wireframeLinecap),
        (this.wireframeLinejoin = t.wireframeLinejoin),
        (this.fog = t.fog),
        this
      );
    }
  };
var le = new I(),
  Cs = new et(),
  Me = class {
    constructor(t, e, n = !1) {
      if (Array.isArray(t))
        throw new TypeError(
          "THREE.BufferAttribute: array should be a Typed Array."
        );
      (this.isBufferAttribute = !0),
        (this.name = ""),
        (this.array = t),
        (this.itemSize = e),
        (this.count = t !== void 0 ? t.length / e : 0),
        (this.normalized = n),
        (this.usage = Mc),
        (this.updateRanges = []),
        (this.gpuType = gn),
        (this.version = 0);
    }
    onUploadCallback() {}
    set needsUpdate(t) {
      t === !0 && this.version++;
    }
    setUsage(t) {
      return (this.usage = t), this;
    }
    addUpdateRange(t, e) {
      this.updateRanges.push({ start: t, count: e });
    }
    clearUpdateRanges() {
      this.updateRanges.length = 0;
    }
    copy(t) {
      return (
        (this.name = t.name),
        (this.array = new t.array.constructor(t.array)),
        (this.itemSize = t.itemSize),
        (this.count = t.count),
        (this.normalized = t.normalized),
        (this.usage = t.usage),
        (this.gpuType = t.gpuType),
        this
      );
    }
    copyAt(t, e, n) {
      (t *= this.itemSize), (n *= e.itemSize);
      for (let s = 0, r = this.itemSize; s < r; s++)
        this.array[t + s] = e.array[n + s];
      return this;
    }
    copyArray(t) {
      return this.array.set(t), this;
    }
    applyMatrix3(t) {
      if (this.itemSize === 2)
        for (let e = 0, n = this.count; e < n; e++)
          Cs.fromBufferAttribute(this, e),
            Cs.applyMatrix3(t),
            this.setXY(e, Cs.x, Cs.y);
      else if (this.itemSize === 3)
        for (let e = 0, n = this.count; e < n; e++)
          le.fromBufferAttribute(this, e),
            le.applyMatrix3(t),
            this.setXYZ(e, le.x, le.y, le.z);
      return this;
    }
    applyMatrix4(t) {
      for (let e = 0, n = this.count; e < n; e++)
        le.fromBufferAttribute(this, e),
          le.applyMatrix4(t),
          this.setXYZ(e, le.x, le.y, le.z);
      return this;
    }
    applyNormalMatrix(t) {
      for (let e = 0, n = this.count; e < n; e++)
        le.fromBufferAttribute(this, e),
          le.applyNormalMatrix(t),
          this.setXYZ(e, le.x, le.y, le.z);
      return this;
    }
    transformDirection(t) {
      for (let e = 0, n = this.count; e < n; e++)
        le.fromBufferAttribute(this, e),
          le.transformDirection(t),
          this.setXYZ(e, le.x, le.y, le.z);
      return this;
    }
    set(t, e = 0) {
      return this.array.set(t, e), this;
    }
    getComponent(t, e) {
      let n = this.array[t * this.itemSize + e];
      return this.normalized && (n = Yi(n, this.array)), n;
    }
    setComponent(t, e, n) {
      return (
        this.normalized && (n = Ae(n, this.array)),
        (this.array[t * this.itemSize + e] = n),
        this
      );
    }
    getX(t) {
      let e = this.array[t * this.itemSize];
      return this.normalized && (e = Yi(e, this.array)), e;
    }
    setX(t, e) {
      return (
        this.normalized && (e = Ae(e, this.array)),
        (this.array[t * this.itemSize] = e),
        this
      );
    }
    getY(t) {
      let e = this.array[t * this.itemSize + 1];
      return this.normalized && (e = Yi(e, this.array)), e;
    }
    setY(t, e) {
      return (
        this.normalized && (e = Ae(e, this.array)),
        (this.array[t * this.itemSize + 1] = e),
        this
      );
    }
    getZ(t) {
      let e = this.array[t * this.itemSize + 2];
      return this.normalized && (e = Yi(e, this.array)), e;
    }
    setZ(t, e) {
      return (
        this.normalized && (e = Ae(e, this.array)),
        (this.array[t * this.itemSize + 2] = e),
        this
      );
    }
    getW(t) {
      let e = this.array[t * this.itemSize + 3];
      return this.normalized && (e = Yi(e, this.array)), e;
    }
    setW(t, e) {
      return (
        this.normalized && (e = Ae(e, this.array)),
        (this.array[t * this.itemSize + 3] = e),
        this
      );
    }
    setXY(t, e, n) {
      return (
        (t *= this.itemSize),
        this.normalized && ((e = Ae(e, this.array)), (n = Ae(n, this.array))),
        (this.array[t + 0] = e),
        (this.array[t + 1] = n),
        this
      );
    }
    setXYZ(t, e, n, s) {
      return (
        (t *= this.itemSize),
        this.normalized &&
          ((e = Ae(e, this.array)),
          (n = Ae(n, this.array)),
          (s = Ae(s, this.array))),
        (this.array[t + 0] = e),
        (this.array[t + 1] = n),
        (this.array[t + 2] = s),
        this
      );
    }
    setXYZW(t, e, n, s, r) {
      return (
        (t *= this.itemSize),
        this.normalized &&
          ((e = Ae(e, this.array)),
          (n = Ae(n, this.array)),
          (s = Ae(s, this.array)),
          (r = Ae(r, this.array))),
        (this.array[t + 0] = e),
        (this.array[t + 1] = n),
        (this.array[t + 2] = s),
        (this.array[t + 3] = r),
        this
      );
    }
    onUpload(t) {
      return (this.onUploadCallback = t), this;
    }
    clone() {
      return new this.constructor(this.array, this.itemSize).copy(this);
    }
    toJSON() {
      let t = {
        itemSize: this.itemSize,
        type: this.array.constructor.name,
        array: Array.from(this.array),
        normalized: this.normalized,
      };
      return (
        this.name !== "" && (t.name = this.name),
        this.usage !== Mc && (t.usage = this.usage),
        t
      );
    }
  };
var nr = class extends Me {
  constructor(t, e, n) {
    super(new Uint16Array(t), e, n);
  }
};
var ir = class extends Me {
  constructor(t, e, n) {
    super(new Uint32Array(t), e, n);
  }
};
var Ce = class extends Me {
    constructor(t, e, n) {
      super(new Float32Array(t), e, n);
    }
  },
  iu = 0,
  ke = new oe(),
  jr = new Pe(),
  Mi = new I(),
  Ue = new ei(),
  Ki = new ei(),
  pe = new I(),
  Ke = class i extends Nn {
    constructor() {
      super(),
        (this.isBufferGeometry = !0),
        Object.defineProperty(this, "id", { value: iu++ }),
        (this.uuid = Vi()),
        (this.name = ""),
        (this.type = "BufferGeometry"),
        (this.index = null),
        (this.indirect = null),
        (this.attributes = {}),
        (this.morphAttributes = {}),
        (this.morphTargetsRelative = !1),
        (this.groups = []),
        (this.boundingBox = null),
        (this.boundingSphere = null),
        (this.drawRange = { start: 0, count: 1 / 0 }),
        (this.userData = {});
    }
    getIndex() {
      return this.index;
    }
    setIndex(t) {
      return (
        Array.isArray(t)
          ? (this.index = new (Nl(t) ? ir : nr)(t, 1))
          : (this.index = t),
        this
      );
    }
    setIndirect(t) {
      return (this.indirect = t), this;
    }
    getIndirect() {
      return this.indirect;
    }
    getAttribute(t) {
      return this.attributes[t];
    }
    setAttribute(t, e) {
      return (this.attributes[t] = e), this;
    }
    deleteAttribute(t) {
      return delete this.attributes[t], this;
    }
    hasAttribute(t) {
      return this.attributes[t] !== void 0;
    }
    addGroup(t, e, n = 0) {
      this.groups.push({ start: t, count: e, materialIndex: n });
    }
    clearGroups() {
      this.groups = [];
    }
    setDrawRange(t, e) {
      (this.drawRange.start = t), (this.drawRange.count = e);
    }
    applyMatrix4(t) {
      let e = this.attributes.position;
      e !== void 0 && (e.applyMatrix4(t), (e.needsUpdate = !0));
      let n = this.attributes.normal;
      if (n !== void 0) {
        let r = new Bt().getNormalMatrix(t);
        n.applyNormalMatrix(r), (n.needsUpdate = !0);
      }
      let s = this.attributes.tangent;
      return (
        s !== void 0 && (s.transformDirection(t), (s.needsUpdate = !0)),
        this.boundingBox !== null && this.computeBoundingBox(),
        this.boundingSphere !== null && this.computeBoundingSphere(),
        this
      );
    }
    applyQuaternion(t) {
      return ke.makeRotationFromQuaternion(t), this.applyMatrix4(ke), this;
    }
    rotateX(t) {
      return ke.makeRotationX(t), this.applyMatrix4(ke), this;
    }
    rotateY(t) {
      return ke.makeRotationY(t), this.applyMatrix4(ke), this;
    }
    rotateZ(t) {
      return ke.makeRotationZ(t), this.applyMatrix4(ke), this;
    }
    translate(t, e, n) {
      return ke.makeTranslation(t, e, n), this.applyMatrix4(ke), this;
    }
    scale(t, e, n) {
      return ke.makeScale(t, e, n), this.applyMatrix4(ke), this;
    }
    lookAt(t) {
      return (
        jr.lookAt(t), jr.updateMatrix(), this.applyMatrix4(jr.matrix), this
      );
    }
    center() {
      return (
        this.computeBoundingBox(),
        this.boundingBox.getCenter(Mi).negate(),
        this.translate(Mi.x, Mi.y, Mi.z),
        this
      );
    }
    setFromPoints(t) {
      let e = this.getAttribute("position");
      if (e === void 0) {
        let n = [];
        for (let s = 0, r = t.length; s < r; s++) {
          let a = t[s];
          n.push(a.x, a.y, a.z || 0);
        }
        this.setAttribute("position", new Ce(n, 3));
      } else {
        for (let n = 0, s = e.count; n < s; n++) {
          let r = t[n];
          e.setXYZ(n, r.x, r.y, r.z || 0);
        }
        t.length > e.count &&
          console.warn(
            "THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."
          ),
          (e.needsUpdate = !0);
      }
      return this;
    }
    computeBoundingBox() {
      this.boundingBox === null && (this.boundingBox = new ei());
      let t = this.attributes.position,
        e = this.morphAttributes.position;
      if (t && t.isGLBufferAttribute) {
        console.error(
          "THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",
          this
        ),
          this.boundingBox.set(
            new I(-1 / 0, -1 / 0, -1 / 0),
            new I(1 / 0, 1 / 0, 1 / 0)
          );
        return;
      }
      if (t !== void 0) {
        if ((this.boundingBox.setFromBufferAttribute(t), e))
          for (let n = 0, s = e.length; n < s; n++) {
            let r = e[n];
            Ue.setFromBufferAttribute(r),
              this.morphTargetsRelative
                ? (pe.addVectors(this.boundingBox.min, Ue.min),
                  this.boundingBox.expandByPoint(pe),
                  pe.addVectors(this.boundingBox.max, Ue.max),
                  this.boundingBox.expandByPoint(pe))
                : (this.boundingBox.expandByPoint(Ue.min),
                  this.boundingBox.expandByPoint(Ue.max));
          }
      } else this.boundingBox.makeEmpty();
      (isNaN(this.boundingBox.min.x) ||
        isNaN(this.boundingBox.min.y) ||
        isNaN(this.boundingBox.min.z)) &&
        console.error(
          'THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',
          this
        );
    }
    computeBoundingSphere() {
      this.boundingSphere === null && (this.boundingSphere = new as());
      let t = this.attributes.position,
        e = this.morphAttributes.position;
      if (t && t.isGLBufferAttribute) {
        console.error(
          "THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",
          this
        ),
          this.boundingSphere.set(new I(), 1 / 0);
        return;
      }
      if (t) {
        let n = this.boundingSphere.center;
        if ((Ue.setFromBufferAttribute(t), e))
          for (let r = 0, a = e.length; r < a; r++) {
            let o = e[r];
            Ki.setFromBufferAttribute(o),
              this.morphTargetsRelative
                ? (pe.addVectors(Ue.min, Ki.min),
                  Ue.expandByPoint(pe),
                  pe.addVectors(Ue.max, Ki.max),
                  Ue.expandByPoint(pe))
                : (Ue.expandByPoint(Ki.min), Ue.expandByPoint(Ki.max));
          }
        Ue.getCenter(n);
        let s = 0;
        for (let r = 0, a = t.count; r < a; r++)
          pe.fromBufferAttribute(t, r),
            (s = Math.max(s, n.distanceToSquared(pe)));
        if (e)
          for (let r = 0, a = e.length; r < a; r++) {
            let o = e[r],
              c = this.morphTargetsRelative;
            for (let l = 0, h = o.count; l < h; l++)
              pe.fromBufferAttribute(o, l),
                c && (Mi.fromBufferAttribute(t, l), pe.add(Mi)),
                (s = Math.max(s, n.distanceToSquared(pe)));
          }
        (this.boundingSphere.radius = Math.sqrt(s)),
          isNaN(this.boundingSphere.radius) &&
            console.error(
              'THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',
              this
            );
      }
    }
    computeTangents() {
      let t = this.index,
        e = this.attributes;
      if (
        t === null ||
        e.position === void 0 ||
        e.normal === void 0 ||
        e.uv === void 0
      ) {
        console.error(
          "THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)"
        );
        return;
      }
      let n = e.position,
        s = e.normal,
        r = e.uv;
      this.hasAttribute("tangent") === !1 &&
        this.setAttribute("tangent", new Me(new Float32Array(4 * n.count), 4));
      let a = this.getAttribute("tangent"),
        o = [],
        c = [];
      for (let N = 0; N < n.count; N++) (o[N] = new I()), (c[N] = new I());
      let l = new I(),
        h = new I(),
        d = new I(),
        f = new et(),
        m = new et(),
        g = new et(),
        _ = new I(),
        p = new I();
      function u(N, E, S) {
        l.fromBufferAttribute(n, N),
          h.fromBufferAttribute(n, E),
          d.fromBufferAttribute(n, S),
          f.fromBufferAttribute(r, N),
          m.fromBufferAttribute(r, E),
          g.fromBufferAttribute(r, S),
          h.sub(l),
          d.sub(l),
          m.sub(f),
          g.sub(f);
        let C = 1 / (m.x * g.y - g.x * m.y);
        isFinite(C) &&
          (_.copy(h)
            .multiplyScalar(g.y)
            .addScaledVector(d, -m.y)
            .multiplyScalar(C),
          p
            .copy(d)
            .multiplyScalar(m.x)
            .addScaledVector(h, -g.x)
            .multiplyScalar(C),
          o[N].add(_),
          o[E].add(_),
          o[S].add(_),
          c[N].add(p),
          c[E].add(p),
          c[S].add(p));
      }
      let b = this.groups;
      b.length === 0 && (b = [{ start: 0, count: t.count }]);
      for (let N = 0, E = b.length; N < E; ++N) {
        let S = b[N],
          C = S.start,
          q = S.count;
        for (let z = C, H = C + q; z < H; z += 3)
          u(t.getX(z + 0), t.getX(z + 1), t.getX(z + 2));
      }
      let v = new I(),
        y = new I(),
        L = new I(),
        A = new I();
      function R(N) {
        L.fromBufferAttribute(s, N), A.copy(L);
        let E = o[N];
        v.copy(E),
          v.sub(L.multiplyScalar(L.dot(E))).normalize(),
          y.crossVectors(A, E);
        let C = y.dot(c[N]) < 0 ? -1 : 1;
        a.setXYZW(N, v.x, v.y, v.z, C);
      }
      for (let N = 0, E = b.length; N < E; ++N) {
        let S = b[N],
          C = S.start,
          q = S.count;
        for (let z = C, H = C + q; z < H; z += 3)
          R(t.getX(z + 0)), R(t.getX(z + 1)), R(t.getX(z + 2));
      }
    }
    computeVertexNormals() {
      let t = this.index,
        e = this.getAttribute("position");
      if (e !== void 0) {
        let n = this.getAttribute("normal");
        if (n === void 0)
          (n = new Me(new Float32Array(e.count * 3), 3)),
            this.setAttribute("normal", n);
        else for (let f = 0, m = n.count; f < m; f++) n.setXYZ(f, 0, 0, 0);
        let s = new I(),
          r = new I(),
          a = new I(),
          o = new I(),
          c = new I(),
          l = new I(),
          h = new I(),
          d = new I();
        if (t)
          for (let f = 0, m = t.count; f < m; f += 3) {
            let g = t.getX(f + 0),
              _ = t.getX(f + 1),
              p = t.getX(f + 2);
            s.fromBufferAttribute(e, g),
              r.fromBufferAttribute(e, _),
              a.fromBufferAttribute(e, p),
              h.subVectors(a, r),
              d.subVectors(s, r),
              h.cross(d),
              o.fromBufferAttribute(n, g),
              c.fromBufferAttribute(n, _),
              l.fromBufferAttribute(n, p),
              o.add(h),
              c.add(h),
              l.add(h),
              n.setXYZ(g, o.x, o.y, o.z),
              n.setXYZ(_, c.x, c.y, c.z),
              n.setXYZ(p, l.x, l.y, l.z);
          }
        else
          for (let f = 0, m = e.count; f < m; f += 3)
            s.fromBufferAttribute(e, f + 0),
              r.fromBufferAttribute(e, f + 1),
              a.fromBufferAttribute(e, f + 2),
              h.subVectors(a, r),
              d.subVectors(s, r),
              h.cross(d),
              n.setXYZ(f + 0, h.x, h.y, h.z),
              n.setXYZ(f + 1, h.x, h.y, h.z),
              n.setXYZ(f + 2, h.x, h.y, h.z);
        this.normalizeNormals(), (n.needsUpdate = !0);
      }
    }
    normalizeNormals() {
      let t = this.attributes.normal;
      for (let e = 0, n = t.count; e < n; e++)
        pe.fromBufferAttribute(t, e),
          pe.normalize(),
          t.setXYZ(e, pe.x, pe.y, pe.z);
    }
    toNonIndexed() {
      function t(o, c) {
        let l = o.array,
          h = o.itemSize,
          d = o.normalized,
          f = new l.constructor(c.length * h),
          m = 0,
          g = 0;
        for (let _ = 0, p = c.length; _ < p; _++) {
          o.isInterleavedBufferAttribute
            ? (m = c[_] * o.data.stride + o.offset)
            : (m = c[_] * h);
          for (let u = 0; u < h; u++) f[g++] = l[m++];
        }
        return new Me(f, h, d);
      }
      if (this.index === null)
        return (
          console.warn(
            "THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."
          ),
          this
        );
      let e = new i(),
        n = this.index.array,
        s = this.attributes;
      for (let o in s) {
        let c = s[o],
          l = t(c, n);
        e.setAttribute(o, l);
      }
      let r = this.morphAttributes;
      for (let o in r) {
        let c = [],
          l = r[o];
        for (let h = 0, d = l.length; h < d; h++) {
          let f = l[h],
            m = t(f, n);
          c.push(m);
        }
        e.morphAttributes[o] = c;
      }
      e.morphTargetsRelative = this.morphTargetsRelative;
      let a = this.groups;
      for (let o = 0, c = a.length; o < c; o++) {
        let l = a[o];
        e.addGroup(l.start, l.count, l.materialIndex);
      }
      return e;
    }
    toJSON() {
      let t = {
        metadata: {
          version: 4.6,
          type: "BufferGeometry",
          generator: "BufferGeometry.toJSON",
        },
      };
      if (
        ((t.uuid = this.uuid),
        (t.type = this.type),
        this.name !== "" && (t.name = this.name),
        Object.keys(this.userData).length > 0 && (t.userData = this.userData),
        this.parameters !== void 0)
      ) {
        let c = this.parameters;
        for (let l in c) c[l] !== void 0 && (t[l] = c[l]);
        return t;
      }
      t.data = { attributes: {} };
      let e = this.index;
      e !== null &&
        (t.data.index = {
          type: e.array.constructor.name,
          array: Array.prototype.slice.call(e.array),
        });
      let n = this.attributes;
      for (let c in n) {
        let l = n[c];
        t.data.attributes[c] = l.toJSON(t.data);
      }
      let s = {},
        r = !1;
      for (let c in this.morphAttributes) {
        let l = this.morphAttributes[c],
          h = [];
        for (let d = 0, f = l.length; d < f; d++) {
          let m = l[d];
          h.push(m.toJSON(t.data));
        }
        h.length > 0 && ((s[c] = h), (r = !0));
      }
      r &&
        ((t.data.morphAttributes = s),
        (t.data.morphTargetsRelative = this.morphTargetsRelative));
      let a = this.groups;
      a.length > 0 && (t.data.groups = JSON.parse(JSON.stringify(a)));
      let o = this.boundingSphere;
      return (
        o !== null &&
          (t.data.boundingSphere = {
            center: o.center.toArray(),
            radius: o.radius,
          }),
        t
      );
    }
    clone() {
      return new this.constructor().copy(this);
    }
    copy(t) {
      (this.index = null),
        (this.attributes = {}),
        (this.morphAttributes = {}),
        (this.groups = []),
        (this.boundingBox = null),
        (this.boundingSphere = null);
      let e = {};
      this.name = t.name;
      let n = t.index;
      n !== null && this.setIndex(n.clone(e));
      let s = t.attributes;
      for (let l in s) {
        let h = s[l];
        this.setAttribute(l, h.clone(e));
      }
      let r = t.morphAttributes;
      for (let l in r) {
        let h = [],
          d = r[l];
        for (let f = 0, m = d.length; f < m; f++) h.push(d[f].clone(e));
        this.morphAttributes[l] = h;
      }
      this.morphTargetsRelative = t.morphTargetsRelative;
      let a = t.groups;
      for (let l = 0, h = a.length; l < h; l++) {
        let d = a[l];
        this.addGroup(d.start, d.count, d.materialIndex);
      }
      let o = t.boundingBox;
      o !== null && (this.boundingBox = o.clone());
      let c = t.boundingSphere;
      return (
        c !== null && (this.boundingSphere = c.clone()),
        (this.drawRange.start = t.drawRange.start),
        (this.drawRange.count = t.drawRange.count),
        (this.userData = t.userData),
        this
      );
    }
    dispose() {
      this.dispatchEvent({ type: "dispose" });
    }
  },
  Bc = new oe(),
  Xn = new to(),
  Is = new as(),
  zc = new I(),
  Ps = new I(),
  Ls = new I(),
  Ds = new I(),
  ta = new I(),
  Us = new I(),
  kc = new I(),
  Ns = new I(),
  Qt = class extends Pe {
    constructor(t = new Ke(), e = new ni()) {
      super(),
        (this.isMesh = !0),
        (this.type = "Mesh"),
        (this.geometry = t),
        (this.material = e),
        this.updateMorphTargets();
    }
    copy(t, e) {
      return (
        super.copy(t, e),
        t.morphTargetInfluences !== void 0 &&
          (this.morphTargetInfluences = t.morphTargetInfluences.slice()),
        t.morphTargetDictionary !== void 0 &&
          (this.morphTargetDictionary = Object.assign(
            {},
            t.morphTargetDictionary
          )),
        (this.material = Array.isArray(t.material)
          ? t.material.slice()
          : t.material),
        (this.geometry = t.geometry),
        this
      );
    }
    updateMorphTargets() {
      let e = this.geometry.morphAttributes,
        n = Object.keys(e);
      if (n.length > 0) {
        let s = e[n[0]];
        if (s !== void 0) {
          (this.morphTargetInfluences = []), (this.morphTargetDictionary = {});
          for (let r = 0, a = s.length; r < a; r++) {
            let o = s[r].name || String(r);
            this.morphTargetInfluences.push(0),
              (this.morphTargetDictionary[o] = r);
          }
        }
      }
    }
    getVertexPosition(t, e) {
      let n = this.geometry,
        s = n.attributes.position,
        r = n.morphAttributes.position,
        a = n.morphTargetsRelative;
      e.fromBufferAttribute(s, t);
      let o = this.morphTargetInfluences;
      if (r && o) {
        Us.set(0, 0, 0);
        for (let c = 0, l = r.length; c < l; c++) {
          let h = o[c],
            d = r[c];
          h !== 0 &&
            (ta.fromBufferAttribute(d, t),
            a ? Us.addScaledVector(ta, h) : Us.addScaledVector(ta.sub(e), h));
        }
        e.add(Us);
      }
      return e;
    }
    raycast(t, e) {
      let n = this.geometry,
        s = this.material,
        r = this.matrixWorld;
      s !== void 0 &&
        (n.boundingSphere === null && n.computeBoundingSphere(),
        Is.copy(n.boundingSphere),
        Is.applyMatrix4(r),
        Xn.copy(t.ray).recast(t.near),
        !(
          Is.containsPoint(Xn.origin) === !1 &&
          (Xn.intersectSphere(Is, zc) === null ||
            Xn.origin.distanceToSquared(zc) > (t.far - t.near) ** 2)
        ) &&
          (Bc.copy(r).invert(),
          Xn.copy(t.ray).applyMatrix4(Bc),
          !(n.boundingBox !== null && Xn.intersectsBox(n.boundingBox) === !1) &&
            this._computeIntersections(t, e, Xn)));
    }
    _computeIntersections(t, e, n) {
      let s,
        r = this.geometry,
        a = this.material,
        o = r.index,
        c = r.attributes.position,
        l = r.attributes.uv,
        h = r.attributes.uv1,
        d = r.attributes.normal,
        f = r.groups,
        m = r.drawRange;
      if (o !== null)
        if (Array.isArray(a))
          for (let g = 0, _ = f.length; g < _; g++) {
            let p = f[g],
              u = a[p.materialIndex],
              b = Math.max(p.start, m.start),
              v = Math.min(
                o.count,
                Math.min(p.start + p.count, m.start + m.count)
              );
            for (let y = b, L = v; y < L; y += 3) {
              let A = o.getX(y),
                R = o.getX(y + 1),
                N = o.getX(y + 2);
              (s = Fs(this, u, t, n, l, h, d, A, R, N)),
                s &&
                  ((s.faceIndex = Math.floor(y / 3)),
                  (s.face.materialIndex = p.materialIndex),
                  e.push(s));
            }
          }
        else {
          let g = Math.max(0, m.start),
            _ = Math.min(o.count, m.start + m.count);
          for (let p = g, u = _; p < u; p += 3) {
            let b = o.getX(p),
              v = o.getX(p + 1),
              y = o.getX(p + 2);
            (s = Fs(this, a, t, n, l, h, d, b, v, y)),
              s && ((s.faceIndex = Math.floor(p / 3)), e.push(s));
          }
        }
      else if (c !== void 0)
        if (Array.isArray(a))
          for (let g = 0, _ = f.length; g < _; g++) {
            let p = f[g],
              u = a[p.materialIndex],
              b = Math.max(p.start, m.start),
              v = Math.min(
                c.count,
                Math.min(p.start + p.count, m.start + m.count)
              );
            for (let y = b, L = v; y < L; y += 3) {
              let A = y,
                R = y + 1,
                N = y + 2;
              (s = Fs(this, u, t, n, l, h, d, A, R, N)),
                s &&
                  ((s.faceIndex = Math.floor(y / 3)),
                  (s.face.materialIndex = p.materialIndex),
                  e.push(s));
            }
          }
        else {
          let g = Math.max(0, m.start),
            _ = Math.min(c.count, m.start + m.count);
          for (let p = g, u = _; p < u; p += 3) {
            let b = p,
              v = p + 1,
              y = p + 2;
            (s = Fs(this, a, t, n, l, h, d, b, v, y)),
              s && ((s.faceIndex = Math.floor(p / 3)), e.push(s));
          }
        }
    }
  };
function su(i, t, e, n, s, r, a, o) {
  let c;
  if (
    (t.side === Re
      ? (c = n.intersectTriangle(a, r, s, !0, o))
      : (c = n.intersectTriangle(s, r, a, t.side === Un, o)),
    c === null)
  )
    return null;
  Ns.copy(o), Ns.applyMatrix4(i.matrixWorld);
  let l = e.ray.origin.distanceTo(Ns);
  return l < e.near || l > e.far
    ? null
    : { distance: l, point: Ns.clone(), object: i };
}
function Fs(i, t, e, n, s, r, a, o, c, l) {
  i.getVertexPosition(o, Ps),
    i.getVertexPosition(c, Ls),
    i.getVertexPosition(l, Ds);
  let h = su(i, t, e, n, Ps, Ls, Ds, kc);
  if (h) {
    let d = new I();
    Kn.getBarycoord(kc, Ps, Ls, Ds, d),
      s && (h.uv = Kn.getInterpolatedAttribute(s, o, c, l, d, new et())),
      r && (h.uv1 = Kn.getInterpolatedAttribute(r, o, c, l, d, new et())),
      a &&
        ((h.normal = Kn.getInterpolatedAttribute(a, o, c, l, d, new I())),
        h.normal.dot(n.direction) > 0 && h.normal.multiplyScalar(-1));
    let f = { a: o, b: c, c: l, normal: new I(), materialIndex: 0 };
    Kn.getNormal(Ps, Ls, Ds, f.normal), (h.face = f), (h.barycoord = d);
  }
  return h;
}
var Bn = class i extends Ke {
  constructor(t = 1, e = 1, n = 1, s = 1, r = 1, a = 1) {
    super(),
      (this.type = "BoxGeometry"),
      (this.parameters = {
        width: t,
        height: e,
        depth: n,
        widthSegments: s,
        heightSegments: r,
        depthSegments: a,
      });
    let o = this;
    (s = Math.floor(s)), (r = Math.floor(r)), (a = Math.floor(a));
    let c = [],
      l = [],
      h = [],
      d = [],
      f = 0,
      m = 0;
    g("z", "y", "x", -1, -1, n, e, t, a, r, 0),
      g("z", "y", "x", 1, -1, n, e, -t, a, r, 1),
      g("x", "z", "y", 1, 1, t, n, e, s, a, 2),
      g("x", "z", "y", 1, -1, t, n, -e, s, a, 3),
      g("x", "y", "z", 1, -1, t, e, n, s, r, 4),
      g("x", "y", "z", -1, -1, t, e, -n, s, r, 5),
      this.setIndex(c),
      this.setAttribute("position", new Ce(l, 3)),
      this.setAttribute("normal", new Ce(h, 3)),
      this.setAttribute("uv", new Ce(d, 2));
    function g(_, p, u, b, v, y, L, A, R, N, E) {
      let S = y / R,
        C = L / N,
        q = y / 2,
        z = L / 2,
        H = A / 2,
        $ = R + 1,
        G = N + 1,
        tt = 0,
        k = 0,
        ot = new I();
      for (let pt = 0; pt < G; pt++) {
        let yt = pt * C - z;
        for (let Nt = 0; Nt < $; Nt++) {
          let Zt = Nt * S - q;
          (ot[_] = Zt * b),
            (ot[p] = yt * v),
            (ot[u] = H),
            l.push(ot.x, ot.y, ot.z),
            (ot[_] = 0),
            (ot[p] = 0),
            (ot[u] = A > 0 ? 1 : -1),
            h.push(ot.x, ot.y, ot.z),
            d.push(Nt / R),
            d.push(1 - pt / N),
            (tt += 1);
        }
      }
      for (let pt = 0; pt < N; pt++)
        for (let yt = 0; yt < R; yt++) {
          let Nt = f + yt + $ * pt,
            Zt = f + yt + $ * (pt + 1),
            Y = f + (yt + 1) + $ * (pt + 1),
            it = f + (yt + 1) + $ * pt;
          c.push(Nt, Zt, it), c.push(Zt, Y, it), (k += 6);
        }
      o.addGroup(m, k, E), (m += k), (f += tt);
    }
  }
  copy(t) {
    return (
      super.copy(t), (this.parameters = Object.assign({}, t.parameters)), this
    );
  }
  static fromJSON(t) {
    return new i(
      t.width,
      t.height,
      t.depth,
      t.widthSegments,
      t.heightSegments,
      t.depthSegments
    );
  }
};
function Fi(i) {
  let t = {};
  for (let e in i) {
    t[e] = {};
    for (let n in i[e]) {
      let s = i[e][n];
      s &&
      (s.isColor ||
        s.isMatrix3 ||
        s.isMatrix4 ||
        s.isVector2 ||
        s.isVector3 ||
        s.isVector4 ||
        s.isTexture ||
        s.isQuaternion)
        ? s.isRenderTargetTexture
          ? (console.warn(
              "UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."
            ),
            (t[e][n] = null))
          : (t[e][n] = s.clone())
        : Array.isArray(s)
        ? (t[e][n] = s.slice())
        : (t[e][n] = s);
    }
  }
  return t;
}
function be(i) {
  let t = {};
  for (let e = 0; e < i.length; e++) {
    let n = Fi(i[e]);
    for (let s in n) t[s] = n[s];
  }
  return t;
}
function ru(i) {
  let t = [];
  for (let e = 0; e < i.length; e++) t.push(i[e].clone());
  return t;
}
function Ol(i) {
  let t = i.getRenderTarget();
  return t === null
    ? i.outputColorSpace
    : t.isXRRenderTarget === !0
    ? t.texture.colorSpace
    : Xt.workingColorSpace;
}
var au = { clone: Fi, merge: be },
  ou = `void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,
  cu = `void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,
  Ve = class extends On {
    static get type() {
      return "ShaderMaterial";
    }
    constructor(t) {
      super(),
        (this.isShaderMaterial = !0),
        (this.defines = {}),
        (this.uniforms = {}),
        (this.uniformsGroups = []),
        (this.vertexShader = ou),
        (this.fragmentShader = cu),
        (this.linewidth = 1),
        (this.wireframe = !1),
        (this.wireframeLinewidth = 1),
        (this.fog = !1),
        (this.lights = !1),
        (this.clipping = !1),
        (this.forceSinglePass = !0),
        (this.extensions = { clipCullDistance: !1, multiDraw: !1 }),
        (this.defaultAttributeValues = {
          color: [1, 1, 1],
          uv: [0, 0],
          uv1: [0, 0],
        }),
        (this.index0AttributeName = void 0),
        (this.uniformsNeedUpdate = !1),
        (this.glslVersion = null),
        t !== void 0 && this.setValues(t);
    }
    copy(t) {
      return (
        super.copy(t),
        (this.fragmentShader = t.fragmentShader),
        (this.vertexShader = t.vertexShader),
        (this.uniforms = Fi(t.uniforms)),
        (this.uniformsGroups = ru(t.uniformsGroups)),
        (this.defines = Object.assign({}, t.defines)),
        (this.wireframe = t.wireframe),
        (this.wireframeLinewidth = t.wireframeLinewidth),
        (this.fog = t.fog),
        (this.lights = t.lights),
        (this.clipping = t.clipping),
        (this.extensions = Object.assign({}, t.extensions)),
        (this.glslVersion = t.glslVersion),
        this
      );
    }
    toJSON(t) {
      let e = super.toJSON(t);
      (e.glslVersion = this.glslVersion), (e.uniforms = {});
      for (let s in this.uniforms) {
        let a = this.uniforms[s].value;
        a && a.isTexture
          ? (e.uniforms[s] = { type: "t", value: a.toJSON(t).uuid })
          : a && a.isColor
          ? (e.uniforms[s] = { type: "c", value: a.getHex() })
          : a && a.isVector2
          ? (e.uniforms[s] = { type: "v2", value: a.toArray() })
          : a && a.isVector3
          ? (e.uniforms[s] = { type: "v3", value: a.toArray() })
          : a && a.isVector4
          ? (e.uniforms[s] = { type: "v4", value: a.toArray() })
          : a && a.isMatrix3
          ? (e.uniforms[s] = { type: "m3", value: a.toArray() })
          : a && a.isMatrix4
          ? (e.uniforms[s] = { type: "m4", value: a.toArray() })
          : (e.uniforms[s] = { value: a });
      }
      Object.keys(this.defines).length > 0 && (e.defines = this.defines),
        (e.vertexShader = this.vertexShader),
        (e.fragmentShader = this.fragmentShader),
        (e.lights = this.lights),
        (e.clipping = this.clipping);
      let n = {};
      for (let s in this.extensions) this.extensions[s] === !0 && (n[s] = !0);
      return Object.keys(n).length > 0 && (e.extensions = n), e;
    }
  },
  sr = class extends Pe {
    constructor() {
      super(),
        (this.isCamera = !0),
        (this.type = "Camera"),
        (this.matrixWorldInverse = new oe()),
        (this.projectionMatrix = new oe()),
        (this.projectionMatrixInverse = new oe()),
        (this.coordinateSystem = _n);
    }
    copy(t, e) {
      return (
        super.copy(t, e),
        this.matrixWorldInverse.copy(t.matrixWorldInverse),
        this.projectionMatrix.copy(t.projectionMatrix),
        this.projectionMatrixInverse.copy(t.projectionMatrixInverse),
        (this.coordinateSystem = t.coordinateSystem),
        this
      );
    }
    getWorldDirection(t) {
      return super.getWorldDirection(t).negate();
    }
    updateMatrixWorld(t) {
      super.updateMatrixWorld(t),
        this.matrixWorldInverse.copy(this.matrixWorld).invert();
    }
    updateWorldMatrix(t, e) {
      super.updateWorldMatrix(t, e),
        this.matrixWorldInverse.copy(this.matrixWorld).invert();
    }
    clone() {
      return new this.constructor().copy(this);
    }
  },
  In = new I(),
  Vc = new et(),
  Hc = new et(),
  me = class extends sr {
    constructor(t = 50, e = 1, n = 0.1, s = 2e3) {
      super(),
        (this.isPerspectiveCamera = !0),
        (this.type = "PerspectiveCamera"),
        (this.fov = t),
        (this.zoom = 1),
        (this.near = n),
        (this.far = s),
        (this.focus = 10),
        (this.aspect = e),
        (this.view = null),
        (this.filmGauge = 35),
        (this.filmOffset = 0),
        this.updateProjectionMatrix();
    }
    copy(t, e) {
      return (
        super.copy(t, e),
        (this.fov = t.fov),
        (this.zoom = t.zoom),
        (this.near = t.near),
        (this.far = t.far),
        (this.focus = t.focus),
        (this.aspect = t.aspect),
        (this.view = t.view === null ? null : Object.assign({}, t.view)),
        (this.filmGauge = t.filmGauge),
        (this.filmOffset = t.filmOffset),
        this
      );
    }
    setFocalLength(t) {
      let e = (0.5 * this.getFilmHeight()) / t;
      (this.fov = $a * 2 * Math.atan(e)), this.updateProjectionMatrix();
    }
    getFocalLength() {
      let t = Math.tan(Ur * 0.5 * this.fov);
      return (0.5 * this.getFilmHeight()) / t;
    }
    getEffectiveFOV() {
      return $a * 2 * Math.atan(Math.tan(Ur * 0.5 * this.fov) / this.zoom);
    }
    getFilmWidth() {
      return this.filmGauge * Math.min(this.aspect, 1);
    }
    getFilmHeight() {
      return this.filmGauge / Math.max(this.aspect, 1);
    }
    getViewBounds(t, e, n) {
      In.set(-1, -1, 0.5).applyMatrix4(this.projectionMatrixInverse),
        e.set(In.x, In.y).multiplyScalar(-t / In.z),
        In.set(1, 1, 0.5).applyMatrix4(this.projectionMatrixInverse),
        n.set(In.x, In.y).multiplyScalar(-t / In.z);
    }
    getViewSize(t, e) {
      return this.getViewBounds(t, Vc, Hc), e.subVectors(Hc, Vc);
    }
    setViewOffset(t, e, n, s, r, a) {
      (this.aspect = t / e),
        this.view === null &&
          (this.view = {
            enabled: !0,
            fullWidth: 1,
            fullHeight: 1,
            offsetX: 0,
            offsetY: 0,
            width: 1,
            height: 1,
          }),
        (this.view.enabled = !0),
        (this.view.fullWidth = t),
        (this.view.fullHeight = e),
        (this.view.offsetX = n),
        (this.view.offsetY = s),
        (this.view.width = r),
        (this.view.height = a),
        this.updateProjectionMatrix();
    }
    clearViewOffset() {
      this.view !== null && (this.view.enabled = !1),
        this.updateProjectionMatrix();
    }
    updateProjectionMatrix() {
      let t = this.near,
        e = (t * Math.tan(Ur * 0.5 * this.fov)) / this.zoom,
        n = 2 * e,
        s = this.aspect * n,
        r = -0.5 * s,
        a = this.view;
      if (this.view !== null && this.view.enabled) {
        let c = a.fullWidth,
          l = a.fullHeight;
        (r += (a.offsetX * s) / c),
          (e -= (a.offsetY * n) / l),
          (s *= a.width / c),
          (n *= a.height / l);
      }
      let o = this.filmOffset;
      o !== 0 && (r += (t * o) / this.getFilmWidth()),
        this.projectionMatrix.makePerspective(
          r,
          r + s,
          e,
          e - n,
          t,
          this.far,
          this.coordinateSystem
        ),
        this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
    }
    toJSON(t) {
      let e = super.toJSON(t);
      return (
        (e.object.fov = this.fov),
        (e.object.zoom = this.zoom),
        (e.object.near = this.near),
        (e.object.far = this.far),
        (e.object.focus = this.focus),
        (e.object.aspect = this.aspect),
        this.view !== null && (e.object.view = Object.assign({}, this.view)),
        (e.object.filmGauge = this.filmGauge),
        (e.object.filmOffset = this.filmOffset),
        e
      );
    }
  },
  Si = -90,
  bi = 1,
  eo = class extends Pe {
    constructor(t, e, n) {
      super(),
        (this.type = "CubeCamera"),
        (this.renderTarget = n),
        (this.coordinateSystem = null),
        (this.activeMipmapLevel = 0);
      let s = new me(Si, bi, t, e);
      (s.layers = this.layers), this.add(s);
      let r = new me(Si, bi, t, e);
      (r.layers = this.layers), this.add(r);
      let a = new me(Si, bi, t, e);
      (a.layers = this.layers), this.add(a);
      let o = new me(Si, bi, t, e);
      (o.layers = this.layers), this.add(o);
      let c = new me(Si, bi, t, e);
      (c.layers = this.layers), this.add(c);
      let l = new me(Si, bi, t, e);
      (l.layers = this.layers), this.add(l);
    }
    updateCoordinateSystem() {
      let t = this.coordinateSystem,
        e = this.children.concat(),
        [n, s, r, a, o, c] = e;
      for (let l of e) this.remove(l);
      if (t === _n)
        n.up.set(0, 1, 0),
          n.lookAt(1, 0, 0),
          s.up.set(0, 1, 0),
          s.lookAt(-1, 0, 0),
          r.up.set(0, 0, -1),
          r.lookAt(0, 1, 0),
          a.up.set(0, 0, 1),
          a.lookAt(0, -1, 0),
          o.up.set(0, 1, 0),
          o.lookAt(0, 0, 1),
          c.up.set(0, 1, 0),
          c.lookAt(0, 0, -1);
      else if (t === Ks)
        n.up.set(0, -1, 0),
          n.lookAt(-1, 0, 0),
          s.up.set(0, -1, 0),
          s.lookAt(1, 0, 0),
          r.up.set(0, 0, 1),
          r.lookAt(0, 1, 0),
          a.up.set(0, 0, -1),
          a.lookAt(0, -1, 0),
          o.up.set(0, -1, 0),
          o.lookAt(0, 0, 1),
          c.up.set(0, -1, 0),
          c.lookAt(0, 0, -1);
      else
        throw new Error(
          "THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: " +
            t
        );
      for (let l of e) this.add(l), l.updateMatrixWorld();
    }
    update(t, e) {
      this.parent === null && this.updateMatrixWorld();
      let { renderTarget: n, activeMipmapLevel: s } = this;
      this.coordinateSystem !== t.coordinateSystem &&
        ((this.coordinateSystem = t.coordinateSystem),
        this.updateCoordinateSystem());
      let [r, a, o, c, l, h] = this.children,
        d = t.getRenderTarget(),
        f = t.getActiveCubeFace(),
        m = t.getActiveMipmapLevel(),
        g = t.xr.enabled;
      t.xr.enabled = !1;
      let _ = n.texture.generateMipmaps;
      (n.texture.generateMipmaps = !1),
        t.setRenderTarget(n, 0, s),
        t.render(e, r),
        t.setRenderTarget(n, 1, s),
        t.render(e, a),
        t.setRenderTarget(n, 2, s),
        t.render(e, o),
        t.setRenderTarget(n, 3, s),
        t.render(e, c),
        t.setRenderTarget(n, 4, s),
        t.render(e, l),
        (n.texture.generateMipmaps = _),
        t.setRenderTarget(n, 5, s),
        t.render(e, h),
        t.setRenderTarget(d, f, m),
        (t.xr.enabled = g),
        (n.texture.needsPMREMUpdate = !0);
    }
  },
  rr = class extends Ie {
    constructor(t, e, n, s, r, a, o, c, l, h) {
      (t = t !== void 0 ? t : []),
        (e = e !== void 0 ? e : Li),
        super(t, e, n, s, r, a, o, c, l, h),
        (this.isCubeTexture = !0),
        (this.flipY = !1);
    }
    get images() {
      return this.image;
    }
    set images(t) {
      this.image = t;
    }
  },
  no = class extends yn {
    constructor(t = 1, e = {}) {
      super(t, t, e), (this.isWebGLCubeRenderTarget = !0);
      let n = { width: t, height: t, depth: 1 },
        s = [n, n, n, n, n, n];
      (this.texture = new rr(
        s,
        e.mapping,
        e.wrapS,
        e.wrapT,
        e.magFilter,
        e.minFilter,
        e.format,
        e.type,
        e.anisotropy,
        e.colorSpace
      )),
        (this.texture.isRenderTargetTexture = !0),
        (this.texture.generateMipmaps =
          e.generateMipmaps !== void 0 ? e.generateMipmaps : !1),
        (this.texture.minFilter = e.minFilter !== void 0 ? e.minFilter : we);
    }
    fromEquirectangularTexture(t, e) {
      (this.texture.type = e.type),
        (this.texture.colorSpace = e.colorSpace),
        (this.texture.generateMipmaps = e.generateMipmaps),
        (this.texture.minFilter = e.minFilter),
        (this.texture.magFilter = e.magFilter);
      let n = {
          uniforms: { tEquirect: { value: null } },
          vertexShader: `

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,
          fragmentShader: `

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`,
        },
        s = new Bn(5, 5, 5),
        r = new Ve({
          name: "CubemapFromEquirect",
          uniforms: Fi(n.uniforms),
          vertexShader: n.vertexShader,
          fragmentShader: n.fragmentShader,
          side: Re,
          blending: Pn,
        });
      r.uniforms.tEquirect.value = e;
      let a = new Qt(s, r),
        o = e.minFilter;
      return (
        e.minFilter === $e && (e.minFilter = we),
        new eo(1, 10, this).update(t, a),
        (e.minFilter = o),
        a.geometry.dispose(),
        a.material.dispose(),
        this
      );
    }
    clear(t, e, n, s) {
      let r = t.getRenderTarget();
      for (let a = 0; a < 6; a++) t.setRenderTarget(this, a), t.clear(e, n, s);
      t.setRenderTarget(r);
    }
  },
  ea = new I(),
  lu = new I(),
  hu = new Bt(),
  mn = class {
    constructor(t = new I(1, 0, 0), e = 0) {
      (this.isPlane = !0), (this.normal = t), (this.constant = e);
    }
    set(t, e) {
      return this.normal.copy(t), (this.constant = e), this;
    }
    setComponents(t, e, n, s) {
      return this.normal.set(t, e, n), (this.constant = s), this;
    }
    setFromNormalAndCoplanarPoint(t, e) {
      return this.normal.copy(t), (this.constant = -e.dot(this.normal)), this;
    }
    setFromCoplanarPoints(t, e, n) {
      let s = ea.subVectors(n, e).cross(lu.subVectors(t, e)).normalize();
      return this.setFromNormalAndCoplanarPoint(s, t), this;
    }
    copy(t) {
      return this.normal.copy(t.normal), (this.constant = t.constant), this;
    }
    normalize() {
      let t = 1 / this.normal.length();
      return this.normal.multiplyScalar(t), (this.constant *= t), this;
    }
    negate() {
      return (this.constant *= -1), this.normal.negate(), this;
    }
    distanceToPoint(t) {
      return this.normal.dot(t) + this.constant;
    }
    distanceToSphere(t) {
      return this.distanceToPoint(t.center) - t.radius;
    }
    projectPoint(t, e) {
      return e.copy(t).addScaledVector(this.normal, -this.distanceToPoint(t));
    }
    intersectLine(t, e) {
      let n = t.delta(ea),
        s = this.normal.dot(n);
      if (s === 0)
        return this.distanceToPoint(t.start) === 0 ? e.copy(t.start) : null;
      let r = -(t.start.dot(this.normal) + this.constant) / s;
      return r < 0 || r > 1 ? null : e.copy(t.start).addScaledVector(n, r);
    }
    intersectsLine(t) {
      let e = this.distanceToPoint(t.start),
        n = this.distanceToPoint(t.end);
      return (e < 0 && n > 0) || (n < 0 && e > 0);
    }
    intersectsBox(t) {
      return t.intersectsPlane(this);
    }
    intersectsSphere(t) {
      return t.intersectsPlane(this);
    }
    coplanarPoint(t) {
      return t.copy(this.normal).multiplyScalar(-this.constant);
    }
    applyMatrix4(t, e) {
      let n = e || hu.getNormalMatrix(t),
        s = this.coplanarPoint(ea).applyMatrix4(t),
        r = this.normal.applyMatrix3(n).normalize();
      return (this.constant = -s.dot(r)), this;
    }
    translate(t) {
      return (this.constant -= t.dot(this.normal)), this;
    }
    equals(t) {
      return t.normal.equals(this.normal) && t.constant === this.constant;
    }
    clone() {
      return new this.constructor().copy(this);
    }
  },
  qn = new as(),
  Os = new I(),
  os = class {
    constructor(
      t = new mn(),
      e = new mn(),
      n = new mn(),
      s = new mn(),
      r = new mn(),
      a = new mn()
    ) {
      this.planes = [t, e, n, s, r, a];
    }
    set(t, e, n, s, r, a) {
      let o = this.planes;
      return (
        o[0].copy(t),
        o[1].copy(e),
        o[2].copy(n),
        o[3].copy(s),
        o[4].copy(r),
        o[5].copy(a),
        this
      );
    }
    copy(t) {
      let e = this.planes;
      for (let n = 0; n < 6; n++) e[n].copy(t.planes[n]);
      return this;
    }
    setFromProjectionMatrix(t, e = _n) {
      let n = this.planes,
        s = t.elements,
        r = s[0],
        a = s[1],
        o = s[2],
        c = s[3],
        l = s[4],
        h = s[5],
        d = s[6],
        f = s[7],
        m = s[8],
        g = s[9],
        _ = s[10],
        p = s[11],
        u = s[12],
        b = s[13],
        v = s[14],
        y = s[15];
      if (
        (n[0].setComponents(c - r, f - l, p - m, y - u).normalize(),
        n[1].setComponents(c + r, f + l, p + m, y + u).normalize(),
        n[2].setComponents(c + a, f + h, p + g, y + b).normalize(),
        n[3].setComponents(c - a, f - h, p - g, y - b).normalize(),
        n[4].setComponents(c - o, f - d, p - _, y - v).normalize(),
        e === _n)
      )
        n[5].setComponents(c + o, f + d, p + _, y + v).normalize();
      else if (e === Ks) n[5].setComponents(o, d, _, v).normalize();
      else
        throw new Error(
          "THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " +
            e
        );
      return this;
    }
    intersectsObject(t) {
      if (t.boundingSphere !== void 0)
        t.boundingSphere === null && t.computeBoundingSphere(),
          qn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);
      else {
        let e = t.geometry;
        e.boundingSphere === null && e.computeBoundingSphere(),
          qn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld);
      }
      return this.intersectsSphere(qn);
    }
    intersectsSprite(t) {
      return (
        qn.center.set(0, 0, 0),
        (qn.radius = 0.7071067811865476),
        qn.applyMatrix4(t.matrixWorld),
        this.intersectsSphere(qn)
      );
    }
    intersectsSphere(t) {
      let e = this.planes,
        n = t.center,
        s = -t.radius;
      for (let r = 0; r < 6; r++) if (e[r].distanceToPoint(n) < s) return !1;
      return !0;
    }
    intersectsBox(t) {
      let e = this.planes;
      for (let n = 0; n < 6; n++) {
        let s = e[n];
        if (
          ((Os.x = s.normal.x > 0 ? t.max.x : t.min.x),
          (Os.y = s.normal.y > 0 ? t.max.y : t.min.y),
          (Os.z = s.normal.z > 0 ? t.max.z : t.min.z),
          s.distanceToPoint(Os) < 0)
        )
          return !1;
      }
      return !0;
    }
    containsPoint(t) {
      let e = this.planes;
      for (let n = 0; n < 6; n++) if (e[n].distanceToPoint(t) < 0) return !1;
      return !0;
    }
    clone() {
      return new this.constructor().copy(this);
    }
  };
function Bl() {
  let i = null,
    t = !1,
    e = null,
    n = null;
  function s(r, a) {
    e(r, a), (n = i.requestAnimationFrame(s));
  }
  return {
    start: function () {
      t !== !0 && e !== null && ((n = i.requestAnimationFrame(s)), (t = !0));
    },
    stop: function () {
      i.cancelAnimationFrame(n), (t = !1);
    },
    setAnimationLoop: function (r) {
      e = r;
    },
    setContext: function (r) {
      i = r;
    },
  };
}
function uu(i) {
  let t = new WeakMap();
  function e(o, c) {
    let l = o.array,
      h = o.usage,
      d = l.byteLength,
      f = i.createBuffer();
    i.bindBuffer(c, f), i.bufferData(c, l, h), o.onUploadCallback();
    let m;
    if (l instanceof Float32Array) m = i.FLOAT;
    else if (l instanceof Uint16Array)
      o.isFloat16BufferAttribute ? (m = i.HALF_FLOAT) : (m = i.UNSIGNED_SHORT);
    else if (l instanceof Int16Array) m = i.SHORT;
    else if (l instanceof Uint32Array) m = i.UNSIGNED_INT;
    else if (l instanceof Int32Array) m = i.INT;
    else if (l instanceof Int8Array) m = i.BYTE;
    else if (l instanceof Uint8Array) m = i.UNSIGNED_BYTE;
    else if (l instanceof Uint8ClampedArray) m = i.UNSIGNED_BYTE;
    else
      throw new Error(
        "THREE.WebGLAttributes: Unsupported buffer data format: " + l
      );
    return {
      buffer: f,
      type: m,
      bytesPerElement: l.BYTES_PER_ELEMENT,
      version: o.version,
      size: d,
    };
  }
  function n(o, c, l) {
    let h = c.array,
      d = c.updateRanges;
    if ((i.bindBuffer(l, o), d.length === 0)) i.bufferSubData(l, 0, h);
    else {
      d.sort((m, g) => m.start - g.start);
      let f = 0;
      for (let m = 1; m < d.length; m++) {
        let g = d[f],
          _ = d[m];
        _.start <= g.start + g.count + 1
          ? (g.count = Math.max(g.count, _.start + _.count - g.start))
          : (++f, (d[f] = _));
      }
      d.length = f + 1;
      for (let m = 0, g = d.length; m < g; m++) {
        let _ = d[m];
        i.bufferSubData(l, _.start * h.BYTES_PER_ELEMENT, h, _.start, _.count);
      }
      c.clearUpdateRanges();
    }
    c.onUploadCallback();
  }
  function s(o) {
    return o.isInterleavedBufferAttribute && (o = o.data), t.get(o);
  }
  function r(o) {
    o.isInterleavedBufferAttribute && (o = o.data);
    let c = t.get(o);
    c && (i.deleteBuffer(c.buffer), t.delete(o));
  }
  function a(o, c) {
    if (
      (o.isInterleavedBufferAttribute && (o = o.data), o.isGLBufferAttribute)
    ) {
      let h = t.get(o);
      (!h || h.version < o.version) &&
        t.set(o, {
          buffer: o.buffer,
          type: o.type,
          bytesPerElement: o.elementSize,
          version: o.version,
        });
      return;
    }
    let l = t.get(o);
    if (l === void 0) t.set(o, e(o, c));
    else if (l.version < o.version) {
      if (l.size !== o.array.byteLength)
        throw new Error(
          "THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported."
        );
      n(l.buffer, o, c), (l.version = o.version);
    }
  }
  return { get: s, remove: r, update: a };
}
var He = class i extends Ke {
    constructor(t = 1, e = 1, n = 1, s = 1) {
      super(),
        (this.type = "PlaneGeometry"),
        (this.parameters = {
          width: t,
          height: e,
          widthSegments: n,
          heightSegments: s,
        });
      let r = t / 2,
        a = e / 2,
        o = Math.floor(n),
        c = Math.floor(s),
        l = o + 1,
        h = c + 1,
        d = t / o,
        f = e / c,
        m = [],
        g = [],
        _ = [],
        p = [];
      for (let u = 0; u < h; u++) {
        let b = u * f - a;
        for (let v = 0; v < l; v++) {
          let y = v * d - r;
          g.push(y, -b, 0), _.push(0, 0, 1), p.push(v / o), p.push(1 - u / c);
        }
      }
      for (let u = 0; u < c; u++)
        for (let b = 0; b < o; b++) {
          let v = b + l * u,
            y = b + l * (u + 1),
            L = b + 1 + l * (u + 1),
            A = b + 1 + l * u;
          m.push(v, y, A), m.push(y, L, A);
        }
      this.setIndex(m),
        this.setAttribute("position", new Ce(g, 3)),
        this.setAttribute("normal", new Ce(_, 3)),
        this.setAttribute("uv", new Ce(p, 2));
    }
    copy(t) {
      return (
        super.copy(t), (this.parameters = Object.assign({}, t.parameters)), this
      );
    }
    static fromJSON(t) {
      return new i(t.width, t.height, t.widthSegments, t.heightSegments);
    }
  },
  du = `#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,
  fu = `#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,
  pu = `#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,
  mu = `#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,
  gu = `#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,
  _u = `#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,
  xu = `#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,
  vu = `#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,
  yu = `#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,
  Mu = `#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,
  Su = `vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,
  bu = `vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,
  wu = `float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,
  Eu = `#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,
  Tu = `#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,
  Au = `#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,
  Ru = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,
  Cu = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,
  Iu = `#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,
  Pu = `#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,
  Lu = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,
  Du = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,
  Uu = `#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,
  Nu = `#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,
  Fu = `#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,
  Ou = `vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,
  Bu = `#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,
  zu = `#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,
  ku = `#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,
  Vu = `#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,
  Hu = "gl_FragColor = linearToOutputTexel( gl_FragColor );",
  Gu = `vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,
  Wu = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,
  Xu = `#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,
  qu = `#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,
  Yu = `#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,
  Zu = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,
  Ju = `#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,
  $u = `#ifdef USE_FOG
	varying float vFogDepth;
#endif`,
  Ku = `#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,
  Qu = `#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,
  ju = `#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,
  td = `#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,
  ed = `LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,
  nd = `varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,
  id = `uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,
  sd = `#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,
  rd = `ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,
  ad = `varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,
  od = `BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,
  cd = `varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,
  ld = `PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,
  hd = `struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,
  ud = `
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,
  dd = `#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,
  fd = `#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,
  pd = `#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,
  md = `#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,
  gd = `#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,
  _d = `#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,
  xd = `#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,
  vd = `#ifdef USE_MAP
	uniform sampler2D map;
#endif`,
  yd = `#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,
  Md = `#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,
  Sd = `float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,
  bd = `#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,
  wd = `#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,
  Ed = `#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,
  Td = `#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,
  Ad = `#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,
  Rd = `#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,
  Cd = `float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,
  Id = `#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,
  Pd = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,
  Ld = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,
  Dd = `#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,
  Ud = `#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,
  Nd = `#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,
  Fd = `#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,
  Od = `#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,
  Bd = `#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,
  zd = `#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,
  kd = `vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,
  Vd = `#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,
  Hd = `vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,
  Gd = `#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,
  Wd = `#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,
  Xd = `float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,
  qd = `#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,
  Yd = `#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,
  Zd = `#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,
  Jd = `#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,
  $d = `float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,
  Kd = `#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,
  Qd = `#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,
  jd = `#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,
  tf = `#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,
  ef = `float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,
  nf = `#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,
  sf = `#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,
  rf = `#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,
  af = `#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,
  of = `#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,
  cf = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,
  lf = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,
  hf = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,
  uf = `#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,
  df = `varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,
  ff = `uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,
  pf = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,
  mf = `#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,
  gf = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,
  _f = `uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,
  xf = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,
  vf = `#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,
  yf = `#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,
  Mf = `#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,
  Sf = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,
  bf = `uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,
  wf = `uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,
  Ef = `uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,
  Tf = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,
  Af = `uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
  Rf = `#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,
  Cf = `#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
  If = `#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,
  Pf = `#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
  Lf = `#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,
  Df = `#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,
  Uf = `#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,
  Nf = `#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
  Ff = `#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,
  Of = `#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
  Bf = `#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,
  zf = `#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
  kf = `uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,
  Vf = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,
  Hf = `#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,
  Gf = `uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,
  Wf = `uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,
  Xf = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,
  kt = {
    alphahash_fragment: du,
    alphahash_pars_fragment: fu,
    alphamap_fragment: pu,
    alphamap_pars_fragment: mu,
    alphatest_fragment: gu,
    alphatest_pars_fragment: _u,
    aomap_fragment: xu,
    aomap_pars_fragment: vu,
    batching_pars_vertex: yu,
    batching_vertex: Mu,
    begin_vertex: Su,
    beginnormal_vertex: bu,
    bsdfs: wu,
    iridescence_fragment: Eu,
    bumpmap_pars_fragment: Tu,
    clipping_planes_fragment: Au,
    clipping_planes_pars_fragment: Ru,
    clipping_planes_pars_vertex: Cu,
    clipping_planes_vertex: Iu,
    color_fragment: Pu,
    color_pars_fragment: Lu,
    color_pars_vertex: Du,
    color_vertex: Uu,
    common: Nu,
    cube_uv_reflection_fragment: Fu,
    defaultnormal_vertex: Ou,
    displacementmap_pars_vertex: Bu,
    displacementmap_vertex: zu,
    emissivemap_fragment: ku,
    emissivemap_pars_fragment: Vu,
    colorspace_fragment: Hu,
    colorspace_pars_fragment: Gu,
    envmap_fragment: Wu,
    envmap_common_pars_fragment: Xu,
    envmap_pars_fragment: qu,
    envmap_pars_vertex: Yu,
    envmap_physical_pars_fragment: sd,
    envmap_vertex: Zu,
    fog_vertex: Ju,
    fog_pars_vertex: $u,
    fog_fragment: Ku,
    fog_pars_fragment: Qu,
    gradientmap_pars_fragment: ju,
    lightmap_pars_fragment: td,
    lights_lambert_fragment: ed,
    lights_lambert_pars_fragment: nd,
    lights_pars_begin: id,
    lights_toon_fragment: rd,
    lights_toon_pars_fragment: ad,
    lights_phong_fragment: od,
    lights_phong_pars_fragment: cd,
    lights_physical_fragment: ld,
    lights_physical_pars_fragment: hd,
    lights_fragment_begin: ud,
    lights_fragment_maps: dd,
    lights_fragment_end: fd,
    logdepthbuf_fragment: pd,
    logdepthbuf_pars_fragment: md,
    logdepthbuf_pars_vertex: gd,
    logdepthbuf_vertex: _d,
    map_fragment: xd,
    map_pars_fragment: vd,
    map_particle_fragment: yd,
    map_particle_pars_fragment: Md,
    metalnessmap_fragment: Sd,
    metalnessmap_pars_fragment: bd,
    morphinstance_vertex: wd,
    morphcolor_vertex: Ed,
    morphnormal_vertex: Td,
    morphtarget_pars_vertex: Ad,
    morphtarget_vertex: Rd,
    normal_fragment_begin: Cd,
    normal_fragment_maps: Id,
    normal_pars_fragment: Pd,
    normal_pars_vertex: Ld,
    normal_vertex: Dd,
    normalmap_pars_fragment: Ud,
    clearcoat_normal_fragment_begin: Nd,
    clearcoat_normal_fragment_maps: Fd,
    clearcoat_pars_fragment: Od,
    iridescence_pars_fragment: Bd,
    opaque_fragment: zd,
    packing: kd,
    premultiplied_alpha_fragment: Vd,
    project_vertex: Hd,
    dithering_fragment: Gd,
    dithering_pars_fragment: Wd,
    roughnessmap_fragment: Xd,
    roughnessmap_pars_fragment: qd,
    shadowmap_pars_fragment: Yd,
    shadowmap_pars_vertex: Zd,
    shadowmap_vertex: Jd,
    shadowmask_pars_fragment: $d,
    skinbase_vertex: Kd,
    skinning_pars_vertex: Qd,
    skinning_vertex: jd,
    skinnormal_vertex: tf,
    specularmap_fragment: ef,
    specularmap_pars_fragment: nf,
    tonemapping_fragment: sf,
    tonemapping_pars_fragment: rf,
    transmission_fragment: af,
    transmission_pars_fragment: of,
    uv_pars_fragment: cf,
    uv_pars_vertex: lf,
    uv_vertex: hf,
    worldpos_vertex: uf,
    background_vert: df,
    background_frag: ff,
    backgroundCube_vert: pf,
    backgroundCube_frag: mf,
    cube_vert: gf,
    cube_frag: _f,
    depth_vert: xf,
    depth_frag: vf,
    distanceRGBA_vert: yf,
    distanceRGBA_frag: Mf,
    equirect_vert: Sf,
    equirect_frag: bf,
    linedashed_vert: wf,
    linedashed_frag: Ef,
    meshbasic_vert: Tf,
    meshbasic_frag: Af,
    meshlambert_vert: Rf,
    meshlambert_frag: Cf,
    meshmatcap_vert: If,
    meshmatcap_frag: Pf,
    meshnormal_vert: Lf,
    meshnormal_frag: Df,
    meshphong_vert: Uf,
    meshphong_frag: Nf,
    meshphysical_vert: Ff,
    meshphysical_frag: Of,
    meshtoon_vert: Bf,
    meshtoon_frag: zf,
    points_vert: kf,
    points_frag: Vf,
    shadow_vert: Hf,
    shadow_frag: Gf,
    sprite_vert: Wf,
    sprite_frag: Xf,
  },
  ct = {
    common: {
      diffuse: { value: new Vt(16777215) },
      opacity: { value: 1 },
      map: { value: null },
      mapTransform: { value: new Bt() },
      alphaMap: { value: null },
      alphaMapTransform: { value: new Bt() },
      alphaTest: { value: 0 },
    },
    specularmap: {
      specularMap: { value: null },
      specularMapTransform: { value: new Bt() },
    },
    envmap: {
      envMap: { value: null },
      envMapRotation: { value: new Bt() },
      flipEnvMap: { value: -1 },
      reflectivity: { value: 1 },
      ior: { value: 1.5 },
      refractionRatio: { value: 0.98 },
    },
    aomap: {
      aoMap: { value: null },
      aoMapIntensity: { value: 1 },
      aoMapTransform: { value: new Bt() },
    },
    lightmap: {
      lightMap: { value: null },
      lightMapIntensity: { value: 1 },
      lightMapTransform: { value: new Bt() },
    },
    bumpmap: {
      bumpMap: { value: null },
      bumpMapTransform: { value: new Bt() },
      bumpScale: { value: 1 },
    },
    normalmap: {
      normalMap: { value: null },
      normalMapTransform: { value: new Bt() },
      normalScale: { value: new et(1, 1) },
    },
    displacementmap: {
      displacementMap: { value: null },
      displacementMapTransform: { value: new Bt() },
      displacementScale: { value: 1 },
      displacementBias: { value: 0 },
    },
    emissivemap: {
      emissiveMap: { value: null },
      emissiveMapTransform: { value: new Bt() },
    },
    metalnessmap: {
      metalnessMap: { value: null },
      metalnessMapTransform: { value: new Bt() },
    },
    roughnessmap: {
      roughnessMap: { value: null },
      roughnessMapTransform: { value: new Bt() },
    },
    gradientmap: { gradientMap: { value: null } },
    fog: {
      fogDensity: { value: 25e-5 },
      fogNear: { value: 1 },
      fogFar: { value: 2e3 },
      fogColor: { value: new Vt(16777215) },
    },
    lights: {
      ambientLightColor: { value: [] },
      lightProbe: { value: [] },
      directionalLights: {
        value: [],
        properties: { direction: {}, color: {} },
      },
      directionalLightShadows: {
        value: [],
        properties: {
          shadowIntensity: 1,
          shadowBias: {},
          shadowNormalBias: {},
          shadowRadius: {},
          shadowMapSize: {},
        },
      },
      directionalShadowMap: { value: [] },
      directionalShadowMatrix: { value: [] },
      spotLights: {
        value: [],
        properties: {
          color: {},
          position: {},
          direction: {},
          distance: {},
          coneCos: {},
          penumbraCos: {},
          decay: {},
        },
      },
      spotLightShadows: {
        value: [],
        properties: {
          shadowIntensity: 1,
          shadowBias: {},
          shadowNormalBias: {},
          shadowRadius: {},
          shadowMapSize: {},
        },
      },
      spotLightMap: { value: [] },
      spotShadowMap: { value: [] },
      spotLightMatrix: { value: [] },
      pointLights: {
        value: [],
        properties: { color: {}, position: {}, decay: {}, distance: {} },
      },
      pointLightShadows: {
        value: [],
        properties: {
          shadowIntensity: 1,
          shadowBias: {},
          shadowNormalBias: {},
          shadowRadius: {},
          shadowMapSize: {},
          shadowCameraNear: {},
          shadowCameraFar: {},
        },
      },
      pointShadowMap: { value: [] },
      pointShadowMatrix: { value: [] },
      hemisphereLights: {
        value: [],
        properties: { direction: {}, skyColor: {}, groundColor: {} },
      },
      rectAreaLights: {
        value: [],
        properties: { color: {}, position: {}, width: {}, height: {} },
      },
      ltc_1: { value: null },
      ltc_2: { value: null },
    },
    points: {
      diffuse: { value: new Vt(16777215) },
      opacity: { value: 1 },
      size: { value: 1 },
      scale: { value: 1 },
      map: { value: null },
      alphaMap: { value: null },
      alphaMapTransform: { value: new Bt() },
      alphaTest: { value: 0 },
      uvTransform: { value: new Bt() },
    },
    sprite: {
      diffuse: { value: new Vt(16777215) },
      opacity: { value: 1 },
      center: { value: new et(0.5, 0.5) },
      rotation: { value: 0 },
      map: { value: null },
      mapTransform: { value: new Bt() },
      alphaMap: { value: null },
      alphaMapTransform: { value: new Bt() },
      alphaTest: { value: 0 },
    },
  },
  nn = {
    basic: {
      uniforms: be([
        ct.common,
        ct.specularmap,
        ct.envmap,
        ct.aomap,
        ct.lightmap,
        ct.fog,
      ]),
      vertexShader: kt.meshbasic_vert,
      fragmentShader: kt.meshbasic_frag,
    },
    lambert: {
      uniforms: be([
        ct.common,
        ct.specularmap,
        ct.envmap,
        ct.aomap,
        ct.lightmap,
        ct.emissivemap,
        ct.bumpmap,
        ct.normalmap,
        ct.displacementmap,
        ct.fog,
        ct.lights,
        { emissive: { value: new Vt(0) } },
      ]),
      vertexShader: kt.meshlambert_vert,
      fragmentShader: kt.meshlambert_frag,
    },
    phong: {
      uniforms: be([
        ct.common,
        ct.specularmap,
        ct.envmap,
        ct.aomap,
        ct.lightmap,
        ct.emissivemap,
        ct.bumpmap,
        ct.normalmap,
        ct.displacementmap,
        ct.fog,
        ct.lights,
        {
          emissive: { value: new Vt(0) },
          specular: { value: new Vt(1118481) },
          shininess: { value: 30 },
        },
      ]),
      vertexShader: kt.meshphong_vert,
      fragmentShader: kt.meshphong_frag,
    },
    standard: {
      uniforms: be([
        ct.common,
        ct.envmap,
        ct.aomap,
        ct.lightmap,
        ct.emissivemap,
        ct.bumpmap,
        ct.normalmap,
        ct.displacementmap,
        ct.roughnessmap,
        ct.metalnessmap,
        ct.fog,
        ct.lights,
        {
          emissive: { value: new Vt(0) },
          roughness: { value: 1 },
          metalness: { value: 0 },
          envMapIntensity: { value: 1 },
        },
      ]),
      vertexShader: kt.meshphysical_vert,
      fragmentShader: kt.meshphysical_frag,
    },
    toon: {
      uniforms: be([
        ct.common,
        ct.aomap,
        ct.lightmap,
        ct.emissivemap,
        ct.bumpmap,
        ct.normalmap,
        ct.displacementmap,
        ct.gradientmap,
        ct.fog,
        ct.lights,
        { emissive: { value: new Vt(0) } },
      ]),
      vertexShader: kt.meshtoon_vert,
      fragmentShader: kt.meshtoon_frag,
    },
    matcap: {
      uniforms: be([
        ct.common,
        ct.bumpmap,
        ct.normalmap,
        ct.displacementmap,
        ct.fog,
        { matcap: { value: null } },
      ]),
      vertexShader: kt.meshmatcap_vert,
      fragmentShader: kt.meshmatcap_frag,
    },
    points: {
      uniforms: be([ct.points, ct.fog]),
      vertexShader: kt.points_vert,
      fragmentShader: kt.points_frag,
    },
    dashed: {
      uniforms: be([
        ct.common,
        ct.fog,
        {
          scale: { value: 1 },
          dashSize: { value: 1 },
          totalSize: { value: 2 },
        },
      ]),
      vertexShader: kt.linedashed_vert,
      fragmentShader: kt.linedashed_frag,
    },
    depth: {
      uniforms: be([ct.common, ct.displacementmap]),
      vertexShader: kt.depth_vert,
      fragmentShader: kt.depth_frag,
    },
    normal: {
      uniforms: be([
        ct.common,
        ct.bumpmap,
        ct.normalmap,
        ct.displacementmap,
        { opacity: { value: 1 } },
      ]),
      vertexShader: kt.meshnormal_vert,
      fragmentShader: kt.meshnormal_frag,
    },
    sprite: {
      uniforms: be([ct.sprite, ct.fog]),
      vertexShader: kt.sprite_vert,
      fragmentShader: kt.sprite_frag,
    },
    background: {
      uniforms: {
        uvTransform: { value: new Bt() },
        t2D: { value: null },
        backgroundIntensity: { value: 1 },
      },
      vertexShader: kt.background_vert,
      fragmentShader: kt.background_frag,
    },
    backgroundCube: {
      uniforms: {
        envMap: { value: null },
        flipEnvMap: { value: -1 },
        backgroundBlurriness: { value: 0 },
        backgroundIntensity: { value: 1 },
        backgroundRotation: { value: new Bt() },
      },
      vertexShader: kt.backgroundCube_vert,
      fragmentShader: kt.backgroundCube_frag,
    },
    cube: {
      uniforms: {
        tCube: { value: null },
        tFlip: { value: -1 },
        opacity: { value: 1 },
      },
      vertexShader: kt.cube_vert,
      fragmentShader: kt.cube_frag,
    },
    equirect: {
      uniforms: { tEquirect: { value: null } },
      vertexShader: kt.equirect_vert,
      fragmentShader: kt.equirect_frag,
    },
    distanceRGBA: {
      uniforms: be([
        ct.common,
        ct.displacementmap,
        {
          referencePosition: { value: new I() },
          nearDistance: { value: 1 },
          farDistance: { value: 1e3 },
        },
      ]),
      vertexShader: kt.distanceRGBA_vert,
      fragmentShader: kt.distanceRGBA_frag,
    },
    shadow: {
      uniforms: be([
        ct.lights,
        ct.fog,
        { color: { value: new Vt(0) }, opacity: { value: 1 } },
      ]),
      vertexShader: kt.shadow_vert,
      fragmentShader: kt.shadow_frag,
    },
  };
nn.physical = {
  uniforms: be([
    nn.standard.uniforms,
    {
      clearcoat: { value: 0 },
      clearcoatMap: { value: null },
      clearcoatMapTransform: { value: new Bt() },
      clearcoatNormalMap: { value: null },
      clearcoatNormalMapTransform: { value: new Bt() },
      clearcoatNormalScale: { value: new et(1, 1) },
      clearcoatRoughness: { value: 0 },
      clearcoatRoughnessMap: { value: null },
      clearcoatRoughnessMapTransform: { value: new Bt() },
      dispersion: { value: 0 },
      iridescence: { value: 0 },
      iridescenceMap: { value: null },
      iridescenceMapTransform: { value: new Bt() },
      iridescenceIOR: { value: 1.3 },
      iridescenceThicknessMinimum: { value: 100 },
      iridescenceThicknessMaximum: { value: 400 },
      iridescenceThicknessMap: { value: null },
      iridescenceThicknessMapTransform: { value: new Bt() },
      sheen: { value: 0 },
      sheenColor: { value: new Vt(0) },
      sheenColorMap: { value: null },
      sheenColorMapTransform: { value: new Bt() },
      sheenRoughness: { value: 1 },
      sheenRoughnessMap: { value: null },
      sheenRoughnessMapTransform: { value: new Bt() },
      transmission: { value: 0 },
      transmissionMap: { value: null },
      transmissionMapTransform: { value: new Bt() },
      transmissionSamplerSize: { value: new et() },
      transmissionSamplerMap: { value: null },
      thickness: { value: 0 },
      thicknessMap: { value: null },
      thicknessMapTransform: { value: new Bt() },
      attenuationDistance: { value: 0 },
      attenuationColor: { value: new Vt(0) },
      specularColor: { value: new Vt(1, 1, 1) },
      specularColorMap: { value: null },
      specularColorMapTransform: { value: new Bt() },
      specularIntensity: { value: 1 },
      specularIntensityMap: { value: null },
      specularIntensityMapTransform: { value: new Bt() },
      anisotropyVector: { value: new et() },
      anisotropyMap: { value: null },
      anisotropyMapTransform: { value: new Bt() },
    },
  ]),
  vertexShader: kt.meshphysical_vert,
  fragmentShader: kt.meshphysical_frag,
};
var Bs = { r: 0, b: 0, g: 0 },
  Yn = new rn(),
  qf = new oe();
function Yf(i, t, e, n, s, r, a) {
  let o = new Vt(0),
    c = r === !0 ? 0 : 1,
    l,
    h,
    d = null,
    f = 0,
    m = null;
  function g(b) {
    let v = b.isScene === !0 ? b.background : null;
    return (
      v && v.isTexture && (v = (b.backgroundBlurriness > 0 ? e : t).get(v)), v
    );
  }
  function _(b) {
    let v = !1,
      y = g(b);
    y === null ? u(o, c) : y && y.isColor && (u(y, 1), (v = !0));
    let L = i.xr.getEnvironmentBlendMode();
    L === "additive"
      ? n.buffers.color.setClear(0, 0, 0, 1, a)
      : L === "alpha-blend" && n.buffers.color.setClear(0, 0, 0, 0, a),
      (i.autoClear || v) &&
        (n.buffers.depth.setTest(!0),
        n.buffers.depth.setMask(!0),
        n.buffers.color.setMask(!0),
        i.clear(i.autoClearColor, i.autoClearDepth, i.autoClearStencil));
  }
  function p(b, v) {
    let y = g(v);
    y && (y.isCubeTexture || y.mapping === xr)
      ? (h === void 0 &&
          ((h = new Qt(
            new Bn(1, 1, 1),
            new Ve({
              name: "BackgroundCubeMaterial",
              uniforms: Fi(nn.backgroundCube.uniforms),
              vertexShader: nn.backgroundCube.vertexShader,
              fragmentShader: nn.backgroundCube.fragmentShader,
              side: Re,
              depthTest: !1,
              depthWrite: !1,
              fog: !1,
            })
          )),
          h.geometry.deleteAttribute("normal"),
          h.geometry.deleteAttribute("uv"),
          (h.onBeforeRender = function (L, A, R) {
            this.matrixWorld.copyPosition(R.matrixWorld);
          }),
          Object.defineProperty(h.material, "envMap", {
            get: function () {
              return this.uniforms.envMap.value;
            },
          }),
          s.update(h)),
        Yn.copy(v.backgroundRotation),
        (Yn.x *= -1),
        (Yn.y *= -1),
        (Yn.z *= -1),
        y.isCubeTexture &&
          y.isRenderTargetTexture === !1 &&
          ((Yn.y *= -1), (Yn.z *= -1)),
        (h.material.uniforms.envMap.value = y),
        (h.material.uniforms.flipEnvMap.value =
          y.isCubeTexture && y.isRenderTargetTexture === !1 ? -1 : 1),
        (h.material.uniforms.backgroundBlurriness.value =
          v.backgroundBlurriness),
        (h.material.uniforms.backgroundIntensity.value = v.backgroundIntensity),
        h.material.uniforms.backgroundRotation.value.setFromMatrix4(
          qf.makeRotationFromEuler(Yn)
        ),
        (h.material.toneMapped = Xt.getTransfer(y.colorSpace) !== jt),
        (d !== y || f !== y.version || m !== i.toneMapping) &&
          ((h.material.needsUpdate = !0),
          (d = y),
          (f = y.version),
          (m = i.toneMapping)),
        h.layers.enableAll(),
        b.unshift(h, h.geometry, h.material, 0, 0, null))
      : y &&
        y.isTexture &&
        (l === void 0 &&
          ((l = new Qt(
            new He(2, 2),
            new Ve({
              name: "BackgroundMaterial",
              uniforms: Fi(nn.background.uniforms),
              vertexShader: nn.background.vertexShader,
              fragmentShader: nn.background.fragmentShader,
              side: Un,
              depthTest: !1,
              depthWrite: !1,
              fog: !1,
            })
          )),
          l.geometry.deleteAttribute("normal"),
          Object.defineProperty(l.material, "map", {
            get: function () {
              return this.uniforms.t2D.value;
            },
          }),
          s.update(l)),
        (l.material.uniforms.t2D.value = y),
        (l.material.uniforms.backgroundIntensity.value = v.backgroundIntensity),
        (l.material.toneMapped = Xt.getTransfer(y.colorSpace) !== jt),
        y.matrixAutoUpdate === !0 && y.updateMatrix(),
        l.material.uniforms.uvTransform.value.copy(y.matrix),
        (d !== y || f !== y.version || m !== i.toneMapping) &&
          ((l.material.needsUpdate = !0),
          (d = y),
          (f = y.version),
          (m = i.toneMapping)),
        l.layers.enableAll(),
        b.unshift(l, l.geometry, l.material, 0, 0, null));
  }
  function u(b, v) {
    b.getRGB(Bs, Ol(i)), n.buffers.color.setClear(Bs.r, Bs.g, Bs.b, v, a);
  }
  return {
    getClearColor: function () {
      return o;
    },
    setClearColor: function (b, v = 1) {
      o.set(b), (c = v), u(o, c);
    },
    getClearAlpha: function () {
      return c;
    },
    setClearAlpha: function (b) {
      (c = b), u(o, c);
    },
    render: _,
    addToRenderList: p,
  };
}
function Zf(i, t) {
  let e = i.getParameter(i.MAX_VERTEX_ATTRIBS),
    n = {},
    s = f(null),
    r = s,
    a = !1;
  function o(S, C, q, z, H) {
    let $ = !1,
      G = d(z, q, C);
    r !== G && ((r = G), l(r.object)),
      ($ = m(S, z, q, H)),
      $ && g(S, z, q, H),
      H !== null && t.update(H, i.ELEMENT_ARRAY_BUFFER),
      ($ || a) &&
        ((a = !1),
        y(S, C, q, z),
        H !== null && i.bindBuffer(i.ELEMENT_ARRAY_BUFFER, t.get(H).buffer));
  }
  function c() {
    return i.createVertexArray();
  }
  function l(S) {
    return i.bindVertexArray(S);
  }
  function h(S) {
    return i.deleteVertexArray(S);
  }
  function d(S, C, q) {
    let z = q.wireframe === !0,
      H = n[S.id];
    H === void 0 && ((H = {}), (n[S.id] = H));
    let $ = H[C.id];
    $ === void 0 && (($ = {}), (H[C.id] = $));
    let G = $[z];
    return G === void 0 && ((G = f(c())), ($[z] = G)), G;
  }
  function f(S) {
    let C = [],
      q = [],
      z = [];
    for (let H = 0; H < e; H++) (C[H] = 0), (q[H] = 0), (z[H] = 0);
    return {
      geometry: null,
      program: null,
      wireframe: !1,
      newAttributes: C,
      enabledAttributes: q,
      attributeDivisors: z,
      object: S,
      attributes: {},
      index: null,
    };
  }
  function m(S, C, q, z) {
    let H = r.attributes,
      $ = C.attributes,
      G = 0,
      tt = q.getAttributes();
    for (let k in tt)
      if (tt[k].location >= 0) {
        let pt = H[k],
          yt = $[k];
        if (
          (yt === void 0 &&
            (k === "instanceMatrix" &&
              S.instanceMatrix &&
              (yt = S.instanceMatrix),
            k === "instanceColor" && S.instanceColor && (yt = S.instanceColor)),
          pt === void 0 || pt.attribute !== yt || (yt && pt.data !== yt.data))
        )
          return !0;
        G++;
      }
    return r.attributesNum !== G || r.index !== z;
  }
  function g(S, C, q, z) {
    let H = {},
      $ = C.attributes,
      G = 0,
      tt = q.getAttributes();
    for (let k in tt)
      if (tt[k].location >= 0) {
        let pt = $[k];
        pt === void 0 &&
          (k === "instanceMatrix" &&
            S.instanceMatrix &&
            (pt = S.instanceMatrix),
          k === "instanceColor" && S.instanceColor && (pt = S.instanceColor));
        let yt = {};
        (yt.attribute = pt),
          pt && pt.data && (yt.data = pt.data),
          (H[k] = yt),
          G++;
      }
    (r.attributes = H), (r.attributesNum = G), (r.index = z);
  }
  function _() {
    let S = r.newAttributes;
    for (let C = 0, q = S.length; C < q; C++) S[C] = 0;
  }
  function p(S) {
    u(S, 0);
  }
  function u(S, C) {
    let q = r.newAttributes,
      z = r.enabledAttributes,
      H = r.attributeDivisors;
    (q[S] = 1),
      z[S] === 0 && (i.enableVertexAttribArray(S), (z[S] = 1)),
      H[S] !== C && (i.vertexAttribDivisor(S, C), (H[S] = C));
  }
  function b() {
    let S = r.newAttributes,
      C = r.enabledAttributes;
    for (let q = 0, z = C.length; q < z; q++)
      C[q] !== S[q] && (i.disableVertexAttribArray(q), (C[q] = 0));
  }
  function v(S, C, q, z, H, $, G) {
    G === !0
      ? i.vertexAttribIPointer(S, C, q, H, $)
      : i.vertexAttribPointer(S, C, q, z, H, $);
  }
  function y(S, C, q, z) {
    _();
    let H = z.attributes,
      $ = q.getAttributes(),
      G = C.defaultAttributeValues;
    for (let tt in $) {
      let k = $[tt];
      if (k.location >= 0) {
        let ot = H[tt];
        if (
          (ot === void 0 &&
            (tt === "instanceMatrix" &&
              S.instanceMatrix &&
              (ot = S.instanceMatrix),
            tt === "instanceColor" &&
              S.instanceColor &&
              (ot = S.instanceColor)),
          ot !== void 0)
        ) {
          let pt = ot.normalized,
            yt = ot.itemSize,
            Nt = t.get(ot);
          if (Nt === void 0) continue;
          let Zt = Nt.buffer,
            Y = Nt.type,
            it = Nt.bytesPerElement,
            Mt = Y === i.INT || Y === i.UNSIGNED_INT || ot.gpuType === Bo;
          if (ot.isInterleavedBufferAttribute) {
            let rt = ot.data,
              Rt = rt.stride,
              Dt = ot.offset;
            if (rt.isInstancedInterleavedBuffer) {
              for (let Pt = 0; Pt < k.locationSize; Pt++)
                u(k.location + Pt, rt.meshPerAttribute);
              S.isInstancedMesh !== !0 &&
                z._maxInstanceCount === void 0 &&
                (z._maxInstanceCount = rt.meshPerAttribute * rt.count);
            } else
              for (let Pt = 0; Pt < k.locationSize; Pt++) p(k.location + Pt);
            i.bindBuffer(i.ARRAY_BUFFER, Zt);
            for (let Pt = 0; Pt < k.locationSize; Pt++)
              v(
                k.location + Pt,
                yt / k.locationSize,
                Y,
                pt,
                Rt * it,
                (Dt + (yt / k.locationSize) * Pt) * it,
                Mt
              );
          } else {
            if (ot.isInstancedBufferAttribute) {
              for (let rt = 0; rt < k.locationSize; rt++)
                u(k.location + rt, ot.meshPerAttribute);
              S.isInstancedMesh !== !0 &&
                z._maxInstanceCount === void 0 &&
                (z._maxInstanceCount = ot.meshPerAttribute * ot.count);
            } else
              for (let rt = 0; rt < k.locationSize; rt++) p(k.location + rt);
            i.bindBuffer(i.ARRAY_BUFFER, Zt);
            for (let rt = 0; rt < k.locationSize; rt++)
              v(
                k.location + rt,
                yt / k.locationSize,
                Y,
                pt,
                yt * it,
                (yt / k.locationSize) * rt * it,
                Mt
              );
          }
        } else if (G !== void 0) {
          let pt = G[tt];
          if (pt !== void 0)
            switch (pt.length) {
              case 2:
                i.vertexAttrib2fv(k.location, pt);
                break;
              case 3:
                i.vertexAttrib3fv(k.location, pt);
                break;
              case 4:
                i.vertexAttrib4fv(k.location, pt);
                break;
              default:
                i.vertexAttrib1fv(k.location, pt);
            }
        }
      }
    }
    b();
  }
  function L() {
    N();
    for (let S in n) {
      let C = n[S];
      for (let q in C) {
        let z = C[q];
        for (let H in z) h(z[H].object), delete z[H];
        delete C[q];
      }
      delete n[S];
    }
  }
  function A(S) {
    if (n[S.id] === void 0) return;
    let C = n[S.id];
    for (let q in C) {
      let z = C[q];
      for (let H in z) h(z[H].object), delete z[H];
      delete C[q];
    }
    delete n[S.id];
  }
  function R(S) {
    for (let C in n) {
      let q = n[C];
      if (q[S.id] === void 0) continue;
      let z = q[S.id];
      for (let H in z) h(z[H].object), delete z[H];
      delete q[S.id];
    }
  }
  function N() {
    E(), (a = !0), r !== s && ((r = s), l(r.object));
  }
  function E() {
    (s.geometry = null), (s.program = null), (s.wireframe = !1);
  }
  return {
    setup: o,
    reset: N,
    resetDefaultState: E,
    dispose: L,
    releaseStatesOfGeometry: A,
    releaseStatesOfProgram: R,
    initAttributes: _,
    enableAttribute: p,
    disableUnusedAttributes: b,
  };
}
function Jf(i, t, e) {
  let n;
  function s(l) {
    n = l;
  }
  function r(l, h) {
    i.drawArrays(n, l, h), e.update(h, n, 1);
  }
  function a(l, h, d) {
    d !== 0 && (i.drawArraysInstanced(n, l, h, d), e.update(h, n, d));
  }
  function o(l, h, d) {
    if (d === 0) return;
    t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n, l, 0, h, 0, d);
    let m = 0;
    for (let g = 0; g < d; g++) m += h[g];
    e.update(m, n, 1);
  }
  function c(l, h, d, f) {
    if (d === 0) return;
    let m = t.get("WEBGL_multi_draw");
    if (m === null) for (let g = 0; g < l.length; g++) a(l[g], h[g], f[g]);
    else {
      m.multiDrawArraysInstancedWEBGL(n, l, 0, h, 0, f, 0, d);
      let g = 0;
      for (let _ = 0; _ < d; _++) g += h[_] * f[_];
      e.update(g, n, 1);
    }
  }
  (this.setMode = s),
    (this.render = r),
    (this.renderInstances = a),
    (this.renderMultiDraw = o),
    (this.renderMultiDrawInstances = c);
}
function $f(i, t, e, n) {
  let s;
  function r() {
    if (s !== void 0) return s;
    if (t.has("EXT_texture_filter_anisotropic") === !0) {
      let R = t.get("EXT_texture_filter_anisotropic");
      s = i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
    } else s = 0;
    return s;
  }
  function a(R) {
    return !(
      R !== Fe &&
      n.convert(R) !== i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT)
    );
  }
  function o(R) {
    let N =
      R === ps &&
      (t.has("EXT_color_buffer_half_float") || t.has("EXT_color_buffer_float"));
    return !(
      R !== vn &&
      n.convert(R) !== i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE) &&
      R !== gn &&
      !N
    );
  }
  function c(R) {
    if (R === "highp") {
      if (
        i.getShaderPrecisionFormat(i.VERTEX_SHADER, i.HIGH_FLOAT).precision >
          0 &&
        i.getShaderPrecisionFormat(i.FRAGMENT_SHADER, i.HIGH_FLOAT).precision >
          0
      )
        return "highp";
      R = "mediump";
    }
    return R === "mediump" &&
      i.getShaderPrecisionFormat(i.VERTEX_SHADER, i.MEDIUM_FLOAT).precision >
        0 &&
      i.getShaderPrecisionFormat(i.FRAGMENT_SHADER, i.MEDIUM_FLOAT).precision >
        0
      ? "mediump"
      : "lowp";
  }
  let l = e.precision !== void 0 ? e.precision : "highp",
    h = c(l);
  h !== l &&
    (console.warn(
      "THREE.WebGLRenderer:",
      l,
      "not supported, using",
      h,
      "instead."
    ),
    (l = h));
  let d = e.logarithmicDepthBuffer === !0,
    f = e.reverseDepthBuffer === !0 && t.has("EXT_clip_control"),
    m = i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),
    g = i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),
    _ = i.getParameter(i.MAX_TEXTURE_SIZE),
    p = i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),
    u = i.getParameter(i.MAX_VERTEX_ATTRIBS),
    b = i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),
    v = i.getParameter(i.MAX_VARYING_VECTORS),
    y = i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),
    L = g > 0,
    A = i.getParameter(i.MAX_SAMPLES);
  return {
    isWebGL2: !0,
    getMaxAnisotropy: r,
    getMaxPrecision: c,
    textureFormatReadable: a,
    textureTypeReadable: o,
    precision: l,
    logarithmicDepthBuffer: d,
    reverseDepthBuffer: f,
    maxTextures: m,
    maxVertexTextures: g,
    maxTextureSize: _,
    maxCubemapSize: p,
    maxAttributes: u,
    maxVertexUniforms: b,
    maxVaryings: v,
    maxFragmentUniforms: y,
    vertexTextures: L,
    maxSamples: A,
  };
}
function Kf(i) {
  let t = this,
    e = null,
    n = 0,
    s = !1,
    r = !1,
    a = new mn(),
    o = new Bt(),
    c = { value: null, needsUpdate: !1 };
  (this.uniform = c),
    (this.numPlanes = 0),
    (this.numIntersection = 0),
    (this.init = function (d, f) {
      let m = d.length !== 0 || f || n !== 0 || s;
      return (s = f), (n = d.length), m;
    }),
    (this.beginShadows = function () {
      (r = !0), h(null);
    }),
    (this.endShadows = function () {
      r = !1;
    }),
    (this.setGlobalState = function (d, f) {
      e = h(d, f, 0);
    }),
    (this.setState = function (d, f, m) {
      let g = d.clippingPlanes,
        _ = d.clipIntersection,
        p = d.clipShadows,
        u = i.get(d);
      if (!s || g === null || g.length === 0 || (r && !p)) r ? h(null) : l();
      else {
        let b = r ? 0 : n,
          v = b * 4,
          y = u.clippingState || null;
        (c.value = y), (y = h(g, f, v, m));
        for (let L = 0; L !== v; ++L) y[L] = e[L];
        (u.clippingState = y),
          (this.numIntersection = _ ? this.numPlanes : 0),
          (this.numPlanes += b);
      }
    });
  function l() {
    c.value !== e && ((c.value = e), (c.needsUpdate = n > 0)),
      (t.numPlanes = n),
      (t.numIntersection = 0);
  }
  function h(d, f, m, g) {
    let _ = d !== null ? d.length : 0,
      p = null;
    if (_ !== 0) {
      if (((p = c.value), g !== !0 || p === null)) {
        let u = m + _ * 4,
          b = f.matrixWorldInverse;
        o.getNormalMatrix(b),
          (p === null || p.length < u) && (p = new Float32Array(u));
        for (let v = 0, y = m; v !== _; ++v, y += 4)
          a.copy(d[v]).applyMatrix4(b, o),
            a.normal.toArray(p, y),
            (p[y + 3] = a.constant);
      }
      (c.value = p), (c.needsUpdate = !0);
    }
    return (t.numPlanes = _), (t.numIntersection = 0), p;
  }
}
function Qf(i) {
  let t = new WeakMap();
  function e(a, o) {
    return o === ya ? (a.mapping = Li) : o === Ma && (a.mapping = Di), a;
  }
  function n(a) {
    if (a && a.isTexture) {
      let o = a.mapping;
      if (o === ya || o === Ma)
        if (t.has(a)) {
          let c = t.get(a).texture;
          return e(c, a.mapping);
        } else {
          let c = a.image;
          if (c && c.height > 0) {
            let l = new no(c.height);
            return (
              l.fromEquirectangularTexture(i, a),
              t.set(a, l),
              a.addEventListener("dispose", s),
              e(l.texture, a.mapping)
            );
          } else return null;
        }
    }
    return a;
  }
  function s(a) {
    let o = a.target;
    o.removeEventListener("dispose", s);
    let c = t.get(o);
    c !== void 0 && (t.delete(o), c.dispose());
  }
  function r() {
    t = new WeakMap();
  }
  return { get: n, dispose: r };
}
var ar = class extends sr {
    constructor(t = -1, e = 1, n = 1, s = -1, r = 0.1, a = 2e3) {
      super(),
        (this.isOrthographicCamera = !0),
        (this.type = "OrthographicCamera"),
        (this.zoom = 1),
        (this.view = null),
        (this.left = t),
        (this.right = e),
        (this.top = n),
        (this.bottom = s),
        (this.near = r),
        (this.far = a),
        this.updateProjectionMatrix();
    }
    copy(t, e) {
      return (
        super.copy(t, e),
        (this.left = t.left),
        (this.right = t.right),
        (this.top = t.top),
        (this.bottom = t.bottom),
        (this.near = t.near),
        (this.far = t.far),
        (this.zoom = t.zoom),
        (this.view = t.view === null ? null : Object.assign({}, t.view)),
        this
      );
    }
    setViewOffset(t, e, n, s, r, a) {
      this.view === null &&
        (this.view = {
          enabled: !0,
          fullWidth: 1,
          fullHeight: 1,
          offsetX: 0,
          offsetY: 0,
          width: 1,
          height: 1,
        }),
        (this.view.enabled = !0),
        (this.view.fullWidth = t),
        (this.view.fullHeight = e),
        (this.view.offsetX = n),
        (this.view.offsetY = s),
        (this.view.width = r),
        (this.view.height = a),
        this.updateProjectionMatrix();
    }
    clearViewOffset() {
      this.view !== null && (this.view.enabled = !1),
        this.updateProjectionMatrix();
    }
    updateProjectionMatrix() {
      let t = (this.right - this.left) / (2 * this.zoom),
        e = (this.top - this.bottom) / (2 * this.zoom),
        n = (this.right + this.left) / 2,
        s = (this.top + this.bottom) / 2,
        r = n - t,
        a = n + t,
        o = s + e,
        c = s - e;
      if (this.view !== null && this.view.enabled) {
        let l = (this.right - this.left) / this.view.fullWidth / this.zoom,
          h = (this.top - this.bottom) / this.view.fullHeight / this.zoom;
        (r += l * this.view.offsetX),
          (a = r + l * this.view.width),
          (o -= h * this.view.offsetY),
          (c = o - h * this.view.height);
      }
      this.projectionMatrix.makeOrthographic(
        r,
        a,
        o,
        c,
        this.near,
        this.far,
        this.coordinateSystem
      ),
        this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
    }
    toJSON(t) {
      let e = super.toJSON(t);
      return (
        (e.object.zoom = this.zoom),
        (e.object.left = this.left),
        (e.object.right = this.right),
        (e.object.top = this.top),
        (e.object.bottom = this.bottom),
        (e.object.near = this.near),
        (e.object.far = this.far),
        this.view !== null && (e.object.view = Object.assign({}, this.view)),
        e
      );
    }
  },
  Ei = 4,
  Gc = [0.125, 0.215, 0.35, 0.446, 0.526, 0.582],
  Qn = 20,
  na = new ar(),
  Wc = new Vt(),
  ia = null,
  sa = 0,
  ra = 0,
  aa = !1,
  Jn = (1 + Math.sqrt(5)) / 2,
  wi = 1 / Jn,
  Xc = [
    new I(-Jn, wi, 0),
    new I(Jn, wi, 0),
    new I(-wi, 0, Jn),
    new I(wi, 0, Jn),
    new I(0, Jn, -wi),
    new I(0, Jn, wi),
    new I(-1, 1, -1),
    new I(1, 1, -1),
    new I(-1, 1, 1),
    new I(1, 1, 1),
  ],
  Oi = class {
    constructor(t) {
      (this._renderer = t),
        (this._pingPongRenderTarget = null),
        (this._lodMax = 0),
        (this._cubeSize = 0),
        (this._lodPlanes = []),
        (this._sizeLods = []),
        (this._sigmas = []),
        (this._blurMaterial = null),
        (this._cubemapMaterial = null),
        (this._equirectMaterial = null),
        this._compileMaterial(this._blurMaterial);
    }
    fromScene(t, e = 0, n = 0.1, s = 100) {
      (ia = this._renderer.getRenderTarget()),
        (sa = this._renderer.getActiveCubeFace()),
        (ra = this._renderer.getActiveMipmapLevel()),
        (aa = this._renderer.xr.enabled),
        (this._renderer.xr.enabled = !1),
        this._setSize(256);
      let r = this._allocateTargets();
      return (
        (r.depthBuffer = !0),
        this._sceneToCubeUV(t, n, s, r),
        e > 0 && this._blur(r, 0, 0, e),
        this._applyPMREM(r),
        this._cleanup(r),
        r
      );
    }
    fromEquirectangular(t, e = null) {
      return this._fromTexture(t, e);
    }
    fromCubemap(t, e = null) {
      return this._fromTexture(t, e);
    }
    compileCubemapShader() {
      this._cubemapMaterial === null &&
        ((this._cubemapMaterial = Zc()),
        this._compileMaterial(this._cubemapMaterial));
    }
    compileEquirectangularShader() {
      this._equirectMaterial === null &&
        ((this._equirectMaterial = Yc()),
        this._compileMaterial(this._equirectMaterial));
    }
    dispose() {
      this._dispose(),
        this._cubemapMaterial !== null && this._cubemapMaterial.dispose(),
        this._equirectMaterial !== null && this._equirectMaterial.dispose();
    }
    _setSize(t) {
      (this._lodMax = Math.floor(Math.log2(t))),
        (this._cubeSize = Math.pow(2, this._lodMax));
    }
    _dispose() {
      this._blurMaterial !== null && this._blurMaterial.dispose(),
        this._pingPongRenderTarget !== null &&
          this._pingPongRenderTarget.dispose();
      for (let t = 0; t < this._lodPlanes.length; t++)
        this._lodPlanes[t].dispose();
    }
    _cleanup(t) {
      this._renderer.setRenderTarget(ia, sa, ra),
        (this._renderer.xr.enabled = aa),
        (t.scissorTest = !1),
        zs(t, 0, 0, t.width, t.height);
    }
    _fromTexture(t, e) {
      t.mapping === Li || t.mapping === Di
        ? this._setSize(
            t.image.length === 0
              ? 16
              : t.image[0].width || t.image[0].image.width
          )
        : this._setSize(t.image.width / 4),
        (ia = this._renderer.getRenderTarget()),
        (sa = this._renderer.getActiveCubeFace()),
        (ra = this._renderer.getActiveMipmapLevel()),
        (aa = this._renderer.xr.enabled),
        (this._renderer.xr.enabled = !1);
      let n = e || this._allocateTargets();
      return (
        this._textureToCubeUV(t, n), this._applyPMREM(n), this._cleanup(n), n
      );
    }
    _allocateTargets() {
      let t = 3 * Math.max(this._cubeSize, 112),
        e = 4 * this._cubeSize,
        n = {
          magFilter: we,
          minFilter: we,
          generateMipmaps: !1,
          type: ps,
          format: Fe,
          colorSpace: ki,
          depthBuffer: !1,
        },
        s = qc(t, e, n);
      if (
        this._pingPongRenderTarget === null ||
        this._pingPongRenderTarget.width !== t ||
        this._pingPongRenderTarget.height !== e
      ) {
        this._pingPongRenderTarget !== null && this._dispose(),
          (this._pingPongRenderTarget = qc(t, e, n));
        let { _lodMax: r } = this;
        ({
          sizeLods: this._sizeLods,
          lodPlanes: this._lodPlanes,
          sigmas: this._sigmas,
        } = jf(r)),
          (this._blurMaterial = tp(r, t, e));
      }
      return s;
    }
    _compileMaterial(t) {
      let e = new Qt(this._lodPlanes[0], t);
      this._renderer.compile(e, na);
    }
    _sceneToCubeUV(t, e, n, s) {
      let o = new me(90, 1, e, n),
        c = [1, -1, 1, 1, 1, 1],
        l = [1, 1, 1, -1, -1, -1],
        h = this._renderer,
        d = h.autoClear,
        f = h.toneMapping;
      h.getClearColor(Wc), (h.toneMapping = Ln), (h.autoClear = !1);
      let m = new ni({
          name: "PMREM.Background",
          side: Re,
          depthWrite: !1,
          depthTest: !1,
        }),
        g = new Qt(new Bn(), m),
        _ = !1,
        p = t.background;
      p
        ? p.isColor && (m.color.copy(p), (t.background = null), (_ = !0))
        : (m.color.copy(Wc), (_ = !0));
      for (let u = 0; u < 6; u++) {
        let b = u % 3;
        b === 0
          ? (o.up.set(0, c[u], 0), o.lookAt(l[u], 0, 0))
          : b === 1
          ? (o.up.set(0, 0, c[u]), o.lookAt(0, l[u], 0))
          : (o.up.set(0, c[u], 0), o.lookAt(0, 0, l[u]));
        let v = this._cubeSize;
        zs(s, b * v, u > 2 ? v : 0, v, v),
          h.setRenderTarget(s),
          _ && h.render(g, o),
          h.render(t, o);
      }
      g.geometry.dispose(),
        g.material.dispose(),
        (h.toneMapping = f),
        (h.autoClear = d),
        (t.background = p);
    }
    _textureToCubeUV(t, e) {
      let n = this._renderer,
        s = t.mapping === Li || t.mapping === Di;
      s
        ? (this._cubemapMaterial === null && (this._cubemapMaterial = Zc()),
          (this._cubemapMaterial.uniforms.flipEnvMap.value =
            t.isRenderTargetTexture === !1 ? -1 : 1))
        : this._equirectMaterial === null && (this._equirectMaterial = Yc());
      let r = s ? this._cubemapMaterial : this._equirectMaterial,
        a = new Qt(this._lodPlanes[0], r),
        o = r.uniforms;
      o.envMap.value = t;
      let c = this._cubeSize;
      zs(e, 0, 0, 3 * c, 2 * c), n.setRenderTarget(e), n.render(a, na);
    }
    _applyPMREM(t) {
      let e = this._renderer,
        n = e.autoClear;
      e.autoClear = !1;
      let s = this._lodPlanes.length;
      for (let r = 1; r < s; r++) {
        let a = Math.sqrt(
            this._sigmas[r] * this._sigmas[r] -
              this._sigmas[r - 1] * this._sigmas[r - 1]
          ),
          o = Xc[(s - r - 1) % Xc.length];
        this._blur(t, r - 1, r, a, o);
      }
      e.autoClear = n;
    }
    _blur(t, e, n, s, r) {
      let a = this._pingPongRenderTarget;
      this._halfBlur(t, a, e, n, s, "latitudinal", r),
        this._halfBlur(a, t, n, n, s, "longitudinal", r);
    }
    _halfBlur(t, e, n, s, r, a, o) {
      let c = this._renderer,
        l = this._blurMaterial;
      a !== "latitudinal" &&
        a !== "longitudinal" &&
        console.error(
          "blur direction must be either latitudinal or longitudinal!"
        );
      let h = 3,
        d = new Qt(this._lodPlanes[s], l),
        f = l.uniforms,
        m = this._sizeLods[n] - 1,
        g = isFinite(r) ? Math.PI / (2 * m) : (2 * Math.PI) / (2 * Qn - 1),
        _ = r / g,
        p = isFinite(r) ? 1 + Math.floor(h * _) : Qn;
      p > Qn &&
        console.warn(
          `sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Qn}`
        );
      let u = [],
        b = 0;
      for (let R = 0; R < Qn; ++R) {
        let N = R / _,
          E = Math.exp((-N * N) / 2);
        u.push(E), R === 0 ? (b += E) : R < p && (b += 2 * E);
      }
      for (let R = 0; R < u.length; R++) u[R] = u[R] / b;
      (f.envMap.value = t.texture),
        (f.samples.value = p),
        (f.weights.value = u),
        (f.latitudinal.value = a === "latitudinal"),
        o && (f.poleAxis.value = o);
      let { _lodMax: v } = this;
      (f.dTheta.value = g), (f.mipInt.value = v - n);
      let y = this._sizeLods[s],
        L = 3 * y * (s > v - Ei ? s - v + Ei : 0),
        A = 4 * (this._cubeSize - y);
      zs(e, L, A, 3 * y, 2 * y), c.setRenderTarget(e), c.render(d, na);
    }
  };
function jf(i) {
  let t = [],
    e = [],
    n = [],
    s = i,
    r = i - Ei + 1 + Gc.length;
  for (let a = 0; a < r; a++) {
    let o = Math.pow(2, s);
    e.push(o);
    let c = 1 / o;
    a > i - Ei ? (c = Gc[a - i + Ei - 1]) : a === 0 && (c = 0), n.push(c);
    let l = 1 / (o - 2),
      h = -l,
      d = 1 + l,
      f = [h, h, d, h, d, d, h, h, d, d, h, d],
      m = 6,
      g = 6,
      _ = 3,
      p = 2,
      u = 1,
      b = new Float32Array(_ * g * m),
      v = new Float32Array(p * g * m),
      y = new Float32Array(u * g * m);
    for (let A = 0; A < m; A++) {
      let R = ((A % 3) * 2) / 3 - 1,
        N = A > 2 ? 0 : -1,
        E = [
          R,
          N,
          0,
          R + 2 / 3,
          N,
          0,
          R + 2 / 3,
          N + 1,
          0,
          R,
          N,
          0,
          R + 2 / 3,
          N + 1,
          0,
          R,
          N + 1,
          0,
        ];
      b.set(E, _ * g * A), v.set(f, p * g * A);
      let S = [A, A, A, A, A, A];
      y.set(S, u * g * A);
    }
    let L = new Ke();
    L.setAttribute("position", new Me(b, _)),
      L.setAttribute("uv", new Me(v, p)),
      L.setAttribute("faceIndex", new Me(y, u)),
      t.push(L),
      s > Ei && s--;
  }
  return { lodPlanes: t, sizeLods: e, sigmas: n };
}
function qc(i, t, e) {
  let n = new yn(i, t, e);
  return (
    (n.texture.mapping = xr),
    (n.texture.name = "PMREM.cubeUv"),
    (n.scissorTest = !0),
    n
  );
}
function zs(i, t, e, n, s) {
  i.viewport.set(t, e, n, s), i.scissor.set(t, e, n, s);
}
function tp(i, t, e) {
  let n = new Float32Array(Qn),
    s = new I(0, 1, 0);
  return new Ve({
    name: "SphericalGaussianBlur",
    defines: {
      n: Qn,
      CUBEUV_TEXEL_WIDTH: 1 / t,
      CUBEUV_TEXEL_HEIGHT: 1 / e,
      CUBEUV_MAX_MIP: `${i}.0`,
    },
    uniforms: {
      envMap: { value: null },
      samples: { value: 1 },
      weights: { value: n },
      latitudinal: { value: !1 },
      dTheta: { value: 0 },
      mipInt: { value: 0 },
      poleAxis: { value: s },
    },
    vertexShader: Xo(),
    fragmentShader: `

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,
    blending: Pn,
    depthTest: !1,
    depthWrite: !1,
  });
}
function Yc() {
  return new Ve({
    name: "EquirectangularToCubeUV",
    uniforms: { envMap: { value: null } },
    vertexShader: Xo(),
    fragmentShader: `

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,
    blending: Pn,
    depthTest: !1,
    depthWrite: !1,
  });
}
function Zc() {
  return new Ve({
    name: "CubemapToCubeUV",
    uniforms: { envMap: { value: null }, flipEnvMap: { value: -1 } },
    vertexShader: Xo(),
    fragmentShader: `

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,
    blending: Pn,
    depthTest: !1,
    depthWrite: !1,
  });
}
function Xo() {
  return `

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`;
}
function ep(i) {
  let t = new WeakMap(),
    e = null;
  function n(o) {
    if (o && o.isTexture) {
      let c = o.mapping,
        l = c === ya || c === Ma,
        h = c === Li || c === Di;
      if (l || h) {
        let d = t.get(o),
          f = d !== void 0 ? d.texture.pmremVersion : 0;
        if (o.isRenderTargetTexture && o.pmremVersion !== f)
          return (
            e === null && (e = new Oi(i)),
            (d = l ? e.fromEquirectangular(o, d) : e.fromCubemap(o, d)),
            (d.texture.pmremVersion = o.pmremVersion),
            t.set(o, d),
            d.texture
          );
        if (d !== void 0) return d.texture;
        {
          let m = o.image;
          return (l && m && m.height > 0) || (h && m && s(m))
            ? (e === null && (e = new Oi(i)),
              (d = l ? e.fromEquirectangular(o) : e.fromCubemap(o)),
              (d.texture.pmremVersion = o.pmremVersion),
              t.set(o, d),
              o.addEventListener("dispose", r),
              d.texture)
            : null;
        }
      }
    }
    return o;
  }
  function s(o) {
    let c = 0,
      l = 6;
    for (let h = 0; h < l; h++) o[h] !== void 0 && c++;
    return c === l;
  }
  function r(o) {
    let c = o.target;
    c.removeEventListener("dispose", r);
    let l = t.get(c);
    l !== void 0 && (t.delete(c), l.dispose());
  }
  function a() {
    (t = new WeakMap()), e !== null && (e.dispose(), (e = null));
  }
  return { get: n, dispose: a };
}
function np(i) {
  let t = {};
  function e(n) {
    if (t[n] !== void 0) return t[n];
    let s;
    switch (n) {
      case "WEBGL_depth_texture":
        s =
          i.getExtension("WEBGL_depth_texture") ||
          i.getExtension("MOZ_WEBGL_depth_texture") ||
          i.getExtension("WEBKIT_WEBGL_depth_texture");
        break;
      case "EXT_texture_filter_anisotropic":
        s =
          i.getExtension("EXT_texture_filter_anisotropic") ||
          i.getExtension("MOZ_EXT_texture_filter_anisotropic") ||
          i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");
        break;
      case "WEBGL_compressed_texture_s3tc":
        s =
          i.getExtension("WEBGL_compressed_texture_s3tc") ||
          i.getExtension("MOZ_WEBGL_compressed_texture_s3tc") ||
          i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");
        break;
      case "WEBGL_compressed_texture_pvrtc":
        s =
          i.getExtension("WEBGL_compressed_texture_pvrtc") ||
          i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");
        break;
      default:
        s = i.getExtension(n);
    }
    return (t[n] = s), s;
  }
  return {
    has: function (n) {
      return e(n) !== null;
    },
    init: function () {
      e("EXT_color_buffer_float"),
        e("WEBGL_clip_cull_distance"),
        e("OES_texture_float_linear"),
        e("EXT_color_buffer_half_float"),
        e("WEBGL_multisampled_render_to_texture"),
        e("WEBGL_render_shared_exponent");
    },
    get: function (n) {
      let s = e(n);
      return (
        s === null &&
          Qi("THREE.WebGLRenderer: " + n + " extension not supported."),
        s
      );
    },
  };
}
function ip(i, t, e, n) {
  let s = {},
    r = new WeakMap();
  function a(d) {
    let f = d.target;
    f.index !== null && t.remove(f.index);
    for (let g in f.attributes) t.remove(f.attributes[g]);
    for (let g in f.morphAttributes) {
      let _ = f.morphAttributes[g];
      for (let p = 0, u = _.length; p < u; p++) t.remove(_[p]);
    }
    f.removeEventListener("dispose", a), delete s[f.id];
    let m = r.get(f);
    m && (t.remove(m), r.delete(f)),
      n.releaseStatesOfGeometry(f),
      f.isInstancedBufferGeometry === !0 && delete f._maxInstanceCount,
      e.memory.geometries--;
  }
  function o(d, f) {
    return (
      s[f.id] === !0 ||
        (f.addEventListener("dispose", a),
        (s[f.id] = !0),
        e.memory.geometries++),
      f
    );
  }
  function c(d) {
    let f = d.attributes;
    for (let g in f) t.update(f[g], i.ARRAY_BUFFER);
    let m = d.morphAttributes;
    for (let g in m) {
      let _ = m[g];
      for (let p = 0, u = _.length; p < u; p++) t.update(_[p], i.ARRAY_BUFFER);
    }
  }
  function l(d) {
    let f = [],
      m = d.index,
      g = d.attributes.position,
      _ = 0;
    if (m !== null) {
      let b = m.array;
      _ = m.version;
      for (let v = 0, y = b.length; v < y; v += 3) {
        let L = b[v + 0],
          A = b[v + 1],
          R = b[v + 2];
        f.push(L, A, A, R, R, L);
      }
    } else if (g !== void 0) {
      let b = g.array;
      _ = g.version;
      for (let v = 0, y = b.length / 3 - 1; v < y; v += 3) {
        let L = v + 0,
          A = v + 1,
          R = v + 2;
        f.push(L, A, A, R, R, L);
      }
    } else return;
    let p = new (Nl(f) ? ir : nr)(f, 1);
    p.version = _;
    let u = r.get(d);
    u && t.remove(u), r.set(d, p);
  }
  function h(d) {
    let f = r.get(d);
    if (f) {
      let m = d.index;
      m !== null && f.version < m.version && l(d);
    } else l(d);
    return r.get(d);
  }
  return { get: o, update: c, getWireframeAttribute: h };
}
function sp(i, t, e) {
  let n;
  function s(f) {
    n = f;
  }
  let r, a;
  function o(f) {
    (r = f.type), (a = f.bytesPerElement);
  }
  function c(f, m) {
    i.drawElements(n, m, r, f * a), e.update(m, n, 1);
  }
  function l(f, m, g) {
    g !== 0 && (i.drawElementsInstanced(n, m, r, f * a, g), e.update(m, n, g));
  }
  function h(f, m, g) {
    if (g === 0) return;
    t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n, m, 0, r, f, 0, g);
    let p = 0;
    for (let u = 0; u < g; u++) p += m[u];
    e.update(p, n, 1);
  }
  function d(f, m, g, _) {
    if (g === 0) return;
    let p = t.get("WEBGL_multi_draw");
    if (p === null) for (let u = 0; u < f.length; u++) l(f[u] / a, m[u], _[u]);
    else {
      p.multiDrawElementsInstancedWEBGL(n, m, 0, r, f, 0, _, 0, g);
      let u = 0;
      for (let b = 0; b < g; b++) u += m[b] * _[b];
      e.update(u, n, 1);
    }
  }
  (this.setMode = s),
    (this.setIndex = o),
    (this.render = c),
    (this.renderInstances = l),
    (this.renderMultiDraw = h),
    (this.renderMultiDrawInstances = d);
}
function rp(i) {
  let t = { geometries: 0, textures: 0 },
    e = { frame: 0, calls: 0, triangles: 0, points: 0, lines: 0 };
  function n(r, a, o) {
    switch ((e.calls++, a)) {
      case i.TRIANGLES:
        e.triangles += o * (r / 3);
        break;
      case i.LINES:
        e.lines += o * (r / 2);
        break;
      case i.LINE_STRIP:
        e.lines += o * (r - 1);
        break;
      case i.LINE_LOOP:
        e.lines += o * r;
        break;
      case i.POINTS:
        e.points += o * r;
        break;
      default:
        console.error("THREE.WebGLInfo: Unknown draw mode:", a);
        break;
    }
  }
  function s() {
    (e.calls = 0), (e.triangles = 0), (e.points = 0), (e.lines = 0);
  }
  return {
    memory: t,
    render: e,
    programs: null,
    autoReset: !0,
    reset: s,
    update: n,
  };
}
function ap(i, t, e) {
  let n = new WeakMap(),
    s = new qt();
  function r(a, o, c) {
    let l = a.morphTargetInfluences,
      h =
        o.morphAttributes.position ||
        o.morphAttributes.normal ||
        o.morphAttributes.color,
      d = h !== void 0 ? h.length : 0,
      f = n.get(o);
    if (f === void 0 || f.count !== d) {
      let E = function () {
        R.dispose(), n.delete(o), o.removeEventListener("dispose", E);
      };
      f !== void 0 && f.texture.dispose();
      let m = o.morphAttributes.position !== void 0,
        g = o.morphAttributes.normal !== void 0,
        _ = o.morphAttributes.color !== void 0,
        p = o.morphAttributes.position || [],
        u = o.morphAttributes.normal || [],
        b = o.morphAttributes.color || [],
        v = 0;
      m === !0 && (v = 1), g === !0 && (v = 2), _ === !0 && (v = 3);
      let y = o.attributes.position.count * v,
        L = 1;
      y > t.maxTextureSize &&
        ((L = Math.ceil(y / t.maxTextureSize)), (y = t.maxTextureSize));
      let A = new Float32Array(y * L * 4 * d),
        R = new tr(A, y, L, d);
      (R.type = gn), (R.needsUpdate = !0);
      let N = v * 4;
      for (let S = 0; S < d; S++) {
        let C = p[S],
          q = u[S],
          z = b[S],
          H = y * L * 4 * S;
        for (let $ = 0; $ < C.count; $++) {
          let G = $ * N;
          m === !0 &&
            (s.fromBufferAttribute(C, $),
            (A[H + G + 0] = s.x),
            (A[H + G + 1] = s.y),
            (A[H + G + 2] = s.z),
            (A[H + G + 3] = 0)),
            g === !0 &&
              (s.fromBufferAttribute(q, $),
              (A[H + G + 4] = s.x),
              (A[H + G + 5] = s.y),
              (A[H + G + 6] = s.z),
              (A[H + G + 7] = 0)),
            _ === !0 &&
              (s.fromBufferAttribute(z, $),
              (A[H + G + 8] = s.x),
              (A[H + G + 9] = s.y),
              (A[H + G + 10] = s.z),
              (A[H + G + 11] = z.itemSize === 4 ? s.w : 1));
        }
      }
      (f = { count: d, texture: R, size: new et(y, L) }),
        n.set(o, f),
        o.addEventListener("dispose", E);
    }
    if (a.isInstancedMesh === !0 && a.morphTexture !== null)
      c.getUniforms().setValue(i, "morphTexture", a.morphTexture, e);
    else {
      let m = 0;
      for (let _ = 0; _ < l.length; _++) m += l[_];
      let g = o.morphTargetsRelative ? 1 : 1 - m;
      c.getUniforms().setValue(i, "morphTargetBaseInfluence", g),
        c.getUniforms().setValue(i, "morphTargetInfluences", l);
    }
    c.getUniforms().setValue(i, "morphTargetsTexture", f.texture, e),
      c.getUniforms().setValue(i, "morphTargetsTextureSize", f.size);
  }
  return { update: r };
}
function op(i, t, e, n) {
  let s = new WeakMap();
  function r(c) {
    let l = n.render.frame,
      h = c.geometry,
      d = t.get(c, h);
    if (
      (s.get(d) !== l && (t.update(d), s.set(d, l)),
      c.isInstancedMesh &&
        (c.hasEventListener("dispose", o) === !1 &&
          c.addEventListener("dispose", o),
        s.get(c) !== l &&
          (e.update(c.instanceMatrix, i.ARRAY_BUFFER),
          c.instanceColor !== null && e.update(c.instanceColor, i.ARRAY_BUFFER),
          s.set(c, l))),
      c.isSkinnedMesh)
    ) {
      let f = c.skeleton;
      s.get(f) !== l && (f.update(), s.set(f, l));
    }
    return d;
  }
  function a() {
    s = new WeakMap();
  }
  function o(c) {
    let l = c.target;
    l.removeEventListener("dispose", o),
      e.remove(l.instanceMatrix),
      l.instanceColor !== null && e.remove(l.instanceColor);
  }
  return { update: r, dispose: a };
}
var or = class extends Ie {
    constructor(t, e, n, s, r, a, o, c, l, h = Ri) {
      if (h !== Ri && h !== Ni)
        throw new Error(
          "DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat"
        );
      n === void 0 && h === Ri && (n = ti),
        n === void 0 && h === Ni && (n = Ui),
        super(null, s, r, a, o, c, h, n, l),
        (this.isDepthTexture = !0),
        (this.image = { width: t, height: e }),
        (this.magFilter = o !== void 0 ? o : ye),
        (this.minFilter = c !== void 0 ? c : ye),
        (this.flipY = !1),
        (this.generateMipmaps = !1),
        (this.compareFunction = null);
    }
    copy(t) {
      return super.copy(t), (this.compareFunction = t.compareFunction), this;
    }
    toJSON(t) {
      let e = super.toJSON(t);
      return (
        this.compareFunction !== null &&
          (e.compareFunction = this.compareFunction),
        e
      );
    }
  },
  zl = new Ie(),
  Jc = new or(1, 1),
  kl = new tr(),
  Vl = new ja(),
  Hl = new rr(),
  $c = [],
  Kc = [],
  Qc = new Float32Array(16),
  jc = new Float32Array(9),
  tl = new Float32Array(4);
function Hi(i, t, e) {
  let n = i[0];
  if (n <= 0 || n > 0) return i;
  let s = t * e,
    r = $c[s];
  if ((r === void 0 && ((r = new Float32Array(s)), ($c[s] = r)), t !== 0)) {
    n.toArray(r, 0);
    for (let a = 1, o = 0; a !== t; ++a) (o += e), i[a].toArray(r, o);
  }
  return r;
}
function ue(i, t) {
  if (i.length !== t.length) return !1;
  for (let e = 0, n = i.length; e < n; e++) if (i[e] !== t[e]) return !1;
  return !0;
}
function de(i, t) {
  for (let e = 0, n = t.length; e < n; e++) i[e] = t[e];
}
function yr(i, t) {
  let e = Kc[t];
  e === void 0 && ((e = new Int32Array(t)), (Kc[t] = e));
  for (let n = 0; n !== t; ++n) e[n] = i.allocateTextureUnit();
  return e;
}
function cp(i, t) {
  let e = this.cache;
  e[0] !== t && (i.uniform1f(this.addr, t), (e[0] = t));
}
function lp(i, t) {
  let e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y) &&
      (i.uniform2f(this.addr, t.x, t.y), (e[0] = t.x), (e[1] = t.y));
  else {
    if (ue(e, t)) return;
    i.uniform2fv(this.addr, t), de(e, t);
  }
}
function hp(i, t) {
  let e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) &&
      (i.uniform3f(this.addr, t.x, t.y, t.z),
      (e[0] = t.x),
      (e[1] = t.y),
      (e[2] = t.z));
  else if (t.r !== void 0)
    (e[0] !== t.r || e[1] !== t.g || e[2] !== t.b) &&
      (i.uniform3f(this.addr, t.r, t.g, t.b),
      (e[0] = t.r),
      (e[1] = t.g),
      (e[2] = t.b));
  else {
    if (ue(e, t)) return;
    i.uniform3fv(this.addr, t), de(e, t);
  }
}
function up(i, t) {
  let e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) &&
      (i.uniform4f(this.addr, t.x, t.y, t.z, t.w),
      (e[0] = t.x),
      (e[1] = t.y),
      (e[2] = t.z),
      (e[3] = t.w));
  else {
    if (ue(e, t)) return;
    i.uniform4fv(this.addr, t), de(e, t);
  }
}
function dp(i, t) {
  let e = this.cache,
    n = t.elements;
  if (n === void 0) {
    if (ue(e, t)) return;
    i.uniformMatrix2fv(this.addr, !1, t), de(e, t);
  } else {
    if (ue(e, n)) return;
    tl.set(n), i.uniformMatrix2fv(this.addr, !1, tl), de(e, n);
  }
}
function fp(i, t) {
  let e = this.cache,
    n = t.elements;
  if (n === void 0) {
    if (ue(e, t)) return;
    i.uniformMatrix3fv(this.addr, !1, t), de(e, t);
  } else {
    if (ue(e, n)) return;
    jc.set(n), i.uniformMatrix3fv(this.addr, !1, jc), de(e, n);
  }
}
function pp(i, t) {
  let e = this.cache,
    n = t.elements;
  if (n === void 0) {
    if (ue(e, t)) return;
    i.uniformMatrix4fv(this.addr, !1, t), de(e, t);
  } else {
    if (ue(e, n)) return;
    Qc.set(n), i.uniformMatrix4fv(this.addr, !1, Qc), de(e, n);
  }
}
function mp(i, t) {
  let e = this.cache;
  e[0] !== t && (i.uniform1i(this.addr, t), (e[0] = t));
}
function gp(i, t) {
  let e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y) &&
      (i.uniform2i(this.addr, t.x, t.y), (e[0] = t.x), (e[1] = t.y));
  else {
    if (ue(e, t)) return;
    i.uniform2iv(this.addr, t), de(e, t);
  }
}
function _p(i, t) {
  let e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) &&
      (i.uniform3i(this.addr, t.x, t.y, t.z),
      (e[0] = t.x),
      (e[1] = t.y),
      (e[2] = t.z));
  else {
    if (ue(e, t)) return;
    i.uniform3iv(this.addr, t), de(e, t);
  }
}
function xp(i, t) {
  let e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) &&
      (i.uniform4i(this.addr, t.x, t.y, t.z, t.w),
      (e[0] = t.x),
      (e[1] = t.y),
      (e[2] = t.z),
      (e[3] = t.w));
  else {
    if (ue(e, t)) return;
    i.uniform4iv(this.addr, t), de(e, t);
  }
}
function vp(i, t) {
  let e = this.cache;
  e[0] !== t && (i.uniform1ui(this.addr, t), (e[0] = t));
}
function yp(i, t) {
  let e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y) &&
      (i.uniform2ui(this.addr, t.x, t.y), (e[0] = t.x), (e[1] = t.y));
  else {
    if (ue(e, t)) return;
    i.uniform2uiv(this.addr, t), de(e, t);
  }
}
function Mp(i, t) {
  let e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) &&
      (i.uniform3ui(this.addr, t.x, t.y, t.z),
      (e[0] = t.x),
      (e[1] = t.y),
      (e[2] = t.z));
  else {
    if (ue(e, t)) return;
    i.uniform3uiv(this.addr, t), de(e, t);
  }
}
function Sp(i, t) {
  let e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) &&
      (i.uniform4ui(this.addr, t.x, t.y, t.z, t.w),
      (e[0] = t.x),
      (e[1] = t.y),
      (e[2] = t.z),
      (e[3] = t.w));
  else {
    if (ue(e, t)) return;
    i.uniform4uiv(this.addr, t), de(e, t);
  }
}
function bp(i, t, e) {
  let n = this.cache,
    s = e.allocateTextureUnit();
  n[0] !== s && (i.uniform1i(this.addr, s), (n[0] = s));
  let r;
  this.type === i.SAMPLER_2D_SHADOW
    ? ((Jc.compareFunction = Ul), (r = Jc))
    : (r = zl),
    e.setTexture2D(t || r, s);
}
function wp(i, t, e) {
  let n = this.cache,
    s = e.allocateTextureUnit();
  n[0] !== s && (i.uniform1i(this.addr, s), (n[0] = s)),
    e.setTexture3D(t || Vl, s);
}
function Ep(i, t, e) {
  let n = this.cache,
    s = e.allocateTextureUnit();
  n[0] !== s && (i.uniform1i(this.addr, s), (n[0] = s)),
    e.setTextureCube(t || Hl, s);
}
function Tp(i, t, e) {
  let n = this.cache,
    s = e.allocateTextureUnit();
  n[0] !== s && (i.uniform1i(this.addr, s), (n[0] = s)),
    e.setTexture2DArray(t || kl, s);
}
function Ap(i) {
  switch (i) {
    case 5126:
      return cp;
    case 35664:
      return lp;
    case 35665:
      return hp;
    case 35666:
      return up;
    case 35674:
      return dp;
    case 35675:
      return fp;
    case 35676:
      return pp;
    case 5124:
    case 35670:
      return mp;
    case 35667:
    case 35671:
      return gp;
    case 35668:
    case 35672:
      return _p;
    case 35669:
    case 35673:
      return xp;
    case 5125:
      return vp;
    case 36294:
      return yp;
    case 36295:
      return Mp;
    case 36296:
      return Sp;
    case 35678:
    case 36198:
    case 36298:
    case 36306:
    case 35682:
      return bp;
    case 35679:
    case 36299:
    case 36307:
      return wp;
    case 35680:
    case 36300:
    case 36308:
    case 36293:
      return Ep;
    case 36289:
    case 36303:
    case 36311:
    case 36292:
      return Tp;
  }
}
function Rp(i, t) {
  i.uniform1fv(this.addr, t);
}
function Cp(i, t) {
  let e = Hi(t, this.size, 2);
  i.uniform2fv(this.addr, e);
}
function Ip(i, t) {
  let e = Hi(t, this.size, 3);
  i.uniform3fv(this.addr, e);
}
function Pp(i, t) {
  let e = Hi(t, this.size, 4);
  i.uniform4fv(this.addr, e);
}
function Lp(i, t) {
  let e = Hi(t, this.size, 4);
  i.uniformMatrix2fv(this.addr, !1, e);
}
function Dp(i, t) {
  let e = Hi(t, this.size, 9);
  i.uniformMatrix3fv(this.addr, !1, e);
}
function Up(i, t) {
  let e = Hi(t, this.size, 16);
  i.uniformMatrix4fv(this.addr, !1, e);
}
function Np(i, t) {
  i.uniform1iv(this.addr, t);
}
function Fp(i, t) {
  i.uniform2iv(this.addr, t);
}
function Op(i, t) {
  i.uniform3iv(this.addr, t);
}
function Bp(i, t) {
  i.uniform4iv(this.addr, t);
}
function zp(i, t) {
  i.uniform1uiv(this.addr, t);
}
function kp(i, t) {
  i.uniform2uiv(this.addr, t);
}
function Vp(i, t) {
  i.uniform3uiv(this.addr, t);
}
function Hp(i, t) {
  i.uniform4uiv(this.addr, t);
}
function Gp(i, t, e) {
  let n = this.cache,
    s = t.length,
    r = yr(e, s);
  ue(n, r) || (i.uniform1iv(this.addr, r), de(n, r));
  for (let a = 0; a !== s; ++a) e.setTexture2D(t[a] || zl, r[a]);
}
function Wp(i, t, e) {
  let n = this.cache,
    s = t.length,
    r = yr(e, s);
  ue(n, r) || (i.uniform1iv(this.addr, r), de(n, r));
  for (let a = 0; a !== s; ++a) e.setTexture3D(t[a] || Vl, r[a]);
}
function Xp(i, t, e) {
  let n = this.cache,
    s = t.length,
    r = yr(e, s);
  ue(n, r) || (i.uniform1iv(this.addr, r), de(n, r));
  for (let a = 0; a !== s; ++a) e.setTextureCube(t[a] || Hl, r[a]);
}
function qp(i, t, e) {
  let n = this.cache,
    s = t.length,
    r = yr(e, s);
  ue(n, r) || (i.uniform1iv(this.addr, r), de(n, r));
  for (let a = 0; a !== s; ++a) e.setTexture2DArray(t[a] || kl, r[a]);
}
function Yp(i) {
  switch (i) {
    case 5126:
      return Rp;
    case 35664:
      return Cp;
    case 35665:
      return Ip;
    case 35666:
      return Pp;
    case 35674:
      return Lp;
    case 35675:
      return Dp;
    case 35676:
      return Up;
    case 5124:
    case 35670:
      return Np;
    case 35667:
    case 35671:
      return Fp;
    case 35668:
    case 35672:
      return Op;
    case 35669:
    case 35673:
      return Bp;
    case 5125:
      return zp;
    case 36294:
      return kp;
    case 36295:
      return Vp;
    case 36296:
      return Hp;
    case 35678:
    case 36198:
    case 36298:
    case 36306:
    case 35682:
      return Gp;
    case 35679:
    case 36299:
    case 36307:
      return Wp;
    case 35680:
    case 36300:
    case 36308:
    case 36293:
      return Xp;
    case 36289:
    case 36303:
    case 36311:
    case 36292:
      return qp;
  }
}
var io = class {
    constructor(t, e, n) {
      (this.id = t),
        (this.addr = n),
        (this.cache = []),
        (this.type = e.type),
        (this.setValue = Ap(e.type));
    }
  },
  so = class {
    constructor(t, e, n) {
      (this.id = t),
        (this.addr = n),
        (this.cache = []),
        (this.type = e.type),
        (this.size = e.size),
        (this.setValue = Yp(e.type));
    }
  },
  ro = class {
    constructor(t) {
      (this.id = t), (this.seq = []), (this.map = {});
    }
    setValue(t, e, n) {
      let s = this.seq;
      for (let r = 0, a = s.length; r !== a; ++r) {
        let o = s[r];
        o.setValue(t, e[o.id], n);
      }
    }
  },
  oa = /(\w+)(\])?(\[|\.)?/g;
function el(i, t) {
  i.seq.push(t), (i.map[t.id] = t);
}
function Zp(i, t, e) {
  let n = i.name,
    s = n.length;
  for (oa.lastIndex = 0; ; ) {
    let r = oa.exec(n),
      a = oa.lastIndex,
      o = r[1],
      c = r[2] === "]",
      l = r[3];
    if ((c && (o = o | 0), l === void 0 || (l === "[" && a + 2 === s))) {
      el(e, l === void 0 ? new io(o, i, t) : new so(o, i, t));
      break;
    } else {
      let d = e.map[o];
      d === void 0 && ((d = new ro(o)), el(e, d)), (e = d);
    }
  }
}
var Ii = class {
  constructor(t, e) {
    (this.seq = []), (this.map = {});
    let n = t.getProgramParameter(e, t.ACTIVE_UNIFORMS);
    for (let s = 0; s < n; ++s) {
      let r = t.getActiveUniform(e, s),
        a = t.getUniformLocation(e, r.name);
      Zp(r, a, this);
    }
  }
  setValue(t, e, n, s) {
    let r = this.map[e];
    r !== void 0 && r.setValue(t, n, s);
  }
  setOptional(t, e, n) {
    let s = e[n];
    s !== void 0 && this.setValue(t, n, s);
  }
  static upload(t, e, n, s) {
    for (let r = 0, a = e.length; r !== a; ++r) {
      let o = e[r],
        c = n[o.id];
      c.needsUpdate !== !1 && o.setValue(t, c.value, s);
    }
  }
  static seqWithValue(t, e) {
    let n = [];
    for (let s = 0, r = t.length; s !== r; ++s) {
      let a = t[s];
      a.id in e && n.push(a);
    }
    return n;
  }
};
function nl(i, t, e) {
  let n = i.createShader(t);
  return i.shaderSource(n, e), i.compileShader(n), n;
}
var Jp = 37297,
  $p = 0;
function Kp(i, t) {
  let e = i.split(`
`),
    n = [],
    s = Math.max(t - 6, 0),
    r = Math.min(t + 6, e.length);
  for (let a = s; a < r; a++) {
    let o = a + 1;
    n.push(`${o === t ? ">" : " "} ${o}: ${e[a]}`);
  }
  return n.join(`
`);
}
var il = new Bt();
function Qp(i) {
  Xt._getMatrix(il, Xt.workingColorSpace, i);
  let t = `mat3( ${il.elements.map((e) => e.toFixed(4))} )`;
  switch (Xt.getTransfer(i)) {
    case vr:
      return [t, "LinearTransferOETF"];
    case jt:
      return [t, "sRGBTransferOETF"];
    default:
      return (
        console.warn("THREE.WebGLProgram: Unsupported color space: ", i),
        [t, "LinearTransferOETF"]
      );
  }
}
function sl(i, t, e) {
  let n = i.getShaderParameter(t, i.COMPILE_STATUS),
    s = i.getShaderInfoLog(t).trim();
  if (n && s === "") return "";
  let r = /ERROR: 0:(\d+)/.exec(s);
  if (r) {
    let a = parseInt(r[1]);
    return (
      e.toUpperCase() +
      `

` +
      s +
      `

` +
      Kp(i.getShaderSource(t), a)
    );
  } else return s;
}
function jp(i, t) {
  let e = Qp(t);
  return [
    `vec4 ${i}( vec4 value ) {`,
    `	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,
    "}",
  ].join(`
`);
}
function tm(i, t) {
  let e;
  switch (t) {
    case wh:
      e = "Linear";
      break;
    case Eh:
      e = "Reinhard";
      break;
    case Th:
      e = "Cineon";
      break;
    case Ah:
      e = "ACESFilmic";
      break;
    case Ch:
      e = "AgX";
      break;
    case Ih:
      e = "Neutral";
      break;
    case Rh:
      e = "Custom";
      break;
    default:
      console.warn("THREE.WebGLProgram: Unsupported toneMapping:", t),
        (e = "Linear");
  }
  return (
    "vec3 " + i + "( vec3 color ) { return " + e + "ToneMapping( color ); }"
  );
}
var ks = new I();
function em() {
  Xt.getLuminanceCoefficients(ks);
  let i = ks.x.toFixed(4),
    t = ks.y.toFixed(4),
    e = ks.z.toFixed(4);
  return [
    "float luminance( const in vec3 rgb ) {",
    `	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,
    "	return dot( weights, rgb );",
    "}",
  ].join(`
`);
}
function nm(i) {
  return [
    i.extensionClipCullDistance
      ? "#extension GL_ANGLE_clip_cull_distance : require"
      : "",
    i.extensionMultiDraw ? "#extension GL_ANGLE_multi_draw : require" : "",
  ].filter(ji).join(`
`);
}
function im(i) {
  let t = [];
  for (let e in i) {
    let n = i[e];
    n !== !1 && t.push("#define " + e + " " + n);
  }
  return t.join(`
`);
}
function sm(i, t) {
  let e = {},
    n = i.getProgramParameter(t, i.ACTIVE_ATTRIBUTES);
  for (let s = 0; s < n; s++) {
    let r = i.getActiveAttrib(t, s),
      a = r.name,
      o = 1;
    r.type === i.FLOAT_MAT2 && (o = 2),
      r.type === i.FLOAT_MAT3 && (o = 3),
      r.type === i.FLOAT_MAT4 && (o = 4),
      (e[a] = {
        type: r.type,
        location: i.getAttribLocation(t, a),
        locationSize: o,
      });
  }
  return e;
}
function ji(i) {
  return i !== "";
}
function rl(i, t) {
  let e =
    t.numSpotLightShadows + t.numSpotLightMaps - t.numSpotLightShadowsWithMaps;
  return i
    .replace(/NUM_DIR_LIGHTS/g, t.numDirLights)
    .replace(/NUM_SPOT_LIGHTS/g, t.numSpotLights)
    .replace(/NUM_SPOT_LIGHT_MAPS/g, t.numSpotLightMaps)
    .replace(/NUM_SPOT_LIGHT_COORDS/g, e)
    .replace(/NUM_RECT_AREA_LIGHTS/g, t.numRectAreaLights)
    .replace(/NUM_POINT_LIGHTS/g, t.numPointLights)
    .replace(/NUM_HEMI_LIGHTS/g, t.numHemiLights)
    .replace(/NUM_DIR_LIGHT_SHADOWS/g, t.numDirLightShadows)
    .replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g, t.numSpotLightShadowsWithMaps)
    .replace(/NUM_SPOT_LIGHT_SHADOWS/g, t.numSpotLightShadows)
    .replace(/NUM_POINT_LIGHT_SHADOWS/g, t.numPointLightShadows);
}
function al(i, t) {
  return i
    .replace(/NUM_CLIPPING_PLANES/g, t.numClippingPlanes)
    .replace(
      /UNION_CLIPPING_PLANES/g,
      t.numClippingPlanes - t.numClipIntersection
    );
}
var rm = /^[ \t]*#include +<([\w\d./]+)>/gm;
function ao(i) {
  return i.replace(rm, om);
}
var am = new Map();
function om(i, t) {
  let e = kt[t];
  if (e === void 0) {
    let n = am.get(t);
    if (n !== void 0)
      (e = kt[n]),
        console.warn(
          'THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',
          t,
          n
        );
    else throw new Error("Can not resolve #include <" + t + ">");
  }
  return ao(e);
}
var cm =
  /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
function ol(i) {
  return i.replace(cm, lm);
}
function lm(i, t, e, n) {
  let s = "";
  for (let r = parseInt(t); r < parseInt(e); r++)
    s += n
      .replace(/\[\s*i\s*\]/g, "[ " + r + " ]")
      .replace(/UNROLLED_LOOP_INDEX/g, r);
  return s;
}
function cl(i) {
  let t = `precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;
  return (
    i.precision === "highp"
      ? (t += `
#define HIGH_PRECISION`)
      : i.precision === "mediump"
      ? (t += `
#define MEDIUM_PRECISION`)
      : i.precision === "lowp" &&
        (t += `
#define LOW_PRECISION`),
    t
  );
}
function hm(i) {
  let t = "SHADOWMAP_TYPE_BASIC";
  return (
    i.shadowMapType === yl
      ? (t = "SHADOWMAP_TYPE_PCF")
      : i.shadowMapType === rh
      ? (t = "SHADOWMAP_TYPE_PCF_SOFT")
      : i.shadowMapType === pn && (t = "SHADOWMAP_TYPE_VSM"),
    t
  );
}
function um(i) {
  let t = "ENVMAP_TYPE_CUBE";
  if (i.envMap)
    switch (i.envMapMode) {
      case Li:
      case Di:
        t = "ENVMAP_TYPE_CUBE";
        break;
      case xr:
        t = "ENVMAP_TYPE_CUBE_UV";
        break;
    }
  return t;
}
function dm(i) {
  let t = "ENVMAP_MODE_REFLECTION";
  return i.envMap && i.envMapMode === Di && (t = "ENVMAP_MODE_REFRACTION"), t;
}
function fm(i) {
  let t = "ENVMAP_BLENDING_NONE";
  if (i.envMap)
    switch (i.combine) {
      case Ml:
        t = "ENVMAP_BLENDING_MULTIPLY";
        break;
      case Sh:
        t = "ENVMAP_BLENDING_MIX";
        break;
      case bh:
        t = "ENVMAP_BLENDING_ADD";
        break;
    }
  return t;
}
function pm(i) {
  let t = i.envMapCubeUVHeight;
  if (t === null) return null;
  let e = Math.log2(t) - 2,
    n = 1 / t;
  return {
    texelWidth: 1 / (3 * Math.max(Math.pow(2, e), 112)),
    texelHeight: n,
    maxMip: e,
  };
}
function mm(i, t, e, n) {
  let s = i.getContext(),
    r = e.defines,
    a = e.vertexShader,
    o = e.fragmentShader,
    c = hm(e),
    l = um(e),
    h = dm(e),
    d = fm(e),
    f = pm(e),
    m = nm(e),
    g = im(r),
    _ = s.createProgram(),
    p,
    u,
    b = e.glslVersion
      ? "#version " +
        e.glslVersion +
        `
`
      : "";
  e.isRawShaderMaterial
    ? ((p = [
        "#define SHADER_TYPE " + e.shaderType,
        "#define SHADER_NAME " + e.shaderName,
        g,
      ].filter(ji).join(`
`)),
      p.length > 0 &&
        (p += `
`),
      (u = [
        "#define SHADER_TYPE " + e.shaderType,
        "#define SHADER_NAME " + e.shaderName,
        g,
      ].filter(ji).join(`
`)),
      u.length > 0 &&
        (u += `
`))
    : ((p = [
        cl(e),
        "#define SHADER_TYPE " + e.shaderType,
        "#define SHADER_NAME " + e.shaderName,
        g,
        e.extensionClipCullDistance ? "#define USE_CLIP_DISTANCE" : "",
        e.batching ? "#define USE_BATCHING" : "",
        e.batchingColor ? "#define USE_BATCHING_COLOR" : "",
        e.instancing ? "#define USE_INSTANCING" : "",
        e.instancingColor ? "#define USE_INSTANCING_COLOR" : "",
        e.instancingMorph ? "#define USE_INSTANCING_MORPH" : "",
        e.useFog && e.fog ? "#define USE_FOG" : "",
        e.useFog && e.fogExp2 ? "#define FOG_EXP2" : "",
        e.map ? "#define USE_MAP" : "",
        e.envMap ? "#define USE_ENVMAP" : "",
        e.envMap ? "#define " + h : "",
        e.lightMap ? "#define USE_LIGHTMAP" : "",
        e.aoMap ? "#define USE_AOMAP" : "",
        e.bumpMap ? "#define USE_BUMPMAP" : "",
        e.normalMap ? "#define USE_NORMALMAP" : "",
        e.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "",
        e.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "",
        e.displacementMap ? "#define USE_DISPLACEMENTMAP" : "",
        e.emissiveMap ? "#define USE_EMISSIVEMAP" : "",
        e.anisotropy ? "#define USE_ANISOTROPY" : "",
        e.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "",
        e.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
        e.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "",
        e.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
        e.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "",
        e.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "",
        e.specularMap ? "#define USE_SPECULARMAP" : "",
        e.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "",
        e.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "",
        e.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
        e.metalnessMap ? "#define USE_METALNESSMAP" : "",
        e.alphaMap ? "#define USE_ALPHAMAP" : "",
        e.alphaHash ? "#define USE_ALPHAHASH" : "",
        e.transmission ? "#define USE_TRANSMISSION" : "",
        e.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
        e.thicknessMap ? "#define USE_THICKNESSMAP" : "",
        e.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
        e.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "",
        e.mapUv ? "#define MAP_UV " + e.mapUv : "",
        e.alphaMapUv ? "#define ALPHAMAP_UV " + e.alphaMapUv : "",
        e.lightMapUv ? "#define LIGHTMAP_UV " + e.lightMapUv : "",
        e.aoMapUv ? "#define AOMAP_UV " + e.aoMapUv : "",
        e.emissiveMapUv ? "#define EMISSIVEMAP_UV " + e.emissiveMapUv : "",
        e.bumpMapUv ? "#define BUMPMAP_UV " + e.bumpMapUv : "",
        e.normalMapUv ? "#define NORMALMAP_UV " + e.normalMapUv : "",
        e.displacementMapUv
          ? "#define DISPLACEMENTMAP_UV " + e.displacementMapUv
          : "",
        e.metalnessMapUv ? "#define METALNESSMAP_UV " + e.metalnessMapUv : "",
        e.roughnessMapUv ? "#define ROUGHNESSMAP_UV " + e.roughnessMapUv : "",
        e.anisotropyMapUv
          ? "#define ANISOTROPYMAP_UV " + e.anisotropyMapUv
          : "",
        e.clearcoatMapUv ? "#define CLEARCOATMAP_UV " + e.clearcoatMapUv : "",
        e.clearcoatNormalMapUv
          ? "#define CLEARCOAT_NORMALMAP_UV " + e.clearcoatNormalMapUv
          : "",
        e.clearcoatRoughnessMapUv
          ? "#define CLEARCOAT_ROUGHNESSMAP_UV " + e.clearcoatRoughnessMapUv
          : "",
        e.iridescenceMapUv
          ? "#define IRIDESCENCEMAP_UV " + e.iridescenceMapUv
          : "",
        e.iridescenceThicknessMapUv
          ? "#define IRIDESCENCE_THICKNESSMAP_UV " + e.iridescenceThicknessMapUv
          : "",
        e.sheenColorMapUv
          ? "#define SHEEN_COLORMAP_UV " + e.sheenColorMapUv
          : "",
        e.sheenRoughnessMapUv
          ? "#define SHEEN_ROUGHNESSMAP_UV " + e.sheenRoughnessMapUv
          : "",
        e.specularMapUv ? "#define SPECULARMAP_UV " + e.specularMapUv : "",
        e.specularColorMapUv
          ? "#define SPECULAR_COLORMAP_UV " + e.specularColorMapUv
          : "",
        e.specularIntensityMapUv
          ? "#define SPECULAR_INTENSITYMAP_UV " + e.specularIntensityMapUv
          : "",
        e.transmissionMapUv
          ? "#define TRANSMISSIONMAP_UV " + e.transmissionMapUv
          : "",
        e.thicknessMapUv ? "#define THICKNESSMAP_UV " + e.thicknessMapUv : "",
        e.vertexTangents && e.flatShading === !1 ? "#define USE_TANGENT" : "",
        e.vertexColors ? "#define USE_COLOR" : "",
        e.vertexAlphas ? "#define USE_COLOR_ALPHA" : "",
        e.vertexUv1s ? "#define USE_UV1" : "",
        e.vertexUv2s ? "#define USE_UV2" : "",
        e.vertexUv3s ? "#define USE_UV3" : "",
        e.pointsUvs ? "#define USE_POINTS_UV" : "",
        e.flatShading ? "#define FLAT_SHADED" : "",
        e.skinning ? "#define USE_SKINNING" : "",
        e.morphTargets ? "#define USE_MORPHTARGETS" : "",
        e.morphNormals && e.flatShading === !1
          ? "#define USE_MORPHNORMALS"
          : "",
        e.morphColors ? "#define USE_MORPHCOLORS" : "",
        e.morphTargetsCount > 0
          ? "#define MORPHTARGETS_TEXTURE_STRIDE " + e.morphTextureStride
          : "",
        e.morphTargetsCount > 0
          ? "#define MORPHTARGETS_COUNT " + e.morphTargetsCount
          : "",
        e.doubleSided ? "#define DOUBLE_SIDED" : "",
        e.flipSided ? "#define FLIP_SIDED" : "",
        e.shadowMapEnabled ? "#define USE_SHADOWMAP" : "",
        e.shadowMapEnabled ? "#define " + c : "",
        e.sizeAttenuation ? "#define USE_SIZEATTENUATION" : "",
        e.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "",
        e.logarithmicDepthBuffer ? "#define USE_LOGDEPTHBUF" : "",
        e.reverseDepthBuffer ? "#define USE_REVERSEDEPTHBUF" : "",
        "uniform mat4 modelMatrix;",
        "uniform mat4 modelViewMatrix;",
        "uniform mat4 projectionMatrix;",
        "uniform mat4 viewMatrix;",
        "uniform mat3 normalMatrix;",
        "uniform vec3 cameraPosition;",
        "uniform bool isOrthographic;",
        "#ifdef USE_INSTANCING",
        "	attribute mat4 instanceMatrix;",
        "#endif",
        "#ifdef USE_INSTANCING_COLOR",
        "	attribute vec3 instanceColor;",
        "#endif",
        "#ifdef USE_INSTANCING_MORPH",
        "	uniform sampler2D morphTexture;",
        "#endif",
        "attribute vec3 position;",
        "attribute vec3 normal;",
        "attribute vec2 uv;",
        "#ifdef USE_UV1",
        "	attribute vec2 uv1;",
        "#endif",
        "#ifdef USE_UV2",
        "	attribute vec2 uv2;",
        "#endif",
        "#ifdef USE_UV3",
        "	attribute vec2 uv3;",
        "#endif",
        "#ifdef USE_TANGENT",
        "	attribute vec4 tangent;",
        "#endif",
        "#if defined( USE_COLOR_ALPHA )",
        "	attribute vec4 color;",
        "#elif defined( USE_COLOR )",
        "	attribute vec3 color;",
        "#endif",
        "#ifdef USE_SKINNING",
        "	attribute vec4 skinIndex;",
        "	attribute vec4 skinWeight;",
        "#endif",
        `
`,
      ].filter(ji).join(`
`)),
      (u = [
        cl(e),
        "#define SHADER_TYPE " + e.shaderType,
        "#define SHADER_NAME " + e.shaderName,
        g,
        e.useFog && e.fog ? "#define USE_FOG" : "",
        e.useFog && e.fogExp2 ? "#define FOG_EXP2" : "",
        e.alphaToCoverage ? "#define ALPHA_TO_COVERAGE" : "",
        e.map ? "#define USE_MAP" : "",
        e.matcap ? "#define USE_MATCAP" : "",
        e.envMap ? "#define USE_ENVMAP" : "",
        e.envMap ? "#define " + l : "",
        e.envMap ? "#define " + h : "",
        e.envMap ? "#define " + d : "",
        f ? "#define CUBEUV_TEXEL_WIDTH " + f.texelWidth : "",
        f ? "#define CUBEUV_TEXEL_HEIGHT " + f.texelHeight : "",
        f ? "#define CUBEUV_MAX_MIP " + f.maxMip + ".0" : "",
        e.lightMap ? "#define USE_LIGHTMAP" : "",
        e.aoMap ? "#define USE_AOMAP" : "",
        e.bumpMap ? "#define USE_BUMPMAP" : "",
        e.normalMap ? "#define USE_NORMALMAP" : "",
        e.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "",
        e.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "",
        e.emissiveMap ? "#define USE_EMISSIVEMAP" : "",
        e.anisotropy ? "#define USE_ANISOTROPY" : "",
        e.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "",
        e.clearcoat ? "#define USE_CLEARCOAT" : "",
        e.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
        e.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "",
        e.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
        e.dispersion ? "#define USE_DISPERSION" : "",
        e.iridescence ? "#define USE_IRIDESCENCE" : "",
        e.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "",
        e.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "",
        e.specularMap ? "#define USE_SPECULARMAP" : "",
        e.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "",
        e.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "",
        e.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
        e.metalnessMap ? "#define USE_METALNESSMAP" : "",
        e.alphaMap ? "#define USE_ALPHAMAP" : "",
        e.alphaTest ? "#define USE_ALPHATEST" : "",
        e.alphaHash ? "#define USE_ALPHAHASH" : "",
        e.sheen ? "#define USE_SHEEN" : "",
        e.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
        e.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "",
        e.transmission ? "#define USE_TRANSMISSION" : "",
        e.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
        e.thicknessMap ? "#define USE_THICKNESSMAP" : "",
        e.vertexTangents && e.flatShading === !1 ? "#define USE_TANGENT" : "",
        e.vertexColors || e.instancingColor || e.batchingColor
          ? "#define USE_COLOR"
          : "",
        e.vertexAlphas ? "#define USE_COLOR_ALPHA" : "",
        e.vertexUv1s ? "#define USE_UV1" : "",
        e.vertexUv2s ? "#define USE_UV2" : "",
        e.vertexUv3s ? "#define USE_UV3" : "",
        e.pointsUvs ? "#define USE_POINTS_UV" : "",
        e.gradientMap ? "#define USE_GRADIENTMAP" : "",
        e.flatShading ? "#define FLAT_SHADED" : "",
        e.doubleSided ? "#define DOUBLE_SIDED" : "",
        e.flipSided ? "#define FLIP_SIDED" : "",
        e.shadowMapEnabled ? "#define USE_SHADOWMAP" : "",
        e.shadowMapEnabled ? "#define " + c : "",
        e.premultipliedAlpha ? "#define PREMULTIPLIED_ALPHA" : "",
        e.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "",
        e.decodeVideoTexture ? "#define DECODE_VIDEO_TEXTURE" : "",
        e.decodeVideoTextureEmissive
          ? "#define DECODE_VIDEO_TEXTURE_EMISSIVE"
          : "",
        e.logarithmicDepthBuffer ? "#define USE_LOGDEPTHBUF" : "",
        e.reverseDepthBuffer ? "#define USE_REVERSEDEPTHBUF" : "",
        "uniform mat4 viewMatrix;",
        "uniform vec3 cameraPosition;",
        "uniform bool isOrthographic;",
        e.toneMapping !== Ln ? "#define TONE_MAPPING" : "",
        e.toneMapping !== Ln ? kt.tonemapping_pars_fragment : "",
        e.toneMapping !== Ln ? tm("toneMapping", e.toneMapping) : "",
        e.dithering ? "#define DITHERING" : "",
        e.opaque ? "#define OPAQUE" : "",
        kt.colorspace_pars_fragment,
        jp("linearToOutputTexel", e.outputColorSpace),
        em(),
        e.useDepthPacking ? "#define DEPTH_PACKING " + e.depthPacking : "",
        `
`,
      ].filter(ji).join(`
`))),
    (a = ao(a)),
    (a = rl(a, e)),
    (a = al(a, e)),
    (o = ao(o)),
    (o = rl(o, e)),
    (o = al(o, e)),
    (a = ol(a)),
    (o = ol(o)),
    e.isRawShaderMaterial !== !0 &&
      ((b = `#version 300 es
`),
      (p =
        [
          m,
          "#define attribute in",
          "#define varying out",
          "#define texture2D texture",
        ].join(`
`) +
        `
` +
        p),
      (u =
        [
          "#define varying in",
          e.glslVersion === Sc
            ? ""
            : "layout(location = 0) out highp vec4 pc_fragColor;",
          e.glslVersion === Sc ? "" : "#define gl_FragColor pc_fragColor",
          "#define gl_FragDepthEXT gl_FragDepth",
          "#define texture2D texture",
          "#define textureCube texture",
          "#define texture2DProj textureProj",
          "#define texture2DLodEXT textureLod",
          "#define texture2DProjLodEXT textureProjLod",
          "#define textureCubeLodEXT textureLod",
          "#define texture2DGradEXT textureGrad",
          "#define texture2DProjGradEXT textureProjGrad",
          "#define textureCubeGradEXT textureGrad",
        ].join(`
`) +
        `
` +
        u));
  let v = b + p + a,
    y = b + u + o,
    L = nl(s, s.VERTEX_SHADER, v),
    A = nl(s, s.FRAGMENT_SHADER, y);
  s.attachShader(_, L),
    s.attachShader(_, A),
    e.index0AttributeName !== void 0
      ? s.bindAttribLocation(_, 0, e.index0AttributeName)
      : e.morphTargets === !0 && s.bindAttribLocation(_, 0, "position"),
    s.linkProgram(_);
  function R(C) {
    if (i.debug.checkShaderErrors) {
      let q = s.getProgramInfoLog(_).trim(),
        z = s.getShaderInfoLog(L).trim(),
        H = s.getShaderInfoLog(A).trim(),
        $ = !0,
        G = !0;
      if (s.getProgramParameter(_, s.LINK_STATUS) === !1)
        if ((($ = !1), typeof i.debug.onShaderError == "function"))
          i.debug.onShaderError(s, _, L, A);
        else {
          let tt = sl(s, L, "vertex"),
            k = sl(s, A, "fragment");
          console.error(
            "THREE.WebGLProgram: Shader Error " +
              s.getError() +
              " - VALIDATE_STATUS " +
              s.getProgramParameter(_, s.VALIDATE_STATUS) +
              `

Material Name: ` +
              C.name +
              `
Material Type: ` +
              C.type +
              `

Program Info Log: ` +
              q +
              `
` +
              tt +
              `
` +
              k
          );
        }
      else
        q !== ""
          ? console.warn("THREE.WebGLProgram: Program Info Log:", q)
          : (z === "" || H === "") && (G = !1);
      G &&
        (C.diagnostics = {
          runnable: $,
          programLog: q,
          vertexShader: { log: z, prefix: p },
          fragmentShader: { log: H, prefix: u },
        });
    }
    s.deleteShader(L), s.deleteShader(A), (N = new Ii(s, _)), (E = sm(s, _));
  }
  let N;
  this.getUniforms = function () {
    return N === void 0 && R(this), N;
  };
  let E;
  this.getAttributes = function () {
    return E === void 0 && R(this), E;
  };
  let S = e.rendererExtensionParallelShaderCompile === !1;
  return (
    (this.isReady = function () {
      return S === !1 && (S = s.getProgramParameter(_, Jp)), S;
    }),
    (this.destroy = function () {
      n.releaseStatesOfProgram(this),
        s.deleteProgram(_),
        (this.program = void 0);
    }),
    (this.type = e.shaderType),
    (this.name = e.shaderName),
    (this.id = $p++),
    (this.cacheKey = t),
    (this.usedTimes = 1),
    (this.program = _),
    (this.vertexShader = L),
    (this.fragmentShader = A),
    this
  );
}
var gm = 0,
  oo = class {
    constructor() {
      (this.shaderCache = new Map()), (this.materialCache = new Map());
    }
    update(t) {
      let e = t.vertexShader,
        n = t.fragmentShader,
        s = this._getShaderStage(e),
        r = this._getShaderStage(n),
        a = this._getShaderCacheForMaterial(t);
      return (
        a.has(s) === !1 && (a.add(s), s.usedTimes++),
        a.has(r) === !1 && (a.add(r), r.usedTimes++),
        this
      );
    }
    remove(t) {
      let e = this.materialCache.get(t);
      for (let n of e)
        n.usedTimes--, n.usedTimes === 0 && this.shaderCache.delete(n.code);
      return this.materialCache.delete(t), this;
    }
    getVertexShaderID(t) {
      return this._getShaderStage(t.vertexShader).id;
    }
    getFragmentShaderID(t) {
      return this._getShaderStage(t.fragmentShader).id;
    }
    dispose() {
      this.shaderCache.clear(), this.materialCache.clear();
    }
    _getShaderCacheForMaterial(t) {
      let e = this.materialCache,
        n = e.get(t);
      return n === void 0 && ((n = new Set()), e.set(t, n)), n;
    }
    _getShaderStage(t) {
      let e = this.shaderCache,
        n = e.get(t);
      return n === void 0 && ((n = new co(t)), e.set(t, n)), n;
    }
  },
  co = class {
    constructor(t) {
      (this.id = gm++), (this.code = t), (this.usedTimes = 0);
    }
  };
function _m(i, t, e, n, s, r, a) {
  let o = new er(),
    c = new oo(),
    l = new Set(),
    h = [],
    d = s.logarithmicDepthBuffer,
    f = s.vertexTextures,
    m = s.precision,
    g = {
      MeshDepthMaterial: "depth",
      MeshDistanceMaterial: "distanceRGBA",
      MeshNormalMaterial: "normal",
      MeshBasicMaterial: "basic",
      MeshLambertMaterial: "lambert",
      MeshPhongMaterial: "phong",
      MeshToonMaterial: "toon",
      MeshStandardMaterial: "physical",
      MeshPhysicalMaterial: "physical",
      MeshMatcapMaterial: "matcap",
      LineBasicMaterial: "basic",
      LineDashedMaterial: "dashed",
      PointsMaterial: "points",
      ShadowMaterial: "shadow",
      SpriteMaterial: "sprite",
    };
  function _(E) {
    return l.add(E), E === 0 ? "uv" : `uv${E}`;
  }
  function p(E, S, C, q, z) {
    let H = q.fog,
      $ = z.geometry,
      G = E.isMeshStandardMaterial ? q.environment : null,
      tt = (E.isMeshStandardMaterial ? e : t).get(E.envMap || G),
      k = tt && tt.mapping === xr ? tt.image.height : null,
      ot = g[E.type];
    E.precision !== null &&
      ((m = s.getMaxPrecision(E.precision)),
      m !== E.precision &&
        console.warn(
          "THREE.WebGLProgram.getParameters:",
          E.precision,
          "not supported, using",
          m,
          "instead."
        ));
    let pt =
        $.morphAttributes.position ||
        $.morphAttributes.normal ||
        $.morphAttributes.color,
      yt = pt !== void 0 ? pt.length : 0,
      Nt = 0;
    $.morphAttributes.position !== void 0 && (Nt = 1),
      $.morphAttributes.normal !== void 0 && (Nt = 2),
      $.morphAttributes.color !== void 0 && (Nt = 3);
    let Zt, Y, it, Mt;
    if (ot) {
      let Kt = nn[ot];
      (Zt = Kt.vertexShader), (Y = Kt.fragmentShader);
    } else
      (Zt = E.vertexShader),
        (Y = E.fragmentShader),
        c.update(E),
        (it = c.getVertexShaderID(E)),
        (Mt = c.getFragmentShaderID(E));
    let rt = i.getRenderTarget(),
      Rt = i.state.buffers.depth.getReversed(),
      Dt = z.isInstancedMesh === !0,
      Pt = z.isBatchedMesh === !0,
      Wt = !!E.map,
      J = !!E.matcap,
      nt = !!tt,
      T = !!E.aoMap,
      Tt = !!E.lightMap,
      Q = !!E.bumpMap,
      _t = !!E.normalMap,
      at = !!E.displacementMap,
      Ct = !!E.emissiveMap,
      mt = !!E.metalnessMap,
      w = !!E.roughnessMap,
      x = E.anisotropy > 0,
      F = E.clearcoat > 0,
      W = E.dispersion > 0,
      K = E.iridescence > 0,
      X = E.sheen > 0,
      St = E.transmission > 0,
      lt = x && !!E.anisotropyMap,
      gt = F && !!E.clearcoatMap,
      Ht = F && !!E.clearcoatNormalMap,
      j = F && !!E.clearcoatRoughnessMap,
      xt = K && !!E.iridescenceMap,
      It = K && !!E.iridescenceThicknessMap,
      Lt = X && !!E.sheenColorMap,
      vt = X && !!E.sheenRoughnessMap,
      Gt = !!E.specularMap,
      zt = !!E.specularColorMap,
      te = !!E.specularIntensityMap,
      P = St && !!E.transmissionMap,
      ht = St && !!E.thicknessMap,
      V = !!E.gradientMap,
      Z = !!E.alphaMap,
      ft = E.alphaTest > 0,
      ut = !!E.alphaHash,
      Ft = !!E.extensions,
      ae = Ln;
    E.toneMapped &&
      (rt === null || rt.isXRRenderTarget === !0) &&
      (ae = i.toneMapping);
    let ge = {
      shaderID: ot,
      shaderType: E.type,
      shaderName: E.name,
      vertexShader: Zt,
      fragmentShader: Y,
      defines: E.defines,
      customVertexShaderID: it,
      customFragmentShaderID: Mt,
      isRawShaderMaterial: E.isRawShaderMaterial === !0,
      glslVersion: E.glslVersion,
      precision: m,
      batching: Pt,
      batchingColor: Pt && z._colorsTexture !== null,
      instancing: Dt,
      instancingColor: Dt && z.instanceColor !== null,
      instancingMorph: Dt && z.morphTexture !== null,
      supportsVertexTextures: f,
      outputColorSpace:
        rt === null
          ? i.outputColorSpace
          : rt.isXRRenderTarget === !0
          ? rt.texture.colorSpace
          : ki,
      alphaToCoverage: !!E.alphaToCoverage,
      map: Wt,
      matcap: J,
      envMap: nt,
      envMapMode: nt && tt.mapping,
      envMapCubeUVHeight: k,
      aoMap: T,
      lightMap: Tt,
      bumpMap: Q,
      normalMap: _t,
      displacementMap: f && at,
      emissiveMap: Ct,
      normalMapObjectSpace: _t && E.normalMapType === Uh,
      normalMapTangentSpace: _t && E.normalMapType === Dl,
      metalnessMap: mt,
      roughnessMap: w,
      anisotropy: x,
      anisotropyMap: lt,
      clearcoat: F,
      clearcoatMap: gt,
      clearcoatNormalMap: Ht,
      clearcoatRoughnessMap: j,
      dispersion: W,
      iridescence: K,
      iridescenceMap: xt,
      iridescenceThicknessMap: It,
      sheen: X,
      sheenColorMap: Lt,
      sheenRoughnessMap: vt,
      specularMap: Gt,
      specularColorMap: zt,
      specularIntensityMap: te,
      transmission: St,
      transmissionMap: P,
      thicknessMap: ht,
      gradientMap: V,
      opaque:
        E.transparent === !1 && E.blending === Ai && E.alphaToCoverage === !1,
      alphaMap: Z,
      alphaTest: ft,
      alphaHash: ut,
      combine: E.combine,
      mapUv: Wt && _(E.map.channel),
      aoMapUv: T && _(E.aoMap.channel),
      lightMapUv: Tt && _(E.lightMap.channel),
      bumpMapUv: Q && _(E.bumpMap.channel),
      normalMapUv: _t && _(E.normalMap.channel),
      displacementMapUv: at && _(E.displacementMap.channel),
      emissiveMapUv: Ct && _(E.emissiveMap.channel),
      metalnessMapUv: mt && _(E.metalnessMap.channel),
      roughnessMapUv: w && _(E.roughnessMap.channel),
      anisotropyMapUv: lt && _(E.anisotropyMap.channel),
      clearcoatMapUv: gt && _(E.clearcoatMap.channel),
      clearcoatNormalMapUv: Ht && _(E.clearcoatNormalMap.channel),
      clearcoatRoughnessMapUv: j && _(E.clearcoatRoughnessMap.channel),
      iridescenceMapUv: xt && _(E.iridescenceMap.channel),
      iridescenceThicknessMapUv: It && _(E.iridescenceThicknessMap.channel),
      sheenColorMapUv: Lt && _(E.sheenColorMap.channel),
      sheenRoughnessMapUv: vt && _(E.sheenRoughnessMap.channel),
      specularMapUv: Gt && _(E.specularMap.channel),
      specularColorMapUv: zt && _(E.specularColorMap.channel),
      specularIntensityMapUv: te && _(E.specularIntensityMap.channel),
      transmissionMapUv: P && _(E.transmissionMap.channel),
      thicknessMapUv: ht && _(E.thicknessMap.channel),
      alphaMapUv: Z && _(E.alphaMap.channel),
      vertexTangents: !!$.attributes.tangent && (_t || x),
      vertexColors: E.vertexColors,
      vertexAlphas:
        E.vertexColors === !0 &&
        !!$.attributes.color &&
        $.attributes.color.itemSize === 4,
      pointsUvs: z.isPoints === !0 && !!$.attributes.uv && (Wt || Z),
      fog: !!H,
      useFog: E.fog === !0,
      fogExp2: !!H && H.isFogExp2,
      flatShading: E.flatShading === !0,
      sizeAttenuation: E.sizeAttenuation === !0,
      logarithmicDepthBuffer: d,
      reverseDepthBuffer: Rt,
      skinning: z.isSkinnedMesh === !0,
      morphTargets: $.morphAttributes.position !== void 0,
      morphNormals: $.morphAttributes.normal !== void 0,
      morphColors: $.morphAttributes.color !== void 0,
      morphTargetsCount: yt,
      morphTextureStride: Nt,
      numDirLights: S.directional.length,
      numPointLights: S.point.length,
      numSpotLights: S.spot.length,
      numSpotLightMaps: S.spotLightMap.length,
      numRectAreaLights: S.rectArea.length,
      numHemiLights: S.hemi.length,
      numDirLightShadows: S.directionalShadowMap.length,
      numPointLightShadows: S.pointShadowMap.length,
      numSpotLightShadows: S.spotShadowMap.length,
      numSpotLightShadowsWithMaps: S.numSpotLightShadowsWithMaps,
      numLightProbes: S.numLightProbes,
      numClippingPlanes: a.numPlanes,
      numClipIntersection: a.numIntersection,
      dithering: E.dithering,
      shadowMapEnabled: i.shadowMap.enabled && C.length > 0,
      shadowMapType: i.shadowMap.type,
      toneMapping: ae,
      decodeVideoTexture:
        Wt &&
        E.map.isVideoTexture === !0 &&
        Xt.getTransfer(E.map.colorSpace) === jt,
      decodeVideoTextureEmissive:
        Ct &&
        E.emissiveMap.isVideoTexture === !0 &&
        Xt.getTransfer(E.emissiveMap.colorSpace) === jt,
      premultipliedAlpha: E.premultipliedAlpha,
      doubleSided: E.side === Ne,
      flipSided: E.side === Re,
      useDepthPacking: E.depthPacking >= 0,
      depthPacking: E.depthPacking || 0,
      index0AttributeName: E.index0AttributeName,
      extensionClipCullDistance:
        Ft &&
        E.extensions.clipCullDistance === !0 &&
        n.has("WEBGL_clip_cull_distance"),
      extensionMultiDraw:
        ((Ft && E.extensions.multiDraw === !0) || Pt) &&
        n.has("WEBGL_multi_draw"),
      rendererExtensionParallelShaderCompile: n.has(
        "KHR_parallel_shader_compile"
      ),
      customProgramCacheKey: E.customProgramCacheKey(),
    };
    return (
      (ge.vertexUv1s = l.has(1)),
      (ge.vertexUv2s = l.has(2)),
      (ge.vertexUv3s = l.has(3)),
      l.clear(),
      ge
    );
  }
  function u(E) {
    let S = [];
    if (
      (E.shaderID
        ? S.push(E.shaderID)
        : (S.push(E.customVertexShaderID), S.push(E.customFragmentShaderID)),
      E.defines !== void 0)
    )
      for (let C in E.defines) S.push(C), S.push(E.defines[C]);
    return (
      E.isRawShaderMaterial === !1 &&
        (b(S, E), v(S, E), S.push(i.outputColorSpace)),
      S.push(E.customProgramCacheKey),
      S.join()
    );
  }
  function b(E, S) {
    E.push(S.precision),
      E.push(S.outputColorSpace),
      E.push(S.envMapMode),
      E.push(S.envMapCubeUVHeight),
      E.push(S.mapUv),
      E.push(S.alphaMapUv),
      E.push(S.lightMapUv),
      E.push(S.aoMapUv),
      E.push(S.bumpMapUv),
      E.push(S.normalMapUv),
      E.push(S.displacementMapUv),
      E.push(S.emissiveMapUv),
      E.push(S.metalnessMapUv),
      E.push(S.roughnessMapUv),
      E.push(S.anisotropyMapUv),
      E.push(S.clearcoatMapUv),
      E.push(S.clearcoatNormalMapUv),
      E.push(S.clearcoatRoughnessMapUv),
      E.push(S.iridescenceMapUv),
      E.push(S.iridescenceThicknessMapUv),
      E.push(S.sheenColorMapUv),
      E.push(S.sheenRoughnessMapUv),
      E.push(S.specularMapUv),
      E.push(S.specularColorMapUv),
      E.push(S.specularIntensityMapUv),
      E.push(S.transmissionMapUv),
      E.push(S.thicknessMapUv),
      E.push(S.combine),
      E.push(S.fogExp2),
      E.push(S.sizeAttenuation),
      E.push(S.morphTargetsCount),
      E.push(S.morphAttributeCount),
      E.push(S.numDirLights),
      E.push(S.numPointLights),
      E.push(S.numSpotLights),
      E.push(S.numSpotLightMaps),
      E.push(S.numHemiLights),
      E.push(S.numRectAreaLights),
      E.push(S.numDirLightShadows),
      E.push(S.numPointLightShadows),
      E.push(S.numSpotLightShadows),
      E.push(S.numSpotLightShadowsWithMaps),
      E.push(S.numLightProbes),
      E.push(S.shadowMapType),
      E.push(S.toneMapping),
      E.push(S.numClippingPlanes),
      E.push(S.numClipIntersection),
      E.push(S.depthPacking);
  }
  function v(E, S) {
    o.disableAll(),
      S.supportsVertexTextures && o.enable(0),
      S.instancing && o.enable(1),
      S.instancingColor && o.enable(2),
      S.instancingMorph && o.enable(3),
      S.matcap && o.enable(4),
      S.envMap && o.enable(5),
      S.normalMapObjectSpace && o.enable(6),
      S.normalMapTangentSpace && o.enable(7),
      S.clearcoat && o.enable(8),
      S.iridescence && o.enable(9),
      S.alphaTest && o.enable(10),
      S.vertexColors && o.enable(11),
      S.vertexAlphas && o.enable(12),
      S.vertexUv1s && o.enable(13),
      S.vertexUv2s && o.enable(14),
      S.vertexUv3s && o.enable(15),
      S.vertexTangents && o.enable(16),
      S.anisotropy && o.enable(17),
      S.alphaHash && o.enable(18),
      S.batching && o.enable(19),
      S.dispersion && o.enable(20),
      S.batchingColor && o.enable(21),
      E.push(o.mask),
      o.disableAll(),
      S.fog && o.enable(0),
      S.useFog && o.enable(1),
      S.flatShading && o.enable(2),
      S.logarithmicDepthBuffer && o.enable(3),
      S.reverseDepthBuffer && o.enable(4),
      S.skinning && o.enable(5),
      S.morphTargets && o.enable(6),
      S.morphNormals && o.enable(7),
      S.morphColors && o.enable(8),
      S.premultipliedAlpha && o.enable(9),
      S.shadowMapEnabled && o.enable(10),
      S.doubleSided && o.enable(11),
      S.flipSided && o.enable(12),
      S.useDepthPacking && o.enable(13),
      S.dithering && o.enable(14),
      S.transmission && o.enable(15),
      S.sheen && o.enable(16),
      S.opaque && o.enable(17),
      S.pointsUvs && o.enable(18),
      S.decodeVideoTexture && o.enable(19),
      S.decodeVideoTextureEmissive && o.enable(20),
      S.alphaToCoverage && o.enable(21),
      E.push(o.mask);
  }
  function y(E) {
    let S = g[E.type],
      C;
    if (S) {
      let q = nn[S];
      C = au.clone(q.uniforms);
    } else C = E.uniforms;
    return C;
  }
  function L(E, S) {
    let C;
    for (let q = 0, z = h.length; q < z; q++) {
      let H = h[q];
      if (H.cacheKey === S) {
        (C = H), ++C.usedTimes;
        break;
      }
    }
    return C === void 0 && ((C = new mm(i, S, E, r)), h.push(C)), C;
  }
  function A(E) {
    if (--E.usedTimes === 0) {
      let S = h.indexOf(E);
      (h[S] = h[h.length - 1]), h.pop(), E.destroy();
    }
  }
  function R(E) {
    c.remove(E);
  }
  function N() {
    c.dispose();
  }
  return {
    getParameters: p,
    getProgramCacheKey: u,
    getUniforms: y,
    acquireProgram: L,
    releaseProgram: A,
    releaseShaderCache: R,
    programs: h,
    dispose: N,
  };
}
function xm() {
  let i = new WeakMap();
  function t(a) {
    return i.has(a);
  }
  function e(a) {
    let o = i.get(a);
    return o === void 0 && ((o = {}), i.set(a, o)), o;
  }
  function n(a) {
    i.delete(a);
  }
  function s(a, o, c) {
    i.get(a)[o] = c;
  }
  function r() {
    i = new WeakMap();
  }
  return { has: t, get: e, remove: n, update: s, dispose: r };
}
function vm(i, t) {
  return i.groupOrder !== t.groupOrder
    ? i.groupOrder - t.groupOrder
    : i.renderOrder !== t.renderOrder
    ? i.renderOrder - t.renderOrder
    : i.material.id !== t.material.id
    ? i.material.id - t.material.id
    : i.z !== t.z
    ? i.z - t.z
    : i.id - t.id;
}
function ll(i, t) {
  return i.groupOrder !== t.groupOrder
    ? i.groupOrder - t.groupOrder
    : i.renderOrder !== t.renderOrder
    ? i.renderOrder - t.renderOrder
    : i.z !== t.z
    ? t.z - i.z
    : i.id - t.id;
}
function hl() {
  let i = [],
    t = 0,
    e = [],
    n = [],
    s = [];
  function r() {
    (t = 0), (e.length = 0), (n.length = 0), (s.length = 0);
  }
  function a(d, f, m, g, _, p) {
    let u = i[t];
    return (
      u === void 0
        ? ((u = {
            id: d.id,
            object: d,
            geometry: f,
            material: m,
            groupOrder: g,
            renderOrder: d.renderOrder,
            z: _,
            group: p,
          }),
          (i[t] = u))
        : ((u.id = d.id),
          (u.object = d),
          (u.geometry = f),
          (u.material = m),
          (u.groupOrder = g),
          (u.renderOrder = d.renderOrder),
          (u.z = _),
          (u.group = p)),
      t++,
      u
    );
  }
  function o(d, f, m, g, _, p) {
    let u = a(d, f, m, g, _, p);
    m.transmission > 0
      ? n.push(u)
      : m.transparent === !0
      ? s.push(u)
      : e.push(u);
  }
  function c(d, f, m, g, _, p) {
    let u = a(d, f, m, g, _, p);
    m.transmission > 0
      ? n.unshift(u)
      : m.transparent === !0
      ? s.unshift(u)
      : e.unshift(u);
  }
  function l(d, f) {
    e.length > 1 && e.sort(d || vm),
      n.length > 1 && n.sort(f || ll),
      s.length > 1 && s.sort(f || ll);
  }
  function h() {
    for (let d = t, f = i.length; d < f; d++) {
      let m = i[d];
      if (m.id === null) break;
      (m.id = null),
        (m.object = null),
        (m.geometry = null),
        (m.material = null),
        (m.group = null);
    }
  }
  return {
    opaque: e,
    transmissive: n,
    transparent: s,
    init: r,
    push: o,
    unshift: c,
    finish: h,
    sort: l,
  };
}
function ym() {
  let i = new WeakMap();
  function t(n, s) {
    let r = i.get(n),
      a;
    return (
      r === void 0
        ? ((a = new hl()), i.set(n, [a]))
        : s >= r.length
        ? ((a = new hl()), r.push(a))
        : (a = r[s]),
      a
    );
  }
  function e() {
    i = new WeakMap();
  }
  return { get: t, dispose: e };
}
function Mm() {
  let i = {};
  return {
    get: function (t) {
      if (i[t.id] !== void 0) return i[t.id];
      let e;
      switch (t.type) {
        case "DirectionalLight":
          e = { direction: new I(), color: new Vt() };
          break;
        case "SpotLight":
          e = {
            position: new I(),
            direction: new I(),
            color: new Vt(),
            distance: 0,
            coneCos: 0,
            penumbraCos: 0,
            decay: 0,
          };
          break;
        case "PointLight":
          e = { position: new I(), color: new Vt(), distance: 0, decay: 0 };
          break;
        case "HemisphereLight":
          e = { direction: new I(), skyColor: new Vt(), groundColor: new Vt() };
          break;
        case "RectAreaLight":
          e = {
            color: new Vt(),
            position: new I(),
            halfWidth: new I(),
            halfHeight: new I(),
          };
          break;
      }
      return (i[t.id] = e), e;
    },
  };
}
function Sm() {
  let i = {};
  return {
    get: function (t) {
      if (i[t.id] !== void 0) return i[t.id];
      let e;
      switch (t.type) {
        case "DirectionalLight":
          e = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new et(),
          };
          break;
        case "SpotLight":
          e = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new et(),
          };
          break;
        case "PointLight":
          e = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new et(),
            shadowCameraNear: 1,
            shadowCameraFar: 1e3,
          };
          break;
      }
      return (i[t.id] = e), e;
    },
  };
}
var bm = 0;
function wm(i, t) {
  return (
    (t.castShadow ? 2 : 0) -
    (i.castShadow ? 2 : 0) +
    (t.map ? 1 : 0) -
    (i.map ? 1 : 0)
  );
}
function Em(i) {
  let t = new Mm(),
    e = Sm(),
    n = {
      version: 0,
      hash: {
        directionalLength: -1,
        pointLength: -1,
        spotLength: -1,
        rectAreaLength: -1,
        hemiLength: -1,
        numDirectionalShadows: -1,
        numPointShadows: -1,
        numSpotShadows: -1,
        numSpotMaps: -1,
        numLightProbes: -1,
      },
      ambient: [0, 0, 0],
      probe: [],
      directional: [],
      directionalShadow: [],
      directionalShadowMap: [],
      directionalShadowMatrix: [],
      spot: [],
      spotLightMap: [],
      spotShadow: [],
      spotShadowMap: [],
      spotLightMatrix: [],
      rectArea: [],
      rectAreaLTC1: null,
      rectAreaLTC2: null,
      point: [],
      pointShadow: [],
      pointShadowMap: [],
      pointShadowMatrix: [],
      hemi: [],
      numSpotLightShadowsWithMaps: 0,
      numLightProbes: 0,
    };
  for (let l = 0; l < 9; l++) n.probe.push(new I());
  let s = new I(),
    r = new oe(),
    a = new oe();
  function o(l) {
    let h = 0,
      d = 0,
      f = 0;
    for (let E = 0; E < 9; E++) n.probe[E].set(0, 0, 0);
    let m = 0,
      g = 0,
      _ = 0,
      p = 0,
      u = 0,
      b = 0,
      v = 0,
      y = 0,
      L = 0,
      A = 0,
      R = 0;
    l.sort(wm);
    for (let E = 0, S = l.length; E < S; E++) {
      let C = l[E],
        q = C.color,
        z = C.intensity,
        H = C.distance,
        $ = C.shadow && C.shadow.map ? C.shadow.map.texture : null;
      if (C.isAmbientLight) (h += q.r * z), (d += q.g * z), (f += q.b * z);
      else if (C.isLightProbe) {
        for (let G = 0; G < 9; G++)
          n.probe[G].addScaledVector(C.sh.coefficients[G], z);
        R++;
      } else if (C.isDirectionalLight) {
        let G = t.get(C);
        if ((G.color.copy(C.color).multiplyScalar(C.intensity), C.castShadow)) {
          let tt = C.shadow,
            k = e.get(C);
          (k.shadowIntensity = tt.intensity),
            (k.shadowBias = tt.bias),
            (k.shadowNormalBias = tt.normalBias),
            (k.shadowRadius = tt.radius),
            (k.shadowMapSize = tt.mapSize),
            (n.directionalShadow[m] = k),
            (n.directionalShadowMap[m] = $),
            (n.directionalShadowMatrix[m] = C.shadow.matrix),
            b++;
        }
        (n.directional[m] = G), m++;
      } else if (C.isSpotLight) {
        let G = t.get(C);
        G.position.setFromMatrixPosition(C.matrixWorld),
          G.color.copy(q).multiplyScalar(z),
          (G.distance = H),
          (G.coneCos = Math.cos(C.angle)),
          (G.penumbraCos = Math.cos(C.angle * (1 - C.penumbra))),
          (G.decay = C.decay),
          (n.spot[_] = G);
        let tt = C.shadow;
        if (
          (C.map &&
            ((n.spotLightMap[L] = C.map),
            L++,
            tt.updateMatrices(C),
            C.castShadow && A++),
          (n.spotLightMatrix[_] = tt.matrix),
          C.castShadow)
        ) {
          let k = e.get(C);
          (k.shadowIntensity = tt.intensity),
            (k.shadowBias = tt.bias),
            (k.shadowNormalBias = tt.normalBias),
            (k.shadowRadius = tt.radius),
            (k.shadowMapSize = tt.mapSize),
            (n.spotShadow[_] = k),
            (n.spotShadowMap[_] = $),
            y++;
        }
        _++;
      } else if (C.isRectAreaLight) {
        let G = t.get(C);
        G.color.copy(q).multiplyScalar(z),
          G.halfWidth.set(C.width * 0.5, 0, 0),
          G.halfHeight.set(0, C.height * 0.5, 0),
          (n.rectArea[p] = G),
          p++;
      } else if (C.isPointLight) {
        let G = t.get(C);
        if (
          (G.color.copy(C.color).multiplyScalar(C.intensity),
          (G.distance = C.distance),
          (G.decay = C.decay),
          C.castShadow)
        ) {
          let tt = C.shadow,
            k = e.get(C);
          (k.shadowIntensity = tt.intensity),
            (k.shadowBias = tt.bias),
            (k.shadowNormalBias = tt.normalBias),
            (k.shadowRadius = tt.radius),
            (k.shadowMapSize = tt.mapSize),
            (k.shadowCameraNear = tt.camera.near),
            (k.shadowCameraFar = tt.camera.far),
            (n.pointShadow[g] = k),
            (n.pointShadowMap[g] = $),
            (n.pointShadowMatrix[g] = C.shadow.matrix),
            v++;
        }
        (n.point[g] = G), g++;
      } else if (C.isHemisphereLight) {
        let G = t.get(C);
        G.skyColor.copy(C.color).multiplyScalar(z),
          G.groundColor.copy(C.groundColor).multiplyScalar(z),
          (n.hemi[u] = G),
          u++;
      }
    }
    p > 0 &&
      (i.has("OES_texture_float_linear") === !0
        ? ((n.rectAreaLTC1 = ct.LTC_FLOAT_1), (n.rectAreaLTC2 = ct.LTC_FLOAT_2))
        : ((n.rectAreaLTC1 = ct.LTC_HALF_1), (n.rectAreaLTC2 = ct.LTC_HALF_2))),
      (n.ambient[0] = h),
      (n.ambient[1] = d),
      (n.ambient[2] = f);
    let N = n.hash;
    (N.directionalLength !== m ||
      N.pointLength !== g ||
      N.spotLength !== _ ||
      N.rectAreaLength !== p ||
      N.hemiLength !== u ||
      N.numDirectionalShadows !== b ||
      N.numPointShadows !== v ||
      N.numSpotShadows !== y ||
      N.numSpotMaps !== L ||
      N.numLightProbes !== R) &&
      ((n.directional.length = m),
      (n.spot.length = _),
      (n.rectArea.length = p),
      (n.point.length = g),
      (n.hemi.length = u),
      (n.directionalShadow.length = b),
      (n.directionalShadowMap.length = b),
      (n.pointShadow.length = v),
      (n.pointShadowMap.length = v),
      (n.spotShadow.length = y),
      (n.spotShadowMap.length = y),
      (n.directionalShadowMatrix.length = b),
      (n.pointShadowMatrix.length = v),
      (n.spotLightMatrix.length = y + L - A),
      (n.spotLightMap.length = L),
      (n.numSpotLightShadowsWithMaps = A),
      (n.numLightProbes = R),
      (N.directionalLength = m),
      (N.pointLength = g),
      (N.spotLength = _),
      (N.rectAreaLength = p),
      (N.hemiLength = u),
      (N.numDirectionalShadows = b),
      (N.numPointShadows = v),
      (N.numSpotShadows = y),
      (N.numSpotMaps = L),
      (N.numLightProbes = R),
      (n.version = bm++));
  }
  function c(l, h) {
    let d = 0,
      f = 0,
      m = 0,
      g = 0,
      _ = 0,
      p = h.matrixWorldInverse;
    for (let u = 0, b = l.length; u < b; u++) {
      let v = l[u];
      if (v.isDirectionalLight) {
        let y = n.directional[d];
        y.direction.setFromMatrixPosition(v.matrixWorld),
          s.setFromMatrixPosition(v.target.matrixWorld),
          y.direction.sub(s),
          y.direction.transformDirection(p),
          d++;
      } else if (v.isSpotLight) {
        let y = n.spot[m];
        y.position.setFromMatrixPosition(v.matrixWorld),
          y.position.applyMatrix4(p),
          y.direction.setFromMatrixPosition(v.matrixWorld),
          s.setFromMatrixPosition(v.target.matrixWorld),
          y.direction.sub(s),
          y.direction.transformDirection(p),
          m++;
      } else if (v.isRectAreaLight) {
        let y = n.rectArea[g];
        y.position.setFromMatrixPosition(v.matrixWorld),
          y.position.applyMatrix4(p),
          a.identity(),
          r.copy(v.matrixWorld),
          r.premultiply(p),
          a.extractRotation(r),
          y.halfWidth.set(v.width * 0.5, 0, 0),
          y.halfHeight.set(0, v.height * 0.5, 0),
          y.halfWidth.applyMatrix4(a),
          y.halfHeight.applyMatrix4(a),
          g++;
      } else if (v.isPointLight) {
        let y = n.point[f];
        y.position.setFromMatrixPosition(v.matrixWorld),
          y.position.applyMatrix4(p),
          f++;
      } else if (v.isHemisphereLight) {
        let y = n.hemi[_];
        y.direction.setFromMatrixPosition(v.matrixWorld),
          y.direction.transformDirection(p),
          _++;
      }
    }
  }
  return { setup: o, setupView: c, state: n };
}
function ul(i) {
  let t = new Em(i),
    e = [],
    n = [];
  function s(h) {
    (l.camera = h), (e.length = 0), (n.length = 0);
  }
  function r(h) {
    e.push(h);
  }
  function a(h) {
    n.push(h);
  }
  function o() {
    t.setup(e);
  }
  function c(h) {
    t.setupView(e, h);
  }
  let l = {
    lightsArray: e,
    shadowsArray: n,
    camera: null,
    lights: t,
    transmissionRenderTarget: {},
  };
  return {
    init: s,
    state: l,
    setupLights: o,
    setupLightsView: c,
    pushLight: r,
    pushShadow: a,
  };
}
function Tm(i) {
  let t = new WeakMap();
  function e(s, r = 0) {
    let a = t.get(s),
      o;
    return (
      a === void 0
        ? ((o = new ul(i)), t.set(s, [o]))
        : r >= a.length
        ? ((o = new ul(i)), a.push(o))
        : (o = a[r]),
      o
    );
  }
  function n() {
    t = new WeakMap();
  }
  return { get: e, dispose: n };
}
var lo = class extends On {
    static get type() {
      return "MeshDepthMaterial";
    }
    constructor(t) {
      super(),
        (this.isMeshDepthMaterial = !0),
        (this.depthPacking = Lh),
        (this.map = null),
        (this.alphaMap = null),
        (this.displacementMap = null),
        (this.displacementScale = 1),
        (this.displacementBias = 0),
        (this.wireframe = !1),
        (this.wireframeLinewidth = 1),
        this.setValues(t);
    }
    copy(t) {
      return (
        super.copy(t),
        (this.depthPacking = t.depthPacking),
        (this.map = t.map),
        (this.alphaMap = t.alphaMap),
        (this.displacementMap = t.displacementMap),
        (this.displacementScale = t.displacementScale),
        (this.displacementBias = t.displacementBias),
        (this.wireframe = t.wireframe),
        (this.wireframeLinewidth = t.wireframeLinewidth),
        this
      );
    }
  },
  ho = class extends On {
    static get type() {
      return "MeshDistanceMaterial";
    }
    constructor(t) {
      super(),
        (this.isMeshDistanceMaterial = !0),
        (this.map = null),
        (this.alphaMap = null),
        (this.displacementMap = null),
        (this.displacementScale = 1),
        (this.displacementBias = 0),
        this.setValues(t);
    }
    copy(t) {
      return (
        super.copy(t),
        (this.map = t.map),
        (this.alphaMap = t.alphaMap),
        (this.displacementMap = t.displacementMap),
        (this.displacementScale = t.displacementScale),
        (this.displacementBias = t.displacementBias),
        this
      );
    }
  },
  Am = `void main() {
	gl_Position = vec4( position, 1.0 );
}`,
  Rm = `uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;
function Cm(i, t, e) {
  let n = new os(),
    s = new et(),
    r = new et(),
    a = new qt(),
    o = new lo({ depthPacking: Dh }),
    c = new ho(),
    l = {},
    h = e.maxTextureSize,
    d = { [Un]: Re, [Re]: Un, [Ne]: Ne },
    f = new Ve({
      defines: { VSM_SAMPLES: 8 },
      uniforms: {
        shadow_pass: { value: null },
        resolution: { value: new et() },
        radius: { value: 4 },
      },
      vertexShader: Am,
      fragmentShader: Rm,
    }),
    m = f.clone();
  m.defines.HORIZONTAL_PASS = 1;
  let g = new Ke();
  g.setAttribute(
    "position",
    new Me(new Float32Array([-1, -1, 0.5, 3, -1, 0.5, -1, 3, 0.5]), 3)
  );
  let _ = new Qt(g, f),
    p = this;
  (this.enabled = !1),
    (this.autoUpdate = !0),
    (this.needsUpdate = !1),
    (this.type = yl);
  let u = this.type;
  this.render = function (A, R, N) {
    if (
      p.enabled === !1 ||
      (p.autoUpdate === !1 && p.needsUpdate === !1) ||
      A.length === 0
    )
      return;
    let E = i.getRenderTarget(),
      S = i.getActiveCubeFace(),
      C = i.getActiveMipmapLevel(),
      q = i.state;
    q.setBlending(Pn),
      q.buffers.color.setClear(1, 1, 1, 1),
      q.buffers.depth.setTest(!0),
      q.setScissorTest(!1);
    let z = u !== pn && this.type === pn,
      H = u === pn && this.type !== pn;
    for (let $ = 0, G = A.length; $ < G; $++) {
      let tt = A[$],
        k = tt.shadow;
      if (k === void 0) {
        console.warn("THREE.WebGLShadowMap:", tt, "has no shadow.");
        continue;
      }
      if (k.autoUpdate === !1 && k.needsUpdate === !1) continue;
      s.copy(k.mapSize);
      let ot = k.getFrameExtents();
      if (
        (s.multiply(ot),
        r.copy(k.mapSize),
        (s.x > h || s.y > h) &&
          (s.x > h &&
            ((r.x = Math.floor(h / ot.x)),
            (s.x = r.x * ot.x),
            (k.mapSize.x = r.x)),
          s.y > h &&
            ((r.y = Math.floor(h / ot.y)),
            (s.y = r.y * ot.y),
            (k.mapSize.y = r.y))),
        k.map === null || z === !0 || H === !0)
      ) {
        let yt = this.type !== pn ? { minFilter: ye, magFilter: ye } : {};
        k.map !== null && k.map.dispose(),
          (k.map = new yn(s.x, s.y, yt)),
          (k.map.texture.name = tt.name + ".shadowMap"),
          k.camera.updateProjectionMatrix();
      }
      i.setRenderTarget(k.map), i.clear();
      let pt = k.getViewportCount();
      for (let yt = 0; yt < pt; yt++) {
        let Nt = k.getViewport(yt);
        a.set(r.x * Nt.x, r.y * Nt.y, r.x * Nt.z, r.y * Nt.w),
          q.viewport(a),
          k.updateMatrices(tt, yt),
          (n = k.getFrustum()),
          y(R, N, k.camera, tt, this.type);
      }
      k.isPointLightShadow !== !0 && this.type === pn && b(k, N),
        (k.needsUpdate = !1);
    }
    (u = this.type), (p.needsUpdate = !1), i.setRenderTarget(E, S, C);
  };
  function b(A, R) {
    let N = t.update(_);
    f.defines.VSM_SAMPLES !== A.blurSamples &&
      ((f.defines.VSM_SAMPLES = A.blurSamples),
      (m.defines.VSM_SAMPLES = A.blurSamples),
      (f.needsUpdate = !0),
      (m.needsUpdate = !0)),
      A.mapPass === null && (A.mapPass = new yn(s.x, s.y)),
      (f.uniforms.shadow_pass.value = A.map.texture),
      (f.uniforms.resolution.value = A.mapSize),
      (f.uniforms.radius.value = A.radius),
      i.setRenderTarget(A.mapPass),
      i.clear(),
      i.renderBufferDirect(R, null, N, f, _, null),
      (m.uniforms.shadow_pass.value = A.mapPass.texture),
      (m.uniforms.resolution.value = A.mapSize),
      (m.uniforms.radius.value = A.radius),
      i.setRenderTarget(A.map),
      i.clear(),
      i.renderBufferDirect(R, null, N, m, _, null);
  }
  function v(A, R, N, E) {
    let S = null,
      C =
        N.isPointLight === !0
          ? A.customDistanceMaterial
          : A.customDepthMaterial;
    if (C !== void 0) S = C;
    else if (
      ((S = N.isPointLight === !0 ? c : o),
      (i.localClippingEnabled &&
        R.clipShadows === !0 &&
        Array.isArray(R.clippingPlanes) &&
        R.clippingPlanes.length !== 0) ||
        (R.displacementMap && R.displacementScale !== 0) ||
        (R.alphaMap && R.alphaTest > 0) ||
        (R.map && R.alphaTest > 0))
    ) {
      let q = S.uuid,
        z = R.uuid,
        H = l[q];
      H === void 0 && ((H = {}), (l[q] = H));
      let $ = H[z];
      $ === void 0 &&
        (($ = S.clone()), (H[z] = $), R.addEventListener("dispose", L)),
        (S = $);
    }
    if (
      ((S.visible = R.visible),
      (S.wireframe = R.wireframe),
      E === pn
        ? (S.side = R.shadowSide !== null ? R.shadowSide : R.side)
        : (S.side = R.shadowSide !== null ? R.shadowSide : d[R.side]),
      (S.alphaMap = R.alphaMap),
      (S.alphaTest = R.alphaTest),
      (S.map = R.map),
      (S.clipShadows = R.clipShadows),
      (S.clippingPlanes = R.clippingPlanes),
      (S.clipIntersection = R.clipIntersection),
      (S.displacementMap = R.displacementMap),
      (S.displacementScale = R.displacementScale),
      (S.displacementBias = R.displacementBias),
      (S.wireframeLinewidth = R.wireframeLinewidth),
      (S.linewidth = R.linewidth),
      N.isPointLight === !0 && S.isMeshDistanceMaterial === !0)
    ) {
      let q = i.properties.get(S);
      q.light = N;
    }
    return S;
  }
  function y(A, R, N, E, S) {
    if (A.visible === !1) return;
    if (
      A.layers.test(R.layers) &&
      (A.isMesh || A.isLine || A.isPoints) &&
      (A.castShadow || (A.receiveShadow && S === pn)) &&
      (!A.frustumCulled || n.intersectsObject(A))
    ) {
      A.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse, A.matrixWorld);
      let z = t.update(A),
        H = A.material;
      if (Array.isArray(H)) {
        let $ = z.groups;
        for (let G = 0, tt = $.length; G < tt; G++) {
          let k = $[G],
            ot = H[k.materialIndex];
          if (ot && ot.visible) {
            let pt = v(A, ot, E, S);
            A.onBeforeShadow(i, A, R, N, z, pt, k),
              i.renderBufferDirect(N, null, z, pt, A, k),
              A.onAfterShadow(i, A, R, N, z, pt, k);
          }
        }
      } else if (H.visible) {
        let $ = v(A, H, E, S);
        A.onBeforeShadow(i, A, R, N, z, $, null),
          i.renderBufferDirect(N, null, z, $, A, null),
          A.onAfterShadow(i, A, R, N, z, $, null);
      }
    }
    let q = A.children;
    for (let z = 0, H = q.length; z < H; z++) y(q[z], R, N, E, S);
  }
  function L(A) {
    A.target.removeEventListener("dispose", L);
    for (let N in l) {
      let E = l[N],
        S = A.target.uuid;
      S in E && (E[S].dispose(), delete E[S]);
    }
  }
}
var Im = {
  [fa]: pa,
  [ma]: xa,
  [ga]: va,
  [Pi]: _a,
  [pa]: fa,
  [xa]: ma,
  [va]: ga,
  [_a]: Pi,
};
function Pm(i, t) {
  function e() {
    let P = !1,
      ht = new qt(),
      V = null,
      Z = new qt(0, 0, 0, 0);
    return {
      setMask: function (ft) {
        V !== ft && !P && (i.colorMask(ft, ft, ft, ft), (V = ft));
      },
      setLocked: function (ft) {
        P = ft;
      },
      setClear: function (ft, ut, Ft, ae, ge) {
        ge === !0 && ((ft *= ae), (ut *= ae), (Ft *= ae)),
          ht.set(ft, ut, Ft, ae),
          Z.equals(ht) === !1 && (i.clearColor(ft, ut, Ft, ae), Z.copy(ht));
      },
      reset: function () {
        (P = !1), (V = null), Z.set(-1, 0, 0, 0);
      },
    };
  }
  function n() {
    let P = !1,
      ht = !1,
      V = null,
      Z = null,
      ft = null;
    return {
      setReversed: function (ut) {
        if (ht !== ut) {
          let Ft = t.get("EXT_clip_control");
          ht
            ? Ft.clipControlEXT(Ft.LOWER_LEFT_EXT, Ft.ZERO_TO_ONE_EXT)
            : Ft.clipControlEXT(Ft.LOWER_LEFT_EXT, Ft.NEGATIVE_ONE_TO_ONE_EXT);
          let ae = ft;
          (ft = null), this.setClear(ae);
        }
        ht = ut;
      },
      getReversed: function () {
        return ht;
      },
      setTest: function (ut) {
        ut ? rt(i.DEPTH_TEST) : Rt(i.DEPTH_TEST);
      },
      setMask: function (ut) {
        V !== ut && !P && (i.depthMask(ut), (V = ut));
      },
      setFunc: function (ut) {
        if ((ht && (ut = Im[ut]), Z !== ut)) {
          switch (ut) {
            case fa:
              i.depthFunc(i.NEVER);
              break;
            case pa:
              i.depthFunc(i.ALWAYS);
              break;
            case ma:
              i.depthFunc(i.LESS);
              break;
            case Pi:
              i.depthFunc(i.LEQUAL);
              break;
            case ga:
              i.depthFunc(i.EQUAL);
              break;
            case _a:
              i.depthFunc(i.GEQUAL);
              break;
            case xa:
              i.depthFunc(i.GREATER);
              break;
            case va:
              i.depthFunc(i.NOTEQUAL);
              break;
            default:
              i.depthFunc(i.LEQUAL);
          }
          Z = ut;
        }
      },
      setLocked: function (ut) {
        P = ut;
      },
      setClear: function (ut) {
        ft !== ut && (ht && (ut = 1 - ut), i.clearDepth(ut), (ft = ut));
      },
      reset: function () {
        (P = !1), (V = null), (Z = null), (ft = null), (ht = !1);
      },
    };
  }
  function s() {
    let P = !1,
      ht = null,
      V = null,
      Z = null,
      ft = null,
      ut = null,
      Ft = null,
      ae = null,
      ge = null;
    return {
      setTest: function (Kt) {
        P || (Kt ? rt(i.STENCIL_TEST) : Rt(i.STENCIL_TEST));
      },
      setMask: function (Kt) {
        ht !== Kt && !P && (i.stencilMask(Kt), (ht = Kt));
      },
      setFunc: function (Kt, Xe, on) {
        (V !== Kt || Z !== Xe || ft !== on) &&
          (i.stencilFunc(Kt, Xe, on), (V = Kt), (Z = Xe), (ft = on));
      },
      setOp: function (Kt, Xe, on) {
        (ut !== Kt || Ft !== Xe || ae !== on) &&
          (i.stencilOp(Kt, Xe, on), (ut = Kt), (Ft = Xe), (ae = on));
      },
      setLocked: function (Kt) {
        P = Kt;
      },
      setClear: function (Kt) {
        ge !== Kt && (i.clearStencil(Kt), (ge = Kt));
      },
      reset: function () {
        (P = !1),
          (ht = null),
          (V = null),
          (Z = null),
          (ft = null),
          (ut = null),
          (Ft = null),
          (ae = null),
          (ge = null);
      },
    };
  }
  let r = new e(),
    a = new n(),
    o = new s(),
    c = new WeakMap(),
    l = new WeakMap(),
    h = {},
    d = {},
    f = new WeakMap(),
    m = [],
    g = null,
    _ = !1,
    p = null,
    u = null,
    b = null,
    v = null,
    y = null,
    L = null,
    A = null,
    R = new Vt(0, 0, 0),
    N = 0,
    E = !1,
    S = null,
    C = null,
    q = null,
    z = null,
    H = null,
    $ = i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),
    G = !1,
    tt = 0,
    k = i.getParameter(i.VERSION);
  k.indexOf("WebGL") !== -1
    ? ((tt = parseFloat(/^WebGL (\d)/.exec(k)[1])), (G = tt >= 1))
    : k.indexOf("OpenGL ES") !== -1 &&
      ((tt = parseFloat(/^OpenGL ES (\d)/.exec(k)[1])), (G = tt >= 2));
  let ot = null,
    pt = {},
    yt = i.getParameter(i.SCISSOR_BOX),
    Nt = i.getParameter(i.VIEWPORT),
    Zt = new qt().fromArray(yt),
    Y = new qt().fromArray(Nt);
  function it(P, ht, V, Z) {
    let ft = new Uint8Array(4),
      ut = i.createTexture();
    i.bindTexture(P, ut),
      i.texParameteri(P, i.TEXTURE_MIN_FILTER, i.NEAREST),
      i.texParameteri(P, i.TEXTURE_MAG_FILTER, i.NEAREST);
    for (let Ft = 0; Ft < V; Ft++)
      P === i.TEXTURE_3D || P === i.TEXTURE_2D_ARRAY
        ? i.texImage3D(ht, 0, i.RGBA, 1, 1, Z, 0, i.RGBA, i.UNSIGNED_BYTE, ft)
        : i.texImage2D(
            ht + Ft,
            0,
            i.RGBA,
            1,
            1,
            0,
            i.RGBA,
            i.UNSIGNED_BYTE,
            ft
          );
    return ut;
  }
  let Mt = {};
  (Mt[i.TEXTURE_2D] = it(i.TEXTURE_2D, i.TEXTURE_2D, 1)),
    (Mt[i.TEXTURE_CUBE_MAP] = it(
      i.TEXTURE_CUBE_MAP,
      i.TEXTURE_CUBE_MAP_POSITIVE_X,
      6
    )),
    (Mt[i.TEXTURE_2D_ARRAY] = it(i.TEXTURE_2D_ARRAY, i.TEXTURE_2D_ARRAY, 1, 1)),
    (Mt[i.TEXTURE_3D] = it(i.TEXTURE_3D, i.TEXTURE_3D, 1, 1)),
    r.setClear(0, 0, 0, 1),
    a.setClear(1),
    o.setClear(0),
    rt(i.DEPTH_TEST),
    a.setFunc(Pi),
    Q(!1),
    _t(fc),
    rt(i.CULL_FACE),
    T(Pn);
  function rt(P) {
    h[P] !== !0 && (i.enable(P), (h[P] = !0));
  }
  function Rt(P) {
    h[P] !== !1 && (i.disable(P), (h[P] = !1));
  }
  function Dt(P, ht) {
    return d[P] !== ht
      ? (i.bindFramebuffer(P, ht),
        (d[P] = ht),
        P === i.DRAW_FRAMEBUFFER && (d[i.FRAMEBUFFER] = ht),
        P === i.FRAMEBUFFER && (d[i.DRAW_FRAMEBUFFER] = ht),
        !0)
      : !1;
  }
  function Pt(P, ht) {
    let V = m,
      Z = !1;
    if (P) {
      (V = f.get(ht)), V === void 0 && ((V = []), f.set(ht, V));
      let ft = P.textures;
      if (V.length !== ft.length || V[0] !== i.COLOR_ATTACHMENT0) {
        for (let ut = 0, Ft = ft.length; ut < Ft; ut++)
          V[ut] = i.COLOR_ATTACHMENT0 + ut;
        (V.length = ft.length), (Z = !0);
      }
    } else V[0] !== i.BACK && ((V[0] = i.BACK), (Z = !0));
    Z && i.drawBuffers(V);
  }
  function Wt(P) {
    return g !== P ? (i.useProgram(P), (g = P), !0) : !1;
  }
  let J = {
    [$n]: i.FUNC_ADD,
    [ah]: i.FUNC_SUBTRACT,
    [oh]: i.FUNC_REVERSE_SUBTRACT,
  };
  (J[ch] = i.MIN), (J[lh] = i.MAX);
  let nt = {
    [hh]: i.ZERO,
    [Oo]: i.ONE,
    [uh]: i.SRC_COLOR,
    [da]: i.SRC_ALPHA,
    [_h]: i.SRC_ALPHA_SATURATE,
    [mh]: i.DST_COLOR,
    [fh]: i.DST_ALPHA,
    [dh]: i.ONE_MINUS_SRC_COLOR,
    [is]: i.ONE_MINUS_SRC_ALPHA,
    [gh]: i.ONE_MINUS_DST_COLOR,
    [ph]: i.ONE_MINUS_DST_ALPHA,
    [xh]: i.CONSTANT_COLOR,
    [vh]: i.ONE_MINUS_CONSTANT_COLOR,
    [yh]: i.CONSTANT_ALPHA,
    [Mh]: i.ONE_MINUS_CONSTANT_ALPHA,
  };
  function T(P, ht, V, Z, ft, ut, Ft, ae, ge, Kt) {
    if (P === Pn) {
      _ === !0 && (Rt(i.BLEND), (_ = !1));
      return;
    }
    if ((_ === !1 && (rt(i.BLEND), (_ = !0)), P !== Fo)) {
      if (P !== p || Kt !== E) {
        if (
          ((u !== $n || y !== $n) &&
            (i.blendEquation(i.FUNC_ADD), (u = $n), (y = $n)),
          Kt)
        )
          switch (P) {
            case Ai:
              i.blendFuncSeparate(
                i.ONE,
                i.ONE_MINUS_SRC_ALPHA,
                i.ONE,
                i.ONE_MINUS_SRC_ALPHA
              );
              break;
            case pc:
              i.blendFunc(i.ONE, i.ONE);
              break;
            case mc:
              i.blendFuncSeparate(i.ZERO, i.ONE_MINUS_SRC_COLOR, i.ZERO, i.ONE);
              break;
            case gc:
              i.blendFuncSeparate(i.ZERO, i.SRC_COLOR, i.ZERO, i.SRC_ALPHA);
              break;
            default:
              console.error("THREE.WebGLState: Invalid blending: ", P);
              break;
          }
        else
          switch (P) {
            case Ai:
              i.blendFuncSeparate(
                i.SRC_ALPHA,
                i.ONE_MINUS_SRC_ALPHA,
                i.ONE,
                i.ONE_MINUS_SRC_ALPHA
              );
              break;
            case pc:
              i.blendFunc(i.SRC_ALPHA, i.ONE);
              break;
            case mc:
              i.blendFuncSeparate(i.ZERO, i.ONE_MINUS_SRC_COLOR, i.ZERO, i.ONE);
              break;
            case gc:
              i.blendFunc(i.ZERO, i.SRC_COLOR);
              break;
            default:
              console.error("THREE.WebGLState: Invalid blending: ", P);
              break;
          }
        (b = null),
          (v = null),
          (L = null),
          (A = null),
          R.set(0, 0, 0),
          (N = 0),
          (p = P),
          (E = Kt);
      }
      return;
    }
    (ft = ft || ht),
      (ut = ut || V),
      (Ft = Ft || Z),
      (ht !== u || ft !== y) &&
        (i.blendEquationSeparate(J[ht], J[ft]), (u = ht), (y = ft)),
      (V !== b || Z !== v || ut !== L || Ft !== A) &&
        (i.blendFuncSeparate(nt[V], nt[Z], nt[ut], nt[Ft]),
        (b = V),
        (v = Z),
        (L = ut),
        (A = Ft)),
      (ae.equals(R) === !1 || ge !== N) &&
        (i.blendColor(ae.r, ae.g, ae.b, ge), R.copy(ae), (N = ge)),
      (p = P),
      (E = !1);
  }
  function Tt(P, ht) {
    P.side === Ne ? Rt(i.CULL_FACE) : rt(i.CULL_FACE);
    let V = P.side === Re;
    ht && (V = !V),
      Q(V),
      P.blending === Ai && P.transparent === !1
        ? T(Pn)
        : T(
            P.blending,
            P.blendEquation,
            P.blendSrc,
            P.blendDst,
            P.blendEquationAlpha,
            P.blendSrcAlpha,
            P.blendDstAlpha,
            P.blendColor,
            P.blendAlpha,
            P.premultipliedAlpha
          ),
      a.setFunc(P.depthFunc),
      a.setTest(P.depthTest),
      a.setMask(P.depthWrite),
      r.setMask(P.colorWrite);
    let Z = P.stencilWrite;
    o.setTest(Z),
      Z &&
        (o.setMask(P.stencilWriteMask),
        o.setFunc(P.stencilFunc, P.stencilRef, P.stencilFuncMask),
        o.setOp(P.stencilFail, P.stencilZFail, P.stencilZPass)),
      Ct(P.polygonOffset, P.polygonOffsetFactor, P.polygonOffsetUnits),
      P.alphaToCoverage === !0
        ? rt(i.SAMPLE_ALPHA_TO_COVERAGE)
        : Rt(i.SAMPLE_ALPHA_TO_COVERAGE);
  }
  function Q(P) {
    S !== P && (P ? i.frontFace(i.CW) : i.frontFace(i.CCW), (S = P));
  }
  function _t(P) {
    P !== ih
      ? (rt(i.CULL_FACE),
        P !== C &&
          (P === fc
            ? i.cullFace(i.BACK)
            : P === sh
            ? i.cullFace(i.FRONT)
            : i.cullFace(i.FRONT_AND_BACK)))
      : Rt(i.CULL_FACE),
      (C = P);
  }
  function at(P) {
    P !== q && (G && i.lineWidth(P), (q = P));
  }
  function Ct(P, ht, V) {
    P
      ? (rt(i.POLYGON_OFFSET_FILL),
        (z !== ht || H !== V) && (i.polygonOffset(ht, V), (z = ht), (H = V)))
      : Rt(i.POLYGON_OFFSET_FILL);
  }
  function mt(P) {
    P ? rt(i.SCISSOR_TEST) : Rt(i.SCISSOR_TEST);
  }
  function w(P) {
    P === void 0 && (P = i.TEXTURE0 + $ - 1),
      ot !== P && (i.activeTexture(P), (ot = P));
  }
  function x(P, ht, V) {
    V === void 0 && (ot === null ? (V = i.TEXTURE0 + $ - 1) : (V = ot));
    let Z = pt[V];
    Z === void 0 && ((Z = { type: void 0, texture: void 0 }), (pt[V] = Z)),
      (Z.type !== P || Z.texture !== ht) &&
        (ot !== V && (i.activeTexture(V), (ot = V)),
        i.bindTexture(P, ht || Mt[P]),
        (Z.type = P),
        (Z.texture = ht));
  }
  function F() {
    let P = pt[ot];
    P !== void 0 &&
      P.type !== void 0 &&
      (i.bindTexture(P.type, null), (P.type = void 0), (P.texture = void 0));
  }
  function W() {
    try {
      i.compressedTexImage2D.apply(i, arguments);
    } catch (P) {
      console.error("THREE.WebGLState:", P);
    }
  }
  function K() {
    try {
      i.compressedTexImage3D.apply(i, arguments);
    } catch (P) {
      console.error("THREE.WebGLState:", P);
    }
  }
  function X() {
    try {
      i.texSubImage2D.apply(i, arguments);
    } catch (P) {
      console.error("THREE.WebGLState:", P);
    }
  }
  function St() {
    try {
      i.texSubImage3D.apply(i, arguments);
    } catch (P) {
      console.error("THREE.WebGLState:", P);
    }
  }
  function lt() {
    try {
      i.compressedTexSubImage2D.apply(i, arguments);
    } catch (P) {
      console.error("THREE.WebGLState:", P);
    }
  }
  function gt() {
    try {
      i.compressedTexSubImage3D.apply(i, arguments);
    } catch (P) {
      console.error("THREE.WebGLState:", P);
    }
  }
  function Ht() {
    try {
      i.texStorage2D.apply(i, arguments);
    } catch (P) {
      console.error("THREE.WebGLState:", P);
    }
  }
  function j() {
    try {
      i.texStorage3D.apply(i, arguments);
    } catch (P) {
      console.error("THREE.WebGLState:", P);
    }
  }
  function xt() {
    try {
      i.texImage2D.apply(i, arguments);
    } catch (P) {
      console.error("THREE.WebGLState:", P);
    }
  }
  function It() {
    try {
      i.texImage3D.apply(i, arguments);
    } catch (P) {
      console.error("THREE.WebGLState:", P);
    }
  }
  function Lt(P) {
    Zt.equals(P) === !1 && (i.scissor(P.x, P.y, P.z, P.w), Zt.copy(P));
  }
  function vt(P) {
    Y.equals(P) === !1 && (i.viewport(P.x, P.y, P.z, P.w), Y.copy(P));
  }
  function Gt(P, ht) {
    let V = l.get(ht);
    V === void 0 && ((V = new WeakMap()), l.set(ht, V));
    let Z = V.get(P);
    Z === void 0 && ((Z = i.getUniformBlockIndex(ht, P.name)), V.set(P, Z));
  }
  function zt(P, ht) {
    let Z = l.get(ht).get(P);
    c.get(ht) !== Z &&
      (i.uniformBlockBinding(ht, Z, P.__bindingPointIndex), c.set(ht, Z));
  }
  function te() {
    i.disable(i.BLEND),
      i.disable(i.CULL_FACE),
      i.disable(i.DEPTH_TEST),
      i.disable(i.POLYGON_OFFSET_FILL),
      i.disable(i.SCISSOR_TEST),
      i.disable(i.STENCIL_TEST),
      i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),
      i.blendEquation(i.FUNC_ADD),
      i.blendFunc(i.ONE, i.ZERO),
      i.blendFuncSeparate(i.ONE, i.ZERO, i.ONE, i.ZERO),
      i.blendColor(0, 0, 0, 0),
      i.colorMask(!0, !0, !0, !0),
      i.clearColor(0, 0, 0, 0),
      i.depthMask(!0),
      i.depthFunc(i.LESS),
      a.setReversed(!1),
      i.clearDepth(1),
      i.stencilMask(4294967295),
      i.stencilFunc(i.ALWAYS, 0, 4294967295),
      i.stencilOp(i.KEEP, i.KEEP, i.KEEP),
      i.clearStencil(0),
      i.cullFace(i.BACK),
      i.frontFace(i.CCW),
      i.polygonOffset(0, 0),
      i.activeTexture(i.TEXTURE0),
      i.bindFramebuffer(i.FRAMEBUFFER, null),
      i.bindFramebuffer(i.DRAW_FRAMEBUFFER, null),
      i.bindFramebuffer(i.READ_FRAMEBUFFER, null),
      i.useProgram(null),
      i.lineWidth(1),
      i.scissor(0, 0, i.canvas.width, i.canvas.height),
      i.viewport(0, 0, i.canvas.width, i.canvas.height),
      (h = {}),
      (ot = null),
      (pt = {}),
      (d = {}),
      (f = new WeakMap()),
      (m = []),
      (g = null),
      (_ = !1),
      (p = null),
      (u = null),
      (b = null),
      (v = null),
      (y = null),
      (L = null),
      (A = null),
      (R = new Vt(0, 0, 0)),
      (N = 0),
      (E = !1),
      (S = null),
      (C = null),
      (q = null),
      (z = null),
      (H = null),
      Zt.set(0, 0, i.canvas.width, i.canvas.height),
      Y.set(0, 0, i.canvas.width, i.canvas.height),
      r.reset(),
      a.reset(),
      o.reset();
  }
  return {
    buffers: { color: r, depth: a, stencil: o },
    enable: rt,
    disable: Rt,
    bindFramebuffer: Dt,
    drawBuffers: Pt,
    useProgram: Wt,
    setBlending: T,
    setMaterial: Tt,
    setFlipSided: Q,
    setCullFace: _t,
    setLineWidth: at,
    setPolygonOffset: Ct,
    setScissorTest: mt,
    activeTexture: w,
    bindTexture: x,
    unbindTexture: F,
    compressedTexImage2D: W,
    compressedTexImage3D: K,
    texImage2D: xt,
    texImage3D: It,
    updateUBOMapping: Gt,
    uniformBlockBinding: zt,
    texStorage2D: Ht,
    texStorage3D: j,
    texSubImage2D: X,
    texSubImage3D: St,
    compressedTexSubImage2D: lt,
    compressedTexSubImage3D: gt,
    scissor: Lt,
    viewport: vt,
    reset: te,
  };
}
function dl(i, t, e, n) {
  let s = Lm(n);
  switch (e) {
    case Tl:
      return i * t;
    case Rl:
      return i * t;
    case Cl:
      return i * t * 2;
    case Il:
      return ((i * t) / s.components) * s.byteLength;
    case Vo:
      return ((i * t) / s.components) * s.byteLength;
    case Pl:
      return ((i * t * 2) / s.components) * s.byteLength;
    case Ho:
      return ((i * t * 2) / s.components) * s.byteLength;
    case Al:
      return ((i * t * 3) / s.components) * s.byteLength;
    case Fe:
      return ((i * t * 4) / s.components) * s.byteLength;
    case Go:
      return ((i * t * 4) / s.components) * s.byteLength;
    case Xs:
    case qs:
      return Math.floor((i + 3) / 4) * Math.floor((t + 3) / 4) * 8;
    case Ys:
    case Zs:
      return Math.floor((i + 3) / 4) * Math.floor((t + 3) / 4) * 16;
    case wa:
    case Ta:
      return (Math.max(i, 16) * Math.max(t, 8)) / 4;
    case ba:
    case Ea:
      return (Math.max(i, 8) * Math.max(t, 8)) / 2;
    case Aa:
    case Ra:
      return Math.floor((i + 3) / 4) * Math.floor((t + 3) / 4) * 8;
    case Ca:
      return Math.floor((i + 3) / 4) * Math.floor((t + 3) / 4) * 16;
    case Ia:
      return Math.floor((i + 3) / 4) * Math.floor((t + 3) / 4) * 16;
    case Pa:
      return Math.floor((i + 4) / 5) * Math.floor((t + 3) / 4) * 16;
    case La:
      return Math.floor((i + 4) / 5) * Math.floor((t + 4) / 5) * 16;
    case Da:
      return Math.floor((i + 5) / 6) * Math.floor((t + 4) / 5) * 16;
    case Ua:
      return Math.floor((i + 5) / 6) * Math.floor((t + 5) / 6) * 16;
    case Na:
      return Math.floor((i + 7) / 8) * Math.floor((t + 4) / 5) * 16;
    case Fa:
      return Math.floor((i + 7) / 8) * Math.floor((t + 5) / 6) * 16;
    case Oa:
      return Math.floor((i + 7) / 8) * Math.floor((t + 7) / 8) * 16;
    case Ba:
      return Math.floor((i + 9) / 10) * Math.floor((t + 4) / 5) * 16;
    case za:
      return Math.floor((i + 9) / 10) * Math.floor((t + 5) / 6) * 16;
    case ka:
      return Math.floor((i + 9) / 10) * Math.floor((t + 7) / 8) * 16;
    case Va:
      return Math.floor((i + 9) / 10) * Math.floor((t + 9) / 10) * 16;
    case Ha:
      return Math.floor((i + 11) / 12) * Math.floor((t + 9) / 10) * 16;
    case Ga:
      return Math.floor((i + 11) / 12) * Math.floor((t + 11) / 12) * 16;
    case Js:
    case Wa:
    case Xa:
      return Math.ceil(i / 4) * Math.ceil(t / 4) * 16;
    case Ll:
    case qa:
      return Math.ceil(i / 4) * Math.ceil(t / 4) * 8;
    case Ya:
    case Za:
      return Math.ceil(i / 4) * Math.ceil(t / 4) * 16;
  }
  throw new Error(`Unable to determine texture byte length for ${e} format.`);
}
function Lm(i) {
  switch (i) {
    case vn:
    case bl:
      return { byteLength: 1, components: 1 };
    case rs:
    case wl:
    case ps:
      return { byteLength: 2, components: 1 };
    case zo:
    case ko:
      return { byteLength: 2, components: 4 };
    case ti:
    case Bo:
    case gn:
      return { byteLength: 4, components: 1 };
    case El:
      return { byteLength: 4, components: 3 };
  }
  throw new Error(`Unknown texture type ${i}.`);
}
function Dm(i, t, e, n, s, r, a) {
  let o = t.has("WEBGL_multisampled_render_to_texture")
      ? t.get("WEBGL_multisampled_render_to_texture")
      : null,
    c =
      typeof navigator > "u" ? !1 : /OculusBrowser/g.test(navigator.userAgent),
    l = new et(),
    h = new WeakMap(),
    d,
    f = new WeakMap(),
    m = !1;
  try {
    m =
      typeof OffscreenCanvas < "u" &&
      new OffscreenCanvas(1, 1).getContext("2d") !== null;
  } catch {}
  function g(w, x) {
    return m ? new OffscreenCanvas(w, x) : Qs("canvas");
  }
  function _(w, x, F) {
    let W = 1,
      K = mt(w);
    if (
      ((K.width > F || K.height > F) && (W = F / Math.max(K.width, K.height)),
      W < 1)
    )
      if (
        (typeof HTMLImageElement < "u" && w instanceof HTMLImageElement) ||
        (typeof HTMLCanvasElement < "u" && w instanceof HTMLCanvasElement) ||
        (typeof ImageBitmap < "u" && w instanceof ImageBitmap) ||
        (typeof VideoFrame < "u" && w instanceof VideoFrame)
      ) {
        let X = Math.floor(W * K.width),
          St = Math.floor(W * K.height);
        d === void 0 && (d = g(X, St));
        let lt = x ? g(X, St) : d;
        return (
          (lt.width = X),
          (lt.height = St),
          lt.getContext("2d").drawImage(w, 0, 0, X, St),
          console.warn(
            "THREE.WebGLRenderer: Texture has been resized from (" +
              K.width +
              "x" +
              K.height +
              ") to (" +
              X +
              "x" +
              St +
              ")."
          ),
          lt
        );
      } else
        return (
          "data" in w &&
            console.warn(
              "THREE.WebGLRenderer: Image in DataTexture is too big (" +
                K.width +
                "x" +
                K.height +
                ")."
            ),
          w
        );
    return w;
  }
  function p(w) {
    return w.generateMipmaps;
  }
  function u(w) {
    i.generateMipmap(w);
  }
  function b(w) {
    return w.isWebGLCubeRenderTarget
      ? i.TEXTURE_CUBE_MAP
      : w.isWebGL3DRenderTarget
      ? i.TEXTURE_3D
      : w.isWebGLArrayRenderTarget || w.isCompressedArrayTexture
      ? i.TEXTURE_2D_ARRAY
      : i.TEXTURE_2D;
  }
  function v(w, x, F, W, K = !1) {
    if (w !== null) {
      if (i[w] !== void 0) return i[w];
      console.warn(
        "THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '" +
          w +
          "'"
      );
    }
    let X = x;
    if (
      (x === i.RED &&
        (F === i.FLOAT && (X = i.R32F),
        F === i.HALF_FLOAT && (X = i.R16F),
        F === i.UNSIGNED_BYTE && (X = i.R8)),
      x === i.RED_INTEGER &&
        (F === i.UNSIGNED_BYTE && (X = i.R8UI),
        F === i.UNSIGNED_SHORT && (X = i.R16UI),
        F === i.UNSIGNED_INT && (X = i.R32UI),
        F === i.BYTE && (X = i.R8I),
        F === i.SHORT && (X = i.R16I),
        F === i.INT && (X = i.R32I)),
      x === i.RG &&
        (F === i.FLOAT && (X = i.RG32F),
        F === i.HALF_FLOAT && (X = i.RG16F),
        F === i.UNSIGNED_BYTE && (X = i.RG8)),
      x === i.RG_INTEGER &&
        (F === i.UNSIGNED_BYTE && (X = i.RG8UI),
        F === i.UNSIGNED_SHORT && (X = i.RG16UI),
        F === i.UNSIGNED_INT && (X = i.RG32UI),
        F === i.BYTE && (X = i.RG8I),
        F === i.SHORT && (X = i.RG16I),
        F === i.INT && (X = i.RG32I)),
      x === i.RGB_INTEGER &&
        (F === i.UNSIGNED_BYTE && (X = i.RGB8UI),
        F === i.UNSIGNED_SHORT && (X = i.RGB16UI),
        F === i.UNSIGNED_INT && (X = i.RGB32UI),
        F === i.BYTE && (X = i.RGB8I),
        F === i.SHORT && (X = i.RGB16I),
        F === i.INT && (X = i.RGB32I)),
      x === i.RGBA_INTEGER &&
        (F === i.UNSIGNED_BYTE && (X = i.RGBA8UI),
        F === i.UNSIGNED_SHORT && (X = i.RGBA16UI),
        F === i.UNSIGNED_INT && (X = i.RGBA32UI),
        F === i.BYTE && (X = i.RGBA8I),
        F === i.SHORT && (X = i.RGBA16I),
        F === i.INT && (X = i.RGBA32I)),
      x === i.RGB && F === i.UNSIGNED_INT_5_9_9_9_REV && (X = i.RGB9_E5),
      x === i.RGBA)
    ) {
      let St = K ? vr : Xt.getTransfer(W);
      F === i.FLOAT && (X = i.RGBA32F),
        F === i.HALF_FLOAT && (X = i.RGBA16F),
        F === i.UNSIGNED_BYTE && (X = St === jt ? i.SRGB8_ALPHA8 : i.RGBA8),
        F === i.UNSIGNED_SHORT_4_4_4_4 && (X = i.RGBA4),
        F === i.UNSIGNED_SHORT_5_5_5_1 && (X = i.RGB5_A1);
    }
    return (
      (X === i.R16F ||
        X === i.R32F ||
        X === i.RG16F ||
        X === i.RG32F ||
        X === i.RGBA16F ||
        X === i.RGBA32F) &&
        t.get("EXT_color_buffer_float"),
      X
    );
  }
  function y(w, x) {
    let F;
    return (
      w
        ? x === null || x === ti || x === Ui
          ? (F = i.DEPTH24_STENCIL8)
          : x === gn
          ? (F = i.DEPTH32F_STENCIL8)
          : x === rs &&
            ((F = i.DEPTH24_STENCIL8),
            console.warn(
              "DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment."
            ))
        : x === null || x === ti || x === Ui
        ? (F = i.DEPTH_COMPONENT24)
        : x === gn
        ? (F = i.DEPTH_COMPONENT32F)
        : x === rs && (F = i.DEPTH_COMPONENT16),
      F
    );
  }
  function L(w, x) {
    return p(w) === !0 ||
      (w.isFramebufferTexture && w.minFilter !== ye && w.minFilter !== we)
      ? Math.log2(Math.max(x.width, x.height)) + 1
      : w.mipmaps !== void 0 && w.mipmaps.length > 0
      ? w.mipmaps.length
      : w.isCompressedTexture && Array.isArray(w.image)
      ? x.mipmaps.length
      : 1;
  }
  function A(w) {
    let x = w.target;
    x.removeEventListener("dispose", A), N(x), x.isVideoTexture && h.delete(x);
  }
  function R(w) {
    let x = w.target;
    x.removeEventListener("dispose", R), S(x);
  }
  function N(w) {
    let x = n.get(w);
    if (x.__webglInit === void 0) return;
    let F = w.source,
      W = f.get(F);
    if (W) {
      let K = W[x.__cacheKey];
      K.usedTimes--,
        K.usedTimes === 0 && E(w),
        Object.keys(W).length === 0 && f.delete(F);
    }
    n.remove(w);
  }
  function E(w) {
    let x = n.get(w);
    i.deleteTexture(x.__webglTexture);
    let F = w.source,
      W = f.get(F);
    delete W[x.__cacheKey], a.memory.textures--;
  }
  function S(w) {
    let x = n.get(w);
    if (
      (w.depthTexture && (w.depthTexture.dispose(), n.remove(w.depthTexture)),
      w.isWebGLCubeRenderTarget)
    )
      for (let W = 0; W < 6; W++) {
        if (Array.isArray(x.__webglFramebuffer[W]))
          for (let K = 0; K < x.__webglFramebuffer[W].length; K++)
            i.deleteFramebuffer(x.__webglFramebuffer[W][K]);
        else i.deleteFramebuffer(x.__webglFramebuffer[W]);
        x.__webglDepthbuffer && i.deleteRenderbuffer(x.__webglDepthbuffer[W]);
      }
    else {
      if (Array.isArray(x.__webglFramebuffer))
        for (let W = 0; W < x.__webglFramebuffer.length; W++)
          i.deleteFramebuffer(x.__webglFramebuffer[W]);
      else i.deleteFramebuffer(x.__webglFramebuffer);
      if (
        (x.__webglDepthbuffer && i.deleteRenderbuffer(x.__webglDepthbuffer),
        x.__webglMultisampledFramebuffer &&
          i.deleteFramebuffer(x.__webglMultisampledFramebuffer),
        x.__webglColorRenderbuffer)
      )
        for (let W = 0; W < x.__webglColorRenderbuffer.length; W++)
          x.__webglColorRenderbuffer[W] &&
            i.deleteRenderbuffer(x.__webglColorRenderbuffer[W]);
      x.__webglDepthRenderbuffer &&
        i.deleteRenderbuffer(x.__webglDepthRenderbuffer);
    }
    let F = w.textures;
    for (let W = 0, K = F.length; W < K; W++) {
      let X = n.get(F[W]);
      X.__webglTexture &&
        (i.deleteTexture(X.__webglTexture), a.memory.textures--),
        n.remove(F[W]);
    }
    n.remove(w);
  }
  let C = 0;
  function q() {
    C = 0;
  }
  function z() {
    let w = C;
    return (
      w >= s.maxTextures &&
        console.warn(
          "THREE.WebGLTextures: Trying to use " +
            w +
            " texture units while this GPU supports only " +
            s.maxTextures
        ),
      (C += 1),
      w
    );
  }
  function H(w) {
    let x = [];
    return (
      x.push(w.wrapS),
      x.push(w.wrapT),
      x.push(w.wrapR || 0),
      x.push(w.magFilter),
      x.push(w.minFilter),
      x.push(w.anisotropy),
      x.push(w.internalFormat),
      x.push(w.format),
      x.push(w.type),
      x.push(w.generateMipmaps),
      x.push(w.premultiplyAlpha),
      x.push(w.flipY),
      x.push(w.unpackAlignment),
      x.push(w.colorSpace),
      x.join()
    );
  }
  function $(w, x) {
    let F = n.get(w);
    if (
      (w.isVideoTexture && at(w),
      w.isRenderTargetTexture === !1 &&
        w.version > 0 &&
        F.__version !== w.version)
    ) {
      let W = w.image;
      if (W === null)
        console.warn(
          "THREE.WebGLRenderer: Texture marked for update but no image data found."
        );
      else if (W.complete === !1)
        console.warn(
          "THREE.WebGLRenderer: Texture marked for update but image is incomplete"
        );
      else {
        Y(F, w, x);
        return;
      }
    }
    e.bindTexture(i.TEXTURE_2D, F.__webglTexture, i.TEXTURE0 + x);
  }
  function G(w, x) {
    let F = n.get(w);
    if (w.version > 0 && F.__version !== w.version) {
      Y(F, w, x);
      return;
    }
    e.bindTexture(i.TEXTURE_2D_ARRAY, F.__webglTexture, i.TEXTURE0 + x);
  }
  function tt(w, x) {
    let F = n.get(w);
    if (w.version > 0 && F.__version !== w.version) {
      Y(F, w, x);
      return;
    }
    e.bindTexture(i.TEXTURE_3D, F.__webglTexture, i.TEXTURE0 + x);
  }
  function k(w, x) {
    let F = n.get(w);
    if (w.version > 0 && F.__version !== w.version) {
      it(F, w, x);
      return;
    }
    e.bindTexture(i.TEXTURE_CUBE_MAP, F.__webglTexture, i.TEXTURE0 + x);
  }
  let ot = { [ss]: i.REPEAT, [jn]: i.CLAMP_TO_EDGE, [Sa]: i.MIRRORED_REPEAT },
    pt = {
      [ye]: i.NEAREST,
      [Ph]: i.NEAREST_MIPMAP_NEAREST,
      [ys]: i.NEAREST_MIPMAP_LINEAR,
      [we]: i.LINEAR,
      [Lr]: i.LINEAR_MIPMAP_NEAREST,
      [$e]: i.LINEAR_MIPMAP_LINEAR,
    },
    yt = {
      [Nh]: i.NEVER,
      [Vh]: i.ALWAYS,
      [Fh]: i.LESS,
      [Ul]: i.LEQUAL,
      [Oh]: i.EQUAL,
      [kh]: i.GEQUAL,
      [Bh]: i.GREATER,
      [zh]: i.NOTEQUAL,
    };
  function Nt(w, x) {
    if (
      (x.type === gn &&
        t.has("OES_texture_float_linear") === !1 &&
        (x.magFilter === we ||
          x.magFilter === Lr ||
          x.magFilter === ys ||
          x.magFilter === $e ||
          x.minFilter === we ||
          x.minFilter === Lr ||
          x.minFilter === ys ||
          x.minFilter === $e) &&
        console.warn(
          "THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."
        ),
      i.texParameteri(w, i.TEXTURE_WRAP_S, ot[x.wrapS]),
      i.texParameteri(w, i.TEXTURE_WRAP_T, ot[x.wrapT]),
      (w === i.TEXTURE_3D || w === i.TEXTURE_2D_ARRAY) &&
        i.texParameteri(w, i.TEXTURE_WRAP_R, ot[x.wrapR]),
      i.texParameteri(w, i.TEXTURE_MAG_FILTER, pt[x.magFilter]),
      i.texParameteri(w, i.TEXTURE_MIN_FILTER, pt[x.minFilter]),
      x.compareFunction &&
        (i.texParameteri(w, i.TEXTURE_COMPARE_MODE, i.COMPARE_REF_TO_TEXTURE),
        i.texParameteri(w, i.TEXTURE_COMPARE_FUNC, yt[x.compareFunction])),
      t.has("EXT_texture_filter_anisotropic") === !0)
    ) {
      if (
        x.magFilter === ye ||
        (x.minFilter !== ys && x.minFilter !== $e) ||
        (x.type === gn && t.has("OES_texture_float_linear") === !1)
      )
        return;
      if (x.anisotropy > 1 || n.get(x).__currentAnisotropy) {
        let F = t.get("EXT_texture_filter_anisotropic");
        i.texParameterf(
          w,
          F.TEXTURE_MAX_ANISOTROPY_EXT,
          Math.min(x.anisotropy, s.getMaxAnisotropy())
        ),
          (n.get(x).__currentAnisotropy = x.anisotropy);
      }
    }
  }
  function Zt(w, x) {
    let F = !1;
    w.__webglInit === void 0 &&
      ((w.__webglInit = !0), x.addEventListener("dispose", A));
    let W = x.source,
      K = f.get(W);
    K === void 0 && ((K = {}), f.set(W, K));
    let X = H(x);
    if (X !== w.__cacheKey) {
      K[X] === void 0 &&
        ((K[X] = { texture: i.createTexture(), usedTimes: 0 }),
        a.memory.textures++,
        (F = !0)),
        K[X].usedTimes++;
      let St = K[w.__cacheKey];
      St !== void 0 &&
        (K[w.__cacheKey].usedTimes--, St.usedTimes === 0 && E(x)),
        (w.__cacheKey = X),
        (w.__webglTexture = K[X].texture);
    }
    return F;
  }
  function Y(w, x, F) {
    let W = i.TEXTURE_2D;
    (x.isDataArrayTexture || x.isCompressedArrayTexture) &&
      (W = i.TEXTURE_2D_ARRAY),
      x.isData3DTexture && (W = i.TEXTURE_3D);
    let K = Zt(w, x),
      X = x.source;
    e.bindTexture(W, w.__webglTexture, i.TEXTURE0 + F);
    let St = n.get(X);
    if (X.version !== St.__version || K === !0) {
      e.activeTexture(i.TEXTURE0 + F);
      let lt = Xt.getPrimaries(Xt.workingColorSpace),
        gt = x.colorSpace === sn ? null : Xt.getPrimaries(x.colorSpace),
        Ht =
          x.colorSpace === sn || lt === gt ? i.NONE : i.BROWSER_DEFAULT_WEBGL;
      i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL, x.flipY),
        i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, x.premultiplyAlpha),
        i.pixelStorei(i.UNPACK_ALIGNMENT, x.unpackAlignment),
        i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL, Ht);
      let j = _(x.image, !1, s.maxTextureSize);
      j = Ct(x, j);
      let xt = r.convert(x.format, x.colorSpace),
        It = r.convert(x.type),
        Lt = v(x.internalFormat, xt, It, x.colorSpace, x.isVideoTexture);
      Nt(W, x);
      let vt,
        Gt = x.mipmaps,
        zt = x.isVideoTexture !== !0,
        te = St.__version === void 0 || K === !0,
        P = X.dataReady,
        ht = L(x, j);
      if (x.isDepthTexture)
        (Lt = y(x.format === Ni, x.type)),
          te &&
            (zt
              ? e.texStorage2D(i.TEXTURE_2D, 1, Lt, j.width, j.height)
              : e.texImage2D(
                  i.TEXTURE_2D,
                  0,
                  Lt,
                  j.width,
                  j.height,
                  0,
                  xt,
                  It,
                  null
                ));
      else if (x.isDataTexture)
        if (Gt.length > 0) {
          zt &&
            te &&
            e.texStorage2D(i.TEXTURE_2D, ht, Lt, Gt[0].width, Gt[0].height);
          for (let V = 0, Z = Gt.length; V < Z; V++)
            (vt = Gt[V]),
              zt
                ? P &&
                  e.texSubImage2D(
                    i.TEXTURE_2D,
                    V,
                    0,
                    0,
                    vt.width,
                    vt.height,
                    xt,
                    It,
                    vt.data
                  )
                : e.texImage2D(
                    i.TEXTURE_2D,
                    V,
                    Lt,
                    vt.width,
                    vt.height,
                    0,
                    xt,
                    It,
                    vt.data
                  );
          x.generateMipmaps = !1;
        } else
          zt
            ? (te && e.texStorage2D(i.TEXTURE_2D, ht, Lt, j.width, j.height),
              P &&
                e.texSubImage2D(
                  i.TEXTURE_2D,
                  0,
                  0,
                  0,
                  j.width,
                  j.height,
                  xt,
                  It,
                  j.data
                ))
            : e.texImage2D(
                i.TEXTURE_2D,
                0,
                Lt,
                j.width,
                j.height,
                0,
                xt,
                It,
                j.data
              );
      else if (x.isCompressedTexture)
        if (x.isCompressedArrayTexture) {
          zt &&
            te &&
            e.texStorage3D(
              i.TEXTURE_2D_ARRAY,
              ht,
              Lt,
              Gt[0].width,
              Gt[0].height,
              j.depth
            );
          for (let V = 0, Z = Gt.length; V < Z; V++)
            if (((vt = Gt[V]), x.format !== Fe))
              if (xt !== null)
                if (zt) {
                  if (P)
                    if (x.layerUpdates.size > 0) {
                      let ft = dl(vt.width, vt.height, x.format, x.type);
                      for (let ut of x.layerUpdates) {
                        let Ft = vt.data.subarray(
                          (ut * ft) / vt.data.BYTES_PER_ELEMENT,
                          ((ut + 1) * ft) / vt.data.BYTES_PER_ELEMENT
                        );
                        e.compressedTexSubImage3D(
                          i.TEXTURE_2D_ARRAY,
                          V,
                          0,
                          0,
                          ut,
                          vt.width,
                          vt.height,
                          1,
                          xt,
                          Ft
                        );
                      }
                      x.clearLayerUpdates();
                    } else
                      e.compressedTexSubImage3D(
                        i.TEXTURE_2D_ARRAY,
                        V,
                        0,
                        0,
                        0,
                        vt.width,
                        vt.height,
                        j.depth,
                        xt,
                        vt.data
                      );
                } else
                  e.compressedTexImage3D(
                    i.TEXTURE_2D_ARRAY,
                    V,
                    Lt,
                    vt.width,
                    vt.height,
                    j.depth,
                    0,
                    vt.data,
                    0,
                    0
                  );
              else
                console.warn(
                  "THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"
                );
            else
              zt
                ? P &&
                  e.texSubImage3D(
                    i.TEXTURE_2D_ARRAY,
                    V,
                    0,
                    0,
                    0,
                    vt.width,
                    vt.height,
                    j.depth,
                    xt,
                    It,
                    vt.data
                  )
                : e.texImage3D(
                    i.TEXTURE_2D_ARRAY,
                    V,
                    Lt,
                    vt.width,
                    vt.height,
                    j.depth,
                    0,
                    xt,
                    It,
                    vt.data
                  );
        } else {
          zt &&
            te &&
            e.texStorage2D(i.TEXTURE_2D, ht, Lt, Gt[0].width, Gt[0].height);
          for (let V = 0, Z = Gt.length; V < Z; V++)
            (vt = Gt[V]),
              x.format !== Fe
                ? xt !== null
                  ? zt
                    ? P &&
                      e.compressedTexSubImage2D(
                        i.TEXTURE_2D,
                        V,
                        0,
                        0,
                        vt.width,
                        vt.height,
                        xt,
                        vt.data
                      )
                    : e.compressedTexImage2D(
                        i.TEXTURE_2D,
                        V,
                        Lt,
                        vt.width,
                        vt.height,
                        0,
                        vt.data
                      )
                  : console.warn(
                      "THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"
                    )
                : zt
                ? P &&
                  e.texSubImage2D(
                    i.TEXTURE_2D,
                    V,
                    0,
                    0,
                    vt.width,
                    vt.height,
                    xt,
                    It,
                    vt.data
                  )
                : e.texImage2D(
                    i.TEXTURE_2D,
                    V,
                    Lt,
                    vt.width,
                    vt.height,
                    0,
                    xt,
                    It,
                    vt.data
                  );
        }
      else if (x.isDataArrayTexture)
        if (zt) {
          if (
            (te &&
              e.texStorage3D(
                i.TEXTURE_2D_ARRAY,
                ht,
                Lt,
                j.width,
                j.height,
                j.depth
              ),
            P)
          )
            if (x.layerUpdates.size > 0) {
              let V = dl(j.width, j.height, x.format, x.type);
              for (let Z of x.layerUpdates) {
                let ft = j.data.subarray(
                  (Z * V) / j.data.BYTES_PER_ELEMENT,
                  ((Z + 1) * V) / j.data.BYTES_PER_ELEMENT
                );
                e.texSubImage3D(
                  i.TEXTURE_2D_ARRAY,
                  0,
                  0,
                  0,
                  Z,
                  j.width,
                  j.height,
                  1,
                  xt,
                  It,
                  ft
                );
              }
              x.clearLayerUpdates();
            } else
              e.texSubImage3D(
                i.TEXTURE_2D_ARRAY,
                0,
                0,
                0,
                0,
                j.width,
                j.height,
                j.depth,
                xt,
                It,
                j.data
              );
        } else
          e.texImage3D(
            i.TEXTURE_2D_ARRAY,
            0,
            Lt,
            j.width,
            j.height,
            j.depth,
            0,
            xt,
            It,
            j.data
          );
      else if (x.isData3DTexture)
        zt
          ? (te &&
              e.texStorage3D(i.TEXTURE_3D, ht, Lt, j.width, j.height, j.depth),
            P &&
              e.texSubImage3D(
                i.TEXTURE_3D,
                0,
                0,
                0,
                0,
                j.width,
                j.height,
                j.depth,
                xt,
                It,
                j.data
              ))
          : e.texImage3D(
              i.TEXTURE_3D,
              0,
              Lt,
              j.width,
              j.height,
              j.depth,
              0,
              xt,
              It,
              j.data
            );
      else if (x.isFramebufferTexture) {
        if (te)
          if (zt) e.texStorage2D(i.TEXTURE_2D, ht, Lt, j.width, j.height);
          else {
            let V = j.width,
              Z = j.height;
            for (let ft = 0; ft < ht; ft++)
              e.texImage2D(i.TEXTURE_2D, ft, Lt, V, Z, 0, xt, It, null),
                (V >>= 1),
                (Z >>= 1);
          }
      } else if (Gt.length > 0) {
        if (zt && te) {
          let V = mt(Gt[0]);
          e.texStorage2D(i.TEXTURE_2D, ht, Lt, V.width, V.height);
        }
        for (let V = 0, Z = Gt.length; V < Z; V++)
          (vt = Gt[V]),
            zt
              ? P && e.texSubImage2D(i.TEXTURE_2D, V, 0, 0, xt, It, vt)
              : e.texImage2D(i.TEXTURE_2D, V, Lt, xt, It, vt);
        x.generateMipmaps = !1;
      } else if (zt) {
        if (te) {
          let V = mt(j);
          e.texStorage2D(i.TEXTURE_2D, ht, Lt, V.width, V.height);
        }
        P && e.texSubImage2D(i.TEXTURE_2D, 0, 0, 0, xt, It, j);
      } else e.texImage2D(i.TEXTURE_2D, 0, Lt, xt, It, j);
      p(x) && u(W), (St.__version = X.version), x.onUpdate && x.onUpdate(x);
    }
    w.__version = x.version;
  }
  function it(w, x, F) {
    if (x.image.length !== 6) return;
    let W = Zt(w, x),
      K = x.source;
    e.bindTexture(i.TEXTURE_CUBE_MAP, w.__webglTexture, i.TEXTURE0 + F);
    let X = n.get(K);
    if (K.version !== X.__version || W === !0) {
      e.activeTexture(i.TEXTURE0 + F);
      let St = Xt.getPrimaries(Xt.workingColorSpace),
        lt = x.colorSpace === sn ? null : Xt.getPrimaries(x.colorSpace),
        gt =
          x.colorSpace === sn || St === lt ? i.NONE : i.BROWSER_DEFAULT_WEBGL;
      i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL, x.flipY),
        i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, x.premultiplyAlpha),
        i.pixelStorei(i.UNPACK_ALIGNMENT, x.unpackAlignment),
        i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL, gt);
      let Ht = x.isCompressedTexture || x.image[0].isCompressedTexture,
        j = x.image[0] && x.image[0].isDataTexture,
        xt = [];
      for (let Z = 0; Z < 6; Z++)
        !Ht && !j
          ? (xt[Z] = _(x.image[Z], !0, s.maxCubemapSize))
          : (xt[Z] = j ? x.image[Z].image : x.image[Z]),
          (xt[Z] = Ct(x, xt[Z]));
      let It = xt[0],
        Lt = r.convert(x.format, x.colorSpace),
        vt = r.convert(x.type),
        Gt = v(x.internalFormat, Lt, vt, x.colorSpace),
        zt = x.isVideoTexture !== !0,
        te = X.__version === void 0 || W === !0,
        P = K.dataReady,
        ht = L(x, It);
      Nt(i.TEXTURE_CUBE_MAP, x);
      let V;
      if (Ht) {
        zt &&
          te &&
          e.texStorage2D(i.TEXTURE_CUBE_MAP, ht, Gt, It.width, It.height);
        for (let Z = 0; Z < 6; Z++) {
          V = xt[Z].mipmaps;
          for (let ft = 0; ft < V.length; ft++) {
            let ut = V[ft];
            x.format !== Fe
              ? Lt !== null
                ? zt
                  ? P &&
                    e.compressedTexSubImage2D(
                      i.TEXTURE_CUBE_MAP_POSITIVE_X + Z,
                      ft,
                      0,
                      0,
                      ut.width,
                      ut.height,
                      Lt,
                      ut.data
                    )
                  : e.compressedTexImage2D(
                      i.TEXTURE_CUBE_MAP_POSITIVE_X + Z,
                      ft,
                      Gt,
                      ut.width,
                      ut.height,
                      0,
                      ut.data
                    )
                : console.warn(
                    "THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"
                  )
              : zt
              ? P &&
                e.texSubImage2D(
                  i.TEXTURE_CUBE_MAP_POSITIVE_X + Z,
                  ft,
                  0,
                  0,
                  ut.width,
                  ut.height,
                  Lt,
                  vt,
                  ut.data
                )
              : e.texImage2D(
                  i.TEXTURE_CUBE_MAP_POSITIVE_X + Z,
                  ft,
                  Gt,
                  ut.width,
                  ut.height,
                  0,
                  Lt,
                  vt,
                  ut.data
                );
          }
        }
      } else {
        if (((V = x.mipmaps), zt && te)) {
          V.length > 0 && ht++;
          let Z = mt(xt[0]);
          e.texStorage2D(i.TEXTURE_CUBE_MAP, ht, Gt, Z.width, Z.height);
        }
        for (let Z = 0; Z < 6; Z++)
          if (j) {
            zt
              ? P &&
                e.texSubImage2D(
                  i.TEXTURE_CUBE_MAP_POSITIVE_X + Z,
                  0,
                  0,
                  0,
                  xt[Z].width,
                  xt[Z].height,
                  Lt,
                  vt,
                  xt[Z].data
                )
              : e.texImage2D(
                  i.TEXTURE_CUBE_MAP_POSITIVE_X + Z,
                  0,
                  Gt,
                  xt[Z].width,
                  xt[Z].height,
                  0,
                  Lt,
                  vt,
                  xt[Z].data
                );
            for (let ft = 0; ft < V.length; ft++) {
              let Ft = V[ft].image[Z].image;
              zt
                ? P &&
                  e.texSubImage2D(
                    i.TEXTURE_CUBE_MAP_POSITIVE_X + Z,
                    ft + 1,
                    0,
                    0,
                    Ft.width,
                    Ft.height,
                    Lt,
                    vt,
                    Ft.data
                  )
                : e.texImage2D(
                    i.TEXTURE_CUBE_MAP_POSITIVE_X + Z,
                    ft + 1,
                    Gt,
                    Ft.width,
                    Ft.height,
                    0,
                    Lt,
                    vt,
                    Ft.data
                  );
            }
          } else {
            zt
              ? P &&
                e.texSubImage2D(
                  i.TEXTURE_CUBE_MAP_POSITIVE_X + Z,
                  0,
                  0,
                  0,
                  Lt,
                  vt,
                  xt[Z]
                )
              : e.texImage2D(
                  i.TEXTURE_CUBE_MAP_POSITIVE_X + Z,
                  0,
                  Gt,
                  Lt,
                  vt,
                  xt[Z]
                );
            for (let ft = 0; ft < V.length; ft++) {
              let ut = V[ft];
              zt
                ? P &&
                  e.texSubImage2D(
                    i.TEXTURE_CUBE_MAP_POSITIVE_X + Z,
                    ft + 1,
                    0,
                    0,
                    Lt,
                    vt,
                    ut.image[Z]
                  )
                : e.texImage2D(
                    i.TEXTURE_CUBE_MAP_POSITIVE_X + Z,
                    ft + 1,
                    Gt,
                    Lt,
                    vt,
                    ut.image[Z]
                  );
            }
          }
      }
      p(x) && u(i.TEXTURE_CUBE_MAP),
        (X.__version = K.version),
        x.onUpdate && x.onUpdate(x);
    }
    w.__version = x.version;
  }
  function Mt(w, x, F, W, K, X) {
    let St = r.convert(F.format, F.colorSpace),
      lt = r.convert(F.type),
      gt = v(F.internalFormat, St, lt, F.colorSpace),
      Ht = n.get(x),
      j = n.get(F);
    if (((j.__renderTarget = x), !Ht.__hasExternalTextures)) {
      let xt = Math.max(1, x.width >> X),
        It = Math.max(1, x.height >> X);
      K === i.TEXTURE_3D || K === i.TEXTURE_2D_ARRAY
        ? e.texImage3D(K, X, gt, xt, It, x.depth, 0, St, lt, null)
        : e.texImage2D(K, X, gt, xt, It, 0, St, lt, null);
    }
    e.bindFramebuffer(i.FRAMEBUFFER, w),
      _t(x)
        ? o.framebufferTexture2DMultisampleEXT(
            i.FRAMEBUFFER,
            W,
            K,
            j.__webglTexture,
            0,
            Q(x)
          )
        : (K === i.TEXTURE_2D ||
            (K >= i.TEXTURE_CUBE_MAP_POSITIVE_X &&
              K <= i.TEXTURE_CUBE_MAP_NEGATIVE_Z)) &&
          i.framebufferTexture2D(i.FRAMEBUFFER, W, K, j.__webglTexture, X),
      e.bindFramebuffer(i.FRAMEBUFFER, null);
  }
  function rt(w, x, F) {
    if ((i.bindRenderbuffer(i.RENDERBUFFER, w), x.depthBuffer)) {
      let W = x.depthTexture,
        K = W && W.isDepthTexture ? W.type : null,
        X = y(x.stencilBuffer, K),
        St = x.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT,
        lt = Q(x);
      _t(x)
        ? o.renderbufferStorageMultisampleEXT(
            i.RENDERBUFFER,
            lt,
            X,
            x.width,
            x.height
          )
        : F
        ? i.renderbufferStorageMultisample(
            i.RENDERBUFFER,
            lt,
            X,
            x.width,
            x.height
          )
        : i.renderbufferStorage(i.RENDERBUFFER, X, x.width, x.height),
        i.framebufferRenderbuffer(i.FRAMEBUFFER, St, i.RENDERBUFFER, w);
    } else {
      let W = x.textures;
      for (let K = 0; K < W.length; K++) {
        let X = W[K],
          St = r.convert(X.format, X.colorSpace),
          lt = r.convert(X.type),
          gt = v(X.internalFormat, St, lt, X.colorSpace),
          Ht = Q(x);
        F && _t(x) === !1
          ? i.renderbufferStorageMultisample(
              i.RENDERBUFFER,
              Ht,
              gt,
              x.width,
              x.height
            )
          : _t(x)
          ? o.renderbufferStorageMultisampleEXT(
              i.RENDERBUFFER,
              Ht,
              gt,
              x.width,
              x.height
            )
          : i.renderbufferStorage(i.RENDERBUFFER, gt, x.width, x.height);
      }
    }
    i.bindRenderbuffer(i.RENDERBUFFER, null);
  }
  function Rt(w, x) {
    if (x && x.isWebGLCubeRenderTarget)
      throw new Error(
        "Depth Texture with cube render targets is not supported"
      );
    if (
      (e.bindFramebuffer(i.FRAMEBUFFER, w),
      !(x.depthTexture && x.depthTexture.isDepthTexture))
    )
      throw new Error(
        "renderTarget.depthTexture must be an instance of THREE.DepthTexture"
      );
    let W = n.get(x.depthTexture);
    (W.__renderTarget = x),
      (!W.__webglTexture ||
        x.depthTexture.image.width !== x.width ||
        x.depthTexture.image.height !== x.height) &&
        ((x.depthTexture.image.width = x.width),
        (x.depthTexture.image.height = x.height),
        (x.depthTexture.needsUpdate = !0)),
      $(x.depthTexture, 0);
    let K = W.__webglTexture,
      X = Q(x);
    if (x.depthTexture.format === Ri)
      _t(x)
        ? o.framebufferTexture2DMultisampleEXT(
            i.FRAMEBUFFER,
            i.DEPTH_ATTACHMENT,
            i.TEXTURE_2D,
            K,
            0,
            X
          )
        : i.framebufferTexture2D(
            i.FRAMEBUFFER,
            i.DEPTH_ATTACHMENT,
            i.TEXTURE_2D,
            K,
            0
          );
    else if (x.depthTexture.format === Ni)
      _t(x)
        ? o.framebufferTexture2DMultisampleEXT(
            i.FRAMEBUFFER,
            i.DEPTH_STENCIL_ATTACHMENT,
            i.TEXTURE_2D,
            K,
            0,
            X
          )
        : i.framebufferTexture2D(
            i.FRAMEBUFFER,
            i.DEPTH_STENCIL_ATTACHMENT,
            i.TEXTURE_2D,
            K,
            0
          );
    else throw new Error("Unknown depthTexture format");
  }
  function Dt(w) {
    let x = n.get(w),
      F = w.isWebGLCubeRenderTarget === !0;
    if (x.__boundDepthTexture !== w.depthTexture) {
      let W = w.depthTexture;
      if ((x.__depthDisposeCallback && x.__depthDisposeCallback(), W)) {
        let K = () => {
          delete x.__boundDepthTexture,
            delete x.__depthDisposeCallback,
            W.removeEventListener("dispose", K);
        };
        W.addEventListener("dispose", K), (x.__depthDisposeCallback = K);
      }
      x.__boundDepthTexture = W;
    }
    if (w.depthTexture && !x.__autoAllocateDepthBuffer) {
      if (F)
        throw new Error(
          "target.depthTexture not supported in Cube render targets"
        );
      Rt(x.__webglFramebuffer, w);
    } else if (F) {
      x.__webglDepthbuffer = [];
      for (let W = 0; W < 6; W++)
        if (
          (e.bindFramebuffer(i.FRAMEBUFFER, x.__webglFramebuffer[W]),
          x.__webglDepthbuffer[W] === void 0)
        )
          (x.__webglDepthbuffer[W] = i.createRenderbuffer()),
            rt(x.__webglDepthbuffer[W], w, !1);
        else {
          let K = w.stencilBuffer
              ? i.DEPTH_STENCIL_ATTACHMENT
              : i.DEPTH_ATTACHMENT,
            X = x.__webglDepthbuffer[W];
          i.bindRenderbuffer(i.RENDERBUFFER, X),
            i.framebufferRenderbuffer(i.FRAMEBUFFER, K, i.RENDERBUFFER, X);
        }
    } else if (
      (e.bindFramebuffer(i.FRAMEBUFFER, x.__webglFramebuffer),
      x.__webglDepthbuffer === void 0)
    )
      (x.__webglDepthbuffer = i.createRenderbuffer()),
        rt(x.__webglDepthbuffer, w, !1);
    else {
      let W = w.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT,
        K = x.__webglDepthbuffer;
      i.bindRenderbuffer(i.RENDERBUFFER, K),
        i.framebufferRenderbuffer(i.FRAMEBUFFER, W, i.RENDERBUFFER, K);
    }
    e.bindFramebuffer(i.FRAMEBUFFER, null);
  }
  function Pt(w, x, F) {
    let W = n.get(w);
    x !== void 0 &&
      Mt(
        W.__webglFramebuffer,
        w,
        w.texture,
        i.COLOR_ATTACHMENT0,
        i.TEXTURE_2D,
        0
      ),
      F !== void 0 && Dt(w);
  }
  function Wt(w) {
    let x = w.texture,
      F = n.get(w),
      W = n.get(x);
    w.addEventListener("dispose", R);
    let K = w.textures,
      X = w.isWebGLCubeRenderTarget === !0,
      St = K.length > 1;
    if (
      (St ||
        (W.__webglTexture === void 0 && (W.__webglTexture = i.createTexture()),
        (W.__version = x.version),
        a.memory.textures++),
      X)
    ) {
      F.__webglFramebuffer = [];
      for (let lt = 0; lt < 6; lt++)
        if (x.mipmaps && x.mipmaps.length > 0) {
          F.__webglFramebuffer[lt] = [];
          for (let gt = 0; gt < x.mipmaps.length; gt++)
            F.__webglFramebuffer[lt][gt] = i.createFramebuffer();
        } else F.__webglFramebuffer[lt] = i.createFramebuffer();
    } else {
      if (x.mipmaps && x.mipmaps.length > 0) {
        F.__webglFramebuffer = [];
        for (let lt = 0; lt < x.mipmaps.length; lt++)
          F.__webglFramebuffer[lt] = i.createFramebuffer();
      } else F.__webglFramebuffer = i.createFramebuffer();
      if (St)
        for (let lt = 0, gt = K.length; lt < gt; lt++) {
          let Ht = n.get(K[lt]);
          Ht.__webglTexture === void 0 &&
            ((Ht.__webglTexture = i.createTexture()), a.memory.textures++);
        }
      if (w.samples > 0 && _t(w) === !1) {
        (F.__webglMultisampledFramebuffer = i.createFramebuffer()),
          (F.__webglColorRenderbuffer = []),
          e.bindFramebuffer(i.FRAMEBUFFER, F.__webglMultisampledFramebuffer);
        for (let lt = 0; lt < K.length; lt++) {
          let gt = K[lt];
          (F.__webglColorRenderbuffer[lt] = i.createRenderbuffer()),
            i.bindRenderbuffer(i.RENDERBUFFER, F.__webglColorRenderbuffer[lt]);
          let Ht = r.convert(gt.format, gt.colorSpace),
            j = r.convert(gt.type),
            xt = v(
              gt.internalFormat,
              Ht,
              j,
              gt.colorSpace,
              w.isXRRenderTarget === !0
            ),
            It = Q(w);
          i.renderbufferStorageMultisample(
            i.RENDERBUFFER,
            It,
            xt,
            w.width,
            w.height
          ),
            i.framebufferRenderbuffer(
              i.FRAMEBUFFER,
              i.COLOR_ATTACHMENT0 + lt,
              i.RENDERBUFFER,
              F.__webglColorRenderbuffer[lt]
            );
        }
        i.bindRenderbuffer(i.RENDERBUFFER, null),
          w.depthBuffer &&
            ((F.__webglDepthRenderbuffer = i.createRenderbuffer()),
            rt(F.__webglDepthRenderbuffer, w, !0)),
          e.bindFramebuffer(i.FRAMEBUFFER, null);
      }
    }
    if (X) {
      e.bindTexture(i.TEXTURE_CUBE_MAP, W.__webglTexture),
        Nt(i.TEXTURE_CUBE_MAP, x);
      for (let lt = 0; lt < 6; lt++)
        if (x.mipmaps && x.mipmaps.length > 0)
          for (let gt = 0; gt < x.mipmaps.length; gt++)
            Mt(
              F.__webglFramebuffer[lt][gt],
              w,
              x,
              i.COLOR_ATTACHMENT0,
              i.TEXTURE_CUBE_MAP_POSITIVE_X + lt,
              gt
            );
        else
          Mt(
            F.__webglFramebuffer[lt],
            w,
            x,
            i.COLOR_ATTACHMENT0,
            i.TEXTURE_CUBE_MAP_POSITIVE_X + lt,
            0
          );
      p(x) && u(i.TEXTURE_CUBE_MAP), e.unbindTexture();
    } else if (St) {
      for (let lt = 0, gt = K.length; lt < gt; lt++) {
        let Ht = K[lt],
          j = n.get(Ht);
        e.bindTexture(i.TEXTURE_2D, j.__webglTexture),
          Nt(i.TEXTURE_2D, Ht),
          Mt(
            F.__webglFramebuffer,
            w,
            Ht,
            i.COLOR_ATTACHMENT0 + lt,
            i.TEXTURE_2D,
            0
          ),
          p(Ht) && u(i.TEXTURE_2D);
      }
      e.unbindTexture();
    } else {
      let lt = i.TEXTURE_2D;
      if (
        ((w.isWebGL3DRenderTarget || w.isWebGLArrayRenderTarget) &&
          (lt = w.isWebGL3DRenderTarget ? i.TEXTURE_3D : i.TEXTURE_2D_ARRAY),
        e.bindTexture(lt, W.__webglTexture),
        Nt(lt, x),
        x.mipmaps && x.mipmaps.length > 0)
      )
        for (let gt = 0; gt < x.mipmaps.length; gt++)
          Mt(F.__webglFramebuffer[gt], w, x, i.COLOR_ATTACHMENT0, lt, gt);
      else Mt(F.__webglFramebuffer, w, x, i.COLOR_ATTACHMENT0, lt, 0);
      p(x) && u(lt), e.unbindTexture();
    }
    w.depthBuffer && Dt(w);
  }
  function J(w) {
    let x = w.textures;
    for (let F = 0, W = x.length; F < W; F++) {
      let K = x[F];
      if (p(K)) {
        let X = b(w),
          St = n.get(K).__webglTexture;
        e.bindTexture(X, St), u(X), e.unbindTexture();
      }
    }
  }
  let nt = [],
    T = [];
  function Tt(w) {
    if (w.samples > 0) {
      if (_t(w) === !1) {
        let x = w.textures,
          F = w.width,
          W = w.height,
          K = i.COLOR_BUFFER_BIT,
          X = w.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT,
          St = n.get(w),
          lt = x.length > 1;
        if (lt)
          for (let gt = 0; gt < x.length; gt++)
            e.bindFramebuffer(i.FRAMEBUFFER, St.__webglMultisampledFramebuffer),
              i.framebufferRenderbuffer(
                i.FRAMEBUFFER,
                i.COLOR_ATTACHMENT0 + gt,
                i.RENDERBUFFER,
                null
              ),
              e.bindFramebuffer(i.FRAMEBUFFER, St.__webglFramebuffer),
              i.framebufferTexture2D(
                i.DRAW_FRAMEBUFFER,
                i.COLOR_ATTACHMENT0 + gt,
                i.TEXTURE_2D,
                null,
                0
              );
        e.bindFramebuffer(
          i.READ_FRAMEBUFFER,
          St.__webglMultisampledFramebuffer
        ),
          e.bindFramebuffer(i.DRAW_FRAMEBUFFER, St.__webglFramebuffer);
        for (let gt = 0; gt < x.length; gt++) {
          if (
            (w.resolveDepthBuffer &&
              (w.depthBuffer && (K |= i.DEPTH_BUFFER_BIT),
              w.stencilBuffer &&
                w.resolveStencilBuffer &&
                (K |= i.STENCIL_BUFFER_BIT)),
            lt)
          ) {
            i.framebufferRenderbuffer(
              i.READ_FRAMEBUFFER,
              i.COLOR_ATTACHMENT0,
              i.RENDERBUFFER,
              St.__webglColorRenderbuffer[gt]
            );
            let Ht = n.get(x[gt]).__webglTexture;
            i.framebufferTexture2D(
              i.DRAW_FRAMEBUFFER,
              i.COLOR_ATTACHMENT0,
              i.TEXTURE_2D,
              Ht,
              0
            );
          }
          i.blitFramebuffer(0, 0, F, W, 0, 0, F, W, K, i.NEAREST),
            c === !0 &&
              ((nt.length = 0),
              (T.length = 0),
              nt.push(i.COLOR_ATTACHMENT0 + gt),
              w.depthBuffer &&
                w.resolveDepthBuffer === !1 &&
                (nt.push(X),
                T.push(X),
                i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER, T)),
              i.invalidateFramebuffer(i.READ_FRAMEBUFFER, nt));
        }
        if (
          (e.bindFramebuffer(i.READ_FRAMEBUFFER, null),
          e.bindFramebuffer(i.DRAW_FRAMEBUFFER, null),
          lt)
        )
          for (let gt = 0; gt < x.length; gt++) {
            e.bindFramebuffer(i.FRAMEBUFFER, St.__webglMultisampledFramebuffer),
              i.framebufferRenderbuffer(
                i.FRAMEBUFFER,
                i.COLOR_ATTACHMENT0 + gt,
                i.RENDERBUFFER,
                St.__webglColorRenderbuffer[gt]
              );
            let Ht = n.get(x[gt]).__webglTexture;
            e.bindFramebuffer(i.FRAMEBUFFER, St.__webglFramebuffer),
              i.framebufferTexture2D(
                i.DRAW_FRAMEBUFFER,
                i.COLOR_ATTACHMENT0 + gt,
                i.TEXTURE_2D,
                Ht,
                0
              );
          }
        e.bindFramebuffer(
          i.DRAW_FRAMEBUFFER,
          St.__webglMultisampledFramebuffer
        );
      } else if (w.depthBuffer && w.resolveDepthBuffer === !1 && c) {
        let x = w.stencilBuffer
          ? i.DEPTH_STENCIL_ATTACHMENT
          : i.DEPTH_ATTACHMENT;
        i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER, [x]);
      }
    }
  }
  function Q(w) {
    return Math.min(s.maxSamples, w.samples);
  }
  function _t(w) {
    let x = n.get(w);
    return (
      w.samples > 0 &&
      t.has("WEBGL_multisampled_render_to_texture") === !0 &&
      x.__useRenderToTexture !== !1
    );
  }
  function at(w) {
    let x = a.render.frame;
    h.get(w) !== x && (h.set(w, x), w.update());
  }
  function Ct(w, x) {
    let F = w.colorSpace,
      W = w.format,
      K = w.type;
    return (
      w.isCompressedTexture === !0 ||
        w.isVideoTexture === !0 ||
        (F !== ki &&
          F !== sn &&
          (Xt.getTransfer(F) === jt
            ? (W !== Fe || K !== vn) &&
              console.warn(
                "THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."
              )
            : console.error(
                "THREE.WebGLTextures: Unsupported texture color space:",
                F
              ))),
      x
    );
  }
  function mt(w) {
    return (
      typeof HTMLImageElement < "u" && w instanceof HTMLImageElement
        ? ((l.width = w.naturalWidth || w.width),
          (l.height = w.naturalHeight || w.height))
        : typeof VideoFrame < "u" && w instanceof VideoFrame
        ? ((l.width = w.displayWidth), (l.height = w.displayHeight))
        : ((l.width = w.width), (l.height = w.height)),
      l
    );
  }
  (this.allocateTextureUnit = z),
    (this.resetTextureUnits = q),
    (this.setTexture2D = $),
    (this.setTexture2DArray = G),
    (this.setTexture3D = tt),
    (this.setTextureCube = k),
    (this.rebindTextures = Pt),
    (this.setupRenderTarget = Wt),
    (this.updateRenderTargetMipmap = J),
    (this.updateMultisampleRenderTarget = Tt),
    (this.setupDepthRenderbuffer = Dt),
    (this.setupFrameBufferTexture = Mt),
    (this.useMultisampledRTT = _t);
}
function Um(i, t) {
  function e(n, s = sn) {
    let r,
      a = Xt.getTransfer(s);
    if (n === vn) return i.UNSIGNED_BYTE;
    if (n === zo) return i.UNSIGNED_SHORT_4_4_4_4;
    if (n === ko) return i.UNSIGNED_SHORT_5_5_5_1;
    if (n === El) return i.UNSIGNED_INT_5_9_9_9_REV;
    if (n === bl) return i.BYTE;
    if (n === wl) return i.SHORT;
    if (n === rs) return i.UNSIGNED_SHORT;
    if (n === Bo) return i.INT;
    if (n === ti) return i.UNSIGNED_INT;
    if (n === gn) return i.FLOAT;
    if (n === ps) return i.HALF_FLOAT;
    if (n === Tl) return i.ALPHA;
    if (n === Al) return i.RGB;
    if (n === Fe) return i.RGBA;
    if (n === Rl) return i.LUMINANCE;
    if (n === Cl) return i.LUMINANCE_ALPHA;
    if (n === Ri) return i.DEPTH_COMPONENT;
    if (n === Ni) return i.DEPTH_STENCIL;
    if (n === Il) return i.RED;
    if (n === Vo) return i.RED_INTEGER;
    if (n === Pl) return i.RG;
    if (n === Ho) return i.RG_INTEGER;
    if (n === Go) return i.RGBA_INTEGER;
    if (n === Xs || n === qs || n === Ys || n === Zs)
      if (a === jt)
        if (((r = t.get("WEBGL_compressed_texture_s3tc_srgb")), r !== null)) {
          if (n === Xs) return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;
          if (n === qs) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;
          if (n === Ys) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;
          if (n === Zs) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT;
        } else return null;
      else if (((r = t.get("WEBGL_compressed_texture_s3tc")), r !== null)) {
        if (n === Xs) return r.COMPRESSED_RGB_S3TC_DXT1_EXT;
        if (n === qs) return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;
        if (n === Ys) return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;
        if (n === Zs) return r.COMPRESSED_RGBA_S3TC_DXT5_EXT;
      } else return null;
    if (n === ba || n === wa || n === Ea || n === Ta)
      if (((r = t.get("WEBGL_compressed_texture_pvrtc")), r !== null)) {
        if (n === ba) return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;
        if (n === wa) return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;
        if (n === Ea) return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;
        if (n === Ta) return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG;
      } else return null;
    if (n === Aa || n === Ra || n === Ca)
      if (((r = t.get("WEBGL_compressed_texture_etc")), r !== null)) {
        if (n === Aa || n === Ra)
          return a === jt ? r.COMPRESSED_SRGB8_ETC2 : r.COMPRESSED_RGB8_ETC2;
        if (n === Ca)
          return a === jt
            ? r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC
            : r.COMPRESSED_RGBA8_ETC2_EAC;
      } else return null;
    if (
      n === Ia ||
      n === Pa ||
      n === La ||
      n === Da ||
      n === Ua ||
      n === Na ||
      n === Fa ||
      n === Oa ||
      n === Ba ||
      n === za ||
      n === ka ||
      n === Va ||
      n === Ha ||
      n === Ga
    )
      if (((r = t.get("WEBGL_compressed_texture_astc")), r !== null)) {
        if (n === Ia)
          return a === jt
            ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR
            : r.COMPRESSED_RGBA_ASTC_4x4_KHR;
        if (n === Pa)
          return a === jt
            ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR
            : r.COMPRESSED_RGBA_ASTC_5x4_KHR;
        if (n === La)
          return a === jt
            ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR
            : r.COMPRESSED_RGBA_ASTC_5x5_KHR;
        if (n === Da)
          return a === jt
            ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR
            : r.COMPRESSED_RGBA_ASTC_6x5_KHR;
        if (n === Ua)
          return a === jt
            ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR
            : r.COMPRESSED_RGBA_ASTC_6x6_KHR;
        if (n === Na)
          return a === jt
            ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR
            : r.COMPRESSED_RGBA_ASTC_8x5_KHR;
        if (n === Fa)
          return a === jt
            ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR
            : r.COMPRESSED_RGBA_ASTC_8x6_KHR;
        if (n === Oa)
          return a === jt
            ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR
            : r.COMPRESSED_RGBA_ASTC_8x8_KHR;
        if (n === Ba)
          return a === jt
            ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR
            : r.COMPRESSED_RGBA_ASTC_10x5_KHR;
        if (n === za)
          return a === jt
            ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR
            : r.COMPRESSED_RGBA_ASTC_10x6_KHR;
        if (n === ka)
          return a === jt
            ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR
            : r.COMPRESSED_RGBA_ASTC_10x8_KHR;
        if (n === Va)
          return a === jt
            ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR
            : r.COMPRESSED_RGBA_ASTC_10x10_KHR;
        if (n === Ha)
          return a === jt
            ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR
            : r.COMPRESSED_RGBA_ASTC_12x10_KHR;
        if (n === Ga)
          return a === jt
            ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR
            : r.COMPRESSED_RGBA_ASTC_12x12_KHR;
      } else return null;
    if (n === Js || n === Wa || n === Xa)
      if (((r = t.get("EXT_texture_compression_bptc")), r !== null)) {
        if (n === Js)
          return a === jt
            ? r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT
            : r.COMPRESSED_RGBA_BPTC_UNORM_EXT;
        if (n === Wa) return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;
        if (n === Xa) return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT;
      } else return null;
    if (n === Ll || n === qa || n === Ya || n === Za)
      if (((r = t.get("EXT_texture_compression_rgtc")), r !== null)) {
        if (n === Js) return r.COMPRESSED_RED_RGTC1_EXT;
        if (n === qa) return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;
        if (n === Ya) return r.COMPRESSED_RED_GREEN_RGTC2_EXT;
        if (n === Za) return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT;
      } else return null;
    return n === Ui ? i.UNSIGNED_INT_24_8 : i[n] !== void 0 ? i[n] : null;
  }
  return { convert: e };
}
var uo = class extends me {
    constructor(t = []) {
      super(), (this.isArrayCamera = !0), (this.cameras = t);
    }
  },
  Oe = class extends Pe {
    constructor() {
      super(), (this.isGroup = !0), (this.type = "Group");
    }
  },
  Nm = { type: "move" },
  ts = class {
    constructor() {
      (this._targetRay = null), (this._grip = null), (this._hand = null);
    }
    getHandSpace() {
      return (
        this._hand === null &&
          ((this._hand = new Oe()),
          (this._hand.matrixAutoUpdate = !1),
          (this._hand.visible = !1),
          (this._hand.joints = {}),
          (this._hand.inputState = { pinching: !1 })),
        this._hand
      );
    }
    getTargetRaySpace() {
      return (
        this._targetRay === null &&
          ((this._targetRay = new Oe()),
          (this._targetRay.matrixAutoUpdate = !1),
          (this._targetRay.visible = !1),
          (this._targetRay.hasLinearVelocity = !1),
          (this._targetRay.linearVelocity = new I()),
          (this._targetRay.hasAngularVelocity = !1),
          (this._targetRay.angularVelocity = new I())),
        this._targetRay
      );
    }
    getGripSpace() {
      return (
        this._grip === null &&
          ((this._grip = new Oe()),
          (this._grip.matrixAutoUpdate = !1),
          (this._grip.visible = !1),
          (this._grip.hasLinearVelocity = !1),
          (this._grip.linearVelocity = new I()),
          (this._grip.hasAngularVelocity = !1),
          (this._grip.angularVelocity = new I())),
        this._grip
      );
    }
    dispatchEvent(t) {
      return (
        this._targetRay !== null && this._targetRay.dispatchEvent(t),
        this._grip !== null && this._grip.dispatchEvent(t),
        this._hand !== null && this._hand.dispatchEvent(t),
        this
      );
    }
    connect(t) {
      if (t && t.hand) {
        let e = this._hand;
        if (e) for (let n of t.hand.values()) this._getHandJoint(e, n);
      }
      return this.dispatchEvent({ type: "connected", data: t }), this;
    }
    disconnect(t) {
      return (
        this.dispatchEvent({ type: "disconnected", data: t }),
        this._targetRay !== null && (this._targetRay.visible = !1),
        this._grip !== null && (this._grip.visible = !1),
        this._hand !== null && (this._hand.visible = !1),
        this
      );
    }
    update(t, e, n) {
      let s = null,
        r = null,
        a = null,
        o = this._targetRay,
        c = this._grip,
        l = this._hand;
      if (t && e.session.visibilityState !== "visible-blurred") {
        if (l && t.hand) {
          a = !0;
          for (let _ of t.hand.values()) {
            let p = e.getJointPose(_, n),
              u = this._getHandJoint(l, _);
            p !== null &&
              (u.matrix.fromArray(p.transform.matrix),
              u.matrix.decompose(u.position, u.rotation, u.scale),
              (u.matrixWorldNeedsUpdate = !0),
              (u.jointRadius = p.radius)),
              (u.visible = p !== null);
          }
          let h = l.joints["index-finger-tip"],
            d = l.joints["thumb-tip"],
            f = h.position.distanceTo(d.position),
            m = 0.02,
            g = 0.005;
          l.inputState.pinching && f > m + g
            ? ((l.inputState.pinching = !1),
              this.dispatchEvent({
                type: "pinchend",
                handedness: t.handedness,
                target: this,
              }))
            : !l.inputState.pinching &&
              f <= m - g &&
              ((l.inputState.pinching = !0),
              this.dispatchEvent({
                type: "pinchstart",
                handedness: t.handedness,
                target: this,
              }));
        } else
          c !== null &&
            t.gripSpace &&
            ((r = e.getPose(t.gripSpace, n)),
            r !== null &&
              (c.matrix.fromArray(r.transform.matrix),
              c.matrix.decompose(c.position, c.rotation, c.scale),
              (c.matrixWorldNeedsUpdate = !0),
              r.linearVelocity
                ? ((c.hasLinearVelocity = !0),
                  c.linearVelocity.copy(r.linearVelocity))
                : (c.hasLinearVelocity = !1),
              r.angularVelocity
                ? ((c.hasAngularVelocity = !0),
                  c.angularVelocity.copy(r.angularVelocity))
                : (c.hasAngularVelocity = !1)));
        o !== null &&
          ((s = e.getPose(t.targetRaySpace, n)),
          s === null && r !== null && (s = r),
          s !== null &&
            (o.matrix.fromArray(s.transform.matrix),
            o.matrix.decompose(o.position, o.rotation, o.scale),
            (o.matrixWorldNeedsUpdate = !0),
            s.linearVelocity
              ? ((o.hasLinearVelocity = !0),
                o.linearVelocity.copy(s.linearVelocity))
              : (o.hasLinearVelocity = !1),
            s.angularVelocity
              ? ((o.hasAngularVelocity = !0),
                o.angularVelocity.copy(s.angularVelocity))
              : (o.hasAngularVelocity = !1),
            this.dispatchEvent(Nm)));
      }
      return (
        o !== null && (o.visible = s !== null),
        c !== null && (c.visible = r !== null),
        l !== null && (l.visible = a !== null),
        this
      );
    }
    _getHandJoint(t, e) {
      if (t.joints[e.jointName] === void 0) {
        let n = new Oe();
        (n.matrixAutoUpdate = !1),
          (n.visible = !1),
          (t.joints[e.jointName] = n),
          t.add(n);
      }
      return t.joints[e.jointName];
    }
  },
  Fm = `
void main() {

	gl_Position = vec4( position, 1.0 );

}`,
  Om = `
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,
  fo = class {
    constructor() {
      (this.texture = null),
        (this.mesh = null),
        (this.depthNear = 0),
        (this.depthFar = 0);
    }
    init(t, e, n) {
      if (this.texture === null) {
        let s = new Ie(),
          r = t.properties.get(s);
        (r.__webglTexture = e.texture),
          (e.depthNear != n.depthNear || e.depthFar != n.depthFar) &&
            ((this.depthNear = e.depthNear), (this.depthFar = e.depthFar)),
          (this.texture = s);
      }
    }
    getMesh(t) {
      if (this.texture !== null && this.mesh === null) {
        let e = t.cameras[0].viewport,
          n = new Ve({
            vertexShader: Fm,
            fragmentShader: Om,
            uniforms: {
              depthColor: { value: this.texture },
              depthWidth: { value: e.z },
              depthHeight: { value: e.w },
            },
          });
        this.mesh = new Qt(new He(20, 20), n);
      }
      return this.mesh;
    }
    reset() {
      (this.texture = null), (this.mesh = null);
    }
    getDepthTexture() {
      return this.texture;
    }
  },
  po = class extends Nn {
    constructor(t, e) {
      super();
      let n = this,
        s = null,
        r = 1,
        a = null,
        o = "local-floor",
        c = 1,
        l = null,
        h = null,
        d = null,
        f = null,
        m = null,
        g = null,
        _ = new fo(),
        p = e.getContextAttributes(),
        u = null,
        b = null,
        v = [],
        y = [],
        L = new et(),
        A = null,
        R = new me();
      R.viewport = new qt();
      let N = new me();
      N.viewport = new qt();
      let E = [R, N],
        S = new uo(),
        C = null,
        q = null;
      (this.cameraAutoUpdate = !0),
        (this.enabled = !1),
        (this.isPresenting = !1),
        (this.getController = function (Y) {
          let it = v[Y];
          return (
            it === void 0 && ((it = new ts()), (v[Y] = it)),
            it.getTargetRaySpace()
          );
        }),
        (this.getControllerGrip = function (Y) {
          let it = v[Y];
          return (
            it === void 0 && ((it = new ts()), (v[Y] = it)), it.getGripSpace()
          );
        }),
        (this.getHand = function (Y) {
          let it = v[Y];
          return (
            it === void 0 && ((it = new ts()), (v[Y] = it)), it.getHandSpace()
          );
        });
      function z(Y) {
        let it = y.indexOf(Y.inputSource);
        if (it === -1) return;
        let Mt = v[it];
        Mt !== void 0 &&
          (Mt.update(Y.inputSource, Y.frame, l || a),
          Mt.dispatchEvent({ type: Y.type, data: Y.inputSource }));
      }
      function H() {
        s.removeEventListener("select", z),
          s.removeEventListener("selectstart", z),
          s.removeEventListener("selectend", z),
          s.removeEventListener("squeeze", z),
          s.removeEventListener("squeezestart", z),
          s.removeEventListener("squeezeend", z),
          s.removeEventListener("end", H),
          s.removeEventListener("inputsourceschange", $);
        for (let Y = 0; Y < v.length; Y++) {
          let it = y[Y];
          it !== null && ((y[Y] = null), v[Y].disconnect(it));
        }
        (C = null),
          (q = null),
          _.reset(),
          t.setRenderTarget(u),
          (m = null),
          (f = null),
          (d = null),
          (s = null),
          (b = null),
          Zt.stop(),
          (n.isPresenting = !1),
          t.setPixelRatio(A),
          t.setSize(L.width, L.height, !1),
          n.dispatchEvent({ type: "sessionend" });
      }
      (this.setFramebufferScaleFactor = function (Y) {
        (r = Y),
          n.isPresenting === !0 &&
            console.warn(
              "THREE.WebXRManager: Cannot change framebuffer scale while presenting."
            );
      }),
        (this.setReferenceSpaceType = function (Y) {
          (o = Y),
            n.isPresenting === !0 &&
              console.warn(
                "THREE.WebXRManager: Cannot change reference space type while presenting."
              );
        }),
        (this.getReferenceSpace = function () {
          return l || a;
        }),
        (this.setReferenceSpace = function (Y) {
          l = Y;
        }),
        (this.getBaseLayer = function () {
          return f !== null ? f : m;
        }),
        (this.getBinding = function () {
          return d;
        }),
        (this.getFrame = function () {
          return g;
        }),
        (this.getSession = function () {
          return s;
        }),
        (this.setSession = async function (Y) {
          if (((s = Y), s !== null)) {
            if (
              ((u = t.getRenderTarget()),
              s.addEventListener("select", z),
              s.addEventListener("selectstart", z),
              s.addEventListener("selectend", z),
              s.addEventListener("squeeze", z),
              s.addEventListener("squeezestart", z),
              s.addEventListener("squeezeend", z),
              s.addEventListener("end", H),
              s.addEventListener("inputsourceschange", $),
              p.xrCompatible !== !0 && (await e.makeXRCompatible()),
              (A = t.getPixelRatio()),
              t.getSize(L),
              s.renderState.layers === void 0)
            ) {
              let it = {
                antialias: p.antialias,
                alpha: !0,
                depth: p.depth,
                stencil: p.stencil,
                framebufferScaleFactor: r,
              };
              (m = new XRWebGLLayer(s, e, it)),
                s.updateRenderState({ baseLayer: m }),
                t.setPixelRatio(1),
                t.setSize(m.framebufferWidth, m.framebufferHeight, !1),
                (b = new yn(m.framebufferWidth, m.framebufferHeight, {
                  format: Fe,
                  type: vn,
                  colorSpace: t.outputColorSpace,
                  stencilBuffer: p.stencil,
                }));
            } else {
              let it = null,
                Mt = null,
                rt = null;
              p.depth &&
                ((rt = p.stencil ? e.DEPTH24_STENCIL8 : e.DEPTH_COMPONENT24),
                (it = p.stencil ? Ni : Ri),
                (Mt = p.stencil ? Ui : ti));
              let Rt = {
                colorFormat: e.RGBA8,
                depthFormat: rt,
                scaleFactor: r,
              };
              (d = new XRWebGLBinding(s, e)),
                (f = d.createProjectionLayer(Rt)),
                s.updateRenderState({ layers: [f] }),
                t.setPixelRatio(1),
                t.setSize(f.textureWidth, f.textureHeight, !1),
                (b = new yn(f.textureWidth, f.textureHeight, {
                  format: Fe,
                  type: vn,
                  depthTexture: new or(
                    f.textureWidth,
                    f.textureHeight,
                    Mt,
                    void 0,
                    void 0,
                    void 0,
                    void 0,
                    void 0,
                    void 0,
                    it
                  ),
                  stencilBuffer: p.stencil,
                  colorSpace: t.outputColorSpace,
                  samples: p.antialias ? 4 : 0,
                  resolveDepthBuffer: f.ignoreDepthValues === !1,
                }));
            }
            (b.isXRRenderTarget = !0),
              this.setFoveation(c),
              (l = null),
              (a = await s.requestReferenceSpace(o)),
              Zt.setContext(s),
              Zt.start(),
              (n.isPresenting = !0),
              n.dispatchEvent({ type: "sessionstart" });
          }
        }),
        (this.getEnvironmentBlendMode = function () {
          if (s !== null) return s.environmentBlendMode;
        }),
        (this.getDepthTexture = function () {
          return _.getDepthTexture();
        });
      function $(Y) {
        for (let it = 0; it < Y.removed.length; it++) {
          let Mt = Y.removed[it],
            rt = y.indexOf(Mt);
          rt >= 0 && ((y[rt] = null), v[rt].disconnect(Mt));
        }
        for (let it = 0; it < Y.added.length; it++) {
          let Mt = Y.added[it],
            rt = y.indexOf(Mt);
          if (rt === -1) {
            for (let Dt = 0; Dt < v.length; Dt++)
              if (Dt >= y.length) {
                y.push(Mt), (rt = Dt);
                break;
              } else if (y[Dt] === null) {
                (y[Dt] = Mt), (rt = Dt);
                break;
              }
            if (rt === -1) break;
          }
          let Rt = v[rt];
          Rt && Rt.connect(Mt);
        }
      }
      let G = new I(),
        tt = new I();
      function k(Y, it, Mt) {
        G.setFromMatrixPosition(it.matrixWorld),
          tt.setFromMatrixPosition(Mt.matrixWorld);
        let rt = G.distanceTo(tt),
          Rt = it.projectionMatrix.elements,
          Dt = Mt.projectionMatrix.elements,
          Pt = Rt[14] / (Rt[10] - 1),
          Wt = Rt[14] / (Rt[10] + 1),
          J = (Rt[9] + 1) / Rt[5],
          nt = (Rt[9] - 1) / Rt[5],
          T = (Rt[8] - 1) / Rt[0],
          Tt = (Dt[8] + 1) / Dt[0],
          Q = Pt * T,
          _t = Pt * Tt,
          at = rt / (-T + Tt),
          Ct = at * -T;
        if (
          (it.matrixWorld.decompose(Y.position, Y.quaternion, Y.scale),
          Y.translateX(Ct),
          Y.translateZ(at),
          Y.matrixWorld.compose(Y.position, Y.quaternion, Y.scale),
          Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),
          Rt[10] === -1)
        )
          Y.projectionMatrix.copy(it.projectionMatrix),
            Y.projectionMatrixInverse.copy(it.projectionMatrixInverse);
        else {
          let mt = Pt + at,
            w = Wt + at,
            x = Q - Ct,
            F = _t + (rt - Ct),
            W = ((J * Wt) / w) * mt,
            K = ((nt * Wt) / w) * mt;
          Y.projectionMatrix.makePerspective(x, F, W, K, mt, w),
            Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert();
        }
      }
      function ot(Y, it) {
        it === null
          ? Y.matrixWorld.copy(Y.matrix)
          : Y.matrixWorld.multiplyMatrices(it.matrixWorld, Y.matrix),
          Y.matrixWorldInverse.copy(Y.matrixWorld).invert();
      }
      this.updateCamera = function (Y) {
        if (s === null) return;
        let it = Y.near,
          Mt = Y.far;
        _.texture !== null &&
          (_.depthNear > 0 && (it = _.depthNear),
          _.depthFar > 0 && (Mt = _.depthFar)),
          (S.near = N.near = R.near = it),
          (S.far = N.far = R.far = Mt),
          (C !== S.near || q !== S.far) &&
            (s.updateRenderState({ depthNear: S.near, depthFar: S.far }),
            (C = S.near),
            (q = S.far)),
          (R.layers.mask = Y.layers.mask | 2),
          (N.layers.mask = Y.layers.mask | 4),
          (S.layers.mask = R.layers.mask | N.layers.mask);
        let rt = Y.parent,
          Rt = S.cameras;
        ot(S, rt);
        for (let Dt = 0; Dt < Rt.length; Dt++) ot(Rt[Dt], rt);
        Rt.length === 2
          ? k(S, R, N)
          : S.projectionMatrix.copy(R.projectionMatrix),
          pt(Y, S, rt);
      };
      function pt(Y, it, Mt) {
        Mt === null
          ? Y.matrix.copy(it.matrixWorld)
          : (Y.matrix.copy(Mt.matrixWorld),
            Y.matrix.invert(),
            Y.matrix.multiply(it.matrixWorld)),
          Y.matrix.decompose(Y.position, Y.quaternion, Y.scale),
          Y.updateMatrixWorld(!0),
          Y.projectionMatrix.copy(it.projectionMatrix),
          Y.projectionMatrixInverse.copy(it.projectionMatrixInverse),
          Y.isPerspectiveCamera &&
            ((Y.fov = $a * 2 * Math.atan(1 / Y.projectionMatrix.elements[5])),
            (Y.zoom = 1));
      }
      (this.getCamera = function () {
        return S;
      }),
        (this.getFoveation = function () {
          if (!(f === null && m === null)) return c;
        }),
        (this.setFoveation = function (Y) {
          (c = Y),
            f !== null && (f.fixedFoveation = Y),
            m !== null && m.fixedFoveation !== void 0 && (m.fixedFoveation = Y);
        }),
        (this.hasDepthSensing = function () {
          return _.texture !== null;
        }),
        (this.getDepthSensingMesh = function () {
          return _.getMesh(S);
        });
      let yt = null;
      function Nt(Y, it) {
        if (((h = it.getViewerPose(l || a)), (g = it), h !== null)) {
          let Mt = h.views;
          m !== null &&
            (t.setRenderTargetFramebuffer(b, m.framebuffer),
            t.setRenderTarget(b));
          let rt = !1;
          Mt.length !== S.cameras.length && ((S.cameras.length = 0), (rt = !0));
          for (let Dt = 0; Dt < Mt.length; Dt++) {
            let Pt = Mt[Dt],
              Wt = null;
            if (m !== null) Wt = m.getViewport(Pt);
            else {
              let nt = d.getViewSubImage(f, Pt);
              (Wt = nt.viewport),
                Dt === 0 &&
                  (t.setRenderTargetTextures(
                    b,
                    nt.colorTexture,
                    f.ignoreDepthValues ? void 0 : nt.depthStencilTexture
                  ),
                  t.setRenderTarget(b));
            }
            let J = E[Dt];
            J === void 0 &&
              ((J = new me()),
              J.layers.enable(Dt),
              (J.viewport = new qt()),
              (E[Dt] = J)),
              J.matrix.fromArray(Pt.transform.matrix),
              J.matrix.decompose(J.position, J.quaternion, J.scale),
              J.projectionMatrix.fromArray(Pt.projectionMatrix),
              J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),
              J.viewport.set(Wt.x, Wt.y, Wt.width, Wt.height),
              Dt === 0 &&
                (S.matrix.copy(J.matrix),
                S.matrix.decompose(S.position, S.quaternion, S.scale)),
              rt === !0 && S.cameras.push(J);
          }
          let Rt = s.enabledFeatures;
          if (Rt && Rt.includes("depth-sensing")) {
            let Dt = d.getDepthInformation(Mt[0]);
            Dt && Dt.isValid && Dt.texture && _.init(t, Dt, s.renderState);
          }
        }
        for (let Mt = 0; Mt < v.length; Mt++) {
          let rt = y[Mt],
            Rt = v[Mt];
          rt !== null && Rt !== void 0 && Rt.update(rt, it, l || a);
        }
        yt && yt(Y, it),
          it.detectedPlanes &&
            n.dispatchEvent({ type: "planesdetected", data: it }),
          (g = null);
      }
      let Zt = new Bl();
      Zt.setAnimationLoop(Nt),
        (this.setAnimationLoop = function (Y) {
          yt = Y;
        }),
        (this.dispose = function () {});
    }
  },
  Zn = new rn(),
  Bm = new oe();
function zm(i, t) {
  function e(p, u) {
    p.matrixAutoUpdate === !0 && p.updateMatrix(), u.value.copy(p.matrix);
  }
  function n(p, u) {
    u.color.getRGB(p.fogColor.value, Ol(i)),
      u.isFog
        ? ((p.fogNear.value = u.near), (p.fogFar.value = u.far))
        : u.isFogExp2 && (p.fogDensity.value = u.density);
  }
  function s(p, u, b, v, y) {
    u.isMeshBasicMaterial || u.isMeshLambertMaterial
      ? r(p, u)
      : u.isMeshToonMaterial
      ? (r(p, u), d(p, u))
      : u.isMeshPhongMaterial
      ? (r(p, u), h(p, u))
      : u.isMeshStandardMaterial
      ? (r(p, u), f(p, u), u.isMeshPhysicalMaterial && m(p, u, y))
      : u.isMeshMatcapMaterial
      ? (r(p, u), g(p, u))
      : u.isMeshDepthMaterial
      ? r(p, u)
      : u.isMeshDistanceMaterial
      ? (r(p, u), _(p, u))
      : u.isMeshNormalMaterial
      ? r(p, u)
      : u.isLineBasicMaterial
      ? (a(p, u), u.isLineDashedMaterial && o(p, u))
      : u.isPointsMaterial
      ? c(p, u, b, v)
      : u.isSpriteMaterial
      ? l(p, u)
      : u.isShadowMaterial
      ? (p.color.value.copy(u.color), (p.opacity.value = u.opacity))
      : u.isShaderMaterial && (u.uniformsNeedUpdate = !1);
  }
  function r(p, u) {
    (p.opacity.value = u.opacity),
      u.color && p.diffuse.value.copy(u.color),
      u.emissive &&
        p.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),
      u.map && ((p.map.value = u.map), e(u.map, p.mapTransform)),
      u.alphaMap &&
        ((p.alphaMap.value = u.alphaMap), e(u.alphaMap, p.alphaMapTransform)),
      u.bumpMap &&
        ((p.bumpMap.value = u.bumpMap),
        e(u.bumpMap, p.bumpMapTransform),
        (p.bumpScale.value = u.bumpScale),
        u.side === Re && (p.bumpScale.value *= -1)),
      u.normalMap &&
        ((p.normalMap.value = u.normalMap),
        e(u.normalMap, p.normalMapTransform),
        p.normalScale.value.copy(u.normalScale),
        u.side === Re && p.normalScale.value.negate()),
      u.displacementMap &&
        ((p.displacementMap.value = u.displacementMap),
        e(u.displacementMap, p.displacementMapTransform),
        (p.displacementScale.value = u.displacementScale),
        (p.displacementBias.value = u.displacementBias)),
      u.emissiveMap &&
        ((p.emissiveMap.value = u.emissiveMap),
        e(u.emissiveMap, p.emissiveMapTransform)),
      u.specularMap &&
        ((p.specularMap.value = u.specularMap),
        e(u.specularMap, p.specularMapTransform)),
      u.alphaTest > 0 && (p.alphaTest.value = u.alphaTest);
    let b = t.get(u),
      v = b.envMap,
      y = b.envMapRotation;
    v &&
      ((p.envMap.value = v),
      Zn.copy(y),
      (Zn.x *= -1),
      (Zn.y *= -1),
      (Zn.z *= -1),
      v.isCubeTexture &&
        v.isRenderTargetTexture === !1 &&
        ((Zn.y *= -1), (Zn.z *= -1)),
      p.envMapRotation.value.setFromMatrix4(Bm.makeRotationFromEuler(Zn)),
      (p.flipEnvMap.value =
        v.isCubeTexture && v.isRenderTargetTexture === !1 ? -1 : 1),
      (p.reflectivity.value = u.reflectivity),
      (p.ior.value = u.ior),
      (p.refractionRatio.value = u.refractionRatio)),
      u.lightMap &&
        ((p.lightMap.value = u.lightMap),
        (p.lightMapIntensity.value = u.lightMapIntensity),
        e(u.lightMap, p.lightMapTransform)),
      u.aoMap &&
        ((p.aoMap.value = u.aoMap),
        (p.aoMapIntensity.value = u.aoMapIntensity),
        e(u.aoMap, p.aoMapTransform));
  }
  function a(p, u) {
    p.diffuse.value.copy(u.color),
      (p.opacity.value = u.opacity),
      u.map && ((p.map.value = u.map), e(u.map, p.mapTransform));
  }
  function o(p, u) {
    (p.dashSize.value = u.dashSize),
      (p.totalSize.value = u.dashSize + u.gapSize),
      (p.scale.value = u.scale);
  }
  function c(p, u, b, v) {
    p.diffuse.value.copy(u.color),
      (p.opacity.value = u.opacity),
      (p.size.value = u.size * b),
      (p.scale.value = v * 0.5),
      u.map && ((p.map.value = u.map), e(u.map, p.uvTransform)),
      u.alphaMap &&
        ((p.alphaMap.value = u.alphaMap), e(u.alphaMap, p.alphaMapTransform)),
      u.alphaTest > 0 && (p.alphaTest.value = u.alphaTest);
  }
  function l(p, u) {
    p.diffuse.value.copy(u.color),
      (p.opacity.value = u.opacity),
      (p.rotation.value = u.rotation),
      u.map && ((p.map.value = u.map), e(u.map, p.mapTransform)),
      u.alphaMap &&
        ((p.alphaMap.value = u.alphaMap), e(u.alphaMap, p.alphaMapTransform)),
      u.alphaTest > 0 && (p.alphaTest.value = u.alphaTest);
  }
  function h(p, u) {
    p.specular.value.copy(u.specular),
      (p.shininess.value = Math.max(u.shininess, 1e-4));
  }
  function d(p, u) {
    u.gradientMap && (p.gradientMap.value = u.gradientMap);
  }
  function f(p, u) {
    (p.metalness.value = u.metalness),
      u.metalnessMap &&
        ((p.metalnessMap.value = u.metalnessMap),
        e(u.metalnessMap, p.metalnessMapTransform)),
      (p.roughness.value = u.roughness),
      u.roughnessMap &&
        ((p.roughnessMap.value = u.roughnessMap),
        e(u.roughnessMap, p.roughnessMapTransform)),
      u.envMap && (p.envMapIntensity.value = u.envMapIntensity);
  }
  function m(p, u, b) {
    (p.ior.value = u.ior),
      u.sheen > 0 &&
        (p.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),
        (p.sheenRoughness.value = u.sheenRoughness),
        u.sheenColorMap &&
          ((p.sheenColorMap.value = u.sheenColorMap),
          e(u.sheenColorMap, p.sheenColorMapTransform)),
        u.sheenRoughnessMap &&
          ((p.sheenRoughnessMap.value = u.sheenRoughnessMap),
          e(u.sheenRoughnessMap, p.sheenRoughnessMapTransform))),
      u.clearcoat > 0 &&
        ((p.clearcoat.value = u.clearcoat),
        (p.clearcoatRoughness.value = u.clearcoatRoughness),
        u.clearcoatMap &&
          ((p.clearcoatMap.value = u.clearcoatMap),
          e(u.clearcoatMap, p.clearcoatMapTransform)),
        u.clearcoatRoughnessMap &&
          ((p.clearcoatRoughnessMap.value = u.clearcoatRoughnessMap),
          e(u.clearcoatRoughnessMap, p.clearcoatRoughnessMapTransform)),
        u.clearcoatNormalMap &&
          ((p.clearcoatNormalMap.value = u.clearcoatNormalMap),
          e(u.clearcoatNormalMap, p.clearcoatNormalMapTransform),
          p.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),
          u.side === Re && p.clearcoatNormalScale.value.negate())),
      u.dispersion > 0 && (p.dispersion.value = u.dispersion),
      u.iridescence > 0 &&
        ((p.iridescence.value = u.iridescence),
        (p.iridescenceIOR.value = u.iridescenceIOR),
        (p.iridescenceThicknessMinimum.value = u.iridescenceThicknessRange[0]),
        (p.iridescenceThicknessMaximum.value = u.iridescenceThicknessRange[1]),
        u.iridescenceMap &&
          ((p.iridescenceMap.value = u.iridescenceMap),
          e(u.iridescenceMap, p.iridescenceMapTransform)),
        u.iridescenceThicknessMap &&
          ((p.iridescenceThicknessMap.value = u.iridescenceThicknessMap),
          e(u.iridescenceThicknessMap, p.iridescenceThicknessMapTransform))),
      u.transmission > 0 &&
        ((p.transmission.value = u.transmission),
        (p.transmissionSamplerMap.value = b.texture),
        p.transmissionSamplerSize.value.set(b.width, b.height),
        u.transmissionMap &&
          ((p.transmissionMap.value = u.transmissionMap),
          e(u.transmissionMap, p.transmissionMapTransform)),
        (p.thickness.value = u.thickness),
        u.thicknessMap &&
          ((p.thicknessMap.value = u.thicknessMap),
          e(u.thicknessMap, p.thicknessMapTransform)),
        (p.attenuationDistance.value = u.attenuationDistance),
        p.attenuationColor.value.copy(u.attenuationColor)),
      u.anisotropy > 0 &&
        (p.anisotropyVector.value.set(
          u.anisotropy * Math.cos(u.anisotropyRotation),
          u.anisotropy * Math.sin(u.anisotropyRotation)
        ),
        u.anisotropyMap &&
          ((p.anisotropyMap.value = u.anisotropyMap),
          e(u.anisotropyMap, p.anisotropyMapTransform))),
      (p.specularIntensity.value = u.specularIntensity),
      p.specularColor.value.copy(u.specularColor),
      u.specularColorMap &&
        ((p.specularColorMap.value = u.specularColorMap),
        e(u.specularColorMap, p.specularColorMapTransform)),
      u.specularIntensityMap &&
        ((p.specularIntensityMap.value = u.specularIntensityMap),
        e(u.specularIntensityMap, p.specularIntensityMapTransform));
  }
  function g(p, u) {
    u.matcap && (p.matcap.value = u.matcap);
  }
  function _(p, u) {
    let b = t.get(u).light;
    p.referencePosition.value.setFromMatrixPosition(b.matrixWorld),
      (p.nearDistance.value = b.shadow.camera.near),
      (p.farDistance.value = b.shadow.camera.far);
  }
  return { refreshFogUniforms: n, refreshMaterialUniforms: s };
}
function km(i, t, e, n) {
  let s = {},
    r = {},
    a = [],
    o = i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);
  function c(b, v) {
    let y = v.program;
    n.uniformBlockBinding(b, y);
  }
  function l(b, v) {
    let y = s[b.id];
    y === void 0 &&
      (g(b), (y = h(b)), (s[b.id] = y), b.addEventListener("dispose", p));
    let L = v.program;
    n.updateUBOMapping(b, L);
    let A = t.render.frame;
    r[b.id] !== A && (f(b), (r[b.id] = A));
  }
  function h(b) {
    let v = d();
    b.__bindingPointIndex = v;
    let y = i.createBuffer(),
      L = b.__size,
      A = b.usage;
    return (
      i.bindBuffer(i.UNIFORM_BUFFER, y),
      i.bufferData(i.UNIFORM_BUFFER, L, A),
      i.bindBuffer(i.UNIFORM_BUFFER, null),
      i.bindBufferBase(i.UNIFORM_BUFFER, v, y),
      y
    );
  }
  function d() {
    for (let b = 0; b < o; b++) if (a.indexOf(b) === -1) return a.push(b), b;
    return (
      console.error(
        "THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."
      ),
      0
    );
  }
  function f(b) {
    let v = s[b.id],
      y = b.uniforms,
      L = b.__cache;
    i.bindBuffer(i.UNIFORM_BUFFER, v);
    for (let A = 0, R = y.length; A < R; A++) {
      let N = Array.isArray(y[A]) ? y[A] : [y[A]];
      for (let E = 0, S = N.length; E < S; E++) {
        let C = N[E];
        if (m(C, A, E, L) === !0) {
          let q = C.__offset,
            z = Array.isArray(C.value) ? C.value : [C.value],
            H = 0;
          for (let $ = 0; $ < z.length; $++) {
            let G = z[$],
              tt = _(G);
            typeof G == "number" || typeof G == "boolean"
              ? ((C.__data[0] = G),
                i.bufferSubData(i.UNIFORM_BUFFER, q + H, C.__data))
              : G.isMatrix3
              ? ((C.__data[0] = G.elements[0]),
                (C.__data[1] = G.elements[1]),
                (C.__data[2] = G.elements[2]),
                (C.__data[3] = 0),
                (C.__data[4] = G.elements[3]),
                (C.__data[5] = G.elements[4]),
                (C.__data[6] = G.elements[5]),
                (C.__data[7] = 0),
                (C.__data[8] = G.elements[6]),
                (C.__data[9] = G.elements[7]),
                (C.__data[10] = G.elements[8]),
                (C.__data[11] = 0))
              : (G.toArray(C.__data, H),
                (H += tt.storage / Float32Array.BYTES_PER_ELEMENT));
          }
          i.bufferSubData(i.UNIFORM_BUFFER, q, C.__data);
        }
      }
    }
    i.bindBuffer(i.UNIFORM_BUFFER, null);
  }
  function m(b, v, y, L) {
    let A = b.value,
      R = v + "_" + y;
    if (L[R] === void 0)
      return (
        typeof A == "number" || typeof A == "boolean"
          ? (L[R] = A)
          : (L[R] = A.clone()),
        !0
      );
    {
      let N = L[R];
      if (typeof A == "number" || typeof A == "boolean") {
        if (N !== A) return (L[R] = A), !0;
      } else if (N.equals(A) === !1) return N.copy(A), !0;
    }
    return !1;
  }
  function g(b) {
    let v = b.uniforms,
      y = 0,
      L = 16;
    for (let R = 0, N = v.length; R < N; R++) {
      let E = Array.isArray(v[R]) ? v[R] : [v[R]];
      for (let S = 0, C = E.length; S < C; S++) {
        let q = E[S],
          z = Array.isArray(q.value) ? q.value : [q.value];
        for (let H = 0, $ = z.length; H < $; H++) {
          let G = z[H],
            tt = _(G),
            k = y % L,
            ot = k % tt.boundary,
            pt = k + ot;
          (y += ot),
            pt !== 0 && L - pt < tt.storage && (y += L - pt),
            (q.__data = new Float32Array(
              tt.storage / Float32Array.BYTES_PER_ELEMENT
            )),
            (q.__offset = y),
            (y += tt.storage);
        }
      }
    }
    let A = y % L;
    return A > 0 && (y += L - A), (b.__size = y), (b.__cache = {}), this;
  }
  function _(b) {
    let v = { boundary: 0, storage: 0 };
    return (
      typeof b == "number" || typeof b == "boolean"
        ? ((v.boundary = 4), (v.storage = 4))
        : b.isVector2
        ? ((v.boundary = 8), (v.storage = 8))
        : b.isVector3 || b.isColor
        ? ((v.boundary = 16), (v.storage = 12))
        : b.isVector4
        ? ((v.boundary = 16), (v.storage = 16))
        : b.isMatrix3
        ? ((v.boundary = 48), (v.storage = 48))
        : b.isMatrix4
        ? ((v.boundary = 64), (v.storage = 64))
        : b.isTexture
        ? console.warn(
            "THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."
          )
        : console.warn(
            "THREE.WebGLRenderer: Unsupported uniform value type.",
            b
          ),
      v
    );
  }
  function p(b) {
    let v = b.target;
    v.removeEventListener("dispose", p);
    let y = a.indexOf(v.__bindingPointIndex);
    a.splice(y, 1), i.deleteBuffer(s[v.id]), delete s[v.id], delete r[v.id];
  }
  function u() {
    for (let b in s) i.deleteBuffer(s[b]);
    (a = []), (s = {}), (r = {});
  }
  return { bind: c, update: l, dispose: u };
}
var fl = class {
  constructor(t = {}) {
    let {
      canvas: e = Gh(),
      context: n = null,
      depth: s = !0,
      stencil: r = !1,
      alpha: a = !1,
      antialias: o = !1,
      premultipliedAlpha: c = !0,
      preserveDrawingBuffer: l = !1,
      powerPreference: h = "default",
      failIfMajorPerformanceCaveat: d = !1,
      reverseDepthBuffer: f = !1,
    } = t;
    this.isWebGLRenderer = !0;
    let m;
    if (n !== null) {
      if (
        typeof WebGLRenderingContext < "u" &&
        n instanceof WebGLRenderingContext
      )
        throw new Error(
          "THREE.WebGLRenderer: WebGL 1 is not supported since r163."
        );
      m = n.getContextAttributes().alpha;
    } else m = a;
    let g = new Uint32Array(4),
      _ = new Int32Array(4),
      p = null,
      u = null,
      b = [],
      v = [];
    (this.domElement = e),
      (this.debug = { checkShaderErrors: !0, onShaderError: null }),
      (this.autoClear = !0),
      (this.autoClearColor = !0),
      (this.autoClearDepth = !0),
      (this.autoClearStencil = !0),
      (this.sortObjects = !0),
      (this.clippingPlanes = []),
      (this.localClippingEnabled = !1),
      (this._outputColorSpace = he),
      (this.toneMapping = Ln),
      (this.toneMappingExposure = 1);
    let y = this,
      L = !1,
      A = 0,
      R = 0,
      N = null,
      E = -1,
      S = null,
      C = new qt(),
      q = new qt(),
      z = null,
      H = new Vt(0),
      $ = 0,
      G = e.width,
      tt = e.height,
      k = 1,
      ot = null,
      pt = null,
      yt = new qt(0, 0, G, tt),
      Nt = new qt(0, 0, G, tt),
      Zt = !1,
      Y = new os(),
      it = !1,
      Mt = !1,
      rt = new oe(),
      Rt = new oe(),
      Dt = new I(),
      Pt = new qt(),
      Wt = {
        background: null,
        fog: null,
        environment: null,
        overrideMaterial: null,
        isScene: !0,
      },
      J = !1;
    function nt() {
      return N === null ? k : 1;
    }
    let T = n;
    function Tt(M, D) {
      return e.getContext(M, D);
    }
    try {
      let M = {
        alpha: !0,
        depth: s,
        stencil: r,
        antialias: o,
        premultipliedAlpha: c,
        preserveDrawingBuffer: l,
        powerPreference: h,
        failIfMajorPerformanceCaveat: d,
      };
      if (
        ("setAttribute" in e && e.setAttribute("data-engine", "three.js r170"),
        e.addEventListener("webglcontextlost", Z, !1),
        e.addEventListener("webglcontextrestored", ft, !1),
        e.addEventListener("webglcontextcreationerror", ut, !1),
        T === null)
      ) {
        let D = "webgl2";
        if (((T = Tt(D, M)), T === null))
          throw Tt(D)
            ? new Error(
                "Error creating WebGL context with your selected attributes."
              )
            : new Error("Error creating WebGL context.");
      }
    } catch (M) {
      throw (console.error("THREE.WebGLRenderer: " + M.message), M);
    }
    let Q,
      _t,
      at,
      Ct,
      mt,
      w,
      x,
      F,
      W,
      K,
      X,
      St,
      lt,
      gt,
      Ht,
      j,
      xt,
      It,
      Lt,
      vt,
      Gt,
      zt,
      te,
      P;
    function ht() {
      (Q = new np(T)),
        Q.init(),
        (zt = new Um(T, Q)),
        (_t = new $f(T, Q, t, zt)),
        (at = new Pm(T, Q)),
        _t.reverseDepthBuffer && f && at.buffers.depth.setReversed(!0),
        (Ct = new rp(T)),
        (mt = new xm()),
        (w = new Dm(T, Q, at, mt, _t, zt, Ct)),
        (x = new Qf(y)),
        (F = new ep(y)),
        (W = new uu(T)),
        (te = new Zf(T, W)),
        (K = new ip(T, W, Ct, te)),
        (X = new op(T, K, W, Ct)),
        (Lt = new ap(T, _t, w)),
        (j = new Kf(mt)),
        (St = new _m(y, x, F, Q, _t, te, j)),
        (lt = new zm(y, mt)),
        (gt = new ym()),
        (Ht = new Tm(Q)),
        (It = new Yf(y, x, F, at, X, m, c)),
        (xt = new Cm(y, X, _t)),
        (P = new km(T, Ct, _t, at)),
        (vt = new Jf(T, Q, Ct)),
        (Gt = new sp(T, Q, Ct)),
        (Ct.programs = St.programs),
        (y.capabilities = _t),
        (y.extensions = Q),
        (y.properties = mt),
        (y.renderLists = gt),
        (y.shadowMap = xt),
        (y.state = at),
        (y.info = Ct);
    }
    ht();
    let V = new po(y, T);
    (this.xr = V),
      (this.getContext = function () {
        return T;
      }),
      (this.getContextAttributes = function () {
        return T.getContextAttributes();
      }),
      (this.forceContextLoss = function () {
        let M = Q.get("WEBGL_lose_context");
        M && M.loseContext();
      }),
      (this.forceContextRestore = function () {
        let M = Q.get("WEBGL_lose_context");
        M && M.restoreContext();
      }),
      (this.getPixelRatio = function () {
        return k;
      }),
      (this.setPixelRatio = function (M) {
        M !== void 0 && ((k = M), this.setSize(G, tt, !1));
      }),
      (this.getSize = function (M) {
        return M.set(G, tt);
      }),
      (this.setSize = function (M, D, O = !0) {
        if (V.isPresenting) {
          console.warn(
            "THREE.WebGLRenderer: Can't change size while VR device is presenting."
          );
          return;
        }
        (G = M),
          (tt = D),
          (e.width = Math.floor(M * k)),
          (e.height = Math.floor(D * k)),
          O === !0 && ((e.style.width = M + "px"), (e.style.height = D + "px")),
          this.setViewport(0, 0, M, D);
      }),
      (this.getDrawingBufferSize = function (M) {
        return M.set(G * k, tt * k).floor();
      }),
      (this.setDrawingBufferSize = function (M, D, O) {
        (G = M),
          (tt = D),
          (k = O),
          (e.width = Math.floor(M * O)),
          (e.height = Math.floor(D * O)),
          this.setViewport(0, 0, M, D);
      }),
      (this.getCurrentViewport = function (M) {
        return M.copy(C);
      }),
      (this.getViewport = function (M) {
        return M.copy(yt);
      }),
      (this.setViewport = function (M, D, O, B) {
        M.isVector4 ? yt.set(M.x, M.y, M.z, M.w) : yt.set(M, D, O, B),
          at.viewport(C.copy(yt).multiplyScalar(k).round());
      }),
      (this.getScissor = function (M) {
        return M.copy(Nt);
      }),
      (this.setScissor = function (M, D, O, B) {
        M.isVector4 ? Nt.set(M.x, M.y, M.z, M.w) : Nt.set(M, D, O, B),
          at.scissor(q.copy(Nt).multiplyScalar(k).round());
      }),
      (this.getScissorTest = function () {
        return Zt;
      }),
      (this.setScissorTest = function (M) {
        at.setScissorTest((Zt = M));
      }),
      (this.setOpaqueSort = function (M) {
        ot = M;
      }),
      (this.setTransparentSort = function (M) {
        pt = M;
      }),
      (this.getClearColor = function (M) {
        return M.copy(It.getClearColor());
      }),
      (this.setClearColor = function () {
        It.setClearColor.apply(It, arguments);
      }),
      (this.getClearAlpha = function () {
        return It.getClearAlpha();
      }),
      (this.setClearAlpha = function () {
        It.setClearAlpha.apply(It, arguments);
      }),
      (this.clear = function (M = !0, D = !0, O = !0) {
        let B = 0;
        if (M) {
          let U = !1;
          if (N !== null) {
            let st = N.texture.format;
            U = st === Go || st === Ho || st === Vo;
          }
          if (U) {
            let st = N.texture.type,
              dt =
                st === vn ||
                st === ti ||
                st === rs ||
                st === Ui ||
                st === zo ||
                st === ko,
              bt = It.getClearColor(),
              wt = It.getClearAlpha(),
              Ut = bt.r,
              Ot = bt.g,
              Et = bt.b;
            dt
              ? ((g[0] = Ut),
                (g[1] = Ot),
                (g[2] = Et),
                (g[3] = wt),
                T.clearBufferuiv(T.COLOR, 0, g))
              : ((_[0] = Ut),
                (_[1] = Ot),
                (_[2] = Et),
                (_[3] = wt),
                T.clearBufferiv(T.COLOR, 0, _));
          } else B |= T.COLOR_BUFFER_BIT;
        }
        D && (B |= T.DEPTH_BUFFER_BIT),
          O &&
            ((B |= T.STENCIL_BUFFER_BIT),
            this.state.buffers.stencil.setMask(4294967295)),
          T.clear(B);
      }),
      (this.clearColor = function () {
        this.clear(!0, !1, !1);
      }),
      (this.clearDepth = function () {
        this.clear(!1, !0, !1);
      }),
      (this.clearStencil = function () {
        this.clear(!1, !1, !0);
      }),
      (this.dispose = function () {
        e.removeEventListener("webglcontextlost", Z, !1),
          e.removeEventListener("webglcontextrestored", ft, !1),
          e.removeEventListener("webglcontextcreationerror", ut, !1),
          gt.dispose(),
          Ht.dispose(),
          mt.dispose(),
          x.dispose(),
          F.dispose(),
          X.dispose(),
          te.dispose(),
          P.dispose(),
          St.dispose(),
          V.dispose(),
          V.removeEventListener("sessionstart", jo),
          V.removeEventListener("sessionend", tc),
          Vn.stop();
      });
    function Z(M) {
      M.preventDefault(),
        console.log("THREE.WebGLRenderer: Context Lost."),
        (L = !0);
    }
    function ft() {
      console.log("THREE.WebGLRenderer: Context Restored."), (L = !1);
      let M = Ct.autoReset,
        D = xt.enabled,
        O = xt.autoUpdate,
        B = xt.needsUpdate,
        U = xt.type;
      ht(),
        (Ct.autoReset = M),
        (xt.enabled = D),
        (xt.autoUpdate = O),
        (xt.needsUpdate = B),
        (xt.type = U);
    }
    function ut(M) {
      console.error(
        "THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",
        M.statusMessage
      );
    }
    function Ft(M) {
      let D = M.target;
      D.removeEventListener("dispose", Ft), ae(D);
    }
    function ae(M) {
      ge(M), mt.remove(M);
    }
    function ge(M) {
      let D = mt.get(M).programs;
      D !== void 0 &&
        (D.forEach(function (O) {
          St.releaseProgram(O);
        }),
        M.isShaderMaterial && St.releaseShaderCache(M));
    }
    this.renderBufferDirect = function (M, D, O, B, U, st) {
      D === null && (D = Wt);
      let dt = U.isMesh && U.matrixWorld.determinant() < 0,
        bt = th(M, D, O, B, U);
      at.setMaterial(B, dt);
      let wt = O.index,
        Ut = 1;
      if (B.wireframe === !0) {
        if (((wt = K.getWireframeAttribute(O)), wt === void 0)) return;
        Ut = 2;
      }
      let Ot = O.drawRange,
        Et = O.attributes.position,
        Yt = Ot.start * Ut,
        ee = (Ot.start + Ot.count) * Ut;
      st !== null &&
        ((Yt = Math.max(Yt, st.start * Ut)),
        (ee = Math.min(ee, (st.start + st.count) * Ut))),
        wt !== null
          ? ((Yt = Math.max(Yt, 0)), (ee = Math.min(ee, wt.count)))
          : Et != null &&
            ((Yt = Math.max(Yt, 0)), (ee = Math.min(ee, Et.count)));
      let ne = ee - Yt;
      if (ne < 0 || ne === 1 / 0) return;
      te.setup(U, B, bt, O, wt);
      let Te,
        Jt = vt;
      if (
        (wt !== null && ((Te = W.get(wt)), (Jt = Gt), Jt.setIndex(Te)),
        U.isMesh)
      )
        B.wireframe === !0
          ? (at.setLineWidth(B.wireframeLinewidth * nt()), Jt.setMode(T.LINES))
          : Jt.setMode(T.TRIANGLES);
      else if (U.isLine) {
        let At = B.linewidth;
        At === void 0 && (At = 1),
          at.setLineWidth(At * nt()),
          U.isLineSegments
            ? Jt.setMode(T.LINES)
            : U.isLineLoop
            ? Jt.setMode(T.LINE_LOOP)
            : Jt.setMode(T.LINE_STRIP);
      } else
        U.isPoints
          ? Jt.setMode(T.POINTS)
          : U.isSprite && Jt.setMode(T.TRIANGLES);
      if (U.isBatchedMesh)
        if (U._multiDrawInstances !== null)
          Jt.renderMultiDrawInstances(
            U._multiDrawStarts,
            U._multiDrawCounts,
            U._multiDrawCount,
            U._multiDrawInstances
          );
        else if (Q.get("WEBGL_multi_draw"))
          Jt.renderMultiDraw(
            U._multiDrawStarts,
            U._multiDrawCounts,
            U._multiDrawCount
          );
        else {
          let At = U._multiDrawStarts,
            cn = U._multiDrawCounts,
            $t = U._multiDrawCount,
            qe = wt ? W.get(wt).bytesPerElement : 1,
            hi = mt.get(B).currentProgram.getUniforms();
          for (let Le = 0; Le < $t; Le++)
            hi.setValue(T, "_gl_DrawID", Le), Jt.render(At[Le] / qe, cn[Le]);
        }
      else if (U.isInstancedMesh) Jt.renderInstances(Yt, ne, U.count);
      else if (O.isInstancedBufferGeometry) {
        let At = O._maxInstanceCount !== void 0 ? O._maxInstanceCount : 1 / 0,
          cn = Math.min(O.instanceCount, At);
        Jt.renderInstances(Yt, ne, cn);
      } else Jt.render(Yt, ne);
    };
    function Kt(M, D, O) {
      M.transparent === !0 && M.side === Ne && M.forceSinglePass === !1
        ? ((M.side = Re),
          (M.needsUpdate = !0),
          vs(M, D, O),
          (M.side = Un),
          (M.needsUpdate = !0),
          vs(M, D, O),
          (M.side = Ne))
        : vs(M, D, O);
    }
    (this.compile = function (M, D, O = null) {
      O === null && (O = M),
        (u = Ht.get(O)),
        u.init(D),
        v.push(u),
        O.traverseVisible(function (U) {
          U.isLight &&
            U.layers.test(D.layers) &&
            (u.pushLight(U), U.castShadow && u.pushShadow(U));
        }),
        M !== O &&
          M.traverseVisible(function (U) {
            U.isLight &&
              U.layers.test(D.layers) &&
              (u.pushLight(U), U.castShadow && u.pushShadow(U));
          }),
        u.setupLights();
      let B = new Set();
      return (
        M.traverse(function (U) {
          if (!(U.isMesh || U.isPoints || U.isLine || U.isSprite)) return;
          let st = U.material;
          if (st)
            if (Array.isArray(st))
              for (let dt = 0; dt < st.length; dt++) {
                let bt = st[dt];
                Kt(bt, O, U), B.add(bt);
              }
            else Kt(st, O, U), B.add(st);
        }),
        v.pop(),
        (u = null),
        B
      );
    }),
      (this.compileAsync = function (M, D, O = null) {
        let B = this.compile(M, D, O);
        return new Promise((U) => {
          function st() {
            if (
              (B.forEach(function (dt) {
                mt.get(dt).currentProgram.isReady() && B.delete(dt);
              }),
              B.size === 0)
            ) {
              U(M);
              return;
            }
            setTimeout(st, 10);
          }
          Q.get("KHR_parallel_shader_compile") !== null
            ? st()
            : setTimeout(st, 10);
        });
      });
    let Xe = null;
    function on(M) {
      Xe && Xe(M);
    }
    function jo() {
      Vn.stop();
    }
    function tc() {
      Vn.start();
    }
    let Vn = new Bl();
    Vn.setAnimationLoop(on),
      typeof self < "u" && Vn.setContext(self),
      (this.setAnimationLoop = function (M) {
        (Xe = M), V.setAnimationLoop(M), M === null ? Vn.stop() : Vn.start();
      }),
      V.addEventListener("sessionstart", jo),
      V.addEventListener("sessionend", tc),
      (this.render = function (M, D) {
        if (D !== void 0 && D.isCamera !== !0) {
          console.error(
            "THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera."
          );
          return;
        }
        if (L === !0) return;
        if (
          (M.matrixWorldAutoUpdate === !0 && M.updateMatrixWorld(),
          D.parent === null &&
            D.matrixWorldAutoUpdate === !0 &&
            D.updateMatrixWorld(),
          V.enabled === !0 &&
            V.isPresenting === !0 &&
            (V.cameraAutoUpdate === !0 && V.updateCamera(D),
            (D = V.getCamera())),
          M.isScene === !0 && M.onBeforeRender(y, M, D, N),
          (u = Ht.get(M, v.length)),
          u.init(D),
          v.push(u),
          Rt.multiplyMatrices(D.projectionMatrix, D.matrixWorldInverse),
          Y.setFromProjectionMatrix(Rt),
          (Mt = this.localClippingEnabled),
          (it = j.init(this.clippingPlanes, Mt)),
          (p = gt.get(M, b.length)),
          p.init(),
          b.push(p),
          V.enabled === !0 && V.isPresenting === !0)
        ) {
          let st = y.xr.getDepthSensingMesh();
          st !== null && Pr(st, D, -1 / 0, y.sortObjects);
        }
        Pr(M, D, 0, y.sortObjects),
          p.finish(),
          y.sortObjects === !0 && p.sort(ot, pt),
          (J =
            V.enabled === !1 ||
            V.isPresenting === !1 ||
            V.hasDepthSensing() === !1),
          J && It.addToRenderList(p, M),
          this.info.render.frame++,
          it === !0 && j.beginShadows();
        let O = u.state.shadowsArray;
        xt.render(O, M, D),
          it === !0 && j.endShadows(),
          this.info.autoReset === !0 && this.info.reset();
        let B = p.opaque,
          U = p.transmissive;
        if ((u.setupLights(), D.isArrayCamera)) {
          let st = D.cameras;
          if (U.length > 0)
            for (let dt = 0, bt = st.length; dt < bt; dt++) {
              let wt = st[dt];
              nc(B, U, M, wt);
            }
          J && It.render(M);
          for (let dt = 0, bt = st.length; dt < bt; dt++) {
            let wt = st[dt];
            ec(p, M, wt, wt.viewport);
          }
        } else U.length > 0 && nc(B, U, M, D), J && It.render(M), ec(p, M, D);
        N !== null &&
          (w.updateMultisampleRenderTarget(N), w.updateRenderTargetMipmap(N)),
          M.isScene === !0 && M.onAfterRender(y, M, D),
          te.resetDefaultState(),
          (E = -1),
          (S = null),
          v.pop(),
          v.length > 0
            ? ((u = v[v.length - 1]),
              it === !0 && j.setGlobalState(y.clippingPlanes, u.state.camera))
            : (u = null),
          b.pop(),
          b.length > 0 ? (p = b[b.length - 1]) : (p = null);
      });
    function Pr(M, D, O, B) {
      if (M.visible === !1) return;
      if (M.layers.test(D.layers)) {
        if (M.isGroup) O = M.renderOrder;
        else if (M.isLOD) M.autoUpdate === !0 && M.update(D);
        else if (M.isLight) u.pushLight(M), M.castShadow && u.pushShadow(M);
        else if (M.isSprite) {
          if (!M.frustumCulled || Y.intersectsSprite(M)) {
            B && Pt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Rt);
            let dt = X.update(M),
              bt = M.material;
            bt.visible && p.push(M, dt, bt, O, Pt.z, null);
          }
        } else if (
          (M.isMesh || M.isLine || M.isPoints) &&
          (!M.frustumCulled || Y.intersectsObject(M))
        ) {
          let dt = X.update(M),
            bt = M.material;
          if (
            (B &&
              (M.boundingSphere !== void 0
                ? (M.boundingSphere === null && M.computeBoundingSphere(),
                  Pt.copy(M.boundingSphere.center))
                : (dt.boundingSphere === null && dt.computeBoundingSphere(),
                  Pt.copy(dt.boundingSphere.center)),
              Pt.applyMatrix4(M.matrixWorld).applyMatrix4(Rt)),
            Array.isArray(bt))
          ) {
            let wt = dt.groups;
            for (let Ut = 0, Ot = wt.length; Ut < Ot; Ut++) {
              let Et = wt[Ut],
                Yt = bt[Et.materialIndex];
              Yt && Yt.visible && p.push(M, dt, Yt, O, Pt.z, Et);
            }
          } else bt.visible && p.push(M, dt, bt, O, Pt.z, null);
        }
      }
      let st = M.children;
      for (let dt = 0, bt = st.length; dt < bt; dt++) Pr(st[dt], D, O, B);
    }
    function ec(M, D, O, B) {
      let U = M.opaque,
        st = M.transmissive,
        dt = M.transparent;
      u.setupLightsView(O),
        it === !0 && j.setGlobalState(y.clippingPlanes, O),
        B && at.viewport(C.copy(B)),
        U.length > 0 && xs(U, D, O),
        st.length > 0 && xs(st, D, O),
        dt.length > 0 && xs(dt, D, O),
        at.buffers.depth.setTest(!0),
        at.buffers.depth.setMask(!0),
        at.buffers.color.setMask(!0),
        at.setPolygonOffset(!1);
    }
    function nc(M, D, O, B) {
      if ((O.isScene === !0 ? O.overrideMaterial : null) !== null) return;
      u.state.transmissionRenderTarget[B.id] === void 0 &&
        (u.state.transmissionRenderTarget[B.id] = new yn(1, 1, {
          generateMipmaps: !0,
          type:
            Q.has("EXT_color_buffer_half_float") ||
            Q.has("EXT_color_buffer_float")
              ? ps
              : vn,
          minFilter: $e,
          samples: 4,
          stencilBuffer: r,
          resolveDepthBuffer: !1,
          resolveStencilBuffer: !1,
          colorSpace: Xt.workingColorSpace,
        }));
      let st = u.state.transmissionRenderTarget[B.id],
        dt = B.viewport || C;
      st.setSize(dt.z, dt.w);
      let bt = y.getRenderTarget();
      y.setRenderTarget(st),
        y.getClearColor(H),
        ($ = y.getClearAlpha()),
        $ < 1 && y.setClearColor(16777215, 0.5),
        y.clear(),
        J && It.render(O);
      let wt = y.toneMapping;
      y.toneMapping = Ln;
      let Ut = B.viewport;
      if (
        (B.viewport !== void 0 && (B.viewport = void 0),
        u.setupLightsView(B),
        it === !0 && j.setGlobalState(y.clippingPlanes, B),
        xs(M, O, B),
        w.updateMultisampleRenderTarget(st),
        w.updateRenderTargetMipmap(st),
        Q.has("WEBGL_multisampled_render_to_texture") === !1)
      ) {
        let Ot = !1;
        for (let Et = 0, Yt = D.length; Et < Yt; Et++) {
          let ee = D[Et],
            ne = ee.object,
            Te = ee.geometry,
            Jt = ee.material,
            At = ee.group;
          if (Jt.side === Ne && ne.layers.test(B.layers)) {
            let cn = Jt.side;
            (Jt.side = Re),
              (Jt.needsUpdate = !0),
              ic(ne, O, B, Te, Jt, At),
              (Jt.side = cn),
              (Jt.needsUpdate = !0),
              (Ot = !0);
          }
        }
        Ot === !0 &&
          (w.updateMultisampleRenderTarget(st), w.updateRenderTargetMipmap(st));
      }
      y.setRenderTarget(bt),
        y.setClearColor(H, $),
        Ut !== void 0 && (B.viewport = Ut),
        (y.toneMapping = wt);
    }
    function xs(M, D, O) {
      let B = D.isScene === !0 ? D.overrideMaterial : null;
      for (let U = 0, st = M.length; U < st; U++) {
        let dt = M[U],
          bt = dt.object,
          wt = dt.geometry,
          Ut = B === null ? dt.material : B,
          Ot = dt.group;
        bt.layers.test(O.layers) && ic(bt, D, O, wt, Ut, Ot);
      }
    }
    function ic(M, D, O, B, U, st) {
      M.onBeforeRender(y, D, O, B, U, st),
        M.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse, M.matrixWorld),
        M.normalMatrix.getNormalMatrix(M.modelViewMatrix),
        U.onBeforeRender(y, D, O, B, M, st),
        U.transparent === !0 && U.side === Ne && U.forceSinglePass === !1
          ? ((U.side = Re),
            (U.needsUpdate = !0),
            y.renderBufferDirect(O, D, B, U, M, st),
            (U.side = Un),
            (U.needsUpdate = !0),
            y.renderBufferDirect(O, D, B, U, M, st),
            (U.side = Ne))
          : y.renderBufferDirect(O, D, B, U, M, st),
        M.onAfterRender(y, D, O, B, U, st);
    }
    function vs(M, D, O) {
      D.isScene !== !0 && (D = Wt);
      let B = mt.get(M),
        U = u.state.lights,
        st = u.state.shadowsArray,
        dt = U.state.version,
        bt = St.getParameters(M, U.state, st, D, O),
        wt = St.getProgramCacheKey(bt),
        Ut = B.programs;
      (B.environment = M.isMeshStandardMaterial ? D.environment : null),
        (B.fog = D.fog),
        (B.envMap = (M.isMeshStandardMaterial ? F : x).get(
          M.envMap || B.environment
        )),
        (B.envMapRotation =
          B.environment !== null && M.envMap === null
            ? D.environmentRotation
            : M.envMapRotation),
        Ut === void 0 &&
          (M.addEventListener("dispose", Ft),
          (Ut = new Map()),
          (B.programs = Ut));
      let Ot = Ut.get(wt);
      if (Ot !== void 0) {
        if (B.currentProgram === Ot && B.lightsStateVersion === dt)
          return rc(M, bt), Ot;
      } else
        (bt.uniforms = St.getUniforms(M)),
          M.onBeforeCompile(bt, y),
          (Ot = St.acquireProgram(bt, wt)),
          Ut.set(wt, Ot),
          (B.uniforms = bt.uniforms);
      let Et = B.uniforms;
      return (
        ((!M.isShaderMaterial && !M.isRawShaderMaterial) ||
          M.clipping === !0) &&
          (Et.clippingPlanes = j.uniform),
        rc(M, bt),
        (B.needsLights = nh(M)),
        (B.lightsStateVersion = dt),
        B.needsLights &&
          ((Et.ambientLightColor.value = U.state.ambient),
          (Et.lightProbe.value = U.state.probe),
          (Et.directionalLights.value = U.state.directional),
          (Et.directionalLightShadows.value = U.state.directionalShadow),
          (Et.spotLights.value = U.state.spot),
          (Et.spotLightShadows.value = U.state.spotShadow),
          (Et.rectAreaLights.value = U.state.rectArea),
          (Et.ltc_1.value = U.state.rectAreaLTC1),
          (Et.ltc_2.value = U.state.rectAreaLTC2),
          (Et.pointLights.value = U.state.point),
          (Et.pointLightShadows.value = U.state.pointShadow),
          (Et.hemisphereLights.value = U.state.hemi),
          (Et.directionalShadowMap.value = U.state.directionalShadowMap),
          (Et.directionalShadowMatrix.value = U.state.directionalShadowMatrix),
          (Et.spotShadowMap.value = U.state.spotShadowMap),
          (Et.spotLightMatrix.value = U.state.spotLightMatrix),
          (Et.spotLightMap.value = U.state.spotLightMap),
          (Et.pointShadowMap.value = U.state.pointShadowMap),
          (Et.pointShadowMatrix.value = U.state.pointShadowMatrix)),
        (B.currentProgram = Ot),
        (B.uniformsList = null),
        Ot
      );
    }
    function sc(M) {
      if (M.uniformsList === null) {
        let D = M.currentProgram.getUniforms();
        M.uniformsList = Ii.seqWithValue(D.seq, M.uniforms);
      }
      return M.uniformsList;
    }
    function rc(M, D) {
      let O = mt.get(M);
      (O.outputColorSpace = D.outputColorSpace),
        (O.batching = D.batching),
        (O.batchingColor = D.batchingColor),
        (O.instancing = D.instancing),
        (O.instancingColor = D.instancingColor),
        (O.instancingMorph = D.instancingMorph),
        (O.skinning = D.skinning),
        (O.morphTargets = D.morphTargets),
        (O.morphNormals = D.morphNormals),
        (O.morphColors = D.morphColors),
        (O.morphTargetsCount = D.morphTargetsCount),
        (O.numClippingPlanes = D.numClippingPlanes),
        (O.numIntersection = D.numClipIntersection),
        (O.vertexAlphas = D.vertexAlphas),
        (O.vertexTangents = D.vertexTangents),
        (O.toneMapping = D.toneMapping);
    }
    function th(M, D, O, B, U) {
      D.isScene !== !0 && (D = Wt), w.resetTextureUnits();
      let st = D.fog,
        dt = B.isMeshStandardMaterial ? D.environment : null,
        bt =
          N === null
            ? y.outputColorSpace
            : N.isXRRenderTarget === !0
            ? N.texture.colorSpace
            : ki,
        wt = (B.isMeshStandardMaterial ? F : x).get(B.envMap || dt),
        Ut =
          B.vertexColors === !0 &&
          !!O.attributes.color &&
          O.attributes.color.itemSize === 4,
        Ot = !!O.attributes.tangent && (!!B.normalMap || B.anisotropy > 0),
        Et = !!O.morphAttributes.position,
        Yt = !!O.morphAttributes.normal,
        ee = !!O.morphAttributes.color,
        ne = Ln;
      B.toneMapped &&
        (N === null || N.isXRRenderTarget === !0) &&
        (ne = y.toneMapping);
      let Te =
          O.morphAttributes.position ||
          O.morphAttributes.normal ||
          O.morphAttributes.color,
        Jt = Te !== void 0 ? Te.length : 0,
        At = mt.get(B),
        cn = u.state.lights;
      if (it === !0 && (Mt === !0 || M !== S)) {
        let ze = M === S && B.id === E;
        j.setState(B, M, ze);
      }
      let $t = !1;
      B.version === At.__version
        ? ((At.needsLights && At.lightsStateVersion !== cn.state.version) ||
            At.outputColorSpace !== bt ||
            (U.isBatchedMesh && At.batching === !1) ||
            (!U.isBatchedMesh && At.batching === !0) ||
            (U.isBatchedMesh &&
              At.batchingColor === !0 &&
              U.colorTexture === null) ||
            (U.isBatchedMesh &&
              At.batchingColor === !1 &&
              U.colorTexture !== null) ||
            (U.isInstancedMesh && At.instancing === !1) ||
            (!U.isInstancedMesh && At.instancing === !0) ||
            (U.isSkinnedMesh && At.skinning === !1) ||
            (!U.isSkinnedMesh && At.skinning === !0) ||
            (U.isInstancedMesh &&
              At.instancingColor === !0 &&
              U.instanceColor === null) ||
            (U.isInstancedMesh &&
              At.instancingColor === !1 &&
              U.instanceColor !== null) ||
            (U.isInstancedMesh &&
              At.instancingMorph === !0 &&
              U.morphTexture === null) ||
            (U.isInstancedMesh &&
              At.instancingMorph === !1 &&
              U.morphTexture !== null) ||
            At.envMap !== wt ||
            (B.fog === !0 && At.fog !== st) ||
            (At.numClippingPlanes !== void 0 &&
              (At.numClippingPlanes !== j.numPlanes ||
                At.numIntersection !== j.numIntersection)) ||
            At.vertexAlphas !== Ut ||
            At.vertexTangents !== Ot ||
            At.morphTargets !== Et ||
            At.morphNormals !== Yt ||
            At.morphColors !== ee ||
            At.toneMapping !== ne ||
            At.morphTargetsCount !== Jt) &&
          ($t = !0)
        : (($t = !0), (At.__version = B.version));
      let qe = At.currentProgram;
      $t === !0 && (qe = vs(B, D, U));
      let hi = !1,
        Le = !1,
        Xi = !1,
        ie = qe.getUniforms(),
        en = At.uniforms;
      if (
        (at.useProgram(qe.program) && ((hi = !0), (Le = !0), (Xi = !0)),
        B.id !== E && ((E = B.id), (Le = !0)),
        hi || S !== M)
      ) {
        at.buffers.depth.getReversed()
          ? (rt.copy(M.projectionMatrix),
            Xh(rt),
            qh(rt),
            ie.setValue(T, "projectionMatrix", rt))
          : ie.setValue(T, "projectionMatrix", M.projectionMatrix),
          ie.setValue(T, "viewMatrix", M.matrixWorldInverse);
        let Mn = ie.map.cameraPosition;
        Mn !== void 0 &&
          Mn.setValue(T, Dt.setFromMatrixPosition(M.matrixWorld)),
          _t.logarithmicDepthBuffer &&
            ie.setValue(
              T,
              "logDepthBufFC",
              2 / (Math.log(M.far + 1) / Math.LN2)
            ),
          (B.isMeshPhongMaterial ||
            B.isMeshToonMaterial ||
            B.isMeshLambertMaterial ||
            B.isMeshBasicMaterial ||
            B.isMeshStandardMaterial ||
            B.isShaderMaterial) &&
            ie.setValue(T, "isOrthographic", M.isOrthographicCamera === !0),
          S !== M && ((S = M), (Le = !0), (Xi = !0));
      }
      if (U.isSkinnedMesh) {
        ie.setOptional(T, U, "bindMatrix"),
          ie.setOptional(T, U, "bindMatrixInverse");
        let ze = U.skeleton;
        ze &&
          (ze.boneTexture === null && ze.computeBoneTexture(),
          ie.setValue(T, "boneTexture", ze.boneTexture, w));
      }
      U.isBatchedMesh &&
        (ie.setOptional(T, U, "batchingTexture"),
        ie.setValue(T, "batchingTexture", U._matricesTexture, w),
        ie.setOptional(T, U, "batchingIdTexture"),
        ie.setValue(T, "batchingIdTexture", U._indirectTexture, w),
        ie.setOptional(T, U, "batchingColorTexture"),
        U._colorsTexture !== null &&
          ie.setValue(T, "batchingColorTexture", U._colorsTexture, w));
      let qi = O.morphAttributes;
      if (
        ((qi.position !== void 0 ||
          qi.normal !== void 0 ||
          qi.color !== void 0) &&
          Lt.update(U, O, qe),
        (Le || At.receiveShadow !== U.receiveShadow) &&
          ((At.receiveShadow = U.receiveShadow),
          ie.setValue(T, "receiveShadow", U.receiveShadow)),
        B.isMeshGouraudMaterial &&
          B.envMap !== null &&
          ((en.envMap.value = wt),
          (en.flipEnvMap.value =
            wt.isCubeTexture && wt.isRenderTargetTexture === !1 ? -1 : 1)),
        B.isMeshStandardMaterial &&
          B.envMap === null &&
          D.environment !== null &&
          (en.envMapIntensity.value = D.environmentIntensity),
        Le &&
          (ie.setValue(T, "toneMappingExposure", y.toneMappingExposure),
          At.needsLights && eh(en, Xi),
          st && B.fog === !0 && lt.refreshFogUniforms(en, st),
          lt.refreshMaterialUniforms(
            en,
            B,
            k,
            tt,
            u.state.transmissionRenderTarget[M.id]
          ),
          Ii.upload(T, sc(At), en, w)),
        B.isShaderMaterial &&
          B.uniformsNeedUpdate === !0 &&
          (Ii.upload(T, sc(At), en, w), (B.uniformsNeedUpdate = !1)),
        B.isSpriteMaterial && ie.setValue(T, "center", U.center),
        ie.setValue(T, "modelViewMatrix", U.modelViewMatrix),
        ie.setValue(T, "normalMatrix", U.normalMatrix),
        ie.setValue(T, "modelMatrix", U.matrixWorld),
        B.isShaderMaterial || B.isRawShaderMaterial)
      ) {
        let ze = B.uniformsGroups;
        for (let Mn = 0, Sn = ze.length; Mn < Sn; Mn++) {
          let ac = ze[Mn];
          P.update(ac, qe), P.bind(ac, qe);
        }
      }
      return qe;
    }
    function eh(M, D) {
      (M.ambientLightColor.needsUpdate = D),
        (M.lightProbe.needsUpdate = D),
        (M.directionalLights.needsUpdate = D),
        (M.directionalLightShadows.needsUpdate = D),
        (M.pointLights.needsUpdate = D),
        (M.pointLightShadows.needsUpdate = D),
        (M.spotLights.needsUpdate = D),
        (M.spotLightShadows.needsUpdate = D),
        (M.rectAreaLights.needsUpdate = D),
        (M.hemisphereLights.needsUpdate = D);
    }
    function nh(M) {
      return (
        M.isMeshLambertMaterial ||
        M.isMeshToonMaterial ||
        M.isMeshPhongMaterial ||
        M.isMeshStandardMaterial ||
        M.isShadowMaterial ||
        (M.isShaderMaterial && M.lights === !0)
      );
    }
    (this.getActiveCubeFace = function () {
      return A;
    }),
      (this.getActiveMipmapLevel = function () {
        return R;
      }),
      (this.getRenderTarget = function () {
        return N;
      }),
      (this.setRenderTargetTextures = function (M, D, O) {
        (mt.get(M.texture).__webglTexture = D),
          (mt.get(M.depthTexture).__webglTexture = O);
        let B = mt.get(M);
        (B.__hasExternalTextures = !0),
          (B.__autoAllocateDepthBuffer = O === void 0),
          B.__autoAllocateDepthBuffer ||
            (Q.has("WEBGL_multisampled_render_to_texture") === !0 &&
              (console.warn(
                "THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"
              ),
              (B.__useRenderToTexture = !1)));
      }),
      (this.setRenderTargetFramebuffer = function (M, D) {
        let O = mt.get(M);
        (O.__webglFramebuffer = D), (O.__useDefaultFramebuffer = D === void 0);
      }),
      (this.setRenderTarget = function (M, D = 0, O = 0) {
        (N = M), (A = D), (R = O);
        let B = !0,
          U = null,
          st = !1,
          dt = !1;
        if (M) {
          let wt = mt.get(M);
          if (wt.__useDefaultFramebuffer !== void 0)
            at.bindFramebuffer(T.FRAMEBUFFER, null), (B = !1);
          else if (wt.__webglFramebuffer === void 0) w.setupRenderTarget(M);
          else if (wt.__hasExternalTextures)
            w.rebindTextures(
              M,
              mt.get(M.texture).__webglTexture,
              mt.get(M.depthTexture).__webglTexture
            );
          else if (M.depthBuffer) {
            let Et = M.depthTexture;
            if (wt.__boundDepthTexture !== Et) {
              if (
                Et !== null &&
                mt.has(Et) &&
                (M.width !== Et.image.width || M.height !== Et.image.height)
              )
                throw new Error(
                  "WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size."
                );
              w.setupDepthRenderbuffer(M);
            }
          }
          let Ut = M.texture;
          (Ut.isData3DTexture ||
            Ut.isDataArrayTexture ||
            Ut.isCompressedArrayTexture) &&
            (dt = !0);
          let Ot = mt.get(M).__webglFramebuffer;
          M.isWebGLCubeRenderTarget
            ? (Array.isArray(Ot[D]) ? (U = Ot[D][O]) : (U = Ot[D]), (st = !0))
            : M.samples > 0 && w.useMultisampledRTT(M) === !1
            ? (U = mt.get(M).__webglMultisampledFramebuffer)
            : Array.isArray(Ot)
            ? (U = Ot[O])
            : (U = Ot),
            C.copy(M.viewport),
            q.copy(M.scissor),
            (z = M.scissorTest);
        } else
          C.copy(yt).multiplyScalar(k).floor(),
            q.copy(Nt).multiplyScalar(k).floor(),
            (z = Zt);
        if (
          (at.bindFramebuffer(T.FRAMEBUFFER, U) && B && at.drawBuffers(M, U),
          at.viewport(C),
          at.scissor(q),
          at.setScissorTest(z),
          st)
        ) {
          let wt = mt.get(M.texture);
          T.framebufferTexture2D(
            T.FRAMEBUFFER,
            T.COLOR_ATTACHMENT0,
            T.TEXTURE_CUBE_MAP_POSITIVE_X + D,
            wt.__webglTexture,
            O
          );
        } else if (dt) {
          let wt = mt.get(M.texture),
            Ut = D || 0;
          T.framebufferTextureLayer(
            T.FRAMEBUFFER,
            T.COLOR_ATTACHMENT0,
            wt.__webglTexture,
            O || 0,
            Ut
          );
        }
        E = -1;
      }),
      (this.readRenderTargetPixels = function (M, D, O, B, U, st, dt) {
        if (!(M && M.isWebGLRenderTarget)) {
          console.error(
            "THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget."
          );
          return;
        }
        let bt = mt.get(M).__webglFramebuffer;
        if ((M.isWebGLCubeRenderTarget && dt !== void 0 && (bt = bt[dt]), bt)) {
          at.bindFramebuffer(T.FRAMEBUFFER, bt);
          try {
            let wt = M.texture,
              Ut = wt.format,
              Ot = wt.type;
            if (!_t.textureFormatReadable(Ut)) {
              console.error(
                "THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format."
              );
              return;
            }
            if (!_t.textureTypeReadable(Ot)) {
              console.error(
                "THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type."
              );
              return;
            }
            D >= 0 &&
              D <= M.width - B &&
              O >= 0 &&
              O <= M.height - U &&
              T.readPixels(D, O, B, U, zt.convert(Ut), zt.convert(Ot), st);
          } finally {
            let wt = N !== null ? mt.get(N).__webglFramebuffer : null;
            at.bindFramebuffer(T.FRAMEBUFFER, wt);
          }
        }
      }),
      (this.readRenderTargetPixelsAsync = async function (
        M,
        D,
        O,
        B,
        U,
        st,
        dt
      ) {
        if (!(M && M.isWebGLRenderTarget))
          throw new Error(
            "THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget."
          );
        let bt = mt.get(M).__webglFramebuffer;
        if ((M.isWebGLCubeRenderTarget && dt !== void 0 && (bt = bt[dt]), bt)) {
          let wt = M.texture,
            Ut = wt.format,
            Ot = wt.type;
          if (!_t.textureFormatReadable(Ut))
            throw new Error(
              "THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format."
            );
          if (!_t.textureTypeReadable(Ot))
            throw new Error(
              "THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type."
            );
          if (D >= 0 && D <= M.width - B && O >= 0 && O <= M.height - U) {
            at.bindFramebuffer(T.FRAMEBUFFER, bt);
            let Et = T.createBuffer();
            T.bindBuffer(T.PIXEL_PACK_BUFFER, Et),
              T.bufferData(T.PIXEL_PACK_BUFFER, st.byteLength, T.STREAM_READ),
              T.readPixels(D, O, B, U, zt.convert(Ut), zt.convert(Ot), 0);
            let Yt = N !== null ? mt.get(N).__webglFramebuffer : null;
            at.bindFramebuffer(T.FRAMEBUFFER, Yt);
            let ee = T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE, 0);
            return (
              T.flush(),
              await Wh(T, ee, 4),
              T.bindBuffer(T.PIXEL_PACK_BUFFER, Et),
              T.getBufferSubData(T.PIXEL_PACK_BUFFER, 0, st),
              T.deleteBuffer(Et),
              T.deleteSync(ee),
              st
            );
          } else
            throw new Error(
              "THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range."
            );
        }
      }),
      (this.copyFramebufferToTexture = function (M, D = null, O = 0) {
        M.isTexture !== !0 &&
          (Qi(
            "WebGLRenderer: copyFramebufferToTexture function signature has changed."
          ),
          (D = arguments[0] || null),
          (M = arguments[1]));
        let B = Math.pow(2, -O),
          U = Math.floor(M.image.width * B),
          st = Math.floor(M.image.height * B),
          dt = D !== null ? D.x : 0,
          bt = D !== null ? D.y : 0;
        w.setTexture2D(M, 0),
          T.copyTexSubImage2D(T.TEXTURE_2D, O, 0, 0, dt, bt, U, st),
          at.unbindTexture();
      }),
      (this.copyTextureToTexture = function (M, D, O = null, B = null, U = 0) {
        M.isTexture !== !0 &&
          (Qi(
            "WebGLRenderer: copyTextureToTexture function signature has changed."
          ),
          (B = arguments[0] || null),
          (M = arguments[1]),
          (D = arguments[2]),
          (U = arguments[3] || 0),
          (O = null));
        let st,
          dt,
          bt,
          wt,
          Ut,
          Ot,
          Et,
          Yt,
          ee,
          ne = M.isCompressedTexture ? M.mipmaps[U] : M.image;
        O !== null
          ? ((st = O.max.x - O.min.x),
            (dt = O.max.y - O.min.y),
            (bt = O.isBox3 ? O.max.z - O.min.z : 1),
            (wt = O.min.x),
            (Ut = O.min.y),
            (Ot = O.isBox3 ? O.min.z : 0))
          : ((st = ne.width),
            (dt = ne.height),
            (bt = ne.depth || 1),
            (wt = 0),
            (Ut = 0),
            (Ot = 0)),
          B !== null
            ? ((Et = B.x), (Yt = B.y), (ee = B.z))
            : ((Et = 0), (Yt = 0), (ee = 0));
        let Te = zt.convert(D.format),
          Jt = zt.convert(D.type),
          At;
        D.isData3DTexture
          ? (w.setTexture3D(D, 0), (At = T.TEXTURE_3D))
          : D.isDataArrayTexture || D.isCompressedArrayTexture
          ? (w.setTexture2DArray(D, 0), (At = T.TEXTURE_2D_ARRAY))
          : (w.setTexture2D(D, 0), (At = T.TEXTURE_2D)),
          T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL, D.flipY),
          T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL, D.premultiplyAlpha),
          T.pixelStorei(T.UNPACK_ALIGNMENT, D.unpackAlignment);
        let cn = T.getParameter(T.UNPACK_ROW_LENGTH),
          $t = T.getParameter(T.UNPACK_IMAGE_HEIGHT),
          qe = T.getParameter(T.UNPACK_SKIP_PIXELS),
          hi = T.getParameter(T.UNPACK_SKIP_ROWS),
          Le = T.getParameter(T.UNPACK_SKIP_IMAGES);
        T.pixelStorei(T.UNPACK_ROW_LENGTH, ne.width),
          T.pixelStorei(T.UNPACK_IMAGE_HEIGHT, ne.height),
          T.pixelStorei(T.UNPACK_SKIP_PIXELS, wt),
          T.pixelStorei(T.UNPACK_SKIP_ROWS, Ut),
          T.pixelStorei(T.UNPACK_SKIP_IMAGES, Ot);
        let Xi = M.isDataArrayTexture || M.isData3DTexture,
          ie = D.isDataArrayTexture || D.isData3DTexture;
        if (M.isRenderTargetTexture || M.isDepthTexture) {
          let en = mt.get(M),
            qi = mt.get(D),
            ze = mt.get(en.__renderTarget),
            Mn = mt.get(qi.__renderTarget);
          at.bindFramebuffer(T.READ_FRAMEBUFFER, ze.__webglFramebuffer),
            at.bindFramebuffer(T.DRAW_FRAMEBUFFER, Mn.__webglFramebuffer);
          for (let Sn = 0; Sn < bt; Sn++)
            Xi &&
              T.framebufferTextureLayer(
                T.READ_FRAMEBUFFER,
                T.COLOR_ATTACHMENT0,
                mt.get(M).__webglTexture,
                U,
                Ot + Sn
              ),
              M.isDepthTexture
                ? (ie &&
                    T.framebufferTextureLayer(
                      T.DRAW_FRAMEBUFFER,
                      T.COLOR_ATTACHMENT0,
                      mt.get(D).__webglTexture,
                      U,
                      ee + Sn
                    ),
                  T.blitFramebuffer(
                    wt,
                    Ut,
                    st,
                    dt,
                    Et,
                    Yt,
                    st,
                    dt,
                    T.DEPTH_BUFFER_BIT,
                    T.NEAREST
                  ))
                : ie
                ? T.copyTexSubImage3D(At, U, Et, Yt, ee + Sn, wt, Ut, st, dt)
                : T.copyTexSubImage2D(At, U, Et, Yt, ee + Sn, wt, Ut, st, dt);
          at.bindFramebuffer(T.READ_FRAMEBUFFER, null),
            at.bindFramebuffer(T.DRAW_FRAMEBUFFER, null);
        } else
          ie
            ? M.isDataTexture || M.isData3DTexture
              ? T.texSubImage3D(At, U, Et, Yt, ee, st, dt, bt, Te, Jt, ne.data)
              : D.isCompressedArrayTexture
              ? T.compressedTexSubImage3D(
                  At,
                  U,
                  Et,
                  Yt,
                  ee,
                  st,
                  dt,
                  bt,
                  Te,
                  ne.data
                )
              : T.texSubImage3D(At, U, Et, Yt, ee, st, dt, bt, Te, Jt, ne)
            : M.isDataTexture
            ? T.texSubImage2D(T.TEXTURE_2D, U, Et, Yt, st, dt, Te, Jt, ne.data)
            : M.isCompressedTexture
            ? T.compressedTexSubImage2D(
                T.TEXTURE_2D,
                U,
                Et,
                Yt,
                ne.width,
                ne.height,
                Te,
                ne.data
              )
            : T.texSubImage2D(T.TEXTURE_2D, U, Et, Yt, st, dt, Te, Jt, ne);
        T.pixelStorei(T.UNPACK_ROW_LENGTH, cn),
          T.pixelStorei(T.UNPACK_IMAGE_HEIGHT, $t),
          T.pixelStorei(T.UNPACK_SKIP_PIXELS, qe),
          T.pixelStorei(T.UNPACK_SKIP_ROWS, hi),
          T.pixelStorei(T.UNPACK_SKIP_IMAGES, Le),
          U === 0 && D.generateMipmaps && T.generateMipmap(At),
          at.unbindTexture();
      }),
      (this.copyTextureToTexture3D = function (
        M,
        D,
        O = null,
        B = null,
        U = 0
      ) {
        return (
          M.isTexture !== !0 &&
            (Qi(
              "WebGLRenderer: copyTextureToTexture3D function signature has changed."
            ),
            (O = arguments[0] || null),
            (B = arguments[1] || null),
            (M = arguments[2]),
            (D = arguments[3]),
            (U = arguments[4] || 0)),
          Qi(
            'WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'
          ),
          this.copyTextureToTexture(M, D, O, B, U)
        );
      }),
      (this.initRenderTarget = function (M) {
        mt.get(M).__webglFramebuffer === void 0 && w.setupRenderTarget(M);
      }),
      (this.initTexture = function (M) {
        M.isCubeTexture
          ? w.setTextureCube(M, 0)
          : M.isData3DTexture
          ? w.setTexture3D(M, 0)
          : M.isDataArrayTexture || M.isCompressedArrayTexture
          ? w.setTexture2DArray(M, 0)
          : w.setTexture2D(M, 0),
          at.unbindTexture();
      }),
      (this.resetState = function () {
        (A = 0), (R = 0), (N = null), at.reset(), te.reset();
      }),
      typeof __THREE_DEVTOOLS__ < "u" &&
        __THREE_DEVTOOLS__.dispatchEvent(
          new CustomEvent("observe", { detail: this })
        );
  }
  get coordinateSystem() {
    return _n;
  }
  get outputColorSpace() {
    return this._outputColorSpace;
  }
  set outputColorSpace(t) {
    this._outputColorSpace = t;
    let e = this.getContext();
    (e.drawingBufferColorspace = Xt._getDrawingBufferColorSpace(t)),
      (e.unpackColorSpace = Xt._getUnpackColorSpace());
  }
};
var zn = class extends Pe {
  constructor() {
    super(),
      (this.isScene = !0),
      (this.type = "Scene"),
      (this.background = null),
      (this.environment = null),
      (this.fog = null),
      (this.backgroundBlurriness = 0),
      (this.backgroundIntensity = 1),
      (this.backgroundRotation = new rn()),
      (this.environmentIntensity = 1),
      (this.environmentRotation = new rn()),
      (this.overrideMaterial = null),
      typeof __THREE_DEVTOOLS__ < "u" &&
        __THREE_DEVTOOLS__.dispatchEvent(
          new CustomEvent("observe", { detail: this })
        );
  }
  copy(t, e) {
    return (
      super.copy(t, e),
      t.background !== null && (this.background = t.background.clone()),
      t.environment !== null && (this.environment = t.environment.clone()),
      t.fog !== null && (this.fog = t.fog.clone()),
      (this.backgroundBlurriness = t.backgroundBlurriness),
      (this.backgroundIntensity = t.backgroundIntensity),
      this.backgroundRotation.copy(t.backgroundRotation),
      (this.environmentIntensity = t.environmentIntensity),
      this.environmentRotation.copy(t.environmentRotation),
      t.overrideMaterial !== null &&
        (this.overrideMaterial = t.overrideMaterial.clone()),
      (this.matrixAutoUpdate = t.matrixAutoUpdate),
      this
    );
  }
  toJSON(t) {
    let e = super.toJSON(t);
    return (
      this.fog !== null && (e.object.fog = this.fog.toJSON()),
      this.backgroundBlurriness > 0 &&
        (e.object.backgroundBlurriness = this.backgroundBlurriness),
      this.backgroundIntensity !== 1 &&
        (e.object.backgroundIntensity = this.backgroundIntensity),
      (e.object.backgroundRotation = this.backgroundRotation.toArray()),
      this.environmentIntensity !== 1 &&
        (e.object.environmentIntensity = this.environmentIntensity),
      (e.object.environmentRotation = this.environmentRotation.toArray()),
      e
    );
  }
};
var cr = class extends Ie {
  constructor(t = null, e = 1, n = 1, s, r, a, o, c, l = ye, h = ye, d, f) {
    super(null, a, o, c, l, h, s, r, d, f),
      (this.isDataTexture = !0),
      (this.image = { data: t, width: e, height: n }),
      (this.generateMipmaps = !1),
      (this.flipY = !1),
      (this.unpackAlignment = 1);
  }
};
var Qe = class extends Ie {
    constructor(t, e, n, s, r, a, o, c, l) {
      super(t, e, n, s, r, a, o, c, l),
        (this.isCanvasTexture = !0),
        (this.needsUpdate = !0);
    }
  },
  Ge = class {
    constructor() {
      (this.type = "Curve"), (this.arcLengthDivisions = 200);
    }
    getPoint() {
      return console.warn("THREE.Curve: .getPoint() not implemented."), null;
    }
    getPointAt(t, e) {
      let n = this.getUtoTmapping(t);
      return this.getPoint(n, e);
    }
    getPoints(t = 5) {
      let e = [];
      for (let n = 0; n <= t; n++) e.push(this.getPoint(n / t));
      return e;
    }
    getSpacedPoints(t = 5) {
      let e = [];
      for (let n = 0; n <= t; n++) e.push(this.getPointAt(n / t));
      return e;
    }
    getLength() {
      let t = this.getLengths();
      return t[t.length - 1];
    }
    getLengths(t = this.arcLengthDivisions) {
      if (
        this.cacheArcLengths &&
        this.cacheArcLengths.length === t + 1 &&
        !this.needsUpdate
      )
        return this.cacheArcLengths;
      this.needsUpdate = !1;
      let e = [],
        n,
        s = this.getPoint(0),
        r = 0;
      e.push(0);
      for (let a = 1; a <= t; a++)
        (n = this.getPoint(a / t)), (r += n.distanceTo(s)), e.push(r), (s = n);
      return (this.cacheArcLengths = e), e;
    }
    updateArcLengths() {
      (this.needsUpdate = !0), this.getLengths();
    }
    getUtoTmapping(t, e) {
      let n = this.getLengths(),
        s = 0,
        r = n.length,
        a;
      e ? (a = e) : (a = t * n[r - 1]);
      let o = 0,
        c = r - 1,
        l;
      for (; o <= c; )
        if (((s = Math.floor(o + (c - o) / 2)), (l = n[s] - a), l < 0))
          o = s + 1;
        else if (l > 0) c = s - 1;
        else {
          c = s;
          break;
        }
      if (((s = c), n[s] === a)) return s / (r - 1);
      let h = n[s],
        f = n[s + 1] - h,
        m = (a - h) / f;
      return (s + m) / (r - 1);
    }
    getTangent(t, e) {
      let s = t - 1e-4,
        r = t + 1e-4;
      s < 0 && (s = 0), r > 1 && (r = 1);
      let a = this.getPoint(s),
        o = this.getPoint(r),
        c = e || (a.isVector2 ? new et() : new I());
      return c.copy(o).sub(a).normalize(), c;
    }
    getTangentAt(t, e) {
      let n = this.getUtoTmapping(t);
      return this.getTangent(n, e);
    }
    computeFrenetFrames(t, e) {
      let n = new I(),
        s = [],
        r = [],
        a = [],
        o = new I(),
        c = new oe();
      for (let m = 0; m <= t; m++) {
        let g = m / t;
        s[m] = this.getTangentAt(g, new I());
      }
      (r[0] = new I()), (a[0] = new I());
      let l = Number.MAX_VALUE,
        h = Math.abs(s[0].x),
        d = Math.abs(s[0].y),
        f = Math.abs(s[0].z);
      h <= l && ((l = h), n.set(1, 0, 0)),
        d <= l && ((l = d), n.set(0, 1, 0)),
        f <= l && n.set(0, 0, 1),
        o.crossVectors(s[0], n).normalize(),
        r[0].crossVectors(s[0], o),
        a[0].crossVectors(s[0], r[0]);
      for (let m = 1; m <= t; m++) {
        if (
          ((r[m] = r[m - 1].clone()),
          (a[m] = a[m - 1].clone()),
          o.crossVectors(s[m - 1], s[m]),
          o.length() > Number.EPSILON)
        ) {
          o.normalize();
          let g = Math.acos(ve(s[m - 1].dot(s[m]), -1, 1));
          r[m].applyMatrix4(c.makeRotationAxis(o, g));
        }
        a[m].crossVectors(s[m], r[m]);
      }
      if (e === !0) {
        let m = Math.acos(ve(r[0].dot(r[t]), -1, 1));
        (m /= t), s[0].dot(o.crossVectors(r[0], r[t])) > 0 && (m = -m);
        for (let g = 1; g <= t; g++)
          r[g].applyMatrix4(c.makeRotationAxis(s[g], m * g)),
            a[g].crossVectors(s[g], r[g]);
      }
      return { tangents: s, normals: r, binormals: a };
    }
    clone() {
      return new this.constructor().copy(this);
    }
    copy(t) {
      return (this.arcLengthDivisions = t.arcLengthDivisions), this;
    }
    toJSON() {
      let t = {
        metadata: { version: 4.6, type: "Curve", generator: "Curve.toJSON" },
      };
      return (
        (t.arcLengthDivisions = this.arcLengthDivisions),
        (t.type = this.type),
        t
      );
    }
    fromJSON(t) {
      return (this.arcLengthDivisions = t.arcLengthDivisions), this;
    }
  },
  cs = class extends Ge {
    constructor(
      t = 0,
      e = 0,
      n = 1,
      s = 1,
      r = 0,
      a = Math.PI * 2,
      o = !1,
      c = 0
    ) {
      super(),
        (this.isEllipseCurve = !0),
        (this.type = "EllipseCurve"),
        (this.aX = t),
        (this.aY = e),
        (this.xRadius = n),
        (this.yRadius = s),
        (this.aStartAngle = r),
        (this.aEndAngle = a),
        (this.aClockwise = o),
        (this.aRotation = c);
    }
    getPoint(t, e = new et()) {
      let n = e,
        s = Math.PI * 2,
        r = this.aEndAngle - this.aStartAngle,
        a = Math.abs(r) < Number.EPSILON;
      for (; r < 0; ) r += s;
      for (; r > s; ) r -= s;
      r < Number.EPSILON && (a ? (r = 0) : (r = s)),
        this.aClockwise === !0 && !a && (r === s ? (r = -s) : (r = r - s));
      let o = this.aStartAngle + t * r,
        c = this.aX + this.xRadius * Math.cos(o),
        l = this.aY + this.yRadius * Math.sin(o);
      if (this.aRotation !== 0) {
        let h = Math.cos(this.aRotation),
          d = Math.sin(this.aRotation),
          f = c - this.aX,
          m = l - this.aY;
        (c = f * h - m * d + this.aX), (l = f * d + m * h + this.aY);
      }
      return n.set(c, l);
    }
    copy(t) {
      return (
        super.copy(t),
        (this.aX = t.aX),
        (this.aY = t.aY),
        (this.xRadius = t.xRadius),
        (this.yRadius = t.yRadius),
        (this.aStartAngle = t.aStartAngle),
        (this.aEndAngle = t.aEndAngle),
        (this.aClockwise = t.aClockwise),
        (this.aRotation = t.aRotation),
        this
      );
    }
    toJSON() {
      let t = super.toJSON();
      return (
        (t.aX = this.aX),
        (t.aY = this.aY),
        (t.xRadius = this.xRadius),
        (t.yRadius = this.yRadius),
        (t.aStartAngle = this.aStartAngle),
        (t.aEndAngle = this.aEndAngle),
        (t.aClockwise = this.aClockwise),
        (t.aRotation = this.aRotation),
        t
      );
    }
    fromJSON(t) {
      return (
        super.fromJSON(t),
        (this.aX = t.aX),
        (this.aY = t.aY),
        (this.xRadius = t.xRadius),
        (this.yRadius = t.yRadius),
        (this.aStartAngle = t.aStartAngle),
        (this.aEndAngle = t.aEndAngle),
        (this.aClockwise = t.aClockwise),
        (this.aRotation = t.aRotation),
        this
      );
    }
  },
  mo = class extends cs {
    constructor(t, e, n, s, r, a) {
      super(t, e, n, n, s, r, a),
        (this.isArcCurve = !0),
        (this.type = "ArcCurve");
    }
  };
function qo() {
  let i = 0,
    t = 0,
    e = 0,
    n = 0;
  function s(r, a, o, c) {
    (i = r),
      (t = o),
      (e = -3 * r + 3 * a - 2 * o - c),
      (n = 2 * r - 2 * a + o + c);
  }
  return {
    initCatmullRom: function (r, a, o, c, l) {
      s(a, o, l * (o - r), l * (c - a));
    },
    initNonuniformCatmullRom: function (r, a, o, c, l, h, d) {
      let f = (a - r) / l - (o - r) / (l + h) + (o - a) / h,
        m = (o - a) / h - (c - a) / (h + d) + (c - o) / d;
      (f *= h), (m *= h), s(a, o, f, m);
    },
    calc: function (r) {
      let a = r * r,
        o = a * r;
      return i + t * r + e * a + n * o;
    },
  };
}
var Vs = new I(),
  ca = new qo(),
  la = new qo(),
  ha = new qo(),
  ls = class extends Ge {
    constructor(t = [], e = !1, n = "centripetal", s = 0.5) {
      super(),
        (this.isCatmullRomCurve3 = !0),
        (this.type = "CatmullRomCurve3"),
        (this.points = t),
        (this.closed = e),
        (this.curveType = n),
        (this.tension = s);
    }
    getPoint(t, e = new I()) {
      let n = e,
        s = this.points,
        r = s.length,
        a = (r - (this.closed ? 0 : 1)) * t,
        o = Math.floor(a),
        c = a - o;
      this.closed
        ? (o += o > 0 ? 0 : (Math.floor(Math.abs(o) / r) + 1) * r)
        : c === 0 && o === r - 1 && ((o = r - 2), (c = 1));
      let l, h;
      this.closed || o > 0
        ? (l = s[(o - 1) % r])
        : (Vs.subVectors(s[0], s[1]).add(s[0]), (l = Vs));
      let d = s[o % r],
        f = s[(o + 1) % r];
      if (
        (this.closed || o + 2 < r
          ? (h = s[(o + 2) % r])
          : (Vs.subVectors(s[r - 1], s[r - 2]).add(s[r - 1]), (h = Vs)),
        this.curveType === "centripetal" || this.curveType === "chordal")
      ) {
        let m = this.curveType === "chordal" ? 0.5 : 0.25,
          g = Math.pow(l.distanceToSquared(d), m),
          _ = Math.pow(d.distanceToSquared(f), m),
          p = Math.pow(f.distanceToSquared(h), m);
        _ < 1e-4 && (_ = 1),
          g < 1e-4 && (g = _),
          p < 1e-4 && (p = _),
          ca.initNonuniformCatmullRom(l.x, d.x, f.x, h.x, g, _, p),
          la.initNonuniformCatmullRom(l.y, d.y, f.y, h.y, g, _, p),
          ha.initNonuniformCatmullRom(l.z, d.z, f.z, h.z, g, _, p);
      } else
        this.curveType === "catmullrom" &&
          (ca.initCatmullRom(l.x, d.x, f.x, h.x, this.tension),
          la.initCatmullRom(l.y, d.y, f.y, h.y, this.tension),
          ha.initCatmullRom(l.z, d.z, f.z, h.z, this.tension));
      return n.set(ca.calc(c), la.calc(c), ha.calc(c)), n;
    }
    copy(t) {
      super.copy(t), (this.points = []);
      for (let e = 0, n = t.points.length; e < n; e++) {
        let s = t.points[e];
        this.points.push(s.clone());
      }
      return (
        (this.closed = t.closed),
        (this.curveType = t.curveType),
        (this.tension = t.tension),
        this
      );
    }
    toJSON() {
      let t = super.toJSON();
      t.points = [];
      for (let e = 0, n = this.points.length; e < n; e++) {
        let s = this.points[e];
        t.points.push(s.toArray());
      }
      return (
        (t.closed = this.closed),
        (t.curveType = this.curveType),
        (t.tension = this.tension),
        t
      );
    }
    fromJSON(t) {
      super.fromJSON(t), (this.points = []);
      for (let e = 0, n = t.points.length; e < n; e++) {
        let s = t.points[e];
        this.points.push(new I().fromArray(s));
      }
      return (
        (this.closed = t.closed),
        (this.curveType = t.curveType),
        (this.tension = t.tension),
        this
      );
    }
  };
function pl(i, t, e, n, s) {
  let r = (n - t) * 0.5,
    a = (s - e) * 0.5,
    o = i * i,
    c = i * o;
  return (
    (2 * e - 2 * n + r + a) * c + (-3 * e + 3 * n - 2 * r - a) * o + r * i + e
  );
}
function Vm(i, t) {
  let e = 1 - i;
  return e * e * t;
}
function Hm(i, t) {
  return 2 * (1 - i) * i * t;
}
function Gm(i, t) {
  return i * i * t;
}
function es(i, t, e, n) {
  return Vm(i, t) + Hm(i, e) + Gm(i, n);
}
function Wm(i, t) {
  let e = 1 - i;
  return e * e * e * t;
}
function Xm(i, t) {
  let e = 1 - i;
  return 3 * e * e * i * t;
}
function qm(i, t) {
  return 3 * (1 - i) * i * i * t;
}
function Ym(i, t) {
  return i * i * i * t;
}
function ns(i, t, e, n, s) {
  return Wm(i, t) + Xm(i, e) + qm(i, n) + Ym(i, s);
}
var lr = class extends Ge {
    constructor(t = new et(), e = new et(), n = new et(), s = new et()) {
      super(),
        (this.isCubicBezierCurve = !0),
        (this.type = "CubicBezierCurve"),
        (this.v0 = t),
        (this.v1 = e),
        (this.v2 = n),
        (this.v3 = s);
    }
    getPoint(t, e = new et()) {
      let n = e,
        s = this.v0,
        r = this.v1,
        a = this.v2,
        o = this.v3;
      return n.set(ns(t, s.x, r.x, a.x, o.x), ns(t, s.y, r.y, a.y, o.y)), n;
    }
    copy(t) {
      return (
        super.copy(t),
        this.v0.copy(t.v0),
        this.v1.copy(t.v1),
        this.v2.copy(t.v2),
        this.v3.copy(t.v3),
        this
      );
    }
    toJSON() {
      let t = super.toJSON();
      return (
        (t.v0 = this.v0.toArray()),
        (t.v1 = this.v1.toArray()),
        (t.v2 = this.v2.toArray()),
        (t.v3 = this.v3.toArray()),
        t
      );
    }
    fromJSON(t) {
      return (
        super.fromJSON(t),
        this.v0.fromArray(t.v0),
        this.v1.fromArray(t.v1),
        this.v2.fromArray(t.v2),
        this.v3.fromArray(t.v3),
        this
      );
    }
  },
  go = class extends Ge {
    constructor(t = new I(), e = new I(), n = new I(), s = new I()) {
      super(),
        (this.isCubicBezierCurve3 = !0),
        (this.type = "CubicBezierCurve3"),
        (this.v0 = t),
        (this.v1 = e),
        (this.v2 = n),
        (this.v3 = s);
    }
    getPoint(t, e = new I()) {
      let n = e,
        s = this.v0,
        r = this.v1,
        a = this.v2,
        o = this.v3;
      return (
        n.set(
          ns(t, s.x, r.x, a.x, o.x),
          ns(t, s.y, r.y, a.y, o.y),
          ns(t, s.z, r.z, a.z, o.z)
        ),
        n
      );
    }
    copy(t) {
      return (
        super.copy(t),
        this.v0.copy(t.v0),
        this.v1.copy(t.v1),
        this.v2.copy(t.v2),
        this.v3.copy(t.v3),
        this
      );
    }
    toJSON() {
      let t = super.toJSON();
      return (
        (t.v0 = this.v0.toArray()),
        (t.v1 = this.v1.toArray()),
        (t.v2 = this.v2.toArray()),
        (t.v3 = this.v3.toArray()),
        t
      );
    }
    fromJSON(t) {
      return (
        super.fromJSON(t),
        this.v0.fromArray(t.v0),
        this.v1.fromArray(t.v1),
        this.v2.fromArray(t.v2),
        this.v3.fromArray(t.v3),
        this
      );
    }
  },
  hr = class extends Ge {
    constructor(t = new et(), e = new et()) {
      super(),
        (this.isLineCurve = !0),
        (this.type = "LineCurve"),
        (this.v1 = t),
        (this.v2 = e);
    }
    getPoint(t, e = new et()) {
      let n = e;
      return (
        t === 1
          ? n.copy(this.v2)
          : (n.copy(this.v2).sub(this.v1), n.multiplyScalar(t).add(this.v1)),
        n
      );
    }
    getPointAt(t, e) {
      return this.getPoint(t, e);
    }
    getTangent(t, e = new et()) {
      return e.subVectors(this.v2, this.v1).normalize();
    }
    getTangentAt(t, e) {
      return this.getTangent(t, e);
    }
    copy(t) {
      return super.copy(t), this.v1.copy(t.v1), this.v2.copy(t.v2), this;
    }
    toJSON() {
      let t = super.toJSON();
      return (t.v1 = this.v1.toArray()), (t.v2 = this.v2.toArray()), t;
    }
    fromJSON(t) {
      return (
        super.fromJSON(t),
        this.v1.fromArray(t.v1),
        this.v2.fromArray(t.v2),
        this
      );
    }
  },
  _o = class extends Ge {
    constructor(t = new I(), e = new I()) {
      super(),
        (this.isLineCurve3 = !0),
        (this.type = "LineCurve3"),
        (this.v1 = t),
        (this.v2 = e);
    }
    getPoint(t, e = new I()) {
      let n = e;
      return (
        t === 1
          ? n.copy(this.v2)
          : (n.copy(this.v2).sub(this.v1), n.multiplyScalar(t).add(this.v1)),
        n
      );
    }
    getPointAt(t, e) {
      return this.getPoint(t, e);
    }
    getTangent(t, e = new I()) {
      return e.subVectors(this.v2, this.v1).normalize();
    }
    getTangentAt(t, e) {
      return this.getTangent(t, e);
    }
    copy(t) {
      return super.copy(t), this.v1.copy(t.v1), this.v2.copy(t.v2), this;
    }
    toJSON() {
      let t = super.toJSON();
      return (t.v1 = this.v1.toArray()), (t.v2 = this.v2.toArray()), t;
    }
    fromJSON(t) {
      return (
        super.fromJSON(t),
        this.v1.fromArray(t.v1),
        this.v2.fromArray(t.v2),
        this
      );
    }
  },
  ur = class extends Ge {
    constructor(t = new et(), e = new et(), n = new et()) {
      super(),
        (this.isQuadraticBezierCurve = !0),
        (this.type = "QuadraticBezierCurve"),
        (this.v0 = t),
        (this.v1 = e),
        (this.v2 = n);
    }
    getPoint(t, e = new et()) {
      let n = e,
        s = this.v0,
        r = this.v1,
        a = this.v2;
      return n.set(es(t, s.x, r.x, a.x), es(t, s.y, r.y, a.y)), n;
    }
    copy(t) {
      return (
        super.copy(t),
        this.v0.copy(t.v0),
        this.v1.copy(t.v1),
        this.v2.copy(t.v2),
        this
      );
    }
    toJSON() {
      let t = super.toJSON();
      return (
        (t.v0 = this.v0.toArray()),
        (t.v1 = this.v1.toArray()),
        (t.v2 = this.v2.toArray()),
        t
      );
    }
    fromJSON(t) {
      return (
        super.fromJSON(t),
        this.v0.fromArray(t.v0),
        this.v1.fromArray(t.v1),
        this.v2.fromArray(t.v2),
        this
      );
    }
  },
  xo = class extends Ge {
    constructor(t = new I(), e = new I(), n = new I()) {
      super(),
        (this.isQuadraticBezierCurve3 = !0),
        (this.type = "QuadraticBezierCurve3"),
        (this.v0 = t),
        (this.v1 = e),
        (this.v2 = n);
    }
    getPoint(t, e = new I()) {
      let n = e,
        s = this.v0,
        r = this.v1,
        a = this.v2;
      return (
        n.set(es(t, s.x, r.x, a.x), es(t, s.y, r.y, a.y), es(t, s.z, r.z, a.z)),
        n
      );
    }
    copy(t) {
      return (
        super.copy(t),
        this.v0.copy(t.v0),
        this.v1.copy(t.v1),
        this.v2.copy(t.v2),
        this
      );
    }
    toJSON() {
      let t = super.toJSON();
      return (
        (t.v0 = this.v0.toArray()),
        (t.v1 = this.v1.toArray()),
        (t.v2 = this.v2.toArray()),
        t
      );
    }
    fromJSON(t) {
      return (
        super.fromJSON(t),
        this.v0.fromArray(t.v0),
        this.v1.fromArray(t.v1),
        this.v2.fromArray(t.v2),
        this
      );
    }
  },
  dr = class extends Ge {
    constructor(t = []) {
      super(),
        (this.isSplineCurve = !0),
        (this.type = "SplineCurve"),
        (this.points = t);
    }
    getPoint(t, e = new et()) {
      let n = e,
        s = this.points,
        r = (s.length - 1) * t,
        a = Math.floor(r),
        o = r - a,
        c = s[a === 0 ? a : a - 1],
        l = s[a],
        h = s[a > s.length - 2 ? s.length - 1 : a + 1],
        d = s[a > s.length - 3 ? s.length - 1 : a + 2];
      return n.set(pl(o, c.x, l.x, h.x, d.x), pl(o, c.y, l.y, h.y, d.y)), n;
    }
    copy(t) {
      super.copy(t), (this.points = []);
      for (let e = 0, n = t.points.length; e < n; e++) {
        let s = t.points[e];
        this.points.push(s.clone());
      }
      return this;
    }
    toJSON() {
      let t = super.toJSON();
      t.points = [];
      for (let e = 0, n = this.points.length; e < n; e++) {
        let s = this.points[e];
        t.points.push(s.toArray());
      }
      return t;
    }
    fromJSON(t) {
      super.fromJSON(t), (this.points = []);
      for (let e = 0, n = t.points.length; e < n; e++) {
        let s = t.points[e];
        this.points.push(new et().fromArray(s));
      }
      return this;
    }
  },
  vo = Object.freeze({
    __proto__: null,
    ArcCurve: mo,
    CatmullRomCurve3: ls,
    CubicBezierCurve: lr,
    CubicBezierCurve3: go,
    EllipseCurve: cs,
    LineCurve: hr,
    LineCurve3: _o,
    QuadraticBezierCurve: ur,
    QuadraticBezierCurve3: xo,
    SplineCurve: dr,
  }),
  yo = class extends Ge {
    constructor() {
      super(),
        (this.type = "CurvePath"),
        (this.curves = []),
        (this.autoClose = !1);
    }
    add(t) {
      this.curves.push(t);
    }
    closePath() {
      let t = this.curves[0].getPoint(0),
        e = this.curves[this.curves.length - 1].getPoint(1);
      if (!t.equals(e)) {
        let n = t.isVector2 === !0 ? "LineCurve" : "LineCurve3";
        this.curves.push(new vo[n](e, t));
      }
      return this;
    }
    getPoint(t, e) {
      let n = t * this.getLength(),
        s = this.getCurveLengths(),
        r = 0;
      for (; r < s.length; ) {
        if (s[r] >= n) {
          let a = s[r] - n,
            o = this.curves[r],
            c = o.getLength(),
            l = c === 0 ? 0 : 1 - a / c;
          return o.getPointAt(l, e);
        }
        r++;
      }
      return null;
    }
    getLength() {
      let t = this.getCurveLengths();
      return t[t.length - 1];
    }
    updateArcLengths() {
      (this.needsUpdate = !0),
        (this.cacheLengths = null),
        this.getCurveLengths();
    }
    getCurveLengths() {
      if (this.cacheLengths && this.cacheLengths.length === this.curves.length)
        return this.cacheLengths;
      let t = [],
        e = 0;
      for (let n = 0, s = this.curves.length; n < s; n++)
        (e += this.curves[n].getLength()), t.push(e);
      return (this.cacheLengths = t), t;
    }
    getSpacedPoints(t = 40) {
      let e = [];
      for (let n = 0; n <= t; n++) e.push(this.getPoint(n / t));
      return this.autoClose && e.push(e[0]), e;
    }
    getPoints(t = 12) {
      let e = [],
        n;
      for (let s = 0, r = this.curves; s < r.length; s++) {
        let a = r[s],
          o = a.isEllipseCurve
            ? t * 2
            : a.isLineCurve || a.isLineCurve3
            ? 1
            : a.isSplineCurve
            ? t * a.points.length
            : t,
          c = a.getPoints(o);
        for (let l = 0; l < c.length; l++) {
          let h = c[l];
          (n && n.equals(h)) || (e.push(h), (n = h));
        }
      }
      return (
        this.autoClose &&
          e.length > 1 &&
          !e[e.length - 1].equals(e[0]) &&
          e.push(e[0]),
        e
      );
    }
    copy(t) {
      super.copy(t), (this.curves = []);
      for (let e = 0, n = t.curves.length; e < n; e++) {
        let s = t.curves[e];
        this.curves.push(s.clone());
      }
      return (this.autoClose = t.autoClose), this;
    }
    toJSON() {
      let t = super.toJSON();
      (t.autoClose = this.autoClose), (t.curves = []);
      for (let e = 0, n = this.curves.length; e < n; e++) {
        let s = this.curves[e];
        t.curves.push(s.toJSON());
      }
      return t;
    }
    fromJSON(t) {
      super.fromJSON(t), (this.autoClose = t.autoClose), (this.curves = []);
      for (let e = 0, n = t.curves.length; e < n; e++) {
        let s = t.curves[e];
        this.curves.push(new vo[s.type]().fromJSON(s));
      }
      return this;
    }
  },
  fr = class extends yo {
    constructor(t) {
      super(),
        (this.type = "Path"),
        (this.currentPoint = new et()),
        t && this.setFromPoints(t);
    }
    setFromPoints(t) {
      this.moveTo(t[0].x, t[0].y);
      for (let e = 1, n = t.length; e < n; e++) this.lineTo(t[e].x, t[e].y);
      return this;
    }
    moveTo(t, e) {
      return this.currentPoint.set(t, e), this;
    }
    lineTo(t, e) {
      let n = new hr(this.currentPoint.clone(), new et(t, e));
      return this.curves.push(n), this.currentPoint.set(t, e), this;
    }
    quadraticCurveTo(t, e, n, s) {
      let r = new ur(this.currentPoint.clone(), new et(t, e), new et(n, s));
      return this.curves.push(r), this.currentPoint.set(n, s), this;
    }
    bezierCurveTo(t, e, n, s, r, a) {
      let o = new lr(
        this.currentPoint.clone(),
        new et(t, e),
        new et(n, s),
        new et(r, a)
      );
      return this.curves.push(o), this.currentPoint.set(r, a), this;
    }
    splineThru(t) {
      let e = [this.currentPoint.clone()].concat(t),
        n = new dr(e);
      return this.curves.push(n), this.currentPoint.copy(t[t.length - 1]), this;
    }
    arc(t, e, n, s, r, a) {
      let o = this.currentPoint.x,
        c = this.currentPoint.y;
      return this.absarc(t + o, e + c, n, s, r, a), this;
    }
    absarc(t, e, n, s, r, a) {
      return this.absellipse(t, e, n, n, s, r, a), this;
    }
    ellipse(t, e, n, s, r, a, o, c) {
      let l = this.currentPoint.x,
        h = this.currentPoint.y;
      return this.absellipse(t + l, e + h, n, s, r, a, o, c), this;
    }
    absellipse(t, e, n, s, r, a, o, c) {
      let l = new cs(t, e, n, s, r, a, o, c);
      if (this.curves.length > 0) {
        let d = l.getPoint(0);
        d.equals(this.currentPoint) || this.lineTo(d.x, d.y);
      }
      this.curves.push(l);
      let h = l.getPoint(1);
      return this.currentPoint.copy(h), this;
    }
    copy(t) {
      return super.copy(t), this.currentPoint.copy(t.currentPoint), this;
    }
    toJSON() {
      let t = super.toJSON();
      return (t.currentPoint = this.currentPoint.toArray()), t;
    }
    fromJSON(t) {
      return (
        super.fromJSON(t), this.currentPoint.fromArray(t.currentPoint), this
      );
    }
  };
var Bi = class extends fr {
    constructor(t) {
      super(t), (this.uuid = Vi()), (this.type = "Shape"), (this.holes = []);
    }
    getPointsHoles(t) {
      let e = [];
      for (let n = 0, s = this.holes.length; n < s; n++)
        e[n] = this.holes[n].getPoints(t);
      return e;
    }
    extractPoints(t) {
      return { shape: this.getPoints(t), holes: this.getPointsHoles(t) };
    }
    copy(t) {
      super.copy(t), (this.holes = []);
      for (let e = 0, n = t.holes.length; e < n; e++) {
        let s = t.holes[e];
        this.holes.push(s.clone());
      }
      return this;
    }
    toJSON() {
      let t = super.toJSON();
      (t.uuid = this.uuid), (t.holes = []);
      for (let e = 0, n = this.holes.length; e < n; e++) {
        let s = this.holes[e];
        t.holes.push(s.toJSON());
      }
      return t;
    }
    fromJSON(t) {
      super.fromJSON(t), (this.uuid = t.uuid), (this.holes = []);
      for (let e = 0, n = t.holes.length; e < n; e++) {
        let s = t.holes[e];
        this.holes.push(new fr().fromJSON(s));
      }
      return this;
    }
  },
  Zm = {
    triangulate: function (i, t, e = 2) {
      let n = t && t.length,
        s = n ? t[0] * e : i.length,
        r = Gl(i, 0, s, e, !0),
        a = [];
      if (!r || r.next === r.prev) return a;
      let o, c, l, h, d, f, m;
      if ((n && (r = jm(i, t, r, e)), i.length > 80 * e)) {
        (o = l = i[0]), (c = h = i[1]);
        for (let g = e; g < s; g += e)
          (d = i[g]),
            (f = i[g + 1]),
            d < o && (o = d),
            f < c && (c = f),
            d > l && (l = d),
            f > h && (h = f);
        (m = Math.max(l - o, h - c)), (m = m !== 0 ? 32767 / m : 0);
      }
      return hs(r, a, e, o, c, m, 0), a;
    },
  };
function Gl(i, t, e, n, s) {
  let r, a;
  if (s === h0(i, t, e, n) > 0)
    for (r = t; r < e; r += n) a = ml(r, i[r], i[r + 1], a);
  else for (r = e - n; r >= t; r -= n) a = ml(r, i[r], i[r + 1], a);
  return a && Mr(a, a.next) && (ds(a), (a = a.next)), a;
}
function ii(i, t) {
  if (!i) return i;
  t || (t = i);
  let e = i,
    n;
  do
    if (
      ((n = !1), !e.steiner && (Mr(e, e.next) || re(e.prev, e, e.next) === 0))
    ) {
      if ((ds(e), (e = t = e.prev), e === e.next)) break;
      n = !0;
    } else e = e.next;
  while (n || e !== t);
  return t;
}
function hs(i, t, e, n, s, r, a) {
  if (!i) return;
  !a && r && s0(i, n, s, r);
  let o = i,
    c,
    l;
  for (; i.prev !== i.next; ) {
    if (((c = i.prev), (l = i.next), r ? $m(i, n, s, r) : Jm(i))) {
      t.push((c.i / e) | 0),
        t.push((i.i / e) | 0),
        t.push((l.i / e) | 0),
        ds(i),
        (i = l.next),
        (o = l.next);
      continue;
    }
    if (((i = l), i === o)) {
      a
        ? a === 1
          ? ((i = Km(ii(i), t, e)), hs(i, t, e, n, s, r, 2))
          : a === 2 && Qm(i, t, e, n, s, r)
        : hs(ii(i), t, e, n, s, r, 1);
      break;
    }
  }
}
function Jm(i) {
  let t = i.prev,
    e = i,
    n = i.next;
  if (re(t, e, n) >= 0) return !1;
  let s = t.x,
    r = e.x,
    a = n.x,
    o = t.y,
    c = e.y,
    l = n.y,
    h = s < r ? (s < a ? s : a) : r < a ? r : a,
    d = o < c ? (o < l ? o : l) : c < l ? c : l,
    f = s > r ? (s > a ? s : a) : r > a ? r : a,
    m = o > c ? (o > l ? o : l) : c > l ? c : l,
    g = n.next;
  for (; g !== t; ) {
    if (
      g.x >= h &&
      g.x <= f &&
      g.y >= d &&
      g.y <= m &&
      Ti(s, o, r, c, a, l, g.x, g.y) &&
      re(g.prev, g, g.next) >= 0
    )
      return !1;
    g = g.next;
  }
  return !0;
}
function $m(i, t, e, n) {
  let s = i.prev,
    r = i,
    a = i.next;
  if (re(s, r, a) >= 0) return !1;
  let o = s.x,
    c = r.x,
    l = a.x,
    h = s.y,
    d = r.y,
    f = a.y,
    m = o < c ? (o < l ? o : l) : c < l ? c : l,
    g = h < d ? (h < f ? h : f) : d < f ? d : f,
    _ = o > c ? (o > l ? o : l) : c > l ? c : l,
    p = h > d ? (h > f ? h : f) : d > f ? d : f,
    u = Mo(m, g, t, e, n),
    b = Mo(_, p, t, e, n),
    v = i.prevZ,
    y = i.nextZ;
  for (; v && v.z >= u && y && y.z <= b; ) {
    if (
      (v.x >= m &&
        v.x <= _ &&
        v.y >= g &&
        v.y <= p &&
        v !== s &&
        v !== a &&
        Ti(o, h, c, d, l, f, v.x, v.y) &&
        re(v.prev, v, v.next) >= 0) ||
      ((v = v.prevZ),
      y.x >= m &&
        y.x <= _ &&
        y.y >= g &&
        y.y <= p &&
        y !== s &&
        y !== a &&
        Ti(o, h, c, d, l, f, y.x, y.y) &&
        re(y.prev, y, y.next) >= 0)
    )
      return !1;
    y = y.nextZ;
  }
  for (; v && v.z >= u; ) {
    if (
      v.x >= m &&
      v.x <= _ &&
      v.y >= g &&
      v.y <= p &&
      v !== s &&
      v !== a &&
      Ti(o, h, c, d, l, f, v.x, v.y) &&
      re(v.prev, v, v.next) >= 0
    )
      return !1;
    v = v.prevZ;
  }
  for (; y && y.z <= b; ) {
    if (
      y.x >= m &&
      y.x <= _ &&
      y.y >= g &&
      y.y <= p &&
      y !== s &&
      y !== a &&
      Ti(o, h, c, d, l, f, y.x, y.y) &&
      re(y.prev, y, y.next) >= 0
    )
      return !1;
    y = y.nextZ;
  }
  return !0;
}
function Km(i, t, e) {
  let n = i;
  do {
    let s = n.prev,
      r = n.next.next;
    !Mr(s, r) &&
      Wl(s, n, n.next, r) &&
      us(s, r) &&
      us(r, s) &&
      (t.push((s.i / e) | 0),
      t.push((n.i / e) | 0),
      t.push((r.i / e) | 0),
      ds(n),
      ds(n.next),
      (n = i = r)),
      (n = n.next);
  } while (n !== i);
  return ii(n);
}
function Qm(i, t, e, n, s, r) {
  let a = i;
  do {
    let o = a.next.next;
    for (; o !== a.prev; ) {
      if (a.i !== o.i && o0(a, o)) {
        let c = Xl(a, o);
        (a = ii(a, a.next)),
          (c = ii(c, c.next)),
          hs(a, t, e, n, s, r, 0),
          hs(c, t, e, n, s, r, 0);
        return;
      }
      o = o.next;
    }
    a = a.next;
  } while (a !== i);
}
function jm(i, t, e, n) {
  let s = [],
    r,
    a,
    o,
    c,
    l;
  for (r = 0, a = t.length; r < a; r++)
    (o = t[r] * n),
      (c = r < a - 1 ? t[r + 1] * n : i.length),
      (l = Gl(i, o, c, n, !1)),
      l === l.next && (l.steiner = !0),
      s.push(a0(l));
  for (s.sort(t0), r = 0; r < s.length; r++) e = e0(s[r], e);
  return e;
}
function t0(i, t) {
  return i.x - t.x;
}
function e0(i, t) {
  let e = n0(i, t);
  if (!e) return t;
  let n = Xl(e, i);
  return ii(n, n.next), ii(e, e.next);
}
function n0(i, t) {
  let e = t,
    n = -1 / 0,
    s,
    r = i.x,
    a = i.y;
  do {
    if (a <= e.y && a >= e.next.y && e.next.y !== e.y) {
      let f = e.x + ((a - e.y) * (e.next.x - e.x)) / (e.next.y - e.y);
      if (
        f <= r &&
        f > n &&
        ((n = f), (s = e.x < e.next.x ? e : e.next), f === r)
      )
        return s;
    }
    e = e.next;
  } while (e !== t);
  if (!s) return null;
  let o = s,
    c = s.x,
    l = s.y,
    h = 1 / 0,
    d;
  e = s;
  do
    r >= e.x &&
      e.x >= c &&
      r !== e.x &&
      Ti(a < l ? r : n, a, c, l, a < l ? n : r, a, e.x, e.y) &&
      ((d = Math.abs(a - e.y) / (r - e.x)),
      us(e, i) &&
        (d < h || (d === h && (e.x > s.x || (e.x === s.x && i0(s, e))))) &&
        ((s = e), (h = d))),
      (e = e.next);
  while (e !== o);
  return s;
}
function i0(i, t) {
  return re(i.prev, i, t.prev) < 0 && re(t.next, i, i.next) < 0;
}
function s0(i, t, e, n) {
  let s = i;
  do
    s.z === 0 && (s.z = Mo(s.x, s.y, t, e, n)),
      (s.prevZ = s.prev),
      (s.nextZ = s.next),
      (s = s.next);
  while (s !== i);
  (s.prevZ.nextZ = null), (s.prevZ = null), r0(s);
}
function r0(i) {
  let t,
    e,
    n,
    s,
    r,
    a,
    o,
    c,
    l = 1;
  do {
    for (e = i, i = null, r = null, a = 0; e; ) {
      for (a++, n = e, o = 0, t = 0; t < l && (o++, (n = n.nextZ), !!n); t++);
      for (c = l; o > 0 || (c > 0 && n); )
        o !== 0 && (c === 0 || !n || e.z <= n.z)
          ? ((s = e), (e = e.nextZ), o--)
          : ((s = n), (n = n.nextZ), c--),
          r ? (r.nextZ = s) : (i = s),
          (s.prevZ = r),
          (r = s);
      e = n;
    }
    (r.nextZ = null), (l *= 2);
  } while (a > 1);
  return i;
}
function Mo(i, t, e, n, s) {
  return (
    (i = ((i - e) * s) | 0),
    (t = ((t - n) * s) | 0),
    (i = (i | (i << 8)) & 16711935),
    (i = (i | (i << 4)) & 252645135),
    (i = (i | (i << 2)) & 858993459),
    (i = (i | (i << 1)) & 1431655765),
    (t = (t | (t << 8)) & 16711935),
    (t = (t | (t << 4)) & 252645135),
    (t = (t | (t << 2)) & 858993459),
    (t = (t | (t << 1)) & 1431655765),
    i | (t << 1)
  );
}
function a0(i) {
  let t = i,
    e = i;
  do (t.x < e.x || (t.x === e.x && t.y < e.y)) && (e = t), (t = t.next);
  while (t !== i);
  return e;
}
function Ti(i, t, e, n, s, r, a, o) {
  return (
    (s - a) * (t - o) >= (i - a) * (r - o) &&
    (i - a) * (n - o) >= (e - a) * (t - o) &&
    (e - a) * (r - o) >= (s - a) * (n - o)
  );
}
function o0(i, t) {
  return (
    i.next.i !== t.i &&
    i.prev.i !== t.i &&
    !c0(i, t) &&
    ((us(i, t) &&
      us(t, i) &&
      l0(i, t) &&
      (re(i.prev, i, t.prev) || re(i, t.prev, t))) ||
      (Mr(i, t) && re(i.prev, i, i.next) > 0 && re(t.prev, t, t.next) > 0))
  );
}
function re(i, t, e) {
  return (t.y - i.y) * (e.x - t.x) - (t.x - i.x) * (e.y - t.y);
}
function Mr(i, t) {
  return i.x === t.x && i.y === t.y;
}
function Wl(i, t, e, n) {
  let s = Gs(re(i, t, e)),
    r = Gs(re(i, t, n)),
    a = Gs(re(e, n, i)),
    o = Gs(re(e, n, t));
  return !!(
    (s !== r && a !== o) ||
    (s === 0 && Hs(i, e, t)) ||
    (r === 0 && Hs(i, n, t)) ||
    (a === 0 && Hs(e, i, n)) ||
    (o === 0 && Hs(e, t, n))
  );
}
function Hs(i, t, e) {
  return (
    t.x <= Math.max(i.x, e.x) &&
    t.x >= Math.min(i.x, e.x) &&
    t.y <= Math.max(i.y, e.y) &&
    t.y >= Math.min(i.y, e.y)
  );
}
function Gs(i) {
  return i > 0 ? 1 : i < 0 ? -1 : 0;
}
function c0(i, t) {
  let e = i;
  do {
    if (
      e.i !== i.i &&
      e.next.i !== i.i &&
      e.i !== t.i &&
      e.next.i !== t.i &&
      Wl(e, e.next, i, t)
    )
      return !0;
    e = e.next;
  } while (e !== i);
  return !1;
}
function us(i, t) {
  return re(i.prev, i, i.next) < 0
    ? re(i, t, i.next) >= 0 && re(i, i.prev, t) >= 0
    : re(i, t, i.prev) < 0 || re(i, i.next, t) < 0;
}
function l0(i, t) {
  let e = i,
    n = !1,
    s = (i.x + t.x) / 2,
    r = (i.y + t.y) / 2;
  do
    e.y > r != e.next.y > r &&
      e.next.y !== e.y &&
      s < ((e.next.x - e.x) * (r - e.y)) / (e.next.y - e.y) + e.x &&
      (n = !n),
      (e = e.next);
  while (e !== i);
  return n;
}
function Xl(i, t) {
  let e = new So(i.i, i.x, i.y),
    n = new So(t.i, t.x, t.y),
    s = i.next,
    r = t.prev;
  return (
    (i.next = t),
    (t.prev = i),
    (e.next = s),
    (s.prev = e),
    (n.next = e),
    (e.prev = n),
    (r.next = n),
    (n.prev = r),
    n
  );
}
function ml(i, t, e, n) {
  let s = new So(i, t, e);
  return (
    n
      ? ((s.next = n.next), (s.prev = n), (n.next.prev = s), (n.next = s))
      : ((s.prev = s), (s.next = s)),
    s
  );
}
function ds(i) {
  (i.next.prev = i.prev),
    (i.prev.next = i.next),
    i.prevZ && (i.prevZ.nextZ = i.nextZ),
    i.nextZ && (i.nextZ.prevZ = i.prevZ);
}
function So(i, t, e) {
  (this.i = i),
    (this.x = t),
    (this.y = e),
    (this.prev = null),
    (this.next = null),
    (this.z = 0),
    (this.prevZ = null),
    (this.nextZ = null),
    (this.steiner = !1);
}
function h0(i, t, e, n) {
  let s = 0;
  for (let r = t, a = e - n; r < e; r += n)
    (s += (i[a] - i[r]) * (i[r + 1] + i[a + 1])), (a = r);
  return s;
}
var Dn = class i {
  static area(t) {
    let e = t.length,
      n = 0;
    for (let s = e - 1, r = 0; r < e; s = r++)
      n += t[s].x * t[r].y - t[r].x * t[s].y;
    return n * 0.5;
  }
  static isClockWise(t) {
    return i.area(t) < 0;
  }
  static triangulateShape(t, e) {
    let n = [],
      s = [],
      r = [];
    gl(t), _l(n, t);
    let a = t.length;
    e.forEach(gl);
    for (let c = 0; c < e.length; c++)
      s.push(a), (a += e[c].length), _l(n, e[c]);
    let o = Zm.triangulate(n, s);
    for (let c = 0; c < o.length; c += 3) r.push(o.slice(c, c + 3));
    return r;
  }
};
function gl(i) {
  let t = i.length;
  t > 2 && i[t - 1].equals(i[0]) && i.pop();
}
function _l(i, t) {
  for (let e = 0; e < t.length; e++) i.push(t[e].x), i.push(t[e].y);
}
var pr = class i extends Ke {
    constructor(
      t = new Bi([
        new et(0.5, 0.5),
        new et(-0.5, 0.5),
        new et(-0.5, -0.5),
        new et(0.5, -0.5),
      ]),
      e = {}
    ) {
      super(),
        (this.type = "ExtrudeGeometry"),
        (this.parameters = { shapes: t, options: e }),
        (t = Array.isArray(t) ? t : [t]);
      let n = this,
        s = [],
        r = [];
      for (let o = 0, c = t.length; o < c; o++) {
        let l = t[o];
        a(l);
      }
      this.setAttribute("position", new Ce(s, 3)),
        this.setAttribute("uv", new Ce(r, 2)),
        this.computeVertexNormals();
      function a(o) {
        let c = [],
          l = e.curveSegments !== void 0 ? e.curveSegments : 12,
          h = e.steps !== void 0 ? e.steps : 1,
          d = e.depth !== void 0 ? e.depth : 1,
          f = e.bevelEnabled !== void 0 ? e.bevelEnabled : !0,
          m = e.bevelThickness !== void 0 ? e.bevelThickness : 0.2,
          g = e.bevelSize !== void 0 ? e.bevelSize : m - 0.1,
          _ = e.bevelOffset !== void 0 ? e.bevelOffset : 0,
          p = e.bevelSegments !== void 0 ? e.bevelSegments : 3,
          u = e.extrudePath,
          b = e.UVGenerator !== void 0 ? e.UVGenerator : u0,
          v,
          y = !1,
          L,
          A,
          R,
          N;
        u &&
          ((v = u.getSpacedPoints(h)),
          (y = !0),
          (f = !1),
          (L = u.computeFrenetFrames(h, !1)),
          (A = new I()),
          (R = new I()),
          (N = new I())),
          f || ((p = 0), (m = 0), (g = 0), (_ = 0));
        let E = o.extractPoints(l),
          S = E.shape,
          C = E.holes;
        if (!Dn.isClockWise(S)) {
          S = S.reverse();
          for (let J = 0, nt = C.length; J < nt; J++) {
            let T = C[J];
            Dn.isClockWise(T) && (C[J] = T.reverse());
          }
        }
        let z = Dn.triangulateShape(S, C),
          H = S;
        for (let J = 0, nt = C.length; J < nt; J++) {
          let T = C[J];
          S = S.concat(T);
        }
        function $(J, nt, T) {
          return (
            nt || console.error("THREE.ExtrudeGeometry: vec does not exist"),
            J.clone().addScaledVector(nt, T)
          );
        }
        let G = S.length,
          tt = z.length;
        function k(J, nt, T) {
          let Tt,
            Q,
            _t,
            at = J.x - nt.x,
            Ct = J.y - nt.y,
            mt = T.x - J.x,
            w = T.y - J.y,
            x = at * at + Ct * Ct,
            F = at * w - Ct * mt;
          if (Math.abs(F) > Number.EPSILON) {
            let W = Math.sqrt(x),
              K = Math.sqrt(mt * mt + w * w),
              X = nt.x - Ct / W,
              St = nt.y + at / W,
              lt = T.x - w / K,
              gt = T.y + mt / K,
              Ht = ((lt - X) * w - (gt - St) * mt) / (at * w - Ct * mt);
            (Tt = X + at * Ht - J.x), (Q = St + Ct * Ht - J.y);
            let j = Tt * Tt + Q * Q;
            if (j <= 2) return new et(Tt, Q);
            _t = Math.sqrt(j / 2);
          } else {
            let W = !1;
            at > Number.EPSILON
              ? mt > Number.EPSILON && (W = !0)
              : at < -Number.EPSILON
              ? mt < -Number.EPSILON && (W = !0)
              : Math.sign(Ct) === Math.sign(w) && (W = !0),
              W
                ? ((Tt = -Ct), (Q = at), (_t = Math.sqrt(x)))
                : ((Tt = at), (Q = Ct), (_t = Math.sqrt(x / 2)));
          }
          return new et(Tt / _t, Q / _t);
        }
        let ot = [];
        for (
          let J = 0, nt = H.length, T = nt - 1, Tt = J + 1;
          J < nt;
          J++, T++, Tt++
        )
          T === nt && (T = 0),
            Tt === nt && (Tt = 0),
            (ot[J] = k(H[J], H[T], H[Tt]));
        let pt = [],
          yt,
          Nt = ot.concat();
        for (let J = 0, nt = C.length; J < nt; J++) {
          let T = C[J];
          yt = [];
          for (
            let Tt = 0, Q = T.length, _t = Q - 1, at = Tt + 1;
            Tt < Q;
            Tt++, _t++, at++
          )
            _t === Q && (_t = 0),
              at === Q && (at = 0),
              (yt[Tt] = k(T[Tt], T[_t], T[at]));
          pt.push(yt), (Nt = Nt.concat(yt));
        }
        for (let J = 0; J < p; J++) {
          let nt = J / p,
            T = m * Math.cos((nt * Math.PI) / 2),
            Tt = g * Math.sin((nt * Math.PI) / 2) + _;
          for (let Q = 0, _t = H.length; Q < _t; Q++) {
            let at = $(H[Q], ot[Q], Tt);
            rt(at.x, at.y, -T);
          }
          for (let Q = 0, _t = C.length; Q < _t; Q++) {
            let at = C[Q];
            yt = pt[Q];
            for (let Ct = 0, mt = at.length; Ct < mt; Ct++) {
              let w = $(at[Ct], yt[Ct], Tt);
              rt(w.x, w.y, -T);
            }
          }
        }
        let Zt = g + _;
        for (let J = 0; J < G; J++) {
          let nt = f ? $(S[J], Nt[J], Zt) : S[J];
          y
            ? (R.copy(L.normals[0]).multiplyScalar(nt.x),
              A.copy(L.binormals[0]).multiplyScalar(nt.y),
              N.copy(v[0]).add(R).add(A),
              rt(N.x, N.y, N.z))
            : rt(nt.x, nt.y, 0);
        }
        for (let J = 1; J <= h; J++)
          for (let nt = 0; nt < G; nt++) {
            let T = f ? $(S[nt], Nt[nt], Zt) : S[nt];
            y
              ? (R.copy(L.normals[J]).multiplyScalar(T.x),
                A.copy(L.binormals[J]).multiplyScalar(T.y),
                N.copy(v[J]).add(R).add(A),
                rt(N.x, N.y, N.z))
              : rt(T.x, T.y, (d / h) * J);
          }
        for (let J = p - 1; J >= 0; J--) {
          let nt = J / p,
            T = m * Math.cos((nt * Math.PI) / 2),
            Tt = g * Math.sin((nt * Math.PI) / 2) + _;
          for (let Q = 0, _t = H.length; Q < _t; Q++) {
            let at = $(H[Q], ot[Q], Tt);
            rt(at.x, at.y, d + T);
          }
          for (let Q = 0, _t = C.length; Q < _t; Q++) {
            let at = C[Q];
            yt = pt[Q];
            for (let Ct = 0, mt = at.length; Ct < mt; Ct++) {
              let w = $(at[Ct], yt[Ct], Tt);
              y
                ? rt(w.x, w.y + v[h - 1].y, v[h - 1].x + T)
                : rt(w.x, w.y, d + T);
            }
          }
        }
        Y(), it();
        function Y() {
          let J = s.length / 3;
          if (f) {
            let nt = 0,
              T = G * nt;
            for (let Tt = 0; Tt < tt; Tt++) {
              let Q = z[Tt];
              Rt(Q[2] + T, Q[1] + T, Q[0] + T);
            }
            (nt = h + p * 2), (T = G * nt);
            for (let Tt = 0; Tt < tt; Tt++) {
              let Q = z[Tt];
              Rt(Q[0] + T, Q[1] + T, Q[2] + T);
            }
          } else {
            for (let nt = 0; nt < tt; nt++) {
              let T = z[nt];
              Rt(T[2], T[1], T[0]);
            }
            for (let nt = 0; nt < tt; nt++) {
              let T = z[nt];
              Rt(T[0] + G * h, T[1] + G * h, T[2] + G * h);
            }
          }
          n.addGroup(J, s.length / 3 - J, 0);
        }
        function it() {
          let J = s.length / 3,
            nt = 0;
          Mt(H, nt), (nt += H.length);
          for (let T = 0, Tt = C.length; T < Tt; T++) {
            let Q = C[T];
            Mt(Q, nt), (nt += Q.length);
          }
          n.addGroup(J, s.length / 3 - J, 1);
        }
        function Mt(J, nt) {
          let T = J.length;
          for (; --T >= 0; ) {
            let Tt = T,
              Q = T - 1;
            Q < 0 && (Q = J.length - 1);
            for (let _t = 0, at = h + p * 2; _t < at; _t++) {
              let Ct = G * _t,
                mt = G * (_t + 1),
                w = nt + Tt + Ct,
                x = nt + Q + Ct,
                F = nt + Q + mt,
                W = nt + Tt + mt;
              Dt(w, x, F, W);
            }
          }
        }
        function rt(J, nt, T) {
          c.push(J), c.push(nt), c.push(T);
        }
        function Rt(J, nt, T) {
          Pt(J), Pt(nt), Pt(T);
          let Tt = s.length / 3,
            Q = b.generateTopUV(n, s, Tt - 3, Tt - 2, Tt - 1);
          Wt(Q[0]), Wt(Q[1]), Wt(Q[2]);
        }
        function Dt(J, nt, T, Tt) {
          Pt(J), Pt(nt), Pt(Tt), Pt(nt), Pt(T), Pt(Tt);
          let Q = s.length / 3,
            _t = b.generateSideWallUV(n, s, Q - 6, Q - 3, Q - 2, Q - 1);
          Wt(_t[0]), Wt(_t[1]), Wt(_t[3]), Wt(_t[1]), Wt(_t[2]), Wt(_t[3]);
        }
        function Pt(J) {
          s.push(c[J * 3 + 0]), s.push(c[J * 3 + 1]), s.push(c[J * 3 + 2]);
        }
        function Wt(J) {
          r.push(J.x), r.push(J.y);
        }
      }
    }
    copy(t) {
      return (
        super.copy(t), (this.parameters = Object.assign({}, t.parameters)), this
      );
    }
    toJSON() {
      let t = super.toJSON(),
        e = this.parameters.shapes,
        n = this.parameters.options;
      return d0(e, n, t);
    }
    static fromJSON(t, e) {
      let n = [];
      for (let r = 0, a = t.shapes.length; r < a; r++) {
        let o = e[t.shapes[r]];
        n.push(o);
      }
      let s = t.options.extrudePath;
      return (
        s !== void 0 && (t.options.extrudePath = new vo[s.type]().fromJSON(s)),
        new i(n, t.options)
      );
    }
  },
  u0 = {
    generateTopUV: function (i, t, e, n, s) {
      let r = t[e * 3],
        a = t[e * 3 + 1],
        o = t[n * 3],
        c = t[n * 3 + 1],
        l = t[s * 3],
        h = t[s * 3 + 1];
      return [new et(r, a), new et(o, c), new et(l, h)];
    },
    generateSideWallUV: function (i, t, e, n, s, r) {
      let a = t[e * 3],
        o = t[e * 3 + 1],
        c = t[e * 3 + 2],
        l = t[n * 3],
        h = t[n * 3 + 1],
        d = t[n * 3 + 2],
        f = t[s * 3],
        m = t[s * 3 + 1],
        g = t[s * 3 + 2],
        _ = t[r * 3],
        p = t[r * 3 + 1],
        u = t[r * 3 + 2];
      return Math.abs(o - h) < Math.abs(a - l)
        ? [
            new et(a, 1 - c),
            new et(l, 1 - d),
            new et(f, 1 - g),
            new et(_, 1 - u),
          ]
        : [
            new et(o, 1 - c),
            new et(h, 1 - d),
            new et(m, 1 - g),
            new et(p, 1 - u),
          ];
    },
  };
function d0(i, t, e) {
  if (((e.shapes = []), Array.isArray(i)))
    for (let n = 0, s = i.length; n < s; n++) {
      let r = i[n];
      e.shapes.push(r.uuid);
    }
  else e.shapes.push(i.uuid);
  return (
    (e.options = Object.assign({}, t)),
    t.extrudePath !== void 0 &&
      (e.options.extrudePath = t.extrudePath.toJSON()),
    e
  );
}
var mr = class i extends Ke {
  constructor(
    t = new Bi([new et(0, 0.5), new et(-0.5, -0.5), new et(0.5, -0.5)]),
    e = 12
  ) {
    super(),
      (this.type = "ShapeGeometry"),
      (this.parameters = { shapes: t, curveSegments: e });
    let n = [],
      s = [],
      r = [],
      a = [],
      o = 0,
      c = 0;
    if (Array.isArray(t) === !1) l(t);
    else
      for (let h = 0; h < t.length; h++)
        l(t[h]), this.addGroup(o, c, h), (o += c), (c = 0);
    this.setIndex(n),
      this.setAttribute("position", new Ce(s, 3)),
      this.setAttribute("normal", new Ce(r, 3)),
      this.setAttribute("uv", new Ce(a, 2));
    function l(h) {
      let d = s.length / 3,
        f = h.extractPoints(e),
        m = f.shape,
        g = f.holes;
      Dn.isClockWise(m) === !1 && (m = m.reverse());
      for (let p = 0, u = g.length; p < u; p++) {
        let b = g[p];
        Dn.isClockWise(b) === !0 && (g[p] = b.reverse());
      }
      let _ = Dn.triangulateShape(m, g);
      for (let p = 0, u = g.length; p < u; p++) {
        let b = g[p];
        m = m.concat(b);
      }
      for (let p = 0, u = m.length; p < u; p++) {
        let b = m[p];
        s.push(b.x, b.y, 0), r.push(0, 0, 1), a.push(b.x, b.y);
      }
      for (let p = 0, u = _.length; p < u; p++) {
        let b = _[p],
          v = b[0] + d,
          y = b[1] + d,
          L = b[2] + d;
        n.push(v, y, L), (c += 3);
      }
    }
  }
  copy(t) {
    return (
      super.copy(t), (this.parameters = Object.assign({}, t.parameters)), this
    );
  }
  toJSON() {
    let t = super.toJSON(),
      e = this.parameters.shapes;
    return f0(e, t);
  }
  static fromJSON(t, e) {
    let n = [];
    for (let s = 0, r = t.shapes.length; s < r; s++) {
      let a = e[t.shapes[s]];
      n.push(a);
    }
    return new i(n, t.curveSegments);
  }
};
function f0(i, t) {
  if (((t.shapes = []), Array.isArray(i)))
    for (let e = 0, n = i.length; e < n; e++) {
      let s = i[e];
      t.shapes.push(s.uuid);
    }
  else t.shapes.push(i.uuid);
  return t;
}
var gr = class extends On {
  static get type() {
    return "ShadowMaterial";
  }
  constructor(t) {
    super(),
      (this.isShadowMaterial = !0),
      (this.color = new Vt(0)),
      (this.transparent = !0),
      (this.fog = !0),
      this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), (this.fog = t.fog), this;
  }
};
var kn = class extends On {
  static get type() {
    return "MeshStandardMaterial";
  }
  constructor(t) {
    super(),
      (this.isMeshStandardMaterial = !0),
      (this.defines = { STANDARD: "" }),
      (this.color = new Vt(16777215)),
      (this.roughness = 1),
      (this.metalness = 0),
      (this.map = null),
      (this.lightMap = null),
      (this.lightMapIntensity = 1),
      (this.aoMap = null),
      (this.aoMapIntensity = 1),
      (this.emissive = new Vt(0)),
      (this.emissiveIntensity = 1),
      (this.emissiveMap = null),
      (this.bumpMap = null),
      (this.bumpScale = 1),
      (this.normalMap = null),
      (this.normalMapType = Dl),
      (this.normalScale = new et(1, 1)),
      (this.displacementMap = null),
      (this.displacementScale = 1),
      (this.displacementBias = 0),
      (this.roughnessMap = null),
      (this.metalnessMap = null),
      (this.alphaMap = null),
      (this.envMap = null),
      (this.envMapRotation = new rn()),
      (this.envMapIntensity = 1),
      (this.wireframe = !1),
      (this.wireframeLinewidth = 1),
      (this.wireframeLinecap = "round"),
      (this.wireframeLinejoin = "round"),
      (this.flatShading = !1),
      (this.fog = !0),
      this.setValues(t);
  }
  copy(t) {
    return (
      super.copy(t),
      (this.defines = { STANDARD: "" }),
      this.color.copy(t.color),
      (this.roughness = t.roughness),
      (this.metalness = t.metalness),
      (this.map = t.map),
      (this.lightMap = t.lightMap),
      (this.lightMapIntensity = t.lightMapIntensity),
      (this.aoMap = t.aoMap),
      (this.aoMapIntensity = t.aoMapIntensity),
      this.emissive.copy(t.emissive),
      (this.emissiveMap = t.emissiveMap),
      (this.emissiveIntensity = t.emissiveIntensity),
      (this.bumpMap = t.bumpMap),
      (this.bumpScale = t.bumpScale),
      (this.normalMap = t.normalMap),
      (this.normalMapType = t.normalMapType),
      this.normalScale.copy(t.normalScale),
      (this.displacementMap = t.displacementMap),
      (this.displacementScale = t.displacementScale),
      (this.displacementBias = t.displacementBias),
      (this.roughnessMap = t.roughnessMap),
      (this.metalnessMap = t.metalnessMap),
      (this.alphaMap = t.alphaMap),
      (this.envMap = t.envMap),
      this.envMapRotation.copy(t.envMapRotation),
      (this.envMapIntensity = t.envMapIntensity),
      (this.wireframe = t.wireframe),
      (this.wireframeLinewidth = t.wireframeLinewidth),
      (this.wireframeLinecap = t.wireframeLinecap),
      (this.wireframeLinejoin = t.wireframeLinejoin),
      (this.flatShading = t.flatShading),
      (this.fog = t.fog),
      this
    );
  }
};
function Ws(i, t, e) {
  return !i || (!e && i.constructor === t)
    ? i
    : typeof t.BYTES_PER_ELEMENT == "number"
    ? new t(i)
    : Array.prototype.slice.call(i);
}
function p0(i) {
  return ArrayBuffer.isView(i) && !(i instanceof DataView);
}
var zi = class {
    constructor(t, e, n, s) {
      (this.parameterPositions = t),
        (this._cachedIndex = 0),
        (this.resultBuffer = s !== void 0 ? s : new e.constructor(n)),
        (this.sampleValues = e),
        (this.valueSize = n),
        (this.settings = null),
        (this.DefaultSettings_ = {});
    }
    evaluate(t) {
      let e = this.parameterPositions,
        n = this._cachedIndex,
        s = e[n],
        r = e[n - 1];
      n: {
        t: {
          let a;
          e: {
            i: if (!(t < s)) {
              for (let o = n + 2; ; ) {
                if (s === void 0) {
                  if (t < r) break i;
                  return (
                    (n = e.length),
                    (this._cachedIndex = n),
                    this.copySampleValue_(n - 1)
                  );
                }
                if (n === o) break;
                if (((r = s), (s = e[++n]), t < s)) break t;
              }
              a = e.length;
              break e;
            }
            if (!(t >= r)) {
              let o = e[1];
              t < o && ((n = 2), (r = o));
              for (let c = n - 2; ; ) {
                if (r === void 0)
                  return (this._cachedIndex = 0), this.copySampleValue_(0);
                if (n === c) break;
                if (((s = r), (r = e[--n - 1]), t >= r)) break t;
              }
              (a = n), (n = 0);
              break e;
            }
            break n;
          }
          for (; n < a; ) {
            let o = (n + a) >>> 1;
            t < e[o] ? (a = o) : (n = o + 1);
          }
          if (((s = e[n]), (r = e[n - 1]), r === void 0))
            return (this._cachedIndex = 0), this.copySampleValue_(0);
          if (s === void 0)
            return (
              (n = e.length),
              (this._cachedIndex = n),
              this.copySampleValue_(n - 1)
            );
        }
        (this._cachedIndex = n), this.intervalChanged_(n, r, s);
      }
      return this.interpolate_(n, r, t, s);
    }
    getSettings_() {
      return this.settings || this.DefaultSettings_;
    }
    copySampleValue_(t) {
      let e = this.resultBuffer,
        n = this.sampleValues,
        s = this.valueSize,
        r = t * s;
      for (let a = 0; a !== s; ++a) e[a] = n[r + a];
      return e;
    }
    interpolate_() {
      throw new Error("call to abstract method");
    }
    intervalChanged_() {}
  },
  bo = class extends zi {
    constructor(t, e, n, s) {
      super(t, e, n, s),
        (this._weightPrev = -0),
        (this._offsetPrev = -0),
        (this._weightNext = -0),
        (this._offsetNext = -0),
        (this.DefaultSettings_ = { endingStart: _c, endingEnd: _c });
    }
    intervalChanged_(t, e, n) {
      let s = this.parameterPositions,
        r = t - 2,
        a = t + 1,
        o = s[r],
        c = s[a];
      if (o === void 0)
        switch (this.getSettings_().endingStart) {
          case xc:
            (r = t), (o = 2 * e - n);
            break;
          case vc:
            (r = s.length - 2), (o = e + s[r] - s[r + 1]);
            break;
          default:
            (r = t), (o = n);
        }
      if (c === void 0)
        switch (this.getSettings_().endingEnd) {
          case xc:
            (a = t), (c = 2 * n - e);
            break;
          case vc:
            (a = 1), (c = n + s[1] - s[0]);
            break;
          default:
            (a = t - 1), (c = e);
        }
      let l = (n - e) * 0.5,
        h = this.valueSize;
      (this._weightPrev = l / (e - o)),
        (this._weightNext = l / (c - n)),
        (this._offsetPrev = r * h),
        (this._offsetNext = a * h);
    }
    interpolate_(t, e, n, s) {
      let r = this.resultBuffer,
        a = this.sampleValues,
        o = this.valueSize,
        c = t * o,
        l = c - o,
        h = this._offsetPrev,
        d = this._offsetNext,
        f = this._weightPrev,
        m = this._weightNext,
        g = (n - e) / (s - e),
        _ = g * g,
        p = _ * g,
        u = -f * p + 2 * f * _ - f * g,
        b = (1 + f) * p + (-1.5 - 2 * f) * _ + (-0.5 + f) * g + 1,
        v = (-1 - m) * p + (1.5 + m) * _ + 0.5 * g,
        y = m * p - m * _;
      for (let L = 0; L !== o; ++L)
        r[L] = u * a[h + L] + b * a[l + L] + v * a[c + L] + y * a[d + L];
      return r;
    }
  },
  wo = class extends zi {
    constructor(t, e, n, s) {
      super(t, e, n, s);
    }
    interpolate_(t, e, n, s) {
      let r = this.resultBuffer,
        a = this.sampleValues,
        o = this.valueSize,
        c = t * o,
        l = c - o,
        h = (n - e) / (s - e),
        d = 1 - h;
      for (let f = 0; f !== o; ++f) r[f] = a[l + f] * d + a[c + f] * h;
      return r;
    }
  },
  Eo = class extends zi {
    constructor(t, e, n, s) {
      super(t, e, n, s);
    }
    interpolate_(t) {
      return this.copySampleValue_(t - 1);
    }
  },
  je = class {
    constructor(t, e, n, s) {
      if (t === void 0)
        throw new Error("THREE.KeyframeTrack: track name is undefined");
      if (e === void 0 || e.length === 0)
        throw new Error(
          "THREE.KeyframeTrack: no keyframes in track named " + t
        );
      (this.name = t),
        (this.times = Ws(e, this.TimeBufferType)),
        (this.values = Ws(n, this.ValueBufferType)),
        this.setInterpolation(s || this.DefaultInterpolation);
    }
    static toJSON(t) {
      let e = t.constructor,
        n;
      if (e.toJSON !== this.toJSON) n = e.toJSON(t);
      else {
        n = {
          name: t.name,
          times: Ws(t.times, Array),
          values: Ws(t.values, Array),
        };
        let s = t.getInterpolation();
        s !== t.DefaultInterpolation && (n.interpolation = s);
      }
      return (n.type = t.ValueTypeName), n;
    }
    InterpolantFactoryMethodDiscrete(t) {
      return new Eo(this.times, this.values, this.getValueSize(), t);
    }
    InterpolantFactoryMethodLinear(t) {
      return new wo(this.times, this.values, this.getValueSize(), t);
    }
    InterpolantFactoryMethodSmooth(t) {
      return new bo(this.times, this.values, this.getValueSize(), t);
    }
    setInterpolation(t) {
      let e;
      switch (t) {
        case $s:
          e = this.InterpolantFactoryMethodDiscrete;
          break;
        case Ja:
          e = this.InterpolantFactoryMethodLinear;
          break;
        case Dr:
          e = this.InterpolantFactoryMethodSmooth;
          break;
      }
      if (e === void 0) {
        let n =
          "unsupported interpolation for " +
          this.ValueTypeName +
          " keyframe track named " +
          this.name;
        if (this.createInterpolant === void 0)
          if (t !== this.DefaultInterpolation)
            this.setInterpolation(this.DefaultInterpolation);
          else throw new Error(n);
        return console.warn("THREE.KeyframeTrack:", n), this;
      }
      return (this.createInterpolant = e), this;
    }
    getInterpolation() {
      switch (this.createInterpolant) {
        case this.InterpolantFactoryMethodDiscrete:
          return $s;
        case this.InterpolantFactoryMethodLinear:
          return Ja;
        case this.InterpolantFactoryMethodSmooth:
          return Dr;
      }
    }
    getValueSize() {
      return this.values.length / this.times.length;
    }
    shift(t) {
      if (t !== 0) {
        let e = this.times;
        for (let n = 0, s = e.length; n !== s; ++n) e[n] += t;
      }
      return this;
    }
    scale(t) {
      if (t !== 1) {
        let e = this.times;
        for (let n = 0, s = e.length; n !== s; ++n) e[n] *= t;
      }
      return this;
    }
    trim(t, e) {
      let n = this.times,
        s = n.length,
        r = 0,
        a = s - 1;
      for (; r !== s && n[r] < t; ) ++r;
      for (; a !== -1 && n[a] > e; ) --a;
      if ((++a, r !== 0 || a !== s)) {
        r >= a && ((a = Math.max(a, 1)), (r = a - 1));
        let o = this.getValueSize();
        (this.times = n.slice(r, a)),
          (this.values = this.values.slice(r * o, a * o));
      }
      return this;
    }
    validate() {
      let t = !0,
        e = this.getValueSize();
      e - Math.floor(e) !== 0 &&
        (console.error(
          "THREE.KeyframeTrack: Invalid value size in track.",
          this
        ),
        (t = !1));
      let n = this.times,
        s = this.values,
        r = n.length;
      r === 0 &&
        (console.error("THREE.KeyframeTrack: Track is empty.", this), (t = !1));
      let a = null;
      for (let o = 0; o !== r; o++) {
        let c = n[o];
        if (typeof c == "number" && isNaN(c)) {
          console.error(
            "THREE.KeyframeTrack: Time is not a valid number.",
            this,
            o,
            c
          ),
            (t = !1);
          break;
        }
        if (a !== null && a > c) {
          console.error(
            "THREE.KeyframeTrack: Out of order keys.",
            this,
            o,
            c,
            a
          ),
            (t = !1);
          break;
        }
        a = c;
      }
      if (s !== void 0 && p0(s))
        for (let o = 0, c = s.length; o !== c; ++o) {
          let l = s[o];
          if (isNaN(l)) {
            console.error(
              "THREE.KeyframeTrack: Value is not a valid number.",
              this,
              o,
              l
            ),
              (t = !1);
            break;
          }
        }
      return t;
    }
    optimize() {
      let t = this.times.slice(),
        e = this.values.slice(),
        n = this.getValueSize(),
        s = this.getInterpolation() === Dr,
        r = t.length - 1,
        a = 1;
      for (let o = 1; o < r; ++o) {
        let c = !1,
          l = t[o],
          h = t[o + 1];
        if (l !== h && (o !== 1 || l !== t[0]))
          if (s) c = !0;
          else {
            let d = o * n,
              f = d - n,
              m = d + n;
            for (let g = 0; g !== n; ++g) {
              let _ = e[d + g];
              if (_ !== e[f + g] || _ !== e[m + g]) {
                c = !0;
                break;
              }
            }
          }
        if (c) {
          if (o !== a) {
            t[a] = t[o];
            let d = o * n,
              f = a * n;
            for (let m = 0; m !== n; ++m) e[f + m] = e[d + m];
          }
          ++a;
        }
      }
      if (r > 0) {
        t[a] = t[r];
        for (let o = r * n, c = a * n, l = 0; l !== n; ++l) e[c + l] = e[o + l];
        ++a;
      }
      return (
        a !== t.length
          ? ((this.times = t.slice(0, a)), (this.values = e.slice(0, a * n)))
          : ((this.times = t), (this.values = e)),
        this
      );
    }
    clone() {
      let t = this.times.slice(),
        e = this.values.slice(),
        n = this.constructor,
        s = new n(this.name, t, e);
      return (s.createInterpolant = this.createInterpolant), s;
    }
  };
je.prototype.TimeBufferType = Float32Array;
je.prototype.ValueBufferType = Float32Array;
je.prototype.DefaultInterpolation = Ja;
var si = class extends je {
  constructor(t, e, n) {
    super(t, e, n);
  }
};
si.prototype.ValueTypeName = "bool";
si.prototype.ValueBufferType = Array;
si.prototype.DefaultInterpolation = $s;
si.prototype.InterpolantFactoryMethodLinear = void 0;
si.prototype.InterpolantFactoryMethodSmooth = void 0;
var To = class extends je {};
To.prototype.ValueTypeName = "color";
var Ao = class extends je {};
Ao.prototype.ValueTypeName = "number";
var Ro = class extends zi {
    constructor(t, e, n, s) {
      super(t, e, n, s);
    }
    interpolate_(t, e, n, s) {
      let r = this.resultBuffer,
        a = this.sampleValues,
        o = this.valueSize,
        c = (n - e) / (s - e),
        l = t * o;
      for (let h = l + o; l !== h; l += 4)
        Fn.slerpFlat(r, 0, a, l - o, a, l, c);
      return r;
    }
  },
  _r = class extends je {
    InterpolantFactoryMethodLinear(t) {
      return new Ro(this.times, this.values, this.getValueSize(), t);
    }
  };
_r.prototype.ValueTypeName = "quaternion";
_r.prototype.InterpolantFactoryMethodSmooth = void 0;
var ri = class extends je {
  constructor(t, e, n) {
    super(t, e, n);
  }
};
ri.prototype.ValueTypeName = "string";
ri.prototype.ValueBufferType = Array;
ri.prototype.DefaultInterpolation = $s;
ri.prototype.InterpolantFactoryMethodLinear = void 0;
ri.prototype.InterpolantFactoryMethodSmooth = void 0;
var Co = class extends je {};
Co.prototype.ValueTypeName = "vector";
var Io = class {
    constructor(t, e, n) {
      let s = this,
        r = !1,
        a = 0,
        o = 0,
        c,
        l = [];
      (this.onStart = void 0),
        (this.onLoad = t),
        (this.onProgress = e),
        (this.onError = n),
        (this.itemStart = function (h) {
          o++, r === !1 && s.onStart !== void 0 && s.onStart(h, a, o), (r = !0);
        }),
        (this.itemEnd = function (h) {
          a++,
            s.onProgress !== void 0 && s.onProgress(h, a, o),
            a === o && ((r = !1), s.onLoad !== void 0 && s.onLoad());
        }),
        (this.itemError = function (h) {
          s.onError !== void 0 && s.onError(h);
        }),
        (this.resolveURL = function (h) {
          return c ? c(h) : h;
        }),
        (this.setURLModifier = function (h) {
          return (c = h), this;
        }),
        (this.addHandler = function (h, d) {
          return l.push(h, d), this;
        }),
        (this.removeHandler = function (h) {
          let d = l.indexOf(h);
          return d !== -1 && l.splice(d, 2), this;
        }),
        (this.getHandler = function (h) {
          for (let d = 0, f = l.length; d < f; d += 2) {
            let m = l[d],
              g = l[d + 1];
            if ((m.global && (m.lastIndex = 0), m.test(h))) return g;
          }
          return null;
        });
    }
  },
  m0 = new Io(),
  Po = class {
    constructor(t) {
      (this.manager = t !== void 0 ? t : m0),
        (this.crossOrigin = "anonymous"),
        (this.withCredentials = !1),
        (this.path = ""),
        (this.resourcePath = ""),
        (this.requestHeader = {});
    }
    load() {}
    loadAsync(t, e) {
      let n = this;
      return new Promise(function (s, r) {
        n.load(t, s, e, r);
      });
    }
    parse() {}
    setCrossOrigin(t) {
      return (this.crossOrigin = t), this;
    }
    setWithCredentials(t) {
      return (this.withCredentials = t), this;
    }
    setPath(t) {
      return (this.path = t), this;
    }
    setResourcePath(t) {
      return (this.resourcePath = t), this;
    }
    setRequestHeader(t) {
      return (this.requestHeader = t), this;
    }
  };
Po.DEFAULT_MATERIAL_NAME = "__DEFAULT";
var Lo = class extends Pe {
  constructor(t, e = 1) {
    super(),
      (this.isLight = !0),
      (this.type = "Light"),
      (this.color = new Vt(t)),
      (this.intensity = e);
  }
  dispose() {}
  copy(t, e) {
    return (
      super.copy(t, e),
      this.color.copy(t.color),
      (this.intensity = t.intensity),
      this
    );
  }
  toJSON(t) {
    let e = super.toJSON(t);
    return (
      (e.object.color = this.color.getHex()),
      (e.object.intensity = this.intensity),
      this.groundColor !== void 0 &&
        (e.object.groundColor = this.groundColor.getHex()),
      this.distance !== void 0 && (e.object.distance = this.distance),
      this.angle !== void 0 && (e.object.angle = this.angle),
      this.decay !== void 0 && (e.object.decay = this.decay),
      this.penumbra !== void 0 && (e.object.penumbra = this.penumbra),
      this.shadow !== void 0 && (e.object.shadow = this.shadow.toJSON()),
      this.target !== void 0 && (e.object.target = this.target.uuid),
      e
    );
  }
};
var ua = new oe(),
  xl = new I(),
  vl = new I(),
  Do = class {
    constructor(t) {
      (this.camera = t),
        (this.intensity = 1),
        (this.bias = 0),
        (this.normalBias = 0),
        (this.radius = 1),
        (this.blurSamples = 8),
        (this.mapSize = new et(512, 512)),
        (this.map = null),
        (this.mapPass = null),
        (this.matrix = new oe()),
        (this.autoUpdate = !0),
        (this.needsUpdate = !1),
        (this._frustum = new os()),
        (this._frameExtents = new et(1, 1)),
        (this._viewportCount = 1),
        (this._viewports = [new qt(0, 0, 1, 1)]);
    }
    getViewportCount() {
      return this._viewportCount;
    }
    getFrustum() {
      return this._frustum;
    }
    updateMatrices(t) {
      let e = this.camera,
        n = this.matrix;
      xl.setFromMatrixPosition(t.matrixWorld),
        e.position.copy(xl),
        vl.setFromMatrixPosition(t.target.matrixWorld),
        e.lookAt(vl),
        e.updateMatrixWorld(),
        ua.multiplyMatrices(e.projectionMatrix, e.matrixWorldInverse),
        this._frustum.setFromProjectionMatrix(ua),
        n.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1),
        n.multiply(ua);
    }
    getViewport(t) {
      return this._viewports[t];
    }
    getFrameExtents() {
      return this._frameExtents;
    }
    dispose() {
      this.map && this.map.dispose(), this.mapPass && this.mapPass.dispose();
    }
    copy(t) {
      return (
        (this.camera = t.camera.clone()),
        (this.intensity = t.intensity),
        (this.bias = t.bias),
        (this.radius = t.radius),
        this.mapSize.copy(t.mapSize),
        this
      );
    }
    clone() {
      return new this.constructor().copy(this);
    }
    toJSON() {
      let t = {};
      return (
        this.intensity !== 1 && (t.intensity = this.intensity),
        this.bias !== 0 && (t.bias = this.bias),
        this.normalBias !== 0 && (t.normalBias = this.normalBias),
        this.radius !== 1 && (t.radius = this.radius),
        (this.mapSize.x !== 512 || this.mapSize.y !== 512) &&
          (t.mapSize = this.mapSize.toArray()),
        (t.camera = this.camera.toJSON(!1).object),
        delete t.camera.matrix,
        t
      );
    }
  };
var Uo = class extends Do {
    constructor() {
      super(new ar(-5, 5, 5, -5, 0.5, 500)),
        (this.isDirectionalLightShadow = !0);
    }
  },
  fs = class extends Lo {
    constructor(t, e) {
      super(t, e),
        (this.isDirectionalLight = !0),
        (this.type = "DirectionalLight"),
        this.position.copy(Pe.DEFAULT_UP),
        this.updateMatrix(),
        (this.target = new Pe()),
        (this.shadow = new Uo());
    }
    dispose() {
      this.shadow.dispose();
    }
    copy(t) {
      return (
        super.copy(t),
        (this.target = t.target.clone()),
        (this.shadow = t.shadow.clone()),
        this
      );
    }
  };
var Yo = "\\[\\]\\.:\\/",
  g0 = new RegExp("[" + Yo + "]", "g"),
  Zo = "[^" + Yo + "]",
  _0 = "[^" + Yo.replace("\\.", "") + "]",
  x0 = /((?:WC+[\/:])*)/.source.replace("WC", Zo),
  v0 = /(WCOD+)?/.source.replace("WCOD", _0),
  y0 = /(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC", Zo),
  M0 = /\.(WC+)(?:\[(.+)\])?/.source.replace("WC", Zo),
  S0 = new RegExp("^" + x0 + v0 + y0 + M0 + "$"),
  b0 = ["material", "materials", "bones", "map"],
  No = class {
    constructor(t, e, n) {
      let s = n || se.parseTrackName(e);
      (this._targetGroup = t), (this._bindings = t.subscribe_(e, s));
    }
    getValue(t, e) {
      this.bind();
      let n = this._targetGroup.nCachedObjects_,
        s = this._bindings[n];
      s !== void 0 && s.getValue(t, e);
    }
    setValue(t, e) {
      let n = this._bindings;
      for (
        let s = this._targetGroup.nCachedObjects_, r = n.length;
        s !== r;
        ++s
      )
        n[s].setValue(t, e);
    }
    bind() {
      let t = this._bindings;
      for (
        let e = this._targetGroup.nCachedObjects_, n = t.length;
        e !== n;
        ++e
      )
        t[e].bind();
    }
    unbind() {
      let t = this._bindings;
      for (
        let e = this._targetGroup.nCachedObjects_, n = t.length;
        e !== n;
        ++e
      )
        t[e].unbind();
    }
  },
  se = class i {
    constructor(t, e, n) {
      (this.path = e),
        (this.parsedPath = n || i.parseTrackName(e)),
        (this.node = i.findNode(t, this.parsedPath.nodeName)),
        (this.rootNode = t),
        (this.getValue = this._getValue_unbound),
        (this.setValue = this._setValue_unbound);
    }
    static create(t, e, n) {
      return t && t.isAnimationObjectGroup
        ? new i.Composite(t, e, n)
        : new i(t, e, n);
    }
    static sanitizeNodeName(t) {
      return t.replace(/\s/g, "_").replace(g0, "");
    }
    static parseTrackName(t) {
      let e = S0.exec(t);
      if (e === null)
        throw new Error("PropertyBinding: Cannot parse trackName: " + t);
      let n = {
          nodeName: e[2],
          objectName: e[3],
          objectIndex: e[4],
          propertyName: e[5],
          propertyIndex: e[6],
        },
        s = n.nodeName && n.nodeName.lastIndexOf(".");
      if (s !== void 0 && s !== -1) {
        let r = n.nodeName.substring(s + 1);
        b0.indexOf(r) !== -1 &&
          ((n.nodeName = n.nodeName.substring(0, s)), (n.objectName = r));
      }
      if (n.propertyName === null || n.propertyName.length === 0)
        throw new Error(
          "PropertyBinding: can not parse propertyName from trackName: " + t
        );
      return n;
    }
    static findNode(t, e) {
      if (
        e === void 0 ||
        e === "" ||
        e === "." ||
        e === -1 ||
        e === t.name ||
        e === t.uuid
      )
        return t;
      if (t.skeleton) {
        let n = t.skeleton.getBoneByName(e);
        if (n !== void 0) return n;
      }
      if (t.children) {
        let n = function (r) {
            for (let a = 0; a < r.length; a++) {
              let o = r[a];
              if (o.name === e || o.uuid === e) return o;
              let c = n(o.children);
              if (c) return c;
            }
            return null;
          },
          s = n(t.children);
        if (s) return s;
      }
      return null;
    }
    _getValue_unavailable() {}
    _setValue_unavailable() {}
    _getValue_direct(t, e) {
      t[e] = this.targetObject[this.propertyName];
    }
    _getValue_array(t, e) {
      let n = this.resolvedProperty;
      for (let s = 0, r = n.length; s !== r; ++s) t[e++] = n[s];
    }
    _getValue_arrayElement(t, e) {
      t[e] = this.resolvedProperty[this.propertyIndex];
    }
    _getValue_toArray(t, e) {
      this.resolvedProperty.toArray(t, e);
    }
    _setValue_direct(t, e) {
      this.targetObject[this.propertyName] = t[e];
    }
    _setValue_direct_setNeedsUpdate(t, e) {
      (this.targetObject[this.propertyName] = t[e]),
        (this.targetObject.needsUpdate = !0);
    }
    _setValue_direct_setMatrixWorldNeedsUpdate(t, e) {
      (this.targetObject[this.propertyName] = t[e]),
        (this.targetObject.matrixWorldNeedsUpdate = !0);
    }
    _setValue_array(t, e) {
      let n = this.resolvedProperty;
      for (let s = 0, r = n.length; s !== r; ++s) n[s] = t[e++];
    }
    _setValue_array_setNeedsUpdate(t, e) {
      let n = this.resolvedProperty;
      for (let s = 0, r = n.length; s !== r; ++s) n[s] = t[e++];
      this.targetObject.needsUpdate = !0;
    }
    _setValue_array_setMatrixWorldNeedsUpdate(t, e) {
      let n = this.resolvedProperty;
      for (let s = 0, r = n.length; s !== r; ++s) n[s] = t[e++];
      this.targetObject.matrixWorldNeedsUpdate = !0;
    }
    _setValue_arrayElement(t, e) {
      this.resolvedProperty[this.propertyIndex] = t[e];
    }
    _setValue_arrayElement_setNeedsUpdate(t, e) {
      (this.resolvedProperty[this.propertyIndex] = t[e]),
        (this.targetObject.needsUpdate = !0);
    }
    _setValue_arrayElement_setMatrixWorldNeedsUpdate(t, e) {
      (this.resolvedProperty[this.propertyIndex] = t[e]),
        (this.targetObject.matrixWorldNeedsUpdate = !0);
    }
    _setValue_fromArray(t, e) {
      this.resolvedProperty.fromArray(t, e);
    }
    _setValue_fromArray_setNeedsUpdate(t, e) {
      this.resolvedProperty.fromArray(t, e),
        (this.targetObject.needsUpdate = !0);
    }
    _setValue_fromArray_setMatrixWorldNeedsUpdate(t, e) {
      this.resolvedProperty.fromArray(t, e),
        (this.targetObject.matrixWorldNeedsUpdate = !0);
    }
    _getValue_unbound(t, e) {
      this.bind(), this.getValue(t, e);
    }
    _setValue_unbound(t, e) {
      this.bind(), this.setValue(t, e);
    }
    bind() {
      let t = this.node,
        e = this.parsedPath,
        n = e.objectName,
        s = e.propertyName,
        r = e.propertyIndex;
      if (
        (t || ((t = i.findNode(this.rootNode, e.nodeName)), (this.node = t)),
        (this.getValue = this._getValue_unavailable),
        (this.setValue = this._setValue_unavailable),
        !t)
      ) {
        console.warn(
          "THREE.PropertyBinding: No target node found for track: " +
            this.path +
            "."
        );
        return;
      }
      if (n) {
        let l = e.objectIndex;
        switch (n) {
          case "materials":
            if (!t.material) {
              console.error(
                "THREE.PropertyBinding: Can not bind to material as node does not have a material.",
                this
              );
              return;
            }
            if (!t.material.materials) {
              console.error(
                "THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",
                this
              );
              return;
            }
            t = t.material.materials;
            break;
          case "bones":
            if (!t.skeleton) {
              console.error(
                "THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",
                this
              );
              return;
            }
            t = t.skeleton.bones;
            for (let h = 0; h < t.length; h++)
              if (t[h].name === l) {
                l = h;
                break;
              }
            break;
          case "map":
            if ("map" in t) {
              t = t.map;
              break;
            }
            if (!t.material) {
              console.error(
                "THREE.PropertyBinding: Can not bind to material as node does not have a material.",
                this
              );
              return;
            }
            if (!t.material.map) {
              console.error(
                "THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",
                this
              );
              return;
            }
            t = t.material.map;
            break;
          default:
            if (t[n] === void 0) {
              console.error(
                "THREE.PropertyBinding: Can not bind to objectName of node undefined.",
                this
              );
              return;
            }
            t = t[n];
        }
        if (l !== void 0) {
          if (t[l] === void 0) {
            console.error(
              "THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",
              this,
              t
            );
            return;
          }
          t = t[l];
        }
      }
      let a = t[s];
      if (a === void 0) {
        let l = e.nodeName;
        console.error(
          "THREE.PropertyBinding: Trying to update property for track: " +
            l +
            "." +
            s +
            " but it wasn't found.",
          t
        );
        return;
      }
      let o = this.Versioning.None;
      (this.targetObject = t),
        t.needsUpdate !== void 0
          ? (o = this.Versioning.NeedsUpdate)
          : t.matrixWorldNeedsUpdate !== void 0 &&
            (o = this.Versioning.MatrixWorldNeedsUpdate);
      let c = this.BindingType.Direct;
      if (r !== void 0) {
        if (s === "morphTargetInfluences") {
          if (!t.geometry) {
            console.error(
              "THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",
              this
            );
            return;
          }
          if (!t.geometry.morphAttributes) {
            console.error(
              "THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",
              this
            );
            return;
          }
          t.morphTargetDictionary[r] !== void 0 &&
            (r = t.morphTargetDictionary[r]);
        }
        (c = this.BindingType.ArrayElement),
          (this.resolvedProperty = a),
          (this.propertyIndex = r);
      } else
        a.fromArray !== void 0 && a.toArray !== void 0
          ? ((c = this.BindingType.HasFromToArray), (this.resolvedProperty = a))
          : Array.isArray(a)
          ? ((c = this.BindingType.EntireArray), (this.resolvedProperty = a))
          : (this.propertyName = s);
      (this.getValue = this.GetterByBindingType[c]),
        (this.setValue = this.SetterByBindingTypeAndVersioning[c][o]);
    }
    unbind() {
      (this.node = null),
        (this.getValue = this._getValue_unbound),
        (this.setValue = this._setValue_unbound);
    }
  };
se.Composite = No;
se.prototype.BindingType = {
  Direct: 0,
  EntireArray: 1,
  ArrayElement: 2,
  HasFromToArray: 3,
};
se.prototype.Versioning = {
  None: 0,
  NeedsUpdate: 1,
  MatrixWorldNeedsUpdate: 2,
};
se.prototype.GetterByBindingType = [
  se.prototype._getValue_direct,
  se.prototype._getValue_array,
  se.prototype._getValue_arrayElement,
  se.prototype._getValue_toArray,
];
se.prototype.SetterByBindingTypeAndVersioning = [
  [
    se.prototype._setValue_direct,
    se.prototype._setValue_direct_setNeedsUpdate,
    se.prototype._setValue_direct_setMatrixWorldNeedsUpdate,
  ],
  [
    se.prototype._setValue_array,
    se.prototype._setValue_array_setNeedsUpdate,
    se.prototype._setValue_array_setMatrixWorldNeedsUpdate,
  ],
  [
    se.prototype._setValue_arrayElement,
    se.prototype._setValue_arrayElement_setNeedsUpdate,
    se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate,
  ],
  [
    se.prototype._setValue_fromArray,
    se.prototype._setValue_fromArray_setNeedsUpdate,
    se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate,
  ],
];
var B0 = new Float32Array(1);
typeof __THREE_DEVTOOLS__ < "u" &&
  __THREE_DEVTOOLS__.dispatchEvent(
    new CustomEvent("register", { detail: { revision: "170" } })
  );
typeof window < "u" &&
  (window.__THREE__
    ? console.warn("WARNING: Multiple instances of Three.js being imported.")
    : (window.__THREE__ = "170"));
function ql(i) {
  let t = new zn();
  t.background = new Vt(329995);
  let e = (r, a, o, c, l, h, d) => {
    let f = new Qt(
      new He(r, a),
      new ni({ color: new Vt(h).multiplyScalar(d), side: Ne })
    );
    f.position.set(o, c, l), f.lookAt(0, 0, 0), t.add(f);
  };
  e(7, 4.6, -4.2, 5.4, 6.2, 16774376, 7.5),
    e(1.2, 8, 7.2, 1.2, 3.4, 16052735, 4.5),
    e(8, 1.1, 0.8, -7.6, 3.2, 16771548, 3.4),
    e(2.4, 0.7, 2.6, 6.4, 4.6, 16777215, 9);
  let n = new Oi(i),
    s = n.fromScene(t, 0.035).texture;
  return (
    n.dispose(),
    t.traverse((r) => {
      r.geometry && (r.geometry.dispose(), r.material.dispose());
    }),
    s
  );
}
function w0(i) {
  let t = i >>> 0;
  return () => {
    t = (t + 1831565813) >>> 0;
    let e = Math.imul(t ^ (t >>> 15), 1 | t);
    return (
      (e = (e + Math.imul(e ^ (e >>> 7), 61 | e)) ^ e),
      ((e ^ (e >>> 14)) >>> 0) / 4294967296
    );
  };
}
function br(i = 256, t = 7, e = 900) {
  let n = w0(t),
    s = new Float32Array(i * i);
  for (let r = 0; r < 3; r++) {
    let a = [2, 4, 9][r],
      o = [0.5, 0.36, 0.28][r],
      c = Math.round(i / a),
      l = Float32Array.from({ length: c * c }, () => n());
    for (let h = 0; h < i; h++)
      for (let d = 0; d < i; d++) {
        let f = (d / i) * c,
          m = (h / i) * c,
          g = Math.floor(f),
          _ = Math.floor(m),
          p = f - g,
          u = m - _,
          b = l[(_ % c) * c + (g % c)],
          v = l[(_ % c) * c + ((g + 1) % c)],
          y = l[((_ + 1) % c) * c + (g % c)],
          L = l[((_ + 1) % c) * c + ((g + 1) % c)],
          A = p * p * (3 - 2 * p),
          R = u * u * (3 - 2 * u);
        s[h * i + d] +=
          o * (b + (v - b) * A + (y + (L - y) * A - (b + (v - b) * A)) * R);
      }
  }
  for (let r = 0; r < e; r++) {
    let a = n() * i,
      o = n() * i,
      c = n() * 6.283,
      l = 6 + n() * 16,
      h = (n() - 0.35) * 0.32;
    for (let d = 0; d < l; d++)
      (a += Math.cos(c)),
        (o += Math.sin(c)),
        (c += (n() - 0.5) * 0.35),
        (s[
          (((Math.round(o) % i) + i) % i) * i + (((Math.round(a) % i) + i) % i)
        ] += h);
  }
  return s;
}
function Gi(i, t, e = 1.4) {
  let n = new Uint8Array(t * t * 4);
  for (let r = 0; r < t; r++)
    for (let a = 0; a < t; a++) {
      let o = i[r * t + ((a + t - 1) % t)],
        c = i[r * t + ((a + 1) % t)],
        l = i[((r + t - 1) % t) * t + a],
        h = i[((r + 1) % t) * t + a],
        d = (o - c) * e,
        f = (h - l) * e,
        m = 1 / Math.hypot(d, f, 1),
        g = (r * t + a) * 4;
      (n[g] = (d * m * 0.5 + 0.5) * 255),
        (n[g + 1] = (f * m * 0.5 + 0.5) * 255),
        (n[g + 2] = (m * 0.5 + 0.5) * 255),
        (n[g + 3] = 255);
    }
  let s = new cr(n, t, t, Fe);
  return (
    (s.wrapS = s.wrapT = ss),
    (s.magFilter = we),
    (s.minFilter = $e),
    (s.generateMipmaps = !0),
    (s.needsUpdate = !0),
    s
  );
}
function wr(i, t, e, n, s = 0.8) {
  let r = 128 / Math.max(i, t),
    a = e * 2.2,
    o = document.createElement("canvas");
  (o.width = Math.max(8, Math.round((i + a * 2) * r))),
    (o.height = Math.max(8, Math.round((t + a * 2) * r)));
  let c = o.getContext("2d"),
    l = c.createImageData(o.width, o.height);
  for (let f = 0; f < o.height; f++)
    for (let m = 0; m < o.width; m++) {
      let g = Math.abs((m + 0.5) / r - a - i / 2) - i / 2 + n,
        _ = Math.abs((f + 0.5) / r - a - t / 2) - t / 2 + n,
        p =
          Math.hypot(Math.max(g, 0), Math.max(_, 0)) +
          Math.min(Math.max(g, _), 0) -
          n,
        u = Math.max(0, Math.min(1, 0.5 - p / (e * 2)));
      l.data[(f * o.width + m) * 4 + 3] = 255 * s * u * u * (3 - 2 * u);
    }
  c.putImageData(l, 0, 0);
  let h = new Qe(o);
  return (
    (h.colorSpace = he),
    new Qt(
      new He(i + a * 2, t + a * 2),
      new ni({ map: h, transparent: !0, depthWrite: !1, color: 0 })
    )
  );
}
var Ee = 9,
  Yl = Array.from({ length: Ee }, (i, t) => (t / (Ee - 1)) * 2 - 1),
  tn = new I(),
  Er = new I(),
  ms = new I(),
  an = class {
    constructor(t, e, { notch: n = 0, half: s = 0.15 } = {}) {
      (this.n = t),
        (this.notch = n),
        (this.half = s),
        (this.c = Array.from({ length: t }, () => new I())),
        (this.s = Array.from({ length: t }, () => new I(1, 0, 0))),
        (this.w = new Float32Array(t).fill(s)),
        (this.pleat = new Float32Array(t)),
        (this.cup = new Float32Array(t)),
        (this.phase = 0);
      let r = new Ke(),
        a = [];
      for (let c = 0; c < t - 1; c++)
        for (let l = 0; l < Ee - 1; l++) {
          let h = c * Ee + l;
          a.push(h, h + Ee, h + 1, h + 1, h + Ee, h + Ee + 1);
        }
      r.setIndex(a),
        (this.pos = new Me(new Float32Array(t * Ee * 3), 3).setUsage(Wo)),
        (this.shade = new Me(new Float32Array(t * Ee * 3).fill(1), 3).setUsage(
          Wo
        ));
      let o = new Float32Array(t * Ee * 2);
      for (let c = 0; c < t; c++)
        for (let l = 0; l < Ee; l++)
          (o[(c * Ee + l) * 2] = Yl[l] * 0.5 + 0.5),
            (o[(c * Ee + l) * 2 + 1] = (c / (t - 1)) * t * 0.12);
      r.setAttribute("position", this.pos),
        r.setAttribute("color", this.shade),
        r.setAttribute("uv", new Me(o, 2)),
        (this.mesh = new Qt(r, e)),
        (this.mesh.frustumCulled = !1),
        (this.mesh.castShadow = !0),
        (this.mesh.receiveShadow = !0),
        (this.dark = new Float32Array(t));
    }
    update() {
      let { n: t, c: e, s: n, w: s, pos: r, shade: a } = this,
        o = r.array,
        c = a.array;
      for (let l = 0; l < t; l++) {
        let h = e[Math.max(0, l - 1)],
          d = e[Math.min(t - 1, l + 1)];
        tn.subVectors(d, h).normalize(),
          ms.copy(n[l]).addScaledVector(tn, -n[l].dot(tn)).normalize(),
          Er.crossVectors(ms, tn);
        for (let f = 0; f < Ee; f++) {
          let m = Yl[f],
            g =
              this.pleat[l] * Math.cos(m * 7.4 + this.phase) +
              this.cup[l] * (m * m - 0.4),
            _ =
              l > t - 7
                ? this.notch * (1 - Math.abs(m)) * ((l - (t - 7)) / 6)
                : 0,
            p = (l * Ee + f) * 3;
          (o[p] = e[l].x + ms.x * m * s[l] + Er.x * g - tn.x * _),
            (o[p + 1] = e[l].y + ms.y * m * s[l] + Er.y * g - tn.y * _),
            (o[p + 2] = e[l].z + ms.z * m * s[l] + Er.z * g - tn.z * _);
          let u = 1 - this.dark[l];
          (c[p] = u), (c[p + 1] = u), (c[p + 2] = u);
        }
      }
      (r.needsUpdate = !0),
        (a.needsUpdate = !0),
        this.mesh.geometry.computeVertexNormals();
    }
  },
  Jo = (i) =>
    new ls(
      i.map((t) => new I(...t)),
      !1,
      "centripetal"
    ),
  ai = (i, t, e) => {
    let n = Math.min(1, Math.max(0, (e - i) / (t - i)));
    return n * n * (3 - 2 * n);
  },
  oi = (i, t, e) => i + (t - i) * e,
  Tr = class {
    constructor(t, { half: e = 0.15, box: n, at: s }) {
      this.half = e;
      this.box = n;
      this.at = new I(0, s.y, s.z);
      this.g = new Oe();
      this.loose = !1;
      this.t = 0;
      this.p = 0;
      this.sway = 0;
      this.end = new I();
      this.rest = new I(-0.46, s.y, 0.08);
      // Dummy compatibility array for video-KZVPJ7LB.js touch dot lookup
      this.tails = [{ c: [this.rest.clone()], n: 1 }, { c: Array.from({ length: 10 }, () => this.rest.clone()), n: 10 }];

      let env = t.envMap || null;
      let darkMetal = new kn({ color: 0x151518, metalness: 0.78, roughness: 0.28, envMap: env, envMapIntensity: 1.15, transparent: !0, opacity: 1 });
      let midMetal  = new kn({ color: 0x242428, metalness: 0.82, roughness: 0.24, envMap: env, envMapIntensity: 1.25, transparent: !0, opacity: 1 });
      let trimSage  = new kn({ color: 0xb8922e, metalness: 0.75, roughness: 0.26, envMap: env, envMapIntensity: 1.1, transparent: !0, opacity: 1 });
      let brass     = new kn({ color: 0xd4af37, metalness: 0.88, roughness: 0.22, envMap: env, envMapIntensity: 1.35, transparent: !0, opacity: 1 });
      let slotMat   = new kn({ color: 0x08080a, metalness: 0.25, roughness: 0.72, transparent: !0, opacity: 1 });
      let ledMat    = new kn({ color: 0xd4af37, emissive: 0xe5c358, emissiveIntensity: 1.15, metalness: 0.1, roughness: 0.2, transparent: !0, opacity: 0.95 });
      let puckLed   = new kn({ color: 0xf0d67e, emissive: 0xd4af37, emissiveIntensity: 1.2, metalness: 0.1, roughness: 0.2, transparent: !0, opacity: 1 });
      this._mats = [darkMetal, midMetal, trimSage, brass, slotMat, ledMat, puckLed];
      this.ledMat = ledMat;
      this.puckLed = puckLed;

      // Subtle laser-etched micro-label texture under the track
      let lc = document.createElement("canvas");
      lc.width = 512;
      lc.height = 64;
      let lx = lc.getContext("2d");
      lx.clearRect(0, 0, 512, 64);
      lx.font = "600 22px system-ui, Segoe UI, sans-serif";
      lx.fillStyle = "rgba(229,195,88,0.86)";
      lx.textAlign = "center";
      lx.textBaseline = "middle";
      if ("letterSpacing" in lx) lx.letterSpacing = "7px";
      lx.fillText("SLIDE  TO  UNLOCK", 256, 33);
      let labelTex = new Qe(lc);
      labelTex.colorSpace = he;
      labelTex.anisotropy = 4;
      let labelMat = new kn({ map: labelTex, transparent: !0, depthWrite: !1, emissive: 0xd4af37, emissiveMap: labelTex, emissiveIntensity: 0.45, roughness: 0.5, metalness: 0.2 });
      this._mats.push(labelMat);

      let makePart = (geom, mat, x, y, z) => {
        let m = new Qt(geom, mat);
        m.position.set(x, y, z);
        m.castShadow = !0;
        m.receiveShadow = !0;
        return m;
      };

      let ext = (w, h, r, d) => {
        let g = new pr($l(w, h, r), { depth: d, bevelEnabled: !0, bevelThickness: 0.008, bevelSize: 0.008, bevelSegments: 3, curveSegments: 8 });
        return g;
      };

      // Split left & right halves so unlocking parts cleanly down the center seam
      this.leftG = new Oe();
      this.rightG = new Oe();
      this.g.add(this.leftG, this.rightG);
      this.g.position.set(0, s.y, 0.004);

      let halfW = n.w / 2 + 0.016;
      let railW = halfW;
      let railH = 0.24;

      // Left & Right anodized rail straps wrapping the folder edges
      [[-1, this.leftG], [1, this.rightG]].forEach(([dir, grp]) => {
        let cx = dir * (railW / 2);
        // Main strap body
        grp.add(makePart(new Bn(railW, railH, 0.022), darkMetal, cx, 0, 0.012));
        // Top & bottom machined sage-olive bevel rails
        grp.add(makePart(new Bn(railW, 0.016, 0.026), trimSage, cx, railH / 2 - 0.006, 0.014));
        grp.add(makePart(new Bn(railW, 0.016, 0.026), trimSage, cx, -railH / 2 + 0.006, 0.014));
        // Subtle etched circuit trace line along the rail
        let traceMat = new kn({ color: 0xd4af37, emissive: 0xb8922e, emissiveIntensity: 0.55, roughness: 0.3, transparent: !0, opacity: 0.72 });
        this._mats.push(traceMat);
        grp.add(makePart(new Bn(railW * 0.48, 0.008, 0.006), traceMat, dir * (halfW - railW * 0.28), 0.04, 0.025));
        grp.add(makePart(new Bn(railW * 0.38, 0.008, 0.006), traceMat, dir * (halfW - railW * 0.23), -0.04, 0.025));
        // Outer wrap clamp gripping folder edge
        grp.add(makePart(new Bn(0.036, railH + 0.028, 0.17), midMetal, dir * (halfW - 0.008), 0, -0.062));
        // Brass end-clamp Torx rivets
        for (let ry of [-0.072, 0.072]) {
          grp.add(makePart(new Bn(0.026, 0.026, 0.014), brass, dir * (halfW - 0.095), ry, 0.026));
        }

        // Split half of the central precision lock housing (seamless at x=0)
        let hW = 0.78;
        let hH = 0.44;
        grp.add(makePart(ext(hW, hH, 0.04, 0.036), midMetal, dir * (hW / 2 - 0.001), 0, 0.012));
        // Corner brass hex bolts on outer housing edges
        for (let ry of [-0.165, 0.165]) {
          let bMesh = makePart(new Bn(0.032, 0.032, 0.016), brass, dir * 0.715, ry, 0.05);
          bMesh.rotation.z = Math.PI / 4;
          grp.add(bMesh);
        }
        // Subtle chamfered brass divider lip near the inner seam
        grp.add(makePart(new Bn(0.012, hH - 0.05, 0.01), brass, dir * 0.768, 0, 0.048));
      });

      // Central track + LED + slider puck (mounted on a crisp floating track group)
      this.centerG = new Oe();
      this.g.add(this.centerG);

      // Recessed dark anodized slot channel
      this.centerG.add(makePart(ext(1.32, 0.175, 0.032, 0.016), slotMat, 0, 0.03, 0.042));

      // Glowing sage progress bar inside the slot
      let barGeo = new Bn(1, 0.056, 0.01);
      barGeo.translate(0.5, 0, 0);
      this.ledBar = new Qt(barGeo, ledMat);
      this.ledBar.position.set(-0.60, 0.03, 0.072);
      this.ledBar.scale.set(0.18, 1, 1);
      this.centerG.add(this.ledBar);

      // 6 subtle animated track chevron ticks along the right side
      this.ticks = [];
      for (let i = 0; i < 6; i++) {
        let tm = new kn({ color: 0xd4af37, emissive: 0xd4af37, emissiveIntensity: 0.4, transparent: !0, opacity: 0.45 });
        this._mats.push(tm);
        let tick = new Qt(new Bn(0.022, 0.052, 0.008), tm);
        tick.position.set(-0.08 + i * 0.13, 0.03, 0.072);
        tick.rotation.z = 0;
        this.ticks.push({ mesh: tick, mat: tm, i });
        this.centerG.add(tick);
      }

      // Micro laser-etched "SLIDE TO UNLOCK" strip below the track
      let lbl = new Qt(new He(1.18, 0.135), labelMat);
      lbl.position.set(0, -0.145, 0.068);
      this.centerG.add(lbl);

      // Machined bronze-gold & gunmetal interactive slider puck
      this.puck = new Oe();
      this.puck.position.set(-0.46, 0.03, 0.082);
      this.puck.add(makePart(ext(0.30, 0.165, 0.028, 0.036), brass, 0, 0, -0.008));
      this.puck.add(makePart(ext(0.24, 0.118, 0.018, 0.018), darkMetal, 0, 0, 0.016));
      // Knurled vertical grip bars
      for (let gx of [-0.056, 0, 0.056]) {
        this.puck.add(makePart(new Bn(0.014, 0.068, 0.012), brass, gx, 0, 0.036));
      }
      // Top micro LED status dot
      this.puckDot = new Qt(new Bn(0.082, 0.014, 0.008), puckLed);
      this.puckDot.position.set(0, 0.068, 0.034);
      this.puck.add(this.puckDot);
      this.centerG.add(this.puck);

      // Clean shadow-strip hiding when closed
      this.pose(0, this.rest, 0);
    }

    pose(t, e, n = 0) {
      this.p = t;
      this.end.copy(e);
      let idleBounce = t < 0.01 ? Math.pow(Math.max(0, Math.sin(n * 2.2)), 6) * 0.055 : 0;
      let px = -0.46 + 0.92 * Math.min(1, Math.max(0, t)) + idleBounce;
      this.puck.position.x = px;
      this.rest.set(px, this.at.y, 0.08);
      if (this.tails && this.tails[1]) {
        for (let k = 0; k < this.tails[1].n; k++) this.tails[1].c[k].set(px, this.at.y, 0.08);
      }
      // LED progress bar grows behind the puck
      let barLen = Math.max(0.14, px + 0.60);
      this.ledBar.scale.x = barLen;
      this.ledMat.emissiveIntensity = 0.9 + t * 1.45 + 0.25 * Math.sin(n * 3.0);
      // Warm amber -> crisp sage-green as unlocked
      this.puckLed.color.setRGB(0.88 + 0.12 * t, 0.72 + 0.18 * t, 0.28 + 0.26 * t);
      this.puckLed.emissive.setRGB(0.83 + 0.17 * t, 0.68 + 0.22 * t, 0.22 + 0.30 * t);
      this.puckLed.emissiveIntensity = 1.1 + t * 1.6;
      // Traveling wave along the 6 track ticks
      for (let tk of this.ticks) {
        let wave = 0.5 + 0.5 * Math.sin(n * 4.5 - tk.i * 0.85);
        let passed = tk.mesh.position.x < px;
        tk.mat.opacity = passed ? 0.08 : 0.28 + 0.55 * wave;
        tk.mat.emissiveIntensity = passed ? 0.1 : 0.5 + 1.1 * wave;
      }
    }

    release(t, e) {
      if (this.loose) return;
      this.loose = !0;
      this.t = 0;
      this.p = 1;
      this.puck.position.x = 0.46;
      this.ledBar.scale.x = 1.06;
      this.ledMat.emissive.setHex(0xffe694);
      this.ledMat.emissiveIntensity = 2.8;
      this.puckLed.emissive.setHex(0xffe694);
      this.puckLed.emissiveIntensity = 2.8;
    }

    step(dt) {
      if (!this.loose) return !1;
      this.t += dt;
      // Brief emerald flash, then split cleanly left/right & retract smoothly off the folder
      let split = Math.min(1, Math.max(0, (this.t - 0.10) / 0.58));
      let ease = 1 - Math.pow(1 - split, 3);
      this.leftG.position.x = -ease * 1.65;
      this.rightG.position.x = ease * 1.65;
      this.centerG.scale.y = Math.max(0.01, 1 - ease * 0.4);
      let fade = Math.max(0, 1 - Math.min(1, Math.max(0, (this.t - 0.18) / 0.36)));
      for (let m of this._mats) {
        m.opacity = fade * (m === this.ledMat ? 0.95 : 1);
      }
      if (this.t > 0.62) this.g.visible = !1;
      return this.t < 0.72;
    }
  };
var ce = 3.2,
  Be = 2.12,
  We = 0.036,
  ci = 0.072,
  Se = new I(0, -0.68, 0),
  Wi = (i, t = 0, e = 1) => Math.min(e, Math.max(t, i)),
  $o = (i) => (i < 0.5 ? 4 * i * i * i : 1 - Math.pow(-2 * i + 2, 3) / 2),
  E0 = (i) => 1 - Math.pow(1 - i, 5);
function $l(i, t, e) {
  let n = new Bi(),
    s = -i / 2,
    r = -t / 2;
  return (
    n.moveTo(s + e, r),
    n.lineTo(s + i - e, r),
    n.quadraticCurveTo(s + i, r, s + i, r + e),
    n.lineTo(s + i, r + t - e),
    n.quadraticCurveTo(s + i, r + t, s + i - e, r + t),
    n.lineTo(s + e, r + t),
    n.quadraticCurveTo(s, r + t, s, r + t - e),
    n.lineTo(s, r + e),
    n.quadraticCurveTo(s, r, s + e, r),
    n
  );
}
function Zl(i, t, e, n) {
  let s = new pr($l(i - 0.012, t - 0.012, n), {
    depth: e - 0.012,
    bevelEnabled: !0,
    bevelThickness: 0.006,
    bevelSize: 0.006,
    bevelSegments: 3,
    curveSegments: 6,
  });
  s.translate(0, 0, -e + 0.006);
  let r = s.attributes.position,
    a = s.attributes.uv;
  for (let o = 0; o < r.count; o++)
    a.setXY(o, (r.getX(o) + i / 2) / i, (r.getY(o) + t / 2) / t);
  return s;
}
function Ar(i, t, e = 0.012) {
  let n = new mr($l(i, t, e), 5),
    s = n.attributes.position,
    r = n.attributes.uv;
  for (let a = 0; a < s.count; a++)
    r.setXY(a, (s.getX(a) + i / 2) / i, (s.getY(a) + t / 2) / t);
  return n;
}
function T0(i, t, { room: e, limit: n, max: s, min: r, font: a = "CrewName" }) {
  let o = String(t).trim().split(/\s+/).filter(Boolean),
    c = (d, f) => ((i.font = `${f}px ${a}`), i.measureText(d).width),
    l = { size: 0, lines: [o.join(" ")] },
    h = Math.min(o.length - 1, 5);
  for (let d = 0; d < 1 << h; d++) {
    let f = [o[0] || ""];
    for (let g = 1; g < o.length; g++)
      g - 1 < h && (d >> (g - 1)) & 1
        ? f.push(o[g])
        : (f[f.length - 1] += ` ${o[g]}`);
    if (f.length > 3) continue;
    let m = Math.min(s, e / Math.max(...f.map((g) => c(g, 1e3) / 1e3)), n(f));
    m > l.size + 0.5 && (l = { size: m, lines: f });
  }
  return (l.size = Math.max(r || 0, l.size)), (i.font = `${l.size}px ${a}`), l;
}
function A0({ name: i, wordmark: t, size: e = 1024 }) {
  let n = e,
    s = Math.round((e * Be) / ce),
    r = n / ce,
    a = 0.21 * r,
    o = () => {
      let v = document.createElement("canvas");
      return (v.width = n), (v.height = s), [v, v.getContext("2d")];
    },
    [c, l] = o(),
    h = 0.88 * r,
    d = (h * t.height) / t.width;
  l.drawImage(t, (n - h) / 2, 0.28 * r, h, d);
  let f = T0(l, i, {
    room: 1.9 * r,
    max: 0.56 * r,
    min: 0.18 * r,
    limit: (v) =>
      (0.75 * r) /
      (0.74 +
        (v.length - 1) * 0.92 +
        (/[gjpqy,]/.test(v[v.length - 1]) ? 0.22 : 0)),
  });
  (l.fillStyle = "#eeeae0"), (l.textBaseline = "alphabetic");
  (l.textAlign = "center");
  let m = 0.58 * r;
  f.lines.forEach((v, y) =>
    l.fillText(v, n / 2, m + f.size * (0.74 + y * 0.92))
  );
  l.textAlign = "left";
  let g = (v) => {
      let [y, L] = o();
      return (
        L.drawImage(c, 0, 0),
        (L.globalCompositeOperation = "source-in"),
        (L.fillStyle = v),
        L.fillRect(0, 0, n, s),
        y
      );
    },
    [_, p] = o();
  let lidG = p.createLinearGradient(0, 0, n, s);
  lidG.addColorStop(0, "#1c1c20");
  lidG.addColorStop(0.5, "#121215");
  lidG.addColorStop(1, "#0b0b0d");
  p.fillStyle = lidG;
  p.fillRect(0, 0, n, s);
  p.strokeStyle = "rgba(212,175,55,0.20)";
  p.lineWidth = Math.max(2, r * 0.008);
  p.strokeRect(r * 0.03, r * 0.03, n - r * 0.06, s - r * 0.06);
  let u = Math.max(1, r * 0.0032);
  (p.globalAlpha = 0.9),
    p.drawImage(g("#050506"), -u, -u),
    (p.globalAlpha = 0.55),
    p.drawImage(g("#333338"), u, u),
    (p.globalAlpha = 1),
    p.drawImage(g("#0c0c0e"), 0, 0);
  let b = (v) => {
    let y = new Qe(v);
    return (y.colorSpace = he), (y.anisotropy = 8), y;
  };
  return { map: b(_), foil: b(c) };
}
function R0() {
  // High-resolution 16:10 machined anodized aluminum laptop keyboard deck + trackpad
  let W = 1600, H = 1060;
  let i = document.createElement("canvas");
  i.width = W; i.height = H;
  let t = i.getContext("2d");

  // Unibody aluminum base gradient
  let bg = t.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, "#1b1b1f");
  bg.addColorStop(0.55, "#131316");
  bg.addColorStop(1, "#0b0b0d");
  t.fillStyle = bg;
  t.fillRect(0, 0, W, H);

  // Outer machined rim highlight
  let rr = (x, y, w, h, r) => {
    t.beginPath();
    t.moveTo(x + r, y);
    t.arcTo(x + w, y, x + w, y + h, r);
    t.arcTo(x + w, y + h, x, y + h, r);
    t.arcTo(x, y + h, x, y, r);
    t.arcTo(x, y, x + w, y, r);
    t.closePath();
  };
  t.strokeStyle = "rgba(212,175,55,0.26)";
  t.lineWidth = 3;
  rr(10, 10, W - 20, H - 20, 42);
  t.stroke();

  // Rear hinge recess strip
  t.fillStyle = "#09090b";
  rr(110, 18, W - 220, 32, 10);
  t.fill();

  // Left & right micro-perforated stereo speaker grilles
  t.fillStyle = "rgba(8,9,6,0.72)";
  for (let side of [0, 1]) {
    let sx = side === 0 ? 58 : W - 134;
    for (let gy = 136; gy < 576; gy += 14) {
      for (let gx = 0; gx < 76; gx += 12) {
        t.beginPath();
        t.arc(sx + gx, gy, 2.2, 0, Math.PI * 2);
        t.fill();
      }
    }
  }

  // Recessed dark keyboard well
  let kx = 176, ky = 108, kw = W - 352, kh = 492;
  t.fillStyle = "#08080a";
  rr(kx, ky, kw, kh, 22);
  t.fill();
  t.strokeStyle = "rgba(212,175,55,0.20)";
  t.lineWidth = 2;
  t.stroke();

  // Draw crisp 6-row laptop keyboard with subtle sage backlit halos
  let padX = 20, padY = 20, gap = 10;
  let innerW = kw - padX * 2;
  let rowHeights = [46, 68, 68, 68, 68, 72];
  let rows = [
    [1.3, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.3],
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.65],
    [1.5, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.15],
    [1.8, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.9],
    [2.3, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.45],
    [1.1, 1.1, 1.1, 1.3, 5.2, 1.3, 1.1, 1.05, 1.05, 1.05],
  ];
  let curY = ky + padY;
  rows.forEach((row, ri) => {
    let rh = rowHeights[ri];
    let totalUnits = row.reduce((a, b) => a + b, 0);
    let unitW = (innerW - gap * (row.length - 1)) / totalUnits;
    let curX = kx + padX;
    row.forEach((u, ci) => {
      let w = u * unitW;
      // Subtle backlit key halo
      t.fillStyle = "rgba(212,175,55,0.13)";
      rr(curX - 1, curY - 1, w + 2, rh + 2, 10);
      t.fill();
      // Keycap surface
      let kg = t.createLinearGradient(curX, curY, curX, curY + rh);
      kg.addColorStop(0, "#1a1a1e");
      kg.addColorStop(1, "#0e0e11");
      t.fillStyle = kg;
      rr(curX, curY, w, rh, 9);
      t.fill();
      t.strokeStyle = "rgba(238,234,224,0.13)";
      t.lineWidth = 1.2;
      t.stroke();
      // Subtle backlit key legend tick
      if (!(ri === 5 && ci === 4)) {
        t.fillStyle = "rgba(212,175,55,0.42)";
        t.fillRect(curX + w * 0.36, curY + rh * 0.44, Math.min(18, w * 0.28), 3);
      } else {
        // Spacebar tiny sage accent bar
        t.fillStyle = "rgba(212,175,55,0.26)";
        t.fillRect(curX + w * 0.42, curY + rh * 0.72, w * 0.16, 2.5);
      }
      curX += w + gap;
    });
    curY += rh + 12;
  });

  // Large centered glass haptic trackpad
  let tw = 560, th = 310;
  let tx = (W - tw) / 2, ty = 656;
  let tg = t.createLinearGradient(tx, ty, tx + tw, ty + th);
  tg.addColorStop(0, "#1b1b1f");
  tg.addColorStop(0.5, "#141417");
  tg.addColorStop(1, "#0d0d10");
  t.fillStyle = tg;
  rr(tx, ty, tw, th, 24);
  t.fill();
  t.strokeStyle = "rgba(212,175,55,0.34)";
  t.lineWidth = 2;
  t.stroke();

  // Subtle laser-etched INSYRAA watermark on palm rest corner
  t.font = "600 18px system-ui, Segoe UI, sans-serif";
  t.fillStyle = "rgba(212,175,55,0.34)";
  t.textAlign = "right";
  t.fillText("INSYRAA · PRO STUDIO", W - 72, H - 56);

  // Subtle front thumb-scoop notch
  t.fillStyle = "#09090b";
  rr((W - 220) / 2, H - 24, 220, 26, 12);
  t.fill();

  let n = new Qe(i);
  return (n.colorSpace = he), (n.anisotropy = 8), n;
}
function C0(i) {
  let W = i > 0.6 ? 1536 : 1024;
  let H = Math.round((W * Be) / ce);
  let e = document.createElement("canvas");
  e.width = W; e.height = H;
  let n = e.getContext("2d");

  // Glossy black glass display bezel
  n.fillStyle = "#060608";
  n.fillRect(0, 0, W, H);

  // Subtle outer aluminum lip
  let bx = Math.round(W * 0.03), by = Math.round(H * 0.055), bw = W - bx * 2, bh = H - Math.round(H * 0.13);

  // Glowing OLED screen backdrop
  let bg = n.createLinearGradient(bx, by, bx + bw, by + bh);
  bg.addColorStop(0, "#151518");
  bg.addColorStop(0.55, "#0e0e11");
  bg.addColorStop(1, "#09090b");
  n.fillStyle = bg;
  n.fillRect(bx, by, bw, bh);

  // Soft radial sage & warm bronze display glows
  let glow = (gx, gy, gr, col, a) => {
    let rg = n.createRadialGradient(gx, gy, 0, gx, gy, gr);
    rg.addColorStop(0, `rgba(${col},${a})`);
    rg.addColorStop(1, `rgba(${col},0)`);
    n.fillStyle = rg;
    n.fillRect(bx, by, bw, bh);
  };
  glow(bx + bw * 0.85, by + bh * 0.18, W * 0.45, "212,175,55", 0.22);
  glow(bx + bw * 0.15, by + bh * 0.82, W * 0.4, "184,146,46", 0.16);
  glow(bx + bw * 0.5, by + bh * 0.5, W * 0.55, "240,214,126", 0.08);

  // Precision subtle dot/grid lines
  n.strokeStyle = "rgba(212,175,55,0.07)";
  n.lineWidth = 1;
  let step = Math.round(W / 24);
  for (let x = bx; x <= bx + bw; x += step) {
    n.beginPath(); n.moveTo(x, by); n.lineTo(x, by + bh); n.stroke();
  }
  for (let y = by; y <= by + bh; y += step) {
    n.beginPath(); n.moveTo(bx, y); n.lineTo(bx + bw, y); n.stroke();
  }

  // Subtle webcam notch dot at top bezel center
  n.fillStyle = "#171914";
  n.beginPath();
  n.arc(W / 2, by * 0.52, Math.max(4, W * 0.0045), 0, Math.PI * 2);
  n.fill();
  n.fillStyle = "#e5c358";
  n.beginPath();
  n.arc(W / 2 + W * 0.012, by * 0.52, Math.max(2, W * 0.002), 0, Math.PI * 2);
  n.fill();

  // Top minimal status bar inside OLED screen
  let barY = by + H * 0.055;
  n.fillStyle = "#b8922e"; n.beginPath(); n.arc(bx + W * 0.032, barY, W * 0.0048, 0, Math.PI * 2); n.fill();
  n.fillStyle = "#d4af37"; n.beginPath(); n.arc(bx + W * 0.048, barY, W * 0.0048, 0, Math.PI * 2); n.fill();
  n.fillStyle = "#7a5d14"; n.beginPath(); n.arc(bx + W * 0.064, barY, W * 0.0048, 0, Math.PI * 2); n.fill();
  n.textBaseline = "middle";
  n.font = `600 ${Math.round(W * 0.0155)}px system-ui, Segoe UI, sans-serif`;
  n.fillStyle = "rgba(238,234,224,0.68)";
  n.textAlign = "center";
  n.fillText("insyraa.com  ·  independent tech studio", W / 2, barY);
  n.textAlign = "right";
  n.fillStyle = "rgba(229,195,88,0.82)";
  n.fillText("EST. 2026", bx + bw - W * 0.028, barY);

  // Main display headline: "We build what's next."
  n.textAlign = "center";
  n.textBaseline = "alphabetic";
  n.fillStyle = "#f4f1e8";
  n.font = `${Math.round(W * 0.095)}px CrewName`;
  n.fillText("We build", W / 2, by + bh * 0.44);
  n.fillStyle = "#d4af37";
  n.fillText("what’s next.", W / 2, by + bh * 0.64);

  // Subtle capability line at bottom of screen
  n.font = `500 ${Math.round(W * 0.02)}px system-ui, Segoe UI, sans-serif`;
  n.fillStyle = "rgba(212,175,55,0.92)";
  n.fillText("SOFTWARE   ·   PRODUCT DESIGN   ·   AI AUTOMATION", W / 2, by + bh * 0.80);

  // Thin screen border
  n.strokeStyle = "rgba(212,175,55,0.26)";
  n.lineWidth = 2;
  n.strokeRect(bx, by, bw, bh);

  // Subtle bottom bezel INSYRAA wordmark
  n.fillStyle = "rgba(212,175,55,0.52)";
  n.font = `600 ${Math.round(W * 0.014)}px system-ui, Segoe UI, sans-serif`;
  n.textAlign = "center";
  n.textBaseline = "middle";
  n.fillText("I N S Y R A A", W / 2, by + bh + (H - (by + bh)) * 0.5);

  let r = new Qe(e);
  return (r.colorSpace = he), (r.anisotropy = 8), r;
}
function I0(i, t, e) {
  let n = new kn({
    map: i,
    transparent: !0,
    metalness: 1,
    roughness: 0.3,
    envMap: t,
    envMapIntensity: 1.5,
    normalMap: e,
    normalScale: new et(0.15, 0.15),
    depthWrite: !1,
    alphaTest: 0.02,
    polygonOffset: !0,
    polygonOffsetFactor: -2,
  });
  return (
    (n.userData.glint = { value: -2 }),
    (n.userData.gain = { value: 1 }),
    (n.onBeforeCompile = (s) => {
      (s.uniforms.uGlint = n.userData.glint),
        (s.uniforms.uGain = n.userData.gain),
        (s.fragmentShader = s.fragmentShader
          .replace(
            "#include <common>",
            `#include <common>
uniform float uGlint; uniform float uGain;`
          )
          .replace(
            "#include <opaque_fragment>",
            `float gl0 = vMapUv.x * 0.82 - vMapUv.y * 0.57 - uGlint; outgoingLight = outgoingLight * 0.62 + diffuseColor.rgb * (exp(-gl0 * gl0 * 70.0) * 0.9 * uGain + 0.29);
#include <opaque_fragment>`
          ));
    }),
    n
  );
}
function P0(i, t) {
  let e = new kn({
    color: 11763525,
    roughness: 0.5,
    metalness: 0,
    side: Ne,
    vertexColors: !0,
    envMap: i,
    envMapIntensity: 0.55,
    normalMap: t,
    normalScale: new et(0.16, 0.16),
  });
  return (
    (e.onBeforeCompile = (n) => {
      (n.vertexShader = n.vertexShader
        .replace(
          "#include <common>",
          `#include <common>
varying vec3 vP;`
        )
        .replace(
          "#include <project_vertex>",
          `#include <project_vertex>
vP = mvPosition.xyz;`
        )),
        (n.fragmentShader = n.fragmentShader
          .replace(
            "#include <common>",
            `#include <common>
varying vec3 vP;`
          )
          .replace(
            "#include <opaque_fragment>",
            `
        vec3 dx = dFdx(vP), dy = dFdy(vP); vec2 du = vec2(dFdx(vNormalMapUv.y), dFdy(vNormalMapUv.y)); vec2 dq = vec2(dFdx(vNormalMapUv.x), dFdy(vNormalMapUv.x));
        vec3 Tn = dx * dq.y - dy * dq.x; Tn = normalize(Tn - normal * dot(Tn, normal) + 1e-6); vec3 Vv = normalize(-vP);
        vec3 k1 = normalize((viewMatrix * vec4(-2.6, 3.6, 6.2, 0.0)).xyz), k2 = normalize((viewMatrix * vec4(4.6, -1.0, 3.4, 0.0)).xyz);
        vec3 h1 = normalize(k1 + Vv), h2 = normalize(k2 + Vv); float s1 = dot(Tn, h1), s2 = dot(Tn, h2); float ao = vColor.r;
        float a1 = pow(max(0.0, 1.0 - s1 * s1), 26.0) * smoothstep(-0.1, 0.75, dot(normal, k1)); float a2 = pow(max(0.0, 1.0 - s2 * s2), 40.0) * smoothstep(0.0, 0.7, dot(normal, k2));
        outgoingLight *= 0.86; outgoingLight += (vec3(0.96, 0.72, 0.42) * a1 * 0.42 + vec3(1.0, 0.89, 0.68) * pow(a1, 6.0) * 0.16 + vec3(0.84, 0.62, 0.34) * a2 * 0.22) * ao * ao;
        #include <opaque_fragment>`
          ));
    }),
    e
  );
}
var Jl = class {
  constructor({ renderer: t, name: e, wordmark: n, quality: s = 1 }) {
    this.renderer = t;
    let r = (this.scene = new zn());
    (this.quality = s),
      (r.environment = this.env = ql(t)),
      (r.environmentIntensity = 0.62),
      (this.camera = new me(26, 1, 0.1, 60));
    let a = (this.key = new fs(16775924, 1.9));
    a.position.set(-2.6, 3.6, 6.2),
      (a.castShadow = !0),
      a.shadow.mapSize.setScalar(1024),
      Object.assign(a.shadow.camera, {
        left: -2.6,
        right: 2.6,
        top: 2.6,
        bottom: -2.9,
        near: 1,
        far: 14,
      }),
      (a.shadow.radius = 4),
      (a.shadow.bias = -6e-4),
      (a.shadow.normalBias = 0.012),
      (a.shadow.intensity = 0.82),
      r.add(a, a.target);
    let o = new fs(15921151, 0.4);
    o.position.set(5, -2.4, 3), r.add(o);
    let l = (this.grain = Gi(br(256, 7), 256, 1.5)).clone();
    l.repeat.set(8.5, 11.8), (l.needsUpdate = !0), (this.g2 = l);
    let h = A0({ name: e, wordmark: n, size: s > 0.6 ? 1536 : 1024 }),
      d = ($) =>
        new kn({
          roughness: 0.86,
          normalMap: l,
          normalScale: new et(0.21, 0.21),
          ...$,
        });
    this.cover = d({ map: h.map, roughness: 0.62 });
    let f = Gi(this.ripple(), 128, 5);
    f.repeat.set(1, 1.4), (this.foil = I0(h.foil, this.env, f));
    let m = d({ color: 1315863, metalness: 0.62, roughness: 0.34 }),
      aluEdge = new kn({ color: 0x26262a, metalness: 0.78, roughness: 0.28, envMap: this.env, envMapIntensity: 1.15 }),
      _ = (this.folder = new Oe());
    r.add(_);

    // Lower unibody aluminum laptop base deck
    let p = new Qt(Zl(ce, Be, ci, 0.09), [aluEdge, m]);
    p.position.z = -We;
    p.castShadow = p.receiveShadow = !0;
    _.add(p);

    // Machined keyboard deck & trackpad top face
    let y = (this.cert = new Qt(Ar(ce - 0.04, Be - 0.04, 0.08), new kn({
      map: R0(),
      metalness: 0.42,
      roughness: 0.44,
      envMap: this.env,
      envMapIntensity: 0.85,
    })));
    y.position.set(0, 0, -We + 0.002);
    y.castShadow = y.receiveShadow = !0;
    _.add(y);

    // Cylindrical dark-titanium rear hinge barrel connecting base and lid
    let hingeBar = new Qt(new Bn(ce * 0.82, 0.075, 0.075), aluEdge);
    hingeBar.position.set(0, Be / 2 - 0.025, -We * 0.5);
    hingeBar.castShadow = !0;
    _.add(hingeBar);

    // Dummy invisible references to preserve disposal/API expectations
    this.pages = hingeBar;

    // Personalize slip (subtle cream card resting neatly centered when revealed via HTML overlay)
    this.slipW = 1.62;
    this.slipH = 1.8;
    let L = (this.slip = new Qt(
      new He(1, 1),
      new kn({
        color: 16315886,
        emissive: 4409418,
        roughness: 0.95,
        transparent: !0,
        opacity: 0,
      })
    ));
    L.position.set(0, 0, 0.02);
    L.visible = !1;
    _.add(L);

    // Top-rear laptop LID hinge (rotates around +X to lift front edge UP like a real laptop!)
    let A = (this.hinge = new Oe());
    A.position.set(0, Be / 2, 0);
    _.add(A);

    // Aluminum laptop lid shell
    let R = (this.front = new Qt(Zl(ce, Be, We, 0.09), [this.cover, aluEdge]));
    R.position.set(0, -Be / 2, 0);
    R.castShadow = R.receiveShadow = !0;
    A.add(R);

    // Silver-foil INSYRAA emblem on lid exterior
    let N = new Qt(Ar(ce, Be, 0.09), this.foil);
    N.position.set(0, -Be / 2, 0.0014);
    N.receiveShadow = !0;
    A.add(N);

    // Glowing OLED display screen on the inside of the laptop lid
    let screenTex = C0(s);
    let E = new Qt(
      Ar(ce - 0.04, Be - 0.04, 0.08),
      new kn({
        map: screenTex,
        emissive: 0xffffff,
        emissiveMap: screenTex,
        emissiveIntensity: 0.78,
        roughness: 0.14,
        metalness: 0.25,
        envMap: this.env,
        envMapIntensity: 0.9,
      })
    );
    E.position.set(0, -Be / 2, -We - 0.002);
    // Rotate around X by PI so the screen faces the viewer right-side-up when opened!
    E.rotation.x = Math.PI;
    E.receiveShadow = !0;
    this.screenMesh = E;
    A.add(E);

    let S = (this.desk = new Qt(new He(1, 1), new gr({ opacity: 0.62 })));
    (S.position.z = -We * 2 - ci - 0.004),
      (S.receiveShadow = !0),
      (S.position.y = -0.35),
      S.scale.set(4.8, 3.8, 1),
      r.add(S);
    let C = (this.under = wr(ce, Be, 0.34, 0.05, 0.85));
    C.position.set(0.03, -0.06, S.position.z + 0.002), r.add(C);
    let q = (this.satin = P0(this.env, this.weave()));
    (this.bow = new Tr(q, {
      half: 0.145,
      box: { w: ce, h: Be },
      at: Se.clone(),
    })),
      r.add(this.bow.g);
    let z = (this.sb = wr(ce, 0.28, 0.05, 0.02, 0.48));
    z.position.set(0, Se.y - 0.012, 0.0022), r.add(z);
    let H = (this.sk = wr(1.66, 0.48, 0.08, 0.06, 0.56));
    H.position.set(Se.x, Se.y - 0.02, 0.003),
      r.add(H),
      (this.pull = 0),
      (this.shown = 0),
      (this.tip = this.bow.rest.clone()),
      (this.tipTo = this.tip.clone()),
      (this.tilt = new et()),
      (this.tiltTo = new et()),
      (this.t = 0),
      (this.opened = 0),
      (this.dive = 0),
      (this.state = "tied");
  }
  ripple() {
    let e = new Float32Array(16384),
      n = (Math.PI * 2) / 128;
    for (let s = 0; s < 128; s++)
      for (let r = 0; r < 128; r++)
        e[s * 128 + r] =
          0.55 * Math.sin(n * (r + 2 * s) + 1) +
          0.35 * Math.sin(n * (3 * r - s) + 2.2) +
          0.22 * Math.sin(n * (2 * r + 5 * s)) +
          0.1 * Math.sin(n * (7 * r + 3 * s) + 0.7);
    return e;
  }
  weave() {
    let e = new Float32Array(4096);
    for (let s = 0; s < 64; s++)
      for (let r = 0; r < 64; r++)
        e[s * 64 + r] =
          0.5 * Math.sin(r * 2.1) +
          0.2 * Math.sin(r * 0.7) +
          (r < 4 || r > 59 ? 0.7 * Math.sin((s * Math.PI * 2 * 14) / 64) : 0);
    let n = Gi(e, 64, 0.5);
    return n.repeat.set(1, 1), n;
  }
  setSlip(t, e) {
    if (
      ((this.slipH = Math.min(2.86, this.slipW * t)),
      this.slip.scale.set(this.slipW, this.slipH, 1),
      !e)
    )
      return;
    let n = this.slip.material,
      s = new Qe(e);
    (s.colorSpace = he),
      (s.anisotropy = 8),
      (n.map = n.emissiveMap = s),
      n.color.setRGB(0.93, 1, 1.08),
      n.emissive.set(5659745),
      (n.needsUpdate = !0);
  }
  dispose() {
    this.scene.traverse((t) => {
      t.geometry && t.geometry.dispose();
      let e = t.material
        ? Array.isArray(t.material)
          ? t.material
          : [t.material]
        : [];
      for (let n of e) {
        for (let s of ["map", "normalMap"]) n[s] && n[s].dispose();
        n.dispose();
      }
    }),
      this.env.dispose(),
      this.key.shadow.map && this.key.shadow.map.dispose();
  }
  resize(t, e) {
    (this.vw = t),
      (this.vh = e),
      (this.camera.aspect = t / e),
      (this.wide = t / e > 0.95);
    let n = (this.camera.fov * Math.PI) / 180;
    this.short = Wi((800 - e) / 170);
    let s =
        Be /
        (this.wide ? 0.50 : 0.46 - 0.04 * this.short) /
        2 /
        Math.tan(n / 2),
      r = ce / (this.wide ? 0.44 : 0.88) / 2 / Math.tan(n / 2) / (t / e);
    (this.dist = Math.max(s, r)),
      this.camera.updateProjectionMatrix(),
      this.place();
  }
  place() {
    let { camera: t, wide: e } = this,
      n = this.dist,
      s = $o(Wi(this.opened)),
      r = $o(Wi(this.dive)),
      a = this.tilt.y,
      o = this.tilt.x,
      // Tilt camera down more nicely as laptop opens so both glowing display & keyboard deck read clearly!
      c = 0.24 + s * 0.24,
      l = this.film || { x: 0, y: 0, z: 1 },
      h = 2 * n * Math.tan((this.camera.fov * Math.PI) / 360) * t.aspect,
      // Closed: laptop sits on right beside hero text; Open: centers majestically so the welcome app opens INSIDE the OLED screen!
      d = (e ? -h * 0.19 * (1 - s) : 0) + l.x,
      f =
        n *
        l.z *
        (1 + (1 - E0(Wi(this.shown))) * 0.28) *
        (e ? 1 + 0.10 * s : 1 + 0.20 * s) *
        (1 - r * 0.62),
      m = (e ? -0.14 * (1 - s) + 0.68 * s : 0.05 + 0.56 * s) + l.y;
    t.position.set(
      d + o * 0.55,
      m - Math.sin(c) * f * (1 - r * 0.5) + a * 0.5,
      Math.cos(c) * f
    ),
      t.up.set(0, 1, 0),
      t.lookAt(d + o * 0.05, m + 0.44 * s, 0.12 * s);
  }
  toTable(t, e, n = 0.12) {
    let s = new I((t / this.vw) * 2 - 1, -(e / this.vh) * 2 + 1, 0.5)
        .unproject(this.camera)
        .sub(this.camera.position)
        .normalize(),
      r = (n - this.camera.position.z) / s.z;
    return this.camera.position.clone().addScaledVector(s, r);
  }
  toScreen(t) {
    let e = t.clone().project(this.camera);
    return { x: ((e.x + 1) / 2) * this.vw, y: ((1 - e.y) / 2) * this.vh };
  }
  hold(t) {
    let e = this.bow.rest,
      n = Math.max(
        0,
        Math.hypot(t.x - Se.x, t.y - Se.y) - Math.hypot(e.x - Se.x, e.y - Se.y)
      );
    this.pull = Wi(n / 1.15);
    let s = 3.35,
      r = Math.hypot(t.x - Se.x, t.y - Se.y),
      a = r > s ? s / r : 1;
    return (
      this.tipTo.set(
        Se.x + (t.x - Se.x) * a,
        Math.min(-1.5, Se.y + (t.y - Se.y) * a),
        0.16
      ),
      this.pull
    );
  }
  letGo() {
    (this.pull = 0), this.tipTo.copy(this.bow.rest);
  }
  release() {
    if (this.state !== "tied") return;
    this.state = "loose";
    let t = this.tip,
      e = new I(t.x - Se.x, t.y - Se.y, 0).normalize(),
      n = ce / 2,
      s = Be / 2,
      r = -We * 2 - ci + 0.004;
    this.bow.release(e, (a) => {
      if (this.opened > 0.02) return r;
      let o = Math.max(Math.abs(a.x) - n, Math.abs(a.y) - s);
      if (o < 0) return 0.022;
      let c = Math.min(0.2, this.bow.t * 1.6);
      if (o >= c) return r;
      let l = o / c;
      return 0.022 + (r - 0.022) * l * l * (3 - 2 * l);
    });
  }
  update(t) {
    this.t += t;
    let e = 1 - Math.exp(-t * 7);
    if (
      ((this.tilt.x += (this.tiltTo.x - this.tilt.x) * e),
      (this.tilt.y += (this.tiltTo.y - this.tilt.y) * e),
      this.state === "tied")
    ) {
      let s = 1 - Math.exp(-t * 16);
      this.tip.lerp(this.tipTo, s),
        (this.p = (this.p || 0) + (this.pull - (this.p || 0)) * s);
      let r = this.nudge ? Math.max(0, Math.sin(this.t * 2.1)) ** 6 * 0.13 : 0,
        a = this.tip.clone();
      (a.y -= r * (1 - this.p)), this.bow.pose(this.p, a, this.t);
    } else
      this.bow.loose &&
        ((this.falling = this.bow.step(t)),
        (this.sb.material.opacity = Math.max(0, 1 - this.bow.t * 5)),
        (this.sk.material.opacity = Math.max(0, 1 - this.bow.t * 6)));
    (this.hinge.rotation.x = -$o(Wi(this.opened)) * 2.48),
      (this.opened > 0 || this.bow.loose) &&
        ((this.desk.position.y = 0), this.desk.scale.set(14, 14, 1)),
      this.place(),
      (this.beat = (this.beat || 0) + 1);
    let n =
      this.state !== "tied"
        ? this.bow.t < 3 || (this.opened > 0 && this.opened < 1)
        : this.pull > 0 || this.p > 0.002;
    this.renderer.shadowMap.needsUpdate =
      n || this.beat < 4 || (this.state === "tied" && this.beat % 3 === 0);
  }
  render() {
    this.renderer.render(this.scene, this.camera);
  }
};
var li = (i, t = 0, e = 1) => Math.min(e, Math.max(t, i)),
  fe = (i) => (i < 0.5 ? 4 * i * i * i : 1 - Math.pow(-2 * i + 2, 3) / 2),
  Ko = (i) => 1 - Math.pow(1 - i, 3),
  L0 = (i) => 1 - Math.pow(1 - i, 5),
  D0 = (i) => 1 + (1.9 + 1) * Math.pow(i - 1, 3) + 1.9 * Math.pow(i - 1, 2),
  Rr = (i) => (i - bn / 2) / 100,
  Cr = (i) => (Hn / 2 - i) / 100,
  jl = {
    head: [88, 60, 460, 64],
    title: [88, 164, 700, 48],
    proudly: [88, 220, 240, 32],
    as: [88, 404, 320, 36],
    role: [88, 440, 700, 76],
    at: [88, 516, 800, 72],
    signLine: [88, 702, 364, 54],
    date: [476, 660, 204, 96],
    id: [696, 660, 252, 96],
    pill: [1296, 60, 244, 100],
    rewards: [1008, 604, 440, 172],
    bar: [52, 776, 1496, 204],
    foot: [60, 940, 1e3, 28],
  },
  gs = Object.keys(jl),
  U0 =
    "varying vec2 vUv; varying vec3 vW; varying vec3 vV; void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vec4 v = viewMatrix * w; vV = v.xyz; gl_Position = projectionMatrix * v; }",
  _s = `
  precision highp float; varying vec2 vUv; varying vec3 vW; varying vec3 vV;
  uniform float uMacro; uniform vec2 uTilt; uniform float uTime; uniform vec3 uFocus; uniform float uFade;
  float sq(float x){ return x * x; }
  float cover(float d, float hw, float fw){ return clamp((min(d + fw * 0.5, hw) - max(d - fw * 0.5, -hw)) / fw, 0.0, 1.0); }
  float blurBias(){ return uFocus.y * smoothstep(0.0, 1.0, (abs(-vV.z - uFocus.x) - uFocus.z) / uFocus.x * 2.7) * uMacro; }`,
  N0 = `${_s}
  uniform sampler2D uInk; uniform sampler2D uIds; uniform sampler2D uGrain; uniform vec4 uReg[16]; uniform float uFrame; uniform vec2 uRose; uniform vec4 uHot[5]; uniform vec3 uHotC[5]; uniform vec3 uKey; uniform vec4 uRing; uniform float uGlow;
  float box(vec2 p, vec2 c, vec2 h, float r){ vec2 q = abs(p - c) - h + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
  vec3 glow(vec3 c, vec2 p, vec2 o, vec2 r, vec3 k, float a){ return mix(c, k, a * max(0.0, 1.0 - length((p - o) / r) / 0.7)); }
  void main(){
    vec2 p = vec2(vUv.x * 1600.0, (1.0 - vUv.y) * 1000.0); float fw = length(fwidth(p)) * 0.7071; float bias = blurBias(); float soft = fw * (1.0 + (exp2(bias) - 1.0) * 1.2);
    vec3 c = vec3(11.0, 11.0, 13.0) / 255.0;
    c = glow(c, p, vec2(1600.0, 1000.0), vec2(672.0, 520.0), vec3(212.0, 175.0, 55.0) / 255.0, 0.20 * uGlow); c = glow(c, p, vec2(96.0, 0.0), vec2(768.0, 600.0), vec3(240.0, 214.0, 126.0) / 255.0, 0.12); c = glow(c, p, vec2(1280.0, 380.0), vec2(928.0, 720.0), vec3(168.0, 132.0, 36.0) / 255.0, 0.26);
    // paper, felt under a raking light when the camera is close
    vec3 g = texture2D(uGrain, p / 92.0, bias * 0.7).xyz * 2.0 - 1.0; vec3 N = normalize(vec3(g.xy * 0.55, 1.0)); vec3 V = normalize(cameraPosition - vW);
    if (uMacro > 0.001) {
      vec3 L = normalize(uKey - vW); float d = max(dot(N, L), 0.0); float s = pow(max(dot(N, normalize(L + V)), 0.0), 22.0); float pool = exp(-dot(vW.xy - uKey.xy * 0.55, vW.xy - uKey.xy * 0.55) * 0.045);
      c = mix(c, c * (0.45 + 0.95 * d * pool) + vec3(0.60, 0.70, 0.78) * s * 0.075 * pool, uMacro);
    }
    for (int i = 0; i < 5; i++) if (uHot[i].z > 0.002) { vec2 q = vW.xy - uHot[i].xy; float r2 = dot(q, q) / sq(uHot[i].w); float dl = max(dot(N, normalize(vec3(-q, uHot[i].w * 0.55))), 0.0); c += uHotC[i] * uHot[i].z * dl / (1.0 + r2 * 7.0) * exp(-r2 * 1.6); }
    if (uRing.z > 0.002) { float r = length(vW.xy - uRing.xy); c += vec3(0.75, 0.82, 0.95) * uRing.z * exp(-sq((r - uRing.w) / (0.16 + uRing.w * 0.10))) * (0.35 + max(dot(N, normalize(vec3(uRing.xy - vW.xy, 0.7))), 0.0)); }
    // the double frame draws itself from the top left corner both ways round
    float o = (p.x - 22.0 + p.y - 22.0) / 2512.0; float on = step(o, uFrame); float head = exp(-sq((o - uFrame) / 0.02)) * step(0.001, uFrame) * step(uFrame, 1.02);
    vec3 fc = vec3(212.0, 175.0, 55.0) / 255.0; float e1 = cover(box(p, vec2(800.0, 500.0), vec2(778.0, 478.0), 18.0), 0.75, soft); float e2 = cover(box(p, vec2(800.0, 500.0), vec2(768.0, 468.0), 12.0), 0.5, soft);
    c = mix(c, fc, e1 * 0.38 * on); c = mix(c, fc, e2 * 0.18 * on); c += vec3(1.0) * (e1 + e2 * 0.6) * head * 0.9;
    // four little stars on its corners
    vec2 sc = vec2(p.x < 800.0 ? 22.2 : 1578.2, p.y < 500.0 ? 22.2 : 978.2); vec2 sp = abs(p - sc) / 7.2; float st = pow(max(sp.x, 1e-4), 0.55) + pow(max(sp.y, 1e-4), 0.55); float so = (sc.x - 22.0 + sc.y - 22.0) / 2512.0; c = mix(c, fc, smoothstep(1.0 + soft * 0.14, 1.0 - soft * 0.14, st) * smoothstep(so - 0.01, so + 0.03, uFrame));
    // the fine line rosette: circles that ripple into lace
    vec2 q = p - vec2(1250.0, 360.0); float r = length(q);
    if (uRose.x > 0.0 && r > 120.0 && r < 290.0) { float th = atan(q.y, q.x); float lace = 0.0; float hue = 0.0;
      float fi = clamp(floor((262.0 - r) / 36.0 + 0.5), 0.0, 3.0); vec3 k = vec3(262.0 - 36.0 * fi, 12.0 - fi, 40.0 - 6.0 * fi); // the rings never overlap, so only the nearest one matters here
      if (abs(r - k.x) < k.y + 6.0 + soft) { float shown = clamp(uRose.x * 1.5 - (3.0 - fi) * 0.12, 0.0, 1.0); float a01 = fract(th / 6.2831853 + 0.25 + fi * 0.17); float vis = smoothstep(shown, shown - 0.03, a01) + step(0.999, shown);
        float wv = k.y * uRose.y * sin(k.z * th); float sl = sqrt(1.0 + sq(k.y * uRose.y * k.z * cos(k.z * th) / r)); lace = (cover((r - k.x - wv) / sl, 0.5, soft) + cover((r - k.x + wv) / sl, 0.5, soft)) * min(1.0, vis); hue = exp(-sq((a01 - shown) / 0.05)) * step(shown, 0.998); }
      c += (fc - c) * min(lace, 1.6) * 0.16; c += fc * lace * hue * 0.7; }
    // everything printed, each part wiped in by its own progress
    vec4 ink = texture2D(uInk, vUv, bias); int id = int(texture2D(uIds, vUv).r * 255.0 + 0.5); float k = 1.0; float edge = 0.0;
    if (id > 0) { vec4 R = uReg[id]; float ord = (p.x - R.x) / R.y; k = 1.0 - smoothstep(R.z - R.w, R.z, ord); edge = k * smoothstep(R.z - R.w * 3.0, R.z, ord) * smoothstep(1.0 + R.w, 1.0 + R.w * 0.3, R.z); }
    ink *= k; c = c * (1.0 - ink.a) + ink.rgb * (1.0 + edge * 1.6);
    gl_FragColor = vec4(c * uFade, 1.0);
  }`,
  F0 = `${_s}
  uniform sampler2D uMask; uniform sampler2D uCell; uniform sampler2D uGrain; uniform float uBorn[48]; uniform vec4 uBox; uniform vec2 uLine; uniform vec2 uTexel; uniform float uSweep;
  vec3 silver(float y){ return y < 0.45 ? mix(vec3(1.0, 0.98, 0.92), vec3(244.0, 232.0, 190.0) / 255.0, y / 0.45) : mix(vec3(244.0, 232.0, 190.0) / 255.0, vec3(212.0, 175.0, 55.0) / 255.0, (y - 0.45) / 0.55); }
  void main(){
    float bias = blurBias(); float m = texture2D(uMask, vUv, bias).r; int i = int(texture2D(uCell, vUv).r * 255.0 + 0.5); float age = uTime - uBorn[i]; if (age < 0.0) discard;
    vec2 p = vec2(uBox.x + vUv.x * uBox.z, uBox.y + (1.0 - vUv.y) * uBox.w); float y = clamp((p.y - uLine.x) / uLine.y, 0.0, 1.0);
    float w = max(fwidth(m) * 0.75, 0.02); float a = mix(m, smoothstep(0.5 - w, 0.5 + w, m), uMacro * (1.0 - clamp(bias, 0.0, 1.0))); if (a < 0.004) discard;
    vec3 flat_ = silver(y); vec3 c = flat_;
    vec3 V = normalize(cameraPosition - vW); vec2 e = uTexel * 2.2; vec2 gr = vec2(texture2D(uMask, vUv + vec2(e.x, 0.0), bias).r - texture2D(uMask, vUv - vec2(e.x, 0.0), bias).r, texture2D(uMask, vUv + vec2(0.0, e.y), bias).r - texture2D(uMask, vUv - vec2(0.0, e.y), bias).r);
    if (uMacro > 0.001) { // pressed silver: long soft reflections, a lit upper edge and a dark lower one
      float w1 = 0.5 + 0.5 * sin(p.x * 0.0125 - p.y * 0.021 + cameraPosition.x * 0.9 + cameraPosition.y * 0.6); float w2 = 0.5 + 0.5 * sin(p.x * 0.031 + p.y * 0.012 - cameraPosition.x * 1.7);
      float t = clamp(1.02 - 0.62 * smoothstep(0.05, 1.0, y) - 0.34 * w1 * (0.6 + 0.4 * w2), 0.0, 1.0); vec3 metal = mix(vec3(0.335, 0.385, 0.415), vec3(0.955, 0.975, 0.985), t);
      float bar = exp(-sq((V.x * 1.6 + vW.x * 0.22 - vW.y * 0.16 + 0.10) / 0.20)); metal += bar * 0.30 * (0.4 + 0.6 * t); metal += clamp(dot(gr, vec2(-0.55, 0.85)) * -0.62, -0.34, 0.5);
      c = mix(c, metal, uMacro);
    }
    float sw = exp(-sq((p.x - p.y * 0.35 - uSweep) / 46.0)); c += sw * 0.55; c += exp(-sq((p.x - p.y * 0.35 - (uBox.x + uBox.z * (0.5 + uTilt.x * 1.5))) / 80.0)) * 0.35 * clamp(length(uTilt) * 4.0, 0.0, 1.0);
    // fresh from the press it is still hot
    float hot = exp(-age * 5.2); float ember = exp(-age * 2.1); vec3 heat = mix(vec3(1.0, 0.36, 0.20), vec3(1.0, 0.93, 0.86), hot); c = mix(c, heat, clamp(hot * 1.15 + ember * 0.32, 0.0, 1.0)); c += heat * hot * 0.5;
    gl_FragColor = vec4(c * uFade, 1.0) * a;
  }`,
  O0 = `${_s}
  uniform sampler2D uMask; uniform float uPen;
  void main(){ vec4 t = texture2D(uMask, vUv, blurBias()); float k = smoothstep(uPen + 0.004, uPen - 0.012, t.r) * step(0.001, uPen); float a = t.g * k; if (a < 0.004) discard; float wet = smoothstep(uPen - 0.16, uPen, t.r) * step(uPen, 1.0);
    vec3 c = vec3(238.0, 234.0, 224.0) / 255.0; c = mix(c, vec3(1.0), wet * 0.8); gl_FragColor = vec4(c * uFade, 1.0) * a; }`,
  Ir = `${_s}
  uniform sampler2D uMap; uniform vec4 uClip; uniform float uKind; uniform float uSheen; uniform float uLit;
  void main(){ vec4 t = texture2D(uMap, vUv, blurBias()); t *= smoothstep(uClip.x, uClip.x + 0.004, vUv.x) * smoothstep(1.0 - uClip.y - 0.006, 1.0 - uClip.y, vUv.y); if (t.a < 0.003) discard; vec3 V = normalize(cameraPosition - vW);
    if (uKind > 0.5 && uKind < 1.5) { // the crew card: the band of light runs across it as it turns
      vec2 p = vec2(vUv.x * 500.0, (1.0 - vUv.y) * 316.0) - vec2(250.0, 158.0); float s = dot(p, vec2(0.92718, 0.37461)) / 581.97 + 0.5 - uSheen; float w = s < 0.41 ? mix(0.0, 0.08, clamp((s - 0.32) / 0.09, 0.0, 1.0)) : s < 0.48 ? mix(0.08, 0.26, (s - 0.41) / 0.07) : s < 0.56 ? mix(0.26, 0.08, (s - 0.48) / 0.08) : mix(0.08, 0.0, clamp((s - 0.56) / 0.10, 0.0, 1.0));
      w *= 1.0 + uLit * 1.4; t.rgb = mix(t.rgb, vec3(t.a), w); t.rgb += t.a * uLit * 0.05; }
    if (uKind > 1.5) { vec2 q = (vUv - vec2(0.5, 1.0 - 90.0 / 214.0)) * vec2(180.0, 214.0); float r = length(q); float ang = atan(q.y, q.x); float ring = smoothstep(41.0, 43.0, r) * smoothstep(82.0, 72.0, r); float f = pow(0.5 + 0.5 * cos(2.0 * (ang - uSheen * 6.2831)), 14.0); t.rgb += t.a * ring * f * uLit * 0.55; }
    gl_FragColor = vec4(t.rgb * uFade, t.a); }`,
  Kl = `${_s} uniform float uDark; uniform vec4 uShape; void main(){ vec2 p = (vUv - 0.5) * uShape.xy; vec2 q = abs(p) - uShape.xy * 0.5 + uShape.z + uShape.w; float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uShape.w; float v = clamp(0.5 - d / (uShape.z * 1.7), 0.0, 1.0); gl_FragColor = vec4(0.0, 0.0, 0.0, uDark * v * v * (3.0 - 2.0 * v)); }`,
  Qo = class {
    constructor(t) {
      (this.v = { ...t }),
        (this.d = Object.fromEntries(Object.keys(t).map((e) => [e, 0]))),
        (this.to = { ...t }),
        (this.k = 14);
    }
    step(t) {
      let e = Math.max(1, Math.ceil(t / 0.008)),
        n = t / e;
      for (let s = 0; s < e; s++)
        for (let r in this.v) {
          let a =
            this.k * (this.to[r] - this.v[r]) -
            2 * Math.sqrt(this.k) * this.d[r];
          (this.d[r] += a * n), (this.v[r] += this.d[r] * n);
        }
    }
    jump(t) {
      Object.assign(this.to, t), Object.assign(this.v, t);
      for (let e in this.d) this.d[e] = 0;
    }
  },
  Ql = class {
    constructor({ renderer: t, art: e, quality: n = 1 }) {
      (this.renderer = t),
        (this.art = e),
        (this.quality = n),
        (this.scene = new zn()),
        (this.camera = new me(34, 1, 0.05, 200)),
        (this.world = new Oe()),
        this.scene.add(this.world),
        (this.shared = {
          uMacro: { value: 1 },
          uTilt: { value: new et() },
          uTime: { value: 0 },
          uFocus: { value: new I(10, 2.6, 0.1) },
          uFade: { value: 1 },
        }),
        (this.grain = Gi(br(256, 11, 1100), 256, 1.6)),
        (this.grain.anisotropy = 4),
        (this.listen = {}),
        (this.t = 0),
        (this.tilt = new et()),
        (this.tiltTo = new et()),
        (this.cam = new Qo({
          x: 420,
          y: 190,
          s: 1,
          pitch: 0.7,
          yaw: 0,
          roll: 0,
          ox: 0,
          oy: 0,
        })),
        (this.live = !1),
        (this.events = []);
    }
    on(t, e) {
      return (this.listen[t] = e), this;
    }
    emit(t, e) {
      this.listen[t] && this.listen[t](e);
    }
    tex(t, { mip: e = !0, near: n = !1 } = {}) {
      let s = new Qe(t);
      return (
        (s.premultiplyAlpha = !n),
        (s.colorSpace = sn),
        (s.generateMipmaps = e && !n),
        (s.minFilter = n ? ye : e ? $e : we),
        (s.magFilter = n ? ye : we),
        (s.anisotropy = n ? 1 : 8),
        s
      );
    }
    quad(t, e, n, s, r, a, o, { turn: c = 0, order: l = 0 } = {}) {
      let h = new Ve({
          vertexShader: U0,
          fragmentShader: a,
          uniforms: { ...this.shared, ...o },
          transparent: !0,
          depthTest: !1,
          depthWrite: !1,
          blending: Fo,
          blendSrc: Oo,
          blendDst: is,
          toneMapped: !1,
        }),
        d = new Qt(new He(n / 100, s / 100), h);
      return (
        d.position.set(Rr(t + n / 2), Cr(e + s / 2), r),
        (d.rotation.z = (-c * Math.PI) / 180),
        (d.renderOrder = l),
        (d.userData.home = d.position.clone()),
        (d.userData.turn = d.rotation.z),
        (d.frustumCulled = !1),
        this.world.add(d),
        d
      );
    }
    prepare(t, e) {
      let n = JSON.stringify([t.name, t.college, t.uid, t.issued]);
      if (this.made === n) {
        this.reset();
        return;
      }
      this.made = n;
      let s = [...this.world.children],
        { art: r } = this,
        a = (this.L = oc(t)),
        o = this.quality > 0.6 ? 2 : 1.28,
        c = wn(bn * o, Hn * o),
        l = c.getContext("2d");
      (l.imageSmoothingQuality = "high"),
        l.scale(o, o),
        uc(l, r, a, { site: e });
      let h = wn(400, 250),
        d = h.getContext("2d");
      (d.imageSmoothingEnabled = !1),
        (this.reg = gs.map((p) => {
          let u = [...jl[p]];
          return (
            a.shift &&
              (p === "as" || p === "role" || p === "at") &&
              (u[1] += Math.round(a.shift / 4) * 4),
            u
          );
        })),
        this.reg.forEach(([p, u, b, v], y) => {
          (d.fillStyle = `rgb(${y + 1},0,0)`),
            d.fillRect(
              Math.floor(p / 4),
              Math.floor(u / 4),
              Math.ceil(b / 4),
              Math.ceil(v / 4)
            );
        });
      let f = Array.from({ length: 16 }, () => new qt(0, 1, 0, 0.1));
      this.reg.forEach(([p, , u], b) =>
        f[b + 1].set(p, u, 0, gs[b] === "bar" ? 0.06 : 0.14)
      ),
        (this.regs = f),
        (this.plate = this.quad(0, 0, bn, Hn, 0, N0, {
          uInk: { value: this.tex(c) },
          uIds: { value: this.tex(h, { near: !0 }) },
          uGrain: { value: this.grain },
          uReg: { value: f },
          uFrame: { value: 0 },
          uRose: { value: new et(0, 0) },
          uHot: { value: Array.from({ length: 5 }, () => new qt(0, 0, 0, 1)) },
          uHotC: {
            value: Array.from({ length: 5 }, () => new Vt(1, 0.5, 0.3)),
          },
          uKey: { value: new I(-4, 4, 4) },
          uRing: { value: new qt() },
          uGlow: { value: 1 },
        })),
        this.makeName(a),
        (this.sign = this.quad(
          80,
          633,
          290,
          90,
          0.004,
          O0,
          {
            uMask: {
              value: Object.assign(this.tex(r.sign), { premultiplyAlpha: !1 }),
            },
            uPen: { value: 0 },
          },
          { order: 2 }
        ));
      let m = wn(208, 484 * 4);
      {
        let p = m.getContext("2d");
        p.scale(4, 4),
          p.translate(26, 242),
          p.rotate((6 * Math.PI) / 180),
          p.translate(-1250, -336),
          cc(p);
      }
      this.band = this.quad(
        1224,
        94,
        52,
        484,
        0.004,
        Ir,
        {
          uMap: { value: this.tex(m) },
          uClip: { value: new qt(0, 0, 0, 0) },
          uKind: { value: 0 },
          uSheen: { value: 0 },
          uLit: { value: 0 },
        },
        { turn: -6, order: 3 }
      );
      let g = wn(1500, 948);
      {
        let p = g.getContext("2d");
        p.scale(3, 3), dc(p, r, a);
      }
      (this.cardShade = this.quad(
        936,
        180,
        628,
        448,
        0.003,
        Kl,
        {
          uDark: { value: 0.85 },
          uShape: { value: new qt(6.28, 4.48, 0.9, 0.14) },
        },
        { turn: -6, order: 4 }
      )),
        (this.card = this.quad(
          1e3,
          196,
          500,
          316,
          0.05,
          Ir,
          {
            uMap: { value: this.tex(g) },
            uClip: { value: new qt(-1, 1, 0, 0) },
            uKind: { value: 1 },
            uSheen: { value: 0 },
            uLit: { value: 0 },
          },
          { turn: -6, order: 5 }
        ));
      let _ = wn(840, 496);
      {
        let p = _.getContext("2d");
        p.scale(4, 4), lc(p);
      }
      (this.bow = this.quad(
        1129,
        141,
        210,
        124,
        0.08,
        Ir,
        {
          uMap: { value: this.tex(_) },
          uClip: { value: new qt(-1, 1, 0, 0) },
          uKind: { value: 0 },
          uSheen: { value: 0 },
          uLit: { value: 0 },
        },
        { turn: -6, order: 6 }
      )),
        (this.sealShade = this.quad(
          1364,
          362,
          220,
          220,
          0.055,
          Kl,
          {
            uDark: { value: 0 },
            uShape: { value: new qt(2.2, 2.2, 0.34, 0.78) },
          },
          { order: 7 }
        )),
        (this.seal = this.quad(
          1384,
          382,
          180,
          214,
          0.09,
          Ir,
          {
            uMap: { value: this.tex(r.seal) },
            uClip: { value: new qt(-1, 1, 0, 0) },
            uKind: { value: 2 },
            uSheen: { value: 0 },
            uLit: { value: 0 },
          },
          { turn: 8, order: 8 }
        ));
      for (let p of s) {
        this.world.remove(p), p.geometry.dispose();
        for (let u of Object.values(p.material.uniforms))
          u.value &&
            u.value.isTexture &&
            u.value !== this.grain &&
            u.value.dispose();
        p.material.dispose();
      }
      this.reset();
    }
    async warm(t) {
      let e = new Set();
      for (let n of this.world.children)
        for (let s of Object.values(n.material.uniforms))
          s.value &&
            s.value.isTexture &&
            !e.has(s.value) &&
            (e.add(s.value), this.renderer.initTexture(s.value), await t(24));
      for (let n of this.world.children) n.visible = !0;
      this.renderer.compileAsync
        ? await this.renderer.compileAsync(this.scene, this.camera)
        : this.renderer.compile(this.scene, this.camera),
        this.state === "idle" && this.reset();
    }
    makeName(t) {
      let s = t.nameTop - 14,
        r = Math.min(900, t.nameWidth + 52 + 12),
        a = t.nameBox + 40,
        o = Math.min((this.quality > 0.6 ? 3072 : 2048) / r, 5),
        c = wn(r * o, a * o),
        l = c.getContext("2d");
      (l.fillStyle = "#000"),
        l.fillRect(0, 0, c.width, c.height),
        l.scale(o, o),
        l.translate(-70, -s),
        hc(l, t, "#fff");
      let h = wn(1024, 64 * t.nameLines.length),
        d = h.getContext("2d");
      (d.imageSmoothingEnabled = !1), (this.letters = []);
      let f = 0;
      l.font = `${t.nameSize}px CrewName`;
      let m = t.nameSize * 1.02;
      t.nameLines.forEach((g, _) => {
        let p = "";
        for (let u of Array.from(g.t)) {
          let b =
            g.x +
            l.measureText(p).width -
            0.005 * t.nameSize * Array.from(p).length;
          p += u;
          let v =
            g.x +
            l.measureText(p).width -
            0.005 * t.nameSize * Array.from(p).length;
          if (/\s/.test(u)) continue;
          let y = Math.min(47, f);
          f++;
          let L = !this.letters.some((R) => R.r === _),
            A = ((b - 70) / r) * 1024;
          (d.fillStyle = `rgb(${y},0,0)`),
            d.fillRect(L ? 0 : Math.round(A), _ * 64, 1024, 64),
            this.letters.push({
              i: y,
              r: _,
              x: (b + v) / 2,
              y: g.y - t.nameSize * 0.36,
              w: v - b,
            });
        }
      }),
        (this.name = this.quad(
          70,
          s,
          r,
          a,
          0.006,
          F0,
          {
            uMask: { value: this.tex(c) },
            uCell: { value: this.tex(h, { near: !0 }) },
            uGrain: { value: this.grain },
            uBorn: { value: new Float32Array(48).fill(1e6) },
            uBox: { value: new qt(70, s, r, a) },
            uLine: {
              value: new et(
                t.nameTop,
                m * t.nameLines.length + 0.04 * t.nameSize
              ),
            },
            uTexel: { value: new et(1 / c.width, 1 / c.height) },
            uSweep: { value: -9999 },
          },
          { order: 2 }
        ));
    }
    set(t, e) {
      let n = gs.indexOf(t);
      this.regs[n + 1].z = e * (1 + this.regs[n + 1].w);
    }
    reset() {
      (this.t = 0),
        (this.shared.uTime.value = 0),
        gs.forEach((e) => this.set(e, 0)),
        (this.shared.uMacro.value = 1);
      let t = this.plate.material.uniforms;
      (t.uFrame.value = 0),
        t.uRose.value.set(0, 0),
        t.uRing.value.set(0, 0, 0, 0),
        t.uHot.value.forEach((e) => {
          e.z = 0;
        }),
        this.name.material.uniforms.uBorn.value.fill(1e6),
        (this.name.material.uniforms.uSweep.value = -9999),
        (this.sign.material.uniforms.uPen.value = 0),
        (this.hover = this.down = this.kick = 0),
        (this.live = !1);
      for (let e of [
        this.card,
        this.cardShade,
        this.band,
        this.bow,
        this.seal,
        this.sealShade,
      ])
        e.visible = !1;
      (this.state = "idle"), (this.events = []), (this.tweens = []);
    }
    after(t, e) {
      this.events.push([this.t + t, e]);
    }
    tween(t, e, n, s = fe) {
      this.tweens.push([this.t + t, e, n, s, !1]);
    }
    hot(t, e, n, s, r, a, o = 5) {
      let c = this.plate.material.uniforms;
      c.uHot.value[t].set(Rr(e), Cr(n), s, r),
        c.uHotC.value[t].set(...a),
        ((this.hots = this.hots || [])[t] = o);
    }
    fit(t, e = 0) {
      return Math.min(this.vw / t, e ? this.vh / e : 1e9);
    }
    shot(t) {
      Object.assign(this.cam.to, t);
    }
    start() {
      let { L: t } = this;
      this.state = "making";
      let e = this.wide,
        n = this.plate.material.uniforms,
        s = this.letters.length,
        r = t.nameLines[0].x;
      this.cam.jump({
        x: e ? 520 : 330,
        y: 120,
        s: this.fit(e ? 1050 : 560),
        pitch: 0.86,
        yaw: -0.1,
        roll: -0.05,
        ox: 0,
        oy: 0,
      }),
        (this.cam.k = 5),
        (this.shared.uFade.value = 0),
        this.tween(
          0,
          0.34,
          (u) => {
            this.shared.uFade.value = u;
          },
          Ko
        ),
        this.shot({
          x: e ? 470 : 330,
          y: 190,
          s: this.fit(e ? 900 : 640),
          pitch: 0.72,
        }),
        this.tween(
          0,
          1.3,
          (u) => {
            n.uFrame.value = u * 0.42;
          },
          fe
        ),
        this.tween(0.08, 0.85, (u) => this.set("title", u), fe),
        this.tween(0.55, 0.55, (u) => this.set("proudly", u), fe),
        this.after(0.1, () => this.emit("begin"));
      let a = 1.28,
        o = li(2.3 / s, 0.085, 0.2),
        c = this.fit(t.nameSize * (e ? 6 : 2.75)),
        l = this.name.material.uniforms.uBorn.value;
      this.after(a - 0.62, () => {
        (this.cam.k = 16),
          this.shot({
            x: r + t.nameSize * (e ? 1.4 : 0.62),
            y: this.letters[0].y + 6,
            s: c,
            pitch: 0.62,
            yaw: 0.1,
            roll: 0.03,
          });
      }),
        this.letters.forEach((u, b) =>
          this.after(a + b * o, () => {
            l[u.i] = Math.min(l[u.i], this.t);
            let v = this.letters[Math.min(s - 1, b + 1)];
            v.r === u.r || b === s - 1
              ? this.shot({
                  x: Math.max(
                    r + t.nameSize * (e ? 1.4 : 0.7),
                    (u.x + v.x) / 2 + (e ? 60 : -8)
                  ),
                  y: u.y + 6,
                })
              : this.shot({ x: v.x + 40, y: v.y + 6 }),
              this.hot(
                b % 4,
                u.x,
                u.y,
                1.5,
                (t.nameSize / 100) * 1.25,
                [1, 0.42, 0.22],
                6
              ),
              (this.kick = 0.5),
              this.emit("letter", b);
          })
        );
      let h = a + s * o + 0.12,
        d = t.nameTop + t.nameBox / 2;
      this.after(h, () => {
        (this.cam.k = 7),
          this.shot({
            x: 96 + t.nameWidth / 2,
            y: d + (e ? 30 : 10),
            s: this.fit(t.nameWidth + (e ? 520 : 84)),
            pitch: 0.42,
            yaw: -0.06,
            roll: -0.02,
          }),
          this.emit("name");
      }),
        this.tween(
          h + 0.35,
          1,
          (u) => {
            this.name.material.uniforms.uSweep.value =
              -60 + u * (t.nameWidth + 260);
          },
          fe
        );
      let f = h + 1.35,
        m = t.shift;
      this.after(f - 0.25, () => {
        (this.cam.k = 7),
          this.shot({
            x: e ? 470 : 432,
            y: 470 + m,
            s: this.fit(e ? 1e3 : 740),
            pitch: 0.5,
            yaw: 0.07,
            roll: 0.02,
          });
      }),
        this.tween(f, 0.6, (u) => this.set("as", u), fe),
        this.tween(f + 0.25, 0.75, (u) => this.set("role", u), fe),
        this.after(f + 0.3, () => this.emit("role")),
        this.tween(f + 0.75, 0.7, (u) => this.set("at", u), fe);
      let g = f + 1.55;
      this.after(g - 0.35, () => {
        (this.cam.k = 8),
          this.shot({
            x: e ? 330 : 226,
            y: 684,
            s: this.fit(e ? 640 : 318),
            pitch: 0.66,
            yaw: -0.12,
            roll: -0.05,
          });
      }),
        this.tween(g - 0.1, 0.4, (u) => this.set("signLine", u), fe),
        this.after(g + 0.25, () => this.emit("sign", 1.5)),
        this.tween(
          g + 0.25,
          1.5,
          (u) => {
            this.sign.material.uniforms.uPen.value = u * 1.01;
            let b = 92 + 250 * u;
            this.hot(4, b, 676, u < 1 ? 0.55 : 0, 0.55, [0.75, 0.85, 1], 9),
              e || (this.cam.to.x = 180 + 90 * u);
          },
          (u) => u
        ),
        this.tween(g + 1.5, 0.5, (u) => this.set("date", u), fe),
        this.tween(g + 1.65, 0.5, (u) => this.set("id", u), fe);
      let _ = g + 2.15;
      this.after(_ - 0.2, () => {
        (this.cam.k = 6),
          this.shot({
            x: 1250,
            y: 350,
            s: this.fit(e ? 1150 : 660),
            pitch: 0.42,
            yaw: 0.12,
            roll: 0.02,
          });
      }),
        this.tween(
          _ - 0.1,
          1.5,
          (u) => {
            n.uRose.value.x = u;
          },
          fe
        ),
        this.tween(
          _ + 0.15,
          1.4,
          (u) => {
            n.uRose.value.y = u;
          },
          fe
        ),
        this.after(_, () => this.emit("lace")),
        this.tween(
          _ + 0.95,
          0.85,
          (u) => {
            let b = this.card,
              v = 1 - u;
            (b.visible = this.cardShade.visible = !0),
              b.position.set(
                b.userData.home.x + v * 2.6,
                b.userData.home.y + v * 1.1,
                0.05 + v * 3.4
              ),
              (b.rotation.z = b.userData.turn - v * 0.75),
              (b.rotation.y = v * 0.6),
              this.cardShade.position.set(
                this.cardShade.userData.home.x + v * 2.2,
                this.cardShade.userData.home.y - v * 1.2,
                0.003
              ),
              (this.cardShade.rotation.z = b.rotation.z),
              (this.cardShade.material.uniforms.uDark.value = 0.85 * u * u),
              (b.material.uniforms.uSheen.value = (1 - u) * 0.9);
          },
          L0
        ),
        this.after(_ + 1.35, () => {
          this.emit("card"), (this.kick = 0.7);
        }),
        this.tween(
          _ + 1.75,
          0.45,
          (u) => {
            (this.band.visible = !0),
              this.band.material.uniforms.uClip.value.set(-1, u * 1.02, 0, 0);
          },
          fe
        ),
        this.after(_ + 1.75, () => this.emit("ribbon")),
        this.tween(
          _ + 2.12,
          0.55,
          (u) => {
            (this.bow.visible = !0),
              this.bow.scale.setScalar(Math.max(0.001, u)),
              (this.bow.rotation.z = this.bow.userData.turn + (1 - u) * 0.5);
          },
          D0
        ),
        this.after(_ + 2.2, () => this.emit("bow")),
        this.tween(_ + 2, 0.5, (u) => this.set("pill", u), fe);
      let p = _ + 2.75;
      this.after(p, () => {
        (this.cam.k = 7),
          this.shot({
            x: 1458,
            y: 474,
            s: this.fit(e ? 760 : 330),
            pitch: 0.36,
            yaw: -0.05,
            roll: 0,
          }),
          (this.state = "seal"),
          this.emit("seal");
      }),
        this.tween(
          p,
          0.8,
          (u) => {
            (this.seal.visible = this.sealShade.visible = !0), (this.hover = u);
          },
          Ko
        ),
        (this.sealAt = this.t + p);
    }
    pressSeal() {
      if (this.state !== "seal" || this.t < this.sealAt + 0.35) return !1;
      this.state = "sealing";
      let t = this.plate.material.uniforms,
        e = this.hoverZ || 0.9;
      return (
        this.tween(
          0,
          0.13,
          (n) => {
            (this.hover = 1), (this.down = n);
          },
          (n) => n * n
        ),
        this.after(0.13, () => {
          (this.down = 1),
            (this.kick = 2.4),
            this.emit("stamp"),
            this.hot(0, 1474, 472, 1.6, 2.2, [0.8, 0.88, 1], 3.2),
            (this.cam.d.s -= this.cam.v.s * 0.9);
        }),
        this.tween(
          0.13,
          1.1,
          (n) => {
            t.uRing.value.set(Rr(1474), Cr(472), (1 - n) * 0.9, n * 4.6);
          },
          Ko
        ),
        this.tween(
          0.2,
          1.2,
          (n) => {
            (this.seal.material.uniforms.uLit.value = Math.sin(n * Math.PI)),
              (this.seal.material.uniforms.uSheen.value = n * 0.9);
          },
          fe
        ),
        this.after(0.85, () => this.reveal()),
        (this.fromZ = e),
        !0
      );
    }
    reveal() {
      this.state = "reveal";
      let t = this.plate.material.uniforms,
        e = this.finalShot(),
        n = this.wide
          ? e
          : { ...e, s: (this.vw - 14) / bn, ox: 0, oy: -this.vh * 0.035 },
        s = this.wide ? 0 : 0.95;
      (this.cam.k = 6.5),
        this.shot({ ...n, pitch: 0.16 }),
        this.emit("reveal"),
        this.tween(
          0.2,
          1.7,
          (a) => {
            this.shared.uMacro.value = 1 - a;
          },
          fe
        );
      let r = t.uFrame.value;
      this.tween(
        0.1,
        1.5,
        (a) => {
          t.uFrame.value = r + (1.06 - r) * a;
        },
        fe
      ),
        this.after(1, () => this.shot({ pitch: 0 })),
        this.tween(0.3, 0.7, (a) => this.set("head", a)),
        this.tween(0.5, 0.95, (a) => this.set("rewards", a)),
        this.tween(0.75, 0.95, (a) => this.set("bar", a)),
        this.tween(1.2, 0.7, (a) => this.set("foot", a)),
        this.after(1.15, () => this.emit("bar")),
        this.tween(
          1.5,
          1.5,
          (a) => {
            this.glint(a);
          },
          fe
        ),
        this.after(1.75 + s, () => {
          (this.cam.k = 13), this.shot(this.finalShot());
        }),
        this.after(2 + s, () => {
          (this.state = "done"), this.emit("done");
        }),
        this.after(3.2 + s, () => {
          this.live = !0;
        });
    }
    glint(t) {
      (this.name.material.uniforms.uSweep.value =
        t >= 1 ? -9999 : -60 + t * 1900),
        (this.card.material.uniforms.uLit.value =
          Math.sin(li((t - 0.42) / 0.5) * Math.PI) * 0.9),
        (this.card.material.uniforms.uSheen.value =
          t < 0.42
            ? 0
            : t < 0.95
            ? Math.sin(li((t - 0.42) / 0.53) * Math.PI * 2) * 0.22
            : 0),
        (this.seal.material.uniforms.uLit.value = Math.sin(
          li((t - 0.5) / 0.5) * Math.PI
        )),
        (this.seal.material.uniforms.uSheen.value = t);
    }
    finish() {
      (this.events = []), (this.tweens = []), gs.forEach((e) => this.set(e, 1));
      let t = this.plate.material.uniforms;
      (t.uFrame.value = 1.06),
        t.uRose.value.set(1, 1),
        t.uRing.value.set(0, 0, 0, 0),
        t.uHot.value.forEach((e) => {
          e.z = 0;
        }),
        this.name.material.uniforms.uBorn.value.fill(this.t - 60),
        (this.name.material.uniforms.uSweep.value = -9999),
        (this.sign.material.uniforms.uPen.value = 1.02),
        (this.shared.uMacro.value = 0),
        (this.shared.uFade.value = 1);
      for (let e of [
        this.card,
        this.cardShade,
        this.band,
        this.bow,
        this.seal,
        this.sealShade,
      ])
        (e.visible = !0),
          e.position.copy(e.userData.home),
          e.rotation.set(0, 0, e.userData.turn),
          e.scale.setScalar(1);
      (this.cardShade.material.uniforms.uDark.value = 0.85),
        this.band.material.uniforms.uClip.value.set(-1, 1.02, 0, 0),
        (this.card.material.uniforms.uSheen.value = 0),
        (this.card.material.uniforms.uLit.value = 0),
        (this.hover = 1),
        (this.down = 1),
        (this.kick = 0),
        this.cam.jump(this.finalShot()),
        (this.state = "done"),
        (this.live = !0),
        this.emit("done");
    }
    sealOnScreen() {
      let t = this.seal.position.clone();
      t.y += 0.17;
      let e = t.clone().project(this.camera),
        n = t.clone();
      n.x += 0.82;
      let s = n.project(this.camera);
      return {
        x: ((e.x + 1) / 2) * this.vw,
        y: ((1 - e.y) / 2) * this.vh,
        r: (Math.abs(s.x - e.x) / 2) * this.vw,
      };
    }
    finalShot() {
      if (this.big) {
        let e = this.vh > this.vw;
        return {
          x: 800,
          y: 500,
          s: e
            ? Math.min((this.vh - 28) / bn, (this.vw - 14) / Hn)
            : Math.min((this.vw - 40) / bn, (this.vh - 24) / Hn),
          pitch: 0,
          yaw: 0,
          roll: e ? -Math.PI / 2 : 0,
          ox: 0,
          oy: 0,
        };
      }
      let t = this.frame || { x: 0, y: 0, w: this.vw, h: this.vh };
      return {
        x: 800,
        y: 500,
        s: Math.min(t.w / bn, t.h / Hn),
        pitch: 0,
        yaw: 0,
        roll: 0,
        ox: t.x + t.w / 2 - this.vw / 2,
        oy: t.y + t.h / 2 - this.vh / 2,
      };
    }
    zoom(t) {
      (this.big = t), (this.cam.k = 26), this.shot(this.finalShot());
    }
    moving() {
      let t = this.cam;
      for (let e in t.v)
        if (
          Math.abs(t.to[e] - t.v[e]) > (e === "s" ? 1e-4 : 0.001) ||
          Math.abs(t.d[e]) > 0.01
        )
          return !0;
      return !1;
    }
    resize(t, e, n) {
      (this.vw = t),
        (this.vh = e),
        (this.wide = t / e > 0.95),
        (this.frame = n),
        (this.camera.aspect = t / e),
        this.state === "done" && this.cam.jump(this.finalShot());
    }
    update(t) {
      this.t += t;
      let e = this.t;
      if (((this.shared.uTime.value = e), this.events.length)) {
        let r = this.events
          .filter((a) => a[0] <= e)
          .sort((a, o) => a[0] - o[0]);
        (this.events = this.events.filter((a) => a[0] > e)),
          r.forEach((a) => a[1]());
      }
      if (this.tweens.length) {
        for (let r of this.tweens) {
          if (e < r[0]) continue;
          let a = li((e - r[0]) / r[1]);
          r[2](r[3](a)), a >= 1 && (r[4] = !0);
        }
        this.tweens = this.tweens.filter((r) => !r[4]);
      }
      if (!this.plate) return;
      if (
        (this.plate.material.uniforms.uHot.value.forEach((r, a) => {
          r.z > 0 && (r.z *= Math.exp(-t * ((this.hots || [])[a] || 5)));
        }),
        this.seal.visible)
      ) {
        let r = this.hover || 0,
          a = this.down || 0,
          o = (1 - a) * (0.85 + Math.sin(e * 2.2) * 0.05 + (1 - r) * 3),
          c = this.seal;
        c.position.set(
          c.userData.home.x,
          c.userData.home.y + (1 - a) * 0.22,
          c.userData.home.z + o
        ),
          (c.rotation.z = c.userData.turn + (1 - a) * 0.1 * Math.sin(e * 1.3));
        let l = this.sealShade;
        l.position.set(
          l.userData.home.x + o * 0.18,
          l.userData.home.y - o * 0.34,
          0.055
        ),
          l.scale.setScalar(1 + o * 0.22),
          (l.material.uniforms.uDark.value =
            ((0.62 * r) / (1 + o * 1.1)) * (a >= 1 ? 0 : 1)),
          a < 1 &&
            (c.material.uniforms.uLit.value = 0.5 + 0.5 * Math.sin(e * 1.7)),
          a < 1 && (c.material.uniforms.uSheen.value = e * 0.12);
      }
      this.cam.step(t);
      let s = 1 - Math.exp(-t * 6);
      (this.tilt.x += (this.tiltTo.x - this.tilt.x) * s),
        (this.tilt.y += (this.tiltTo.y - this.tilt.y) * s),
        this.shared.uTilt.value.copy(
          this.live ? this.tilt : this.tilt.clone().multiplyScalar(0)
        ),
        this.live &&
          this.tweens.length === 0 &&
          ((this.card.material.uniforms.uSheen.value =
            this.tilt.x * 1.1 - this.tilt.y * 0.5),
          (this.card.material.uniforms.uLit.value =
            li(this.tilt.length() * 2.4) * 0.5),
          (this.seal.material.uniforms.uSheen.value =
            this.tilt.x + this.tilt.y + 0.1),
          (this.seal.material.uniforms.uLit.value = li(
            this.tilt.length() * 4
          ))),
        this.aim(t);
    }
    aim(t) {
      let e = this.cam.v,
        n = this.camera,
        s = Math.tan((n.fov * Math.PI) / 360),
        r = this.vh / (2 * s * e.s * 100);
      this.kick = (this.kick || 0) * Math.exp(-t * 9);
      let a = this.kick * 0.012 * r * 0.12,
        o = Math.sin(this.t * 91) * a,
        c = Math.cos(this.t * 77) * a,
        l = new I(Rr(e.x) + o, Cr(e.y) + c, 0),
        h = Math.cos(e.pitch);
      n.position.set(
        l.x + Math.sin(e.yaw) * h * r,
        l.y - Math.sin(e.pitch) * r,
        Math.cos(e.yaw) * h * r
      ),
        n.up.set(Math.sin(e.roll), Math.cos(e.roll), 0),
        n.lookAt(l),
        n.setViewOffset(this.vw, this.vh, -e.ox, -e.oy, this.vw, this.vh),
        n.updateProjectionMatrix(),
        this.shared.uFocus.value.set(r, 3.1, r * 0.035);
      let d = this.shared.uMacro.value;
      this.plate.material.uniforms.uKey.value.set(
        l.x * 0.9 - 1.6 * r * 0.12,
        l.y + r * 0.42,
        r * 0.34
      ),
        this.world.rotation.set(
          this.live ? -this.tilt.y * 0.34 : 0,
          this.live ? this.tilt.x * 0.42 : 0,
          0
        );
      let f = this.live ? 1 : 0;
      this.world.position.set(0, 0, 0);
    }
    render() {
      this.renderer.render(this.scene, this.camera);
    }
    dispose() {
      for (let t of this.world.children) {
        t.geometry.dispose();
        for (let e of Object.values(t.material.uniforms))
          e.value && e.value.isTexture && e.value.dispose();
        t.material.dispose();
      }
      this.grain.dispose();
    }
  };
export {
  yl as a,
  Ih as b,
  I as c,
  fl as d,
  ce as e,
  Be as f,
  Jl as g,
  Ql as h,
};
