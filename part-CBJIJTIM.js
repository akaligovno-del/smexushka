import { b as re, c as se } from "./part-6PXYKIWU.js";
var ce = re(se(), 1);
/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var fe = (...e) =>
  e
    .filter((a, t, d) => !!a && a.trim() !== "" && d.indexOf(a) === t)
    .join(" ")
    .trim();
/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var ma = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var La = (e) =>
  e.replace(/^([A-Z])|[\s-_]+(\w)/g, (a, t, d) =>
    d ? d.toUpperCase() : t.toLowerCase(),
  );
/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var we = (e) => {
  let a = La(e);
  return a.charAt(0).toUpperCase() + a.slice(1);
};
var Y = re(se(), 1);
/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var ie = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};
/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var Ia = (e) => {
  for (let a in e)
    if (a.startsWith("aria-") || a === "role" || a === "title") return !0;
  return !1;
};
var Z = re(se(), 1);
/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var Ha = (0, Z.createContext)({});
var xa = () => (0, Z.useContext)(Ha);
/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var Ca = (0, Y.forwardRef)(
  (
    {
      color: e,
      size: a,
      strokeWidth: t,
      absoluteStrokeWidth: d,
      className: u = "",
      children: o,
      iconNode: l,
      ...r
    },
    f,
  ) => {
    let {
        size: i = 24,
        strokeWidth: S = 2,
        absoluteStrokeWidth: P = !1,
        color: z = "currentColor",
        className: B = "",
      } = xa() ?? {},
      Q = (d ?? P) ? (Number(t ?? S) * 24) / Number(a ?? i) : (t ?? S);
    return (0, Y.createElement)(
      "svg",
      {
        ref: f,
        ...ie,
        width: a ?? i ?? ie.width,
        height: a ?? i ?? ie.height,
        stroke: e ?? z,
        strokeWidth: Q,
        className: fe("lucide", B, u),
        ...(!o && !Ia(r) && { "aria-hidden": "true" }),
        ...r,
      },
      [
        ...l.map(([V, g]) => (0, Y.createElement)(V, g)),
        ...(Array.isArray(o) ? o : [o]),
      ],
    );
  },
);
/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var s = (e, a) => {
  let t = (0, ce.forwardRef)(({ className: d, ...u }, o) =>
    (0, ce.createElement)(Ca, {
      ref: o,
      iconNode: a,
      className: fe(`lucide-${ma(we(e))}`, `lucide-${e}`, d),
      ...u,
    }),
  );
  return ((t.displayName = we(e)), t);
};
/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var Ga = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]],
  Pe = s("check", Ga);
/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var Va = [
    ["path", { d: "M12 15V3", key: "m9g1x1" }],
    ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
    ["path", { d: "m7 10 5 5 5-5", key: "brsn70" }],
  ],
  ye = s("download", Va);
/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var Ea = [
    [
      "path",
      {
        d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
        key: "1a8usu",
      },
    ],
    ["path", { d: "m15 5 4 4", key: "1mk7zo" }],
  ],
  Ae = s("pencil", Ea);
/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var Wa = [
    ["path", { d: "M5 12h14", key: "1ays0h" }],
    ["path", { d: "M12 5v14", key: "s699le" }],
  ],
  Me = s("plus", Wa);
/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var za = [
    ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
    ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ],
  Be = s("search", za);
/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var Xa = [
    ["path", { d: "M10 11v6", key: "nco0om" }],
    ["path", { d: "M14 11v6", key: "outv1u" }],
    ["path", { d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6", key: "miytrc" }],
    ["path", { d: "M3 6h18", key: "d0wm0j" }],
    ["path", { d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2", key: "e791ji" }],
  ],
  Fe = s("trash-2", Xa);
/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var Na = [
    ["path", { d: "M9 14 4 9l5-5", key: "102s5s" }],
    [
      "path",
      {
        d: "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11",
        key: "f3b9sd",
      },
    ],
  ],
  De = s("undo-2", Na);
/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var Ka = [
    ["path", { d: "M12 3v12", key: "1x0j5s" }],
    ["path", { d: "m17 8-5-5-5 5", key: "7q97r8" }],
    ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
  ],
  Re = s("upload", Ka);
/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var Za = [
    ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
    ["path", { d: "m6 6 12 12", key: "d8bk6v" }],
  ],
  be = s("x", Za);
/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var _a = [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3", key: "1u773s" }],
    ["path", { d: "M12 17h.01", key: "p32p05" }],
  ],
  T = s("circle-question-mark", _a);
/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var Ja = [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M12 6v6h4", key: "135r8i" }],
  ],
  Te = s("clock-3", Ja);
/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var ja = [
    ["path", { d: "M12 7v14", key: "1akyts" }],
    ["path", { d: "M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8", key: "1sqzm4" }],
    [
      "path",
      {
        d: "M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5",
        key: "kc0143",
      },
    ],
    [
      "rect",
      { x: "3", y: "7", width: "18", height: "4", rx: "1", key: "1hberx" },
    ],
  ],
  qe = s("gift", ja);
/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var Qa = [
    ["path", { d: "M13 5h8", key: "a7qcls" }],
    ["path", { d: "M13 12h8", key: "h98zly" }],
    ["path", { d: "M13 19h8", key: "c3s6r1" }],
    ["path", { d: "m3 17 2 2 4-4", key: "1jhpwq" }],
    ["path", { d: "m3 7 2 2 4-4", key: "1obspn" }],
  ],
  ve = s("list-checks", Qa);
/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var Ya = [
    ["path", { d: "m16 17 5-5-5-5", key: "1bji2h" }],
    ["path", { d: "M21 12H9", key: "dn1m92" }],
    ["path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4", key: "1uf3rs" }],
  ],
  Ue = s("log-out", Ya);
/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var $a = [
    ["path", { d: "M8 3H5a2 2 0 0 0-2 2v3", key: "1dcmit" }],
    ["path", { d: "M21 8V5a2 2 0 0 0-2-2h-3", key: "1e4gt3" }],
    ["path", { d: "M3 16v3a2 2 0 0 0 2 2h3", key: "wsl5sc" }],
    ["path", { d: "M16 21h3a2 2 0 0 0 2-2v-3", key: "18trek" }],
  ],
  Oe = s("maximize", $a);
/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var et = [
    ["path", { d: "M12 19v3", key: "npa21l" }],
    ["path", { d: "M19 10v2a7 7 0 0 1-14 0v-2", key: "1vc78b" }],
    [
      "rect",
      { x: "9", y: "2", width: "6", height: "13", rx: "3", key: "s6n7sd" },
    ],
  ],
  He = s("mic", et);
/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var at = [
    ["path", { d: "M8 3v3a2 2 0 0 1-2 2H3", key: "hohbtr" }],
    ["path", { d: "M21 8h-3a2 2 0 0 1-2-2V3", key: "5jw1f3" }],
    ["path", { d: "M3 16h3a2 2 0 0 1 2 2v3", key: "198tvr" }],
    ["path", { d: "M16 21v-3a2 2 0 0 1 2-2h3", key: "ph8mxp" }],
  ],
  Ge = s("minimize", at);
/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var tt = [
    [
      "rect",
      { width: "20", height: "14", x: "2", y: "3", rx: "2", key: "48i651" },
    ],
    ["line", { x1: "8", x2: "16", y1: "21", y2: "21", key: "1svkeh" }],
    ["line", { x1: "12", x2: "12", y1: "17", y2: "21", key: "vw1qmm" }],
  ],
  Ve = s("monitor", tt);
/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var ot = [
    ["path", { d: "M5.8 11.3 2 22l10.7-3.79", key: "gwxi1d" }],
    ["path", { d: "M4 3h.01", key: "1vcuye" }],
    ["path", { d: "M22 8h.01", key: "1mrtc2" }],
    ["path", { d: "M15 2h.01", key: "1cjtqr" }],
    ["path", { d: "M22 20h.01", key: "1mrys2" }],
    [
      "path",
      {
        d: "m22 2-2.24.75a2.9 2.9 0 0 0-1.96 3.12c.1.86-.57 1.63-1.45 1.63h-.38c-.86 0-1.6.6-1.76 1.44L14 10",
        key: "hbicv8",
      },
    ],
    [
      "path",
      {
        d: "m22 13-.82-.33c-.86-.34-1.82.2-1.98 1.11c-.11.7-.72 1.22-1.43 1.22H17",
        key: "1i94pl",
      },
    ],
    [
      "path",
      {
        d: "m11 2 .33.82c.34.86-.2 1.82-1.11 1.98C9.52 4.9 9 5.52 9 6.23V7",
        key: "1cofks",
      },
    ],
    [
      "path",
      {
        d: "M11 13c1.93 1.93 2.83 4.17 2 5-.83.83-3.07-.07-5-2-1.93-1.93-2.83-4.17-2-5 .83-.83 3.07.07 5 2Z",
        key: "4kbmks",
      },
    ],
  ],
  Ee = s("party-popper", ot);
/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var ut = [
    [
      "rect",
      { x: "14", y: "3", width: "5", height: "18", rx: "1", key: "kaeet6" },
    ],
    [
      "rect",
      { x: "5", y: "3", width: "5", height: "18", rx: "1", key: "1wsw3u" },
    ],
  ],
  We = s("pause", ut);
/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var dt = [
    [
      "path",
      {
        d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",
        key: "10ikf1",
      },
    ],
  ],
  ze = s("play", dt);
/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var lt = [
    [
      "path",
      { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" },
    ],
    ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
  ],
  Xe = s("rotate-ccw", lt);
/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var rt = [
    [
      "path",
      {
        d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
        key: "1ffxy3",
      },
    ],
    ["path", { d: "m21.854 2.147-10.94 10.939", key: "12cjpa" }],
  ],
  Ne = s("send", rt);
/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var st = [
    ["path", { d: "M14 17H5", key: "gfn3mx" }],
    ["path", { d: "M19 7h-9", key: "6i9tg" }],
    ["circle", { cx: "17", cy: "17", r: "3", key: "18b49y" }],
    ["circle", { cx: "7", cy: "7", r: "3", key: "dfmy0x" }],
  ],
  Ke = s("settings-2", st);
/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var ft = [
    ["path", { d: "M21 4v16", key: "7j8fe9" }],
    [
      "path",
      {
        d: "M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z",
        key: "zs4d6",
      },
    ],
  ],
  Ze = s("skip-forward", ft);
/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var it = [
    [
      "rect",
      {
        width: "14",
        height: "20",
        x: "5",
        y: "2",
        rx: "2",
        ry: "2",
        key: "1yt0o3",
      },
    ],
    ["path", { d: "M12 18h.01", key: "mhygvu" }],
  ],
  _e = s("smartphone", it);
/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var ct = [
    [
      "path",
      { d: "M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2", key: "pwuv1l" },
    ],
    [
      "path",
      { d: "M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2", key: "1y54w1" },
    ],
    [
      "path",
      {
        d: "M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3",
        key: "e30mpu",
      },
    ],
    ["path", { d: "M4 22h16", key: "57wxv0" }],
    [
      "path",
      {
        d: "M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z",
        key: "1mhfuq",
      },
    ],
    [
      "path",
      {
        d: "M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3",
        key: "i0yafy",
      },
    ],
  ],
  Je = s("trophy", ct);
/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var nt = [
    ["path", { d: "M18 21a8 8 0 0 0-16 0", key: "3ypg7q" }],
    ["circle", { cx: "10", cy: "8", r: "5", key: "o932ke" }],
    ["path", { d: "M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3", key: "10s06x" }],
  ],
  _ = s("users-round", nt);
/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var pt = [
    ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
    ["path", { d: "M16 3.128a4 4 0 0 1 0 7.744", key: "16gr8j" }],
    ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }],
    ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }],
  ],
  je = s("users", pt);
/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var mt = [
    [
      "path",
      {
        d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
        key: "uqj9uw",
      },
    ],
    ["path", { d: "M16 9a5 5 0 0 1 0 6", key: "1q6k2b" }],
    ["path", { d: "M19.364 18.364a9 9 0 0 0 0-12.728", key: "ijwkga" }],
  ],
  Qe = s("volume-2", mt);
/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var Lt = [
    [
      "path",
      {
        d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
        key: "uqj9uw",
      },
    ],
    ["line", { x1: "22", x2: "16", y1: "9", y2: "15", key: "1ewh16" }],
    ["line", { x1: "16", x2: "22", y1: "9", y2: "15", key: "5ykzw1" }],
  ],
  Ye = s("volume-x", Lt);
/**
 * @license lucide-react v1.31.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var m,
  q,
  $e,
  $ = !0;
function effectLevel() {
  let stored = null; try { stored = localStorage.getItem("smeshakushki-effects-volume"); } catch {}
  return stored == null ? 0.68 : Math.max(0,Math.min(1, Number(stored)/100 || 0));
}
function aa(e) {
  (($ = e),
    m && q && q.gain.setTargetAtTime(e ? effectLevel() : 0, m.currentTime, 0.01));
}
function ta() {
  try {
    if (!m) {
      ((m = new (window.AudioContext || window.webkitAudioContext)()),
        (q = m.createGain()),
        (q.gain.value = $ ? effectLevel() : 0),
        q.connect(m.destination),
        window.addEventListener("smeshakushki-effects-volume", (e) => {
          q.gain.setTargetAtTime($ ? Number(e.detail ?? 0.68) : 0, m.currentTime, 0.01);
        }),
        ($e = m.createBuffer(1, Math.floor(m.sampleRate * 0.7), m.sampleRate)));
      let e = $e.getChannelData(0);
      for (let a = 0; a < e.length; a++) e[a] = Math.random() * 2 - 1;
    }
    (m.state === "suspended" || m.state === "interrupted") &&
      m.resume().catch(() => {});
  } catch {}
}
function c(e, a, t, d, u = 0, o = "sine", l = 0) {
  let r = m.currentTime + u,
    f = m.createOscillator(),
    i = m.createGain();
  if (
    ((f.type = o),
    f.frequency.setValueAtTime(e, r),
    f.frequency.exponentialRampToValueAtTime(a, r + t * 0.85),
    i.gain.setValueAtTime(1e-4, r),
    i.gain.exponentialRampToValueAtTime(d, r + 0.008),
    i.gain.exponentialRampToValueAtTime(1e-4, r + t),
    f.connect(i),
    l && m.createStereoPanner)
  ) {
    let S = m.createStereoPanner();
    ((S.pan.value = l), i.connect(S), S.connect(q));
  } else i.connect(q);
  (f.start(r), f.stop(r + t + 0.02));
}
function C(e, a, t, d = 0.07, u = 0) {
  let o = m.currentTime + u,
    l = m.createBufferSource(),
    r = m.createBiquadFilter(),
    f = m.createGain();
  ((l.buffer = $e),
    (r.type = "bandpass"),
    (r.Q.value = 1.1),
    r.frequency.setValueAtTime(e, o),
    r.frequency.exponentialRampToValueAtTime(a, o + t),
    f.gain.setValueAtTime(0, o),
    f.gain.linearRampToValueAtTime(d, o + 0.15 * t),
    f.gain.exponentialRampToValueAtTime(1e-4, o + t),
    l.connect(r),
    r.connect(f),
    f.connect(q),
    l.start(o, Math.random() * 0.1),
    l.stop(o + t + 0.01));
}
function M(e, a = 0, t = 0) {
  if (!$ || !m || m.state !== "running") return;
  let d = t === 0 ? -0.44 : 0.44;
  switch (e) {
    case "tap":
      (c(580, 190, 0.09, 0.13), C(1600, 600, 0.06, 0.044));
      break;
    case "card":
      (c(a ? 520 : 280, a ? 250 : 760, 0.22, 0.14),
        C(a ? 2100 : 1450, 620, 0.18, 0.065, 0.015));
      break;
    case "waiting":
      (c(240, 180, 0.24, 0.075), C(920, 420, 0.16, 0.045, 0.03));
      break;
    case "countdown":
      (c(760 + a * 100, 430, 0.14, 0.13), C(1700 + a * 180, 760, 0.1, 0.052));
      break;
    case "transition":
      (C(240, 2100, 0.38, 0.13), c(180, 920, 0.3, 0.12, 0.05));
      break;
    case "join":
    case "lobby":
      (c(210, 850, 0.24, 0.16), c(570, 1120, 0.14, 0.12, 0.08));
      break;
    case "answer":
      (C(480, 3800, 0.27, 0.12), c(320, 1300, 0.23, 0.14, 0.06));
      break;
    case "ballot":
      (c(870, 370, 0.12, 0.13), c(240, 600, 0.19, 0.1, 0.048));
      break;
    case "ready":
      c(410, 900, 0.15, 0.09);
      break;
    case "show":
    case "write":
      (C(180, 2400, 0.46, 0.16),
        c(110, 510, 0.28, 0.16),
        c(330, 125, 0.18, 0.17, 0.17, "triangle"));
      break;
    case "beat":
      (c(300 + a * 64, 90 + a * 20, 0.23, 0.22),
        C(840 + a * 350, 220, 0.11, 0.08));
      break;
    case "vote":
      (C(780, 4500, 0.3, 0.095),
        c(480, 170, 0.15, 0.15, 0.04),
        c(670, 230, 0.15, 0.13, 0.19));
      break;
    case "reveal":
      (C(2900, 290, 0.39, 0.2), c(250, 70, 0.36, 0.23, 0.1, "triangle"));
      break;
    case "voter": {
      let u = (t ? 490 : 380) + a * 31;
      (c(u * 0.64, u * 2.35, 0.17, 0.19, 0, "sine", d),
        c(u * 1.78, u * 0.75, 0.18, 0.085, 0.045, "triangle", d),
        C(2200, 680, 0.075, 0.075));
      break;
    }
    case "win":
    case "end": {
      (C(400, 3700, 0.44, 0.17),
        c(215, 60, 0.46, 0.24),
        c(310, 1280, 0.43, 0.14, 0.024),
        c(1170, 560, 0.33, 0.109, 0.195));
      let u = e === "end" ? 34 : 14;
      for (let o = 0; o < u; o++)
        C(
          870 + Math.random() * 1800,
          410,
          0.095 + Math.random() * 0.1,
          0.125,
          0.17 + o * 0.041 + Math.random() * 0.04,
        );
      break;
    }
    case "board":
      (C(500, 3400, 0.32, 0.115), c(130, 640, 0.41, 0.13));
      break;
    case "tie":
      (c(435, 210, 0.48, 0.12, 0, "triangle"), c(453, 194, 0.49, 0.11, 0.016));
      break;
    case "points":
      (c(700, 1730, 0.22, 0.115),
        c(1270, 1840, 0.2, 0.08, 0.075),
        C(2600, 1250, 0.19, 0.075));
      break;
    case "bounce":
      (c(260 + a * 34, 840 + a * 65, 0.18, 0.16),
        c(210, 84, 0.16, 0.12, 0.19, "triangle"),
        C(760, 240, 0.12, 0.1, 0.18));
      break;
    case "suspense":
      for (let u = 0; u < 8; u++)
        (C(600, 280, 0.092, 0.13, u * 0.094),
          c(127 + u * 5, 65, 0.112, 0.12, u * 0.094, "triangle"));
      break;
    case "gift":
      (C(320, 3900, 0.32, 0.14),
        c(165, 990, 0.26, 0.18),
        c(1280, 420, 0.15, 0.11, 0.21),
        c(640, 2180, 0.32, 0.1, 0.29),
        C(4100, 1090, 0.36, 0.078, 0.37));
      break;
    case "award":
      (C(360, 2700, 0.55, 0.2), c(110, 1200, 0.5, 0.136));
      for (let u = 0; u < 58; u++)
        C(
          820 + Math.random() * 1800,
          390,
          0.174,
          0.095,
          0.35 + u * 0.045 + Math.random() * 0.05,
        );
      break;
    case "pause":
      c(580, 145, 0.21, 0.115);
      break;
    case "gong":
      ([1, 1.43, 2.38, 3.8, 5.32].forEach((u, o) =>
        c(230 * u, 202 * u, 1.37 - o * 0.16, 0.115 / (1 + o * 0.7)),
      ),
        C(2300, 160, 0.28, 0.132));
      break;
    case "tick":
      (c(860, 610, 0.09, 0.065), C(1200, 690, 0.095, 0.07));
      break;
    case "extend":
      c(350, 1190, 0.36, 0.13);
      break;
    case "error":
      c(310, 130, 0.38, 0.12, 0, "triangle");
      break;
  }
}
var J = null,
  ea = 0;
function It() {
  ea++;
  try {
    J?.stop();
  } catch {}
  J = null;
}
async function qu(e, folder = "voice") {
  if ((It(), !$ || !m || e < 1 || !Number.isSafeInteger(e))) return;
  let a = ea;
  try {
    let t = await fetch("./" + folder + "/" + e + ".mp3", {
      cache: "no-cache",
    });
    if (!t.ok) return;
    let d = await m.decodeAudioData(await t.arrayBuffer());
    if (a !== ea || !$) return;
    ((J = m.createBufferSource()), (J.buffer = d), J.connect(q), J.start());
  } catch {}
}
var Vc = null,
  vc = 0;
function stopComment() {
  vc++;
  try { Vc?.stop(); } catch {}
  Vc = null;
}
async function pu(e) {
  if (!$ || !m || e < 1 || !Number.isSafeInteger(e)) return;
  let a = ++vc;
  try {
    try {
      Vc?.stop();
    } catch {}
    let t = await fetch("./comments/" + e + ".mp3", { cache: "no-cache" });
    if (!t.ok) return;
    let d = await m.decodeAudioData(await t.arrayBuffer());
    if (a !== vc || !$) return;
    ((Vc = m.createBufferSource()), (Vc.buffer = d), Vc.connect(q), Vc.start());
  } catch {}
}
var j = [90, 64, 40],
  oa = [1, 91, 155];
function ne(e) {
  return j.map((a, t) =>
    Array.isArray(e?.[t])
      ? [
          ...new Set(
            e[t].filter(
              (d) =>
                Number.isInteger(d) &&
                d >= 0 &&
                (d < a || (d >= 195 && d <= 99999)),
            ),
          ),
        ]
      : [],
  );
}
function ha(e) {
  let a = {};
  if (!e || typeof e != "object") return a;
  for (let [t, d] of Object.entries(e)) {
    let u = Number(t);
    if (
      !Number.isInteger(u) ||
      u < 1 ||
      u > 99999 ||
      !d ||
      !Number.isInteger(d.r) ||
      d.r < 0 ||
      d.r > 2 ||
      (u < 195 && (u < oa[d.r] || u >= oa[d.r] + j[d.r]))
    )
      continue;
    let o =
      typeof d.text == "string"
        ? d.text.trim().replace(/\s+/gu, " ").slice(0, 95)
        : "";
    (o || d.deleted) && (a[u] = { r: d.r, text: o, deleted: !!d.deleted });
  }
  return a;
}
function ua(e, a = {}, t = []) {
  let d = Array.from({ length: j[e] }, (u, o) => {
    let l = o + oa[e];
    return {
      id: l,
      index: o,
      text: a[l]?.text || t[o],
      deleted: !!a[l]?.deleted,
    };
  });
  for (let u of Object.keys(a)) {
    let o = Number(u);
    o >= 195 &&
      a[u].r === e &&
      d.push({ id: o, index: o, text: a[u].text, deleted: !!a[u].deleted });
  }
  return d.filter((u) => !u.deleted);
}
var Sa = (e, a) =>
  j.map((t, d) => ua(d, a).filter((u) => !e[d].includes(u.index)).length);
var ga = [
    "\u0427\u0442\u043e \u043d\u043e\u0447\u044c\u044e \u0448\u0435\u043f\u0447\u0435\u0442 \u0445\u043e\u043b\u043e\u0434\u0438\u043b\u044c\u043d\u0438\u043a \u0447\u0435\u043b\u043e\u0432\u0435\u043a\u0443 \u043d\u0430 \u0434\u0438\u0435\u0442\u0435?",
    "\u041a\u0430\u043a \u043d\u0430\u0437\u043e\u0432\u0443\u0442 \u044d\u043b\u0438\u0442\u043d\u044b\u0439 \u0416\u041a \u043c\u0435\u0436\u0434\u0443 \u0434\u0432\u0443\u043c\u044f \u0433\u0430\u0440\u0430\u0436\u0430\u043c\u0438?",
    "\u0427\u0442\u043e \u043d\u0430 \u0441\u0430\u043c\u043e\u043c \u0434\u0435\u043b\u0435 \u0433\u0443\u0434\u0438\u0442 \u0432 \u0442\u0440\u0443\u0431\u0430\u0445 \u0432 \u0442\u0440\u0438 \u043d\u043e\u0447\u0438?",
    "\u0427\u0442\u043e \u043d\u0435 \u0441\u0442\u043e\u0438\u0442 \u043a\u0440\u0438\u0447\u0430\u0442\u044c \u0432\u043e \u0432\u0440\u0435\u043c\u044f \u043c\u0430\u0441\u0441\u0430\u0436\u0430?",
    "\u0427\u0442\u043e \u043a\u043e\u0442 \u0437\u0430\u043a\u0430\u0437\u0430\u043b \u0441 \u0442\u0432\u043e\u0435\u0439 \u043a\u0430\u0440\u0442\u044b?",
    "\u0427\u0435\u0433\u043e \u0431\u043e\u0438\u0442\u0441\u044f \u043e\u0445\u0440\u0430\u043d\u043d\u0438\u043a \u0424\u0443\u0440\u0440\u0438-\u0442\u044e\u0440\u044c\u043c\u044b?",
    "\u0427\u0442\u043e \u043d\u0430\u043f\u0438\u0441\u0430\u043d\u043e \u043d\u0430 \u043e\u0431\u0440\u0430\u0442\u043d\u043e\u0439 \u0441\u0442\u043e\u0440\u043e\u043d\u0435 \u041b\u0443\u043d\u044b?",
    "\u0427\u0442\u043e \u043b\u0435\u0436\u0438\u0442 \u0432 \u0430\u043f\u0442\u0435\u0447\u043a\u0435 \u0443 \u0442\u0430\u043c\u0430\u0434\u044b?",
    "\u0417\u0430\u0447\u0435\u043c \u0433\u0440\u043e\u0431\u043e\u0432\u0449\u0438\u043a\u0443 \u043a\u0430\u0440\u0442\u0430 \u043f\u043e\u0441\u0442\u043e\u044f\u043d\u043d\u043e\u0433\u043e \u043a\u043b\u0438\u0435\u043d\u0442\u0430?",
    "\u041a\u0430\u043a \u043d\u0430\u0437\u043e\u0432\u0443\u0442 \u0444\u0438\u043b\u044c\u043c \u0443\u0436\u0430\u0441\u043e\u0432 \u043f\u0440\u043e \u0442\u0432\u043e\u0439 \u043f\u043e\u0434\u044a\u0435\u0437\u0434?",
    "\u0427\u0442\u043e \u043f\u043e\u043f\u0443\u0433\u0430\u0439 \u0440\u0430\u0441\u0441\u043a\u0430\u0437\u0430\u043b \u043e \u0445\u043e\u0437\u044f\u0438\u043d\u0435 \u043d\u0430 \u0434\u043e\u043f\u0440\u043e\u0441\u0435?",
    "\u041f\u043e\u0447\u0435\u043c\u0443 \u0431\u0430\u043d\u043a \u0441\u0430\u043c \u0437\u0430\u0431\u043b\u043e\u043a\u0438\u0440\u043e\u0432\u0430\u043b \u0442\u0432\u043e\u0439 Tinder?",
    "\u0427\u0442\u043e \u0441\u043a\u0430\u0436\u0435\u0442 \u043f\u0440\u0438\u0432\u0438\u0434\u0435\u043d\u0438\u0435, \u0443\u0432\u0438\u0434\u0435\u0432 \u0446\u0435\u043d\u0443 \u0430\u0440\u0435\u043d\u0434\u044b?",
    "\u041a\u0430\u043a\u0430\u044f \u0443\u0441\u043b\u0443\u0433\u0430 \u0432 \u043e\u0442\u0435\u043b\u0435 \u0437\u0432\u0443\u0447\u0438\u0442 \u043a\u0430\u043a \u0443\u0433\u0440\u043e\u0437\u0430?",
    "\u0427\u0442\u043e \u0441\u043a\u0430\u0437\u0430\u0442\u044c, \u0447\u0442\u043e\u0431\u044b \u044d\u043a\u0437\u043e\u0440\u0446\u0438\u0441\u0442 \u0432\u0435\u0440\u043d\u0443\u043b \u0434\u0435\u043d\u044c\u0433\u0438?",
    "\u0417\u0430 \u0447\u0442\u043e \u0438\u0437 \u0430\u0434\u0430 \u043c\u043e\u0433\u0443\u0442 \u0432\u044b\u0433\u043d\u0430\u0442\u044c \u0441 \u043f\u043e\u0437\u043e\u0440\u043e\u043c?",
    "\u041a\u0430\u043a\u043e\u0439 \u0442\u043e\u0441\u0442 \u0437\u0430\u0441\u0442\u0430\u0432\u0438\u043b \u043f\u043e\u043a\u043e\u0439\u043d\u0438\u043a\u0430 \u043f\u0440\u0438\u0441\u0435\u0441\u0442\u044c?",
    "\u0427\u0442\u043e \u0433\u0440\u0430\u0431\u0438\u0442\u0435\u043b\u044c \u043e\u0441\u0442\u0430\u0432\u0438\u043b \u0442\u0435\u0431\u0435 \u0438\u0437 \u0436\u0430\u043b\u043e\u0441\u0442\u0438?",
    "\u0417\u0430\u0447\u0435\u043c \u043f\u0438\u0440\u0430\u0442\u0443 \u0432\u0442\u043e\u0440\u043e\u0439 \u043f\u043e\u043f\u0443\u0433\u0430\u0439?",
    "\u0427\u0442\u043e \u0441\u043a\u0430\u0436\u0435\u0442 \u0432\u0440\u0430\u0447, \u0435\u0441\u043b\u0438 \u043f\u0440\u0438\u043b\u043e\u0436\u0438\u0442\u044c \u0441\u0442\u0435\u0442\u043e\u0441\u043a\u043e\u043f \u043a \u0431\u043e\u0440\u0449\u0443?",
    "\u0417\u0430 \u0447\u0442\u043e \u0442\u0435\u0431\u044f \u0437\u0430\u0431\u0430\u043d\u044f\u0442 \u0432 \u0441\u0438\u043c\u0443\u043b\u044f\u0442\u043e\u0440\u0435 \u0444\u0435\u0440\u043c\u044b?",
    "\u041a\u0430\u043a\u043e\u0435 \u0441\u043e\u043e\u0431\u0449\u0435\u043d\u0438\u0435 \u043e\u0442 \u0434\u043e\u043c\u043e\u0444\u043e\u043d\u0430 \u0437\u0430\u0441\u0442\u0430\u0432\u0438\u0442 \u043f\u0435\u0440\u0435\u0435\u0445\u0430\u0442\u044c?",
    "\u041a\u0430\u043a \u043d\u0430\u0437\u043e\u0432\u0443\u0442 \u0441\u0435\u0440\u0438\u0430\u043b \u043e \u043f\u0440\u043e\u043f\u0430\u0432\u0448\u0438\u0445 \u043d\u043e\u0441\u043a\u0430\u0445?",
    "\u041e \u0447\u0451\u043c \u043c\u043e\u043b\u0438\u0442 \u043f\u043e\u0441\u043b\u0435\u0434\u043d\u044f\u044f \u043f\u0435\u043b\u044c\u043c\u0435\u0448\u043a\u0430 \u0432 \u043a\u0430\u0441\u0442\u0440\u044e\u043b\u0435?",
    "\u041a\u0430\u043a\u043e\u0439 \u0437\u0432\u0443\u043a \u043f\u043e\u0440\u0430 \u0437\u0430\u043f\u0440\u0435\u0442\u0438\u0442\u044c \u0432 \u043d\u0430\u0448\u0435\u043c Discord?",
    "\u0427\u0442\u043e \u043d\u0435\u043b\u044c\u0437\u044f \u0434\u0430\u0440\u0438\u0442\u044c \u043d\u0430 \u043f\u0435\u0440\u0432\u043e\u043c \u0441\u0432\u0438\u0434\u0430\u043d\u0438\u0438 \u0441 \u0411\u0430\u0431\u043a\u043e\u0439 \u041a.?",
    "\u0427\u0442\u043e \u043e\u0431\u044b\u0447\u043d\u043e \u0441\u043a\u0440\u044b\u0432\u0430\u0435\u0442\u0441\u044f \u0437\u0430 \u0441\u043b\u043e\u0432\u0430\u043c\u0438 \u00ab\u044f \u0443\u0436\u0435 \u0432 \u043b\u0438\u0444\u0442\u0435\u00bb?",
    "\u0427\u0442\u043e \u0434\u0435\u043b\u0430\u0442\u044c, \u0435\u0441\u043b\u0438 \u0442\u0432\u043e\u0439 \u0434\u0438\u043b\u0435\u0440 \u0442\u0435\u043f\u0435\u0440\u044c \u0432\u0435\u0434\u0451\u0442 \u0439\u043e\u0433\u0443?",
    "\u041a\u0430\u043a\u043e\u0439 \u043f\u0430\u0440\u043e\u043b\u044c \u0431\u0430\u0431\u0443\u0448\u043a\u0430 \u0441\u0442\u0435\u0441\u043d\u044f\u0435\u0442\u0441\u044f \u0447\u0438\u0442\u0430\u0442\u044c \u0432\u0441\u043b\u0443\u0445?",
    "\u0427\u0442\u043e \u043f\u0440\u043e\u0448\u0435\u043f\u0442\u0430\u043b \u043f\u0430\u043b\u0430\u0447 \u0432\u043e \u0432\u0440\u0435\u043c\u044f \u043e\u0431\u0435\u0434\u0435\u043d\u043d\u043e\u0433\u043e \u043f\u0435\u0440\u0435\u0440\u044b\u0432\u0430?",
    "\u041a\u0430\u043a \u043e\u043f\u0440\u0430\u0432\u0434\u0430\u0442\u044c \u0447\u0435\u043a \u0437\u0430 \u041f\u043e\u0440\u0442\u0430\u043b \u0432 \u043a\u043e\u043c\u0430\u043d\u0434\u0438\u0440\u043e\u0432\u043a\u0435?",
    "\u0417\u0430 \u0447\u0442\u043e \u043d\u0430 \u0441\u0430\u043c\u043e\u043c \u0434\u0435\u043b\u0435 \u043f\u043b\u0430\u0442\u044f\u0442 \u0434\u0435\u043f\u0443\u0442\u0430\u0442\u0430\u043c?",
    "\u0427\u0442\u043e \u043d\u0430\u043f\u0438\u0441\u0430\u043d\u043e \u043c\u0435\u043b\u043a\u0438\u043c \u0448\u0440\u0438\u0444\u0442\u043e\u043c \u043d\u0430 \u043a\u0430\u0440\u0442\u0435 \u0441\u043e\u043a\u0440\u043e\u0432\u0438\u0449?",
    "\u041a\u0442\u043e \u043d\u0430 \u0440\u0430\u0439\u043e\u043d\u0435 \u043a\u0440\u044b\u0448\u0443\u0435\u0442 \u0433\u043e\u043b\u0443\u0431\u0435\u0439?",
    "\u0417\u0430\u0447\u0435\u043c \u0441\u0430\u043d\u0442\u0435\u0445\u043d\u0438\u043a\u0443 \u043a\u043e\u043b\u044c\u0446\u0435\u0432\u0430\u044f \u043b\u0430\u043c\u043f\u0430?",
    "\u041a\u0430\u043a\u043e\u0439 \u0437\u0430\u043f\u0430\u0445 \u043c\u043e\u0436\u043d\u043e \u043d\u0430\u0437\u0432\u0430\u0442\u044c \u0432\u0430\u043b\u044e\u0442\u043e\u0439 \u043e\u0431\u0449\u0430\u0433\u0438?",
    "\u0427\u0435\u043c \u0437\u0430\u043a\u043e\u043d\u0447\u0438\u043b\u0441\u044f \u043f\u0435\u0440\u0432\u044b\u0439 \u043a\u043e\u0440\u043f\u043e\u0440\u0430\u0442\u0438\u0432 \u0432 \u043c\u043e\u0440\u0433\u0435?",
    "\u041f\u043e\u0447\u0435\u043c\u0443 \u0438\u043d\u043e\u043f\u043b\u0430\u043d\u0435\u0442\u044f\u043d\u0435 \u0432\u0435\u0440\u043d\u0443\u043b\u0438 \u0442\u0435\u0431\u044f \u0441 \u0447\u0435\u043a\u043e\u043c?",
    "\u041e \u0447\u0451\u043c \u043c\u0435\u0447\u0442\u0430\u0435\u0442 \u043e\u0434\u0438\u043d\u043e\u043a\u0430\u044f \u0448\u0430\u0443\u0440\u043c\u0430 \u0432 \u0447\u0435\u0442\u044b\u0440\u0435 \u0443\u0442\u0440\u0430?",
    "\u0427\u0442\u043e \u043d\u0435\u043b\u044c\u0437\u044f \u0433\u043e\u0432\u043e\u0440\u0438\u0442\u044c, \u043f\u043e\u043a\u0430 \u0434\u0440\u0443\u0433 \u0441\u0442\u0440\u0438\u0436\u0451\u0442 \u0442\u0435\u0431\u0435 \u0447\u0451\u043b\u043a\u0443?",
    "\u041a\u0430\u043a\u0430\u044f \u0444\u0440\u0430\u0437\u0430 \u043f\u043e\u0433\u0443\u0431\u0438\u0442 \u043d\u043e\u0432\u0443\u044e \u0441\u0442\u043e\u043c\u0430\u0442\u043e\u043b\u043e\u0433\u0438\u044e?",
    "\u041f\u043e\u0447\u0435\u043c\u0443 \u0432 \u0430\u0434\u0443 \u0431\u043e\u044f\u0442\u0441\u044f \u043f\u043e\u043d\u0435\u0434\u0435\u043b\u044c\u043d\u0438\u043a\u0430?",
    "\u041a\u0430\u043a \u0431\u044b \u0437\u0432\u0443\u0447\u0430\u043b \u0433\u0438\u043c\u043d \u043f\u043e\u0445\u043c\u0435\u043b\u044c\u044f?",
    "\u0427\u0442\u043e \u043f\u0438\u0448\u0435\u0442 \u0432 \u0440\u0435\u0437\u044e\u043c\u0435 \u0447\u0435\u043b\u043e\u0432\u0435\u043a, \u043a\u043e\u0442\u043e\u0440\u044b\u0439 \u0443\u043c\u0435\u0435\u0442 \u043b\u0435\u0436\u0430\u0442\u044c?",
    "\u041e \u0447\u0451\u043c \u0432\u0440\u0451\u0442 \u0442\u0432\u043e\u0439 \u0444\u0438\u0442\u043d\u0435\u0441-\u0431\u0440\u0430\u0441\u043b\u0435\u0442?",
    "\u0427\u0442\u043e \u0441\u043a\u0430\u0437\u0430\u043b \u0431\u044b \u0443\u043d\u0438\u0442\u0430\u0437 \u043f\u043e\u0441\u043b\u0435 \u0442\u0440\u0435\u0442\u044c\u0435\u0433\u043e \u0431\u0435\u043b\u044f\u0448\u0430?",
    "\u041a\u0430\u043a\u043e\u0435 \u0437\u0432\u0430\u043d\u0438\u0435 \u0437\u0430\u0441\u043b\u0443\u0436\u0438\u043b \u0442\u0432\u043e\u0439 \u0434\u0438\u0432\u0430\u043d?",
    "\u0427\u0442\u043e \u0432 \u0434\u043e\u043c\u0435 \u0445\u043e\u043b\u043e\u0441\u0442\u044f\u043a\u0430 \u043f\u0435\u0440\u0432\u044b\u043c \u043e\u0431\u0440\u0435\u043b\u043e \u0440\u0430\u0437\u0443\u043c?",
    "\u0427\u0442\u043e \u0437\u0430\u043a\u0430\u0437\u0430\u0442\u044c \u0432 \u0431\u0430\u0440\u0435 \u043d\u0430 \u0441\u043e\u0431\u0441\u0442\u0432\u0435\u043d\u043d\u043e\u043c \u0440\u0430\u0437\u0432\u043e\u0434\u0435?",
    "\u0427\u0435\u0433\u043e \u043d\u0435 \u0436\u0434\u0451\u0448\u044c \u0443\u0441\u043b\u044b\u0448\u0430\u0442\u044c \u0438\u0437 \u043f\u0440\u0438\u043c\u0435\u0440\u043e\u0447\u043d\u043e\u0439?",
    "\u0417\u0430 \u0447\u0442\u043e \u0444\u043e\u043a\u0443\u0441\u043d\u0438\u043a\u0430 \u0443\u0432\u043e\u043b\u0438\u043b\u0438 \u0438\u0437 \u0431\u0443\u0445\u0433\u0430\u043b\u0442\u0435\u0440\u0438\u0438?",
    "\u0427\u0442\u043e \u0445\u0443\u0436\u0435 \u0433\u043e\u043b\u043e\u0433\u043e \u0441\u043e\u0441\u0435\u0434\u0430 \u0432 \u043b\u0438\u0444\u0442\u0435?",
    "\u041a\u0430\u043a \u0437\u0432\u0443\u0447\u0438\u0442 \u043a\u043b\u044f\u0442\u0432\u0430 \u0431\u043e\u043b\u044c\u0448\u0435 \u043d\u0435 \u0431\u0440\u0430\u0442\u044c \u0432 \u0434\u043e\u043b\u0433?",
    "\u0427\u0442\u043e \u0441\u043f\u0440\u0430\u0448\u0438\u0432\u0430\u044e\u0442 \u043d\u0430 \u0441\u043e\u0431\u0435\u0441\u0435\u0434\u043e\u0432\u0430\u043d\u0438\u0438 \u0432 \u0441\u0435\u043a\u0442\u0443?",
    "\u041a\u0430\u043a\u043e\u0435 \u043f\u0440\u043e\u043a\u043b\u044f\u0442\u0438\u0435 \u043d\u0430\u043b\u043e\u0436\u0438\u043b \u0431\u044b \u043b\u0435\u043d\u0438\u0432\u044b\u0439 \u043a\u043e\u043b\u0434\u0443\u043d?",
    "\u0427\u0442\u043e \u043d\u0430\u043f\u0438\u0441\u0430\u0442\u044c \u043d\u0430 \u0433\u0435\u0440\u0431\u0435 \u043d\u0430\u0448\u0435\u0439 \u043a\u043e\u043c\u043f\u0430\u043d\u0438\u0438?",
    "\u0417\u0430\u0447\u0435\u043c \u0442\u0430\u043a\u0441\u0438\u0441\u0442 \u0432\u043e\u0437\u0438\u0442 \u0432 \u0431\u0430\u0433\u0430\u0436\u043d\u0438\u043a\u0435 \u0444\u0430\u0442\u0443?",
    "\u041a\u0430\u043a\u0443\u044e \u043f\u0440\u0438\u0432\u044b\u0447\u043a\u0443 \u0442\u0432\u043e\u0439 \u0434\u0432\u043e\u0439\u043d\u0438\u043a \u043f\u043e\u043f\u0440\u043e\u0441\u0438\u043b \u043d\u0435 \u043a\u043e\u043f\u0438\u0440\u043e\u0432\u0430\u0442\u044c?",
    "\u0427\u0442\u043e \u043d\u0430\u0448\u0451\u043b \u0431\u044b \u0430\u0440\u0445\u0435\u043e\u043b\u043e\u0433 \u043f\u043e\u0434 \u0442\u0432\u043e\u0435\u0439 \u043a\u0440\u043e\u0432\u0430\u0442\u044c\u044e?",
    "\u041a\u0430\u043a\u043e\u0439 \u0448\u0442\u0440\u0430\u0444 \u043f\u043e\u0440\u0430 \u0432\u0432\u0435\u0441\u0442\u0438 \u0432 \u043e\u0431\u0449\u0435\u043c \u0447\u0430\u0442\u0435?",
    "\u0427\u0442\u043e \u043e\u0442\u0432\u0435\u0442\u0438\u0442 \u0431\u043e\u0433 \u043d\u0430 \u0442\u0432\u043e\u0451 \u00ab\u042f \u0431\u043e\u043b\u044c\u0448\u0435 \u043d\u0435 \u043f\u044c\u044e\u00bb?",
    "\u0417\u0430\u0447\u0435\u043c \u0422\u043e\u043a\u0441\u0438\u043a\u0430\u043c \u0440\u043e\u0434\u0438\u0442\u0435\u043b\u044c\u0441\u043a\u0438\u0439 \u043a\u043e\u043c\u0438\u0442\u0435\u0442?",
    "\u0417\u0430 \u0447\u0442\u043e \u0431\u0430\u0442\u044e\u0448\u043a\u0430 \u043f\u0440\u043e\u0441\u0438\u0442 \u043f\u0435\u0440\u0435\u0432\u043e\u0434 \u0431\u0435\u0437 \u043a\u043e\u043c\u043c\u0435\u043d\u0442\u0430\u0440\u0438\u044f?",
    "\u041f\u043e\u0447\u0435\u043c\u0443 \u0431\u0443\u0445\u0433\u0430\u043b\u0442\u0435\u0440\u0438\u044f \u043f\u0440\u043e\u0441\u0438\u0442 \u0432\u0435\u0440\u043d\u0443\u0442\u044c \u0448\u0442\u0430\u043d\u044b?",
    "\u041a\u0430\u043a\u043e\u0439 \u0433\u043e\u0441\u0442\u044c \u0437\u0430\u0441\u0442\u0430\u0432\u0438\u043b \u0436\u0435\u043d\u0438\u0445\u0430 \u043b\u0435\u0437\u0442\u044c \u0432 \u0432\u0435\u043d\u0442\u0438\u043b\u044f\u0446\u0438\u044e?",
    "\u0427\u0442\u043e \u0441\u043a\u0430\u0437\u0430\u043b\u0430 \u0431\u044b \u0443\u043c\u043d\u0430\u044f \u043a\u043e\u043b\u043e\u043d\u043a\u0430 \u043f\u043e\u0441\u043b\u0435 \u043f\u043e\u043a\u0443\u043f\u043a\u0438 \u0413\u0430\u0447\u0438\u043f\u043b\u043e\u0434\u0430?",
    "\u041f\u043e\u0447\u0435\u043c\u0443 \u0434\u044c\u044f\u0432\u043e\u043b \u0432\u0435\u0440\u043d\u0443\u043b \u0442\u0432\u043e\u044e \u0434\u0443\u0448\u0443 \u043f\u043e \u0433\u0430\u0440\u0430\u043d\u0442\u0438\u0438?",
    "\u041a\u0430\u043a\u043e\u0439 \u0437\u0430\u043f\u0440\u043e\u0441 \u043d\u0430\u043f\u0443\u0433\u0430\u043b \u0440\u0435\u0436\u0438\u043c \u0438\u043d\u043a\u043e\u0433\u043d\u0438\u0442\u043e?",
    "\u0427\u0442\u043e \u0443\u0432\u0438\u0434\u0438\u0442 \u0433\u0430\u0434\u0430\u043b\u043a\u0430 \u0432 \u0438\u0441\u0442\u043e\u0440\u0438\u0438 \u0442\u0432\u043e\u0438\u0445 \u043f\u0435\u0440\u0435\u0432\u043e\u0434\u043e\u0432?",
    "\u041a\u0430\u043a\u0430\u044f \u043d\u0430\u0434\u043f\u0438\u0441\u044c \u043d\u0430 \u043a\u0430\u0440\u0442\u0435 \u0437\u0430\u0441\u0442\u0430\u0432\u0438\u0442 \u0442\u0435\u0431\u044f \u043d\u0435\u043c\u0435\u0434\u043b\u0435\u043d\u043d\u043e \u0441\u043f\u0440\u044f\u0442\u0430\u0442\u044c\u0441\u044f?",
    "\u0427\u0442\u043e \u0430\u0434\u0432\u043e\u043a\u0430\u0442 \u043f\u043e\u0441\u043e\u0432\u0435\u0442\u043e\u0432\u0430\u043b \u0441\u0440\u043e\u0447\u043d\u043e \u043f\u0440\u043e\u0433\u043b\u043e\u0442\u0438\u0442\u044c?",
    "\u041a\u0430\u043a \u043d\u0430\u0437\u0432\u0430\u0442\u044c \u043a\u043e\u043a\u0442\u0435\u0439\u043b\u044c \u0438\u0437 \u043e\u0441\u0442\u0430\u0442\u043a\u043e\u0432 \u0441\u043e \u0441\u0442\u043e\u043b\u0430?",
    "\u041f\u043e\u0447\u0435\u043c\u0443 \u0437\u043e\u043c\u0431\u0438 \u0431\u0440\u0435\u0437\u0433\u0443\u044e\u0442 \u0442\u0432\u043e\u0438\u043c\u0438 \u043c\u043e\u0437\u0433\u0430\u043c\u0438?",
    "\u041a\u0430\u043a \u0440\u0435\u043a\u043b\u0430\u043c\u0438\u0440\u043e\u0432\u0430\u0442\u044c \u043c\u0438\u043a\u0440\u043e\u0437\u0430\u0439\u043c \u043d\u0430 \u043f\u043e\u0445\u043e\u0440\u043e\u043d\u044b?",
    "\u041a\u0430\u043a \u0441\u043f\u0430\u043b\u0438\u043b\u0441\u044f \u0438\u0433\u0440\u043e\u043a \u0441 \u043d\u0438\u043a\u043e\u043c \u00ab\u0428\u043c\u0430\u043b\u044c\u00bb?",
    "\u0427\u0442\u043e \u043f\u043e\u0434\u0430\u0440\u0438\u0442\u044c \u0431\u044b\u0432\u0448\u0435\u043c\u0443, \u0447\u0442\u043e\u0431\u044b \u043e\u043d \u0433\u043e\u0434 \u0445\u043e\u0434\u0438\u043b \u043f\u043e \u0441\u0443\u0434\u0430\u043c?",
    "\u0417\u0430\u0447\u0435\u043c \u0442\u0430\u043c\u0430\u0434\u0430 \u0432\u0437\u044f\u043b \u043d\u0430 \u0441\u0432\u0430\u0434\u044c\u0431\u0443 \u044e\u0440\u0438\u0441\u0442\u0430?",
    "\u0421 \u0447\u0435\u0433\u043e \u043d\u0430\u0447\u0438\u043d\u0430\u0435\u0442\u0441\u044f \u0445\u0443\u0434\u0448\u0430\u044f \u0430\u0443\u0434\u0438\u043e\u043a\u043d\u0438\u0433\u0430 \u043f\u0440\u043e \u0422\u0440\u043e\u043b\u043b\u0435\u0439\u0431\u0443\u0441?",
    "\u0427\u0442\u043e \u043e\u0442\u043f\u0443\u0433\u043d\u0443\u043b\u043e \u043f\u0440\u0438\u0437\u0440\u0430\u043a\u0430 \u0432 \u0442\u0432\u043e\u0435\u0439 \u043a\u0432\u0430\u0440\u0442\u0438\u0440\u0435?",
    "\u0427\u0435\u043c\u0443 \u0443\u0447\u0430\u0442 \u043d\u0430 \u043a\u0443\u0440\u0441\u0435 \u00ab\u0423\u0432\u0435\u0440\u0435\u043d\u043d\u043e\u0441\u0442\u044c \u0437\u0430 \u043c\u0438\u043b\u043b\u0438\u043e\u043d \u0442\u044b\u0441\u044f\u0447 \u0440\u0430\u0437\u00bb?",
    "\u041a\u0435\u043c \u0440\u0430\u0431\u043e\u0442\u0430\u0435\u0442 \u043a\u043e\u0442 \u0432 \u0424\u0443\u0440\u0440\u0438-\u0442\u044e\u0440\u044c\u043c\u0435?",
    "\u0417\u0430\u0447\u0435\u043c \u0442\u0435\u0431\u0435 \u0443\u0442\u0440\u043e\u043c \u0447\u0435\u043a \u0438\u0437 \u043b\u043e\u043c\u0431\u0430\u0440\u0434\u0430 \u0438 \u0447\u0443\u0436\u0430\u044f \u0447\u0435\u043b\u044e\u0441\u0442\u044c?",
    "\u0427\u0442\u043e \u043f\u0438\u0448\u0443\u0442 \u0432 \u0447\u0430\u0442\u0435 \u043b\u044e\u0434\u0435\u0439, \u043f\u0440\u0438\u0442\u0432\u043e\u0440\u044f\u0432\u0448\u0438\u0445\u0441\u044f \u0442\u0440\u0435\u0437\u0432\u044b\u043c\u0438?",
    "\u041d\u0430 \u0447\u0451\u043c \u043d\u0435 \u0445\u043e\u0447\u0435\u0442\u0441\u044f \u0432\u0438\u0434\u0435\u0442\u044c \u043d\u0430\u0434\u043f\u0438\u0441\u044c \u00ab\u0411/\u0443\u00bb?",
    "\u041a\u0430\u043a\u043e\u0439 \u0433\u0440\u0435\u0445 \u043a\u0430\u0440\u0430\u0435\u0442\u0441\u044f \u0432\u0435\u0447\u043d\u043e\u0439 \u0441\u0442\u0430\u0436\u0438\u0440\u043e\u0432\u043a\u043e\u0439 \u0432 \u041c\u0424\u0426?",
    "\u0427\u0442\u043e \u043d\u0430\u043f\u0438\u0441\u0430\u0442\u044c \u0432 \u0430\u043d\u043a\u0435\u0442\u0435, \u0447\u0442\u043e\u0431\u044b \u043f\u0440\u0438\u0448\u0451\u043b \u0443\u0447\u0430\u0441\u0442\u043a\u043e\u0432\u044b\u0439?",
    "\u0417\u0430\u0447\u0435\u043c \u0441\u043e\u0441\u0435\u0434\u0443 \u0432 \u0431\u0430\u043d\u0435 \u0434\u0438\u043f\u043b\u043e\u043c?",
    "\u041a\u0430\u043a \u043d\u0430\u0437\u043e\u0432\u0443\u0442 \u0434\u043e\u043a\u0443\u043c\u0435\u043d\u0442\u0430\u043b\u043a\u0443 \u043f\u0440\u043e \u043d\u0430\u043b\u043e\u0433\u043e\u0432\u0443\u044e \u0438 \u0417\u043b\u043e\u0431\u0443\u0441\u0442\u0430?",
    "\u041f\u043e\u0447\u0435\u043c\u0443 \u043c\u0430\u0441\u0441\u0430\u0436\u0438\u0441\u0442 \u0441\u0430\u043c \u0437\u0430\u043f\u0438\u0441\u0430\u043b\u0441\u044f \u043a \u043f\u0441\u0438\u0445\u043e\u043b\u043e\u0433\u0443?",
    "\u041a\u0430\u043a\u043e\u0439 \u0432\u043e\u043f\u0440\u043e\u0441 \u043d\u0430 \u043f\u043e\u043b\u0438\u0433\u0440\u0430\u0444\u0435 \u0440\u0430\u0437\u0432\u0430\u043b\u0438\u0442 \u043d\u0430\u0448\u0443 \u0434\u0440\u0443\u0436\u0431\u0443?"
  ],
  ka = [
    "\u042f \u0445\u043e\u0442\u0435\u043b \u043d\u0430\u043f\u0438\u0441\u0430\u0442\u044c \u00ab\u043f\u0440\u043e\u0449\u0430\u0439\u00bb, \u043d\u043e \u0430\u0432\u0442\u043e\u0437\u0430\u043c\u0435\u043d\u0430 \u0432\u044b\u0434\u0430\u043b\u0430\u2026",
    "\u0412\u0441\u0451 \u043e\u0441\u0442\u0430\u043d\u0435\u0442\u0441\u044f \u0432 \u0441\u0430\u0443\u043d\u0435. \u041a\u0440\u043e\u043c\u0435\u2026",
    "\u041d\u0430\u0448 \u0431\u0440\u0430\u043a \u0441\u043f\u0430\u0441\u043b\u0430 \u043e\u0434\u043d\u0430 \u0444\u0440\u0430\u0437\u0430 \u0441\u0430\u043d\u0442\u0435\u0445\u043d\u0438\u043a\u0430\u2026",
    "\u0411\u0430\u0442\u044e\u0448\u043a\u0430 \u0443\u0436\u0435 \u043f\u0440\u043e\u0441\u0442\u0438\u043b \u043c\u0435\u043d\u044f, \u043d\u043e \u044f \u0432\u0441\u043f\u043e\u043c\u043d\u0438\u043b \u043f\u0440\u043e\u2026",
    "\u0412 \u0440\u0435\u0437\u044e\u043c\u0435 \u044f \u0441\u0442\u0440\u0435\u0441\u0441\u043e\u0443\u0441\u0442\u043e\u0439\u0447\u0438\u0432\u044b\u0439. \u0412 \u0436\u0438\u0437\u043d\u0438 \u044f\u2026",
    "\u041e\u043d\u0430 \u043f\u043e\u043f\u0440\u043e\u0441\u0438\u043b\u0430 \u0443\u0434\u0438\u0432\u0438\u0442\u044c \u0435\u0451 \u0432 \u043f\u043e\u0441\u0442\u0435\u043b\u0438. \u042f \u0434\u043e\u0441\u0442\u0430\u043b\u2026",
    "\u0425\u0443\u0436\u0435 \u0432\u043e\u043b\u043e\u0441\u0430 \u0432 \u0441\u0443\u043f\u0435 \u0442\u043e\u043b\u044c\u043a\u043e\u2026",
    "\u0412 \u043c\u0430\u0441\u0441\u0430\u0436\u043d\u043e\u043c \u0441\u0430\u043b\u043e\u043d\u0435 \u043c\u0435\u043d\u044f \u043f\u043e\u043f\u0440\u043e\u0441\u0438\u043b\u0438\u2026",
    "\u041d\u0430 \u043c\u043e\u0435\u0439 \u043c\u043e\u0433\u0438\u043b\u0435 \u0431\u0443\u0434\u0435\u0442 \u0441\u0441\u044b\u043b\u043a\u0430 \u043d\u0430\u2026",
    "\u0416\u0435\u043d\u0438\u0445 \u0437\u0430\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0435\u0442\u0441\u044f, \u043f\u043e\u0442\u043e\u043c\u0443 \u0447\u0442\u043e \u043f\u0440\u044f\u043c\u043e \u0441\u0435\u0439\u0447\u0430\u0441\u2026",
    "\u041f\u043e\u0441\u043b\u0435 \u0431\u0430\u0440\u0430 \u0432 \u0442\u0435\u043b\u0435\u0444\u043e\u043d\u0435 \u043e\u0434\u0438\u043d \u0431\u0443\u0434\u0438\u043b\u044c\u043d\u0438\u043a \u0441 \u043f\u043e\u0434\u043f\u0438\u0441\u044c\u044e\u2026",
    "\u041c\u0430\u043c, \u043a\u043e\u0436\u0430\u043d\u0430\u044f \u043c\u0430\u0441\u043a\u0430 \u043c\u043d\u0435 \u043d\u0443\u0436\u043d\u0430 \u0434\u043b\u044f\u2026",
    "\u041c\u043d\u0435 \u043f\u0435\u0440\u0435\u0441\u0442\u0430\u043b\u0438 \u0434\u043e\u0432\u0435\u0440\u044f\u0442\u044c \u0434\u0435\u043d\u044c\u0433\u0438, \u043a\u043e\u0433\u0434\u0430 \u044f \u043a\u0443\u043f\u0438\u043b\u2026",
    "\u0414\u0430\u0442\u044c \u0431\u0430\u0431\u0443\u0448\u043a\u0435 \u043f\u0430\u0440\u043e\u043b\u044c \u043e\u0442 Wi-Fi \u043f\u043e\u043c\u0435\u0448\u0430\u043b\u043e\u2026",
    "\u0412\u0445\u043e\u0434 \u043d\u0430 \u0432\u0435\u0447\u0435\u0440\u0438\u043d\u043a\u0443 \u0441\u0442\u0440\u043e\u0433\u043e \u043f\u043e\u2026",
    "\u041d\u0430\u0442\u0430\u0448, \u0442\u0432\u043e\u0439 \u043c\u0443\u0436 \u0431\u044b\u043b \u0433\u043e\u043b\u044b\u0439, \u043f\u043e\u0442\u043e\u043c\u0443 \u0447\u0442\u043e \u043c\u044b\u2026",
    "\u0417\u0430\u0447\u0435\u043c \u0442\u044b \u043f\u0440\u0438\u0432\u044f\u0437\u0430\u043b \u043a \u043b\u044e\u0441\u0442\u0440\u0435\u2026",
    "\u0417\u0430\u043a\u0430\u0436\u0438\u0442\u0435 \u0434\u0432\u0430 \u0433\u0440\u043e\u0431\u0430 \u0438 \u043f\u043e\u043b\u0443\u0447\u0438\u0442\u0435 \u0432 \u043f\u043e\u0434\u0430\u0440\u043e\u043a\u2026",
    "\u041c\u043e\u0439 \u0438\u0434\u0435\u0430\u043b\u044c\u043d\u044b\u0439 \u043f\u0430\u0440\u0442\u043d\u0451\u0440 \u043e\u0431\u044f\u0437\u0430\u043d \u0443\u043c\u0435\u0442\u044c\u2026",
    "\u041c\u044b \u0431\u044b \u0432\u0435\u0440\u043d\u0443\u043b\u0438 \u0434\u0435\u043d\u044c\u0433\u0438 \u0437\u0430 \u043a\u0443\u0440\u0441 \u0443\u0441\u043f\u0435\u0445\u0430, \u043d\u043e\u2026",
    "\u041d\u0430 \u043f\u0435\u0440\u0432\u043e\u043c \u0445\u043e\u0434\u0435 \u0432 \u0425\u0440\u044f\u043a\u043e\u043f\u043e\u043b\u0438\u0438 \u044f \u043f\u043e \u043f\u0440\u0438\u0432\u044b\u0447\u043a\u0435\u2026",
    "\u0410\u0434\u043c\u0438\u043d\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044f \u0437\u043e\u043e\u043f\u0430\u0440\u043a\u0430 \u043f\u0440\u043e\u0441\u0438\u0442 \u0431\u043e\u043b\u044c\u0448\u0435 \u043d\u0435\u2026",
    "\u041f\u0430\u043f\u0430 \u0441\u043a\u0430\u0437\u0430\u043b, \u0447\u0442\u043e \u0433\u043e\u0440\u0434\u0438\u0442\u0441\u044f \u043c\u043d\u043e\u0439. \u041e\u043a\u0430\u0437\u0430\u043b\u043e\u0441\u044c\u2026",
    "\u041d\u043e\u0447\u044c\u044e \u0431\u0430\u043d\u043a \u043f\u0440\u0438\u0441\u043b\u0430\u043b \u0421\u041c\u0421 \u00ab\u041d\u0430\u043c \u0442\u043e\u0436\u0435 \u0441\u043c\u0435\u0448\u043d\u043e, \u043d\u043e\u2026\u00bb",
    "\u041f\u043e \u043f\u044f\u0442\u043d\u0438\u0446\u0430\u043c \u0432 \u043d\u0430\u0448\u0435\u043c \u043e\u0444\u0438\u0441\u0435 \u0440\u0430\u0437\u0440\u0435\u0448\u0430\u0435\u0442\u0441\u044f\u2026",
    "\u041a\u043b\u044f\u043d\u0443\u0441\u044c \u0433\u043e\u0432\u043e\u0440\u0438\u0442\u044c \u043f\u0440\u0430\u0432\u0434\u0443 \u0438 \u043d\u0438\u0447\u0435\u0433\u043e \u043a\u0440\u043e\u043c\u0435\u2026",
    "\u0414\u043b\u044f \u0431\u0435\u0441\u043f\u043b\u0430\u0442\u043d\u043e\u0439 \u0434\u043e\u0441\u0442\u0430\u0432\u043a\u0438 \u044f \u0434\u043e\u043a\u0443\u043f\u0438\u043b\u2026",
    "\u0412\u043c\u0435\u0441\u0442\u043e \u00ab\u0413\u043e\u0440\u044c\u043a\u043e!\u00bb \u0441\u0432\u0438\u0434\u0435\u0442\u0435\u043b\u044c \u043e\u0440\u0430\u043b\u2026",
    "\u041c\u0438\u043a\u0440\u043e\u0444\u043e\u043d \u0431\u044b\u043b \u0432\u043a\u043b\u044e\u0447\u0451\u043d. \u0422\u0435\u043f\u0435\u0440\u044c \u0432\u0441\u0435 \u0437\u043d\u0430\u044e\u0442, \u043a\u0430\u043a \u044f\u2026",
    "\u0412 \u0430\u043d\u043a\u0435\u0442\u0435 \u0437\u043d\u0430\u043a\u043e\u043c\u0441\u0442\u0432 \u0441 \u0444\u043e\u0442\u043e \u043b\u0443\u0447\u0448\u0435 \u0443\u0431\u0440\u0430\u0442\u044c\u2026",
    "\u041f\u043e\u0441\u043b\u0435 \u0434\u0435\u0441\u044f\u0442\u0438 \u0448\u0443\u043c\u0435\u0442\u044c \u043c\u043e\u0436\u043d\u043e, \u0442\u043e\u043b\u044c\u043a\u043e \u0435\u0441\u043b\u0438\u2026",
    "\u0420\u0435\u0439\u0441 \u0437\u0430\u0434\u0435\u0440\u0436\u0430\u043d. \u041e\u0431\u0430 \u043f\u0438\u043b\u043e\u0442\u0430\u2026",
    "\u0412 \u0441\u0430\u043c\u044b\u0439 \u0440\u0430\u0437\u0433\u0430\u0440 \u043f\u0430\u0440\u0442\u0438\u0438 \u0443\u043c\u043d\u0430\u044f \u043a\u043e\u043b\u043e\u043d\u043a\u0430 \u0441\u043a\u0430\u0437\u0430\u043b\u0430\u2026",
    "\u0415\u0441\u043b\u0438 \u044f \u043e\u043f\u044f\u0442\u044c \u043d\u0430\u043f\u0438\u0448\u0443 \u0431\u044b\u0432\u0448\u0435\u0439, \u0441\u043c\u0435\u043b\u043e\u2026",
    "\u041d\u0435 \u0434\u0435\u043b\u0430\u0439 \u0442\u0430\u0442\u0443 \u0443 \u0447\u0435\u043b\u043e\u0432\u0435\u043a\u0430, \u043a\u043e\u0442\u043e\u0440\u044b\u0439\u2026",
    "\u041a\u0432\u0430\u0440\u0442\u0438\u0440\u0443 \u043f\u043e\u043b\u0443\u0447\u0438\u0442 \u0442\u043e\u0442, \u043a\u0442\u043e \u043d\u0430 \u043f\u043e\u043c\u0438\u043d\u043a\u0430\u0445 \u043f\u0435\u0440\u0432\u044b\u043c\u2026",
    "\u041c\u043e\u0451 \u0441\u0430\u043c\u043e\u0435 \u0431\u0435\u0441\u043f\u043e\u043b\u0435\u0437\u043d\u043e\u0435 \u0434\u043e\u0441\u0442\u0438\u0436\u0435\u043d\u0438\u0435 \u0437\u0430 \u0433\u043e\u0434 \u2014 \u044d\u0442\u043e\u2026",
    "\u042f \u043d\u0435 \u0436\u0430\u0434\u043d\u044b\u0439. \u041f\u0440\u043e\u0441\u0442\u043e \u0442\u044b \u043d\u0435 \u0443\u0447\u043b\u0430 \u0432 \u0441\u0447\u0451\u0442\u0435\u2026",
    "\u041a\u0443\u0440\u044c\u0435\u0440 \u043e\u0441\u0442\u0430\u0432\u0438\u043b \u0443 \u0434\u0432\u0435\u0440\u0438 \u043f\u043e\u0441\u044b\u043b\u043a\u0443, \u0430 \u043d\u0430 \u043d\u0435\u0439\u2026",
    "\u0422\u044b \u043d\u0430\u0432\u0441\u0435\u0433\u0434\u0430 \u043e\u0441\u0442\u0430\u043d\u0435\u0448\u044c\u0441\u044f \u0442\u0435\u043c, \u043a\u0442\u043e \u043d\u0430 \u0441\u043f\u043e\u0440\u2026",
    "\u041d\u0430\u0432\u0438\u0433\u0430\u0442\u043e\u0440 \u043e\u0442\u043a\u0430\u0437\u0430\u043b\u0441\u044f \u0441\u0442\u0440\u043e\u0438\u0442\u044c \u043c\u0430\u0440\u0448\u0440\u0443\u0442 \u0438 \u0441\u043a\u0430\u0437\u0430\u043b\u2026",
    "\u0418\u0437\u0432\u0438\u043d\u0438\u0442\u0435 \u0437\u0430 \u043f\u0440\u043e\u0433\u043d\u043e\u0437 \u043f\u043e\u0433\u043e\u0434\u044b. \u0412\u0435\u0434\u0443\u0449\u0438\u0439 \u0434\u0443\u043c\u0430\u043b, \u0447\u0442\u043e\u2026",
    "\u0417\u0430\u0442\u043e \u0432 \u043e\u0442\u043f\u0443\u0441\u043a\u0435 \u043c\u044b \u0443\u0437\u043d\u0430\u043b\u0438, \u043a\u0430\u043a\u2026",
    "\u042f \u0443\u0436\u0435 \u0443\u0445\u043e\u0434\u0438\u043b, \u043a\u043e\u0433\u0434\u0430 \u0438\u0437 \u0433\u0440\u043e\u0431\u0430 \u0434\u043e\u043d\u0435\u0441\u043b\u043e\u0441\u044c\u2026",
    "\u0414\u043e\u043a\u0442\u043e\u0440, \u0443 \u043c\u0435\u043d\u044f \u0430\u043b\u043b\u0435\u0440\u0433\u0438\u044f \u043d\u0430\u2026",
    "\u041c\u0435\u0436\u0434\u0443 \u043d\u0430\u043c\u0438, \u0430\u043d\u043e\u043d\u0438\u043c\u043d\u044b\u0435 \u0441\u043f\u043b\u0435\u0442\u043d\u0438\u043a\u0438 \u0432\u0447\u0435\u0440\u0430\u2026",
    "\u041a \u0441\u0442\u043e\u043d\u0430\u043c \u0437\u0430 \u0441\u0442\u0435\u043d\u043e\u0439 \u0434\u043e\u0431\u0430\u0432\u0438\u043b\u0441\u044f \u0437\u0432\u0443\u043a\u2026",
    "\u041f\u043e \u0434\u043e\u0433\u043e\u0432\u043e\u0440\u0443 \u043a\u043e\u0442 \u043f\u043e\u043b\u0443\u0447\u0430\u0435\u0442 \u043f\u0440\u0430\u0432\u043e\u2026",
    "\u0417\u0430 \u044d\u0442\u0443 \u043d\u043e\u0447\u044c \u043c\u043d\u0435 \u0441\u0442\u044b\u0434\u043d\u043e \u0442\u043e\u043b\u044c\u043a\u043e \u0437\u0430\u2026",
    "\u0417\u0430\u0432\u0442\u0440\u0430 \u043d\u0430\u0447\u043d\u0443 \u043d\u043e\u0432\u0443\u044e \u0436\u0438\u0437\u043d\u044c. \u0421\u0435\u0433\u043e\u0434\u043d\u044f \u0437\u0430\u043a\u043e\u043f\u0430\u044e\u2026",
    "\u041c\u043e\u044f \u043b\u0438\u0447\u043d\u0430\u044f \u0436\u0438\u0437\u043d\u044c \u043a\u0430\u043a \u0434\u043e\u0441\u0442\u0430\u0432\u043a\u0430 \u0438\u0437 \u041a\u0438\u0442\u0430\u044f, \u0432\u0435\u0434\u044c\u2026",
    "\u0410\u043d\u0438\u043c\u0430\u0442\u043e\u0440 \u0441\u043d\u044f\u043b \u0433\u043e\u043b\u043e\u0432\u0443 \u0438 \u0441\u043f\u0440\u043e\u0441\u0438\u043b\u2026",
    "\u0422\u0430\u0431\u043b\u0435\u0442\u043a\u0438 \u0440\u0430\u0431\u043e\u0442\u0430\u044e\u0442. \u0412\u0447\u0435\u0440\u0430 \u044f \u0432\u043f\u0435\u0440\u0432\u044b\u0435\u2026",
    "\u041c\u0435\u043d\u044f \u0432\u044b\u0433\u043d\u0430\u043b\u0438 \u0438\u0437 \u043a\u0430\u0440\u0430\u043e\u043a\u0435 \u0437\u0430 \u043f\u0435\u0441\u043d\u044e \u043f\u0440\u043e\u2026",
    "\u0412\u043c\u0435\u0441\u0442\u043e \u0437\u0430\u043b\u043e\u0433\u0430 \u0445\u043e\u0437\u044f\u0438\u043d \u043a\u0432\u0430\u0440\u0442\u0438\u0440\u044b \u043f\u043e\u043f\u0440\u043e\u0441\u0438\u043b\u2026",
    "\u041a\u043e\u0433\u0434\u0430 \u0440\u0430\u0437\u0431\u043e\u0433\u0430\u0442\u0435\u044e, \u043d\u0430\u0437\u043b\u043e \u0441\u043e\u0441\u0435\u0434\u044f\u043c \u043a\u0443\u043f\u043b\u044e\u2026",
    "\u0412\u0430\u0448\u0430 \u0447\u0435\u0441\u0442\u044c, \u044f \u0438\u043c\u0435\u044e \u043f\u0440\u0430\u0432\u043e \u043d\u0430\u2026",
    "\u041f\u043e\u043b\u0438\u0446\u0438\u044f \u043d\u0430\u0437\u0432\u0430\u043b\u0430 \u044d\u0442\u043e \u0445\u0443\u043b\u0438\u0433\u0430\u043d\u0441\u0442\u0432\u043e\u043c, \u0430 \u044f \u043d\u0430\u0437\u044b\u0432\u0430\u044e\u2026",
    "\u0417\u0430 \u0434\u043e\u043f\u043b\u0430\u0442\u0443 \u0432 \u044d\u0442\u043e\u043c \u043e\u0442\u0435\u043b\u0435 \u043c\u043e\u0436\u043d\u043e\u2026",
    "\u041d\u0430 \u0442\u0430\u043c\u043e\u0436\u043d\u0435 \u0438\u0437 \u043c\u043e\u0435\u0433\u043e \u0447\u0435\u043c\u043e\u0434\u0430\u043d\u0430 \u0432\u044b\u043b\u0435\u0437\u2026",
    "\u041f\u043e\u043a\u0430 \u0432\u0441\u0435 \u0437\u0430\u0433\u0430\u0434\u044b\u0432\u0430\u043b\u0438 \u0436\u0435\u043b\u0430\u043d\u0438\u044f, \u0434\u0435\u0434 \u0443\u0441\u043f\u0435\u043b\u2026",
    "\u041f\u043e\u0434 \u043a\u0440\u043e\u0432\u0430\u0442\u044c\u044e \u0432\u0437\u0440\u043e\u0441\u043b\u043e\u0433\u043e \u0447\u0435\u043b\u043e\u0432\u0435\u043a\u0430 \u0432\u0441\u0435\u0433\u0434\u0430 \u0435\u0441\u0442\u044c\u2026",
    "\u041b\u0438\u0444\u0442 \u0437\u0430\u0441\u0442\u0440\u044f\u043b. \u041c\u0443\u0436\u0447\u0438\u043d\u0430 \u0432 \u043a\u043e\u0441\u0442\u044e\u043c\u0435 \u043c\u0435\u0434\u0432\u0435\u0434\u044f \u043d\u0430\u0447\u0430\u043b\u2026",
    "\u0425\u043e\u0447\u0443 \u0442\u0430\u043a\u0443\u044e \u0436\u0435 \u0443\u0432\u0435\u0440\u0435\u043d\u043d\u043e\u0441\u0442\u044c, \u043a\u0430\u043a \u0443 \u0447\u0435\u043b\u043e\u0432\u0435\u043a\u0430, \u043a\u043e\u0442\u043e\u0440\u044b\u0439\u2026"
  ],
  wa = [
    "\u0422\u0440\u0438 \u0432\u0435\u0449\u0438 \u0438\u0437 \u0442\u0432\u043e\u0435\u0433\u043e \u043a\u0430\u0440\u043c\u0430\u043d\u0430, \u0441\u043e\u0440\u0432\u0430\u0432\u0448\u0438\u0435 \u0441\u0432\u0430\u0434\u044c\u0431\u0443",
    "\u0422\u0440\u0438 \u0421\u041c\u0421 \u0431\u044b\u0432\u0448\u0435\u043c\u0443 \u043f\u043e \u043c\u0435\u0440\u0435 \u043e\u043f\u044c\u044f\u043d\u0435\u043d\u0438\u044f",
    "\u0425\u0443\u0434\u0448\u0438\u0439 \u0431\u0440\u043e\u0441\u043e\u043a \u043a\u0443\u0431\u0438\u043a\u043e\u0432. \u0427\u0442\u043e \u0442\u044b \u0441\u043a\u0430\u0437\u0430\u043b \u0434\u043e, \u0432\u043e \u0432\u0440\u0435\u043c\u044f \u0438 \u043f\u043e\u0441\u043b\u0435?",
    "\u0422\u0440\u0438 \u0441\u0442\u0430\u0434\u0438\u0438 \u0442\u043e\u0440\u0433\u0430 \u0441 \u0434\u044c\u044f\u0432\u043e\u043b\u043e\u043c \u0437\u0430 \u0434\u0443\u0448\u0443 \u0432 70 \u0440\u0443\u0431\u043b\u0435\u0439",
    "\u0422\u0440\u0438 \u0441\u0442\u0440\u043e\u0447\u043a\u0438 \u0438\u0437 \u043e\u0431\u044a\u044f\u0441\u043d\u0438\u0442\u0435\u043b\u044c\u043d\u043e\u0439 \u043f\u044c\u044f\u043d\u043e\u0433\u043e \u043a\u043b\u043e\u0443\u043d\u0430",
    "\u0422\u0440\u0438 \u0436\u0435\u043b\u0430\u043d\u0438\u044f, \u043e\u0442 \u043a\u043e\u0442\u043e\u0440\u044b\u0445 \u0440\u044b\u0431\u043a\u0430 \u0432\u044b\u0437\u043e\u0432\u0435\u0442 \u043f\u043e\u043b\u0438\u0446\u0438\u044e",
    "\u0422\u0440\u0438 \u0437\u0430\u043f\u0438\u0441\u0438 \u0438\u0437 \u0434\u043d\u0435\u0432\u043d\u0438\u043a\u0430 \u043f\u0440\u043e\u043f\u0430\u0432\u0448\u0435\u0433\u043e \u0442\u0430\u043c\u0430\u0434\u044b",
    "\u0422\u0440\u0438 \u043f\u0440\u0438\u0447\u0438\u043d\u044b \u043d\u0435 \u043e\u0441\u0432\u044f\u0449\u0430\u0442\u044c \u0442\u0432\u043e\u044e \u043c\u0430\u0448\u0438\u043d\u0443",
    "\u0422\u0440\u0438 \u0432\u0435\u0449\u0438 \u043d\u0430 \u0442\u0443\u043c\u0431\u043e\u0447\u043a\u0435, \u043f\u043e\u0441\u043b\u0435 \u043a\u043e\u0442\u043e\u0440\u044b\u0445 \u0433\u043e\u0441\u0442\u044c \u0441\u0431\u0435\u0436\u0438\u0442",
    "\u0422\u0440\u0438 \u0432\u0441\u0451 \u0431\u043e\u043b\u0435\u0435 \u0441\u0442\u0440\u0430\u043d\u043d\u044b\u0445 \u0437\u0432\u0443\u043a\u0430 \u0438\u0437 \u0441\u043e\u0441\u0435\u0434\u043d\u0435\u0433\u043e \u043d\u043e\u043c\u0435\u0440\u0430",
    "\u0422\u0440\u0438 \u0444\u0440\u0430\u0437\u044b, \u043f\u0440\u0435\u0432\u0440\u0430\u0442\u0438\u0432\u0448\u0438\u0435 \u043f\u043e\u0435\u0437\u0434\u043a\u0443 \u043d\u0430 \u0422\u0440\u043e\u043b\u043b\u0435\u0439\u0431\u0443\u0441 \u0432 \u0434\u043e\u043f\u0440\u043e\u0441",
    "\u0422\u0440\u0438 \u0443\u0441\u043b\u0443\u0433\u0438 \u0442\u0430\u0440\u0438\u0444\u0430 \u00ab\u0412\u0441\u0451 \u0432\u043a\u043b\u044e\u0447\u0435\u043d\u043e, \u0441\u043e\u0432\u0435\u0441\u0442\u044c \u0432\u044b\u043a\u043b\u044e\u0447\u0435\u043d\u0430\u00bb",
    "\u0422\u0440\u0438 \u0437\u0430\u043f\u0440\u043e\u0441\u0430 \u0432 \u043f\u043e\u0438\u0441\u043a\u0435 \u043f\u043e\u0441\u043b\u0435 \u0447\u0443\u0436\u043e\u0433\u043e \u043a\u043e\u0440\u043f\u043e\u0440\u0430\u0442\u0438\u0432\u0430",
    "\u0422\u0440\u0438 \u0444\u0440\u0430\u0437\u044b \u0431\u043e\u0441\u0441\u0430 \u0434\u043e, \u0432\u043e \u0432\u0440\u0435\u043c\u044f \u0438 \u043f\u043e\u0441\u043b\u0435 \u043f\u0440\u043e\u0432\u0435\u0440\u043a\u0438",
    "\u041f\u043b\u0430\u043d \u043c\u0435\u0441\u0442\u0438 \u0441\u043e\u0441\u0435\u0434\u0443 \u0441 \u0434\u0440\u0435\u043b\u044c\u044e \u0432 \u0442\u0440\u0451\u0445 \u0448\u0430\u0433\u0430\u0445",
    "\u0422\u0440\u0438 \u0441\u043a\u0430\u043d\u0434\u0430\u043b\u044c\u043d\u044b\u0445 \u043f\u0443\u043d\u043a\u0442\u0430 \u0438\u0437 \u0434\u0435\u0434\u043e\u0432\u0430 \u0437\u0430\u0432\u0435\u0449\u0430\u043d\u0438\u044f",
    "\u0422\u0440\u0438 \u0442\u0430\u0431\u043b\u0438\u0447\u043a\u0438 \u0443 \u0432\u0445\u043e\u0434\u0430 \u0432 \u0434\u0435\u0448\u0451\u0432\u044b\u0439 \u0441\u043f\u0430-\u043e\u0442\u0435\u043b\u044c",
    "\u0422\u0440\u0438 \u043f\u0440\u0438\u0447\u0438\u043d\u044b \u0442\u0432\u043e\u0435\u0433\u043e \u0431\u0430\u043d\u0430 \u043d\u0430 \u0441\u0430\u0439\u0442\u0435 \u0437\u043d\u0430\u043a\u043e\u043c\u0441\u0442\u0432",
    "\u0422\u0440\u0438 \u043e\u0431\u044a\u044f\u0432\u043b\u0435\u043d\u0438\u044f \u0432 \u0441\u0443\u043f\u0435\u0440\u043c\u0430\u0440\u043a\u0435\u0442\u0435 \u0432 \u0434\u0435\u043d\u044c \u0430\u043f\u043e\u043a\u0430\u043b\u0438\u043f\u0441\u0438\u0441\u0430",
    "\u0422\u0440\u0438 \u0441\u0442\u0440\u043e\u0447\u043a\u0438 \u0438\u0437 \u043e\u0442\u0437\u044b\u0432\u0430 \u043d\u0430 \u0432\u0435\u0447\u0435\u0440\u0438\u043d\u043a\u0443 \u0434\u043b\u044f \u0432\u0437\u0440\u043e\u0441\u043b\u044b\u0445",
    "\u0422\u0440\u0438 \u0441\u0435\u043a\u0440\u0435\u0442\u0430 \u0442\u0430\u043a\u0441\u0438\u0441\u0442\u0430 \u0437\u0430 \u043f\u0435\u0440\u0432\u044b\u0435 400 \u043c\u0435\u0442\u0440\u043e\u0432",
    "\u0422\u0440\u0438 \u043e\u043f\u0440\u0430\u0432\u0434\u0430\u043d\u0438\u044f \u0437\u0430 \u0432\u043d\u0435\u0437\u0430\u043f\u043d\u0443\u044e \u043f\u043e\u043a\u0443\u043f\u043a\u0443 \u041f\u043e\u0440\u0442\u0430\u043b\u0430",
    "\u0422\u0440\u0438 \u0432\u043e\u043f\u0440\u043e\u0441\u0430 \u043f\u0441\u0438\u0445\u043e\u043b\u043e\u0433\u0430, \u043f\u0440\u0435\u0436\u0434\u0435 \u0447\u0435\u043c \u043e\u043d \u0432\u0435\u0440\u043d\u0443\u043b \u0434\u0435\u043d\u044c\u0433\u0438",
    "\u0422\u0440\u0438 \u0441\u043e\u0431\u044b\u0442\u0438\u044f \u043c\u0435\u0436\u0434\u0443 \u00ab\u043f\u043e \u043e\u0434\u043d\u043e\u0439\u00bb \u0438 \u043f\u043e\u043a\u0443\u043f\u043a\u043e\u0439 \u043a\u043e\u0437\u044b",
    "\u0422\u0440\u0438 \u043a\u043b\u044f\u0442\u0432\u044b \u0436\u0435\u043d\u0438\u0445\u0430 \u043f\u043e\u0434 \u0434\u0430\u0432\u043b\u0435\u043d\u0438\u0435\u043c",
    "\u00ab\u041f\u0440\u043e\u0441\u0442\u043e \u043d\u0435\u0443\u0434\u0430\u0447\u043d\u043e \u0441\u0435\u043b\u00bb. \u0422\u0440\u0438 \u043d\u0430\u0445\u043e\u0434\u043a\u0438 \u043d\u0430 \u0440\u0435\u043d\u0442\u0433\u0435\u043d\u0435",
    "\u0422\u0440\u0438 \u043f\u0440\u0438\u0447\u0438\u043d\u044b \u0443\u0432\u043e\u043b\u044c\u043d\u0435\u043d\u0438\u044f \u0442\u0432\u043e\u0435\u0433\u043e \u0430\u043d\u0433\u0435\u043b\u0430-\u0445\u0440\u0430\u043d\u0438\u0442\u0435\u043b\u044f",
    "\u0422\u0440\u0438 \u0432\u0435\u0449\u0438, \u043a\u043e\u0442\u043e\u0440\u044b\u0435 \u043d\u0435\u043b\u044c\u0437\u044f \u0432\u0435\u0437\u0442\u0438 \u0432 \u043e\u0434\u043d\u043e\u043c \u0447\u0435\u043c\u043e\u0434\u0430\u043d\u0435",
    "\u0422\u0440\u0438 \u0444\u0440\u0430\u0437\u044b \u0434\u043b\u044f \u0441\u0442\u043e\u043c\u0430\u0442\u043e\u043b\u043e\u0433\u0430 \u0438 \u0434\u043b\u044f \u043f\u043e\u0441\u0442\u0435\u043b\u0438",
    "\u0422\u0440\u0438 \u0441\u0440\u043e\u0447\u043d\u044b\u0435 \u043d\u043e\u0432\u043e\u0441\u0442\u0438 \u0438\u0437 \u0437\u043e\u043e\u043f\u0430\u0440\u043a\u0430",
    "\u0422\u0440\u0438 \u0432\u0435\u0449\u0438, \u043a\u043e\u0442\u043e\u0440\u044b\u0435 \u043c\u044b \u0431\u043e\u043b\u044c\u0448\u0435 \u043d\u0435 \u0434\u0435\u043b\u0430\u0435\u043c \u0432 \u043b\u0438\u0444\u0442\u0435",
    "\u0422\u0440\u0438 \u0441\u0442\u0430\u0434\u0438\u0438 \u043f\u0430\u043d\u0438\u043a\u0438 \u043f\u043e\u0441\u043b\u0435 \u0433\u043e\u043b\u043e\u0441\u043e\u0432\u043e\u0433\u043e \u0432 \u0440\u0430\u0431\u043e\u0447\u0438\u0439 \u0447\u0430\u0442",
    "\u0422\u0440\u0438 \u0440\u0435\u043f\u043b\u0438\u043a\u0438 \u0432\u043e\u0434\u0438\u0442\u0435\u043b\u044f \u043a\u0430\u0442\u0430\u0444\u0430\u043b\u043a\u0430 \u043f\u0430\u0441\u0441\u0430\u0436\u0438\u0440\u0443",
    "\u041e\u043f\u0438\u0448\u0438 \u0441\u0432\u043e\u0439 \u0433\u043e\u0440\u043e\u0434 \u0442\u0440\u0435\u043c\u044f \u043e\u0431\u0438\u0434\u043d\u044b\u043c\u0438 \u0441\u043b\u043e\u0432\u0430\u043c\u0438",
    "\u0422\u0440\u0438 \u0431\u043b\u044e\u0434\u0430 \u0440\u0435\u0441\u0442\u043e\u0440\u0430\u043d\u0430 \u00ab\u041d\u0435\u043f\u0440\u0438\u043b\u0438\u0447\u043d\u043e, \u043d\u043e \u0441\u044a\u0435\u0434\u043e\u0431\u043d\u043e\u00bb",
    "\u0422\u0440\u0438 \u043f\u043e\u043a\u0443\u043f\u043a\u0438. \u041a\u0430\u0441\u0441\u0438\u0440 \u0443\u0434\u0438\u0432\u0438\u043b\u0441\u044f, \u0438\u0441\u043f\u0443\u0433\u0430\u043b\u0441\u044f, \u0437\u0430\u0443\u0432\u0430\u0436\u0430\u043b",
    "\u0422\u0440\u0438 \u0434\u0438\u043f\u043b\u043e\u043c\u0430 \u0441\u0430\u043c\u043e\u0433\u043e \u043c\u0443\u0442\u043d\u043e\u0433\u043e \u0432\u0440\u0430\u0447\u0430 \u0432 \u0440\u0430\u0439\u043e\u043d\u0435",
    "\u0422\u0440\u0438 \u0433\u043b\u0430\u0432\u044b \u0438\u0437 \u043c\u0435\u043c\u0443\u0430\u0440\u043e\u0432 \u0441\u0442\u0440\u0430\u0443\u0441\u0430 \u043d\u0430 \u043c\u0430\u043b\u044c\u0447\u0438\u0448\u043d\u0438\u043a\u0435",
    "\u041d\u0430\u0448 \u0447\u0430\u0442 \u0432 \u043f\u043e\u043b\u043d\u043e\u0447\u044c, \u0432 \u0442\u0440\u0438 \u043d\u043e\u0447\u0438 \u0438 \u043d\u0430 \u043e\u0447\u043d\u043e\u0439 \u0441\u0442\u0430\u0432\u043a\u0435",
    "\u0422\u0440\u0438 \u043f\u0440\u0438\u0447\u0438\u043d\u044b, \u043f\u043e\u0447\u0435\u043c\u0443 \u0432\u0435\u0434\u0443\u0449\u0438\u0439 \u043d\u0435 \u0432\u0441\u0442\u0430\u0451\u0442 \u0438\u0437-\u0437\u0430 \u0441\u0442\u043e\u043b\u0430"
  ];
var I = re(se(), 1);
var H = class extends Error {
    constructor(a, t = 400) {
      (super(a), (this.status = t));
    }
  },
  L = (e, a, t) => {
    if (!e) throw new H(a, t);
  },
  da = (e) =>
    typeof e == "string"
      ? e
          .normalize("NFC")
          .replace(
            /[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2066-\u2069\ufeff]/g,
            "",
          )
          .trim()
          .replace(/\s+/gu, " ")
      : "",
  U = (e) => {
    let a = [...e];
    for (let t = a.length - 1; t > 0; t--) {
      let d = Math.floor(Math.random() * (t + 1));
      [a[t], a[d]] = [a[d], a[t]];
    }
    return a;
  },
  newsPrompts = [
    "Срочная новость: владельцы Троллейбуса объявили, что с понедельника…",
    "Гачиплод официально признали валютой. Первый курс обмена…",
    "В Фурри-тюрьме открыли пресс-службу, и её первый заголовок…",
    "Бабка К. стала министром Бонусов и сразу запретила…",
    "Злобуст дал интервью после исчезновения Портала. Он сказал…",
    "На Яндекс+ добавили кнопку «Миллион тысяч раз», которая…",
    "Владелец Шмали подал в суд на собственную карту за…",
    "В Хрякополии объявили день бесплатного Концерта, но зрители…",
    "Токсики выпустили официальное приложение, которое каждый раз…",
    "РуТube удалил самый популярный ролик про Бананчик, потому что…"
  ],
  nuancePrompts = [
    "Суперспособность: всегда находить свободное место. Нюанс…",
    "Суперспособность: понимать язык котов. Нюанс…",
    "Суперспособность: телепортироваться в Портал. Нюанс…",
    "Суперспособность: получать Бонус за каждый шаг. Нюанс…",
    "Суперспособность: становиться невидимым в Троллейбусе. Нюанс…",
    "Суперспособность: знать, где спрятан Гачиплод. Нюанс…",
    "Суперспособность: всегда выигрывать спор с Бабкой К. Нюанс…",
    "Суперспособность: превращать Токсиков в друзей. Нюанс…",
    "Суперспособность: запускать Концерт одним взглядом. Нюанс…",
    "Суперспособность: получать миллион тысяч рублей. Нюанс…"
  ],
  chainPrompts = [
    "Начало истории: маскот открыл дверь и увидел…",
    "Начало истории: в Троллейбусе внезапно объявили…",
    "Начало истории: Бабка К. положила на стол карту и сказала…",
    "Начало истории: Гачиплод оказался не фруктом, а…",
    "Начало истории: ведущий включил микрофон, и из него вышло…",
    "Начало истории: в Фурри-тюрьме нашли записку со словами…",
    "Начало истории: Портал сработал, но вместо пункта назначения…",
    "Начало истории: Злобуст подписал договор, в котором было написано…",
    "Начало истории: Токсики устроили собрание и решили…",
    "Начало истории: Концерт начался с того, что…"
  ],
  ra = [ga, ka, wa];
function xt(e) {
  let a = e.users.length,
    t = e.round - 1,
    d = ra[t],
    u = e.picks[t];
  if (t === 1 && e.extraMode) {
    let modePrompts = e.extraMode === "news" ? newsPrompts : e.extraMode === "chain" ? chainPrompts : nuancePrompts;
    u = u.map((o, i) => ({ ...o, text: modePrompts[i % modePrompts.length] }));
  }
  return (
    (e.history[t] = [...new Set([...e.history[t], ...u.map((o) => o.index)])]),
    u.slice(0, a)
  );
}
function Ct(e, a) {
  let t = ne(a.disabled),
    d = ne(a.history),
    u = ha(a.changes),
    o = Sa(t, u);
  ((e.history = ne(e.history)),
    (e.picks = ra.map((l, r) => {
      L(
        o[r] >= e.users.length,
        "\u0412\u043A\u043B\u044E\u0447\u0438 \u0435\u0449\u0451 \u0437\u0430\u0434\u0430\u043D\u0438\u044F \u0434\u043B\u044F \u0440\u0430\u0443\u043D\u0434\u0430 " +
          (r + 1) +
          ".",
      );
      let f = new Set([...e.history[r], ...d[r]]);
      e.history[r] = [...f];
      let i = ua(r, u, l).filter((P) => !t[r].includes(P.index)),
        S = [
          ...U(i.filter((P) => !f.has(P.index))),
          ...U(i.filter((P) => f.has(P.index))),
        ];
      return U(S.slice(0, e.users.length));
    })));
}
function Pa(e, a) {
  return {
    code: e,
    host: a,
    users: [],
    phase: "lobby",
    step: 0,
    round: 0,
    phaseEndsAt: 0,
    paused: 0,
    questions: [],
    pos: 0,
    votes: {},
    blocked: [],
    timed: !1,
    extraMode: null,
    eventId: null,
    teamMode: false,
    teamScores: [0, 0],
  };
}
var ya = (e, a) => e.users.find((t) => t.key === a),
  G = (e) => e.questions[e.pos],
  pe = (e) => G(e).ids.filter((a) => G(e).answers[a]),
  me = (e, a) => e.users.length === 2 || !G(e).ids.includes(a),
  Aa = (e, a) => e.questions.every((t) => !t.ids.includes(a) || !!t.answers[a]),
  ht = (e) => e.users.every((a) => Aa(e, a.id)),
  St = (e) => e.users.every((a) => !me(e, a.id) || e.votes[a.id] !== void 0);
function O(e, a, t) {
  (e.step++, (e.phase = a), (e.paused = 0), (e.phaseEndsAt = 0));
}
function Ma(e, a) {
  if (((e.pos = 0), e.round++, (e.votes = {}), e.round === 1)) {
    for (let o of e.users) o.score = 0;
    e.order = U(e.users.map((o) => o.id));
  }
  for (let o of e.users) o.before = o.score;
  e.previousOrder =
    e.round === 1
      ? U(e.order)
      : [...e.users]
          .sort((o, l) => o.score - l.score || o.id - l.id)
          .map((o) => o.id);
  let t = e.order,
    d = xt(e),
    u = t.length > 2 * e.round ? e.round : 1;
  ((e.questions = U(
    t.map((o, l) => ({
      ids: e.extraMode === "chain" ? [o, t.find((candidate) => e.users.find((user) => user.id === candidate)?.team !== e.users.find((user) => user.id === o)?.team) || t[(l + u) % t.length]] : U(e.teamMode ? [o, t.find((candidate) => e.users.find((user) => user.id === candidate)?.team !== e.users.find((user) => user.id === o)?.team) || t[(l + u) % t.length]] : [o, t[(l + u) % t.length]]),
      prompt: d[l].text,
      voice: d[l].id,
      modifier: ["normal", "double", "short", "last"][Math.floor(Math.random() * 4)],
      answers: {},
    })),
  )),
    O(e, "write", a));
}
function Le(e, a) {
  let t = G(e),
    d = t.ids.map((l, r) =>
      e.users.filter((f) => e.votes[f.id] === r).map((f) => f.id),
    ),
    u = Math.max(...d.map((l) => l.length)),
    o = d[0].length === d[1].length;
  ((t.result = t.ids.map((l, r) => {
    let f = d[r],
      i = f.length,
      S =
        pe(e).length === 1 && t.answers[l]
          ? 300
          : u > 0 && i === u
            ? o
              ? 150
              : 300
            : 0,
      P = (i * 100 + S) * e.round * (t.modifier === "double" ? 2 : 1),
      z = d[0].length + d[1].length,
      B = z > 0 && i * 100 >= z * 80 ? P / 5 : 0,
      Q = B ? U(e.users.filter((g) => g.id !== l))[0].id : null,
      V = P + B;
    return (
      (e.users.find((g) => g.id === l).score += V),
      e.teamMode && Number.isInteger(e.users.find((g) => g.id === l)?.team) && (e.teamScores[e.users.find((g) => g.id === l).team] += V),
      { count: i, points: V, voters: f, gift: B, giver: Q }
    );
  })),
    O(e, "reveal", a));
}
function la(e, a) {
  for (e.votes = {}; G(e) && !pe(e).length;) e.pos++;
  if (!G(e)) {
    O(e, e.round === 3 ? "end" : "board", a);
    return;
  }
  if (e.round === 3) {
    (O(e, "show", a), (e.phaseEndsAt = a + 5300));
    return;
  }
  if (pe(e).length < 2) {
    Le(e, a);
    return;
  }
  O(e, "vote", a);
}
function Ba(e, a) {
  switch (e.phase) {
    case "write":
      la(e, a);
      break;
    case "show":
      pe(e).length < 2 ? Le(e, a) : O(e, "vote", a);
      break;
    case "vote":
      Le(e, a);
      break;
    case "reveal":
      (e.pos++, la(e, a));
      break;
    case "board":
      Ma(e, a);
      break;
    default:
      throw new H(
        "\u042D\u0442\u0430\u043F \u0443\u0436\u0435 \u0437\u0430\u0432\u0435\u0440\u0448\u0438\u043B\u0441\u044F.",
      );
  }
}
function Fa(e, a) {
  return !e.paused && e.phaseEndsAt && a >= e.phaseEndsAt ? (Ba(e, a), !0) : !1;
}
function Da(e, a, t) {
  let { key: d, action: u } = a,
    o = d === e.host,
    l = ya(e, d);
  if (u === "join") {
    if (
      (L(
        !o && !e.blocked.includes(d),
        "\u0414\u043E\u0441\u0442\u0443\u043F \u043A \u043A\u043E\u043C\u043D\u0430\u0442\u0435 \u0437\u0430\u043A\u0440\u044B\u0442.",
        403,
      ),
      l)
    )
      return;
    (L(
      e.phase === "lobby",
      "\u0418\u0433\u0440\u0430 \u0443\u0436\u0435 \u043D\u0430\u0447\u0430\u043B\u0430\u0441\u044C. \u0414\u043E\u0436\u0434\u0438\u0441\u044C \u043D\u043E\u0432\u043E\u0439 \u043F\u0430\u0440\u0442\u0438\u0438.",
    ),
      L(
        e.users.length < 8,
        "\u041A\u043E\u043C\u043D\u0430\u0442\u0430 \u0437\u0430\u043F\u043E\u043B\u043D\u0435\u043D\u0430. \u0412\u0441\u0435 8 \u043C\u0435\u0441\u0442 \u0437\u0430\u043D\u044F\u0442\u044B.",
      ));
    let r = da(a.name),
      f = Number.isInteger(a.avatar) ? a.avatar : -1;
    (L(
      r && r.length <= 16,
      "\u0412\u0432\u0435\u0434\u0438 \u0438\u043c\u044f \u0434\u043b\u0438\u043d\u043e\u0439 \u0434\u043e 16 \u0441\u0438\u043c\u0432\u043e\u043b\u043e\u0432.",
    ),
      L(
        !e.users.some((i) => i.name.toLowerCase() === r.toLowerCase()),
        "\u0422\u0430\u043a\u043e\u0435 \u0438\u043c\u044f \u0443\u0436\u0435 \u0437\u0430\u043d\u044f\u0442\u043e. \u041f\u0440\u0438\u0434\u0443\u043c\u0430\u0439 \u0434\u0440\u0443\u0433\u043e\u0435.",
      ),
      L(
        f >= 0 && f < 8,
        "\u0412\u044b\u0431\u0435\u0440\u0438 \u0430\u0432\u0430\u0442\u0430\u0440\u043a\u0443 \u043f\u0435\u0440\u0435\u0434 \u0432\u0445\u043e\u0434\u043e\u043c.",
      ),
      L(
        !e.users.some((i) => i.avatar === f),
        "\u042d\u0442\u0430 \u0430\u0432\u0430\u0442\u0430\u0440\u043a\u0430 \u0443\u0436\u0435 \u0437\u0430\u043d\u044f\u0442\u0430. \u0412\u044b\u0431\u0435\u0440\u0438 \u0434\u0440\u0443\u0433\u0443\u044e.",
      ));
    const freeId = [0, 1, 2, 3, 4, 5, 6, 7].find(
      (i) => !e.users.some((S) => S.id === i),
    );
    e.users.push({ id: freeId, key: d, name: r, avatar: f, score: 0 });
    return;
  }
  if (
    (L(
      l || o,
      "\u0422\u044B \u0431\u043E\u043B\u044C\u0448\u0435 \u043D\u0435 \u0432 \u044D\u0442\u043E\u0439 \u043A\u043E\u043C\u043D\u0430\u0442\u0435.",
      403,
    ),
    u !== "state")
  ) {
    if (
      (L(
        a.step === e.step,
        "\u042D\u0442\u043E\u0442 \u044D\u0442\u0430\u043F \u0443\u0436\u0435 \u0437\u0430\u043A\u043E\u043D\u0447\u0438\u043B\u0441\u044F. \u041E\u0431\u043D\u043E\u0432\u043B\u044F\u044E \u0438\u0433\u0440\u0443\u2026",
        409,
      ),
      o && u === "pause" && !e.paused && !["lobby", "end"].includes(e.phase))
    ) {
      e.paused = t;
      return;
    }
    if (o && u === "resume" && e.paused) {
      (e.phaseEndsAt &&
        (e.phaseEndsAt =
          e.phase === "show" ? t + 5300 : e.phaseEndsAt + (t - e.paused)),
        (e.paused = 0));
      return;
    }
    if (
      (L(
        !e.paused || (o && ["close", "reset"].includes(u)),
        "\u0412\u0435\u0434\u0443\u0449\u0438\u0439 \u043F\u043E\u0441\u0442\u0430\u0432\u0438\u043B \u0438\u0433\u0440\u0443 \u043D\u0430 \u043F\u0430\u0443\u0437\u0443.",
        409,
      ),
      u === "leave" && l && e.phase === "lobby")
    ) {
      e.users = e.users.filter((r) => r !== l);
      return;
    }
    if (u === "answer" && l && e.phase === "write") {
      let r = e.questions[a.index];
      if (
        (L(
          Number.isInteger(a.index) && r?.ids.includes(l.id),
          "\u042D\u0442\u043E \u0437\u0430\u0434\u0430\u043D\u0438\u0435 \u0434\u0440\u0443\u0433\u043E\u0433\u043E \u0438\u0433\u0440\u043E\u043A\u0430.",
        ),
        L(
          !r.answers[l.id],
          "\u041E\u0442\u0432\u0435\u0442 \u0443\u0436\u0435 \u043F\u0440\u0438\u043D\u044F\u0442.",
        ),
        e.round === 3)
      ) {
        L(
          Array.isArray(a.text) && a.text.length === 3,
          "\u0417\u0430\u043F\u043E\u043B\u043D\u0438 \u0432\u0441\u0435 \u0442\u0440\u0438 \u0447\u0430\u0441\u0442\u0438.",
        );
        let f = a.text.map(da);
        (L(
          f.every((i) => i && i.length <= 48),
          "\u041A\u0430\u0436\u0434\u0430\u044F \u0447\u0430\u0441\u0442\u044C \u0434\u043E\u043B\u0436\u043D\u0430 \u0441\u043E\u0434\u0435\u0440\u0436\u0430\u0442\u044C \u043E\u0442 1 \u0434\u043E 48 \u0441\u0438\u043C\u0432\u043E\u043B\u043E\u0432.",
        ),
          (r.answers[l.id] = f));
      } else {
        let f = da(a.text);
        (L(
          f && f.length <= 80,
          "\u041D\u0443\u0436\u0435\u043D \u043E\u0442\u0432\u0435\u0442 \u0434\u043B\u0438\u043D\u043E\u0439 \u0434\u043E 80 \u0441\u0438\u043C\u0432\u043E\u043B\u043E\u0432.",
        ),
          (r.answers[l.id] = f));
      }
      ht(e) && la(e, t);
      return;
    }
    if (u === "vote" && l && e.phase === "vote") {
      let r = G(e),
        f = r.ids[a.index];
      (L(
        (e.users.length === 2 && a.index === -1) ||
          (me(e, l.id) &&
            Number.isInteger(a.index) &&
            f !== l.id &&
            !!r.answers[f]),
        "\u0417\u0430 \u044D\u0442\u043E\u0442 \u0432\u0430\u0440\u0438\u0430\u043D\u0442 \u0433\u043E\u043B\u043E\u0441\u043E\u0432\u0430\u0442\u044C \u043D\u0435\u043B\u044C\u0437\u044F.",
      ),
        L(
          e.votes[l.id] === void 0,
          "\u0422\u0432\u043E\u0439 \u0433\u043E\u043B\u043E\u0441 \u0443\u0436\u0435 \u0443\u0447\u0442\u0451\u043D.",
        ),
        (e.votes[l.id] = a.index),
        St(e) && Le(e, t));
      return;
    }
    if (
      (L(
        o,
        "\u042D\u0442\u043E \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0435 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E \u0442\u043E\u043B\u044C\u043A\u043E \u0432\u0435\u0434\u0443\u0449\u0435\u043C\u0443.",
        403,
      ),
      u === "kick" && e.phase === "lobby")
    ) {
      let r = e.users.find((f) => f.id === a.id && f.name === a.name);
      (L(
        !!r,
        "\u0418\u0433\u0440\u043E\u043A \u0443\u0436\u0435 \u0432\u044B\u0448\u0435\u043B.",
      ),
        (e.blocked = [...e.blocked.slice(-31), r.key]),
        (e.users = e.users.filter((f) => f !== r)));
    } else if (u === "start" && e.phase === "lobby")
      (L(
        e.users.length >= 2 && e.users.length <= 8,
        "\u041D\u0443\u0436\u043D\u043E \u043E\u0442 2 \u0434\u043E 8 \u0438\u0433\u0440\u043E\u043A\u043E\u0432.",
      ),
        Ct(e, a),
        (e.timed = !1),
        (e.extraMode = ["news", "nuance", "chain", null][Math.floor(Math.random() * 4)]),
        (e.eventId = Math.floor(Math.random() * 6)),
        (e.teamMode = !!a.teamMode && e.users.length % 2 === 0 && e.users.length >= 4),
        e.teamMode && U(e.users.map((r) => r.id)).forEach((id, i) => { const player = e.users.find((r) => r.id === id); if (player) player.team = i % 2; }),
        Ma(e, t));
    else if (u === "next") Ba(e, t);
    else if (u === "reset")
      ((e.round = 0),
        (e.pos = 0),
        (e.votes = {}),
        (e.questions = []),
        (e.extraMode = null),
        (e.eventId = null),
        (e.teamMode = false),
        (e.teamScores = [0, 0]),
        e.users.forEach((r) => (r.score = 0)),
        O(e, "lobby", t));
    else if (u === "close") O(e, "closed", t);
    else
      throw new H(
        "\u0421\u0435\u0439\u0447\u0430\u0441 \u044D\u0442\u043E \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0435 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E.",
      );
  }
}
function Ra(e, a, t) {
  let d = ya(e, a),
    u = a === e.host;
  L(
    u || d,
    "\u042D\u0442\u043E \u043C\u0435\u0441\u0442\u043E \u0431\u043E\u043B\u044C\u0448\u0435 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E.",
    403,
  );
  let o = {
    code: e.code,
    step: e.step,
    phase: e.phase,
    round: e.round,
    now: t,
    phaseEndsAt: e.phaseEndsAt,
    timed: e.timed,
    extraMode: e.extraMode || null,
    teamScores: e.teamMode ? e.teamScores : null,
    eventId: Number.isInteger(e.eventId) ? e.eventId : null,
    me: d?.id ?? null,
    paused: !!e.paused,
    users: e.users.map(
      ({ id: l, name: r, avatar: h, score: f, before: i, team: tm }) => ({
        id: l,
        name: r,
        avatar: Number.isInteger(h) ? h : l,
        score: f,
        before: i || 0,
        ...(e.teamMode && ["board", "end"].includes(e.phase) && Number.isInteger(tm) ? { team: tm } : {}),
        ready: e.phase === "write" && Aa(e, l),
      }),
    ),
  };
  if (
    (u && e.history && (o.history = e.history),
    (e.phase === "end" || e.phase === "board") &&
      (o.previousOrder = e.previousOrder),
    e.phase === "write" &&
      d &&
      (o.jobs = e.questions.flatMap((l, r) =>
        l.ids.includes(d.id)
          ? [{ index: r, prompt: l.prompt, text: l.answers[d.id] || "", previous: e.extraMode === "chain" && d.id === l.ids[1] ? (l.answers[l.ids[0]] || "") : "" }]
          : [],
      )),
    ["vote", "reveal", "show"].includes(e.phase))
  ) {
    let l = G(e),
      r = e.phase === "reveal";
    if (
      ((o.prompt = l.prompt),
      u &&
        (o.voiceId =
          l.voice ||
          1 +
            j.slice(0, e.round - 1).reduce((f, i) => f + i, 0) +
            ra[e.round - 1].indexOf(l.prompt)),
      (o.n = e.pos + 1),
      (o.total = e.questions.length),
      (o.voted = Object.keys(e.votes).length),
      (o.eligible = e.users.filter((f) => me(e, f.id)).length),
      (o.choice = d ? (e.votes[d.id] ?? null) : null),
      (o.canVote = e.phase === "vote" && !!d && me(e, d.id)),
      !u && e.phase === "show")
    )
      return o;
    o.variants = l.ids.map((f, i) => ({
      text: l.answers[f] || "",
      index: i,
      mine: d?.id === f,
      ...(r ? { id: f, ...l.result[i] } : {}),
    }));
  }
  return o;
}
var w,
  R,
  b,
  v,
  gt = 0,
  Ie,
  sa,
  fa = "smeshakushki-v1:host-snapshot",
  ae = new Map(),
  xe = new Set(),
  Ce = (e) => "smeshakushki-ru-v1-" + e,
  ca = (e, a) => ({ ok: e === 200, status: e, json: async () => a }),
  te = (e, a) => ca(e, { error: a }),
  he = () =>
    te(
      503,
      "\u0412\u0435\u0434\u0443\u0449\u0438\u0439 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D. \u041F\u0440\u043E\u0432\u0435\u0440\u044C \u043A\u043E\u0434 \u0438 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435.",
    );
function Se() {
  try {
    w
      ? sessionStorage.setItem(fa, JSON.stringify(w))
      : sessionStorage.removeItem(fa);
  } catch {}
}
function ba(e, a) {
  let t = w?.s,
    d = Date.now();
  if (!t || t.code !== e.code)
    return {
      status: 404,
      data: {
        error:
          "\u041A\u043E\u043C\u043D\u0430\u0442\u0430 \u0437\u0430\u043A\u0440\u044B\u0442\u0430.",
      },
    };
  if (
    a &&
    (!/^[a-f0-9]{32}$/.test(e.key) ||
      typeof e.key != "string" ||
      e.key === t.host ||
      !["join", "state", "answer", "vote", "leave"].includes(e.action))
  )
    return {
      status: 403,
      data: {
        error: "\u041D\u0435\u0442 \u0434\u043E\u0441\u0442\u0443\u043F\u0430.",
      },
    };
  try {
    return (
      Fa(t, d) && (w.version++, Se()),
      e.action !== "state" && (Da(t, e, d), w.version++, Se()),
      t.phase === "closed" || e.action === "leave"
        ? { status: 200, data: { left: !0 } }
        : { status: 200, data: { ...Ra(t, e.key, d), version: w.version } }
    );
  } catch (u) {
    return {
      status: u instanceof H ? u.status : 400,
      data: {
        error:
          u instanceof H
            ? u.message
            : "\u041F\u043E\u0432\u0442\u043E\u0440\u0438 \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0435.",
      },
    };
  }
}
function kt(e) {
  (xe.add(e),
    e.on("data", (a) => {
      if (!(
        !Number.isSafeInteger(a?.seq) ||
        !a.req ||
        typeof a.req != "object" ||
        JSON.stringify(a).length > 3e3
      ))
        try {
          e.send({ seq: a.seq, ...ba(a.req, !0) });
        } catch {}
    }),
    e.on("error", () => xe.delete(e)),
    e.on("close", () => xe.delete(e)));
}
function ia(e, a, t) {
  return new Promise((d, u) => {
    let o = !1,
      l = (f) => {
        o || ((o = !0), u(f));
      },
      r = () => {
        o || ((o = !0), d(e));
      };
    if ((a.addEventListener("abort", l, { once: !0 }), a.aborted)) return l();
    (e.on("error", l),
      e.on("close", l),
      t && t(l),
      e.open ? r() : e.on("open", r));
  });
}
async function wt(e, a) {
  if (e.action === "create" || !R || R.destroyed) {
    let d = 0;
    for (;;) {
      let u =
          e.action === "create"
            ? String(
                crypto.getRandomValues(new Uint32Array(1))[0] % 1e6,
              ).padStart(6, "0")
            : e.code,
        o = new window.Peer(Ce(u), { debug: 0 });
      o.on("connection", kt);
      try {
        await ia(o, a);
      } catch (l) {
        try {
          o.destroy();
        } catch {}
        if (l?.type === "unavailable-id" && ++d < 4 && !a.aborted) {
          e.action !== "create" &&
            (await new Promise((r) => setTimeout(r, 700)));
          continue;
        }
        return te(
          503,
          "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043A\u043E\u043C\u043D\u0430\u0442\u0443. \u041F\u0440\u043E\u0432\u0435\u0440\u044C \u0438\u043D\u0442\u0435\u0440\u043D\u0435\u0442 \u0438 \u043F\u043E\u0432\u0442\u043E\u0440\u0438 \u043F\u043E\u043F\u044B\u0442\u043A\u0443.",
        );
      }
      (R && R !== o && R.destroy(),
        (R = o),
        e.action === "create" && ((w = { s: Pa(u, e.key), version: 1 }), Se()));
      break;
    }
  }
  if (R.disconnected)
    try {
      R.reconnect();
    } catch {}
  let t = ba(
    e.action === "create" ? { action: "state", code: w.s.code, key: e.key } : e,
    !1,
  );
  if (e.action === "close" && t.status === 200) {
    for (let u of xe)
      try {
        u.open && u.send({ closed: !0 });
      } catch {}
    let d = R;
    ((R = w = null), Se(), setTimeout(() => d.destroy(), 900));
  }
  return ca(t.status, t.data);
}
function ee(e) {
  if (e === v) {
    v = null;
    for (let { finish: a } of [...ae.values()]) a(he());
    try {
      e?.close();
    } catch {}
  }
}
async function Pt(e, a) {
  if (v?.open && v.peer === Ce(e)) return v;
  if ((v && ee(v), !b || b.destroyed || b.disconnected || !b.open)) {
    try {
      b?.destroy();
    } catch {}
    ((b = new window.Peer({ debug: 0 })), await ia(b, a));
  }
  let t = b.connect(Ce(e), { serialization: "json", reliable: !0 });
  v = t;
  let d = () => ee(t);
  (t.on("error", d),
    t.on("close", d),
    t.on("data", (o) => {
      if (t === v) {
        if (o?.closed) {
          sa = e;
          for (let { finish: l } of [...ae.values()])
            l(
              te(
                404,
                "\u041A\u043E\u043C\u043D\u0430\u0442\u0430 \u0437\u0430\u043A\u0440\u044B\u0442\u0430.",
              ),
            );
          ee(t);
          return;
        }
        o?.seq && ae.get(o.seq)?.finish(ca(o.status, o.data));
      }
    }));
  let u;
  try {
    return await ia(t, a, (o) => {
      ((u = (l) => {
        (l.type === "peer-unavailable" || l.type === "network") && o(l);
      }),
        b.on("error", u));
    });
  } catch (o) {
    throw (ee(t), o);
  } finally {
    u && b.off("error", u);
  }
}
async function yt(e, a) {
  if ((e.action === "join" && (sa = null), sa === e.code))
    return te(
      404,
      "\u041A\u043E\u043C\u043D\u0430\u0442\u0430 \u0437\u0430\u043A\u0440\u044B\u0442\u0430.",
    );
  Ie ||
    (Ie = Pt(e.code, a).finally(() => {
      Ie = null;
    }));
  let t = await Ie;
  return !t.open || a.aborted || t.peer !== Ce(e.code)
    ? he()
    : new Promise((d) => {
        let u = ++gt,
          o = () => {
            (l(he()), ee(t));
          };
        function l(r) {
          (ae.delete(u), a.removeEventListener("abort", o), d(r));
        }
        (ae.set(u, { finish: l }),
          a.addEventListener("abort", o, { once: !0 }));
        try {
          t.send({ seq: u, req: e });
        } catch {
          o();
        }
      });
}
let wsRoomSocket = null, wsRoomCode = "", wsConnecting = null;
const wsPending = new Map();
function wsDetach(socket) {
  if (wsRoomSocket === socket) {
    wsRoomSocket = null;
    wsRoomCode = "";
    wsConnecting = null;
  }
  for (const item of wsPending.values()) if (item.socket === socket) item.finish(he());
  try { socket?.close(); } catch {}
}
function wsOpen(code, signal) {
  if (signal.aborted) return Promise.reject(Error("aborted"));
  if (wsRoomCode === code && wsRoomSocket) {
    if (wsRoomSocket.readyState === 1) return Promise.resolve(wsRoomSocket);
    if (wsRoomSocket.readyState === 0) return wsConnecting;
  }
  if (wsRoomSocket) wsDetach(wsRoomSocket);
  const base = window.SMESH_RELAY_URL.trim().replace(/^http/, "ws").replace(/\/$/, "");
  const socket = new WebSocket(base + "/room/" + code);
  wsRoomSocket = socket;
  wsRoomCode = code;
  wsConnecting = new Promise((resolve,reject) => {
    const fail = () => {
      signal.removeEventListener("abort",fail);
      wsDetach(socket);
      reject(Error("relay-unavailable"));
    };
    signal.addEventListener("abort",fail,{once:true});
    socket.onopen = () => {
      signal.removeEventListener("abort",fail);
      if (socket !== wsRoomSocket) return fail();
      resolve(socket);
    };
    socket.onclose = socket.onerror = fail;
    socket.onmessage = event => {
      if (socket !== wsRoomSocket || typeof event.data !== "string") return;
      let msg;
      try { msg = JSON.parse(event.data); } catch { return; }
      if (msg?.kind === "request" && w?.s?.code === code) {
        if (!msg.req || msg.req.code !== code || event.data.length > 4096 ||
          !(Number.isSafeInteger(msg.seq) || (typeof msg.seq === "string" && /^[a-f0-9]{32}$/.test(msg.seq)))) return;
        const result = ba(msg.req,true);
        if (socket.readyState === 1) socket.send(JSON.stringify({ kind:"response",seq:msg.seq,...result }));
      } else if (msg?.kind === "response") {
        const pending = wsPending.get(msg.seq);
        if (pending?.socket === socket && Number.isInteger(msg.status) && msg.data)
          pending.finish(ca(msg.status,msg.data));
      }
    };
  });
  return wsConnecting;
}
async function wsTa(e,signal) {
  const create = e.action === "create";
  const code = create ? String(crypto.getRandomValues(new Uint32Array(1))[0] % 1e6).padStart(6,"0") : e.code;
  if (!/^\d{6}$/.test(code)) return te(400,"Введи шесть цифр.");
  if (!w && e.action === "state") {
    try {
      const saved = JSON.parse(sessionStorage.getItem(fa));
      if (saved?.s?.host === e.key && saved.s.code === code) w = saved;
    } catch {}
  }
  let socket;
  try { socket = await wsOpen(code,signal); }
  catch { return te(503,"Нет связи с ретранслятором. Проверь интернет и попробуй снова."); }
  if (signal.aborted || socket !== wsRoomSocket) return he();
  if (create) {
    w = { s: Pa(code,e.key), version: 1 };
    Se();
  }
  if (w?.s?.host === e.key && w.s.code === code) {
    const result = ba(create ? {action:"state",code,key:e.key} : e,false);
    return ca(result.status,result.data);
  }
  // The relay broadcasts replies. Each request must be unique across all devices.
  return new Promise(resolve => {
    const seq = At();
    const timeout = () => {
      finish(te(503,"Ведущий не ответил. Проверь код и убедись, что комната открыта на компьютере."));
      wsDetach(socket);
    };
    function finish(response) {
      signal.removeEventListener("abort",timeout);
      wsPending.delete(seq);
      resolve(response);
    }
    wsPending.set(seq,{socket,finish});
    signal.addEventListener("abort",timeout,{once:true});
    try { socket.send(JSON.stringify({kind:"request",seq,req:e})); }
    catch { wsDetach(socket); }
  });
}
async function Ta(e, a) {
  try {
    if (window.SMESH_RELAY_URL) return await wsTa(e, a);
    if (!w && e.action === "state")
      try {
        let t = JSON.parse(sessionStorage.getItem(fa));
        t?.s?.host === e.key && t.s.code === e.code && (w = t);
      } catch {}
    return e.action === "create" || (w && w.s.host === e.key)
      ? await wt(e, a)
      : /^\d{6}$/.test(e.code)
        ? await yt(e, a)
        : te(
            400,
            "\u0412\u0432\u0435\u0434\u0438 \u0448\u0435\u0441\u0442\u044C \u0446\u0438\u0444\u0440.",
          );
  } catch {
    return he();
  }
}
function oe(e, a = !1) {
  try {
    return (a ? localStorage : sessionStorage).getItem("smeshakushki-v1:" + e);
  } catch {
    return null;
  }
}
function k(e, a, t = !1) {
  try {
    let d = t ? localStorage : sessionStorage;
    a === null
      ? d.removeItem("smeshakushki-v1:" + e)
      : d.setItem("smeshakushki-v1:" + e, a);
  } catch {}
}
var At = () =>
  Array.from(crypto.getRandomValues(new Uint8Array(16)), (e) =>
    e.toString(16).padStart(2, "0"),
  ).join("");
function Mt(e, a) {
  e?.player &&
    k(
      "activePlayer",
      JSON.stringify({
        playerId: a,
        roomCode: e.code,
        key: e.key,
        expires: Date.now() + 216e5,
      }),
      !0,
    );
}
function qa(e) {
  if (e?.player)
    try {
      JSON.parse(oe("activePlayer", !0))?.key === e.key &&
        k("activePlayer", null, !0);
    } catch {}
}
function Nu() {
  let [e, a] = (0, I.useState)(null),
    [t, d] = (0, I.useState)(!1),
    [u, o] = (0, I.useState)(!1),
    [l, r] = (0, I.useState)(""),
    [f, i] = (0, I.useState)(!1),
    [S, P] = (0, I.useState)(!1),
    [z, B] = (0, I.useState)(!1),
    [Q, V] = (0, I.useState)(!0),
    g = (0, I.useRef)(!0),
    E = (0, I.useRef)(null),
    h = (0, I.useRef)(null),
    ue = (0, I.useRef)(!1),
    ge = (0, I.useRef)(!1),
    na = (0, I.useRef)();
  function de(x) {
    (M("error"),
      clearTimeout(na.current),
      r(x),
      (na.current = setTimeout(() => r(""), 4600)));
  }
  function va() {
    (ta(),
      (g.current = !g.current),
      V(g.current),
      aa(g.current),
      k("sound", String(g.current), !0),
      g.current && M("join"));
  }
  function pa(x = !1) {
    if (wsRoomSocket && h.current?.player) wsDetach(wsRoomSocket);
    (qa(h.current),
      B(!1),
      !x && h.current?.player && k("rejoin:" + h.current.code, null, !0),
      (h.current = null),
      k("session", null),
      (E.current = null),
      a(null),
      o(!1),
      i(S));
  }
  let le = (0, I.useCallback)(
    async (x, y = {}) => {
      let F = x === "state";
      if (ue.current || (F && ge.current)) return;
      let D = ["join", "create"].includes(x),
        p = h.current;
      if (D) {
        let ke = x === "join" ? oe("rejoin:" + y.code, !0) : null,
          W;
        try {
          W = JSON.parse(ke);
        } catch {}
        p = {
          key: W && W.name === y.name && W.expires > Date.now() ? W.key : At(),
          code: y.code,
          player: x === "join",
        };
      }
      if (!p) return;
      (F || ((ue.current = !0), d(!0), r(""), ta()), F && (ge.current = !0));
      let X = new AbortController(),
        Ua = setTimeout(() => X.abort(), 9e3);
      try {
        let ke = Date.now(),
          W = E.current?.step,
          N = await Ta(
            {
              action: x,
              ...y,
              code: p.code,
              key: p.key,
              step: E.current?.step,
            },
            X.signal,
          ),
          n = await N.json();
        if (!D && h.current !== p) return;
        if (!N.ok) {
          if (
            (D && N.status === 403 && k("rejoin:" + p.code, null, !0),
            !D && [400, 403, 404].includes(N.status))
          ) {
            (qa(p),
              B(!1),
              (h.current = null),
              (E.current = null),
              a(null),
              o(!1),
              k("session", null),
              k("rejoin:" + p.code, null, !0),
              i(p.player),
              de(
                N.status === 404
                  ? "\u041A\u043E\u043C\u043D\u0430\u0442\u0430 \u0437\u0430\u043A\u0440\u044B\u0442\u0430 \u0438\u043B\u0438 \u0441\u0440\u043E\u043A \u0435\u0451 \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F \u0438\u0441\u0442\u0451\u043A."
                  : "\u0422\u0435\u0431\u044F \u0431\u043E\u043B\u044C\u0448\u0435 \u043D\u0435\u0442 \u0432 \u043A\u043E\u043C\u043D\u0430\u0442\u0435.",
              ));
            return;
          }
          (N.status >= 500 && !D && o(!0),
            F ||
              de(
                n.error ||
                  "\u041F\u043E\u0432\u0442\u043E\u0440\u0438 \u043F\u043E\u043F\u044B\u0442\u043A\u0443.",
              ));
          return;
        }
        if ((o(!1), n.left)) {
          pa();
          return;
        }
        if (
          (D &&
            ((p.code = n.code),
            (h.current = p),
            k("session", JSON.stringify(p)),
            p.player &&
              (k("name", y.name, !0),
              k(
                "rejoin:" + n.code,
                JSON.stringify({
                  name: y.name,
                  key: p.key,
                  expires: Date.now() + 216e5,
                }),
                !0,
              ))),
          !E.current &&
            p.player &&
            (Mt(p, n.me), k("session", JSON.stringify(p))),
          B(!1),
          x === "answer")
        ) {
          for (let K = 0; K < 3; K++)
            k(
              "draft:" +
                p.code +
                ":" +
                n.me +
                ":" +
                W +
                ":" +
                y.index +
                ":" +
                K,
              null,
              !0,
            );
          M("answer");
        }
        (x === "vote" && M("ballot"),
          x === "extend" && M("extend"),
          x === "join" && M("join"));
        let A = E.current;
        if (
          ((n.skew = n.now - (ke + Date.now()) / 2),
          (A && A.version > n.version) ||
            (A && A.version === n.version && Math.abs(A.skew - n.skew) < 450))
        )
          return;
        (n.me === null &&
          n.history &&
          A?.step !== n.step &&
          k("history", JSON.stringify(n.history), !0),
          g.current &&
            n.me === null &&
            (n.paused !== A?.paused && A
              ? M(n.paused ? "pause" : "join")
              : n.phase !== A?.phase
                ? M(n.phase === "end" ? "board" : n.phase)
                : n.users.length > A.users.length
                  ? M("join")
                  : n.phase === "write" &&
                      n.users.some(
                        (K) =>
                          K.ready &&
                          !A.users.find((Oa) => Oa.id === K.id)?.ready,
                      )
                    ? M("ready")
                    : n.phase === "vote" && n.voted > A.voted && M("ballot")),
          (E.current = n),
          a(n));
      } catch {
        (!D && h.current === p && o(!0),
          F ||
            de(
              "\u041D\u0435\u0442 \u0441\u0432\u044F\u0437\u0438. \u041F\u0440\u043E\u0432\u0435\u0440\u044C \u0438\u043D\u0442\u0435\u0440\u043D\u0435\u0442 \u0438 \u043F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u0441\u043D\u043E\u0432\u0430.",
            ));
      } finally {
        (clearTimeout(Ua), F ? (ge.current = !1) : ((ue.current = !1), d(!1)));
      }
    },
    [S],
  );
  return (
    (0, I.useEffect)(() => {
      let x = matchMedia(
        "(max-width: 720px), (pointer: coarse) and (max-width: 1000px)",
      ).matches;
      (P(x),
        i(x),
        (g.current = oe("sound", !0) !== "false"),
        aa(g.current),
        V(g.current));
      try {
        h.current = JSON.parse(oe("session"));
        let X = JSON.parse(oe("activePlayer", !0));
        !h.current &&
          X?.expires > Date.now() &&
          x &&
          (h.current = { player: !0, key: X.key, code: X.roomCode });
      } catch {}
      h.current && (B(!0), le("state"));
      let y = !0,
        F;
      async function D() {
        (h.current &&
          (!h.current.player || document.visibilityState === "visible") &&
          (await le("state")),
          y && (F = setTimeout(D, h.current?.player ? 1550 : 1150)));
      }
      let p = () => {
        !document.hidden && h.current && le("state");
      };
      return (
        (F = setTimeout(D, 950)),
        document.addEventListener("visibilitychange", p),
        window.addEventListener("online", p),
        window.addEventListener("pageshow", p),
        () => {
          ((y = !1),
            clearTimeout(F),
            document.removeEventListener("visibilitychange", p),
            window.removeEventListener("online", p),
            window.removeEventListener("pageshow", p));
        }
      );
    }, []),
    {
      room: e,
      restoring: z,
      busy: t,
      message: l,
      offline: u,
      act: (x, y) => {
        ue.current || le(x, y);
      },
      home: pa,
      join: f,
      setJoin: i,
      mobile: S,
      sound: Q,
      toggle: va,
      tell: de,
    }
  );
}
export {
  Pe as a,
  T as b,
  Te as c,
  ye as d,
  qe as e,
  ve as f,
  Ue as g,
  Oe as h,
  He as i,
  Ge as j,
  Ve as k,
  Ee as l,
  We as m,
  Ae as n,
  ze as o,
  Me as p,
  Xe as q,
  Be as r,
  Ne as s,
  Ke as t,
  Ze as u,
  _e as v,
  Fe as w,
  Je as x,
  De as y,
  Re as z,
  _ as A,
  je as B,
  Qe as C,
  Ye as D,
  be as E,
  ta as F,
  M as G,
  It as H,
  qu as I,
  pu as T,
  stopComment,
  ne as J,
  ha as K,
  ua as L,
  Sa as M,
  ga as N,
  ka as O,
  wa as P,
  oe as Q,
  k as R,
  Nu as S,
};
