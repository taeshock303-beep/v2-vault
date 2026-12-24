(function() {
  try {
    var e = typeof window < `u` ? window : typeof global < `u` ? global : typeof globalThis < `u` ? globalThis : typeof self < `u` ?
      self : {};
    e.SENTRY_RELEASE = {
      id: `2cb9e5d73195bf7111608c61667a5939ca7e155c`
    };
    var t = new e.Error().stack;
    t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = `73424484-5fa9-46ac-9b87-a1bec44058c0`, e
      ._sentryDebugIdIdentifier = `sentry-dbid-73424484-5fa9-46ac-9b87-a1bec44058c0`)
  } catch {}
})();
import {
  a as e,
  t
} from "./rolldown-runtime.DGrh006L.js";
import {
  $v as n,
  $y as r,
  An as i,
  Bn as a,
  Bt as o,
  By as s,
  Cb as c,
  Ct as l,
  Dn as u,
  Ft as d,
  Hy as f,
  It as p,
  Jt as m,
  Jy as h,
  Ky as g,
  Ln as _,
  Ly as v,
  Mt as ee,
  Ny as te,
  On as y,
  Oy as b,
  Py as ne,
  Qv as x,
  Rn as re,
  Ry as ie,
  St as S,
  Sy as C,
  Tb as ae,
  Tn as oe,
  Tt as w,
  Ty as se,
  Vn as T,
  Wn as E,
  Wy as D,
  Zt as ce,
  _b as O,
  _t as k,
  _y as A,
  an as le,
  bb as j,
  bt as M,
  by as ue,
  cb as de,
  cy as fe,
  dt as pe,
  dy as N,
  ey as me,
  gb as P,
  gy as F,
  ht as he,
  hy as I,
  iy as ge,
  jn as L,
  jy as R,
  kn as z,
  lb as B,
  mb as _e,
  my as V,
  nb as ve,
  nn as ye,
  ob as be,
  rn as xe,
  sy as Se,
  t as Ce,
  tb as H,
  tn as U,
  tt as we,
  uy as Te,
  vt as Ee,
  vy as W,
  wb as De,
  wt as Oe,
  wy as G,
  xt as ke,
  xy as K,
  yb as q,
  yt as Ae,
  zn as je
} from "./app.core.B9PQUnu8.js";
import {
  N as J,
  R as Me,
  St as Ne,
  n as Pe,
  p as Fe
} from "./page.appearance.CIJGSjXT.js";
import {
  At as Ie,
  H as Le,
  It as Re,
  Y as ze,
  et as Be,
  jt as Ve,
  r as He
} from "./app.legacy.DuGHN8Yx.js";
var Ue = Object.defineProperty,
  We = (e, t, n) => t in e ? Ue(e, t, {
    enumerable: !0,
    configurable: !0,
    writable: !0,
    value: n
  }) : e[t] = n,
  Ge = (e, t, n) => We(e, typeof t == `symbol` ? t : t + ``, n);

function Ke(e, t) {
  let n = b(e, t);
  if (!n) throw TypeError(`[maz-ui](injectStrict) Could not resolve ${e}`);
  return n
}
var qe = (e, t) => {
    let n = e.__vccOpts || e;
    for (let [e, r] of t) n[e] = r;
    return n
  },
  Je = ``;

function Ye(e) {
  return e.filter((e, t, n) => t === n.indexOf(e))
}

function Xe(e) {
  return (t = Je) => typeof t == `function` ? e.findIndex((...e) => t(...e)) > -1 : e.includes(t)
}
var Ze = e => e.length > 0;

function Qe(e) {
  return (t = Je) => Ye([...e, t])
}

function $e(e) {
  return (t = Je) => e.filter(e => e !== t)
}
new class {
  constructor() {
    Ge(this, `_loaders`, B([]))
  }
  get loaders() {
    return V(() => this._loaders.value)
  }
  stop(e = Je) {
    this._loaders.value = $e(this._loaders.value)(e)
  }
  start(e = Je) {
    return this._loaders.value = Qe(this._loaders.value)(e), () => this.stop(e)
  }
  get anyLoading() {
    return V(() => Ze(this._loaders.value))
  }
  isLoading(e = Je) {
    return V(() => Xe(this._loaders.value)(e)).value
  }
}, B(`system`), B(`system`);
var et = [{
    seconds: 86400,
    name: `days`
  }, {
    seconds: 3600,
    name: `hours`
  }, {
    seconds: 60,
    name: `minutes`
  }, {
    seconds: 1,
    name: `seconds`
  }],
  tt = [{
    seconds: 31536e3,
    name: `years`
  }, {
    seconds: 2592e3,
    name: `months`
  }, {
    seconds: 86400,
    name: `days`
  }, {
    seconds: 3600,
    name: `hours`
  }],
  nt = e => new Intl.NumberFormat(`ru-RU`).format(e).replace(`.`, ` `),
  rt = e => {
    for (let t of et)
      if (e >= t.seconds) return {
        value: Math.floor(e / t.seconds),
        key: t.name
      };
    return {
      value: 0,
      key: `seconds`
    }
  },
  it = e => e >= et[0].seconds ? Math.floor(e / et[0].seconds) : 0,
  at = e => {
    let t = le.fromFormat(e, `dd.MM.yyyy HH:mm:ss`),
      n = le.now().diff(t, `seconds`).seconds;
    for (let e of tt) {
      let t = Math.floor(n / e.seconds);
      if (t >= 1) return {
        value: t,
        key: e.name
      }
    }
    return {
      value: 0,
      key: `today`
    }
  },
  Y = function(e) {
    return e.multipleSelector = `multipleSelector`, e.selector = `selector`, e.checkbox = `checkbox`, e.range = `range`, e.keyBind =
      `keyBind`, e.colorPicker = `colorPicker`, e
  }({}),
  X = function(e) {
    return e.PRESSED = `pressed`, e.RELEASED = `released`, e.REPEAT = `repeat`, e.DOWN = `down`, e.UP = `up`, e.DOUBLE_TAP = `doubleTap`, e
      .LONG_PRESS = `longPress`, e
  }({}),
  Z = function(e) {
    return e[e.Key0 = 48] = `Key0`, e[e.Key1 = 49] = `Key1`, e[e.Key2 = 50] = `Key2`, e[e.Key3 = 51] = `Key3`, e[e.Key4 = 52] = `Key4`, e[e
        .Key5 = 53] = `Key5`, e[e.Key6 = 54] = `Key6`, e[e.Key7 = 55] = `Key7`, e[e.Key8 = 56] = `Key8`, e[e.Key9 = 57] = `Key9`, e[e
        .Backspace = 8] = `Backspace`, e[e.Tab = 9] = `Tab`, e[e.Clear = 12] = `Clear`, e[e.Enter = 13] = `Enter`, e[e.Return = 13] =
      `Return`, e[e.Escape = 27] = `Escape`, e[e.Space = 32] = `Space`, e[e.Left = 37] = `Left`, e[e.Up = 38] = `Up`, e[e.Right = 39] =
      `Right`, e[e.Down = 40] = `Down`, e[e.Delete = 46] = `Delete`, e[e.Insert = 45] = `Insert`, e[e.Home = 36] = `Home`, e[e.End = 35] =
      `End`, e[e.PageUp = 33] = `PageUp`, e[e.PageDown = 34] = `PageDown`, e[e.CapsLock = 20] = `CapsLock`, e[e.Shift = 16] = `Shift`, e[e
        .Alt = 18] = `Alt`, e[e.Ctrl = 17] = `Ctrl`, e[e[`-`] = 189] = `-`, e[e[`=`] = 187] = `=`, e[e[`,`] = 188] = `,`, e[e[`;`] = 186] =
      `;`, e[e[`.`] = 190] = `.`, e[e[`/`] = 191] = `/`, e[e["`"] = 192] = "`", e[e[`~`] = 192] = `~`, e[e[`'`] = 222] = `'`, e[e[`[`] =
        219] = `[`, e[e[`]`] = 221] = `]`, e[e[`\\`] = 220] = `\\`, e[e.KpMultiply = 106] = `KpMultiply`, e[e.KpAdd = 107] = `KpAdd`, e[e
        .KpSubtract = 109] = `KpSubtract`, e[e.KpDecimal = 110] = `KpDecimal`, e[e.KpDivide = 111] = `KpDivide`, e[e.A = 65] = `A`, e[e.B =
        66] = `B`, e[e.C = 67] = `C`, e[e.D = 68] = `D`, e[e.E = 69] = `E`, e[e.F = 70] = `F`, e[e.G = 71] = `G`, e[e.H = 72] = `H`, e[e.I =
        73] = `I`, e[e.J = 74] = `J`, e[e.K = 75] = `K`, e[e.L = 76] = `L`, e[e.M = 77] = `M`, e[e.N = 78] = `N`, e[e.O = 79] = `O`, e[e.P =
        80] = `P`, e[e.Q = 81] = `Q`, e[e.R = 82] = `R`, e[e.S = 83] = `S`, e[e.T = 84] = `T`, e[e.U = 85] = `U`, e[e.V = 86] = `V`, e[e.W =
        87] = `W`, e[e.X = 88] = `X`, e[e.Y = 89] = `Y`, e[e.Z = 90] = `Z`, e[e.F1 = 112] = `F1`, e[e.F2 = 113] = `F2`, e[e.F3 = 114] =
      `F3`, e[e.F4 = 115] = `F4`, e[e.F5 = 116] = `F5`, e[e.F6 = 117] = `F6`, e[e.F7 = 118] = `F7`, e[e.F8 = 119] = `F8`, e[e.F9 = 120] =
      `F9`, e[e.F10 = 121] = `F10`, e[e.F11 = 122] = `F11`, e[e.F12 = 123] = `F12`, e[e.F13 = 124] = `F13`, e[e.F14 = 125] = `F14`, e[e
        .F15 = 126] = `F15`, e[e.F16 = 127] = `F16`, e[e.F17 = 128] = `F17`, e[e.F18 = 129] = `F18`, e[e.F19 = 130] = `F19`, e[e.F20 =
      131] = `F20`, e[e.Numpad0 = 96] = `Numpad0`, e[e.Numpad1 = 97] = `Numpad1`, e[e.Numpad2 = 98] = `Numpad2`, e[e.Numpad3 = 99] =
      `Numpad3`, e[e.Numpad4 = 100] = `Numpad4`, e[e.Numpad5 = 101] = `Numpad5`, e[e.Numpad6 = 102] = `Numpad6`, e[e.Numpad7 = 103] =
      `Numpad7`, e[e.Numpad8 = 104] = `Numpad8`, e[e.Numpad9 = 105] = `Numpad9`, e[e.MouseLeft = 1] = `MouseLeft`, e[e.MouseRight = 2] =
      `MouseRight`, e[e.MouseMiddle = 4] = `MouseMiddle`, e
  }({}),
  ot = {
    [i.language]: {
      type: Y.selector,
      default: z.ru,
      list: [z.en, z.de, z.es, z.pt, z.pl, z.ru, z.uk]
    },
    [i.chat]: {
      type: Y.checkbox,
      default: !0
    },
    [i.hud]: {
      type: Y.checkbox,
      default: !0
    },
    [i.radar]: {
      type: Y.checkbox,
      default: !0
    },
    [i.ids]: {
      type: Y.checkbox,
      default: !0
    },
    [i.compass]: {
      type: Y.checkbox,
      default: !1
    },
    [i.captureHud]: {
      type: Y.selector,
      default: z.Standard,
      list: [z.Standard, z.Light, z.Dark]
    },
    [i.driftCounter]: {
      type: Y.checkbox,
      default: !1
    },
    [i.showHotkeys]: {
      type: Y.selector,
      default: z.Controls,
      list: [z.No, z.Controls, z.Macros]
    },
    [i.speedoType]: {
      type: Y.selector,
      default: z.Minimalistic_2,
      list: [z.Minimalistic_1, z.Minimalistic_2, z.Minimalistic_3, z.Advanced_1, z.Advanced_2, z.Disabled]
    },
    [i.ultraWideMode]: {
      type: Y.checkbox,
      default: !1
    },
    [i.speedoUpdate]: {
      type: Y.selector,
      default: z.Normal,
      list: [z.Instant, z.Fast, z.Normal, z.Slow]
    },
    [i.viewTheme]: {
      type: Y.selector,
      default: z.Auto,
      list: [z.Auto, z.Light, z.Dark]
    },
    [i.hitmarker]: {
      type: Y.checkbox,
      default: !0
    },
    [i.streamerMode]: {
      type: Y.checkbox,
      default: !1
    },
    [i.displayChatMsg]: {
      type: Y.checkbox,
      default: !0
    },
    [i.chatPunish]: {
      type: Y.checkbox,
      default: !1
    },
    [i.walkStyle]: {
      type: Y.selector,
      default: z.Standard,
      list: [z.Standard, z.Proud, z.Confident, z.Drunk, z.Fat, z.Gangster, z.Hurried, z.Wounded, z.Skittish, z.Fast, z.Sad, z.Hard, z
        .Braggart, z.Tramp, z.Sexy, z.Hiking
      ]
    },
    [i.vehicleEntering]: {
      type: Y.selector,
      default: z.PriorityDriverSeat,
      list: [z.NearestDoor, z.DifferentButtons, z.PriorityDriverSeat]
    },
    [i.facialAnim]: {
      type: Y.selector,
      default: z.Standard,
      list: [z.Standard, z.Smug, z.Tense, z.Drove, z.Skydiver, z.Wounded, z.Angry, z.Drunk, z.Happy, z.Inflated, z.Concentrated, z
        .Shocked_1, z.Shocked_2, z.Sleepy, z.Downed, z.Dead_1, z.Dead_2
      ]
    },
    [i.integratedFont]: {
      type: Y.selector,
      default: z[`ProximaNova-Condensed`],
      list: [z.ProximaNova, z[`San-Francisco`], z[`ProximaNova-Condensed`]]
    },
    [i.cruiseType]: {
      type: Y.selector,
      default: z.SpeedLimit,
      list: [z.SpeedLimit, z.Default]
    },
    [i.cruiseValue]: {
      type: Y.range,
      default: 150
    },
    [i.deathAnim]: {
      type: Y.checkbox,
      default: !0
    },
    [i.hotkeys]: {
      type: Y.range,
      default: 0,
      sliderOptions: {
        min: 0,
        max: 3,
        interval: 1
      }
    },
    [i.gameInputType]: {
      type: Y.selector,
      default: z.SpeedLimit,
      list: [z.Standard, z.GamePad, z.SteeringWheel]
    },
    [i.ambientMusic]: {
      type: Y.checkbox,
      default: !0
    },
    [i.ambientMusicVol]: {
      type: Y.range,
      default: 75
    },
    [i.radarSound]: {
      type: Y.checkbox,
      default: !0
    },
    [i.generalSoundVol]: {
      type: Y.range,
      default: 75
    },
    [i.clothesSounds]: {
      type: Y.checkbox,
      default: !0
    },
    [i.walkieSoundVol]: {
      type: Y.range,
      default: 75
    },
    [i.seatbeltWarn]: {
      type: Y.checkbox,
      default: !1
    },
    [i.radioSoundVol]: {
      type: Y.range,
      default: 75
    },
    [i.animMusic]: {
      type: Y.checkbox,
      default: !0
    },
    [i.animMusicVol]: {
      type: Y.range,
      default: 75
    },
    [i.voiceSoundVol]: {
      type: Y.range,
      default: 75
    },
    [i.gpsVoice]: {
      type: Y.checkbox,
      default: !1
    },
    [i.radioDelay]: {
      type: Y.selector,
      default: z[`0ms`],
      list: [z[`0ms`], z[`20ms`], z[`50ms`], z[`100ms`], z[`200ms`], z[`500ms`], z[`1000ms`]],
      isSmall: !0
    },
    [i.voiceType]: {
      type: Y.selector,
      default: z.pushToTalk,
      list: [z.voiceActivation, z.pushToTalk]
    },
    [i.voiceInputSensitivity]: {
      type: Y.range,
      default: 60,
      sliderOptions: {
        min: 10,
        max: 90,
        interval: 1
      }
    },
    [i.volumeCinema]: {
      type: Y.range,
      default: 50
    },
    [i.noiseSuppression]: {
      type: Y.checkbox,
      default: !0
    },
    [i.hitmarkerSound]: {
      type: Y.checkbox,
      default: !1
    },
    [i.groupMarkerSound]: {
      type: Y.checkbox,
      default: !0
    },
    [i.voiceMute]: {
      type: Y.selector,
      default: z.No,
      list: [z.No, z.All, z.Below_2_Level, z.Below_3_Level, z.Below_4_Level, z.Below_5_Level, z.Below_6_Level, z.Below_7_Level, z
        .Below_8_Level, z.Below_9_Level, z.Below_10_Level, z.Below_11_Level, z.Below_12_Level, z.Below_13_Level, z.Below_14_Level, z
        .Below_15_Level
      ]
    },
    [i.no_audio]: {
      type: Y.selector,
      default: z.Standard,
      list: [z.Standard, z.DontHear, z.NoSound]
    },
    [i.reportNotifyVol]: {
      type: Y.range,
      default: 75
    },
    [i.chatSettings]: {
      type: Y.selector,
      default: z.Default,
      list: [z.Default, z.Custom]
    },
    [i.chatTheme]: {
      type: Y.selector,
      default: z.Clean,
      depends: {
        [i.chatSettings]: z.Custom
      },
      list: [z.Clean, z.Block]
    },
    [i.chatFont]: {
      type: Y.selector,
      default: z[`ProximaNova-Condensed`],
      depends: {
        [i.chatSettings]: z.Custom
      },
      list: [z.ProximaNova, z[`ProximaNova-Condensed`], z[`ProximaNova-ExtraCondensed`], z[`San-Francisco`]]
    },
    [i.chatFontStyle]: {
      type: Y.selector,
      default: z.Semibold,
      depends: {
        [i.chatSettings]: z.Custom
      },
      list: [z.Light, z.Regular, z.Semibold, z.Bold]
    },
    [i.chatBorderType]: {
      type: Y.selector,
      default: z.Stroke,
      depends: {
        [i.chatSettings]: z.Custom
      },
      list: [z.Stroke, z.Shadow]
    },
    [i.chatColor]: {
      type: Y.colorPicker,
      default: {
        [J.background]: `7F63BCB3`,
        [J.text]: `FFFFFFFF`
      },
      depends: {
        [i.chatSettings]: z.Custom
      }
    },
    [i.chatTimestamp]: {
      type: Y.selector,
      default: z.No,
      depends: {
        [i.chatSettings]: z.Custom
      },
      list: [z.No, z.Time, z.DateTime]
    },
    [i.chatFontSize]: {
      type: Y.range,
      default: 18,
      depends: {
        [i.chatSettings]: z.Custom
      },
      sliderOptions: {
        min: 12,
        max: 30,
        interval: 1
      }
    },
    [i.chatFontShadow]: {
      type: Y.range,
      default: 3,
      depends: {
        [i.chatSettings]: z.Custom,
        [i.chatBorderType]: z.Shadow
      },
      sliderOptions: {
        min: 0,
        max: 6,
        interval: 1
      }
    },
    [i.chatFontShadowAlpha]: {
      type: Y.range,
      default: 1,
      depends: {
        [i.chatSettings]: z.Custom,
        [i.chatBorderType]: z.Shadow
      },
      sliderOptions: {
        min: 0,
        max: 1,
        interval: .01
      }
    },
    [i.chatLinesMargin]: {
      type: Y.range,
      default: 0,
      depends: {
        [i.chatSettings]: z.Custom
      }
    },
    [i.chatLineHeight]: {
      type: Y.range,
      default: 7,
      depends: {
        [i.chatSettings]: z.Custom
      },
      sliderOptions: {
        min: 0,
        max: 10,
        interval: 1
      }
    },
    [i.chatFilters]: {
      type: Y.checkbox,
      default: !0,
      depends: {
        [i.chatSettings]: z.Custom
      }
    },
    [i.chatWidth]: {
      type: Y.range,
      default: 500,
      depends: {
        [i.chatSettings]: z.Custom
      },
      sliderOptions: {
        min: 200,
        max: 800,
        interval: 10
      }
    },
    [i.chatHeight]: {
      type: Y.range,
      default: 400,
      depends: {
        [i.chatSettings]: z.Custom
      },
      sliderOptions: {
        min: 200,
        max: 800,
        interval: 10
      }
    },
    [i.chatCmdsSettings]: {
      type: Y.selector,
      default: z.Disabled,
      list: [z.Default, z.Custom, z.Disabled]
    },
    [i.chatCmdsFont]: {
      type: Y.selector,
      default: z[`ProximaNova-Condensed`],
      depends: {
        [i.chatCmdsSettings]: z.Custom
      },
      list: [z.ProximaNova, z[`ProximaNova-Condensed`], z[`ProximaNova-ExtraCondensed`], z[`San-Francisco`]]
    },
    [i.chatCmdsFontStyle]: {
      type: Y.selector,
      default: z.Semibold,
      depends: {
        [i.chatCmdsSettings]: z.Custom
      },
      list: [z.Light, z.Regular, z.Semibold, z.Bold]
    },
    [i.chatCmdsFontSize]: {
      type: Y.range,
      default: 17,
      depends: {
        [i.chatCmdsSettings]: z.Custom
      },
      sliderOptions: {
        min: 12,
        max: 30,
        interval: 1
      }
    },
    [i.chatCmdsFontColor]: {
      type: Y.colorPicker,
      default: {
        [J.background]: `7F63BCB3`,
        [J.text]: `FFFFFFFF`
      },
      depends: {
        [i.chatCmdsSettings]: z.Custom
      }
    },
    [i.chatCmdsOrder]: {
      type: Y.multipleSelector,
      default: [z.report, z.b, z.me, z.do, z.try],
      depends: {
        [i.chatCmdsSettings]: z.Custom
      },
      list: [z.report, z.b, z.me, z.do, z.try, z.s, z.w, z.m, z.f, z.fb, z.c, z.cb, z.dep, z.mark, z.mark2, z.gnews, z.wnews, z.adv, z
        .vmute, z.pay, z.g, z.gb
      ]
    },
    [i.phone]: {
      type: Y.keyBind,
      cantDelete: !0,
      exclusiveKeys: !0,
      default: {
        keys: [Z.Up],
        triggerType: X.PRESSED,
        context: `default`,
        actionId: i.phone
      }
    },
    [i.table]: {
      type: Y.keyBind,
      cantDelete: !0,
      exclusiveKeys: !0,
      default: {
        keys: [Z.Down],
        triggerType: X.PRESSED,
        context: `default`,
        actionId: i.table
      }
    },
    [i.pressI]: {
      type: Y.keyBind,
      cantDelete: !0,
      exclusiveKeys: !0,
      default: {
        keys: [Z.I],
        triggerType: X.RELEASED,
        context: `default`,
        actionId: i.pressI
      }
    },
    [i.voice]: {
      type: Y.keyBind,
      exclusiveKeys: !0,
      default: {
        keys: [Z.N],
        triggerType: X.DOWN,
        context: `default`,
        actionId: i.voice
      }
    },
    [i.radio]: {
      type: Y.keyBind,
      default: {
        keys: [0],
        triggerType: X.DOWN,
        context: `default`,
        actionId: i.radio
      }
    },
    [i.groupCreateMarker]: {
      type: Y.keyBind,
      default: {
        keys: [0],
        triggerType: X.PRESSED,
        context: `default`,
        actionId: i.groupCreateMarker
      }
    },
    [i.groupChangeIndicator]: {
      type: Y.keyBind,
      default: {
        keys: [0],
        triggerType: X.PRESSED,
        context: `default`,
        actionId: i.groupChangeIndicator
      }
    },
    [i.fingerPointing]: {
      type: Y.keyBind,
      default: {
        keys: [Z.B],
        triggerType: X.DOWN,
        context: `default`,
        actionId: i.fingerPointing
      }
    },
    [i.mainMenu]: {
      type: Y.keyBind,
      cantDelete: !0,
      exclusiveKeys: !0,
      default: {
        keys: [Z.F2],
        triggerType: X.RELEASED,
        context: `default`,
        actionId: i.mainMenu
      }
    },
    [i.tasksMenu]: {
      type: Y.keyBind,
      exclusiveKeys: !0,
      default: {
        keys: [0],
        triggerType: X.RELEASED,
        context: `default`,
        actionId: i.tasksMenu
      }
    },
    [i.reportMenu]: {
      type: Y.keyBind,
      exclusiveKeys: !0,
      default: {
        keys: [Z.F11],
        triggerType: X.RELEASED,
        context: `default`,
        actionId: i.reportMenu
      }
    },
    [i.openGarageInfo]: {
      type: Y.keyBind,
      exclusiveKeys: !0,
      default: {
        keys: [Z.F4],
        triggerType: X.PRESSED,
        context: `default`,
        actionId: i.openGarageInfo
      }
    },
    [i.circleAnimMenu]: {
      type: Y.keyBind,
      default: {
        keys: [Z.X],
        triggerType: X.DOWN,
        context: `default`,
        actionId: i.circleAnimMenu
      }
    },
    [i.langWheel]: {
      type: Y.keyBind,
      exclusiveKeys: !0,
      default: {
        keys: [Z.MouseMiddle],
        triggerType: X.DOWN,
        context: `default`,
        actionId: i.langWheel
      }
    },
    [i.acceptRequest]: {
      type: Y.keyBind,
      exclusiveKeys: !0,
      default: {
        keys: [Z.Y],
        triggerType: X.RELEASED,
        context: `default`,
        actionId: i.acceptRequest
      }
    },
    [i.denyRequest]: {
      type: Y.keyBind,
      exclusiveKeys: !0,
      default: {
        keys: [Z.H],
        triggerType: X.RELEASED,
        context: `default`,
        actionId: i.denyRequest
      }
    },
    [i.pickupItem]: {
      type: Y.keyBind,
      default: {
        keys: [Z.E],
        triggerType: X.RELEASED,
        context: `default`,
        actionId: i.pickupItem
      }
    },
    [i.takeItemFromHands]: {
      type: Y.keyBind,
      cantDelete: !0,
      default: {
        keys: [Z.Key0],
        triggerType: X.RELEASED,
        context: `default`,
        actionId: i.takeItemFromHands
      }
    },
    [i.interaction]: {
      type: Y.keyBind,
      cantDelete: !0,
      default: {
        keys: [Z.G],
        triggerType: X.RELEASED,
        context: `default`,
        actionId: i.interaction
      }
    },
    [i.pressE]: {
      type: Y.keyBind,
      cantDelete: !0,
      default: {
        keys: [Z.E],
        triggerType: X.DOWN,
        context: `default`,
        actionId: i.pressE
      }
    },
    [i.driverEnter]: {
      type: Y.keyBind,
      default: {
        keys: [Z.F],
        triggerType: X.DOWN,
        context: `default`,
        actionId: i.driverEnter
      }
    },
    [i.passengerEnter]: {
      type: Y.keyBind,
      default: {
        keys: [Z.G],
        triggerType: X.PRESSED,
        context: `default`,
        actionId: i.passengerEnter
      }
    },
    [i.toggleEngine]: {
      type: Y.keyBind,
      default: {
        keys: [Z.B],
        triggerType: X.RELEASED,
        context: `default`,
        actionId: i.toggleEngine
      }
    },
    [i.carLock]: {
      type: Y.keyBind,
      default: {
        keys: [Z.L],
        triggerType: X.RELEASED,
        context: `default`,
        actionId: i.carLock
      }
    },
    [i.belt]: {
      type: Y.keyBind,
      default: {
        keys: [Z.J],
        triggerType: X.RELEASED,
        context: `default`,
        actionId: i.belt
      }
    },
    [i.gps]: {
      type: Y.keyBind,
      exclusiveKeys: !0,
      default: {
        keys: [Z.F3],
        triggerType: X.RELEASED,
        context: `default`,
        actionId: i.gps
      }
    },
    [i.cruise]: {
      type: Y.keyBind,
      default: {
        keys: [0],
        triggerType: X.PRESSED,
        context: `default`,
        actionId: i.cruise
      }
    },
    [i.autopilot]: {
      type: Y.keyBind,
      default: {
        keys: [0],
        triggerType: X.RELEASED,
        context: `default`,
        actionId: i.autopilot
      }
    },
    [i.cuff]: {
      type: Y.keyBind,
      default: {
        keys: [Z.Key6],
        triggerType: X.PRESSED,
        context: `default`,
        actionId: i.cuff
      }
    },
    [i.followPlayer]: {
      type: Y.keyBind,
      default: {
        keys: [Z.Key7],
        triggerType: X.PRESSED,
        context: `default`,
        actionId: i.followPlayer
      }
    },
    [i.hookCuffedPlayer]: {
      type: Y.keyBind,
      default: {
        keys: [Z.Key8],
        triggerType: X.PRESSED,
        context: `default`,
        actionId: i.hookCuffedPlayer
      }
    },
    [i.recording]: {
      type: Y.keyBind,
      default: {
        keys: [0],
        triggerType: X.RELEASED,
        context: `default`,
        actionId: i.recording
      }
    },
    [i.changeVisorState]: {
      type: Y.keyBind,
      default: {
        keys: [0],
        triggerType: X.RELEASED,
        context: `default`,
        actionId: i.changeVisorState
      }
    },
    [i.megaphone]: {
      type: Y.keyBind,
      default: {
        keys: [0],
        triggerType: X.DOWN,
        context: `default`,
        actionId: i.megaphone
      }
    },
    [i.crouch]: {
      type: Y.keyBind,
      default: {
        keys: [0],
        triggerType: X.RELEASED,
        context: `default`,
        actionId: i.crouch
      }
    },
    [i.crawl]: {
      type: Y.keyBind,
      default: {
        keys: [0],
        triggerType: X.RELEASED,
        context: `default`,
        actionId: i.crawl
      }
    },
    [i.OOCMode]: {
      type: Y.keyBind,
      default: {
        keys: [0],
        triggerType: X.DOWN,
        context: `default`,
        actionId: i.OOCMode
      }
    },
    [i.pressF]: {
      type: Y.keyBind,
      default: {
        keys: [Z.F],
        triggerType: X.RELEASED,
        context: `default`,
        actionId: i.pressF
      }
    },
    [i.clothesAction]: {
      type: Y.keyBind,
      default: {
        keys: [0],
        triggerType: X.RELEASED,
        context: `default`,
        actionId: i.clothesAction
      }
    },
    [i.cancelMacro]: {
      type: Y.keyBind,
      default: {
        keys: [0],
        triggerType: X.RELEASED,
        context: `default`,
        actionId: i.cancelMacro
      }
    },
    [i.muteMicrophone]: {
      type: Y.keyBind,
      default: {
        keys: [0],
        triggerType: X.RELEASED,
        context: `default`,
        actionId: i.muteMicrophone
      }
    },
    [i.activation]: {
      type: Y.keyBind,
      default: {
        keys: [0],
        triggerType: X.DOWN,
        context: `default`,
        actionId: i.activation
      }
    },
    [i.hints]: {
      type: Y.checkbox,
      default: !1
    },
    [i.crosshairSettings]: {
      type: Y.selector,
      default: z.Default,
      list: [z.Default, z.Custom]
    },
    [i.crosshairColor]: {
      type: Y.colorPicker,
      depends: {
        [i.crosshairSettings]: z.Custom
      },
      default: {
        [J.crosshairColor]: `FFFFFFFF`,
        [J.crosshairEffectColor]: `FF0000FF`
      }
    },
    [i.crosshairCenter]: {
      type: Y.selector,
      default: z.No,
      depends: {
        [i.crosshairSettings]: z.Custom
      },
      list: [z.No, z.Small, z.Large]
    },
    [i.crosshairCentralDistance]: {
      type: Y.range,
      default: 1,
      depends: {
        [i.crosshairSettings]: z.Custom
      },
      sliderOptions: {
        min: 0,
        max: 10,
        interval: 1
      }
    },
    [i.crosshairLineLength]: {
      type: Y.range,
      default: 1,
      depends: {
        [i.crosshairSettings]: z.Custom
      },
      sliderOptions: {
        min: 0,
        max: 30,
        interval: 1
      }
    },
    [i.crosshairLineThickness]: {
      type: Y.range,
      default: 1,
      depends: {
        [i.crosshairSettings]: z.Custom
      },
      sliderOptions: {
        min: 0,
        max: 10,
        interval: 1
      }
    },
    [i.crosshairIncline]: {
      type: Y.range,
      default: 1,
      depends: {
        [i.crosshairSettings]: z.Custom
      },
      sliderOptions: {
        min: 0,
        max: 90,
        interval: 1
      }
    },
    [i.crosshairStroke]: {
      type: Y.range,
      default: 1,
      depends: {
        [i.crosshairSettings]: z.Custom
      },
      sliderOptions: {
        min: 0,
        max: 3,
        interval: 1
      }
    },
    [i.crosshairOpacity]: {
      type: Y.range,
      default: 1,
      depends: {
        [i.crosshairSettings]: z.Custom
      },
      sliderOptions: {
        min: 0,
        max: 1,
        interval: .01
      }
    },
    [i.telegramIsActivated]: {
      type: Y.checkbox,
      default: !1
    },
    [i.telegramActivity]: {
      type: Y.checkbox,
      default: !1
    },
    [i.telegramRules]: {
      type: Y.checkbox,
      default: !1
    },
    [i.telegramAttack]: {
      type: Y.checkbox,
      default: !1
    },
    [i.territoryAttack]: {
      type: Y.checkbox,
      default: !1
    },
    [i.telegramPersonalHouse]: {
      type: Y.checkbox,
      default: !1
    },
    [i.telegramFamilyHouse]: {
      type: Y.checkbox,
      default: !1
    },
    [i.telegramFamilyOffice]: {
      type: Y.checkbox,
      default: !1
    },
    [i.telegramFamilyStorage]: {
      type: Y.checkbox,
      default: !1
    },
    [i.telegramApartment]: {
      type: Y.checkbox,
      default: !1
    },
    [i.telegramBusiness]: {
      type: Y.checkbox,
      default: !1
    },
    [i.rentalTransport]: {
      type: Y.checkbox,
      default: !1
    },
    [i.telegramVictory]: {
      type: Y.checkbox,
      default: !1
    },
    [i.telegramSale]: {
      type: Y.checkbox,
      default: !1
    },
    [i.telegramBid]: {
      type: Y.checkbox,
      default: !1
    },
    [i.telegramStock]: {
      type: Y.checkbox,
      default: !1
    },
    [i.rentalReturn]: {
      type: Y.checkbox,
      default: !1
    },
    [i.adminDeleteWeazelNews]: {
      type: Y.checkbox,
      default: !0
    },
    [i.adminDeleteMarketplace]: {
      type: Y.checkbox,
      default: !0
    },
    [i.adminBigChipsExchange]: {
      type: Y.checkbox,
      default: !0
    },
    [i.adminLargeMoneyTransfer]: {
      type: Y.checkbox,
      default: !0
    },
    [i.adminFamilyBonus]: {
      type: Y.checkbox,
      default: !0
    },
    [i.adminMassBonus]: {
      type: Y.checkbox,
      default: !0
    },
    [i.adminCaptZoneColorChange]: {
      type: Y.checkbox,
      default: !0
    },
    [i.adminFractionBonus]: {
      type: Y.checkbox,
      default: !0
    },
    [i.adminFractionFunding]: {
      type: Y.checkbox,
      default: !0
    },
    [i.adminCharacterAppearanceChange]: {
      type: Y.checkbox,
      default: !0
    },
    [i.adminCharacterNameChange]: {
      type: Y.checkbox,
      default: !0
    },
    [i.adminAntiCheatBan]: {
      type: Y.checkbox,
      default: !0
    },
    [i.adminSystemShutdown]: {
      type: Y.checkbox,
      default: !0
    },
    [i.adminAdminLeakBan]: {
      type: Y.checkbox,
      default: !0
    },
    [i.adminForbiddenAnimation]: {
      type: Y.checkbox,
      default: !0
    },
    [i.adminSuspiciousDonateActivity]: {
      type: Y.checkbox,
      default: !0
    },
    [i.adminForbiddenSoftware]: {
      type: Y.checkbox,
      default: !0
    },
    [i.adminStungunUsage]: {
      type: Y.checkbox,
      default: !0
    },
    [i.adminAimUsage]: {
      type: Y.checkbox,
      default: !0
    }
  },
  st = {
    [i.language]: {
      type: Y.selector,
      default: z.ru,
      list: [z.en, z.de, z.es, z.pt, z.pl, z.ru, z.uk]
    },
    [i.chat]: {
      type: Y.checkbox,
      default: !0
    },
    [i.hud]: {
      type: Y.checkbox,
      default: !0
    },
    [i.radar]: {
      type: Y.checkbox,
      default: !0
    },
    [i.ids]: {
      type: Y.checkbox,
      default: !0
    },
    [i.compass]: {
      type: Y.checkbox,
      default: !1
    },
    [i.captureHud]: {
      type: Y.selector,
      default: z.Standard,
      list: [z.Standard, z.Light, z.Dark]
    },
    [i.driftCounter]: {
      type: Y.checkbox,
      default: !1
    },
    [i.showHotkeys]: {
      type: Y.selector,
      default: z.Controls,
      list: [z.No, z.Controls, z.Macros]
    },
    [i.speedoType]: {
      type: Y.selector,
      default: z.Minimalistic_2,
      list: [z.Minimalistic_1, z.Minimalistic_2, z.Minimalistic_3, z.Advanced_1, z.Advanced_2, z.Disabled]
    },
    [i.ultraWideMode]: {
      type: Y.checkbox,
      default: !1
    },
    [i.speedoUpdate]: {
      type: Y.selector,
      default: z.Normal,
      list: [z.Instant, z.Fast, z.Normal, z.Slow]
    },
    [i.viewTheme]: {
      type: Y.selector,
      default: z.Auto,
      list: [z.Auto, z.Light, z.Dark]
    },
    [i.hitmarker]: {
      type: Y.checkbox,
      default: !0
    },
    [i.streamerMode]: {
      type: Y.checkbox,
      default: !1
    },
    [i.displayChatMsg]: {
      type: Y.checkbox,
      default: !0
    },
    [i.chatPunish]: {
      type: Y.checkbox,
      default: !1
    },
    [i.walkStyle]: {
      type: Y.selector,
      default: z.Standard,
      list: [z.Standard, z.Proud, z.Confident, z.Drunk, z.Fat, z.Gangster, z.Hurried, z.Wounded, z.Skittish, z.Fast, z.Sad, z.Hard, z
        .Braggart, z.Tramp, z.Sexy, z.Hiking
      ]
    },
    [i.vehicleEntering]: {
      type: Y.selector,
      default: z.PriorityDriverSeat,
      list: [z.NearestDoor, z.DifferentButtons, z.PriorityDriverSeat]
    },
    [i.facialAnim]: {
      type: Y.selector,
      default: z.Standard,
      list: [z.Standard, z.Smug, z.Tense, z.Drove, z.Skydiver, z.Wounded, z.Angry, z.Drunk, z.Happy, z.Inflated, z.Concentrated, z
        .Shocked_1, z.Shocked_2, z.Sleepy, z.Downed, z.Dead_1, z.Dead_2
      ]
    },
    [i.integratedFont]: {
      type: Y.selector,
      default: z.ProximaNova,
      list: [z.ProximaNova, z[`San-Francisco`]]
    },
    [i.cruiseType]: {
      type: Y.selector,
      default: z.SpeedLimit,
      list: [z.SpeedLimit, z.Default]
    },
    [i.cruiseValue]: {
      type: Y.range,
      default: 150
    },
    [i.deathAnim]: {
      type: Y.checkbox,
      default: !0
    },
    [i.hotkeys]: {
      type: Y.range,
      default: 0,
      sliderOptions: {
        min: 0,
        max: 3,
        interval: 1
      }
    },
    [i.gameInputType]: {
      type: Y.selector,
      default: z.SpeedLimit,
      list: [z.Standard, z.GamePad, z.SteeringWheel]
    },
    [i.ambientMusic]: {
      type: Y.checkbox,
      default: !0
    },
    [i.ambientMusicVol]: {
      type: Y.range,
      default: 75
    },
    [i.radarSound]: {
      type: Y.checkbox,
      default: !0
    },
    [i.generalSoundVol]: {
      type: Y.range,
      default: 75
    },
    [i.clothesSounds]: {
      type: Y.checkbox,
      default: !0
    },
    [i.callNotify]: {
      type: Y.checkbox,
      default: !0
    },
    [i.callNotifyVol]: {
      type: Y.range,
      default: 75
    },
    [i.walkieSoundVol]: {
      type: Y.range,
      default: 75
    },
    [i.seatbeltWarn]: {
      type: Y.checkbox,
      default: !1
    },
    [i.radioSoundVol]: {
      type: Y.range,
      default: 75
    },
    [i.animMusic]: {
      type: Y.checkbox,
      default: !0
    },
    [i.animMusicVol]: {
      type: Y.range,
      default: 75
    },
    [i.voiceSoundVol]: {
      type: Y.range,
      default: 75
    },
    [i.gpsVoice]: {
      type: Y.checkbox,
      default: !1
    },
    [i.radioDelay]: {
      type: Y.selector,
      default: z[`0ms`],
      list: [z[`0ms`], z[`20ms`], z[`50ms`], z[`100ms`], z[`200ms`], z[`500ms`], z[`1000ms`]],
      isSmall: !0
    },
    [i.voiceType]: {
      type: Y.selector,
      default: z.pushToTalk,
      list: [z.voiceActivation, z.pushToTalk]
    },
    [i.voiceInputSensitivity]: {
      type: Y.range,
      default: 60,
      sliderOptions: {
        min: 10,
        max: 90,
        interval: 1
      }
    },
    [i.volumeCinema]: {
      type: Y.range,
      default: 50
    },
    [i.noiseSuppression]: {
      type: Y.checkbox,
      default: !0
    },
    [i.hitmarkerSound]: {
      type: Y.checkbox,
      default: !1
    },
    [i.groupMarkerSound]: {
      type: Y.checkbox,
      default: !0
    },
    [i.voiceMute]: {
      type: Y.selector,
      default: z.No,
      list: [z.No, z.All, z.Below_2_Level, z.Below_3_Level, z.Below_4_Level, z.Below_5_Level, z.Below_6_Level, z.Below_7_Level, z
        .Below_8_Level, z.Below_9_Level, z.Below_10_Level, z.Below_11_Level, z.Below_12_Level, z.Below_13_Level, z.Below_14_Level, z
        .Below_15_Level
      ]
    },
    [i.no_audio]: {
      type: Y.selector,
      default: z.Standard,
      list: [z.Standard, z.DontHear, z.NoSound, z.Muted]
    },
    [i.reportNotifyVol]: {
      type: Y.range,
      default: 75
    },
    [i.chatSettings]: {
      type: Y.selector,
      default: z.Default,
      list: [z.Default, z.Custom]
    },
    [i.chatTheme]: {
      type: Y.selector,
      default: z.Clean,
      depends: {
        [i.chatSettings]: z.Custom
      },
      list: [z.Clean, z.Block]
    },
    [i.chatFont]: {
      type: Y.selector,
      default: z[`ProximaNova-Condensed`],
      depends: {
        [i.chatSettings]: z.Custom
      },
      list: [z.ProximaNova, z[`ProximaNova-Condensed`], z[`ProximaNova-ExtraCondensed`], z[`San-Francisco`]]
    },
    [i.chatFontStyle]: {
      type: Y.selector,
      default: z.Semibold,
      depends: {
        [i.chatSettings]: z.Custom
      },
      list: [z.Light, z.Regular, z.Semibold, z.Bold]
    },
    [i.chatBorderType]: {
      type: Y.selector,
      default: z.Stroke,
      depends: {
        [i.chatSettings]: z.Custom
      },
      list: [z.Stroke, z.Shadow]
    },
    [i.chatColor]: {
      type: Y.colorPicker,
      default: {
        [J.background]: `7F63BCB3`,
        [J.text]: `FFFFFFFF`
      },
      depends: {
        [i.chatSettings]: z.Custom
      }
    },
    [i.chatTimestamp]: {
      type: Y.selector,
      default: z.No,
      depends: {
        [i.chatSettings]: z.Custom
      },
      list: [z.No, z.Time, z.DateTime]
    },
    [i.chatFontSize]: {
      type: Y.range,
      default: 18,
      depends: {
        [i.chatSettings]: z.Custom
      },
      sliderOptions: {
        min: 12,
        max: 30,
        interval: 1
      }
    },
    [i.chatFontShadow]: {
      type: Y.range,
      default: 3,
      depends: {
        [i.chatSettings]: z.Custom,
        [i.chatBorderType]: z.Shadow
      },
      sliderOptions: {
        min: 0,
        max: 6,
        interval: 1
      }
    },
    [i.chatFontShadowAlpha]: {
      type: Y.range,
      default: 1,
      depends: {
        [i.chatSettings]: z.Custom,
        [i.chatBorderType]: z.Shadow
      },
      sliderOptions: {
        min: 0,
        max: 1,
        interval: .01
      }
    },
    [i.chatLinesMargin]: {
      type: Y.range,
      default: 0,
      depends: {
        [i.chatSettings]: z.Custom
      }
    },
    [i.chatLineHeight]: {
      type: Y.range,
      default: 7,
      depends: {
        [i.chatSettings]: z.Custom
      },
      sliderOptions: {
        min: 0,
        max: 10,
        interval: 1
      }
    },
    [i.chatFilters]: {
      type: Y.checkbox,
      default: !0,
      depends: {
        [i.chatSettings]: z.Custom
      }
    },
    [i.chatWidth]: {
      type: Y.range,
      default: 500,
      depends: {
        [i.chatSettings]: z.Custom
      },
      sliderOptions: {
        min: 200,
        max: 800,
        interval: 10
      }
    },
    [i.chatHeight]: {
      type: Y.range,
      default: 400,
      depends: {
        [i.chatSettings]: z.Custom
      },
      sliderOptions: {
        min: 200,
        max: 800,
        interval: 10
      }
    },
    [i.chatCmdsSettings]: {
      type: Y.selector,
      default: z.Disabled,
      list: [z.Default, z.Custom, z.Disabled]
    },
    [i.chatCmdsFont]: {
      type: Y.selector,
      default: z[`ProximaNova-Condensed`],
      depends: {
        [i.chatCmdsSettings]: z.Custom
      },
      list: [z.ProximaNova, z[`ProximaNova-Condensed`], z[`ProximaNova-ExtraCondensed`], z[`San-Francisco`]]
    },
    [i.chatCmdsFontStyle]: {
      type: Y.selector,
      default: z.Semibold,
      depends: {
        [i.chatCmdsSettings]: z.Custom
      },
      list: [z.Light, z.Regular, z.Semibold, z.Bold]
    },
    [i.chatCmdsFontSize]: {
      type: Y.range,
      default: 17,
      depends: {
        [i.chatCmdsSettings]: z.Custom
      },
      sliderOptions: {
        min: 12,
        max: 30,
        interval: 1
      }
    },
    [i.chatCmdsFontColor]: {
      type: Y.colorPicker,
      default: {
        [J.background]: `7F63BCB3`,
        [J.text]: `FFFFFFFF`
      },
      depends: {
        [i.chatCmdsSettings]: z.Custom
      }
    },
    [i.chatCmdsOrder]: {
      type: Y.multipleSelector,
      default: [z.report, z.b, z.me, z.do, z.try],
      depends: {
        [i.chatCmdsSettings]: z.Custom
      },
      list: [z.report, z.b, z.me, z.do, z.try, z.s, z.w, z.m, z.f, z.fb, z.c, z.cb, z.dep, z.mark, z.mark2, z.gnews, z.wnews, z.adv, z
        .vmute, z.pay, z.g, z.gb
      ]
    },
    [i.phone]: {
      type: Y.keyBind,
      cantDelete: !0,
      exclusiveKeys: !0,
      default: {
        keys: [Z.Up],
        triggerType: X.PRESSED,
        context: `default`,
        actionId: i.phone
      }
    },
    [i.table]: {
      type: Y.keyBind,
      cantDelete: !0,
      exclusiveKeys: !0,
      default: {
        keys: [Z.Down],
        triggerType: X.PRESSED,
        context: `default`,
        actionId: i.table
      }
    },
    [i.pressI]: {
      type: Y.keyBind,
      cantDelete: !0,
      exclusiveKeys: !0,
      default: {
        keys: [Z.I],
        triggerType: X.RELEASED,
        context: `default`,
        actionId: i.pressI
      }
    },
    [i.voice]: {
      type: Y.keyBind,
      exclusiveKeys: !0,
      default: {
        keys: [Z.N],
        triggerType: X.DOWN,
        context: `default`,
        actionId: i.voice
      }
    },
    [i.radio]: {
      type: Y.keyBind,
      default: {
        keys: [0],
        triggerType: X.DOWN,
        context: `default`,
        actionId: i.radio
      }
    },
    [i.groupCreateMarker]: {
      type: Y.keyBind,
      default: {
        keys: [0],
        triggerType: X.PRESSED,
        context: `default`,
        actionId: i.groupCreateMarker
      }
    },
    [i.groupChangeIndicator]: {
      type: Y.keyBind,
      default: {
        keys: [0],
        triggerType: X.PRESSED,
        context: `default`,
        actionId: i.groupChangeIndicator
      }
    },
    [i.fingerPointing]: {
      type: Y.keyBind,
      default: {
        keys: [Z.B],
        triggerType: X.DOWN,
        context: `default`,
        actionId: i.fingerPointing
      }
    },
    [i.chatChangeTab]: {
      type: Y.keyBind,
      default: {
        keys: [0],
        triggerType: X.DOWN,
        context: `default`,
        actionId: i.chatChangeTab
      }
    },
    [i.mainMenu]: {
      type: Y.keyBind,
      cantDelete: !0,
      exclusiveKeys: !0,
      default: {
        keys: [Z.F2],
        triggerType: X.RELEASED,
        context: `default`,
        actionId: i.mainMenu
      }
    },
    [i.tasksMenu]: {
      type: Y.keyBind,
      exclusiveKeys: !0,
      default: {
        keys: [0],
        triggerType: X.RELEASED,
        context: `default`,
        actionId: i.tasksMenu
      }
    },
    [i.reportMenu]: {
      type: Y.keyBind,
      exclusiveKeys: !0,
      default: {
        keys: [Z.F11],
        triggerType: X.RELEASED,
        context: `default`,
        actionId: i.reportMenu
      }
    },
    [i.openGarageInfo]: {
      type: Y.keyBind,
      exclusiveKeys: !0,
      default: {
        keys: [Z.F4],
        triggerType: X.PRESSED,
        context: `default`,
        actionId: i.openGarageInfo
      }
    },
    [i.circleAnimMenu]: {
      type: Y.keyBind,
      default: {
        keys: [Z.X],
        triggerType: X.DOWN,
        context: `default`,
        actionId: i.circleAnimMenu
      }
    },
    [i.langWheel]: {
      type: Y.keyBind,
      exclusiveKeys: !0,
      default: {
        keys: [Z.MouseMiddle],
        triggerType: X.DOWN,
        context: `default`,
        actionId: i.langWheel
      }
    },
    [i.acceptRequest]: {
      type: Y.keyBind,
      exclusiveKeys: !0,
      default: {
        keys: [Z.Y],
        triggerType: X.RELEASED,
        context: `default`,
        actionId: i.acceptRequest
      }
    },
    [i.denyRequest]: {
      type: Y.keyBind,
      exclusiveKeys: !0,
      default: {
        keys: [Z.H],
        triggerType: X.RELEASED,
        context: `default`,
        actionId: i.denyRequest
      }
    },
    [i.pickupItem]: {
      type: Y.keyBind,
      default: {
        keys: [Z.E],
        triggerType: X.RELEASED,
        context: `default`,
        actionId: i.pickupItem
      }
    },
    [i.takeItemFromHands]: {
      type: Y.keyBind,
      cantDelete: !0,
      default: {
        keys: [Z.Key0],
        triggerType: X.RELEASED,
        context: `default`,
        actionId: i.takeItemFromHands
      }
    },
    [i.interaction]: {
      type: Y.keyBind,
      cantDelete: !0,
      default: {
        keys: [Z.G],
        triggerType: X.RELEASED,
        context: `default`,
        actionId: i.interaction
      }
    },
    [i.pressE]: {
      type: Y.keyBind,
      cantDelete: !0,
      default: {
        keys: [Z.E],
        triggerType: X.DOWN,
        context: `default`,
        actionId: i.pressE
      }
    },
    [i.acceptCallFromNotify]: {
      type: Y.keyBind,
      cantDelete: !0,
      default: {
        keys: [Z.Y],
        triggerType: X.RELEASED,
        context: `default`,
        actionId: i.acceptCallFromNotify
      }
    },
    [i.hideCallFromNotify]: {
      type: Y.keyBind,
      cantDelete: !0,
      default: {
        keys: [Z.H],
        triggerType: X.RELEASED,
        context: `default`,
        actionId: i.hideCallFromNotify
      }
    },
    [i.seeCallFromNotify]: {
      type: Y.keyBind,
      cantDelete: !0,
      default: {
        keys: [Z.M],
        triggerType: X.RELEASED,
        context: `default`,
        actionId: i.seeCallFromNotify
      }
    },
    [i.driverEnter]: {
      type: Y.keyBind,
      default: {
        keys: [Z.F],
        triggerType: X.DOWN,
        context: `default`,
        actionId: i.driverEnter
      }
    },
    [i.passengerEnter]: {
      type: Y.keyBind,
      default: {
        keys: [Z.G],
        triggerType: X.PRESSED,
        context: `default`,
        actionId: i.passengerEnter
      }
    },
    [i.toggleEngine]: {
      type: Y.keyBind,
      default: {
        keys: [Z.B],
        triggerType: X.RELEASED,
        context: `default`,
        actionId: i.toggleEngine
      }
    },
    [i.carLock]: {
      type: Y.keyBind,
      default: {
        keys: [Z.L],
        triggerType: X.RELEASED,
        context: `default`,
        actionId: i.carLock
      }
    },
    [i.belt]: {
      type: Y.keyBind,
      default: {
        keys: [Z.J],
        triggerType: X.RELEASED,
        context: `default`,
        actionId: i.belt
      }
    },
    [i.gps]: {
      type: Y.keyBind,
      exclusiveKeys: !0,
      default: {
        keys: [Z.F3],
        triggerType: X.RELEASED,
        context: `default`,
        actionId: i.gps
      }
    },
    [i.cruise]: {
      type: Y.keyBind,
      default: {
        keys: [0],
        triggerType: X.PRESSED,
        context: `default`,
        actionId: i.cruise
      }
    },
    [i.autopilot]: {
      type: Y.keyBind,
      default: {
        keys: [0],
        triggerType: X.RELEASED,
        context: `default`,
        actionId: i.autopilot
      }
    },
    [i.cuff]: {
      type: Y.keyBind,
      default: {
        keys: [Z.Key6],
        triggerType: X.PRESSED,
        context: `default`,
        actionId: i.cuff
      }
    },
    [i.followPlayer]: {
      type: Y.keyBind,
      default: {
        keys: [Z.Key7],
        triggerType: X.PRESSED,
        context: `default`,
        actionId: i.followPlayer
      }
    },
    [i.hookCuffedPlayer]: {
      type: Y.keyBind,
      default: {
        keys: [Z.Key8],
        triggerType: X.PRESSED,
        context: `default`,
        actionId: i.hookCuffedPlayer
      }
    },
    [i.recording]: {
      type: Y.keyBind,
      default: {
        keys: [0],
        triggerType: X.RELEASED,
        context: `default`,
        actionId: i.recording
      }
    },
    [i.changeVisorState]: {
      type: Y.keyBind,
      default: {
        keys: [0],
        triggerType: X.RELEASED,
        context: `default`,
        actionId: i.changeVisorState
      }
    },
    [i.megaphone]: {
      type: Y.keyBind,
      default: {
        keys: [0],
        triggerType: X.DOWN,
        context: `default`,
        actionId: i.megaphone
      }
    },
    [i.crouch]: {
      type: Y.keyBind,
      default: {
        keys: [0],
        triggerType: X.RELEASED,
        context: `default`,
        actionId: i.crouch
      }
    },
    [i.crawl]: {
      type: Y.keyBind,
      default: {
        keys: [0],
        triggerType: X.RELEASED,
        context: `default`,
        actionId: i.crawl
      }
    },
    [i.OOCMode]: {
      type: Y.keyBind,
      default: {
        keys: [0],
        triggerType: X.DOWN,
        context: `default`,
        actionId: i.OOCMode
      }
    },
    [i.pressF]: {
      type: Y.keyBind,
      default: {
        keys: [Z.F],
        triggerType: X.RELEASED,
        context: `default`,
        actionId: i.pressF
      }
    },
    [i.clothesAction]: {
      type: Y.keyBind,
      default: {
        keys: [0],
        triggerType: X.RELEASED,
        context: `default`,
        actionId: i.clothesAction
      }
    },
    [i.cancelMacro]: {
      type: Y.keyBind,
      default: {
        keys: [0],
        triggerType: X.RELEASED,
        context: `default`,
        actionId: i.cancelMacro
      }
    },
    [i.muteMicrophone]: {
      type: Y.keyBind,
      default: {
        keys: [0],
        triggerType: X.RELEASED,
        context: `default`,
        actionId: i.muteMicrophone
      }
    },
    [i.changeCamShoulder]: {
      type: Y.keyBind,
      default: {
        keys: [0],
        triggerType: X.PRESSED,
        context: `default`,
        actionId: i.changeCamShoulder
      }
    },
    [i.useFastKey1]: {
      type: Y.keyBind,
      default: {
        keys: [Z.Key1],
        triggerType: X.PRESSED,
        context: `default`,
        actionId: i.useFastKey1
      }
    },
    [i.useFastKey2]: {
      type: Y.keyBind,
      default: {
        keys: [Z.Key2],
        triggerType: X.PRESSED,
        context: `default`,
        actionId: i.useFastKey2
      }
    },
    [i.useFastKey3]: {
      type: Y.keyBind,
      default: {
        keys: [Z.Key3],
        triggerType: X.PRESSED,
        context: `default`,
        actionId: i.useFastKey3
      }
    },
    [i.useItemInInventory]: {
      type: Y.keyBind,
      default: {
        keys: [Z.E],
        triggerType: X.PRESSED,
        context: `default`,
        actionId: i.useItemInInventory
      }
    },
    [i.rotateItemInInventory]: {
      type: Y.keyBind,
      default: {
        keys: [Z.Space],
        triggerType: X.PRESSED,
        context: `default`,
        actionId: i.rotateItemInInventory
      }
    },
    [i.dropItemFromInventory]: {
      type: Y.keyBind,
      default: {
        keys: [0],
        triggerType: X.PRESSED,
        context: `default`,
        actionId: i.dropItemFromInventory
      }
    },
    [i.takeItemToInventory]: {
      type: Y.keyBind,
      default: {
        keys: [Z.E],
        triggerType: X.PRESSED,
        context: `default`,
        actionId: i.takeItemToInventory
      }
    },
    [i.splitItemInInventory]: {
      type: Y.keyBind,
      default: {
        keys: [Z.X],
        triggerType: X.PRESSED,
        context: `default`,
        actionId: i.splitItemInInventory
      }
    },
    [i.activation]: {
      type: Y.keyBind,
      default: {
        keys: [0],
        triggerType: X.DOWN,
        context: `default`,
        actionId: i.activation
      }
    },
    [i.hints]: {
      type: Y.checkbox,
      default: !1
    },
    [i.crosshairSettings]: {
      type: Y.selector,
      default: z.Default,
      list: [z.Default, z.Custom]
    },
    [i.crosshairColor]: {
      type: Y.colorPicker,
      depends: {
        [i.crosshairSettings]: z.Custom
      },
      default: {
        [J.crosshairColor]: `FFFFFFFF`,
        [J.crosshairEffectColor]: `FF0000FF`
      }
    },
    [i.crosshairCenter]: {
      type: Y.selector,
      default: z.No,
      depends: {
        [i.crosshairSettings]: z.Custom
      },
      list: [z.No, z.Small, z.Large]
    },
    [i.crosshairCentralDistance]: {
      type: Y.range,
      default: 1,
      depends: {
        [i.crosshairSettings]: z.Custom
      },
      sliderOptions: {
        min: 0,
        max: 10,
        interval: 1
      }
    },
    [i.crosshairLineLength]: {
      type: Y.range,
      default: 1,
      depends: {
        [i.crosshairSettings]: z.Custom
      },
      sliderOptions: {
        min: 0,
        max: 30,
        interval: 1
      }
    },
    [i.crosshairLineThickness]: {
      type: Y.range,
      default: 1,
      depends: {
        [i.crosshairSettings]: z.Custom
      },
      sliderOptions: {
        min: 0,
        max: 10,
        interval: 1
      }
    },
    [i.crosshairIncline]: {
      type: Y.range,
      default: 1,
      depends: {
        [i.crosshairSettings]: z.Custom
      },
      sliderOptions: {
        min: 0,
        max: 90,
        interval: 1
      }
    },
    [i.crosshairStroke]: {
      type: Y.range,
      default: 1,
      depends: {
        [i.crosshairSettings]: z.Custom
      },
      sliderOptions: {
        min: 0,
        max: 3,
        interval: 1
      }
    },
    [i.crosshairOpacity]: {
      type: Y.range,
      default: 1,
      depends: {
        [i.crosshairSettings]: z.Custom
      },
      sliderOptions: {
        min: 0,
        max: 1,
        interval: .01
      }
    },
    [i.telegramIsActivated]: {
      type: Y.checkbox,
      default: !1
    },
    [i.telegramActivity]: {
      type: Y.checkbox,
      default: !1
    },
    [i.telegramRules]: {
      type: Y.checkbox,
      default: !1
    },
    [i.telegramAttack]: {
      type: Y.checkbox,
      default: !1
    },
    [i.territoryAttack]: {
      type: Y.checkbox,
      default: !1
    },
    [i.telegramPersonalHouse]: {
      type: Y.checkbox,
      default: !1
    },
    [i.telegramFamilyHouse]: {
      type: Y.checkbox,
      default: !1
    },
    [i.telegramFamilyOffice]: {
      type: Y.checkbox,
      default: !1
    },
    [i.telegramFamilyStorage]: {
      type: Y.checkbox,
      default: !1
    },
    [i.telegramApartment]: {
      type: Y.checkbox,
      default: !1
    },
    [i.telegramBusiness]: {
      type: Y.checkbox,
      default: !1
    },
    [i.rentalTransport]: {
      type: Y.checkbox,
      default: !1
    },
    [i.telegramVictory]: {
      type: Y.checkbox,
      default: !1
    },
    [i.telegramSale]: {
      type: Y.checkbox,
      default: !1
    },
    [i.telegramBid]: {
      type: Y.checkbox,
      default: !1
    },
    [i.telegramStock]: {
      type: Y.checkbox,
      default: !1
    },
    [i.rentalReturn]: {
      type: Y.checkbox,
      default: !1
    },
    [i.adminDeleteWeazelNews]: {
      type: Y.checkbox,
      default: !0
    },
    [i.adminDeleteMarketplace]: {
      type: Y.checkbox,
      default: !0
    },
    [i.adminBigChipsExchange]: {
      type: Y.checkbox,
      default: !0
    },
    [i.adminLargeMoneyTransfer]: {
      type: Y.checkbox,
      default: !0
    },
    [i.adminFamilyBonus]: {
      type: Y.checkbox,
      default: !0
    },
    [i.adminMassBonus]: {
      type: Y.checkbox,
      default: !0
    },
    [i.adminCaptZoneColorChange]: {
      type: Y.checkbox,
      default: !0
    },
    [i.adminFractionBonus]: {
      type: Y.checkbox,
      default: !0
    },
    [i.adminFractionFunding]: {
      type: Y.checkbox,
      default: !0
    },
    [i.adminCharacterAppearanceChange]: {
      type: Y.checkbox,
      default: !0
    },
    [i.adminCharacterNameChange]: {
      type: Y.checkbox,
      default: !0
    },
    [i.adminAntiCheatBan]: {
      type: Y.checkbox,
      default: !0
    },
    [i.adminSystemShutdown]: {
      type: Y.checkbox,
      default: !0
    },
    [i.adminAdminLeakBan]: {
      type: Y.checkbox,
      default: !0
    },
    [i.adminForbiddenAnimation]: {
      type: Y.checkbox,
      default: !0
    },
    [i.adminSuspiciousDonateActivity]: {
      type: Y.checkbox,
      default: !0
    },
    [i.adminForbiddenSoftware]: {
      type: Y.checkbox,
      default: !0
    },
    [i.adminStungunUsage]: {
      type: Y.checkbox,
      default: !0
    },
    [i.adminAimUsage]: {
      type: Y.checkbox,
      default: !0
    },
    [i.camShoulderOrientation]: {
      type: Y.selector,
      default: z.ShoulderRight,
      list: [z.ShoulderLeft, z.ShoulderRight]
    }
  },
  ct = {
    colors: {
      "~r~": `F53939`,
      "~b~": `78D7EF`,
      "~g~": `58DE80`,
      "~y~": `FFC130`,
      "~p~": `9D65F1`,
      "~q~": `F3336E`,
      "~o~": `FC9336`,
      "~c~": `B1B2BA`,
      "~m~": `4F505A`,
      "~u~": `121213`,
      "~w~": `FFFFFF`
    },
    methods: {
      getConvertedMessage(e, t = !1, n = !1) {
        e = String(e).trim();
        let r = Object.keys(this.$options.colors),
          i = Object.values(this.$options.colors);
        for (let t = 0; t < r.length; t++) e = e.replace(r[t], `@{${i[t]}}`);
        let a = [],
          o;
        if (o = t ? this.matchAll(/@{([a-zA-Z])+}/g, e) : this.matchAll(/@{([a-fA-F0-9]{6}|[a-fA-F0-9]{3})}/g, e), !o.length) return a = [{
          text: e,
          color: t ? `default` : `white`
        }], a;
        let s = 0,
          c = 0;
        o[0].index !== 0 && a.push({
          text: e.slice(0, o[0].index),
          color: t ? `default` : `#fff`
        });
        for (let n = 0; n < o.length; n++) {
          let r = o[n];
          s = r.index + r[0].length, c = n + 1 >= o.length ? e.length : o[n + 1].index, a.push({
            text: e.slice(s, c),
            color: t ? r[0].slice(2, r[0].length - 1) : `#${r[1]}`
          })
        }
        return n && (console.log(a), a = a.reduce((e, t) => (e += `<span style="color: ${t.color};">${t.text}</span>`, e), ``)), a
      }
    }
  },
  lt = (e, t = 250) => {
    let n = B(null),
      r = () => {
        n.value !== null && (cancelAnimationFrame(n.value), n.value = null)
      },
      i = i => {
        let a = P(e);
        if (!a) return;
        r();
        let o = a.scrollTop,
          s = i - o,
          c = performance.now(),
          l = e => {
            let r = Math.min((e - c) / t, 1);
            a.scrollTop = o + s * (r * .95 + r ** 2 * .05), n.value = r < 1 - 2 ** -52 ? requestAnimationFrame(l) : null
          };
        n.value = requestAnimationFrame(l)
      };
    return {
      scrollToBottom: () => {
        let t = P(e);
        t && i(t.scrollHeight)
      },
      oneTickScroll: () => {
        let t = P(e);
        t && (t.scrollTop = t.scrollHeight)
      },
      cancel: r
    }
  },
  ut = G({
    name: `Captcha`,
    mixins: [Ne],
    props: {
      value: {
        type: String,
        required: !0
      }
    },
    data() {
      return {
        inited: !1,
        ctx: null
      }
    },
    mounted() {
      this.inited = !0, this.ctx = this.$refs.captchaCanvas.getContext(`2d`, {
        willReadFrequently: !0
      }), R(() => {
        this.generateCaptcha()
      })
    },
    watch: {
      windowHeight() {
        this.inited && R(this.generateCaptcha)
      },
      value() {
        this.inited && R(this.generateCaptcha)
      }
    },
    computed: {
      HEIGHT_MULTIPLIER() {
        return this.windowHeight / 1080
      },
      captchaSize() {
        return 112 * this.HEIGHT_MULTIPLIER
      }
    },
    methods: {
      getRandomColor() {
        return `rgb(${Math.floor(Math.random()*256)},${Math.floor(Math.random()*256)},${Math.floor(Math.random()*256)})`
      },
      generateCaptcha() {
        let e = 55 * this.HEIGHT_MULTIPLIER,
          t = this.$refs.captchaCanvas,
          n = this.ctx,
          r = t.width / 2,
          i = t.height / 2;
        n.clearRect(0, 0, t.width, t.height);
        for (let e = 0; e < 4; e++) {
          let e = String.fromCharCode(65 + Math.floor(Math.random() * 26)),
            r = Math.random() * t.width,
            i = Math.random() * t.height,
            a = Math.PI * .7 * Math.random() - Math.PI / 1.4;
          n.save(), n.globalAlpha = .6, n.font = `bold ${30*this.HEIGHT_MULTIPLIER}px Arial`, n.textAlign = `center`, n.textBaseline =
            `middle`, n.fillStyle = this.getRandomColor(), n.translate(r, i), n.rotate(a), n.fillText(e, 0, 0), n.restore()
        }
        n.save();
        let a = Math.random() * .2 - .1,
          o = Math.random() * .2 - .1;
        n.transform(1, o, a, 1, 0, 0), n.font = `bold ${e}px Arial`, n.textAlign = `center`, n.textBaseline = `middle`, n.fillStyle =
          `black`, n.fillText(this.value, r, i);
        let s = n.getImageData(0, 0, t.width, t.height),
          c = new Uint8ClampedArray(s.data.length),
          l = Math.round(Math.random()) ? 1 : -1;
        for (let e = 0; e < t.height; e++)
          for (let n = 0; n < t.width; n++) {
            let r = Math.floor(Math.sin(e / 10) * 5 * l),
              i = (e * t.width + (n + r)) * 4,
              a = (e * t.width + n) * 4;
            for (let e = 0; e < 4; e++) c[a + e] = s.data[i + e]
          }
        s.data.set(c), n.putImageData(s, 0, 0), n.restore();
        for (let e = 0; e < t.width; e++)
          for (let r = 0; r < t.height; r++) Math.random() > .96 && (n.fillStyle = this.getRandomColor(), n.fillRect(e, r, 1, 1));
        for (let e = 0; e < 5; e++) n.strokeStyle = this.getRandomColor(), n.lineWidth = 1, n.beginPath(), n.moveTo(Math.random() * t
          .width, Math.random() * t.height), n.lineTo(Math.random() * t.width, Math.random() * t.height), n.stroke()
      }
    }
  }),
  dt = [`width`, `height`];

function ft(e, t, n, r, i, a) {
  return s(), W(`canvas`, {
    ref: `captchaCanvas`,
    width: e.captchaSize,
    height: e.captchaSize
  }, null, 8, dt)
}
var pt = U(ut, [
    [`render`, ft]
  ]),
  mt = {
    name: `notification`,
    mixins: [M, ct],
    NOTIFICATION_ALIASES: {
      success: [],
      error: [`errors`],
      warn: [`warning`]
    },
    computed: {
      aliasedType() {
        for (let [e, t] of Object.entries(this.$options.NOTIFICATION_ALIASES))
          if ([e, ...t].includes(this.data.type)) return e;
        return `warn`
      }
    },
    props: {
      data: {
        required: !0,
        type: Object
      }
    }
  },
  ht = {
    class: `notification-block__icon-container`
  },
  gt = [`innerHTML`];

function _t(e, t, n, r, i, a) {
  let o = g(`SVGComponent`);
  return s(), W(`div`, {
    class: O([`notification-block align-center`, e.aliasedType])
  }, [I(`div`, ht, [C(o, {
    path: `icons/main/hud/notifications/${e.aliasedType}.svg`
  }, null, 8, [`path`])]), e.data.isSpan ? (s(), W(`div`, {
    key: 0,
    class: `notification-block__text`,
    innerHTML: e.$DOMPurify.sanitize(e.getConvertedMessage(e.data.message, !1, e.data.isSpan))
  }, null, 8, gt)) : (s(!0), W(N, {
    key: 1
  }, D(e.getConvertedMessage(e.data.message), t => (s(), W(`div`, {
    class: `notification-block__text`,
    style: q({
      color: t.color
    })
  }, j(e.$t(e.unescapeString(t.text))), 5))), 256))], 2)
}
var vt = U(mt, [
    [`render`, _t],
    [`__scopeId`, `data-v-a1866f4c`]
  ]),
  yt = {
    name: `news-notify`,
    mixins: [M],
    mounted() {
      this.nextAd()
    },
    methods: {
      ..._({
        nextAd: `main/nextAd`
      })
    },
    computed: {
      ...a({
        activeAd: e => e.main.activeAd
      })
    }
  },
  bt = {
    key: 0,
    class: `news-notify column-block`
  },
  xt = {
    class: `header-block row-block align-center full-width`
  },
  St = [`src`],
  Ct = {
    class: `headers-block column-block`
  },
  wt = {
    class: `callback flex-block`
  },
  Tt = [`src`],
  Et = {
    class: `notify-data full-width column-block`
  },
  Dt = {
    class: `notify-data__text-editor`
  },
  Ot = {
    class: `notify-data__text-message`
  },
  kt = {
    class: `row-block additional-info justify-between full-width`
  },
  At = {
    class: `align-center additional-info__text-tel`
  },
  jt = {
    class: `align-center additional-info__text-date`
  };

function Mt(e, t, r, i, a, o) {
  return s(), F(n, {
    name: `local-fade`,
    appear: ``
  }, {
    default: H(() => [e.activeAd == null ? A(``, !0) : (s(), W(`div`, bt, [I(`div`, xt, [I(`img`, {
      src: `${e.cdn}/img/main/hud/notifications/news/WN.svg`,
      alt: ``,
      class: `header-block__picture`
    }, null, 8, St), I(`div`, Ct, [I(`span`, null, j(e.$t(`cef.main.hud.notifications.news.adv`)), 1), t[0] ||= I(
      `span`, null, `Weazel News`, -1)]), I(`div`, wt, [I(`img`, {
      src: `${e.cdn}/img/main/hud/notifications/news/callback.svg`,
      alt: ``,
      class: `callback__picture`
    }, null, 8, Tt)])]), I(`div`, Et, [t[1] ||= I(`div`, {
      class: `timeline full-width`
    }, [I(`div`, {
      class: `timeline__progress full-width`
    })], -1), I(`div`, Dt, [I(`span`, null, j(e.$t(`cef.main.hud.notifications.news.editor`)) + `:`, 1), I(`span`, null,
      j(e.activeAd.editor.login), 1)]), I(`div`, Ot, j(e.activeAd.description), 1), I(`div`, kt, [I(`div`, At, [I(
      `span`, null, j(e.$t(`cef.main.hud.notifications.news.mob`)) + `:`, 1), I(`span`, null, j(e.activeAd
      .phone), 1)]), I(`div`, jt, j(e.activeAd.publishTime), 1)])])]))]),
    _: 1
  })
}
var Nt = U(yt, [
    [`render`, Mt],
    [`__scopeId`, `data-v-3055ee29`]
  ]),
  Pt = {
    key: 0,
    class: `wn-header`
  },
  Ft = {
    class: `main`
  },
  It = {
    class: `main-header`
  },
  Lt = {
    class: `main-header__logo`
  },
  Rt = {
    class: `main-header__content`
  },
  zt = {
    class: `title`
  },
  Bt = {
    class: `countdown`
  },
  Vt = {
    class: `main-line`
  },
  Ht = {
    class: `main-desc`
  },
  Ut = {
    class: `main-params`
  },
  Wt = {
    key: 0,
    class: `main-params__author`
  },
  Gt = {
    key: 1,
    class: `main-params__editor`
  },
  Kt = {
    key: 2,
    class: `main-params__number`
  },
  qt = {
    class: `main-footer`
  },
  Jt = {
    class: `main-footer__left`
  },
  Yt = U(G({
    __name: `WnNotify`,
    setup(e) {
      let t = B(null),
        i = B(0),
        a = B(0),
        o = null,
        c = B(!1),
        l = V(() => (a.value / _.duration * 100).toFixed(0)),
        u = B(!1),
        d = () => {
          _.duration && (o && clearInterval(o), o = setInterval(() => {
            a.value += 100
          }, 100))
        },
        f = () => {
          R(() => {
            console.log(`wnRef`, t.value?.clientHeight), t.value && (i.value = t.value.clientHeight)
          })
        },
        p = () => {},
        m = e => {
          console.log(`qwe`), Object.assign(_, {
            text: ``,
            duration: 0,
            createAt: 0,
            id: ``,
            userName: ``,
            editorName: ``,
            phoneNumber: 0,
            isMessage: !1,
            isLocation: !1,
            isAdmin: !1
          }), e ? (i.value = 0, c.value = !1, console.log(`payload`, e), h.value = !0, a.value = 0, Re(_, e, !0), u.value = !0, R(
          () => {
              f()
            }), d()) : h.value = !1
        },
        h = B(!1),
        _ = de({
          text: ``,
          duration: 0,
          createAt: 0,
          id: ``,
          userName: ``,
          editorName: ``,
          phoneNumber: 0,
          isMessage: !1,
          isLocation: !1,
          isAdmin: !1
        }),
        ee = e => {
          switch (e) {
            case `phone`:
              _.phoneNumber && typeof _.phoneNumber == `number` && k(`W2C:WnNotifyHud:Call`, {
                number: _.phoneNumber
              });
              break;
            case `message`:
              _.phoneNumber && typeof _.phoneNumber == `number` && k(`W2C:WnNotifyHud:Message`, {
                number: _.phoneNumber
              });
              break;
            case `location`:
              k(`W2C:WnNotifyHud:Geo`, {
                id: _.id
              });
              break;
            case `trash`:
              k(`W2C:WnNotifyHud:AdminDelete`, {
                id: _.id
              });
              break;
            default:
              break
          }
        };
      return v(() => {
        Ae(`C2W.WnNotifyHud.SetData`, m), k(`W2C:WnNotifyHud:Ready`)
      }), ie(() => {
        o && clearInterval(o)
      }), r(l, e => {
        Number(e) >= 100 && u.value && Number(e) <= 100 && (c.value = !0, console.log(1), setTimeout(() => {
          h.value = !1
        }, 200), u.value = !1, o && clearInterval(o), k(`W2C:WnNotifyHud:Ended`))
      }), (e, r) => {
        let a = g(`SVGComponent`);
        return s(), F(n, {
          name: `contentT`
        }, {
          default: H(() => [ve(I(`div`, {
            class: `wrapper`,
            style: q(`height: ${i.value?i.value:0}px`),
            "on:afterLeave": p
          }, [I(`div`, {
            ref_key: `wnRef`,
            ref: t,
            class: O([`wn`, {
              "swipe-left": c.value
            }])
          }, [_.phoneNumber || _.phoneNumber || _.isLocation || _.isAdmin ? (s(), W(`div`, Pt, [I(`p`, null, j(e.$t(
            `cef.main.hud.wnNotify.title`)), 1)])) : A(``, !0), I(`div`, Ft, [I(`div`, It, [I(`div`, Lt, [C(a, {
            path: `icons/wnNotify/logo.svg`
          })]), I(`div`, Rt, [I(`div`, zt, [K(j(e.$t(`cef.main.hud.wnNotify.notify`)) + ` `, 1), I(`span`,
            null, [I(`p`, Bt, j(e.$_DateTime.fromMillis(_.createAt * 1e3).toFormat(`HH:mm`)), 1),
              _?.type ? (s(), F(a, {
                key: 0,
                path: `icons/wnNotify/${_.type}.svg`
              }, null, 8, [`path`])) : A(``, !0)
            ])]), r[4] ||= I(`p`, null, `Weazel News`, -1)])]), I(`div`, Vt, [r[5] ||= I(`div`, {
            class: `main-line__back`
          }, null, -1), I(`div`, {
            class: `main-line__progress`,
            style: q(`width: ${l.value}%`)
          }, null, 4)]), I(`div`, Ht, j(_.text), 1), I(`div`, Ut, [_.userName ? (s(), W(`div`, Wt, [I(`div`,
              null, [K(j(e.$t(`cef.main.hud.wnNotify.author`)) + `: `, 1), I(`p`, null, j(_.userName),
                1)])])) : A(``, !0), _.editorName ? (s(), W(`div`, Gt, [I(`div`, null, [K(j(e.$t(
              `cef.main.hud.wnNotify.editor`)) + `: `, 1), I(`p`, null, j(_.editorName), 1)])])) : A(``, !
            0), _.phoneNumber ? (s(), W(`div`, Kt, [I(`div`, null, [K(j(e.$t(
              `cef.main.hud.wnNotify.phone`)) + `: `, 1), I(`p`, null, j(_.phoneNumber), 1)])])) : A(``, !0)
          ]), I(`div`, qt, [I(`div`, Jt, [_.phoneNumber ? (s(), W(`div`, {
            key: 0,
            class: `point`,
            onClick: r[0] ||= e => ee(`phone`)
          }, [C(a, {
            path: `icons/wnNotify/phone.svg`
          })])) : A(``, !0), _.phoneNumber ? (s(), W(`div`, {
            key: 1,
            class: `point`,
            onClick: r[1] ||= e => ee(`message`)
          }, [C(a, {
            path: `icons/wnNotify/message.svg`
          })])) : A(``, !0), _.isLocation ? (s(), W(`div`, {
            key: 2,
            class: `point`,
            onClick: r[2] ||= e => ee(`location`)
          }, [C(a, {
            path: `icons/wnNotify/location.svg`
          })])) : A(``, !0)]), _.isAdmin ? (s(), W(`div`, {
            key: 0,
            onClick: r[3] ||= e => ee(`trash`),
            class: `point`
          }, [C(a, {
            path: `icons/wnNotify/trash.svg`
          })])) : A(``, !0)])])], 2)], 36), [
            [fe, h.value]
          ])]),
          _: 1
        })
      }
    }
  }), [
    [`__scopeId`, `data-v-aac68928`]
  ]),
  Xt = {
    name: `disposable`,
    mixins: [M],
    computed: a({
      disposableNotify: e => e.main.disposableNotify
    })
  },
  Zt = {
    key: 0,
    class: `disposable-notification row-block align-end`
  },
  Qt = {
    class: `column-block`
  },
  $t = {
    class: `row-block`
  },
  en = [`src`];

function tn(e, t, r, i, a, o) {
  return s(), F(n, {
    name: `local-fade`,
    appear: ``
  }, {
    default: H(() => [e.disposableNotify == null ? A(``, !0) : (s(), W(`div`, Zt, [I(`div`, Qt, [I(`header`, $t, [I(`img`, {
      class: `exclamation`,
      src: `${e.cdn}/img/main/hud/notifications/disposable/exclamation.svg`,
      alt: ``
    }, null, 8, en), I(`span`, null, j(e.disposableNotify.title), 1)]), I(`main`, null, j(e.disposableNotify.message),
      1)]), t[0] ||= I(`div`, {
      class: `triangle`
    }, null, -1)]))]),
    _: 1
  })
}
var nn = U(Xt, [
    [`render`, tn],
    [`__scopeId`, `data-v-4d7aea8d`]
  ]),
  rn = {
    name: `new-notify`,
    data() {
      return {
        progress: 0,
        intervalValue: 200,
        interval: null,
        show: !1
      }
    },
    props: {
      newNotifications: {
        type: Object,
        required: !0
      }
    },
    computed: {
      getNotificationsLength() {
        return this.newNotifications.length
      }
    },
    methods: {
      ...je({
        clearnewNotifications: `main/clearnewNotifications`
      }),
      startTimer() {
        this.progress = 0, this.show = !0, this.interval = setInterval(() => {
          this.progress < 100 && this.newNotifications && this.newNotifications.length > 0 && this.newNotifications[0] && this
            .newNotifications[0].showTime ? this.progress += 100 / (this.newNotifications[0].showTime / this.intervalValue) : (
              clearInterval(this.interval), this.clearnewNotifications())
        }, this.intervalValue)
      }
    },
    mounted() {
      this.startTimer()
    },
    watch: {
      getNotificationsLength(e, t) {
        t < e || e > 0 && (this.show = !1, setTimeout(() => {
          this.startTimer()
        }, 1e3))
      }
    },
    beforeDestroy() {
      clearInterval(this.interval)
    }
  },
  an = {
    key: 0,
    class: `news-notify`,
    ref: `news-notify`
  },
  on = {
    class: `title`
  },
  sn = {
    class: `text`
  },
  cn = {
    class: `progress`
  };

function ln(e, t, r, i, a, o) {
  return s(), F(n, {
    name: `local-fade`,
    appear: ``
  }, {
    default: H(() => [C(n, {
      name: `local-fade`,
      appear: ``
    }, {
      default: H(() => [e.show ? (s(), W(`div`, an, [I(`div`, on, j(e.newNotifications[0].title), 1), I(`div`, sn, j(e
        .newNotifications[0].text), 1), I(`div`, cn, [I(`div`, {
        class: `progress-value`,
        style: q({
          width: e.progress + `%`,
          transition: `width 0.${e.intervalValue/100}s linear`
        })
      }, null, 4)])], 512)) : A(``, !0)]),
      _: 1
    })]),
    _: 1
  })
}
var un = U(rn, [
    [`render`, ln],
    [`__scopeId`, `data-v-b9e6ac96`]
  ]),
  dn = {
    name: `Keys`,
    iconsForKeys: S,
    longKeys: l,
    computed: a({
      keysBar: e => e.main.keysBar
    })
  },
  fn = {
    class: `keys-container full-width full-height`
  },
  pn = {
    key: 0,
    class: `key-block__title`
  },
  mn = {
    key: 1,
    class: `key-block__title`
  };

function hn(e, t, n, r, i, a) {
  let o = g(`SVGComponent`);
  return s(), W(`div`, fn, [(s(!0), W(N, null, D(e.keysBar, (t, n) => (s(), W(`div`, {
    key: `keys-${n}`,
    class: O([`keys-block row-block`, t.position.split(` `)])
  }, [(s(!0), W(N, null, D(t.keys, (t, n) => (s(), W(`div`, {
    key: `${t.value}-${n}-val`,
    class: `key-block row-block align-center`
  }, [t.title && t.title.length ? (s(), W(`span`, pn, j(t.title), 1)) : A(``, !0), (s(!0), W(N, null, D(t.keys,
    (n, r) => (s(), W(`div`, {
      key: `${r}-${t.title}`,
      class: O([`key-block-value`, {
        "long-button": e.$options.longKeys.includes(n.keyId)
      }])
    }, [e.$options.iconsForKeys.includes(n.keyId) ? (s(), F(o, {
      key: 0,
      class: `key-icon`,
      path: `icons/main/keys/${n.keyId}.svg`
    }, null, 8, [`path`])) : (s(), W(`span`, {
      key: 1,
      class: O([`font-size-level-${n.value.length}`, `key-block-value__text`])
    }, j(n.value), 3))], 2))), 128)), t.title2 && t.title2.length ? (s(), W(`span`, mn, j(t.title2), 1)) : A(
    ``, !0)]))), 128))], 2))), 128))])
}
var gn = U(dn, [
    [`render`, hn],
    [`__scopeId`, `data-v-efc81f30`]
  ]),
  _n = {
    class: `gift-image`
  },
  vn = {
    class: `gift-image__count`
  },
  yn = {
    class: `gift-text`
  },
  bn = U(G({
    __name: `Gift`,
    props: {
      giftsReceived: {}
    },
    setup(e) {
      let {
        t
      } = x(), n = () => {
        k(`W2C:Global:OpenModalGift`)
      };
      return (r, i) => {
        let a = g(`SVGComponent`);
        return s(), W(`div`, {
          class: `gift`,
          onClick: n
        }, [I(`div`, _n, [C(a, {
          path: `icons/main/hud/gift.svg`
        }), I(`div`, vn, [I(`p`, null, j(e.giftsReceived), 1)])]), I(`div`, yn, [I(`p`, null, j(P(t)(
          `cef.main.hud.giftsReceived.received`)), 1), I(`div`, null, j(P(t)(`cef.main.hud.giftsReceived.click`)), 1)])])
      }
    }
  }), [
    [`__scopeId`, `data-v-1340a01a`]
  ]),
  xn = {
    class: `hearts`
  },
  Sn = {
    class: `hearts-icon`
  },
  Cn = U(G({
    __name: `Hearts`,
    setup(e) {
      let {
        t
      } = x(), r = T(), i = V(() => r?.state?.main?.hearts);
      return (e, t) => {
        let r = g(`SVGComponent`);
        return s(), F(n, {
          appear: ``,
          name: `pageT`,
          mode: `out-in`
        }, {
          default: H(() => [I(`div`, xn, [(s(!0), W(N, null, D(i.value, e => (s(), W(`div`, Sn, [e.active ? (s(), F(r, {
            key: 0,
            class: `hearts-icon__active`,
            path: `icons/main/hud/hearts/heartActive.svg`
          })) : (s(), F(r, {
            key: 1,
            class: `hearts-icon__default`,
            path: `icons/main/hud/hearts/heart.svg`
          }))]))), 256))])]),
          _: 1
        })
      }
    }
  }), [
    [`__scopeId`, `data-v-b0a097ec`]
  ]),
  wn = G({
    name: `statuses`,
    mixins: [Ne],
    props: {
      item: {
        type: Object,
        required: !0
      },
      saveItemId: {
        type: String,
        required: !1
      }
    },
    data() {
      return {}
    },
    computed: {
      opacityChecker() {
        if (this.saveItemId === void 0 || this.saveItemId === null || this.saveItemId !== null && this.saveItemId !== void 0 && this
          .saveItemId === this.item.id) return !0
      },
      leftPercent() {
        if (Number(this.item?.endTime) === -1) return 100;
        let e = new Date(this.item?.endTime) - new Date(this.$_TimeSync.timestamp.value);
        return !this.item?.endTime || e <= 0 ? 0 : e / this.item?.duration * 100
      }
    }
  }),
  Tn = {
    class: `main`
  },
  En = {
    key: 0,
    class: `stack`
  };

function Dn(e, t, r, i, a, o) {
  let c = g(`SVGComponent`);
  return s(), F(n, {
    name: `local-fade`,
    appear: ``,
    mode: `out-in`
  }, {
    default: H(() => [I(`div`, {
        class: `item`,
        style: q({
          opacity: e.opacityChecker ? `1` : `0.5`
        })
      }, [I(`div`, Tn, [t[0] ||= I(`div`, {
        class: `background`
      }, null, -1), I(`div`, {
        style: q({
          height: `${e.leftPercent}%`,
          backgroundColor: e.item?.bgColor
        }),
        class: `status-background`
      }, null, 4), t[1] ||= I(`div`, {
        class: `border`
      }, null, -1), C(c, {
        class: O({
          "svg-new-format": e.item?.icon === 67 || e.item?.icon > 71
        }),
        path: `icons/main/hud/statuses/${e.item?.icon}.svg`
      }, null, 8, [`class`, `path`])]), e.item.stack > 1 ? (s(), W(`div`, En, [I(`p`, null, j(e.item.stack), 1)])) : A(``, !0)],
      4)]),
    _: 1
  })
}
var On = G({
    name: `statuses`,
    components: {
      listItem: U(wn, [
        [`render`, Dn],
        [`__scopeId`, `data-v-361af241`]
      ])
    },
    data() {
      return {
        saveItemId: null
      }
    },
    computed: {
      ...a({
        buffs: e => e.main.buffs,
        cursorVisible: e => e.main.cursorVisible
      }),
      descriptionModal() {
        return this.buffs.find(e => e.id === this.saveItemId)
      },
      isItemExists() {
        return this.buffs.some(e => e.id === this.saveItemId)
      }
    },
    methods: {
      handleMouseover(e) {
        console.log(`handleMouseover(id)`), !(this.saveItemId || !this.cursorVisible) && (console.log(`qwe`), this.saveItemId = e)
      },
      handleMouseout() {
        console.log(`2`), this.saveItemId = null
      }
    }
  }),
  kn = {
    class: `statuses`
  },
  An = {
    key: 0,
    class: `description-block`
  },
  jn = {
    class: `header`
  },
  Mn = {
    class: `title`
  },
  Nn = [`innerHTML`],
  Pn = {
    class: `desc`
  },
  Fn = [`innerHTML`],
  In = {
    key: 0,
    class: `timer`
  },
  Ln = {
    class: `timer__title`
  },
  Rn = {
    class: `timer__value`
  },
  zn = {
    key: 0
  },
  Bn = {
    key: 1
  },
  Vn = {
    key: 2
  },
  Hn = {
    class: `list`
  };

function Un(e, t, r, i, a, o) {
  let c = g(`SVGComponent`),
    l = g(`VueCountdown`),
    u = g(`list-item`);
  return s(), W(`div`, kn, [C(n, {
    name: `local-fade`,
    appear: ``,
    mode: `out-in`
  }, {
    default: H(() => [e.isItemExists && e.cursorVisible ? (s(), W(`div`, An, [I(`div`, jn, [I(`div`, Mn, [C(c, {
      class: O({
        "svg-new-format": e.descriptionModal?.icon === 67 || e.descriptionModal?.icon > 71
      }),
      path: `icons/main/hud/statuses/${e.descriptionModal?.icon}.svg`
    }, null, 8, [`class`, `path`]), I(`p`, {
      innerHTML: e.descriptionModal?.title
    }, null, 8, Nn)]), I(`div`, Pn, [I(`p`, {
      innerHTML: e.descriptionModal?.desc
    }, null, 8, Fn)])]), Number(e.descriptionModal?.endTime) === -1 ? A(``, !0) : (s(), W(`div`, In, [I(`div`, Ln, j(e
      .$t(`cef.main.hud.statuses.works`)), 1), e.descriptionModal?.endTime ? (s(), F(l, {
      key: 0,
      time: new Date(e.descriptionModal?.endTime) - new Date(e.$_TimeSync.timestamp.value)
    }, {
      default: H(({
        days: t,
        hours: n,
        minutes: r,
        seconds: i
      }) => [I(`div`, Rn, [t ? (s(), W(`p`, zn, j(t) + j(e.$t(`cef.main.hud.statuses.days`)) + `. \xA0`,
        1)) : A(``, !0), n ? (s(), W(`p`, Bn, j(n) + j(e.$t(`cef.main.hud.statuses.hours`)) +
        `. \xA0`, 1)) : A(``, !0), r ? (s(), W(`p`, Vn, j(r) + j(e.$t(
        `cef.main.hud.statuses.minutes`)) + `. \xA0`, 1)) : A(``, !0), I(`p`, null, j(i) + j(e.$t(
        `cef.main.hud.statuses.seconds`)) + `.`, 1)])]),
      _: 1
    }, 8, [`time`])) : A(``, !0)]))])) : A(``, !0)]),
    _: 1
  }), I(`div`, Hn, [(s(!0), W(N, null, D(e.buffs, t => (s(), F(u, {
    saveItemId: e.saveItemId,
    key: t.id,
    item: t,
    onMouseover: n => e.handleMouseover(t.id),
    onMouseleave: e.handleMouseout
  }, null, 8, [`saveItemId`, `item`, `onMouseover`, `onMouseleave`]))), 128))])])
}
var Wn = U(On, [
    [`render`, Un],
    [`__scopeId`, `data-v-f34296f7`]
  ]),
  Gn = {
    class: `call`
  },
  Kn = {
    class: `call-header`
  },
  qn = [`src`],
  Jn = {
    class: `call-header__title`
  },
  Yn = {
    class: `count`
  },
  Xn = {
    key: 0
  },
  Zn = {
    key: 0
  },
  Qn = {
    class: `call-header__title-add`
  },
  $n = {
    key: 0,
    class: `fraction`
  },
  er = {
    class: `call-line`
  },
  tr = {
    class: `call-body`
  },
  nr = {
    key: 0
  },
  rr = {
    key: 1,
    class: `value`
  },
  ir = {
    key: 1,
    class: `__comment`
  },
  ar = {
    key: 1
  },
  or = {
    class: `call-buttons`
  },
  sr = {
    class: `call-buttons__button-bind`
  },
  cr = {
    class: `call-buttons__button-bind`
  },
  lr = U(G({
    __name: `Call`,
    props: {
      index: {},
      call: {},
      canUseBtn: {
        type: Boolean
      },
      routerPath: {
        type: Boolean
      },
      tradePropose: {
        type: Boolean
      }
    },
    emits: [`callClicked`, `callEnded`, `updateHeight`],
    setup(e, {
      emit: t
    }) {
      let i = e,
        a = B(null),
        o = B(0),
        c = B(!1),
        l = B(!1),
        u = B(`callClicked`),
        f = null,
        p = t,
        m = V(() => i.call.timeToDestroy === -1 ? 100 : (o.value / i.call.timeToDestroy * 100).toFixed(0)),
        h = () => {
          u.value === `callClicked` ? ee(i.call.id, l.value) : p(`callEnded`, i.call.id)
        },
        _ = () => {
          i.call.timeToDestroy && (f = setInterval(() => {
            o.value += 100
          }, 100))
        },
        ee = (e, t) => p(`callClicked`, e, t),
        te = e => {
          i.canUseBtn && !i.routerPath && !i.tradePropose && (String(e.keyCode) === String(i.call.leftButton.button) ? b(!0) : String(e
            .keyCode) === String(i.call.rightButton.button) && b(!1))
        },
        y = () => {
          R(() => {
            a.value && p(`updateHeight`, a.value.offsetHeight)
          })
        },
        b = e => {
          c.value = !1, l.value = e
        };
      return v(() => {
        window.addEventListener(`resize`, () => {
          a.value && i.index === 0 && y()
        }), c.value = !0, i.call.timeToDestroy !== -1 && i.index === 0 && _(), i.index === 0 && y(), d(`keydown`, te)
      }), r(() => i.index, e => {
        e === 0 && y(), e === 0 && i.call.timeToDestroy !== -1 && _()
      }), r(m, e => {
        Number(e) >= 100 && i.call.timeToDestroy !== -1 && (c.value = !1, u.value = `callEnded`)
      }), ne(() => {
        f && clearInterval(f)
      }), (t, r) => {
        let i = g(`SVGComponent`);
        return s(), F(n, {
          name: `contentT`,
          onAfterLeave: h
        }, {
          default: H(() => [ve(I(`div`, {
            ref_key: `firstCall`,
            ref: a,
            class: `call-wrapper`
          }, [I(`div`, Gn, [I(`div`, Kn, [I(`img`, {
            class: `call-header__icon`,
            src: t.$_getImage(`icons/callsNotify/calls/logos/${e.call.icon}.webp`),
            alt: `logo`
          }, null, 8, qn), I(`div`, Jn, [I(`div`, null, [I(`div`, null, j(e.call?.title), 1), I(`div`, Yn, [e
            .call?.addictionalData?.type === `counter` ? (s(), W(`div`, Xn, [I(`div`, null, j(e.call
              .addictionalData.min), 1), e.call.addictionalData.max ? (s(), W(`span`, Zn,
              `/ ` + j(e.call.addictionalData.max), 1)) : A(``, !0)])) : A(``, !0), C(i, {
              path: `icons/callsNotify/calls/icons/${e.call.miniIcon}.svg`
            }, null, 8, [`path`])
          ])]), I(`div`, Qn, [I(`p`, null, [K(j(e.call?.subtitle) + ` `, 1), e.call?.label ? (s(), W(
            `span`, $n, j(e.call.label), 1)) : A(``, !0)])])])]), I(`div`, er, [r[2] ||= I(`div`, {
            class: `call-line__back`
          }, null, -1), I(`div`, {
            class: `call-line__progress`,
            style: q(`background: ${e.call?.color}; width: ${m.value}%`)
          }, null, 4)]), I(`div`, tr, [e.call?.fields ? (s(!0), W(N, {
            key: 0
          }, D(e.call.fields, e => (s(), W(`div`, {
            key: e?.key
          }, [e?.key == `comment` ? (s(), W(`p`, ir, [I(`span`, null, j(e.name), 1), K(` : ` + j(e
            .value), 1)])) : (s(), W(N, {
            key: 0
          }, [e?.name ? (s(), W(`span`, nr, j(e.name) + `:`, 1)) : A(``, !0), e?.value ? (s(),
            W(`span`, rr, j(e.value), 1)) : A(``, !0)], 64))]))), 128)) : A(``, !0), e.call?.desc ? (s(), W(
            `p`, ar, j(e.call.desc), 1)) : A(``, !0)]), I(`div`, or, [I(`div`, {
            class: `call-buttons__button`,
            onClick: r[0] ||= e => b(!0)
          }, [I(`div`, sr, [I(`p`, null, j(String.fromCharCode(parseInt(e.call?.leftButton?.button))), 1)]),
            I(`p`, null, j(e.call?.leftButton?.text), 1)
          ]), I(`div`, {
            class: `call-buttons__button`,
            onClick: r[1] ||= e => b(!1)
          }, [I(`p`, null, j(e.call?.rightButton?.text), 1), I(`div`, cr, [I(`p`, null, j(String
            .fromCharCode(parseInt(e.call?.rightButton?.button))), 1)])])])])], 512), [
            [fe, c.value]
          ])]),
          _: 1
        })
      }
    }
  }), [
    [`__scopeId`, `data-v-6d1f7c54`]
  ]),
  ur = {
    class: `calls-wrapper`
  },
  dr = U(G({
    __name: `Calls`,
    setup(e) {
      let t = B(0),
        n = T(),
        r = oe(),
        i = V(() => n.state.chat.inputStatus),
        a = V(() => !!n.state.main.tradePropose),
        o = V(() => r.fullPath?.length > 1),
        l = V(() => `calc(${t.value}px - ${u.value.length===1?`2.4vh`:u.value.length===2?`1.2vh`:`0vh`})`),
        u = B([]),
        d = de({
          notifies: []
        }),
        f = e => {
          d.notifies = d.notifies.filter(t => t.id !== e), u.value = u.value.filter(t => t.id !== e);
          let t = d.notifies.find(e => !u.value.find(t => t.id === e.id));
          t && u.value.push(t)
        },
        p = (e, t) => {
          c(`W2C.user.infoNotify.handleButton`, e, t), f(e)
        },
        m = e => {
          c(`W2C.user.infoNotify.removeNotify`, e), f(e)
        },
        h = e => {
          e && (Re(d, e, !0), u.value = e.notifies.slice(0, 3))
        };
      return v(() => {
        ae(`C2W.user.infoNotify.SetData`, h), c(`W2C:CallsHud:Ready`)
      }), (e, n) => (s(), W(`div`, {
        class: O([`calls`, `block${u.value.length===1?`1`:u.value.length===2?`2`:u.value.length===0?` hide`:``}`]),
        style: q(`height: ${l.value}`)
      }, [I(`div`, ur, [(s(!0), W(N, null, D(u.value, (e, r) => (s(), F(lr, {
        class: O(`call` + r),
        call: e,
        canUseBtn: r === 0 && !i.value,
        key: e?.id,
        onCallClicked: p,
        index: r,
        routerPath: o.value,
        onCallEnded: m,
        onUpdateHeight: n[0] ||= e => t.value = e,
        tradePropose: a.value
      }, null, 8, [`class`, `call`, `canUseBtn`, `index`, `routerPath`, `tradePropose`]))), 128))])], 6))
    }
  }), [
    [`__scopeId`, `data-v-02b46b71`]
  ]),
  fr = {
    name: `killList`,
    mixins: [M],
    BRIGHTNESS_THRESHOLD: .15,
    TYPES: {
      empty: `#ffffff`,
      LSPD: `#3E63DD`,
      EMS: `#E5484D`,
      SHPD: `#E8B670`,
      SANG: `#C4C875`,
      GOV: `#B4B4B4`,
      weazel: `#E54D2E`,
      FIB: `#AEB5B2`,
      ballas: `#9A5CD0`,
      vagos: `#F5E147`,
      families: `#54B365`,
      bloods: `#E5484D`,
      marabunta: `#6ABAFF`,
      cosa_nostra: `#FFC916`,
      russian_mafia: `#FFFFFF`,
      yakuza: `#E64566`,
      mexican_cartel: `#D4B3A5`,
      lost_mc: `#E5484D`,
      angels: `#B4B3AC`,
      irish: `#FF9B52`
    },
    computed: {
      ...a({
        killList: e => e.main.killList,
        fractionConfig: e => e.main.fractionConfig,
        login: e => e.main.login
      }),
      killListProcessed() {
        return this.killList.map(e => {
          let t = e.killerColor && this.checkHex(e.killerColor) ? e.killerColor : this.$options.TYPES[this.getColorsFromConfig(e
              .fractionKiller)],
            n = this.relativeLuminanceW3C(t) < this.$options.BRIGHTNESS_THRESHOLD ? e.killerColorBg : t,
            r = e.victimColor && this.checkHex(e.victimColor) ? e.victimColor : this.$options.TYPES[this.getColorsFromConfig(e
              .fractionKilled)],
            i = this.relativeLuminanceW3C(r) < this.$options.BRIGHTNESS_THRESHOLD ? e.victimColorBg : r;
          return {
            ...e,
            killerPostColor: n,
            victimPostColor: i
          }
        })
      }
    },
    methods: {
      getColorsFromConfig(e) {
        return this.fractionConfig && e != null ? this.fractionConfig[e] : `empty`
      },
      checkHex(e) {
        return !!/^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(e)
      },
      hexToRgb(e) {
        var t = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(e);
        return t ? {
          r: parseInt(t[1], 16),
          g: parseInt(t[2], 16),
          b: parseInt(t[3], 16)
        } : null
      },
      relativeLuminanceW3C(e) {
        let t = this.hexToRgb(e);
        if (!t) return 1;
        var n = t.r / 255,
          r = t.g / 255,
          i = t.b / 255,
          a = n <= .03928 ? n / 12.92 : ((n + .055) / 1.055) ** 2.4,
          o = r <= .03928 ? r / 12.92 : ((r + .055) / 1.055) ** 2.4,
          s = i <= .03928 ? i / 12.92 : ((i + .055) / 1.055) ** 2.4;
        return console.log(), .2126 * a + .7152 * o + .0722 * s
      }
    }
  },
  pr = {
    class: `weapon-info`
  };

function mr(e, t, n, r, i, a) {
  let o = g(`SVGComponent`);
  return s(), F(me, {
    name: `list-complete`,
    tag: `div`,
    class: `kill-list column-block align-end`
  }, {
    default: H(() => [(s(!0), W(N, null, D(e.killListProcessed, (t, n) => (s(), W(`div`, {
      key: `${t.nicknameKiller}${n}`,
      class: O([`kill-block row-block list-complete-item`, {
        meKilled: e.login === t.nicknameKilled,
        playerDidKilled: e.login === t.nicknameKiller
      }])
    }, [I(`div`, {
      class: `killer-info`,
      style: q({
        "--color": t.killerPostColor
      })
    }, [C(o, {
      class: `killer-info__icon`,
      path: `img/main/hud/kill-list/${t.killerIcon}.svg`
    }, null, 8, [`path`]), I(`span`, null, j(t.nicknameKiller), 1)], 4), I(`div`, pr, [t.weapon ? (s(), F(o, {
      key: 0,
      path: `img/main/hud/kill-list/weapons/${t.weapon}.svg`,
      class: `weapon-info__picture-weapon`
    }, null, 8, [`path`])) : A(``, !0), t.headshoot ? (s(), F(o, {
      key: 1,
      path: `img/main/hud/kill-list/target.svg`,
      class: `weapon-info__picture-target`
    })) : A(``, !0)]), I(`div`, {
      class: `killed-info`,
      style: q({
        "--color": t.victimPostColor
      })
    }, [I(`span`, null, j(t.nicknameKilled), 1), C(o, {
      class: `killer-info__icon`,
      path: `img/main/hud/kill-list/${t.victimIcon}.svg`
    }, null, 8, [`path`])], 4)], 2))), 128))]),
    _: 1
  })
}
var hr = U(fr, [
    [`render`, mr],
    [`__scopeId`, `data-v-ed6139af`]
  ]),
  gr = G({
    computed: {
      ...a({
        demorgan: e => e.main.demorgan
      }),
      demorganTime() {
        let e = this.demorgan == null ? 0 : this.demorgan.time / 1e3,
          t = Math.floor(e / 60);
        e %= 60;
        let n = Math.floor(t / 60);
        t %= 60;
        let r = Math.floor(n / 24);
        return n %= 24, {
          days: r,
          hours: n,
          minutes: t,
          seconds: e
        }
      }
    }
  }),
  _r = {
    key: 0,
    class: `content`
  },
  vr = {
    class: `content-main`
  },
  yr = {
    class: `content-main__block content-main__data`
  },
  br = {
    class: `content-main__element`
  },
  xr = {
    key: 0
  },
  Sr = {
    class: `content-main__element timer`
  },
  Cr = {
    class: `timer`
  },
  wr = {
    class: `timer-column`
  },
  Tr = {
    class: `timer-column`
  },
  Er = {
    class: `timer-column`
  },
  Dr = {
    class: `timer-column`
  },
  Or = {
    class: `content-main__block content-main__element`
  },
  kr = {
    key: 0,
    class: `content-main__block content-main__element`
  };

function Ar(e, t, n, r, i, a) {
  return e.demorgan == null ? A(``, !0) : (s(), W(`div`, _r, [I(`div`, vr, [I(`div`, yr, [I(`div`, br, [I(`p`, null, j(e.$t(
    `cef.main.hud.prison.demorgan.admin`)) + `:`, 1), I(`p`, null, [K(j(e.demorgan.admin), 1), e.demorgan.adminId ==
    null ? A(``, !0) : (s(), W(`span`, xr, `#` + j(e.demorgan.adminId), 1))
  ])]), I(`div`, Sr, [I(`p`, null, j(e.$t(`cef.main.hud.prison.demorgan.remaining`)) + `:`, 1), I(`div`, Cr, [I(`div`, wr, [
    I(`p`, null, j(e.demorganTime.days), 1), I(`p`, null, j(e.$t(`cef.main.hud.prison.demorgan.days`, {
      N: e.demorganTime.days
    })), 1)
  ]), I(`div`, Tr, [I(`p`, null, j(e.demorganTime.hours), 1), I(`p`, null, j(e.$t(
    `cef.main.hud.prison.demorgan.hours`, {
      N: e.demorganTime.hours
    })), 1)]), I(`div`, Er, [I(`p`, null, j(e.demorganTime.minutes), 1), I(`p`, null, j(e.$t(
    `cef.main.hud.prison.demorgan.minutes`, {
      N: e.demorganTime.minutes
    })), 1)]), I(`div`, Dr, [I(`p`, null, j(e.demorganTime.seconds), 1), I(`p`, null, j(e.$t(
    `cef.main.hud.prison.demorgan.seconds`, {
      N: e.demorganTime.seconds
    })), 1)])])])]), I(`div`, Or, [I(`p`, null, j(e.$t(`cef.main.hud.prison.demorgan.reason`)) + `:`, 1), I(`p`, null, j(e
    .demorgan.reason), 1)]), e.demorgan.removedItems.length > 0 ? (s(), W(`div`, kr, [I(`p`, null, j(e.$t(
    `cef.main.hud.prison.demorgan.confiscated`)), 1), (s(!0), W(N, null, D(e.demorgan.removedItems, t => (s(), W(`div`, {
    class: `removed-items`,
    key: t
  }, [I(`p`, null, j(e.$t(`items.${t.id}.title`)) + ` x` + j(t.count), 1)]))), 128))])) : A(``, !0)])]))
}
var jr = U(gr, [
    [`render`, Ar],
    [`__scopeId`, `data-v-11893788`]
  ]),
  Mr = {
    name: `police`,
    data() {
      return {
        maxTimeFound: 0
      }
    },
    watch: {
      police: {
        immediate: !0,
        handler(e) {
          e && e.time > this.maxTimeFound && (this.maxTimeFound = e.time), e || (this.maxTimeFound = 0)
        }
      }
    },
    computed: {
      ...a({
        police: e => e.main.police
      }),
      progressWidth() {
        if (!this.police || !this.police.time || this.maxTimeFound === 0) return 0;
        let e = (this.maxTimeFound - this.police.time) / this.maxTimeFound * 100;
        return Math.min(Math.max(e, 0), 100)
      },
      policeTime() {
        let e = this.police == null ? 0 : this.police.time / 1e3,
          t = e => (`0` + e).slice(-2);
        return (e => {
          let n = Math.floor(e / 60);
          e %= 60;
          let r = Math.floor(n / 60);
          return n %= 60, `${t(r)}:${t(n)}:${t(e)}`
        })(e)
      }
    }
  },
  Nr = {
    key: 0,
    class: `police-main`
  },
  Pr = {
    class: `main-info`
  },
  Fr = {
    class: `main-info_text`
  },
  Ir = {
    class: `main-info_text__cop`
  },
  Lr = {
    class: `main-info_text__left`
  },
  Rr = {
    key: 0,
    class: `main-info_reason`
  },
  zr = {
    class: `title`
  },
  Br = {
    class: `text`
  },
  Vr = {
    class: `progress-line`
  };

function Hr(e, t, r, i, a, o) {
  return s(), F(n, {
    appear: ``,
    name: `local-fade`
  }, {
    default: H(() => [e.police ? (s(), W(`div`, Nr, [I(`div`, Pr, [I(`div`, Fr, [I(`div`, Ir, [I(`span`, null, j(e.$t(
        `cef.main.hud.prison.police.cop`)) + `:`, 1), I(`span`, null, j(e.police.policeman), 1)]), I(`div`, Lr, [I(
        `span`, null, j(e.$t(`cef.main.hud.prison.police.left`)) + `:`, 1), I(`span`, null, j(o.policeTime), 1)])]), e
      .police.reason ? (s(), W(`div`, Rr, [I(`span`, zr, j(e.$t(`cef.main.hud.prison.police.reason`) + `: `), 1), I(
        `span`, Br, j(e.police.reason), 1)])) : A(``, !0)
    ]), I(`div`, Vr, [I(`div`, {
      style: q({
        width: o.progressWidth + `%`
      }),
      class: `progress`
    }, null, 4)])])) : A(``, !0)]),
    _: 1
  })
}
var Ur = U(Mr, [
    [`render`, Hr],
    [`__scopeId`, `data-v-5ce710e3`]
  ]),
  Wr = u(),
  Gr = {
    class: `timer`
  },
  Kr = {
    key: 0,
    class: `timer-left`
  },
  qr = {
    class: `timer-left_main`
  },
  Jr = {
    class: `timer-left_main_text`
  },
  Yr = {
    class: `timer-left_main_text-title`
  },
  Xr = {
    key: 0,
    class: `timer-left_main_text-time`
  },
  Zr = {
    key: 0,
    class: `timer-leftTime_seconds`
  },
  Qr = {
    key: 1
  },
  $r = {
    key: 1,
    class: `timer-left_main_text-end`
  },
  ei = {
    class: `timer-left_buttons`
  },
  ti = {
    class: `timer-right`
  },
  ni = {
    key: 0,
    class: `point`
  },
  ri = U(G({
    __name: `wheel-timer`,
    props: {
      wheelTimer: {}
    },
    setup(e) {
      let t = se(),
        {
          t: i
        } = x(),
        a = B(50),
        o = e,
        l = () => {
          console.log(`countDownEnd`), u()
        },
        u = () => {
          let e = new Wr.Howl({
            src: t?.proxy?.$_getImage(`sounds/fortune/fortune_timer.ogg`),
            autoplay: !1,
            volume: a.value / 100 * .5
          });
          console.log(e), e.play()
        },
        d = e => {
          c(`W2C:Hud_WheelTimer:UpdateStatus`, e)
        },
        f = e => {
          c(`W2C:Hud_WheelTimer:Action`, e)
        };
      return r(() => o.wheelTimer?.endTime - xe.timestamp.value, (e, t) => {
        o.wheelTimer.status === `open` && typeof t == `number` && typeof e == `number` && t > 0 && e <= 0 && l()
      }), (e, t) => {
        let r = g(`SVGComponent`),
          a = g(`VueCountdown`);
        return s(), W(`div`, Gr, [C(n, {
          name: `transitionT`
        }, {
          default: H(() => [o.wheelTimer.status === `open` ? (s(), W(`div`, Kr, [I(`div`, qr, [C(r, {
            path: `icons/main/hud/casino-wheel/timer/logo.svg`,
            class: `logo`
          }), I(`div`, Jr, [I(`p`, Yr, j(P(i)(`cef.casinoWheel.timer.free`)), 1), o.wheelTimer?.endTime - P(
            xe).timestamp.value > 0 ? (s(), W(`span`, Xr, [I(`div`, null, j(P(i)(
            `cef.casinoWheel.timer.remained`)), 1), C(a, {
            time: o.wheelTimer.endTime - P(xe).timestamp.value,
            class: `timer-leftTime`
          }, {
            default: H(({
              hours: e,
              minutes: t,
              seconds: n
            }) => [e === 0 && t === 0 ? (s(), W(`p`, Zr, [I(`span`, null, j(
              `${(`0`+n).slice(-2)}`), 1), I(`span`, null, j(P(i)(
              `cef.casinoWheel.timer.sec`)), 1)])) : (s(), W(`p`, Qr, j(
              `${(`0`+e).slice(-2)}`) + `:` + j(`${(`0`+t).slice(-2)}`), 1))]),
            _: 1
          }, 8, [`time`])])) : (s(), W(`span`, $r, j(P(i)(`cef.casinoWheel.timer.end`)), 1))])]), I(`div`, ei, [I(
            `div`, {
              class: `btn`,
              onClick: t[0] ||= e => f(`info`)
            }, [C(r, {
              path: `icons/main/hud/casino-wheel/timer/info.svg`
            }), I(`p`, null, j(P(i)(`cef.casinoWheel.timer.info`)), 1)]), I(`div`, {
            class: `btn`,
            onClick: t[1] ||= e => f(`geo`)
          }, [C(r, {
            path: `icons/main/hud/casino-wheel/timer/geo.svg`
          }), I(`p`, null, j(P(i)(`cef.casinoWheel.timer.geo`)), 1)])])])) : A(``, !0)]),
          _: 1
        }), I(`div`, ti, [I(`div`, {
          onClick: t[2] ||= e => d(o.wheelTimer.status === `hidden` ? `open` : `closed`),
          class: O([`timer-right_close`, o.wheelTimer.status])
        }, [o.wheelTimer.status === `open` ? (s(), F(r, {
          key: 0,
          path: `icons/main/hud/casino-wheel/timer/cross.svg`
        })) : o.wheelTimer.status === `hidden` ? (s(), F(r, {
          key: 1,
          class: `logo`,
          path: `icons/main/hud/casino-wheel/timer/logo.svg`
        })) : A(``, !0)], 2), I(`div`, {
          onClick: t[3] ||= e => d(o.wheelTimer.status === `hidden` ? `open` : `hidden`),
          class: O([`timer-right_hide`, o.wheelTimer.status])
        }, [C(r, {
            path: `icons/main/hud/casino-wheel/timer/arrow.svg`
          }), o.wheelTimer.status === `hidden` && o.wheelTimer?.endTime - P(xe).timestamp.value < 0 ? (s(), W(`div`,
          ni)) : A(``, !0)
        ], 2)])])
      }
    }
  }), [
    [`__scopeId`, `data-v-69887571`]
  ]),
  ii = {
    class: `text-containers`
  },
  ai = {
    class: `title`
  },
  oi = {
    key: 0
  },
  si = {
    class: `combined-time-left`
  },
  ci = {
    class: `title`
  },
  li = {
    class: `subtitle`
  },
  ui = U({
    __name: `Info`,
    props: {
      data: {
        type: Object,
        required: !0
      },
      title: {
        type: String,
        required: !0
      },
      limit: {
        type: Number,
        required: !0
      },
      currentTitle: {
        type: String,
        required: !0
      },
      showGoalsCount: {
        type: Boolean,
        required: !0
      }
    },
    setup(e) {
      let {
        t
      } = x();
      return V(() => e.limit ? parseInt(e.limit / 60) : 0), (n, r) => {
        let i = g(`SVGComponent`);
        return s(), W(`div`, {
          class: O([`info-container`, e.data.type])
        }, [I(`div`, ii, [I(`p`, ai, [K(j(e.currentTitle) + ` `, 1), e.showGoalsCount ? (s(), W(`span`, oi, j(e.data.quest
          .goalsCount), 1)) : A(``, !0)])]), I(`div`, si, [e.data.quest?.finished ? (s(), F(i, {
          key: 0,
          class: `icon`,
          path: `icons/F4/Donate/Replenish/tick.svg`
        })) : (s(), W(N, {
          key: 1
        }, [I(`span`, ci, j(e.data.quest?.finished ? P(t)(`cef.main.hud.mission.finished`) : e.data.quest?.endTime), 1),
          I(`span`, li, j(P(t)(`cef.main.hud.mission.left`)), 1)
        ], 64))])], 2)
      }
    }
  }, [
    [`__scopeId`, `data-v-86fdbd66`]
  ]),
  di = {
    name: `mission`,
    mixins: [M],
    methods: {
      getImagePath: w,
      openModal() {
        this.$_callClient(`dailyGoals.openModal`)
      },
      toggleUnwrap() {
        this.isExpanded = !this.isExpanded
      }
    },
    components: {
      Info: ui,
      ConfettiOverlay: Be,
      WheelTimer: ri
    },
    data() {
      return {
        isExpanded: !1,
        showConfetti: null
      }
    },
    computed: {
      ...a({
        mission: e => e.main.mission,
        capture: e => e.main.capture,
        hotkeysValue: e => e.panelMenu.settings.config.find(e => e.key === `hotkeys`).value,
        showHotkeys: e => e.panelMenu.settings.config.find(e => e.key === `showHotkeys`).value,
        coins: e => e.main.coins,
        gender: e => e.main.gender,
        wheelTimer: e => e.main.wheelTimer,
        cursorVisible: e => e.main.cursorVisible,
        finished: e => e.main.coins.quest.finished
      }),
      coinsClothImage() {
        if (this.coins.type === `clothes`) {
          let e = this.coins.isProp ? `props` : `components`,
            t = this.coins.gender ? this.coins.gender : this.gender;
          t = this.gender === 0 ? `male` : `female`;
          let n = this.coins.component,
            r = this.coins.drawable,
            i = this.coins.texture;
          return `${this.cdn}/clothesImages/${this.createClothesImageHash(e,t,n,r,i)}.webp`
        }
        return null
      },
      currentTitle() {
        if (this.coins.quest.finished) return this.$t(`cef.main.hud.mission.finished-title`);
        if (this.coins.quest.goalsCount === 1 && this.coins.promo) return this.$t(`cef.main.hud.mission.promo-title`);
        if (this.coins.promo) return this.$t(`cef.main.hud.mission.promo-title`) + `: ` + this.coins.quest.currentGoal + ` /`;
        if (this.coins.quest.goalsCount === 1 && !this.coins.promo) return this.$t(`cef.main.hud.mission.default-title`);
        if (!this.coins.promo) return this.$t(`cef.main.hud.mission.default-title`) + `: ` + this.coins.quest.currentGoal + ` /`
      },
      showGoalsCount() {
        return this.coins.quest.goalsCount !== 1 && !this.coins.quest.finished
      },
      currentIconInRollUp() {
        return this.isExpanded ? `img/panelMenu/battlePass/mcoin-sum.svg` : `icons/main/hud/info.svg`
      }
    },
    watch: {
      finished(e) {
        this.showConfetti = !!localStorage.getItem(`finished-daily-quest`)
      }
    }
  },
  fi = {
    class: `info`
  },
  pi = {
    key: 0
  },
  mi = {
    key: 0,
    class: `finished-prize`
  },
  hi = {
    key: 1,
    class: `prize`
  },
  gi = {
    class: `currency`
  },
  _i = {
    class: `timer`
  },
  vi = {
    class: `roll-up`
  },
  yi = [`src`, `alt`],
  bi = {
    class: `roll-up`
  },
  xi = [`src`, `alt`],
  Si = {
    class: `roll-up`
  },
  Ci = [`src`, `alt`],
  wi = {
    class: `roll-up`
  },
  Ti = {
    key: 5,
    class: `clothes`
  },
  Ei = [`src`],
  Di = {
    class: `images`
  },
  Oi = [`src`, `alt`],
  ki = [`src`, `alt`],
  Ai = {
    key: 2,
    class: `coins-image`
  },
  ji = {
    class: `info`
  },
  Mi = {
    key: 0
  },
  Ni = {
    key: 0,
    class: `finished-prize`
  },
  Pi = {
    key: 1,
    class: `prize`
  },
  Fi = {
    class: `currency`
  },
  Ii = {
    class: `currency`
  },
  Li = {
    class: `timer`
  },
  Ri = {
    class: `roll-up`
  },
  zi = {
    class: `images`
  },
  Bi = [`src`, `alt`],
  Vi = [`src`, `alt`],
  Hi = {
    class: `seasonPassExp-info info`
  },
  Ui = {
    class: `prize`
  },
  Wi = {
    class: `currency`
  },
  Gi = {
    class: `currency`
  },
  Ki = {
    class: `timer`
  },
  qi = {
    key: 1,
    class: `active-mission row-block`
  },
  Ji = {
    class: `main-mission full-width`
  },
  Yi = {
    class: `column-block`
  },
  Xi = {
    class: `header-info column-block`
  },
  Zi = {
    class: `header-info__title`
  },
  Qi = {
    class: `header-info__text`
  },
  $i = {
    class: `full-width`
  },
  ea = {
    class: `main-content full-width column-block`
  },
  ta = {
    class: `main-content__text`
  },
  na = {
    class: `quests column-block full-width`
  },
  ra = {
    class: `row-block align-center`
  },
  ia = {
    class: `checkbox`
  },
  aa = [`onUpdate:modelValue`],
  oa = {
    key: 0,
    class: `checkbox__picture`,
    xmlns: `http://www.w3.org/2000/svg`,
    width: `11.797`,
    height: `9.667`,
    viewBox: `0 0 11.797 9.667`
  },
  sa = {
    class: `quest-block__title`
  };

function ca(e, t, r, i, a, o) {
  let c = g(`ConfettiOverlay`),
    l = g(`SVGComponent`),
    u = g(`Info`),
    d = g(`WheelTimer`);
  return s(), F(n, {
    name: `local-fade`,
    appear: ``
  }, {
    default: H(() => [I(`div`, {
      class: O([{
        hidden: e.hotkeysValue === 2 || !e.coins.shown
      }, `mission column-block align-end`])
    }, [e.coins.shown ? (s(), W(`div`, {
      key: 0,
      class: O([`coins column-block justify-center`, [{
        special: e.coins.type === `coins`,
        expanded: e.isExpanded
      }, e.coins.type]])
    }, [e.showConfetti ? (s(), F(c, {
        key: 0
      })) : A(``, !0), e.coins.type === `coins` ? (s(), W(`div`, {
        key: 1,
        class: O([`coins-content`, {
          locked: !e.cursorVisible
        }])
      }, [I(`div`, fi, [I(`p`, null, [K(j(e.currentTitle) + ` `, 1), e.showGoalsCount ? (s(), W(`span`, pi, j(e.coins
        .quest.goalsCount), 1)) : A(``, !0)]), e.coins.quest.finished ? (s(), W(`div`, mi, j(e.$t(
        `cef.main.hud.mission.finished-subtitle`)), 1)) : (s(), W(`div`, hi, [I(`div`, gi, [I(`p`, null, j(e
        .coins.quest.coins), 1), C(l, {
        path: `img/panelMenu/battlePass/mcoin-sum.svg`
      })]), I(`span`, null, j(e.$t(`cef.main.hud.mission.free`)), 1)]))]), I(`div`, _i, [e.coins.quest.finished ? (
        s(), F(l, {
          key: 0,
          path: `icons/F4/Donate/Replenish/tick.svg`
        })) : (s(), W(N, {
        key: 1
      }, [I(`p`, null, j(e.coins.quest.endTime), 1), I(`span`, null, j(e.$t(`cef.main.hud.mission.left`)),
        1)], 64))]), I(`div`, vi, [I(`div`, {
        class: `roll-up-info`,
        onClick: t[0] ||= (...t) => e.openModal && e.openModal(...t)
      }, [C(l, {
        path: e.currentIconInRollUp
      }, null, 8, [`path`])]), I(`div`, {
        class: `roll-up-close`,
        onClick: t[1] ||= (...t) => e.toggleUnwrap && e.toggleUnwrap(...t)
      }, [C(l, {
        path: `icons/main/hud/casino-wheel/timer/arrow.svg`
      })])])], 2)) : e.coins.type === `vehicle` ? (s(), W(`div`, {
        key: 2,
        class: O([`vehicle`, {
          locked: !e.cursorVisible
        }])
      }, [I(`img`, {
        src: e.getImagePath(`img/vehicles/${e.coins?.model}.png`),
        alt: `${e.coins.model}.png`,
        class: `vehicle-image`
      }, null, 8, yi), C(u, {
        data: e.coins,
        limit: e.coins.limit,
        title: e.coins.quest.title,
        currentTitle: e.currentTitle,
        showGoalsCount: e.showGoalsCount
      }, null, 8, [`data`, `limit`, `title`, `currentTitle`, `showGoalsCount`]), I(`div`, bi, [I(`div`, {
        class: `roll-up-info`,
        onClick: t[2] ||= (...t) => e.openModal && e.openModal(...t)
      }, [C(l, {
        path: e.currentIconInRollUp
      }, null, 8, [`path`])]), I(`div`, {
        class: `roll-up-close`,
        onClick: t[3] ||= (...t) => e.toggleUnwrap && e.toggleUnwrap(...t)
      }, [C(l, {
        path: `icons/main/hud/casino-wheel/timer/arrow.svg`
      })])])], 2)) : e.coins.type === `case` ? (s(), W(`div`, {
        key: 3,
        class: O([`case`, {
          locked: !e.cursorVisible
        }])
      }, [I(`img`, {
        src: e.getImagePath(`img/panelMenu/donate/cases/${e.coins.case.type}.png`),
        alt: `${e.coins.case.type}.png`,
        class: `case-image`
      }, null, 8, xi), C(u, {
        data: e.coins,
        limit: e.coins.limit,
        currentTitle: e.currentTitle,
        title: e.coins.quest.title,
        showGoalsCount: e.showGoalsCount
      }, null, 8, [`data`, `limit`, `currentTitle`, `title`, `showGoalsCount`]), I(`div`, Si, [I(`div`, {
        class: `roll-up-info`,
        onClick: t[4] ||= (...t) => e.openModal && e.openModal(...t)
      }, [C(l, {
        path: e.currentIconInRollUp
      }, null, 8, [`path`])]), I(`div`, {
        class: `roll-up-close`,
        onClick: t[5] ||= (...t) => e.toggleUnwrap && e.toggleUnwrap(...t)
      }, [C(l, {
        path: `icons/main/hud/casino-wheel/timer/arrow.svg`
      })])])], 2)) : e.coins.type === `gift` ? (s(), W(`div`, {
        key: 4,
        class: O([`gift`, {
          locked: !e.cursorVisible
        }])
      }, [I(`img`, {
        src: e.getImagePath(`/img/main/hud/gift-render.webp`),
        alt: `${e.coins.type}.webp`,
        class: `gift-image`
      }, null, 8, Ci), C(u, {
        data: e.coins,
        limit: e.coins.limit,
        title: e.coins.quest.title,
        currentTitle: e.currentTitle,
        showGoalsCount: e.showGoalsCount
      }, null, 8, [`data`, `limit`, `title`, `currentTitle`, `showGoalsCount`]), I(`div`, wi, [I(`div`, {
        class: `roll-up-info`,
        onClick: t[6] ||= (...t) => e.openModal && e.openModal(...t)
      }, [C(l, {
        path: e.currentIconInRollUp
      }, null, 8, [`path`])]), I(`div`, {
        class: `roll-up-close`,
        onClick: t[7] ||= (...t) => e.toggleUnwrap && e.toggleUnwrap(...t)
      }, [C(l, {
        path: `icons/main/hud/casino-wheel/timer/arrow.svg`
      })])])], 2)) : e.coins.type === `clothes` ? (s(), W(`div`, Ti, [I(`img`, {
        src: e.coinsClothImage,
        alt: `cloth-alt`,
        class: `cloth-image`
      }, null, 8, Ei), C(u, {
        data: e.coins,
        limit: e.coins.limit,
        title: e.getCustomClothesTitle(e.coins),
        currentTitle: e.currentTitle,
        showGoalsCount: e.showGoalsCount
      }, null, 8, [`data`, `limit`, `title`, `currentTitle`, `showGoalsCount`])])) : e.coins.type === `combined` && !Array
      .isArray(e.coins.data.type) ? (s(), W(`div`, {
        key: 6,
        class: O([`combined`, e.coins.name])
      }, [I(`div`, Di, [e.coins.data?.model ? (s(), W(`img`, {
        key: 0,
        src: e.getImagePath(`img/vehicles/${e.coins?.data?.model}.png`),
        alt: `${e.coins.data.model}.png`,
        class: `vehicle-image`
      }, null, 8, Oi)) : A(``, !0), e.coins.data?.case ? (s(), W(`img`, {
        key: 1,
        src: e.getImagePath(`img/panelMenu/donate/cases/${e.coins.data.case.type}.png`),
        alt: `${e.coins.data.case.type}.png`,
        class: `case-image`
      }, null, 8, ki)) : A(``, !0), e.coins.data?.coins ? (s(), W(`div`, Ai, [C(l, {
        path: `/img/main/hud/mcoin.svg`
      }), I(`span`, null, j(e.coins.data.coins), 1)])) : A(``, !0)]), C(u, {
        data: e.coins,
        limit: e.coins.data?.limit,
        title: `cef.main.hud.combined.${e.coins.name}`,
        currentTitle: e.currentTitle,
        showGoalsCount: e.showGoalsCount
      }, null, 8, [`data`, `limit`, `title`, `currentTitle`, `showGoalsCount`])], 2)) : e.coins.type === `seasonPassExp` ?
      (s(), W(`div`, {
        key: 7,
        class: O([`seasonPassExp`, {
          locked: !e.cursorVisible
        }])
      }, [I(`div`, ji, [I(`p`, null, [K(j(e.currentTitle) + ` `, 1), e.showGoalsCount ? (s(), W(`span`, Mi, j(e.coins
        .quest.goalsCount), 1)) : A(``, !0)]), e.coins.quest.finished ? (s(), W(`div`, Ni, j(e.$t(
        `cef.main.hud.mission.finished-subtitle`)), 1)) : (s(), W(`div`, Pi, [I(`div`, Fi, [I(`p`, null, j(e
        .coins.quest.coins), 1), C(l, {
        path: `img/panelMenu/battlePass/mcoin-sum.svg`
      })]), t[11] ||= I(`span`, null, `+`, -1), I(`div`, Ii, [I(`p`, null, j(e.coins.quest.exp), 1), C(
      l, {
        path: `img/panelMenu/battlePass/w2026/coin.svg`
      })])]))]), I(`div`, Li, [e.coins.quest.finished ? (s(), F(l, {
        key: 0,
        path: `icons/F4/Donate/Replenish/tick.svg`
      })) : (s(), W(N, {
        key: 1
      }, [I(`p`, null, j(e.coins.quest.endTime), 1), I(`span`, null, j(e.$t(`cef.main.hud.mission.left`)),
        1)], 64))]), I(`div`, Ri, [I(`div`, {
        class: `roll-up-info`,
        onClick: t[8] ||= (...t) => e.openModal && e.openModal(...t)
      }, [C(l, {
        path: e.currentIconInRollUp
      }, null, 8, [`path`])]), I(`div`, {
        class: `roll-up-close`,
        onClick: t[9] ||= (...t) => e.toggleUnwrap && e.toggleUnwrap(...t)
      }, [C(l, {
        path: `icons/main/hud/casino-wheel/timer/arrow.svg`
      })])])], 2)) : e.coins.type === `combined` && Array.isArray(e.coins.data.type) ? (s(), W(`div`, {
        key: 8,
        class: O([`combined seasonPassExp seasonPassExp2`, e.coins.name])
      }, [I(`div`, zi, [e.coins.data?.model ? (s(), W(`img`, {
        key: 0,
        src: e.getImagePath(`img/vehicles/${e.coins?.data?.model}.png`),
        alt: `${e.coins.data.model}.png`,
        class: `vehicle-image`
      }, null, 8, Bi)) : A(``, !0), e.coins.data?.case ? (s(), W(`img`, {
        key: 1,
        src: e.getImagePath(`img/panelMenu/donate/cases/${e.coins.data.case.type}.png`),
        alt: `${e.coins.data.case.type}.png`,
        class: `case-image`
      }, null, 8, Vi)) : A(``, !0)]), I(`div`, Hi, [I(`p`, null, j(e.$t(
        `cef.main.hud.mission.seasonPassExp.play-n-hours`, {
          hours: `15`
        })), 1), I(`div`, Ui, [I(`div`, Wi, [I(`p`, null, j(e.coins.data.coins), 1), C(l, {
        path: `img/panelMenu/battlePass/mcoin-sum.svg`
      })]), t[12] ||= I(`span`, null, `+`, -1), I(`div`, Gi, [I(`p`, null, j(e.coins.data.exp), 1), C(l, {
        path: `img/panelMenu/battlePass/w2026/coin.svg`
      })])])]), I(`div`, Ki, [e.coins.quest.finished ? (s(), F(l, {
        key: 0,
        path: `icons/F4/Donate/Replenish/tick.svg`
      })) : (s(), W(N, {
          key: 1
        }, [I(`p`, null, j(e.coins.quest.title), 1), I(`span`, null, j(e.$t(`cef.main.hud.mission.left`)),
        1)], 64))])], 2)) : A(``, !0)
    ], 2)) : A(``, !0), C(n, {
      name: `local-fade`,
      appear: ``
    }, {
      default: H(() => [e.wheelTimer?.status && e.wheelTimer?.status !== `closed` ? (s(), F(d, {
        key: 0,
        class: O({
          locked: !e.cursorVisible
        }),
        wheelTimer: e.wheelTimer
      }, null, 8, [`class`, `wheelTimer`])) : A(``, !0)]),
      _: 1
    }), e.mission && e.mission.shown && !e.capture ? (s(), W(`div`, qi, [I(`div`, Ji, [I(`header`, Yi, [I(`div`, Xi, [I(`div`,
      Zi, j(e.$t(e.mission.personName)), 1), I(`div`, Qi, j(e.$t(e.mission.personJob)), 1)]), t[13] ||= I(
    `div`, {
      class: `progress`
    }, [I(`div`, {
      style: {
        width: `0%`
      },
      class: `progress__line`
    })], -1)]), I(`main`, $i, [I(`div`, ea, [I(`div`, ta, j(e.$t(e.mission.description)), 1), I(`div`, na, [(s(!0),
      W(N, null, D(e.mission.quests, n => (s(), W(`div`, {
        class: O([{
          finished: n.finished
        }, `quest-block align-center row-block`])
      }, [I(`div`, ra, [I(`div`, ia, [ve(I(`input`, {
        "onUpdate:modelValue": e => n.finished = e,
        onClick: t[10] ||= Te(() => {}, [`prevent`]),
        type: `checkbox`,
        class: `checkbox__input`
      }, null, 8, aa), [
        [ge, n.finished]
      ]), n.finished ? (s(), W(`svg`, oa, [...t[14] ||= [I(`path`, {
        d: `M1814.956,295.8l3.229,3.338,6.771-7`,
        transform: `translate(-1814.058 -291.268)`,
        fill: `none`,
        stroke: `#f8f8f8`,
        "stroke-width": `2.5`
      }, null, -1)]])) : A(``, !0)]), I(`div`, sa, j(e.$t(n.title)), 1)])], 2))), 256))])])])])])) : A(``, !0)], 2)]),
    _: 1
  })
}
var la = U(di, [
    [`render`, ca],
    [`__scopeId`, `data-v-f35cd367`]
  ]),
  ua = {
    key: 0,
    class: `photo-wrapper`
  },
  da = [`src`],
  fa = U(G({
    __name: `photo`,
    setup(e) {
      let t = T(),
        r = V(() => t.getters[`main/photoUrl`]);
      return (e, t) => {
        let i = g(`SVGComponent`);
        return s(), F(n, {
          appear: ``,
          name: `slideT`,
          mode: `out-in`
        }, {
          default: H(() => [r.value ? (s(), W(`div`, ua, [C(i, {
            path: `icons/_application/hud/photo/background.svg`
          }), I(`img`, {
            src: P(w)(r.value),
            alt: `photo`
          }, null, 8, da)])) : A(``, !0)]),
          _: 1
        })
      }
    }
  }), [
    [`__scopeId`, `data-v-a6bad4e8`]
  ]),
  pa = Symbol(),
  ma = {
    [z.Light]: 300,
    [z.Regular]: 400,
    [z.Semibold]: 500,
    [z.Bold]: 900
  },
  ha = ma[z.Regular],
  ga = {
    [z.No]: null,
    [z.Time]: `HH:mm:ss`,
    [z.DateTime]: `YYYY-MM-DD HH:mm:ss`
  },
  _a = e => {
    let t = parseInt(e.replace(`#`, ``), 16);
    return `${t>>16&255}, ${t>>8&255}, ${t&255}`
  },
  va = {
    default: {
      asPrefix: !1,
      switchInTab: !0
    },
    [z.report]: {
      command: `/report`,
      asPrefix: !1,
      color: `#FFFFFF`,
      backgroundColor: `#e81c5a`
    },
    [z.b]: {
      command: `/b`,
      asPrefix: !1,
      color: `#FFFFFF`,
      backgroundColor: `#7F63BC`
    },
    [z.me]: {
      command: `/me`,
      asPrefix: !1,
      color: `#FFFFFF`,
      backgroundColor: `#7d47ce`
    },
    [z.do]: {
      command: `/do`,
      asPrefix: !1,
      color: `#FFFFFF`,
      backgroundColor: `#4271f2`
    },
    [z.try]: {
      command: `/try`,
      asPrefix: !1,
      color: `#000000`,
      backgroundColor: `#97de45`
    },
    [z.s]: {
      command: `/s`,
      asPrefix: !1,
      color: `#FFFFFF`,
      backgroundColor: `#7F63BCB3`
    },
    [z.w]: {
      command: `/w`,
      asPrefix: !1,
      color: `#FFFFFF`,
      backgroundColor: `#7F63BCB3`
    },
    [z.m]: {
      command: `/m`,
      asPrefix: !1,
      color: `#FFFFFF`,
      backgroundColor: `#7F63BCB3`
    },
    [z.f]: {
      command: `/f`,
      asPrefix: !1,
      color: `#FFFFFF`,
      backgroundColor: `#7F63BCB3`
    },
    [z.fb]: {
      command: `/fb`,
      asPrefix: !1,
      color: `#FFFFFF`,
      backgroundColor: `#7F63BCB3`
    },
    [z.g]: {
      command: `/g`,
      asPrefix: !1,
      color: `#FFFFFF`,
      backgroundColor: `#7F63BCB3`
    },
    [z.gb]: {
      command: `/gb`,
      asPrefix: !1,
      color: `#FFFFFF`,
      backgroundColor: `#7F63BCB3`
    },
    [z.c]: {
      command: `/c`,
      asPrefix: !1,
      color: `#FFFFFF`,
      backgroundColor: `#7F63BCB3`
    },
    [z.cb]: {
      command: `/cb`,
      asPrefix: !1,
      color: `#FFFFFF`,
      backgroundColor: `#7F63BCB3`
    },
    [z.dep]: {
      command: `/dep`,
      color: `#FFFFFF`,
      backgroundColor: `#7F63BCB3`
    },
    [z.mark]: {
      command: `/mark`,
      asPrefix: !1,
      color: `#FFFFFF`,
      backgroundColor: `#7F63BCB3`
    },
    [z.mark2]: {
      command: `/mark2`,
      asPrefix: !1,
      color: `#FFFFFF`,
      backgroundColor: `#7F63BCB3`
    },
    [z.gnews]: {
      command: `/gnews`,
      asPrefix: !1,
      color: `#FFFFFF`,
      backgroundColor: `#7F63BCB3`
    },
    [z.wnews]: {
      command: `/wnews`,
      asPrefix: !1,
      color: `#FFFFFF`,
      backgroundColor: `#7F63BCB3`
    },
    [z.adv]: {
      command: `/adv`,
      color: `#FFFFFF`,
      backgroundColor: `#7F63BCB3`
    },
    [z.vmute]: {
      command: `/vmute`,
      asPrefix: !1,
      color: `#FFFFFF`,
      backgroundColor: `#7F63BCB3`
    },
    [z.pay]: {
      command: `/pay`,
      asPrefix: !1,
      color: `#FFFFFF`,
      backgroundColor: `#7F63BCB3`
    },
    global: {
      command: ``,
      color: `#000`,
      backgroundColor: `#FFC130`
    },
    gov: {
      command: ``,
      backgroundColor: `#00BAFF`
    },
    org: {
      command: ``,
      backgroundColor: `#4271F2`
    },
    fam: {
      command: ``,
      backgroundColor: `#42A0F2`
    },
    adm: {
      command: ``,
      backgroundColor: `#E81C5A`
    }
  },
  ya = {
    T: 84,
    ENTER: 13,
    DOWN: 40,
    UP: 38,
    BACKSPACE: 8,
    TAB: 9,
    SPACE: 32
  },
  ba = {
    block: `block`,
    clean: `clean`
  },
  xa = 1e3,
  Sa = e => {
    if (e <= 0) throw Error(`maxSize must be > 0`);
    let t = B([]),
      n = B(null);
    return {
      stack: t,
      current: V(() => n.value === null ? null : t.value[n.value] ?? null),
      push: n => {
        t.value.unshift(n), t.value.length > e && t.value.pop()
      },
      increment: () => {
        let e = t.value.length;
        if (e === 0) return;
        let r = n.value == null ? 0 : n.value + 1;
        r >= e ? n.value = null : n.value = r
      },
      decrement: () => {
        let e = t.value.length;
        if (e === 0) return;
        let r = n.value == null ? e - 1 : n.value - 1;
        r < 0 ? n.value = null : n.value = r
      },
      resetPointer: () => n.value = null
    }
  },
  Ca = 500,
  wa = [{
    re: /{/g,
    to: `\\{`
  }, {
    re: /}/g,
    to: `\\}`
  }, {
    re: /\[/g,
    to: `[`
  }, {
    re: /\]/g,
    to: `]`
  }, {
    re: /@/g,
    to: `@`
  }, {
    re: /[█░▒▓¶║▄_○§°•▀▐▌¤◘■♪♫╕╣║╗╝╜╛¨]/g,
    to: ``
  }],
  Ta = e => {
    let t = B(Date.now()),
      n = B(``),
      {
        stack: r,
        push: i,
        increment: a,
        decrement: o,
        current: s,
        resetPointer: l
      } = Sa(50);
    return {
      inputMessage: n,
      stack: r,
      increment: a,
      decrement: o,
      sendMessage: () => {
        let r = Date.now();
        if (r - t.value <= Ca) return;
        if (t.value = r, !n.value.length) {
          c(`chat.close`);
          return
        }
        let a = va[e.value];
        if (a && a.command && a.command.startsWith(`/`)) i({
          message: n.value,
          cmd: e.value
        }), mp.invoke(`command`, `${a.command.slice(1)} ${n.value}`);
        else if (n.value.startsWith(`/`)) i({
          message: n.value,
          cmd: e.value
        }), mp.invoke(`command`, n.value.slice(1));
        else {
          let e = [];
          a?.command && e.push(a.command);
          let t = n.value;
          for (let {
              re: e,
              to: n
            }
            of wa) t = t.replace(e, n);
          e.push(t), i({
            message: e.join(` `)
          }), mp.invoke(`chatMessage`, e.join(` `))
        }
        l(), n.value = ``, c(`chat.close`)
      },
      current: s,
      resetPointer: l
    }
  },
  Ea = {
    key: 0,
    class: `filters`
  },
  Da = [`onClick`],
  Oa = U(G({
    __name: `Filters`,
    setup(e) {
      let t = b(pa),
        n = T(),
        {
          t: r
        } = x(),
        a = V(() => n.state.chat.filters),
        o = V(() => n.state.chat.activeFilter),
        l = e => {
          a.value[e].key !== o.value && c(`chat.setActiveFilter`, a.value[e].key)
        },
        u = V(() => pe(t[i.chatFontSize])),
        d = V(() => t[i.chatFont]),
        f = V(() => {
          let e = t[i.chatFontStyle];
          return e in ma ? ma[e] : ha
        }),
        p = V(() => ({
          fontSize: u.value,
          fontFamily: d.value,
          fontWeight: f.value
        }));
      return (e, t) => a.value?.length ? (s(), W(`div`, Ea, [(s(!0), W(N, null, D(a.value, (e, t) => (s(), W(`div`, {
        key: e.key,
        class: O([`filter`, {
          hasNew: e.active,
          isSelected: e.key === o.value
        }]),
        style: q(p.value),
        onClick: e => l(t)
      }, [I(`span`, null, j(P(r)(`cef.main.chat.filters.${e.key}`)), 1)], 14, Da))), 128))])) : A(``, !0)
    }
  }), [
    [`__scopeId`, `data-v-18b634c6`]
  ]),
  ka = function(e) {
    return e.DEFAULT = `default`, e.ME = `me`, e.DO = `do`, e.TRY = `try`, e.GLOBAL = `global`, e.GOV = `gov`, e.ADV = `adv`, e.DEP = `dep`,
      e.ORG = `org`, e.FAM = `fam`, e.ADM = `adm`, e.NON_RP = `b`, e.CONFIRMATION = `confirmation`, e
  }({}),
  Aa = function(e) {
    return e.PHONE = `phone`, e.MESSAGE = `message`, e.GEO = `geo`, e.DELETE = `delete`, e
  }({}),
  ja = e(ye()),
  Ma = {
    class: `message-wrapper`
  },
  Na = {
    key: 0,
    class: `part timestamp`
  },
  Pa = {
    key: 0,
    class: `buttons-container`
  },
  Fa = {
    key: 0,
    class: `part`
  },
  Ia = {
    key: 1,
    class: `buttons-list`
  },
  La = [`onClick`],
  Ra = [`onClick`],
  za = [`onClick`],
  Ba = [`onClick`],
  Va = U(G({
    __name: `Message`,
    props: {
      item: {}
    },
    setup(e) {
      let {
        t
      } = x(), {
        item: n
      } = _e(e), r = T(), a = b(pa), o = V(() => n.value.messageType.name === ka.DEFAULT), l = V(() => n.value.messageType.name === ka
        .TRY), u = V(() => va[n.value.messageType.name]?.asPrefix !== !1), d = V(() => a && a[i.chatTheme]), f = V(() => d.value ===
        ba.block), p = V(() => {
        if (!a) return null;
        let e = ga[a[i.chatTimestamp]];
        return e ? (0, ja.default)(n.value.time).format(e) : null
      }), m = e => r.commit(`chat/setInputStatus`, e), h = (e, t, n) => {
        switch (e) {
          case Aa.PHONE:
            k(`W2C:WnNotifyHud:Call`, {
              number: n
            });
            break;
          case Aa.MESSAGE:
            k(`W2C:WnNotifyHud:Message`, {
              number: n
            });
            break;
          case Aa.GEO:
            k(`W2C:WnNotifyHud:Geo`, {
              id: t
            });
            break;
          case Aa.DELETE:
            k(`W2C:WnNotifyHud:AdminDelete`, {
              id: t
            });
            break
        }
        m(!1), c(`chat.close`)
      };
      return (e, r) => {
        let i = g(`SVGComponent`);
        return s(), W(`div`, {
          class: O([`message`, P(n).messageType.name])
        }, [I(`div`, Ma, [p.value ? (s(), W(`span`, Na, ` [` + j(p.value) + `] `, 1)) : A(``, !0), o.value || u.value ? (s(!0), W(
          N, {
            key: 1
          }, D(P(n).parts, e => (s(), W(`span`, {
            key: e.text,
            style: q({
              color: e.color
            }),
            class: O([{
              isNews: u.value
            }, `part`])
          }, [I(`span`, null, j(e.text), 1), e.number || e.geo || e.isAdmin ? (s(), W(`div`, Pa, [e.number ? (s(),
            W(`div`, Fa, [I(`span`, null, j(P(t)(`cef.main.chat.phone`)) + `: ` + j(e.number), 1)])) : A(``,
            !0), e.number ? (s(), W(`div`, Ia, [e.number ? (s(), W(N, {
            key: 0
          }, [I(`button`, {
            tabindex: `-1`,
            class: `phone`,
            onClick: t => h(P(Aa).PHONE, e.id, e.number)
          }, [C(i, {
            path: `icons/wnNotify/phone.svg`
          })], 8, La), I(`button`, {
            tabindex: `-1`,
            class: `message`,
            onClick: t => h(P(Aa).MESSAGE, e.id, e.number)
          }, [C(i, {
            path: `icons/wnNotify/message.svg`
          })], 8, Ra)], 64)) : A(``, !0), e.geo ? (s(), W(`button`, {
            key: 1,
            tabindex: `-1`,
            class: `geo`,
            onClick: t => h(P(Aa).GEO, e.id)
          }, [C(i, {
            path: `icons/wnNotify/location.svg`
          })], 8, za)) : A(``, !0), e.isAdmin ? (s(), W(`button`, {
            key: 2,
            tabindex: `-1`,
            class: `delete`,
            onClick: t => h(P(Aa).DELETE, e.id)
          }, [C(i, {
            path: `icons/wnNotify/trash.svg`
          })], 8, Ba)) : A(``, !0)])) : A(``, !0)])) : A(``, !0)], 6))), 128)) : (s(!0), W(N, {
          key: 2
        }, D(P(n).parts, (e, t) => (s(), W(N, null, [l.value && t === P(n).parts.length - 1 ? (s(), W(N, {
          key: 0
        }, [f.value ? (s(), W(`span`, {
          key: `block-${e.text}`,
          class: `try-result`,
          style: q({
            backgroundColor: e.color,
            color: e.color
          })
        }, j(e.text), 5)) : (s(), W(`span`, {
          key: `normal-${e.text}`,
          class: `part`,
          style: q({
            color: e.color
          })
        }, j(e.text), 5))], 64)) : (s(), W(`span`, {
          key: e.text,
          class: `part`,
          style: q({
            color: e.color
          })
        }, j(e.text), 5))], 64))), 256))])], 2)
      }
    }
  }), [
    [`__scopeId`, `data-v-be7809e4`]
  ]),
  Ha = 700,
  Ua = 400,
  Wa = 1080,
  Ga = U(G({
    __name: `Messages`,
    setup(e) {
      let t = [32, 40, 38, 34, 33, 35, 36],
        n = B(null),
        {
          arrivedState: a,
          y: c
        } = o(n),
        {
          scrollToBottom: l,
          oneTickScroll: u,
          cancel: d
        } = lt(V(() => n.value), 250),
        f = T(),
        p = b(pa),
        m = V(() => f.state.chat.messages),
        h = e => t.includes(e.keyCode) && e.preventDefault(),
        g = V(() => pe(p[i.chatWidth] || Ha)),
        _ = V(() => pe(p[i.chatHeight] || Ua)),
        ee = V(() => p[i.chatTheme]),
        te = V(() => a.bottom),
        y = V(() => pe(p[i.chatFontSize])),
        ne = V(() => {
          let e = p[i.chatFontStyle];
          return e in ma ? ma[e] : ha
        }),
        x = V(() => p[i.chatFont]),
        re = V(() => `${100+p[i.chatLineHeight]*10}`),
        ie = V(() => p[i.chatBorderType]),
        S = V(() => ie.value === z.Stroke),
        C = V(() => {
          if (!p) return ``;
          if (S.value) return `none`;
          let e = `rgba(26, 26, 26, ${p[i.chatFontShadowAlpha]})`;
          return `0 0 ${pe(p[i.chatFontShadow])} ${e}`
        }),
        ae = V(() => {
          if (!p) return 0;
          let e = p[i.chatLinesMargin];
          return Math.round(e / Wa * window.innerHeight)
        }),
        oe = V(() => ({
          width: g.value,
          height: _.value
        })),
        w = V(() => ({
          fontSize: y.value,
          fontFamily: x.value,
          fontWeight: ne.value,
          textShadow: C.value,
          gap: `${ae.value}px`,
          "--lineHeight": `${re.value}%`,
          "--mask-top-opacity": a.top ? `1` : `0`,
          "--mask-bottom-opacity": a.bottom ? `1` : `0`
        })),
        se = V(() => f.state.chat.activeFilter),
        E = V(() => f.state.chat.inputStatus);
      return v(() => setTimeout(l)), r(m, (e, t) => {
        if (te.value && setTimeout(l), e.length < t.length) {
          let e = n.value?.children[0].clientHeight;
          e && R(() => c.value -= e)
        }
      }), r(se, () => R(() => u())), (e, t) => (s(), W(`div`, {
        id: `chatMessages`,
        style: q(oe.value),
        class: O([ee.value, {
          activeMode: E.value
        }]),
        tabindex: `-1`
      }, [I(`div`, {
        class: O([`scrollable-container`, {
          isBorderStroke: S.value
        }]),
        ref_key: `scrollable`,
        ref: n,
        style: q(w.value),
        onWheel: t[0] ||= (...e) => P(d) && P(d)(...e),
        tabindex: `-1`,
        onKeydown: h
      }, [(s(!0), W(N, null, D(m.value, e => (s(), F(Va, {
        item: e
      }, null, 8, [`item`]))), 256))], 38)], 6))
    }
  }), [
    [`__scopeId`, `data-v-10017327`]
  ]),
  Ka = {
    key: 0,
    class: `cmd-label`
  },
  qa = U(G({
    __name: `ChatInput`,
    props: {
      cmd: {},
      modelValue: {}
    },
    emits: [`selectCmd`, `sendMessage`, `update:modelValue`],
    setup(e, {
      expose: t,
      emit: n
    }) {
      let i = Object.fromEntries(Object.entries(va).map(([e, t]) => t.command ? [t.command, e] : null).filter(e => e !== null)),
        a = e,
        o = n,
        {
          cmd: l
        } = _e(a),
        u = B(null),
        {
          focused: d
        } = p(u),
        f = V(() => {
          let e = g.state.chat.activeFilter;
          return g.state.chat.filters.find(t => e === t.key)
        }),
        m = V({
          get: () => a.modelValue,
          set: e => o(`update:modelValue`, e)
        }),
        h = V(() => l.value !== z.Default),
        g = T(),
        _ = V(() => g.state.main.deathScreenData.active || g.state.main.isDead),
        ee = V(() => {
          if (!l.value) return {};
          let e = va[l.value]?.color || `white`,
            t = va[l.value]?.backgroundColor || `transparent`;
          return {
            "--fav-color": e,
            "--fav-bg-color": t,
            "--fav-bg-rgb": _a(t)
          }
        }),
        te = e => {
          switch (e.keyCode) {
            case ya.ENTER:
              if (!m.value.trim().length) return c(`chat.close`);
              o(`sendMessage`), o(`selectCmd`, z.Default), f.value.command ? o(`selectCmd`, f.value.command) : o(`selectCmd`, z
              .Default);
              break;
            case ya.BACKSPACE:
              b();
              break
          }
        },
        y = () => {
          if (u.value) {
            let e = u.value;
            e.selectionStart = e.value.length, e.selectionEnd = e.value.length
          }
        };
      v(() => {
        d.value = !0, _.value && o(`selectCmd`, z.b)
      }), r(l, () => d.value = !0);
      let b = () => !m.value.length && o(`selectCmd`, z.Default);
      return t({
        moveCursorToEnd: y
      }), r(m, () => {
        let e = m.value.split(` `);
        if (e.length < 2) return;
        let t = e[0];
        i[t] && (o(`selectCmd`, i[t]), m.value = e.slice(1).join(` `))
      }), (e, t) => (s(), W(`label`, {
        class: O([`chat-input`, {
          withCommand: h.value
        }]),
        for: `chatInput`,
        style: q(ee.value)
      }, [h.value ? (s(), W(`div`, Ka, j(P(l)), 1)) : A(``, !0), ve(I(`input`, {
        type: `text`,
        id: `chatInput`,
        ref_key: `inputEl`,
        ref: u,
        autocomplete: `off`,
        "onUpdate:modelValue": t[0] ||= e => m.value = e,
        onKeydown: te
      }, null, 544), [
        [Se, m.value]
      ])], 6))
    }
  }), [
    [`__scopeId`, `data-v-a7fa7aa1`]
  ]),
  Ja = [`onClick`],
  Ya = U(G({
    __name: `FavouritesCmd`,
    props: {
      selectedCmd: {}
    },
    emits: [`select`],
    setup(e, {
      emit: t
    }) {
      let n = e,
        r = t,
        {
          selectedCmd: a
        } = _e(n),
        o = e => r(`select`, e === a.value ? z.Default : e),
        c = b(pa),
        l = V(() => c[i.chatCmdsSettings] === z.Disabled),
        u = V(() => (c[i.chatCmdsOrder] || []).map(e => {
          let t = va[e],
            n = {
              cmd: e
            };
          return `backgroundColor` in t && (n = {
            ...n,
            backgroundColor: t.backgroundColor
          }), `color` in t && (n = {
            ...n,
            color: t.color
          }), n
        })),
        d = V(() => ({
          fontFamily: c[i.chatCmdsFont],
          fontSize: pe(c[i.chatCmdsFontSize]),
          fontWeight: ma[c[i.chatCmdsFontStyle]] ?? ha
        }));
      return (e, t) => l.value ? A(``, !0) : (s(), W(`div`, {
        key: 0,
        style: q(d.value),
        class: `favourites-cmd`
      }, [(s(!0), W(N, null, D(u.value, e => (s(), W(`div`, {
        onClick: t => o(e.cmd),
        style: q({
          "--background": e.backgroundColor,
          "--color": e.color
        }),
        class: O([{
          selected: e.cmd === P(a)
        }, `fav`])
      }, [I(`span`, null, `/` + j(e.cmd), 1)], 14, Ja))), 256))], 4))
    }
  }), [
    [`__scopeId`, `data-v-b308f74c`]
  ]),
  Xa = {
    key: 0,
    class: `input-container`
  },
  Za = {
    key: 0,
    class: `shadow`
  },
  Qa = U(G({
    __name: `index`,
    setup(e) {
      let t = de({}),
        a = B(z.Default),
        o = T(),
        l = V(() => !o.state.chat.inputStatus),
        u = V(() => o.state.chat.chatIsActive),
        p = V(() => o.state.modalWindow?.show),
        m = V(() => !!o.state.main.hint?.isBottomed),
        h = V(() => o.state.chat.chatIsShow),
        g = V(() => {
          let e = o.state.chat.activeFilter;
          return o.state.chat.filters.find(t => e === t.key)
        }),
        _ = V(() => o.state.chat.messages),
        y = B(!1),
        b = e => {
          y.value = e
        },
        x = V(() => o.state.chat.inputStatus),
        re = V(() => y.value && !x.value),
        ie = V(() => o.state.main.deathScreenData.active || o.state.main.isDead),
        S = null,
        ae = null,
        oe = e => Re(t, e, !0),
        w = e => E.value = e,
        se = B(!1),
        {
          state: E,
          next: D,
          go: le,
          prev: j
        } = ee(V(() => t[i.chatCmdsOrder] || [])),
        {
          inputMessage: M,
          sendMessage: ue,
          resetPointer: fe,
          increment: pe,
          decrement: N,
          current: me
        } = Ta(E),
        he = () => {
          se.value = !0, ae && clearTimeout(ae), ae = setTimeout(() => se.value = !1, xa), ie.value ? w(z.b) : g.value.command ? w(g
            .value.command) : w(z.Default), b(!1), S && clearTimeout(S), S = setTimeout(() => b(!0), 18e4)
        },
        ge = () => {
          if (se.value) {
            se.value = !1;
            return
          }
          S && clearTimeout(S);
          let e = _.value.at(-1);
          if (!e) return;
          b(!1);
          let t = Date.now() - new Date(e.time).getTime(),
            n = Math.max(0, 180 * 1e3 - t);
          n ? S = setTimeout(() => b(!0), n) : b(!0)
        };
      r(E, e => me.value === null && (a.value = e), {
        flush: `sync`
      }), r([_, g], ([e, t], [n, r]) => {
        let i = t !== r,
          a = e !== n || e.length !== n?.length;
        i ? he() : a && ge()
      });
      let L = e => {
        E.value === z.Default ? le(0) : e.shiftKey ? j() : D()
      };
      d(`keydown`, e => {
        if (e.keyCode === 84 && l.value && c(`chat.open`), !(!u.value || p.value || l.value)) switch (e.keyCode) {
          case ya.UP:
            pe();
            break;
          case ya.DOWN:
            N();
            break;
          case ya.TAB:
            e.preventDefault(), L(e);
            break
        }
      });
      let R = B(null);
      r(me, e => {
        if (!e) {
          M.value = ``, w(a.value);
          return
        }
        M.value = e.message, e.cmd ? w(e.cmd) : w(z.Default), setTimeout(R.value?.moveCursorToEnd)
      }), te(() => {
        Ae(`C2W:Global:OnWebViewLoad`, _e), Ae(`C2W:Main:SetSettingsValue`, oe), c(`changeChatState`, l.value ? `false` : `true`)
      }), v(() => {
        c(`changeChatState`, l.value ? `false` : `true`), S = setTimeout(() => b(!0), 180 * 1e3)
      }), ne(() => {
        S && clearTimeout(S), ae && clearTimeout(ae), Ee(`C2W:Global:OnWebViewLoad`, _e), Ee(`C2W:Main:SetSettingsValue`, oe)
      });
      let _e = () => {
        k(`W2C:Main:GetSettingsValue`, {
          settingsKeys: [i.chatTheme, i.chatFont, i.chatFontStyle, i.chatBorderType, i.chatColor, i.chatTimestamp, i.chatFontSize,
            i.chatFontShadow, i.chatFontShadowAlpha, i.chatLinesMargin, i.chatLineHeight, i.chatFilters, i.chatWidth, i
            .chatHeight, i.chatCmdsSettings, i.chatCmdsOrder, i.chatCmdsFont, i.chatCmdsFontStyle, i.chatCmdsFontSize, i
            .chatCmdsFontColor
          ]
        })
      };
      return f(pa, t), ce(l, () => {
        M.value = ``, w(z.Default), fe()
      }), r(u, e => {
        e || o.commit(`chat/setInputStatus`, !1)
      }), ce(h, e => {
        e && _e()
      }), (e, t) => (s(), F(n, {
        name: `chat-fade`,
        appear: ``
      }, {
        default: H(() => [h.value ? (s(), W(`div`, {
          key: 0,
          class: O([`chat`, {
            disabled: l.value,
            hintActive: m.value
          }])
        }, [I(`div`, {
          class: O([`chat-content`, {
            afkMode: re.value
          }])
        }, [C(Oa), C(Ga)], 2), C(n, {
          name: `chat-fade`,
          appear: ``
        }, {
          default: H(() => [l.value ? A(``, !0) : (s(), W(`div`, Xa, [C(qa, {
            ref_key: `chatInputRef`,
            ref: R,
            cmd: P(E),
            modelValue: P(M),
            "onUpdate:modelValue": t[0] ||= e => be(M) ? M.value = e : null,
            onSelectCmd: w,
            onSendMessage: P(ue)
          }, null, 8, [`cmd`, `modelValue`, `onSendMessage`]), C(Ya, {
            "selected-cmd": P(E),
            onSelect: w
          }, null, 8, [`selected-cmd`])]))]),
          _: 1
        }), C(n, {
          name: `chat-fade`,
          appear: ``
        }, {
          default: H(() => [l.value ? A(``, !0) : (s(), W(`div`, Za))]),
          _: 1
        })], 2)) : A(``, !0)]),
        _: 1
      }))
    }
  }), [
    [`__scopeId`, `data-v-c6980145`]
  ]),
  $a = {
    name: `competition`,
    mixins: [M],
    computed: {
      ...a({
        competitionOnlineHours: e => e.main.competitionOnlineHours,
        competitionIsActive: e => e.main.competitionIsActive,
        server: e => e.main.server
      }),
      isCompetitionParticipant() {
        return this.competitionOnlineHours < 100
      },
      isServerTest() {
        return this.server.includes(`TEST`) && this.server !== `TEST7` || this.server.includes(`DEVELOP`) || this.server.includes(`STAGING`)
      },
      isServerRU() {
        return this.server && typeof this.server == `string` ? this.server.includes(`RU`) || this.isServerTest : !1
      },
      hours() {
        return Me(this.competitionOnlineHours, 0, 100)
      }
    }
  },
  eo = {
    class: `info`
  },
  to = {
    class: `title`
  },
  no = {
    class: `sub-title`
  },
  ro = {
    key: 0,
    class: `hours`
  },
  io = {
    class: `value`
  },
  ao = {
    class: `highlight`
  },
  oo = {
    class: `text`
  },
  so = [`src`],
  co = [`src`];

function lo(e, t, n, r, i, a) {
  let o = g(`SVGComponent`);
  return e.competitionIsActive && e.isServerRU ? (s(), W(`div`, {
    key: 0,
    class: O([`competition`, {
      "is-participant": e.isCompetitionParticipant
    }])
  }, [I(`div`, eo, [I(`div`, to, j(e.$t(`cef.main.hud.competition.title`)), 1), I(`div`, no, j(e.$t(
    `cef.main.hud.competition.sub-title`)), 1)]), e.isCompetitionParticipant ? (s(), W(`div`, ro, [I(`span`, io, [I(`span`, ao, j(e
    .hours), 1), K(` ` + j(e.$t(`cef.main.hud.competition.from`)) + ` 100 `, 1)]), I(`span`, oo, j(e.$t(
    `cef.main.hud.competition.hours`)), 1)])) : A(``, !0), I(`img`, {
    class: `car`,
    src: e.$_getImage(`img/F4/Competition/car.png`),
    alt: ``
  }, null, 8, so), e.isCompetitionParticipant ? A(``, !0) : (s(), W(`img`, {
    key: 1,
    class: `glow`,
    src: e.$_getImage(`img/F4/Competition/car.png`),
    alt: ``
  }, null, 8, co)), C(o, {
    class: `stars`,
    path: `icons/F4/Competition/stars.svg`
  })], 2)) : A(``, !0)
}
var uo = U($a, [
    [`render`, lo],
    [`__scopeId`, `data-v-460eae23`]
  ]),
  fo = {
    key: 0,
    class: `competition`
  },
  po = {
    class: `competition-main`
  },
  mo = {
    class: `competition-main_title`
  },
  ho = {
    class: `competition-main_footer`
  },
  go = [`src`],
  _o = U(G({
    __name: `Competition`,
    setup(e) {
      let {
        formatNumber: t
      } = y(), n = B(!1), r = de({
        isRu: !1,
        current: 0,
        max: 100
      }), i = () => {
        n.value = !0
      }, a = e => {
        e ? (Re(r, e, !0), n.value || setTimeout(i, 0)) : n.value = !1
      };
      return v(() => {
        ae(`C2W:HUD_Competition:SetData`, a), c(`W2C:HUD_Competition:Ready`)
      }), ie(() => {
        De(`C2W:HUD_Competition:SetData`, a), c(`W2C:HUD_Competition:Destroyed`)
      }), (e, n) => {
        let i = g(`SVGComponent`);
        return r.isRu ? (s(), W(`div`, fo, [I(`div`, po, [I(`div`, mo, [I(`div`, null, j(e.$t(`cef.main.hud.competition.title`)), 1),
          I(`p`, null, [I(`span`, null, j(P(t)(5e6)), 1), K(` ` + j(e.$t(`cef.main.hud.competition.rub`)), 1)])
        ]), I(`div`, ho, [I(`div`, null, [I(`span`, null, j(r.current), 1), K(` / ` + j(r.max), 1)]), I(`p`, null, j(e.$t(
          `cef.main.hud.competition.inGame`)), 1)])]), C(i, {
          class: `snow1`,
          path: `img/ApplicationTS/pages/hud/components/competition/snow.svg`
        }), n[0] ||= I(`div`, {
          class: `filter`
        }, null, -1), C(i, {
          class: `snow2`,
          path: `img/ApplicationTS/pages/hud/components/competition/snow2.svg`
        }), I(`img`, {
          class: `logo`,
          src: e.$_getImage(`img/ApplicationTS/pages/hud/components/competition/prize.png`),
          alt: ``
        }, null, 8, go), C(i, {
          class: `snow3`,
          path: `img/ApplicationTS/pages/hud/components/competition/snow.svg`
        })])) : A(``, !0)
      }
    }
  }), [
    [`__scopeId`, `data-v-1441d54e`]
  ]),
  vo = [`src`],
  yo = [`src`],
  bo = U(G({
    __name: `MajesticDrops`,
    setup(e) {
      let t = T(),
        {
          t: n
        } = x(),
        r = V(() => t.state.main.cursorVisible),
        i = V(() => t.state.main.dropsActive),
        a = V(() => [`ru`].includes(t.state.main.serverRegion)),
        o = V(() => a.value && i.value),
        l = e => {
          let t = e.target;
          e.preventDefault(), t && t.blur(), c(`W2C:Global:CopyToClipboard`, `https://www.twitch.tv/majesticmcl`)
        };
      return (e, t) => o.value ? (s(), W(`div`, {
        key: 0,
        class: `drops`,
        style: q(r.value ? `` : `pointer-events: none;`)
      }, [I(`p`, null, [K(j(P(n)(`cef.main.hud.majestic-drops.title.0`)) + ` `, 1), I(`img`, {
        src: P(he)(`icons/_application/hud/majestic-drops/logo.svg`),
        alt: `logo.svg`
      }, null, 8, vo), K(` ` + j(P(n)(`cef.main.hud.majestic-drops.title.1`)) + ` `, 1), t[0] ||= I(`span`, null,
        `Majestic Drops`, -1)]), I(`button`, {
        class: `drops-button`,
        tabindex: `-1`,
        onClick: l
      }, [I(`img`, {
        src: P(he)(`icons/_application/hud/majestic-drops/play.svg`),
        alt: `play.svg`
      }, null, 8, yo), I(`p`, null, j(P(n)(`cef.main.hud.majestic-drops.watch`)), 1)])], 4)) : A(``, !0)
    }
  }), [
    [`__scopeId`, `data-v-72d236a0`]
  ]),
  xo = {
    class: `web`
  },
  So = {
    class: `event-title`
  },
  Co = {
    class: `event-title_left`
  },
  wo = {
    class: `event-title_right`
  },
  To = {
    class: `counter`
  },
  Eo = {
    class: `event-main`
  },
  Do = {
    class: `event-main_top`
  },
  Oo = {
    class: `event-main_bottom`
  },
  ko = U(G({
    __name: `School-event`,
    setup(e) {
      let t = T(),
        n = V(() => t.state.main.cursorVisible),
        r = de({
          itemsFound: 0,
          completedQuest: 0,
          allQuests: 0
        }),
        {
          t: i
        } = x(),
        a = B(!1),
        o = e => {
          e && (we(r, e), a.value = !0)
        },
        c = () => {
          n.value && (console.log(`КОЛЮ ИВЕНТ, МОДАЛКА ДОЛЖНА ОТКРЫТЬСЯ`), k(`W2C:Hud-School-event:OpenModal`))
        };
      return v(() => {
        Ae(`C2W:Hud-School-event:SetData`, o), k(`W2C:Hud-School-event:Ready`)
      }), ie(() => {
        Ee(`C2W:Hud-School-event:SetData`, o)
      }), (e, t) => {
        let n = g(`SVGComponent`);
        return ve((s(), W(`div`, {
          class: `event`,
          onClick: c
        }, [I(`div`, xo, [C(n, {
          path: `icons/_application/hud/school-event/web.svg`
        })]), I(`div`, So, [I(`div`, Co, j(P(i)(`cef.school-event.title`)), 1), I(`div`, wo, [I(`div`, To, [C(n, {
          path: `icons/_application/hud/school-event/box.svg`
        }), I(`p`, null, j(r.itemsFound), 1)]), I(`div`, null, j(P(i)(`cef.school-event.taked`)), 1)])]), I(`div`, Eo, [I(
          `div`, Do, [I(`p`, null, j(P(i)(`cef.school-event.questCompleted`)), 1), I(`div`, null, [I(`span`, null, j(r
            .completedQuest ?? 0), 1), K(` ` + j(P(i)(`cef.school-event.is`)) + ` ` + j(r.allQuests), 1)])]), I(`div`,
          Oo, [(s(!0), W(N, null, D(r.allQuests, (e, t) => (s(), W(`div`, {
            class: O([{
              active: t < r.completedQuest
            }, `line`])
          }, null, 2))), 256))])])], 512)), [
          [fe, a.value]
        ])
      }
    }
  }), [
    [`__scopeId`, `data-v-828edfcf`]
  ]),
  Ao = {
    key: 0,
    class: `die`
  },
  jo = {
    class: `die-main`
  },
  Mo = {
    class: `die-main__timer`
  },
  No = {
    class: `die-amount`
  },
  Po = {
    class: `die-amount__data`
  },
  Fo = [`src`],
  Io = U(G({
    __name: `LotteryTickets`,
    setup(e) {
      let {
        t
      } = x(), n = B(!1), r = e => {
        e ? (console.log(`lotteryTickets`, e), we(i, e), n.value = e.endTimestamp > 0) : n.value = !1
      }, i = de({
        endTimestamp: 0,
        amount: 0
      }), a = V(() => i.amount >= 100 ? {
        className: `green`,
        textKey: 2
      } : i.amount >= 30 ? {
        className: `yellow`,
        textKey: 1
      } : {
        className: `red`,
        textKey: 0
      }), o = e => e.hours === 0 && e.minutes === 0 ? {
        ...e,
        minutes: 1
      } : e;
      return v(() => {
        Ae(`C2W:HUD_LotteryTickets:SetData`, r), k(`W2C:HUD_LotteryTickets:Ready`)
      }), ie(() => {
        Ee(`C2W:HUD_LotteryTickets:SetData`, r), k(`W2C:HUD_LotteryTickets:Destroyed`)
      }), (e, r) => {
        let c = g(`VueCountdown`);
        return n.value ? (s(), W(`div`, Ao, [I(`div`, jo, [I(`p`, null, j(P(t)(`cef.lottery-tickets.die.title`)), 1), I(`p`, {
          class: O(a.value.className)
        }, j(P(t)(`cef.lottery-tickets.die.descriptions.${a.value.textKey}`)), 3), I(`div`, Mo, [C(c, {
          tag: `p`,
          time: i.endTimestamp - e.$_TimeSync.timestamp.value,
          transform: o
        }, {
          default: H(({
            hours: e,
            minutes: n
          }) => [K(j(P(t)(`cef.lottery-tickets.die.time-left`)) + `: `, 1), I(`span`, null, j(e) + `:` + j((
            `0` + n).slice(-2)), 1)]),
          _: 1
        }, 8, [`time`])])]), I(`div`, No, [I(`p`, null, j(P(t)(`cef.lottery-tickets.die.amount`)), 1), I(`div`, Po, [I(`p`,
          null, j(i.amount), 1), I(`img`, {
          src: P(w)(`img/hud/ticket.svg`),
          alt: `ticket.svg`
        }, null, 8, Fo)])])])) : A(``, !0)
      }
    }
  }), [
    [`__scopeId`, `data-v-1d7a23b4`]
  ]),
  Lo = U({
    __name: `safezone`,
    setup(e) {
      let t = de({
          isActive: !1,
          type: ``,
          top: 0,
          right: 0,
          bottom: 0,
          left: 0
        }),
        r = e => {
          e && Re(t, e, !0)
        };
      return v(() => {
        ae(`C2W:Safezone:SetData`, r), c(`W2C:Safezone:Ready`)
      }), ie(() => {
        De(`C2W:Safezone:SetData`, r), c(`W2C:Safezone:Destroyed`)
      }), (e, r) => {
        let i = g(`SVGComponent`);
        return s(), W(`div`, {
          class: `content`,
          style: q({
            top: `${t.top}px`,
            right: `${t.right}px`,
            bottom: `${t.bottom}px`,
            left: `${t.left}px`
          })
        }, [C(n, {
          name: `contentT`
        }, {
          default: H(() => [t.isActive ? (s(), W(`div`, {
            key: 0,
            class: O([`content-main`, t.type])
          }, [C(i, {
            path: `icons/main/hud/${t.type}.svg`
          }, null, 8, [`path`]), I(`p`, null, j(e.$t(`cef.main.hud.${t.type}`)), 1)], 2)) : A(``, !0)]),
          _: 1
        })], 4)
      }
    }
  }, [
    [`__scopeId`, `data-v-73e3ad97`]
  ]),
  Ro = G({
    name: `timer`,
    computed: {
      ...a({
        blackFridayTimerDate: e => e.main.blackFridayTimerDate,
        serverTimeOffset: e => e.main.serverTimeOffset
      }),
      blackFridayTimer() {
        let e = !1,
          t = !1,
          n = !1,
          r = null;
        return this.blackFridayTimerDate && (this.blackFridayTimerDate.ACTIVE_DATE_RANGE.to === null ? new Date(this.blackFridayTimerDate
          .ACTIVE_DATE_RANGE.from) <= this.getServerTimeWithOffset() && (e = !0, new Date(this.blackFridayTimerDate.SHOW_IN_HUD
          .from) <= this.getServerTimeWithOffset() && (t = !0), new Date(this.blackFridayTimerDate.DISCOUNT_RANGE.from) <= this
          .getServerTimeWithOffset() && (n = !0), n || (r = this.blackFridayTimerDate.DISCOUNT_RANGE.from)) : this.$dayjs().isBetween(
          this.blackFridayTimerDate.ACTIVE_DATE_RANGE.from, this.blackFridayTimerDate.ACTIVE_DATE_RANGE.to) && (e = !0, r = this
          .blackFridayTimerDate.ACTIVE_DATE_RANGE.to, new Date(this.blackFridayTimerDate.SHOW_IN_HUD.from) <= this
          .getServerTimeWithOffset() && (t = !0), new Date(this.blackFridayTimerDate.DISCOUNT_RANGE.from) <= this
          .getServerTimeWithOffset() && (n = !0), r = n ? this.blackFridayTimerDate.ACTIVE_DATE_RANGE.to : this.blackFridayTimerDate
          .DISCOUNT_RANGE.from)), {
          show: e,
          showInHud: t,
          beginningOfDiscounts: n,
          timerEndDate: r
        }
      }
    },
    methods: {
      getServerTimeWithOffset() {
        return new Date(Date.now() + this.serverTimeOffset)
      },
      openEventPage() {
        k(`W2C:Hud_BlackFriday:openEventPage`)
      }
    }
  }),
  zo = [`src`],
  Bo = {
    class: `timer-title`
  },
  Vo = {
    class: `timer-leftTime__item`
  },
  Ho = {
    class: `timer-leftTime__item-value-wrapper`
  },
  Uo = {
    class: `timer-leftTime__item-value`
  },
  Wo = {
    class: `timer-leftTime__item-text`
  },
  Go = {
    key: 0,
    class: `timer-leftTime__colon`
  },
  Ko = {
    class: `timer-leftTime__item`
  },
  qo = {
    class: `timer-leftTime__item-value-wrapper`
  },
  Jo = {
    class: `timer-leftTime__item-value`
  },
  Yo = {
    class: `timer-leftTime__item-text`
  },
  Xo = {
    key: 1,
    class: `timer-leftTime__colon`
  },
  Zo = {
    class: `timer-leftTime__item`
  },
  Qo = {
    class: `timer-leftTime__item-value-wrapper`
  },
  $o = {
    class: `timer-leftTime__item-value`
  },
  es = {
    class: `timer-leftTime__item-text`
  };

function ts(e, t, n, r, i, a) {
  let o = g(`VueCountdown`);
  return e.blackFridayTimer.show && e.blackFridayTimer.showInHud ? (s(), W(`div`, {
    key: 0,
    onClick: t[0] ||= t => e.openEventPage(),
    class: O([`timer`, {
      withoutTime: !e.blackFridayTimer.timerEndDate
    }])
  }, [e.blackFridayTimer.showInHud ? (s(), W(`img`, {
    key: 0,
    class: `timer-back1`,
    src: e.$_getImage(`img/panelMenu/donate/BlackFriday/Timer/newBack.webp`),
    alt: `back1`
  }, null, 8, zo)) : A(``, !0), I(`div`, Bo, j(e.blackFridayTimer.beginningOfDiscounts ? e.$t(
      `cef.panelMenu.categories.donate.black-friday.until-end`) : e.$t(
    `cef.panelMenu.categories.donate.black-friday.until-start`) + `:`), 1), e.blackFridayTimer.timerEndDate ? (s(), F(o, {
    key: 1,
    time: new Date(e.blackFridayTimer.timerEndDate) - e.getServerTimeWithOffset(),
    class: `timer-leftTime`
  }, {
    default: H(({
      days: t,
      hours: n,
      minutes: r,
      seconds: i
    }) => [I(`div`, Vo, [I(`div`, Ho, [I(`div`, Uo, j(`${(`0`+t).slice(-2)}`), 1)]), I(`div`, Wo, j(e.$t(
      `cef.panelMenu.categories.donate.timer.day`)), 1)]), e.blackFridayTimer.showInHud ? (s(), W(`div`, Go, ` : `)) : A(
      ``, !0), I(`div`, Ko, [I(`div`, qo, [I(`div`, Jo, j(`${(`0`+n).slice(-2)}`), 1)]), I(`div`, Yo, j(e.$t(
      `cef.panelMenu.categories.donate.timer.hour`)), 1)]), e.blackFridayTimer.showInHud ? (s(), W(`div`, Xo, ` : `)) : A(
      ``, !0), I(`div`, Zo, [I(`div`, Qo, [I(`div`, $o, j(`${(`0`+r).slice(-2)}`), 1)]), I(`div`, es, j(e.$t(
      `cef.panelMenu.categories.donate.timer.min`)), 1)])]),
    _: 1
  }, 8, [`time`])) : A(``, !0)], 2)) : A(``, !0)
}
var ns = U(Ro, [
    [`render`, ts],
    [`__scopeId`, `data-v-dad91f3a`]
  ]),
  rs = G({
    name: `SnowmanEvent`,
    computed: {
      ...a({
        serverTimeOffset: e => e.main.serverTimeOffset
      }),
      endTime() {
        let e = new Date;
        return e.setDate(e.getDate() + 1), e
      },
      numberOfRepairedSnowmen() {
        return 2
      },
      numberOfAllSnowmen() {
        return 3
      }
    },
    methods: {
      getServerTimeWithOffset() {
        return new Date(Date.now() + this.serverTimeOffset)
      }
    }
  }),
  is = {
    class: `snowmanEvent`
  },
  as = {
    class: `block`
  },
  os = {
    class: `text`
  },
  ss = {
    class: `value`
  },
  cs = {
    class: `block`
  },
  ls = {
    class: `text`
  },
  us = {
    class: `value`
  };

function ds(e, t, n, r, i, a) {
  let o = g(`SVGComponent`),
    c = g(`VueCountdown`);
  return s(), W(`div`, is, [C(o, {
    class: `snow-up`,
    path: `icons/main/hud/snowmenEvent/snow-up.svg`
  }), C(o, {
    class: `snow-up-2`,
    path: `icons/main/hud/snowmenEvent/snow-up-2.svg`
  }), C(o, {
    class: `garland`,
    path: `icons/main/hud/snowmenEvent/garland.svg`
  }), C(o, {
    class: `snow-down`,
    path: `icons/main/hud/snowmenEvent/snow-down.svg`
  }), I(`div`, as, [I(`div`, os, j(e.$t(`cef.main.hud.snowman-event.until-end-of-event`)), 1), I(`div`, ss, [C(c, {
    time: new Date(e.endTime) - e.getServerTimeWithOffset(),
    class: `timer-leftTime`
  }, {
    default: H(({
      minutes: e,
      seconds: t
    }) => [K(j(`${(`0`+e).slice(-2)}`) + `:` + j(`${(`0`+t).slice(-2)}`), 1)]),
    _: 1
  }, 8, [`time`])])]), I(`div`, cs, [I(`div`, ls, j(e.$t(`cef.main.hud.snowman-event.repaired-snowmen`)), 1), I(`div`, us, j(e
    .numberOfRepairedSnowmen) + `/` + j(e.numberOfAllSnowmen), 1)])])
}
var fs = U(rs, [
    [`render`, ds],
    [`__scopeId`, `data-v-92f8585f`]
  ]),
  ps = {
    name: `compass`,
    mixins: [Ne],
    data() {
      return {
        degreesWrapperWidth: 480,
        degreesMarksWidth: 30,
        degreesMarksMargin: 12,
        degreesMarksCount: 24,
        countSideElements: 7,
        degrees: []
      }
    },
    props: {},
    computed: {
      ...a({
        degree: e => e.main.compass.degree
      }),
      getCurrentDegree() {
        return this.getLetterMark(String(parseInt(this.degree))) || parseInt(this.degree)
      }
    },
    methods: {
      getLetterMark(e) {
        switch (e) {
          case `0`:
            return `N`;
          case `45`:
            return `NE`;
          case `90`:
            return `E`;
          case `135`:
            return `SE`;
          case `180`:
            return `S`;
          case `225`:
            return `SW`;
          case `270`:
            return `W`;
          case `315`:
            return `NW`;
          case `360`:
            return `N`;
          default:
            return null
        }
      },
      updateCompass(e) {
        let t = document.querySelector(`.degrees`);
        t.classList.add(`transition`);
        let n = (this.degreesMarksWidth + this.degreesMarksMargin) / (360 / this.degreesMarksCount) * -1,
          r = this.degreesWrapperWidth / 2 - this.degreesMarksWidth / 2 - this.countSideElements * (this.degreesMarksWidth + this
            .degreesMarksMargin),
          i = e * n + r;
        parseInt(e) == 0 || parseInt(e) == 360 ? (t.classList.remove(`transition`), t.style.transform = `translateX(${i}px)`, t.classList
          .add(`transition`)) : t.style.transform = `translateX(${i}px)`;
        let a = document.querySelectorAll(`.degree`),
          o = Math.round(Math.abs((i - r) / (this.degreesMarksWidth + this.degreesMarksMargin))) + this.countSideElements;
        a.forEach(e => {
          e.classList.remove(`darkened`)
        }), a[o - 1] && a[o - 1].classList.add(`darkened`), a[o] && a[o].classList.add(`darkened`), a[o + 1] && a[o + 1].classList.add(
          `darkened`)
      }
    },
    created() {
      this.resizeWindow(), this.degreesWrapperWidth = 480 / 1080 * this.windowHeight, this.degreesMarksWidth = 30 / 1080 * this
        .windowHeight, this.degreesMarksMargin = 12 / 1080 * this.windowHeight;
      for (let e = 0; e < this.degreesMarksCount; e++) {
        let t = parseInt(360 / this.degreesMarksCount * e),
          n = this.getLetterMark(String(t));
        this.degrees.push({
          id: e,
          degree: t,
          letterMark: n
        })
      }
      this.$nextTick(() => {
        this.updateCompass(this.degree)
      })
    },
    watch: {
      degree(e) {
        this.updateCompass(e)
      }
    }
  },
  ms = {
    class: `compass row-block align-center justify-center`
  },
  hs = {
    key: 0,
    class: `degreeValue`
  },
  gs = {
    key: 1,
    class: `letterMark`
  },
  _s = {
    key: 0,
    class: `degreeValue`
  },
  vs = {
    key: 1,
    class: `letterMark`
  },
  ys = {
    key: 0,
    class: `degreeValue`
  },
  bs = {
    key: 1,
    class: `letterMark`
  };

function xs(e, t, n, r, i, a) {
  let o = g(`SVGComponent`);
  return s(), W(`div`, ms, [t[0] ||= I(`div`, {
    class: `back back-left`
  }, null, -1), t[1] ||= I(`div`, {
    class: `back back-center`
  }, null, -1), t[2] ||= I(`div`, {
    class: `back back-right`
  }, null, -1), C(o, {
    path: `icons/main/hud/compass/arrow.svg`,
    class: `arrow`
  }), I(`div`, {
    class: `current-value-deg`,
    style: q({
      width: `${e.degreesMarksWidth}px`,
      left: `calc(50% - ${e.degreesMarksWidth}px / 2)`
    })
  }, j(e.getCurrentDegree), 5), I(`div`, {
    class: `degrees-wrapper row-block align-center justify-start`,
    style: q({
      width: `${e.degreesWrapperWidth}px`,
      left: `calc(50% - ${e.degreesWrapperWidth}px / 2)`
    })
  }, [I(`div`, {
    class: `degrees row-block align-center justify-start`,
    style: q({
      width: `${e.degreesWrapperWidth}px`
    })
  }, [(s(!0), W(N, null, D(e.countSideElements, t => (s(), W(`div`, {
    key: `degree-left-side` + t,
    class: `degree column-block align-center justify-start`,
    style: q({
      marginRight: `${e.degreesMarksMargin}px`
    })
  }, [I(`div`, {
    class: O([`mark`, {
      big: e.degrees[e.degrees.length - 1 - (e.countSideElements - t)].letterMark
    }])
  }, null, 2), e.degrees[e.degrees.length - 1 - (e.countSideElements - t)].letterMark ? (s(), W(`div`, gs, j(e
    .degrees[e.degrees.length - 1 - (e.countSideElements - t)].letterMark), 1)) : (s(), W(`div`, hs, j(e.degrees[e
    .degrees.length - 1 - (e.countSideElements - t)].degree), 1))], 4))), 128)), (s(!0), W(N, null, D(e.degrees, (t, n) => (
  s(), W(`div`, {
    key: `degree` + n,
    class: `degree column-block align-center justify-start`,
    style: q({
      marginRight: `${e.degreesMarksMargin}px`
    })
  }, [I(`div`, {
    class: O([`mark`, {
      big: t.letterMark
    }])
  }, null, 2), t.letterMark ? (s(), W(`div`, vs, j(t.letterMark), 1)) : (s(), W(`div`, _s, j(t.degree), 1))], 4))), 128)), (s(
    !0), W(N, null, D(e.countSideElements, t => (s(), W(`div`, {
    key: `degree-right-side` + t,
    class: `degree column-block align-center justify-start`,
    style: q({
      marginRight: `${e.degreesMarksMargin}px`
    })
  }, [I(`div`, {
    class: O([`mark`, {
      big: e.degrees[t - 1].letterMark
    }])
  }, null, 2), e.degrees[t - 1].letterMark ? (s(), W(`div`, bs, j(e.degrees[t - 1].letterMark), 1)) : (s(), W(
    `div`, ys, j(e.degrees[t - 1].degree), 1))], 4))), 128))], 4)], 4)])
}
var Ss = U(ps, [
    [`render`, xs],
    [`__scopeId`, `data-v-723681d2`]
  ]),
  Cs = {
    name: `DrawText`,
    props: {
      drawText: {
        type: Object,
        required: !0
      }
    }
  },
  ws = [`innerHTML`];

function Ts(e, t, n, r, i, a) {
  return s(), W(`div`, {
    class: `draw-text`,
    style: q(n.drawText.styles),
    innerHTML: e.$DOMPurify.sanitize(n.drawText.text)
  }, null, 12, ws)
}
var Es = U(Cs, [
    [`render`, Ts],
    [`__scopeId`, `data-v-97d32d25`]
  ]),
  Ds = {
    name: `TradePropose`,
    components: {
      BindValue: ke
    },
    mixins: [M],
    data() {
      return {
        currentTimeInterval: null,
        currentTime: null,
        startTime: null,
        endTime: null,
        lastId: null,
        progress: 100
      }
    },
    mounted() {
      this.updateTimer(), this.currentTime = Date.now(), this.currentTimeInterval = setInterval(() => {
        this.currentTime = Date.now(), this.endTime !== null && this.endTime < this.currentTime ? (this.endTime = null, this.startTime =
          null) : this.updateProgress()
      }, 20)
    },
    beforeUnmount() {
      clearInterval(this.currentTimeInterval)
    },
    methods: {
      updateTimer() {
        if (!this.currentTradePropose) return !1;
        let e = this.currentTradePropose.time || 3e3;
        this.startTime = Date.now(), this.endTime = this.startTime + e
      },
      updateProgress() {
        let e = this.endTime - this.startTime,
          t = this.currentTime - this.startTime,
          n = parseFloat(100 - Me(t / e * 100, 0, 100)).toFixed(1);
        n !== this.progress && (this.progress = n)
      }
    },
    computed: {
      ...a({
        currentTradePropose: e => e.main.tradePropose,
        acceptKey: e => e.panelMenu.settings.config.find(e => e.key === `bindings_acceptRequest`).value,
        denyKey: e => e.panelMenu.settings.config.find(e => e.key === `bindings_denyRequest`).value
      })
    },
    watch: {
      currentTradePropose(e) {
        e && this.lastId !== e.id && R(() => {
          this.lastId = e.id, this.updateTimer()
        })
      }
    }
  },
  Os = {
    class: `trade column-block full-width align-center justify-end`
  },
  ks = {
    class: `trade-container`
  },
  As = {
    class: `trade-header row-block align-center`
  },
  js = {
    class: `trade-icon`
  },
  Ms = {
    key: 0,
    class: `trade-icon__queue`
  },
  Ns = {
    class: `trade-data column-block`
  },
  Ps = {
    class: `user-data row-block`
  },
  Fs = {
    class: `user-data__text-nickname`
  },
  Is = {
    key: 0,
    class: `user-data__text-uid`
  },
  Ls = {
    class: `trade-data__label`
  },
  Rs = {
    class: `line`
  },
  zs = {
    class: `control-keys row-block full-width justify-between`
  },
  Bs = {
    class: `key row-block align-center`
  },
  Vs = {
    class: `key__text`
  },
  Hs = {
    class: `key row-block align-center`
  },
  Us = {
    class: `key__text`
  };

function Ws(e, t, r, i, a, o) {
  let c = g(`SVGComponent`),
    l = g(`BindValue`);
  return s(), W(`div`, Os, [C(n, {
    name: `local-fade`
  }, {
    default: H(() => [I(`div`, ks, [I(`div`, As, [I(`div`, js, [C(c, {
        path: `img/dialogModal/${e.currentTradePropose.type||`trade`}.svg`
      }, null, 8, [`path`]), e.currentTradePropose.count ? (s(), W(`div`, Ms, j(e.currentTradePropose.count), 1)) :
      A(``, !0)
    ]), I(`div`, Ns, [I(`div`, Ps, [I(`span`, Fs, j(e.currentTradePropose.nickname), 1), e.currentTradePropose.uid ? (
      s(), W(`span`, Is, ` #` + j(e.currentTradePropose.uid), 1)) : A(``, !0)]), I(`div`, Ls, j(e
      .currentTradePropose.text), 1)])]), I(`div`, Rs, [I(`div`, {
      class: `line__progress`,
      style: q({
        width: `${a.progress}%`
      })
    }, null, 4)]), I(`div`, zs, [I(`div`, Bs, [C(l, {
      bind: e.acceptKey
    }, null, 8, [`bind`]), I(`span`, Vs, j(e.$t(`cef.main.hud.accept`)), 1)]), I(`div`, Hs, [C(l, {
      bind: e.denyKey
    }, null, 8, [`bind`]), I(`span`, Us, j(e.$t(`cef.main.hud.deny`)), 1)])])])]),
    _: 1
  })])
}
var Gs = U(Ds, [
    [`render`, Ws],
    [`__scopeId`, `data-v-13efbbc8`]
  ]),
  Ks = {
    class: `action-panel`
  },
  qs = {
    class: `currency-select`
  },
  Js = {
    class: `title`
  },
  Ys = {
    class: `buttons`
  },
  Xs = [`onClick`],
  Zs = [`disabled`, `onClick`],
  Qs = {
    class: `bold`
  },
  $s = U(G({
    __name: `ActionPanel`,
    setup(e) {
      let {
        t
      } = x(), n = [`dollar`, `chip`], r = B(`dollar`), i = V(() => {
        let e = d.value,
          t = e.water[r.value] > u.value[r.value],
          n = e.hunger[r.value] > u.value[r.value];
        return [{
          key: `water`,
          value: l.value,
          color: `#52A0E8`,
          disabled: t
        }, {
          key: `hunger`,
          value: o.value,
          color: `#F5983C`,
          disabled: n
        }]
      }), a = T(), o = V(() => a.state.inventory.hunger), l = V(() => a.state.inventory.water), u = V(() => ({
        dollar: Math.max(a.state.main.cash, a.state.bank.cardInfo?.amount),
        chip: parseInt(a.state.main.casinoChipsBalance)
      })), d = V(() => a.state.main.casinoActionsPrice), f = e => c(`fun.casino.action.addPlayerStats`, {
        type: e.key,
        method: r.value
      }), p = e => r.value = e;
      return (e, a) => {
        let o = g(`SVGComponent`);
        return s(), W(`div`, Ks, [I(`div`, qs, [I(`span`, Js, j(P(t)(`cef.poker.buy-for`)), 1), I(`div`, Ys, [(s(), W(N, null, D(n,
          e => I(`div`, {
            key: e,
            class: O([{
              selected: e === r.value
            }, `control-button`]),
            onClick: t => p(e)
          }, [C(o, {
            path: `img/poker/${e}.svg`,
            class: O(e)
          }, null, 8, [`path`, `class`])], 10, Xs)), 64))])]), (s(!0), W(N, null, D(i.value, e => (s(), W(`div`, {
          key: e.key,
          class: `action`
        }, [I(`div`, {
          disabled: e.disabled,
          onClick: t => f(e),
          class: `control-button`
        }, [I(`span`, null, j(P(t)(`cef.poker.actions-panel.${e.key}`)), 1), C(o, {
          path: `img/poker/${r.value}.svg`,
          class: O(r.value)
        }, null, 8, [`path`, `class`]), I(`span`, Qs, j(P(nt)(d.value[e.key][r.value])), 1)], 8, Zs), I(`div`, {
          class: `status`,
          style: q({
            "--color": e.color,
            "--value": e.value + `%`
          })
        }, [C(o, {
          path: `img/poker/${e.key}.svg`
        }, null, 8, [`path`])], 4)]))), 128))])
      }
    }
  }), [
    [`__scopeId`, `data-v-4ce94e52`]
  ]),
  ec = e => {
    let t = e => String(e).padStart(2, `0`);
    return {
      time: V(() => {
        let n = e.value,
          r = Math.floor(n / 36e5),
          i = Math.floor(n % 36e5 / 6e4),
          a = Math.floor(n % 6e4 / 1e3);
        return `${t(r)}:${t(i)}:${t(a)}`
      })
    }
  },
  tc = {
    class: `anim-container`
  },
  nc = {
    class: `active-call`
  },
  rc = {
    class: `user-meta`
  },
  ic = {
    class: `username`
  },
  ac = {
    class: `subtitle`
  },
  oc = {
    class: `user-meta incoming`
  },
  sc = {
    class: `username`
  },
  cc = {
    class: `subtitle`
  },
  lc = U(G({
    __name: `Call`,
    setup(e) {
      let {
        t
      } = x(), r = T(), i = V(() => r.state.iphone.activeCall), a = V(() => r.state.iphone.phone.lists.contacts), {
        time: o
      } = ec(V(() => r.state.iphone.callData.duration)), c = V(() => Object.values(a.value).flat().find(e => e.phoneNumber === i.value
        ?.number)?.name || i.value?.number), l = () => r.commit(`iphone/call`, {
        data: null,
        fromFront: !0
      }), u = () => r.commit(`iphone/declineCall`), d = () => r.commit(`iphone/acceptCall`);
      return (e, r) => {
        let a = g(`SVGComponent`);
        return s(), W(`div`, tc, [C(n, {
          name: `swipe-up`,
          appear: ``
        }, {
          default: H(() => [I(`div`, nc, [i.value?.active ? (s(), W(N, {
            key: 0
          }, [I(`div`, rc, [I(`span`, ic, j(c.value), 1), I(`span`, ac, j(P(o)), 1)]), I(`button`, {
            class: `holdUp`,
            onClick: l
          }, [C(a, {
            path: `img/iPhone/conversation/hold_up.svg`
          })])], 64)) : (s(), W(N, {
            key: 1
          }, [I(`button`, {
            class: `take`,
            onClick: d
          }, [C(a, {
            path: `img/iPhone/conversation/take.svg`
          })]), I(`div`, oc, [I(`span`, sc, j(c.value), 1), I(`span`, cc, j(P(t)(`cef.iphone.income-call`)),
            1)]), I(`button`, {
            class: `holdUp`,
            onClick: u
          }, [C(a, {
            path: `img/iPhone/conversation/hold_up.svg`
          })])], 64))])]),
          _: 1
        })])
      }
    }
  }), [
    [`__scopeId`, `data-v-32f7716a`]
  ]),
  uc = {
    name: `timebars`,
    components: {
      ActionPanel: $s,
      Call: lc
    },
    computed: a({
      timeBars: e => e.main.timeBars,
      activeCall: e => e.iphone.activeCall,
      inCasino: e => e.main.inCasino
    }),
    methods: {
      getConvertedRgba(e) {
        return `rgba(${e[0]}, ${e[1]}, ${e[2]}, ${e[3]})`
      }
    }
  },
  dc = {
    class: `timebars column-block`
  },
  fc = {
    class: `bar__title`
  },
  pc = {
    key: 0,
    class: `bar__text`
  },
  mc = {
    key: 2,
    class: `stages row-block`
  },
  hc = {
    key: 3,
    class: `player-score`
  };

function gc(e, t, r, i, a, o) {
  let c = g(`Call`),
    l = g(`ActionPanel`);
  return s(), W(`div`, dc, [e.inCasino ? (s(), W(N, {
    key: 0
  }, [C(n, {
    name: `fade-out`
  }, {
    default: H(() => [e.activeCall ? (s(), F(c, {
      key: 0,
      class: `call`
    })) : A(``, !0)]),
    _: 1
  }), C(l, {
    class: `action-panel`
  })], 64)) : A(``, !0), (s(!0), W(N, null, D(e.timeBars, (t, n) => (s(), W(`div`, {
    class: O([
      [t.type, t.theme], `bar row-block justify-between full-width align-center`
    ]),
    style: q({
      "--color": e.getConvertedRgba(t._textColor)
    })
  }, [I(`span`, fc, j(t._title), 1), t.type == null ? (s(), W(`span`, pc, j(t._pbarValue), 1)) : t.type === `progressBar` ?
    (s(), W(`div`, {
      key: 1,
      class: `progressbar`,
      style: q({
        "background-color": e.getConvertedRgba(t._pbarBgColor)
      })
    }, [I(`div`, {
      style: q({
        width: `${t._pbarValue*100}%`,
        "background-color": e.getConvertedRgba(t._pbarFgColor)
      }),
      class: `progressbar-value`
    }, null, 4)], 4)) : t.type === `stages` ? (s(), W(`div`, mc, [(s(), W(N, null, D(5, n => I(`div`, {
      class: O([`stage`, {
        active: t._pbarValue >= n
      }]),
      style: q({
        "--active-bg": e.getConvertedRgba(t._pbarFgColor),
        "background-color": e.getConvertedRgba(t._pbarBgColor)
      })
    }, null, 6)), 64))])) : A(``, !0), t.type === `playerScore` ? (s(), W(`div`, hc, j(t._pbarValue), 1)) : A(``, !0)
  ], 6))), 256))])
}
var _c = U(uc, [
    [`render`, gc],
    [`__scopeId`, `data-v-9a1157c3`]
  ]),
  vc = t(((e, t) => {
    var n = 4,
      r = .001,
      i = 1e-7,
      a = 10,
      o = 11,
      s = 1 / (o - 1),
      c = typeof Float32Array == `function`;

    function l(e, t) {
      return 1 - 3 * t + 3 * e
    }

    function u(e, t) {
      return 3 * t - 6 * e
    }

    function d(e) {
      return 3 * e
    }

    function f(e, t, n) {
      return ((l(t, n) * e + u(t, n)) * e + d(t)) * e
    }

    function p(e, t, n) {
      return 3 * l(t, n) * e * e + 2 * u(t, n) * e + d(t)
    }

    function m(e, t, n, r, o) {
      var s, c, l = 0;
      do c = t + (n - t) / 2, s = f(c, r, o) - e, s > 0 ? n = c : t = c; while (Math.abs(s) > i && ++l < a);
      return c
    }

    function h(e, t, r, i) {
      for (var a = 0; a < n; ++a) {
        var o = p(t, r, i);
        if (o === 0) return t;
        var s = f(t, r, i) - e;
        t -= s / o
      }
      return t
    }

    function g(e) {
      return e
    }
    t.exports = function(e, t, n, i) {
      if (!(0 <= e && e <= 1 && 0 <= n && n <= 1)) throw Error(`bezier x values must be in [0, 1] range`);
      if (e === t && n === i) return g;
      for (var a = c ? new Float32Array(o) : Array(o), l = 0; l < o; ++l) a[l] = f(l * s, e, n);

      function u(t) {
        for (var i = 0, c = 1, l = o - 1; c !== l && a[c] <= t; ++c) i += s;
        --c;
        var u = (t - a[c]) / (a[c + 1] - a[c]),
          d = i + u * s,
          f = p(d, e, n);
        return f >= r ? h(t, d, e, n) : f === 0 ? d : m(t, i, i + s, e, n)
      }
      return function(e) {
        return e === 0 ? 0 : e === 1 ? 1 : f(u(e), t, i)
      }
    }
  })),
  yc = e(vc()),
  bc = {
    components: {
      number: Fe
    },
    mounted() {
      this.showRule && this.initMoney()
    },
    beforeUnmount() {
      cancelAnimationFrame(this.rafs.cash), cancelAnimationFrame(this.rafs.bank)
    },
    setup: () => {
      let {
        formatCurrency: e
      } = y();
      return {
        formatCurrency: e
      }
    },
    data() {
      return {
        easing: (0, yc.default)(0, .9, .41, 1),
        rafMoney: null,
        rafBank: null,
        rafs: {
          cash: null,
          bank: null
        },
        values: {
          cash: 0,
          bank: 0
        },
        startedTime: {
          cash: 0,
          bank: 0
        }
      }
    },
    props: {
      moneyClasses: {
        required: !0
      },
      showRule: {
        required: !0
      },
      moneyAnimationTime: {
        required: !0
      },
      moneyInited: {
        required: !0,
        type: Boolean
      }
    },
    methods: {
      initMoney() {
        this.moneyInited ? (this.values.cash = this.cash, this.values.bank = this.bankValue) : (this.startAnimation(`cash`, 0, this.cash),
          this.startAnimation(`bank`, 0, this.bankValue), this.$nextTick(() => {
            this.$emit(`init`)
          }))
      },
      lerp(e, t, n) {
        return e * (1 - n) + t * n
      },
      animateValue(e, t, n) {
        let r = Math.min(1, (Date.now() - this.startedTime[e]) / this.moneyAnimationTime),
          i = this.lerp(t, n, this.easing(r));
        if (this.values[e] = i, r > .9999) {
          cancelAnimationFrame(this.rafs[e]), this.rafs[e] = null;
          return
        }
        this.rafs[e] = requestAnimationFrame(() => {
          this.animateValue(e, t, n)
        })
      },
      startAnimation(e, t, n) {
        cancelAnimationFrame(this.rafs[e]), this.startedTime[e] = Date.now(), this.values[e] = t, requestAnimationFrame(() => {
          this.animateValue(e, t, n)
        })
      }
    },
    computed: {
      ...a({
        cash: e => e.main.cash,
        bank: e => e.bank.cardInfo,
        showCasinoChips: e => e.main.showCasinoChips,
        casinoChipsBalance: e => e.main.casinoChipsBalance,
        isStreamer: e => e.panelMenu.settings.config.filter(e => e.key === `streamerMode`)[0].value
      }),
      bankValue() {
        return this.bank ? this.bank.amount / 100 : 0
      }
    },
    watch: {
      cash(e, t) {
        e = parseInt(e), this.startAnimation(`cash`, t, e)
      },
      bankValue(e, t) {
        e = parseInt(e), this.startAnimation(`bank`, t, e)
      }
    }
  },
  xc = {
    class: `money`
  },
  Sc = {
    class: `money-container`
  },
  Cc = {
    class: `money-block__logo cash_hud`
  },
  wc = {
    key: 0,
    class: `money-block__logo bank_hud`
  },
  Tc = {
    key: 2,
    class: `chip_hud`
  };

function Ec(e, t, n, r, i, a) {
  let o = g(`SVGComponent`),
    c = g(`number`);
  return s(), W(`div`, xc, [I(`div`, Sc, [I(`div`, {
    class: O([n.moneyClasses.cash, `money-block cash_hud`])
  }, [I(`span`, Cc, [C(o, {
    path: `icons/main/hud/cash.svg`
  })]), C(c, {
    class: O([n.moneyClasses.cash, `money-block__value cash_hud`]),
    duration: n.moneyAnimationTime / 1e3,
    format: e.formatCurrency,
    number: e.cash
  }, null, 8, [`class`, `duration`, `format`, `number`])], 2), I(`div`, {
    class: O([n.moneyClasses.bank, `money-block bank_hud`])
  }, [e.bank && e.bank.id ? (s(), W(`span`, wc, [C(o, {
    path: `icons/main/hud/bank.svg`
  })])) : A(``, !0), e.bank && e.bank.id ? (s(), F(c, {
    key: 1,
    class: O([n.moneyClasses.bank, `money-block__value cash_hud`]),
    duration: n.moneyAnimationTime / 1e3,
    format: e.formatCurrency,
    number: e.bank ? e.bank.amount / 100 : 0
  }, null, 8, [`class`, `duration`, `format`, `number`])) : A(``, !0), e.showCasinoChips ? (s(), W(`span`, Tc, [C(o, {
    path: `icons/main/hud/chip.svg`
  }), K(` ` + j(parseInt(e.casinoChipsBalance)?.toLocaleString(`ru-RU`)), 1)])) : A(``, !0)], 2)])])
}
var Dc = U(bc, [
    [`render`, Ec],
    [`__scopeId`, `data-v-825eae2d`]
  ]),
  Oc = {
    name: `hint`,
    ICON: `ICON_PLACE`,
    iconsForKeys: S,
    computed: {
      ...a({
        hint: e => e.main.hint
      }),
      parsedHint() {
        let e = 0,
          t = [];
        for (let n of this.hint.texts) n === this.$options.ICON ? t.push(this.hint.icons[e++]) : t.push(n);
        return t
      }
    }
  },
  kc = {
    class: `hint row-block align-center`
  },
  Ac = {
    key: 1,
    class: `hint-icon__text`
  };

function jc(e, t, n, r, i, a) {
  let o = g(`SVGComponent`);
  return s(), W(`div`, {
    class: O([`hint-container`, {
      bottomed: e.hint.isBottomed
    }])
  }, [I(`div`, kc, [(s(!0), W(N, null, D(a.parsedHint, t => (s(), W(N, null, [typeof t == `number` ? (s(), W(`div`, {
    key: t,
    class: `hint-icon`
  }, [e.$options.iconsForKeys.includes(t) ? (s(), F(o, {
    key: 0,
    class: `hint-icon__picture`,
    path: `icons/main/keys/${t}.svg`
  }, null, 8, [`path`])) : (s(), W(`span`, Ac, j(e.$t(`keyName.${t}`)), 1))])) : (s(), W(`span`, {
    key: `${t}-key`,
    class: `hint__text`
  }, j(t), 1))], 64))), 256))])], 2)
}
var Mc = U(Oc, [
    [`render`, jc],
    [`__scopeId`, `data-v-179ae2b0`]
  ]),
  Nc = (e, t, n) => (1 - n) * e + n * t,
  Q = e => Math.PI / 180 * e,
  Pc = `white`,
  Fc = globalThis.isRussia ? ot : st,
  Ic = [z.Advanced_1, z.Advanced_2],
  Lc = e => window.innerHeight * (e / 1080),
  Rc = {
    name: `speedometer`,
    mixins: [M],
    props: {
      isActive: {
        type: Boolean,
        required: !1,
        default: !0
      }
    },
    data() {
      return {
        speed: 0,
        rpm: 0,
        oldGear: `N`,
        speedometerContainer: null,
        speedometerCanvas: null,
        speedLineWidth: window.innerHeight * .015,
        speedRadius: -1,
        speedBarWidth: -1,
        speedBarHeight: -1,
        innerRadius: -1,
        centerX: -1,
        centerY: -1,
        ctx: null,
        canvasInited: !1,
        speedStartAngle: Q(-220),
        speedEndAngle: Q(40),
        speedBarOffset: Q(90),
        innerLineWidth: window.innerHeight * .0031,
        leftStartAngle: Q(-220),
        leftEndAngle: Q(-150),
        rightStartAngle: Q(40),
        rightEndAngle: Q(-30),
        lastUpdateColor: Date.now(),
        currentSpeedColor: Pc,
        currentProgress: 0,
        SECOND_SPEEDO: {
          transitionName: `slideUp`,
          outerRadius: -1,
          speedRadius: -1,
          speedBarRadius: -1,
          speedBarHeight: -1,
          speedBarWidth: -1,
          speedLineWidth: -1,
          speedLinesHeightBig: -1,
          speedLinesHeightSmall: -1,
          speedLinesWidth: -1,
          bigLine: {
            startAngle: Q(-210),
            endAngle: Q(-3)
          },
          smallLine: {
            startAngle: Q(0),
            endAngle: Q(30)
          },
          fuel: {
            startAngle: Q(-3),
            endAngle: Q(-33)
          },
          oilTemp: {
            startAngle: Q(30),
            endAngle: Q(0)
          }
        },
        raf: null
      }
    },
    mounted() {
      this.isActive && this.requestAnimationFrame()
    },
    unmounted() {
      this.cancelAnimationFrame()
    },
    watch: {
      isActive(e) {
        e ? this.requestAnimationFrame() : this.cancelAnimationFrame()
      },
      speedoType() {
        this.canvasInited = !1
      },
      gearComputed(e, t) {
        let n = e => e === `N` ? 0 : e,
          r = n(t),
          i = n(e);
        this.SECOND_SPEEDO.transitionName = i > r ? `slideUp` : `slideDown`, this.oldGear = t
      }
    },
    computed: {
      ...a({
        inVehicle: e => e.main.inVehicle,
        iphone: e => e.iphone.show,
        showRadio: e => e.radio.show,
        showTestdrive: e => e.testDrive.show,
        speedoType: e => e.panelMenu.settings.config.find(e => e.key === `speedoType`).value,
        stateCurrentFuel: e => !e.main.currentFuel || isNaN(e.main.currentFuel) ? 5 : e.main.currentFuel,
        maxFuel: e => e.main.maxFuel,
        fuelType: e => e.main.fuelType,
        speedFrames: e => e.main.speedFrames,
        stateMaxSpeed: e => e.main.maxSpeed,
        gear: e => e.main.gear,
        mileage: e => e.main.mileage,
        indicatorLeft: e => e.main.indicatorLeft,
        indicatorRight: e => e.main.indicatorRight,
        oilTemp: e => e.main.oilTemp,
        showHud: e => e.main.showHud,
        delay: e => e.main.speedoDelay,
        doorOpened: e => e.main.doorOpened,
        vehicleConfigByHash: e => e.main.vehicleConfigByHash,
        modelHash: e => e.main.modelHash,
        isFlying: e => e.main.isFlying,
        isBoat: e => e.main.isBoat,
        lock: e => e.main.lock,
        handbrake: e => e.main.handbrake,
        seatbelt: e => e.main.seatbelt,
        dippedBeam: e => e.main.dippedBeam,
        highBeam: e => e.main.highBeam,
        vehicleRpm: e => e.main.vehicleRpm
      }),
      speedoTypeValue() {
        return Fc[i.speedoType].list[this.speedoType]
      },
      currentFuel() {
        return this.showTestdrive ? this.maxFuel : this.stateCurrentFuel
      },
      maxSpeed() {
        return this.stateMaxSpeed
      },
      speedRounded() {
        return Math.floor(this.speed)
      },
      gearComputed() {
        let e = {
          0: `R`
        };
        return Math.floor(this.speed) === 0 ? `N` : typeof e[this.gear] == `string` ? e[this.gear] : this.gear
      },
      mileageComputed() {
        let e = [],
          t = Math.round(this.mileage).toString().padStart(5, `0`).slice(-5),
          n = !0;
        for (let r of t) n && r !== `0` && (n = !1), e.push({
          isGrey: n,
          char: r
        });
        return e
      },
      fuelTypeComputed() {
        return this.fuelType.toLowerCase()
      },
      isFuelLow() {
        return this.currentFuel / this.maxFuel <= .1
      },
      isFuelRenderAllowed() {
        return this.speedoTypeValue === z.Advanced_1 ? !0 : this.fuelTypeComputed !== `mechanical`
      },
      isOilRenderAllowed() {
        return this.speedoTypeValue === z.Advanced_1 ? !0 : this.fuelTypeComputed !== `mechanical`
      },
      getMaximumFuelChars() {
        return this.isFuelRenderAllowed ? this.isElectro ? 4 : `${this.maxFuel}/${this.maxFuel}l`.length : 3
      },
      vehicleModel() {
        return !this.vehicleConfigByHash || !this.modelHash || !this.vehicleConfigByHash[this.modelHash] ? {
          model: null
        } : this.vehicleConfigByHash[this.modelHash]
      },
      isGearRenderAllowed() {
        return this.speedoTypeValue === z.Advanced_1 ? !0 : this.isElectro && ![`taycan`, `etron`].includes(this.vehicleModel.model) || this
          .isFlying ? !1 : this.fuelTypeComputed !== `mechanical`
      },
      isElectro() {
        return this.fuelTypeComputed === `electro`
      }
    },
    methods: {
      requestAnimationFrame() {
        this.raf === null && this.animationFrame()
      },
      cancelAnimationFrame() {
        this.raf !== null && (cancelAnimationFrame(this.raf), this.raf = null)
      },
      getSpeedColor(e) {
        return e < 120 ? `white` : e >= 100 && e <= 160 ? `#FBC900` : `#FF3131`
      },
      animationFrame() {
        if (!this.showHud) {
          this.cancelAnimationFrame(), this.canvasInited = !1;
          return
        }
        let e = this.speedFrames,
          t = Date.now() - this.delay;
        if (e.length >= 2 && e[0][0] <= t && t <= e[1][0]) {
          let [
            [n, r],
            [i, a]
          ] = e, o = (t - n) / (i - n), s = Nc(r.speed, a.speed, o);
          this.speed = Math.max(0, s);
          let c = Nc(r.rpm, a.rpm, o);
          this.rpm = Math.max(0, c), this.speedoTypeValue === z.Advanced_1 || this.isFlying ? this.currentProgress = Math.min(Math.max(this
            .speed / this.maxSpeed, 0), 1) : this.speedoTypeValue === z.Advanced_2 && (this.currentProgress = Me(this.rpm / 1, 0, 1))
        }
        if (Ic.includes(this.speedoTypeValue) && this.$refs.speedometerContainer && this.$refs.speedometerCanvas && !this.canvasInited) {
          this.speedometerContainer = this.$refs.speedometerContainer;
          let e = this.speedometerContainer.getBoundingClientRect();
          e.width > 0 && e.height > 0 && (this.speedoTypeValue === z.Advanced_2 && (e.width /= .7, e.height /= .7), this.speedometerCanvas =
            this.$refs.speedometerCanvas, this.speedometerCanvas.width = e.width, this.speedometerCanvas.height = e.height, this.centerX =
            e.width * .5, this.centerY = e.height * .5, this.speedRadius = e.width * .5 - this.speedLineWidth * .5, this.innerRadius = e
            .width * .4 - this.innerLineWidth * .5, this.speedBarWidth = window.innerHeight * .0037, this.speedBarHeight = window
            .innerHeight * .02, this.SECOND_SPEEDO.outerRadius = Lc(433 / 2), this.SECOND_SPEEDO.speedRadius = Lc(330 / 2), this
            .SECOND_SPEEDO.speedBarRadius = this.SECOND_SPEEDO.speedRadius - Lc(58), this.SECOND_SPEEDO.speedBarWidth = Lc(5), this
            .SECOND_SPEEDO.speedBarHeight = Lc(56), this.SECOND_SPEEDO.speedLineWidth = Lc(5), this.SECOND_SPEEDO.speedLinesWidth = Lc(1),
            this.SECOND_SPEEDO.speedLinesHeightBig = Lc(15), this.SECOND_SPEEDO.speedLinesHeightSmall = Lc(8), this.SECOND_SPEEDO = {
              ...this.SECOND_SPEEDO
            }, this.ctx = this.speedometerCanvas.getContext(`2d`), this.canvasInited = !0)
        } else this.canvasInited && !(this.$refs.speedometerContainer || this.$refs.speedometerCanvas) && (this.canvasInited = !1);
        if (!this.ctx || !Ic.includes(this.speedoTypeValue) || !this.canvasInited) {
          this.raf = requestAnimationFrame(this.animationFrame);
          return
        }
        if (this.speedometerCanvas.width = this.speedometerCanvas.width, this.speedometerCanvas.height = this.speedometerCanvas.height, this
          .ctx.clearRect(0, 0, this.speedometerCanvas.width, this.speedometerCanvas.height), this.speedoTypeValue === z.Advanced_1) {
          this.ctx.beginPath();
          let e = Nc(this.speedStartAngle, this.speedEndAngle, this.currentProgress);
          this.ctx.strokeStyle = Pc, this.ctx.lineWidth = this.speedLineWidth, this.ctx.arc(this.centerX, this.centerY, this.speedRadius,
            this.speedStartAngle, e, !1), this.ctx.stroke();
          let t = this.oilTemp / 180,
            n = this.currentFuel / this.maxFuel;
          this.isOilRenderAllowed && (this.ctx.beginPath(), this.ctx.strokeStyle = `#E51A22`, this.ctx.lineWidth = this.innerLineWidth, this
              .ctx.arc(this.centerX, this.centerY, this.innerRadius, this.leftStartAngle, Nc(this.leftStartAngle, this.leftEndAngle, t), !
              1), this.ctx.stroke()), this.isFuelRenderAllowed && (this.ctx.beginPath(), this.ctx.strokeStyle = `#FFB300`, this.ctx
              .lineWidth = this.innerLineWidth, this.ctx.arc(this.centerX, this.centerY, this.innerRadius, this.rightStartAngle, Nc(this
                .rightStartAngle, this.rightEndAngle, n), !0), this.ctx.stroke()), this.ctx.setTransform(1, 0, 0, 1, this.centerX, this
              .centerY), this.ctx.rotate(e - this.speedBarOffset), this.ctx.translate(0, this.speedRadius), this.ctx.fillStyle = `red`, this
            .ctx.fillRect(-this.speedBarWidth * .5, this.speedLineWidth * .5, this.speedBarWidth, -this.speedBarHeight)
        } else if (this.speedoTypeValue === z.Advanced_2) {
          let e = this.oilTemp / 180,
            t = this.currentFuel / this.maxFuel;
          this.ctx.beginPath(), this.ctx.strokeStyle = `rgba(255, 255, 255, 0.5)`, this.ctx.lineWidth = this.SECOND_SPEEDO.speedLineWidth,
            this.ctx.arc(this.centerX, this.centerY, this.SECOND_SPEEDO.speedRadius, this.SECOND_SPEEDO.bigLine.startAngle, this
              .SECOND_SPEEDO.bigLine.endAngle, !1), this.ctx.stroke(), this.ctx.beginPath(), this.ctx.strokeStyle = `rgba(223, 0, 91, 0.5)`,
            this.ctx.lineWidth = this.SECOND_SPEEDO.speedLineWidth, this.ctx.arc(this.centerX, this.centerY, this.SECOND_SPEEDO.speedRadius,
              this.SECOND_SPEEDO.smallLine.startAngle, this.SECOND_SPEEDO.smallLine.endAngle, !1), this.ctx.stroke();
          let n = Nc(this.SECOND_SPEEDO.bigLine.startAngle, this.SECOND_SPEEDO.smallLine.endAngle, this.currentProgress),
            r = Me(n, this.SECOND_SPEEDO.bigLine.startAngle, this.SECOND_SPEEDO.bigLine.endAngle),
            i = Me(n, this.SECOND_SPEEDO.smallLine.startAngle, this.SECOND_SPEEDO.smallLine.endAngle);
          this.ctx.beginPath(), this.ctx.strokeStyle = `rgba(255, 255, 255, 1)`, this.ctx.lineWidth = this.SECOND_SPEEDO.speedLineWidth,
            this.ctx.arc(this.centerX, this.centerY, this.SECOND_SPEEDO.speedRadius, this.SECOND_SPEEDO.bigLine.startAngle, r, !1), this.ctx
            .stroke(), this.ctx.beginPath(), this.ctx.strokeStyle = `rgba(223, 0, 91, 1)`, this.ctx.lineWidth = this.SECOND_SPEEDO
            .speedLineWidth, this.ctx.arc(this.centerX, this.centerY, this.SECOND_SPEEDO.speedRadius, this.SECOND_SPEEDO.smallLine
              .startAngle, i, !1), this.ctx.stroke(), this.isOilRenderAllowed && (this.ctx.beginPath(), this.ctx.strokeStyle =
              `rgba(255, 34, 34, 0.2)`, this.ctx.lineWidth = this.SECOND_SPEEDO.speedLineWidth, this.ctx.arc(this.centerX, this.centerY,
                this.SECOND_SPEEDO.outerRadius, this.SECOND_SPEEDO.oilTemp.startAngle, this.SECOND_SPEEDO.oilTemp.endAngle, !0), this.ctx
              .stroke(), this.ctx.beginPath(), this.ctx.strokeStyle = `rgba(255, 34, 34, 1)`, this.ctx.lineWidth = this.SECOND_SPEEDO
              .speedLineWidth, this.ctx.arc(this.centerX, this.centerY, this.SECOND_SPEEDO.outerRadius, this.SECOND_SPEEDO.oilTemp
                .startAngle, Nc(this.SECOND_SPEEDO.oilTemp.startAngle, this.SECOND_SPEEDO.oilTemp.endAngle, e), !0), this.ctx.stroke());
          let a = this.isElectro ? `20, 166, 249` : `255, 181, 62`;
          this.isFuelRenderAllowed && (this.ctx.beginPath(), this.ctx.strokeStyle = `rgba(${a}, 0.2)`, this.ctx.lineWidth = this
            .SECOND_SPEEDO.speedLineWidth, this.ctx.arc(this.centerX, this.centerY, this.SECOND_SPEEDO.outerRadius, this.SECOND_SPEEDO
              .fuel.startAngle, this.SECOND_SPEEDO.fuel.endAngle, !0), this.ctx.stroke(), this.ctx.beginPath(), this.ctx.strokeStyle =
            `rgba(${a}, 1)`, this.ctx.lineWidth = this.SECOND_SPEEDO.speedLineWidth, this.ctx.arc(this.centerX, this.centerY, this
              .SECOND_SPEEDO.outerRadius, this.SECOND_SPEEDO.fuel.startAngle, Nc(this.SECOND_SPEEDO.fuel.startAngle, this.SECOND_SPEEDO
                .fuel.endAngle, t), !0), this.ctx.stroke());
          let o = ({
              centerX: e = this.centerX,
              centerY: t = this.centerY,
              radius: n = 25,
              angle: r = 0,
              height: i = 15,
              width: a = 1,
              color: o = `white`,
              isRad: s = !0
            } = {}) => {
              let c = s ? r : Q(r),
                [l, u] = [Math.cos(c), Math.sin(c)],
                d = n + i,
                [f, p] = [e + n * l, t + n * u],
                [m, h] = [e + d * l, t + d * u],
                g = o,
                _ = [f, p, m, h].every(e => !isNaN(e));
              (o === `speedBarGradient` || o === `speedBarGradientRed`) && _ && (g = this.ctx.createLinearGradient(f, p, m, h), g
                  .addColorStop(0, `transparent`), g.addColorStop(1, o === `speedBarGradientRed` ? `#DF005B` : `#ffffff`)), this.ctx
                .beginPath(), this.ctx.lineWidth = a, this.ctx.strokeStyle = g, this.ctx.moveTo(f, p), this.ctx.lineTo(m, h), this.ctx
                .stroke()
            },
            s = Me(n - Q(.8), this.SECOND_SPEEDO.bigLine.startAngle + Q(.75), this.SECOND_SPEEDO.smallLine.endAngle - Q(.9));
          o({
            height: this.SECOND_SPEEDO.speedBarHeight,
            color: s >= Q(-3) ? `speedBarGradientRed` : `speedBarGradient`,
            radius: this.SECOND_SPEEDO.speedBarRadius,
            angle: s,
            width: this.SECOND_SPEEDO.speedBarWidth
          });
          let c = {
            0: Q(.15),
            7: Q(.2),
            8: Q(-.3)
          };
          for (let e = 0; e < 9; e += 1) {
            let t = this.SECOND_SPEEDO.bigLine.startAngle + Q(30 * e) + (c[e] || 0),
              r = `rgba(255, 255, 255, 0.5)`;
            e >= 7 && (r = `rgba(223, 0, 91, 0.5)`);
            let i = r;
            if (t <= n && (i = r.replace(`0.5`, `1`)), o({
                radius: this.SECOND_SPEEDO.speedRadius + this.SECOND_SPEEDO.speedLineWidth * .5,
                angle: t,
                height: this.SECOND_SPEEDO.speedLinesHeightBig,
                color: i
              }), !(e >= 8))
              for (let n = 0; n < 6; n += 1) {
                let i = 0;
                e === 6 && (i = Q(.37 * n));
                let a = t + (Q(5 * n) + i);
                o({
                  radius: this.SECOND_SPEEDO.speedRadius + this.SECOND_SPEEDO.speedLineWidth * .5,
                  angle: a,
                  height: this.SECOND_SPEEDO.speedLinesHeightSmall,
                  color: r
                })
              }
          }
          this.isOilRenderAllowed && o({
            radius: this.SECOND_SPEEDO.outerRadius + this.SECOND_SPEEDO.speedLineWidth * .5,
            angle: this.SECOND_SPEEDO.oilTemp.startAngle - Q(.175),
            height: this.SECOND_SPEEDO.speedLinesHeightBig,
            color: `rgba(255, 34, 34, ${e<.01?`0.2`:`1`})`
          }), this.isFuelRenderAllowed && o({
            radius: this.SECOND_SPEEDO.outerRadius + this.SECOND_SPEEDO.speedLineWidth * .5,
            angle: this.SECOND_SPEEDO.fuel.startAngle - Q(.125),
            height: this.SECOND_SPEEDO.speedLinesHeightBig,
            color: `rgba(${a}, ${t<.01?`0.2`:`1`})`
          })
        }
        this.raf = requestAnimationFrame(this.animationFrame)
      }
    }
  },
  zc = {
    key: 0,
    class: `carhud-radial-shadow`
  },
  Bc = {
    key: 1,
    class: `carhud-container`
  },
  Vc = {
    class: `carhud-container-content`
  },
  Hc = {
    class: `velocities`
  },
  Uc = {
    class: `car-status`
  },
  Wc = {
    class: `oil-status__text`
  },
  Gc = {
    class: `speed-status`
  },
  Kc = {
    class: `speed-status__text-speed`
  },
  qc = {
    class: `fuel-status__text-maxFuel`
  },
  Jc = {
    class: `mileage`
  },
  Yc = {
    class: `mileage__text-value`
  },
  Xc = {
    class: `designations`
  },
  Zc = {
    ref: `speedometerContainer`,
    class: `carhud-container-background`
  },
  Qc = {
    ref: `speedometerCanvas`,
    class: `speedometer-canvas`
  },
  $c = {
    key: 2,
    class: `carhud-container-second`
  },
  el = {
    ref: `speedometerContainer`,
    class: `carhud-container-second__background`
  },
  tl = {
    ref: `speedometerCanvas`,
    class: `speedometer-canvas`
  },
  nl = {
    class: `carhud-container-second__fuel__icon`
  },
  rl = {
    class: `carhud-container-second__fuel__text fuel`
  },
  il = {
    class: `grey`
  },
  al = {
    key: 1,
    class: `carhud-container-second__oil`
  },
  ol = {
    class: `carhud-container-second__oil__icon`
  },
  sl = {
    class: `carhud-container-second__oil__text`
  },
  cl = {
    key: 2,
    class: `carhud-container-second__numbers`
  },
  ll = {
    class: `carhud-container-second__turnSignals`
  },
  ul = {
    class: `carhud-container-second__speed`
  },
  dl = {
    class: `carhud-container-second__speed__value`
  },
  fl = {
    key: 0,
    class: `carhud-container-second__speed__value__gear`
  },
  pl = {
    class: `carhud-container-second__speed__value__speed`
  },
  ml = {
    class: `grey-color`
  },
  hl = {
    class: `carhud-container-second__additional-icons`
  },
  gl = {
    class: `carhud-container-second__mileage`
  },
  _l = {
    class: `carhud-container-second__mileage__value`
  },
  vl = {
    key: 3,
    class: `carhud-container-simple`
  },
  yl = {
    class: `speedometer hud_container`
  },
  bl = [`src`],
  xl = {
    class: `gas hud_container`
  },
  Sl = [`src`],
  Cl = [`src`],
  wl = {
    class: `fuel`
  },
  Tl = {
    class: `fuel__text-current`
  },
  El = {
    class: `fuel__text-max`
  },
  Dl = {
    class: `additional-info hud_container`
  },
  Ol = {
    key: 4,
    class: `carhud-container-fourth`
  },
  kl = {
    class: `carhud-container-fourth__speed`
  },
  Al = {
    key: 0,
    class: `carhud-container-fourth__speed__gear`
  },
  jl = {
    class: `carhud-container-fourth__speed__value`
  },
  Ml = {
    class: `grey-color`
  },
  Nl = {
    class: `carhud-container-fourth__additional`
  },
  Pl = {
    class: `carhud-container-fourth__additional__icons`
  },
  Fl = {
    key: 2
  },
  Il = {
    key: 5,
    class: `carhud-container-fifth`
  },
  Ll = {
    class: `carhud-container-fifth__speed`
  },
  Rl = {
    class: `carhud-container-fifth__speed__value`
  },
  zl = {
    class: `carhud-container-fifth__additional`
  },
  Bl = {
    class: `carhud-container-fifth__additional__fuel__text`
  },
  Vl = {
    key: 2
  },
  Hl = {
    class: `carhud-container-fifth__additional__icons`
  };

function Ul(e, t, r, i, a, o) {
  let c = g(`SVGComponent`);
  return ve((s(), W(`div`, {
    class: O([`carhud justify-end`, [`carhud-${e.speedoTypeValue}`]])
  }, [
    [`Advanced_2`, `Minimalistic_2`, `Minimalistic_3`].includes(e.speedoTypeValue) ? (s(), W(`div`, zc)) : A(``, !0), e
    .speedoTypeValue === `Advanced_1` ? (s(), W(`div`, Bc, [I(`div`, Vc, [I(`div`, {
      class: O([`carhud-container-content__picture-attention`, {
        active: e.handbrake,
        "no-gear": !e.isGearRenderAllowed
      }])
    }, [C(c, {
      path: `icons/main/hud/speedometer_1/designations/handbrake.svg`
    })], 2), I(`div`, Hc, [I(`div`, {
      class: O([`velocities-arrow`, {
        active: e.indicatorLeft
      }])
    }, [C(c, {
      path: `icons/main/hud/speedometer_1/designations/turn-arrow.svg`,
      class: `velocities__picture-arrowLeft velocities-arrow__picture`
    })], 2), I(`div`, {
      class: O([`velocities-content`, {
        "no-gear": !e.isGearRenderAllowed
      }])
    }, [I(`div`, {
      class: O([`velocities-content-animated`, `velocity-${e.speed===0?0:e.gear}`])
    }, [...t[0] ||= [ue(
      `<span class="velocity" data-v-aeff5741>N</span><span class="velocity" data-v-aeff5741>1</span><span class="velocity" data-v-aeff5741>2</span><span class="velocity" data-v-aeff5741>3</span><span class="velocity" data-v-aeff5741>4</span><span class="velocity" data-v-aeff5741>5</span><span class="velocity" data-v-aeff5741>6</span><span class="velocity" data-v-aeff5741>7</span>`,
      8)]], 2)], 2), I(`div`, {
      class: O([`velocities-arrow`, {
        active: e.indicatorRight
      }])
    }, [C(c, {
      path: `icons/main/hud/speedometer_1/designations/turn-arrow.svg`,
      class: `velocities__picture-arrowRight velocities-arrow__picture`
    })], 2)]), I(`div`, Uc, [I(`div`, {
      class: O([`oil-status`, {
        warning: e.oilTemp >= 120 && e.oilTemp <= 150,
        threat: e.oilTemp >= 150,
        hidden: !e.isOilRenderAllowed
      }])
    }, [C(c, {
      path: `icons/main/hud/speedometer_1/designations/engine-status.svg`
    }), I(`div`, Wc, j(e.oilTemp == null ? 0 : Math.floor(e.oilTemp)), 1)], 2), I(`div`, Gc, [I(`div`, Kc, j(Math
      .floor(e.speed)), 1), t[1] ||= I(`div`, {
      class: `speed-status__text-speedType`
    }, `km/h`, -1)]), I(`div`, {
      class: O([`fuel-status`, {
        active: e.currentFuel <= 5,
        hidden: !e.isFuelRenderAllowed,
        electro: e.isElectro
      }])
    }, [C(c, {
      path: `icons/main/hud/speedometer_1/designations/${e.isElectro?`electroFuel`:`fuel`}.svg`
    }, null, 8, [`path`]), I(`div`, {
      class: O([`fuel-status__text-fuel`, {
        active: e.currentFuel <= 5
      }])
    }, j(e.currentFuel), 3), I(`div`, qc, j(e.maxFuel), 1)], 2)]), I(`div`, Jc, [I(`div`, Yc, j(e.mileage ? e.mileage
      .toFixed(2) : 0), 1), t[2] ||= I(`div`, {
      class: `mileage__text-mileageType`
    }, `km`, -1)]), I(`div`, Xc, [I(`div`, {
      class: O([`highBeam`, {
        active: e.highBeam
      }])
    }, [C(c, {
      path: `icons/main/hud/speedometer_1/designations/high-beam.svg`
    })], 2), I(`div`, {
      class: O([`dippedBeam`, {
        active: e.dippedBeam
      }])
    }, [C(c, {
      path: `icons/main/hud/speedometer_1/designations/dipped-beam.svg`
    })], 2), I(`div`, {
      class: O([`belt`, {
        active: !e.seatbelt
      }])
    }, [C(c, {
      path: `icons/main/hud/speedometer_1/designations/seat-belt.svg`
    })], 2), I(`div`, {
      class: O([`start`, {
        active: e.lock
      }])
    }, [C(c, {
      path: `icons/main/hud/speedometer_1/designations/lock.svg`
    })], 2), I(`div`, {
      class: O([`doors`, {
        active: e.doorOpened
      }])
    }, [C(c, {
      path: `icons/main/hud/speedometer_1/designations/doors.svg`
    })], 2)])]), I(`div`, Zc, [I(`canvas`, Qc, null, 512)], 512)])) : A(``, !0), e.speedoTypeValue === `Advanced_2` ? (s(), W(`div`,
      $c, [I(`div`, el, [I(`canvas`, tl, null, 512)], 512), e.isFuelRenderAllowed ? (s(), W(`div`, {
        key: 0,
        class: O([`carhud-container-second__fuel`, {
          isElectro: e.isElectro,
          "fuel-blinking": e.isFuelLow
        }])
      }, [I(`div`, nl, [C(c, {
        path: `icons/main/hud/speedometer_2/${e.isElectro?`electroFuel`:`fuel`}.svg`
      }, null, 8, [`path`])]), I(`div`, rl, [e.isElectro ? (s(), W(N, {
        key: 0
      }, [K(j(Math.floor(e.currentFuel / e.maxFuel * 100)) + `%`, 1)], 64)) : (s(), W(N, {
        key: 1
      }, [I(`div`, null, j(Math.floor(e.currentFuel)), 1), t[3] ||= I(`div`, {
        class: `carhud-container-second__fuel__text__splitter`
      }, null, -1), I(`div`, il, j(Math.round(e.maxFuel)), 1)], 64))])], 2)) : A(``, !0), e.isOilRenderAllowed ? (s(), W(`div`,
        al, [I(`div`, ol, [C(c, {
          path: `icons/main/hud/speedometer_2/oilTemp.svg`
        })]), I(`div`, sl, j(Math.floor(e.oilTemp / 180 * 100)) + `%`, 1)])) : A(``, !0), e.isFlying ? A(``, !0) : (s(), W(
        `div`, cl, [(s(), W(N, null, D(9, t => I(`div`, {
          class: O([`number-${t-1}`, {
            noOpacity: .125 * (t - 1) <= e.rpm
          }])
        }, j(t - 1), 3)), 64))])), I(`div`, ll, [C(c, {
        path: `icons/main/hud/speedometer_2/turnArrow.svg`,
        class: O([`arrow`, {
          active: e.indicatorLeft
        }])
      }, null, 8, [`class`]), C(c, {
        path: `icons/main/hud/speedometer_2/emergencyGang.svg`,
        class: O([`emergencyGang`, {
          active: e.handbrake
        }])
      }, null, 8, [`class`]), C(c, {
        path: `icons/main/hud/speedometer_2/turnArrow.svg`,
        class: O([`arrow right`, {
          active: e.indicatorRight
        }])
      }, null, 8, [`class`])]), I(`div`, ul, [I(`div`, dl, [e.isGearRenderAllowed ? (s(), W(`div`, fl, [C(n, {
        appear: ``,
        name: e.SECOND_SPEEDO.transitionName
      }, {
        default: H(() => [(s(), W(`div`, {
          key: e.gearComputed
        }, j(e.gearComputed), 1))]),
        _: 1
      }, 8, [`name`])])) : A(``, !0), I(`div`, pl, [I(`div`, ml, j(e.speedRounded.toString().length < 3 ? `0`.repeat(3 -
        e.speedRounded.toString().length) : ``), 1), I(`div`, {
        class: O({
          "grey-color": Math.floor(e.speed) === 0
        })
      }, j(e.speedRounded), 3)])]), t[4] ||= I(`div`, {
        class: `carhud-container-second__speed__label`
      }, `KM/H`, -1)]), I(`div`, hl, [C(c, {
        path: `icons/main/hud/speedometer_2/highBeam.svg`,
        class: O([`carhud-container-second__additional-icons__highBeam`, {
          active: e.highBeam
        }])
      }, null, 8, [`class`]), C(c, {
        path: `icons/main/hud/speedometer_2/dippedBeam.svg`,
        class: O([`carhud-container-second__additional-icons__dippedBeam`, {
          active: e.dippedBeam
        }])
      }, null, 8, [`class`]), C(c, {
        path: `icons/main/hud/speedometer_2/seatbelt.svg`,
        class: O([`carhud-container-second__additional-icons__seatBelt`, {
          active: !e.seatbelt
        }])
      }, null, 8, [`class`]), C(c, {
        path: `icons/main/hud/speedometer_2/doors.svg`,
        class: O([`carhud-container-second__additional-icons__doors`, {
          active: e.doorOpened
        }])
      }, null, 8, [`class`]), C(c, {
        path: `icons/main/hud/speedometer_2/lock.svg`,
        class: O([`carhud-container-second__additional-icons__lock`, {
          active: e.lock
        }])
      }, null, 8, [`class`])]), I(`div`, gl, [I(`div`, _l, [(s(!0), W(N, null, D(e.mileageComputed, e => (s(), W(`div`, {
        class: O([`square`, {
          grey: e.isGrey
        }])
      }, j(e.char), 3))), 256))]), t[5] ||= I(`div`, {
        class: `carhud-container-second__mileage__label`
      }, `KM`, -1)])])) : A(``, !0), e.speedoTypeValue === `Minimalistic_1` ? (s(), W(`div`, vl, [I(`div`, yl, [I(`img`, {
      src: `${e.cdn}/img/main/hud/speedometer_simple/speedometer.svg`,
      alt: ``
    }, null, 8, bl), I(`div`, {
      class: `speedometer__text-speed`,
      style: q({
        color: e.getSpeedColor(e.speed)
      })
    }, j(Math.floor(e.speed)) + ` km/h`, 5)]), I(`div`, xl, [e.fuelType === `Electro` ? (s(), W(`img`, {
      key: 1,
      src: `${e.cdn}/img/main/hud/speedometer_simple/energy.svg`,
      alt: ``
    }, null, 8, Cl)) : (s(), W(`img`, {
      key: 0,
      src: `${e.cdn}/img/main/hud/speedometer_simple/gas-station.svg`,
      alt: ``
    }, null, 8, Sl)), I(`div`, wl, [I(`span`, Tl, j(e.currentFuel), 1), I(`span`, El, `/` + j(e.maxFuel) + ` ` + j(e
      .fuelType === `Electro` ? `` : `L`), 1)])]), I(`div`, Dl, [I(`div`, {
      class: O([`start-simple`, {
        active: e.lock
      }])
    }, [C(c, {
      path: `icons/main/hud/speedometer_3/lock.svg`
    })], 2), I(`div`, {
      class: O([`belt-simple`, {
        active: !e.seatbelt
      }])
    }, [C(c, {
      path: `icons/main/hud/speedometer_3/seatbelt.svg`
    })], 2), I(`div`, {
      class: O([`attention-simple`, {
        active: e.handbrake
      }])
    }, [C(c, {
      path: `icons/main/hud/speedometer_3/handbrake.svg`
    })], 2)])])) : A(``, !0), e.speedoTypeValue === `Minimalistic_2` ? (s(), W(`div`, Ol, [t[7] ||= I(`div`, {
      class: `carhud-container-fourth__kmh`
    }, `KM/H`, -1), I(`div`, kl, [e.isGearRenderAllowed ? (s(), W(`div`, Al, [C(n, {
      appear: ``,
      name: e.SECOND_SPEEDO.transitionName
    }, {
      default: H(() => [(s(), W(`div`, {
        key: e.gearComputed
      }, j(e.gearComputed), 1))]),
      _: 1
    }, 8, [`name`])])) : A(``, !0), I(`div`, jl, [I(`div`, Ml, j(e.speedRounded.toString().length < 3 ? `0`.repeat(3 - e
      .speedRounded.toString().length) : ``), 1), I(`div`, {
      class: O({
        "grey-color": Math.floor(e.speed) === 0
      })
    }, j(e.speedRounded), 3)])]), I(`div`, Nl, [I(`div`, Pl, [C(c, {
      path: `icons/main/hud/speedometer_2/emergencyGang.svg`,
      class: O([`carhud-container-fourth__additional__icons__emergencyGang`, {
        active: e.handbrake
      }])
    }, null, 8, [`class`]), C(c, {
      path: `icons/main/hud/speedometer_2/seatbelt.svg`,
      class: O([`carhud-container-fourth__additional__icons__seatBelt`, {
        active: !e.seatbelt
      }])
    }, null, 8, [`class`]), C(c, {
      path: `icons/main/hud/speedometer_2/lock.svg`,
      class: O([`carhud-container-fourth__additional__icons__lock`, {
        active: e.lock
      }])
    }, null, 8, [`class`])]), t[6] ||= I(`div`, {
      class: `carhud-container-fourth__additional__splitter`
    }, null, -1), I(`div`, {
      class: O([`carhud-container-fourth__additional__fuel`, {
        "fuel-blinking": e.isFuelLow
      }])
    }, [C(c, {
      path: `icons/main/hud/speedometer_2/${e.isElectro?`electroFuel`:`fuel`}.svg`,
      class: `carhud-container-fourth__additional__fuel__icon`
    }, null, 8, [`path`]), I(`div`, {
      class: `carhud-container-fourth__additional__fuel__text`,
      style: q({
        "--chars": e.getMaximumFuelChars
      })
    }, [e.isFuelRenderAllowed ? e.isElectro ? (s(), W(`span`, Fl, j(Math.round(e.currentFuel / e.maxFuel * 100)) +
      `%`, 1)) : (s(), W(N, {
        key: 1
      }, [I(`span`, null, j(e.currentFuel), 1), K(`/` + j(e.maxFuel) + j(e.$t(`cef.main.speedo.leters`)), 1)],
      64)) : (s(), W(N, {
      key: 0
    }, [K(` N/A `)], 64))], 4)], 2)])])) : A(``, !0), e.speedoTypeValue === `Minimalistic_3` ? (s(), W(`div`, Il, [I(`div`, Ll, [I(
      `div`, Rl, j(e.speedRounded), 1), t[8] ||= I(`div`, {
      class: `carhud-container-fifth__speed__label`
    }, `KM/H`, -1)]), t[9] ||= I(`div`, {
      class: `carhud-container-fifth__splitter`
    }, null, -1), I(`div`, zl, [I(`div`, {
      class: O([`carhud-container-fifth__additional__fuel`, {
        "fuel-blinking": e.isFuelLow
      }])
    }, [C(c, {
      path: `icons/main/hud/speedometer_2/${e.isElectro?`electroFuel`:`fuel`}.svg`,
      class: `carhud-container-fifth__additional__fuel__icon`
    }, null, 8, [`path`]), I(`div`, Bl, [e.isFuelRenderAllowed ? e.isElectro ? (s(), W(`span`, Vl, j(Math.round(e
      .currentFuel / e.maxFuel * 100)) + `%`, 1)) : (s(), W(N, {
      key: 1
    }, [I(`span`, null, j(e.currentFuel), 1), K(`/` + j(e.maxFuel) + ` ` + j(e.$t(`cef.main.speedo.leters`)),
      1)], 64)) : (s(), W(N, {
      key: 0
    }, [K(` N/A `)], 64))])], 2), I(`div`, Hl, [C(c, {
      path: `icons/main/hud/speedometer_2/emergencyGang.svg`,
      class: O([`carhud-container-fifth__additional__icons__emergencyGang`, {
        active: e.handbrake
      }])
    }, null, 8, [`class`]), C(c, {
      path: `icons/main/hud/speedometer_2/seatbelt.svg`,
      class: O([`carhud-container-fifth__additional__icons__seatBelt`, {
        active: !e.seatbelt
      }])
    }, null, 8, [`class`]), C(c, {
      path: `icons/main/hud/speedometer_2/lock.svg`,
      class: O([`carhud-container-fifth__additional__icons__lock`, {
        active: e.lock
      }])
    }, null, 8, [`class`])])])])) : A(``, !0)
  ], 2)), [
    [fe, e.isActive]
  ])
}
var Wl = U(Rc, [
    [`render`, Ul],
    [`__scopeId`, `data-v-aeff5741`]
  ]),
  Gl = (e, t, n) => (1 - n) * e + n * t,
  Kl = e => {
    let t = e / 1e3,
      n = Math.floor(t % 3600 / 60),
      r = t % 60;
    return n > 0 ? `${n.toString().padStart(2,`0`)}m ${r.toFixed(2).padStart(2,`0`)}s` : `${r.toFixed(2).padStart(2,`0`)}s`
  },
  ql = {
    mixins: [M],
    computed: a({
      dragy: e => e.main.dragy
    }),
    mounted() {
      this.animationStopped = !1, this.raf = requestAnimationFrame(this.animation), window[`dragy.updateValue`] = this.updateValue
    },
    unmounted() {
      this.animationStopped = !0, cancelAnimationFrame(this.raf), delete window[`dragy.updateValue`]
    },
    data() {
      return {
        prevValue: 0,
        newValue: 0,
        time: `0.0s`,
        lastUpdate: Date.now()
      }
    },
    methods: {
      updateValue(e) {
        this.prevValue = this.newValue, this.newValue = e, this.lastUpdate = Date.now()
      },
      animation() {
        if (this.animationStopped) return;
        let e = Math.min((Date.now() - this.lastUpdate) / 100, 1);
        this.time = Kl(Gl(this.prevValue, this.newValue, e)), this.raf = requestAnimationFrame(this.animation)
      }
    }
  },
  Jl = {
    class: `dragy-container column-block`
  },
  Yl = {
    class: `logo`
  },
  Xl = [`src`],
  Zl = {
    class: `vehicle`
  },
  Ql = {
    class: `time`
  },
  $l = {
    class: `items column-block`
  },
  eu = {
    class: `row-block align-center`
  },
  tu = {
    class: `item__title`
  },
  nu = {
    class: `item__value`
  };

function ru(e, t, n, r, i, a) {
  return s(), W(`div`, Jl, [I(`div`, Yl, [I(`img`, {
    src: `${e.cdn}/img/testDrive/logo.png`,
    class: `logo__picture`,
    alt: ``
  }, null, 8, Xl)]), I(`div`, Zl, j(e.dragy.vehicle), 1), I(`div`, Ql, j(i.time), 1), I(`div`, $l, [(s(!0), W(N, null, D(e.dragy
    .scores, e => (s(), W(`div`, {
      class: `item row-block full-width align-center justify-between`,
      key: e.title
    }, [I(`div`, eu, [t[0] ||= I(`div`, {
      class: `point`
    }, null, -1), I(`span`, tu, j(e.title), 1)]), I(`span`, nu, j(e.time === `0.0s` ? i.time : e.time), 1)]))), 128))])])
}
var iu = U(ql, [
    [`render`, ru],
    [`__scopeId`, `data-v-2163ced3`]
  ]),
  au = {
    name: `Intro`,
    mixins: [M],
    data() {
      return {
        typeGame: globalThis.isRussia ? `russia` : `default`,
        logoType: globalThis.isRussia ? `russia/hud/logo-intro` : `hud/majestic`
      }
    }
  },
  ou = {
    class: `intro full-width full-height`
  },
  su = {
    class: `container column-block align-center`
  },
  cu = [`src`];

function lu(e, t, n, r, i, a) {
  let o = g(`SVGComponent`);
  return s(), W(`div`, ou, [I(`div`, su, [I(`img`, {
    class: `container__picture`,
    src: `${e.cdn}/img/main/${i.logoType}.svg`,
    alt: ``
  }, null, 8, cu), I(`div`, {
    class: O([`container__text row-block`, i.typeGame])
  }, [K(j(e.$t(`cef.main.hud.click`)) + ` `, 1), C(o, {
    path: `img/main/hud/mouse.svg`
  }), K(` ` + j(e.$t(`cef.main.hud.to-start`)), 1)], 2)]), t[0] ||= I(`div`, {
    class: `shadow full-height`
  }, null, -1)])
}
var uu = U(au, [
    [`render`, lu],
    [`__scopeId`, `data-v-68621d60`]
  ]),
  du = {
    class: `counter`
  },
  fu = {
    class: `counter-title`
  },
  pu = {
    key: 0
  },
  mu = {
    key: 1
  },
  hu = {
    class: `counter-numbers`
  },
  gu = 10,
  _u = U(G({
    __name: `wheel-counter`,
    props: {
      wheelCounterNumber: {}
    },
    setup(e) {
      let {
        t
      } = x(), n = e;
      return (r, i) => {
        let a = g(`SVGComponent`);
        return s(), W(`div`, du, [i[0] ||= I(`div`, {
          class: `counter-bg`
        }, null, -1), I(`div`, fu, [n.wheelCounterNumber === gu ? (s(), W(`p`, pu, j(P(t)(`cef.casinoWheel.counter.title`)),
          1)) : (s(), W(`p`, mu, j(P(t)(`cef.casinoWheel.counter.title2`)), 1)), C(a, {
            path: `icons/main/hud/casino-wheel/counter/icon.svg`
          })
        ]), I(`div`, hu, [(s(), W(N, null, D(gu, t => I(`div`, {
          class: O([{
            completed: t < e.wheelCounterNumber,
            active: t === e.wheelCounterNumber
          }, `counter-numbers_number`])
        }, [I(`p`, null, j(t), 1)], 2)), 64))])])
      }
    }
  }), [
    [`__scopeId`, `data-v-aada1882`]
  ]),
  vu = globalThis.isRussia ? ot : st,
  yu = [`default`, `light`, `dark`],
  bu, xu, Su = {
    name: `hud`,
    mixins: [M, ct, Ne],
    iconsForKeys: S,
    MONEY_ANIMATION: 2e3,
    components: {
      BindValue: ke,
      captcha: pt,
      NotificationBottom: vt,
      Disposable: nn,
      NewNotify: un,
      NewsNotify: Nt,
      WnNotify: Yt,
      Hint: Mc,
      MoneyComponent: Dc,
      Keys: gn,
      Safezone: Lo,
      LotteryTickets: Io,
      Hearts: Cn,
      killList: hr,
      Demorgan: jr,
      arest: Ur,
      Mission: la,
      Photo: fa,
      HoldButtons: He,
      Timebars: _c,
      Chat: Qa,
      Dragy: iu,
      ClickIntro: uu,
      Competition: uo,
      CompetitionBR: _o,
      Timer: ns,
      SnowmanEvent: fs,
      Compass: Ss,
      DrawText: Es,
      TradePropose: Gs,
      ModalTime: Ce,
      Gift: bn,
      speedometer: Wl,
      Statuses: Wn,
      Calls: dr,
      ValidatedHTML: Ie,
      MajesticDrops: bo,
      SchoolEvent: ko,
      WheelTimer: ri,
      WheelCounter: _u
    },
    created() {
      let e = () => {
        setTimeout(() => {
          let t = new Date().toLocaleString(`en-US`, {
              timeZone: this.timezone
            }),
            n = this.$dayjs(t).locale(E.value);
          this.$store.commit(`main/setTime`, {
            date: n,
            time: n.format(`HH:mm`),
            weekday: n.format(`dddd`),
            shortWeekDay: n.format(`dd`),
            monthDay: n.format(`DD`),
            year: n.format(`YYYY`)
          }), e()
        }, 1e3)
      };
      e()
    },
    mounted() {
      this.recalculateKeysPosition()
    },
    beforeUnmount() {
      clearTimeout(bu), clearTimeout(xu)
    },
    data() {
      return {
        slide: `down`,
        lastReportsAmount: null,
        moneyInited: !1,
        moneyClasses: {
          cash: null,
          bank: null
        },
        keysPosition: 0,
        captcha: {
          scale: 50,
          direction: `forwards`,
          size: 80
        }
      }
    },
    teams: {
      types: [`empty`, `LSPD`, `EMS`, `SHPD`, `SANG`, `GOV`, `weazel`, `FIB`, `ballas`, `vagos`, `families`, `bloods`, `marabunta`,
        `cosa_nostra`, `russian_mafia`, `yakuza`, `mexican_cartel`, `lost_mc`, `angels`, `irish`
      ],
      shortNames: [`empty`, `LSPD`, `EMS`, `SHPD`, `SANG`, `GOV`, `WN`, `FIB`, `BLS`, `VGS`, `FAM`, `BLDS`, `MRBG`, `LCN`, `RM`, `YAK`,
        `MEX`, `LOST`, `AOD`, `IM`
      ]
    },
    svgIcons: {
      info: 1,
      warn: 1,
      success: 1,
      error: 1
    },
    weatherMap: {
      EXTRASUNNY: {
        day: `002-sunny`,
        night: `020-moon`
      },
      CLEAR: {
        day: `002-sunny`,
        night: `049-moon`
      },
      CLOUDS: {
        day: `016-cloudy`,
        night: `004-cloudy`
      },
      SMOG: {
        day: `016-cloudy`,
        night: `004-cloudy`
      },
      FOGGY: {
        day: `021-fog`,
        night: `004-cloudy`
      },
      OVERCAST: {
        day: `032-rainfall`,
        night: `036-night`
      },
      RAIN: {
        day: `032-rainfall`,
        night: `028-rainfall`
      },
      THUNDER: {
        day: `035-thunderstorm`,
        night: `031-thunderstorm`
      },
      CLEARING: {
        day: `032-rainfall`,
        night: `036-night`
      },
      NEUTRAL: {
        day: `032-rainfall`,
        night: `036-night`
      },
      SNOW: {
        day: `027-snow`,
        night: `027-snow`
      },
      BLIZZARD: {
        day: `014-blizzard`,
        night: `040-blizzard`
      },
      SNOWLIGHT: {
        day: `027-snow`,
        night: `027-snow`
      },
      XMAS: {
        day: `023-snowing`,
        night: `023-snowing`
      },
      HALLOWEEN: {
        day: `035-thunderstorm`,
        night: `031-thunderstorm`
      }
    },
    computed: {
      ...a({
        date: e => e.main.date,
        time: e => e.main.time,
        weekday: e => e.main.weekday,
        playerId: e => e.main.playerId,
        accountId: e => e.main.accountId,
        onlineCount: e => e.main.onlineCount,
        maxOnlineCount: e => e.main.maxOnlineCount,
        streetName: e => e.main.streetName,
        delay: e => e.main.speedoDelay,
        zoneName: e => e.main.zoneName,
        inVehicle: e => e.main.inVehicle,
        talking: e => e.main.talking,
        talkingImg: e => e.main.talkingImg,
        muteStatus: e => e.main.muteStatus,
        bank: e => e.bank.cardInfo,
        keys: e => e.main.keys,
        mapWidth: e => e.main.mapWidth,
        mapHeight: e => e.main.mapHeight,
        notificationWidth: e => e.main.notificationWidth,
        leftIndent: e => e.main.leftIndent,
        swidth: e => e.main.swidth,
        showHud: e => e.main.showHud,
        showSpeedo: e => e.main.showSpeedo,
        showLogo: e => e.main.showLogo,
        showOnline: e => e.main.showOnline,
        showPlayerid: e => e.main.showPlayerid,
        showIntroLogo: e => e.main.showIntroLogo,
        showPressButton: e => e.main.showPressButton,
        pressButtonStatus: e => e.main.pressButtonStatus,
        currentGPSSound: e => e.main.currentGPSSound,
        iphone: e => e.iphone.show,
        hotkeysValue: e => e.panelMenu.settings.config.find(e => e.key === `hotkeys`).value,
        showHotkeys: e => e.panelMenu.settings.config.find(e => e.key === `showHotkeys`)?.value,
        settingsHud: e => e.panelMenu.settings.config.find(e => e.key === `hud`).value,
        settingsCompass: e => e.panelMenu.settings.config.find(e => e.key === `compass`).value,
        drawText: e => e.main.drawText,
        wantedLevel: e => e.main.wantedLevel,
        gangs: e => e.main.gangs,
        ammo: e => e.main.ammo,
        clip: e => e.main.clip,
        capture: e => e.main.capture,
        fractionConfig: e => e.main.fractionConfig,
        notifications: e => e.main.notifications,
        newNotifications: e => e.main.newNotifications,
        demorgan: e => e.main.demorgan,
        errors: e => e.main.errors,
        server: e => e.main.server,
        serverName: e => e.main.serverName,
        radio: e => e.main.radio,
        showRadio: e => e.radio.show,
        askPressLetter: e => e.main.askPressLetter,
        mapNotifications: e => e.main.mapNotifications,
        showSkip: e => e.main.showSkip,
        speakingLanguage: e => e.main.speakingLanguage,
        statuses: e => e.main.statuses,
        weather: e => e.main.weather,
        showDragy: e => e.main.dragy.show,
        testDriveDragy: e => e.testDrive.show,
        online2023Hours: e => e.main.online2023Hours,
        admin: e => e.main.admin,
        countDefaultReports: e => e.panelMenu.report.countDefaultReports,
        countModerationReports: e => e.panelMenu.report.countModerationReports,
        recording: e => e.main.recording,
        speedRadar: e => e.main.speedRadar,
        isPlayingMinigame: e => e.miniGames.isPlaying,
        showClickIntro: e => e.main.showClickIntro,
        showDisclaimer: e => e.main.showDisclaimer,
        hint: e => e.main.hint,
        fireman: e => e.main.fireman,
        tradePropose: e => e.main.tradePropose,
        cameraOpened: e => e.iphone.cameraOpened,
        cash: e => e.main.cash,
        mission: e => e.main.mission,
        speedoType: e => e.panelMenu.settings.config.find(e => e.key === `speedoType`).value,
        hearts: e => e.main.hearts,
        giftsReceived: e => e.main.giftsReceived,
        wheelCounterNumber: e => e.main.wheelCounterNumber,
        theme: function(e) {
          return yu[e.panelMenu.settings.config.find(e => e.key === `capture-hud`).value]
        },
        isSpeedoActive() {
          return this.showHud && this.inVehicle && this.speedoTypeValue !== z.Disabled && this.showSpeedo && !this.iphone && !this
            .showRadio
        },
        isDragyActive() {
          return this.showHud && !this.iphone && this.showDragy
        },
        timezone: e => e.main.timezone,
        miniGamesIsPlaying: e => e.miniGames.isPlaying,
        isDead: e => e.main?.isDead
      }),
      ...re({
        photoUrl: `main/photoUrl`
      }),
      speedoTypeValue() {
        return vu[i.speedoType].list[this.speedoType]
      },
      formattedDate() {
        return this.date?.format && typeof this.date?.format == `function` ? this.date.format(`DD.MM.YYYY`) : `-`
      },
      flagName() {
        return this.server.includes(`DE`) && !this.server.includes(`DEVELOP`) ? `Germany` : this.server.includes(`PL`) ? `Poland` : this
          .server.includes(`BR`) ? `Brazil` : null
      },
      weatherTypeComputed() {
        if (!isNaN(this?.weather?.weatherType)) {
          let e = Number(this.weather.weatherType),
            t = Object.keys(this.$options.weatherMap);
          return t[e] || t[0]
        } else if (typeof this?.weather?.weatherType == `string`) return this?.weather?.weatherType.toUpperCase()
      },
      captTimer() {
        if (!this.capture) return 0;
        let e = Math.floor(this.capture.timer / 60),
          t = this.capture.timer - e * 60;
        return `${e<10?`0`+e:e}:${t<10?`0`+t:t}`
      }
    },
    methods: {
      initMoney() {
        this.moneyInited = !0
      },
      escapeString(e) {
        return e == null || typeof e != `string` ? e : e.replace(/&/g, `&amp;`).replace(/</g, `&lt;`).replace(/>/g, `&gt;`).replace(/"/g,
          `&quot;`).replace(/'/g, `&#39;`).replace(/\//g, `&#x2F;`).replace(/`/g, `&#x60;`).replace(/=/g, `&#x3D;`)
      },
      recalculateKeysPosition() {
        if (!this.showHud || !this.$refs.missionContainer || !this.$refs.keysContainer) return;
        let e = this.windowHeight / 2 - this.$refs.keysContainer.clientHeight / 2,
          t = this.$refs.missionContainer.getBoundingClientRect().bottom;
        if (t > e) {
          this.keysPosition = `calc(${t}px + ${this.calculateToVh(1080,30)}vh)`;
          return
        }
        this.keysPosition = `${e}px`
      },
      getDefenderLogo() {
        return this.capture ? this.capture.isFamily && this.capture.team1.id == -1 ?
          `/cdn/cdn.majestic-files.net/public/master/static/img/ipad/apps/organizations/family.svg` : this.capture.isFamily ?
          `${this.cdnUserUploads}${this.capture.team1.url}` ||
          `/cdn/cdn.majestic-files.net/public/master/static/img/ipad/apps/organizations/family.svg` :
          `${this.cdn}/img/main/hud/gangs/${this.fractionConfig[this.capture.team1.id]}.svg` : ``
      },
      getAttackerLogo() {
        return this.capture ? this.capture.isFamily ? `${this.cdnUserUploads}${this.capture.team2.url}` ||
          `/cdn/cdn.majestic-files.net/public/master/static/img/ipad/apps/organizations/family.svg` :
          `${this.cdn}/img/main/hud/gangs/${this.fractionConfig[this.capture.team2.id]}.svg` : ``
      },
      formatMessageMoney(e) {
        return !e || e === `null` ? `` : e.replace(/\$(\d+)/gm, (e, t) => `$${new Intl.NumberFormat(`en-EN`).format(t).replace(/,/g,` `)}`)
      },
      prepareMessageText(e) {
        if (!e) return ``;
        let t = this.formatMessageMoney(e);
        return t = t.replace(/(?:\r\n|\r|\n)/g, `<br />`).replace(/\[br\]/g, `<br />`), this.unescapeString(this.unescapeString(t))
      }
    },
    watch: {
      showPressButton(e) {
        if (!this.$refs.blotter || !e) return;
        let t = this.$refs.blotter.blotter.texts[0];
        t.value = e, this.$refs.blotter.blotter.needsUpdate = !0
      },
      cash(e, t) {
        this.moneyClasses = {
          ...this.moneyClasses,
          cash: e - t > 0 ? `positive` : `negative`
        }, bu = setTimeout(() => this.moneyClasses.cash = ``, this.$options.MONEY_ANIMATION)
      },
      "bank.amount"(e, t) {
        this.moneyClasses = {
          ...this.moneyClasses,
          bank: e - t > 0 ? `positive` : `negative`
        }, xu = setTimeout(() => this.moneyClasses.bank = ``, this.$options.MONEY_ANIMATION)
      },
      showHud(e) {
        e && this.$nextTick(() => {
          this.recalculateKeysPosition()
        })
      },
      mission() {
        this.$nextTick(() => {
          this.recalculateKeysPosition()
        })
      },
      windowHeight() {
        this.$nextTick(() => {
          this.recalculateKeysPosition()
        })
      },
      ammo() {
        setTimeout(this.recalculateKeysPosition, 500)
      },
      wantedLevel() {
        setTimeout(this.recalculateKeysPosition, 500)
      }
    }
  },
  Cu = {
    class: `chat-container`
  },
  wu = {
    key: 0,
    class: `logotype`
  },
  Tu = [`src`],
  Eu = {
    key: 0,
    class: `disclaimer full-width full-height column-block`
  },
  Du = [`src`],
  Ou = {
    class: `disclaimer__title`
  },
  ku = {
    class: `disclaimer__text`
  },
  Au = {
    key: 0,
    class: `row-block`
  },
  ju = [`src`],
  Mu = {
    class: `text-container`
  },
  Nu = {
    key: 1,
    class: `column-block full-width full-height notification`
  },
  Pu = {
    class: `header`
  },
  Fu = [`src`],
  Iu = {
    class: `info`
  },
  Lu = {
    class: `title`
  },
  Ru = [`src`],
  zu = {
    class: `subtitle`
  },
  Bu = {
    class: `body`
  },
  Vu = {
    key: 0,
    class: `body-cam`
  },
  Hu = {
    class: `body-cam__content`
  },
  Uu = {
    class: `body-cam__content-title`
  },
  Wu = [`innerHTML`],
  Gu = {
    class: `body-cam__content-value`
  },
  Ku = {
    key: 1,
    class: `body-cam`
  },
  qu = {
    class: `body-cam__content`
  },
  Ju = {
    class: `body-cam__content-title`
  },
  Yu = [`innerHTML`],
  Xu = {
    class: `body-cam__content-value`
  },
  Zu = {
    key: 0,
    class: `body-cam__circle`
  },
  Qu = {
    key: 2,
    class: `fireman column-block`
  },
  $u = {
    class: `progress column-block full-width`
  },
  ed = {
    class: `progress-header row-block full-width justify-between`
  },
  td = {
    class: `progress-header__title`
  },
  nd = {
    class: `progress-header__title`
  },
  rd = {
    class: `progress-line full-width`
  },
  id = {
    class: `progress column-block full-width`
  },
  ad = {
    class: `progress-header row-block full-width justify-between`
  },
  od = {
    class: `progress-header__title`
  },
  sd = {
    class: `progress-header__title`
  },
  cd = {
    class: `progress-line full-width`
  },
  ld = {
    class: `online column-block align-end`
  },
  ud = {
    key: 0,
    class: `online__logo row-block`
  },
  dd = {
    key: 0,
    class: `report-info align-center justify-end row-block`
  },
  fd = {
    class: `report-info-container row-block align-center justify-center`
  },
  pd = {
    class: `report-info__title`
  },
  md = {
    class: `reports-amount`
  },
  hd = {
    class: `report-info-container row-block align-center justify-center`
  },
  gd = {
    class: `report-info__title`
  },
  _d = {
    class: `reports-amount`
  },
  vd = [`src`],
  yd = {
    key: 1,
    class: `server-info row-block align-center`
  },
  bd = {
    class: `online-text row-block align-center`
  },
  xd = {
    class: `online-text__text`
  },
  Sd = [`src`],
  Cd = {
    class: `server-id__text`
  },
  wd = {
    key: 2,
    class: `player-id`
  },
  Td = {
    class: `player-id__text-1`
  },
  Ed = {
    class: `player-id__text-2`
  },
  Dd = {
    key: 0,
    class: `bullets-block row-block align-center`
  },
  Od = {
    class: `bullets-block__text`
  },
  kd = {
    key: 0
  },
  Ad = [`src`],
  jd = {
    key: 0,
    class: `wanted row-block`
  },
  Md = {
    class: `status-container`
  },
  Nd = {
    class: `errors row-block`
  },
  Pd = {
    class: `column-block align-center error`
  },
  Fd = [`src`],
  Id = {
    class: `error__title`
  },
  Ld = {
    class: `info-container column-block`
  },
  Rd = {
    class: `weather row-block full-width`
  },
  zd = {
    class: `weather__text-temperature`
  },
  Bd = [`src`],
  Vd = {
    class: `weather__text-name`
  },
  Hd = {
    class: `row-block align-center`
  },
  Ud = {
    class: `time-container`
  },
  Wd = {
    class: `main-time`
  },
  Gd = {
    class: `main-time__text-hours`
  },
  Kd = {
    class: `main-time__text-date`
  },
  qd = {
    class: `time-container__text-weekday`
  },
  Jd = {
    class: `voice`
  },
  Yd = {
    class: `voice-icon-wrapper`
  },
  Xd = [`src`],
  Zd = [`src`],
  Qd = [`src`],
  $d = {
    key: `default`,
    class: `territory-war default column-block`
  },
  ef = {
    class: `war-container row-block`
  },
  tf = {
    class: `main-info full-height row-block`
  },
  nf = [`src`],
  rf = {
    class: `main-counter justify-between align-center row-block`
  },
  af = {
    class: `main-counter__text-timer`
  },
  of = [`src`],
  sf = {
    class: `progress-info row-block`
  },
  cf = {
    class: `war-info justify-between`
  },
  lf = {
    class: `war-status`
  },
  uf = {
    key: `light`,
    class: `territory-war-light column-block align-center`
  },
  df = {
    class: `row-block`
  },
  ff = {
    class: `count`
  },
  pf = {
    class: `timer`
  },
  mf = {
    class: `war-status`
  },
  hf = {
    key: `dark`,
    class: `territory-war-dark column-block align-center`
  },
  gf = {
    class: `row-block`
  },
  _f = {
    class: `count`
  },
  vf = {
    class: `timer`
  },
  yf = {
    class: `war-status`
  },
  bf = {
    key: 4,
    class: `notifications-list column-block align-end`
  },
  xf = {
    class: `press-letter row-block align-center`
  },
  Sf = {
    class: `press-letter__text`
  },
  Cf = {
    class: `press-letter__text`
  },
  wf = {
    key: 5,
    class: `press-button-wrapper align-end justify-center full-height full-width`
  },
  Tf = {
    key: 6,
    class: `radio column-block`
  },
  Ef = {
    class: `radio-item align-center`
  },
  Df = {
    class: `radio-item__text-login`
  },
  Of = {
    class: `radio-item__text-id`
  },
  kf = {
    class: `compass-wrapper`
  },
  Af = {
    key: 0,
    class: `skip-intro row-block align-center`
  },
  jf = {
    key: 0,
    class: `dragy column-block`
  };

function Mf(e, t, r, i, a, o) {
  let c = g(`Chat`),
    l = g(`Photo`),
    u = g(`new-notify`),
    d = g(`ClickIntro`),
    f = g(`Keys`),
    p = g(`BindValue`),
    m = g(`Hint`),
    h = g(`WheelCounter`),
    _ = g(`WnNotify`),
    v = g(`SVGComponent`),
    ee = g(`ValidatedHTML`),
    te = g(`Calls`),
    y = g(`HoldButtons`),
    b = g(`timebars`),
    ne = g(`speedometer`),
    x = g(`kill-list`),
    re = g(`competition`),
    ie = g(`CompetitionBR`),
    S = g(`LotteryTickets`),
    ae = g(`MajesticDrops`),
    oe = g(`School-event`),
    w = g(`Gift`),
    se = g(`timer`),
    T = g(`mission`),
    E = g(`Safezone`),
    ce = g(`Statuses`),
    k = g(`MoneyComponent`),
    le = g(`notification-bottom`),
    M = g(`Demorgan`),
    ue = g(`arest`),
    de = g(`disposable`),
    pe = g(`captcha`),
    P = g(`compass`),
    he = g(`Hearts`),
    ge = g(`ModalTime`),
    L = g(`draw-text`),
    R = g(`Dragy`),
    z = g(`trade-propose`);
  return s(), W(`div`, {
    class: O([`main-cover full-width full-height`, {
      hidden: e.hotkeysValue === 3 || e.cameraOpened
    }])
  }, [I(`div`, Cu, [C(c)]), C(l), C(n, {
    name: `local-fade`,
    appear: ``
  }, {
    default: H(() => [e.newNotifications.length > 0 ? (s(), F(u, {
      key: 0,
      newNotifications: e.newNotifications
    }, null, 8, [`newNotifications`])) : A(``, !0)]),
    _: 1
  }), e.isPlayingMinigame ? A(``, !0) : (s(), W(N, {
    key: 0
  }, [C(n, {
    appear: ``,
    name: `logotype`
  }, {
    default: H(() => [e.showIntroLogo ? (s(), W(`div`, wu, [I(`img`, {
      src: `${e.cdn}/img/main/hud/majestic.svg`,
      alt: ``
    }, null, 8, Tu)])) : A(``, !0)]),
    _: 1
  }), C(n, {
    appear: ``,
    name: `local-fade`
  }, {
    default: H(() => [e.showClickIntro ? (s(), F(d, {
      key: 0
    })) : A(``, !0)]),
    _: 1
  }), C(n, {
    appear: ``,
    name: `local-fade`
  }, {
    default: H(() => [e.showDisclaimer ? (s(), W(`div`, Eu, [I(`img`, {
      class: `disclaimer__logo`,
      src: `${e.cdn}/img/main/hud/majestic.svg`,
      alt: ``
    }, null, 8, Du), I(`span`, Ou, j(e.$t(`cef.disclaimer.title`)), 1), I(`span`, ku, j(e.$t(
      `cef.disclaimer.text`)), 1), t[0] ||= I(`div`, {
      class: `disclaimer__progress-wrapper`
    }, [I(`div`, {
      class: `disclaimer__progress-value`
    })], -1)])) : A(``, !0)]),
    _: 1
  }), C(f), e.showHud && !e.isDead ? (s(), W(`div`, {
    key: 0,
    ref: `keysContainer`,
    class: O([`keys-block-main`, {
      hidden: !e.showHotkeys || e.hotkeysValue > 0
    }])
  }, [(s(!0), W(N, null, D(e.keys, (t, n) => (s(), F(p, {
    key: `${t.value}-${n}`,
    bind: t.keyId,
    class: O({
      active: t.active
    })
  }, {
    title: H(() => [I(`p`, null, j(t.title ? t.title : e.$t(`cef.main.hud.keys.${t.meaning}`)), 1)]),
    _: 2
  }, 1032, [`bind`, `class`]))), 128))], 2)) : A(``, !0), e.hint && !e.isDead ? (s(), F(n, {
    key: 1,
    name: `local-fade`,
    appear: ``
  }, {
    default: H(() => [C(m)]),
    _: 1
  })) : A(``, !0), C(n, {
    name: `local-fade`,
    appear: ``
  }, {
    default: H(() => [e.wheelCounterNumber ? (s(), F(h, {
      key: 0,
      class: `wheel-counter`,
      wheelCounterNumber: e.wheelCounterNumber
    }, null, 8, [`wheelCounterNumber`])) : A(``, !0)]),
    _: 1
  }), e.showHud ? (s(), W(`div`, {
    key: 2,
    class: `notifications-container column-block`,
    style: q({
      bottom: `${e.mapHeight}px`,
      left: `${e.leftIndent}px`,
      "max-width": `${e.notificationWidth}px`,
      "min-width": `${e.notificationWidth}px`
    })
  }, [C(_), C(me, {
    name: `list-complete`,
    key: `map`,
    tag: `div`,
    appear: ``,
    class: `map-notifications`
  }, {
    default: H(() => [(s(!0), W(N, null, D(e.mapNotifications, (n, r) => (s(), W(`div`, {
      class: O([`map-notification list-complete-item align-center`, n.small ? `small` : `big`]),
      style: q({
        "max-width": `${e.notificationWidth}px`,
        "min-width": `${e.notificationWidth}px`
      }),
      key: `${r}-${n.type}`
    }, [n.small ? (s(), W(`div`, Au, [e.$options.svgIcons[n.type] ? (s(), W(`img`, {
      key: 0,
      src: `${e.cdn}/img/main/hud/notifications/bottom/${n.type}.svg`,
      class: `map-notification__icon`,
      alt: ``
    }, null, 8, ju)) : (s(), W(`div`, {
      key: 1,
      style: q({
        "--svg-color": n.iconColor
      }),
      class: `icon-container`
    }, [C(v, {
      path: `icons/main/hud/map-notifications/${n.type}.svg`,
      class: `map-notification__icon`
    }, null, 8, [`path`])], 4)), I(`div`, Mu, [(s(!0), W(N, null, D(e.getConvertedMessage(n
      .message), e => (s(), W(`span`, {
      class: `map-notification__text`,
      style: q({
        color: e.color
      })
    }, j(e.text), 5))), 256))])])) : (s(), W(`div`, Nu, [I(`div`, Pu, [I(`img`, {
      class: `logo`,
      src: n.localIcon ? `${e.cdn}/img/main/hud/notification_icons/${n.localIcon}.png` : n
        .icon,
      alt: ``
    }, null, 8, Fu), I(`div`, Iu, [I(`div`, Lu, [I(`span`, null, j(n.title), 1), I(`img`, {
      class: `icon`,
      src: `${e.cdn}/img/main/hud/notifications/map/message.png`,
      alt: `icon`
    }, null, 8, Ru)]), I(`div`, zu, j(n.subtitle), 1)])]), t[1] ||= I(`div`, {
      class: `line`
    }, null, -1), I(`div`, Bu, [I(`div`, null, [(s(!0), W(N, null, D(e.getConvertedMessage(n
      .message), t => (s(), F(ee, {
      class: `main-text`,
      style: q({
        color: t.color
      }),
      tag: `span`,
      data: e.prepareMessageText(t.text),
      params: {
        ALLOWED_TAGS: [`br`],
        ALLOWED_ATTR: []
      }
    }, null, 8, [`style`, `data`]))), 256))]), I(`span`, {
      class: O([`description`, {
        "from-player": n.fromPlayer
      }])
    }, j(n.description), 3)])]))], 6))), 128))]),
    _: 1
  }), C(te), e.speedRadar && !e.isDead ? (s(), W(`div`, Vu, [C(v, {
    path: `icons/main/hud/speedRadar.svg`,
    class: `body-cam__picture`
  }), I(`div`, Hu, [I(`span`, Uu, j(e.speedRadar.title), 1), I(`span`, {
    class: `body-cam__content-subtitle`,
    innerHTML: e.$DOMPurify.sanitize(e.speedRadar.model)
  }, null, 8, Wu), I(`span`, Gu, j(e.$t(`cef.main.hud.body-cam.speed`, {
    speed: e.speedRadar.speed
  })), 1)])])) : A(``, !0), e.recording && !e.isDead ? (s(), W(`div`, Ku, [C(v, {
    path: `icons/main/hud/camera.svg`,
    class: `body-cam__picture`
  }), I(`div`, qu, [I(`span`, Ju, j(e.recording.title), 1), I(`span`, {
    class: `body-cam__content-subtitle`,
    innerHTML: e.$DOMPurify.sanitize(e.recording.startDate)
  }, null, 8, Yu), I(`span`, Xu, j(e.$t(`cef.main.hud.body-cam.time`, {
    time: e.recording.time
  })), 1)]), e.recording.isStart ? (s(), W(`div`, Zu)) : A(``, !0)])) : A(``, !0), e.fireman && !e.isDead ? (s(), W(`div`,
    Qu, [I(`div`, $u, [I(`div`, ed, [I(`span`, td, j(e.$t(`cef.main.hud.extinguisher-volume`)), 1), I(`span`, nd, j(e
      .fireman.extinguisherVolume) + `%`, 1)]), I(`div`, rd, [I(`div`, {
      class: `progress-value extinguisher`,
      style: q({
        width: `${e.fireman.extinguisherVolume}%`
      })
    }, null, 4)])]), I(`div`, id, [I(`div`, ad, [I(`span`, od, j(e.$t(`cef.main.hud.water-tank`)), 1), I(`span`, sd,
      j(e.fireman.waterTank) + `%`, 1)]), I(`div`, cd, [I(`div`, {
      class: `progress-value water`,
      style: q({
        width: `${e.fireman.waterTank}%`
      })
    }, null, 4)])])])) : A(``, !0)], 4)) : A(``, !0)], 64)), I(`div`, {
    class: O([`timebars-with-speedo column-block`, [`speedo-${e.speedoType}`, {
      "speedo-active": e.isSpeedoActive
    }]])
  }, [C(y), C(b, {
    class: O({
      "speedo-active": e.isSpeedoActive
    })
  }, null, 8, [`class`]), C(ne, {
    isActive: e.isSpeedoActive
  }, null, 8, [`isActive`])], 2), (e.showLogo || e.showOnline || e.showPlayerid) && e.showHud && e.settingsHud ? (s(), W(N, {
    key: 1
  }, [t[3] ||= I(`div`, {
    class: `hud-shadow`
  }, null, -1), I(`div`, ld, [e.showLogo ? (s(), W(`div`, ud, [e.admin > 1 && !e.isPlayingMinigame ? (s(), W(`div`, dd, [I(
    `div`, fd, [I(`div`, pd, j(e.$t(`cef.main.hud.reports`)) + `:`, 1), I(`div`, md, j(e.countDefaultReports),
      1)]), I(`div`, hd, [I(`div`, gd, j(e.$t(`cef.main.hud.moderations`)) + `:`, 1), I(`div`, _d, j(e
    .countModerationReports), 1)])])) : A(``, !0), I(`img`, {
    src: `${e.cdn}/img/main/hud/logotype.svg`,
    alt: ``,
    class: `online__logo__picture`
  }, null, 8, vd)])) : A(``, !0), e.showOnline ? (s(), W(`div`, yd, [I(`div`, bd, [t[2] ||= I(`span`, {
    class: `online-text__title`
  }, `Online:`, -1), I(`span`, xd, j(e.onlineCount), 1)]), I(`div`, {
    class: O([`server-id align-center row-block`, {
      "no-flag": !e.flagName
    }])
  }, [e.flagName ? (s(), W(`img`, {
    key: 0,
    class: `server-id__picture`,
    src: `${e.cdn}/img/global/flags/${e.flagName}.svg`,
    alt: ``
  }, null, 8, Sd)) : e.server && !e.server.toLowerCase().includes(`test`) ? (s(), F(v, {
    key: 1,
    class: `server-id__picture`,
    path: `${e.cdn}/icons/servers/${e.server.toLowerCase()}.svg`
  }, null, 8, [`path`])) : A(``, !0), I(`span`, Cd, j(e.serverName), 1)], 2)])) : A(``, !0), e.showPlayerid ? (s(), W(`div`,
    wd, [I(`span`, Td, `ID: ` + j(e.playerId) + ` |`, 1), I(`span`, Ed, `#` + j(e.accountId), 1)])) : A(``, !0), C(n, {
    name: `local-fade`,
    appear: ``
  }, {
    default: H(() => [e.ammo === null ? A(``, !0) : (s(), W(`div`, Dd, [I(`div`, Od, [e.clip != null && e.clip >= 0 ? (
    s(), W(`span`, kd, j(e.clip), 1)) : A(``, !0), I(`span`, null, [e.clip != null && e.clip >= 0 ? (s(),
      W(N, {
        key: 0
      }, [K(`/`)], 64)) : A(``, !0), K(` ` + j(e.ammo), 1)])]), I(`img`, {
      src: `${e.cdn}/img/main/hud/bullets.svg`,
      class: `bullets-block__picture`,
      alt: ``
    }, null, 8, Ad)]))]),
    _: 1
  }), C(n, {
    name: `local-fade`,
    appear: ``
  }, {
    default: H(() => [e.wantedLevel ? (s(), W(`div`, jd, [(s(), W(N, null, D([5, 4, 3, 2, 1], t => C(v, {
      path: `icons/main/hud/star.svg`,
      class: O([{
        active: e.wantedLevel >= t
      }, `wanted-star`])
    }, null, 8, [`class`])), 64))])) : A(``, !0)]),
    _: 1
  }), C(n, {
    name: `local-fade`,
    appear: ``
  }, {
    default: H(() => [C(x)]),
    _: 1
  }), e.showHud && !e.isPlayingMinigame ? (s(), W(`div`, {
    key: 3,
    ref: `missionContainer`,
    class: O([`missions-container align-end column-block`, {
      hidden: e.hotkeysValue === 2
    }])
  }, [C(re), C(ie), C(S), C(ae), C(oe), C(n, {
    name: `local-fade`,
    appear: ``
  }, {
    default: H(() => [e.giftsReceived > 0 ? (s(), F(w, {
      key: 0,
      giftsReceived: e.giftsReceived
    }, null, 8, [`giftsReceived`])) : A(``, !0)]),
    _: 1
  }), C(se), C(T)], 2)) : A(``, !0)])], 64)) : A(``, !0), ve(C(E, null, null, 512), [
    [fe, e.showHud]
  ]), ve(I(`div`, {
    style: q({
      "margin-left": `${e.mapWidth}px`
    }),
    class: O([{
      "is-playing-minigames": e.isPlayingMinigame
    }, `user-container column-block`])
  }, [I(`div`, Md, [C(ce)]), I(`div`, Nd, [(s(!0), W(N, null, D(e.errors, t => (s(), W(`div`, Pd, [I(`img`, {
    class: `error__picture`,
    src: `${e.cdn}/img/main/hud/errors/${t.img}.svg`,
    alt: ``
  }, null, 8, Fd), I(`span`, Id, j(t.title), 1)]))), 256))]), I(`div`, Ld, [I(`div`, Rd, [I(`span`, zd, j(e.weather.temperature
    .toFixed(1) > 0 ? `+` : ``) + ` ` + j(e.weather.temperature.toFixed(1)), 1), I(`img`, {
    class: `weather__picture`,
    src: `${e.cdn}/img/main/hud/weather/${e.$options?.weatherMap[e.weatherTypeComputed][e.weather?.dayType]}.svg`,
    alt: ``
  }, null, 8, Bd), I(`span`, Vd, j(e.$t(`cef.main.hud.weather.${e.weatherTypeComputed}`)), 1)]), I(`div`, Hd, [I(`div`, Ud,
      [I(`div`, Wd, [I(`div`, Gd, j(e.time), 1), I(`div`, Kd, j(e.formattedDate), 1)]), I(`div`, qd, j(e.weekday), 1)]),
    I(`div`, Jd, [I(`div`, Yd, [e.talking ? (s(), W(`img`, {
      key: 0,
      src: `${e.cdn}/img/main/hud/${e.talkingImg}.svg`,
      alt: ``
    }, null, 8, Xd)) : e.muteStatus ? (s(), W(`img`, {
      key: 1,
      src: `${e.cdn}/img/main/hud/microphone-mute.svg`,
      alt: ``
    }, null, 8, Zd)) : A(``, !0)]), e.speakingLanguage && e.speakingLanguage != `en` ? (s(), W(`img`, {
      key: 0,
      class: `voice-icon`,
      src: e.$_getImage(`icons/languages/${e.speakingLanguage}.svg`),
      alt: ``
    }, null, 8, Qd)) : A(``, !0)])
  ])]), C(k, {
    "show-rule": e.showHud && e.settingsHud,
    moneyClasses: e.moneyClasses,
    moneyAnimationTime: e.$options.MONEY_ANIMATION,
    moneyInited: e.moneyInited,
    onInit: e.initMoney
  }, null, 8, [`show-rule`, `moneyClasses`, `moneyAnimationTime`, `moneyInited`, `onInit`])], 6), [
    [fe, e.showHud && e.settingsHud && !e.isDead]
  ]), C(n, {
    appear: ``,
    name: `local-fade`,
    mode: `out-in`
  }, {
    default: H(() => [e.capture && e.showHud ? (s(), W(N, {
      key: 0
    }, [e.theme === `default` ? (s(), W(`div`, $d, [I(`div`, ef, [I(`div`, tf, [I(`img`, {
      src: e.getDefenderLogo(),
      class: `main-info__picture-gangLogo`,
      alt: ``
    }, null, 8, nf), I(`div`, rf, [I(`div`, {
      class: O([`main-counter__text-kills`, e.fractionConfig[e.capture.team1.id]])
    }, j(e.capture.team1.count), 3), I(`div`, af, j(e.captTimer), 1), I(`div`, {
      class: O([`main-counter__text-kills`, e.fractionConfig[e.capture.team2.id]])
    }, j(e.capture.team2.count), 3)]), I(`img`, {
      src: e.getAttackerLogo(),
      class: `main-info__picture-gangLogo`,
      alt: ``
    }, null, 8, of), I(`div`, sf, [I(`div`, {
      class: O([`gang-progress full-height`, e.fractionConfig[e.capture.team1.id]]),
      style: q({
        width: `${e.capture.team1.percent}%`
      })
    }, null, 6), I(`div`, {
      class: O([`gang-progress full-height`, e.fractionConfig[e.capture.team2.id]]),
      style: q({
        width: `${e.capture.team2.percent}%`
      })
    }, null, 6)])])]), I(`div`, cf, [e.capture.team1.status === `attacker` ? (s(), F(v, {
      key: 0,
      class: O(e.fractionConfig[e.capture.isFamily ? 0 : e.capture.team1.id]),
      path: `icons/main/hud/wars/attacker.svg`,
      style: q({
        fill: `#${e.capture.team1.color}`
      })
    }, null, 8, [`class`, `style`])) : e.capture.team1.status === `defender` ? (s(), F(v, {
      key: 1,
      class: O(e.fractionConfig[e.capture.isFamily ? 0 : e.capture.team1.id]),
      path: `icons/main/hud/wars/defender.svg`,
      style: q({
        fill: `#${e.capture.team1.color}`
      })
    }, null, 8, [`class`, `style`])) : A(``, !0), I(`span`, lf, j(e.$t(
      `cef.main.hud.capture.${e.capture.stageType||`war`}`)), 1), e.capture.team2.status === `attacker` ? (
    s(), F(v, {
        key: 2,
        class: O(e.fractionConfig[e.capture.isFamily ? 0 : e.capture.team2.id]),
        path: `icons/main/hud/wars/attacker.svg`,
        style: q({
          fill: `#${e.capture.team2.color}`
        })
      }, null, 8, [`class`, `style`])) : e.capture.team2.status === `defender` ? (s(), F(v, {
      key: 3,
      class: O(e.fractionConfig[e.capture.isFamily ? 0 : e.capture.team2.id]),
      path: `icons/main/hud/wars/defender.svg`,
      style: q({
        fill: `#${e.capture.team2.color}`
      })
    }, null, 8, [`class`, `style`])) : A(``, !0)])])) : e.theme === `light` ? (s(), W(`div`, uf, [I(`div`, df, [I(
      `div`, {
        class: O([`first-team`, `${e.$options.teams.types[e.capture.team1.id]}-light`])
      }, j(e.capture.team1.title ? e.capture.team1.title : e.$options.teams.shortNames[e.capture.team1.id]),
      3), I(`div`, ff, j(e.capture.team1.count) + ` - ` + j(e.capture.team2.count), 1), I(`div`, {
        class: O([`second-team`, `${e.$options.teams.types[e.capture.team2.id]}-light`])
      }, j(e.capture.team2.title ? e.capture.team2.title : e.$options.teams.shortNames[e.capture.team2.id]),
      3)]), I(`div`, pf, j(e.captTimer), 1), I(`span`, mf, j(e.$t(
      `cef.main.hud.capture.${e.capture.stageType||`war`}`)), 1)])) : (s(), W(`div`, hf, [I(`div`, gf, [I(`div`, {
        class: O([`first-team`, `${e.$options.teams.types[e.capture.team1.id]}-dark`])
      }, j(e.capture.team1.title ? e.capture.team1.title : e.$options.teams.shortNames[e.capture.team1.id]),
      3), I(`div`, _f, j(e.capture.team1.count) + ` - ` + j(e.capture.team2.count), 1), I(`div`, {
        class: O([`second-team`, `${e.$options.teams.types[e.capture.team2.id]}-dark`])
      }, j(e.capture.team2.title ? e.capture.team2.title : e.$options.teams.shortNames[e.capture.team2.id]),
      3)]), I(`div`, vf, j(e.captTimer), 1), I(`span`, yf, j(e.$t(
      `cef.main.hud.capture.${e.capture.stageType||`war`}`)), 1)]))], 64)) : A(``, !0)]),
    _: 1
  }), C(me, {
    name: `bottom-notification-list`,
    tag: `div`,
    appear: ``,
    class: `notifications-bottom`
  }, {
    default: H(() => [(s(!0), W(N, null, D(e.notifications, e => (s(), F(le, {
      data: e,
      key: `notification-${e.id}`,
      class: `bottom-notification-list-item`
    }, null, 8, [`data`]))), 128))]),
    _: 1
  }), e.showHud ? (s(), F(M, {
    key: 2
  })) : A(``, !0), e.showHud ? (s(), F(ue, {
    key: 3
  })) : A(``, !0), e.askPressLetter ? (s(), W(`div`, bf, [C(n, {
    appear: ``,
    name: `local-fade`
  }, {
    default: H(() => [I(`div`, xf, [I(`span`, Sf, j(e.$t(`cef.main.hud.press`)), 1), t[4] ||= I(`div`, {
      class: `press-letter-key`
    }, `Y`, -1), I(`span`, Cf, j(e.$t(`cef.main.hud.to-accept`)), 1)])]),
    _: 1
  }), C(de)])) : A(``, !0), e.showPressButton ? (s(), W(`div`, wf, [I(`div`, {
    class: O([e.pressButtonStatus ? `fade-${e.pressButtonStatus}-animation` : ``, `current-button`])
  }, [C(pe, {
    value: e.showPressButton
  }, null, 8, [`value`])], 2)])) : A(``, !0), e.showHud && e.radio ? (s(), W(`div`, Tf, [(s(!0), W(N, null, D(e.radio, e => (s(), W(
    `div`, Ef, [I(`div`, {
      class: O([`is-active`, {
        active: e.active
      }])
    }, null, 2), I(`span`, Df, j(e.login), 1), I(`span`, Of, `#` + j(e.id), 1)]))), 256))])) : A(``, !0), I(`div`, kf, [e.showHud && e
    .settingsCompass ? (s(), F(P, {
      key: 0,
      class: O({
        capture: e.capture,
        miniGamesIsPlaying: e.miniGamesIsPlaying
      })
    }, null, 8, [`class`])) : A(``, !0), C(n, {
      name: `local-fade`,
      appear: ``
    }, {
      default: H(() => [(e.hearts, s(), F(he, {
        key: 0
      }))]),
      _: 1
    }), C(n, {
      name: `local-fade`,
      appear: ``
    }, {
      default: H(() => [C(ge, {
        class: O([`truckers-modal-time`, e.capture && e.showHud ? `truckers-modal-time_extra-space` : null])
      }, null, 8, [`class`])]),
      _: 1
    })
  ]), e.showHud && e.drawText?.show ? (s(), F(L, {
    key: 7,
    drawText: e.drawText
  }, null, 8, [`drawText`])) : A(``, !0), C(n, {
    appear: ``,
    name: `local-fade`
  }, {
    default: H(() => [e.showSkip ? (s(), W(`div`, Af, [I(`span`, null, j(e.$t(`cef.main.hud.press`)), 1), t[5] ||= I(`div`, {
      class: `button`
    }, `esc`, -1), I(`span`, null, j(e.$t(`cef.main.hud.skip-intro`)), 1)])) : A(``, !0)]),
    _: 1
  }), C(n, {
    appear: ``,
    name: `local-fade`
  }, {
    default: H(() => [e.isDragyActive && !e.testDriveDragy ? (s(), W(`div`, jf, [C(R)])) : A(``, !0)]),
    _: 1
  }), C(n, {
    appear: ``,
    name: `local-fade`
  }, {
    default: H(() => [e.tradePropose && e.tradePropose.text ? (s(), F(z, {
      key: 0
    })) : A(``, !0)]),
    _: 1
  })], 2)
}
var Nf = U(Su, [
    [`render`, Mf],
    [`__scopeId`, `data-v-4b31b661`]
  ]),
  Pf = U(G({
    __name: `BottomNotifications`,
    setup(e) {
      let t = T(),
        n = V(() => t.state.main.notifications);
      return (e, t) => (s(), F(me, {
        name: `bottom-notification-list`,
        class: `notifications-bottom`,
        tag: `div`,
        appear: ``
      }, {
        default: H(() => [(s(!0), W(N, null, D(n.value, e => (s(), F(vt, {
          data: e,
          key: `notification-${e.id}`,
          class: `bottom-notification-list-item`
        }, null, 8, [`data`]))), 128))]),
        _: 1
      }))
    }
  }), [
    [`__scopeId`, `data-v-7dc84ffb`]
  ]),
  Ff = U(G({
    __name: `index`,
    setup(e) {
      let t = T(),
        n = V(() => t.state.panelMenu.settings.config.find(e => e.key === `speedoType`).value),
        r = V(() => t.state.main.showHud),
        i = V(() => t.state.main.inVehicle),
        a = V(() => t.state.main.showSpeedo),
        o = V(() => t.state.iphone.show),
        c = V(() => t.state.radio.show),
        l = V(() => r.value && i.value && n.value !== `Disabled` && a.value && !o.value && !c.value);
      return (e, t) => (s(), W(`div`, {
        class: O([`right-bottom-panel`, [`speedo-${n.value}`, {
          "speedo-active": l.value
        }]])
      }, [C(He), r.value ? (s(), F(Ur, {
        key: 0
      })) : A(``, !0), C(_c, {
        class: O({
          "speedo-active": l.value
        })
      }, null, 8, [`class`]), C(Wl, {
        isActive: l.value
      }, null, 8, [`isActive`])], 2))
    }
  }), [
    [`__scopeId`, `data-v-26407a42`]
  ]),
  If = globalThis.isRussia ? ot : st,
  Lf = [`default`, `light`, `dark`],
  Rf, zf, Bf = {
    name: `hud`,
    mixins: [M, ct, Ne],
    iconsForKeys: S,
    MONEY_ANIMATION: 2e3,
    components: {
      BindValue: ke,
      captcha: pt,
      NotificationBottom: vt,
      Disposable: nn,
      NewNotify: un,
      NewsNotify: Nt,
      WnNotify: Yt,
      Hint: Mc,
      MoneyComponent: Dc,
      Keys: gn,
      Safezone: Lo,
      LotteryTickets: Io,
      Hearts: Cn,
      killList: hr,
      Demorgan: jr,
      arest: Ur,
      Mission: la,
      Photo: fa,
      HoldButtons: He,
      Timebars: _c,
      Chat: Qa,
      Dragy: iu,
      ClickIntro: uu,
      Competition: uo,
      CompetitionBR: _o,
      Timer: ns,
      SnowmanEvent: fs,
      Compass: Ss,
      DrawText: Es,
      TradePropose: Gs,
      ModalTime: Ce,
      Gift: bn,
      speedometer: Wl,
      Statuses: Wn,
      Calls: dr,
      ValidatedHTML: Ie,
      MajesticDrops: bo,
      SchoolEvent: ko,
      WheelTimer: ri,
      WheelCounter: _u
    },
    created() {
      let e = () => {
        setTimeout(() => {
          let t = new Date().toLocaleString(`en-US`, {
              timeZone: this.timezone
            }),
            n = this.$dayjs(t).locale(E.value);
          this.$store.commit(`main/setTime`, {
            date: n,
            time: n.format(`HH:mm`),
            weekday: n.format(`dddd`),
            shortWeekDay: n.format(`dd`),
            monthDay: n.format(`DD`),
            year: n.format(`YYYY`)
          }), e()
        }, 1e3)
      };
      e()
    },
    mounted() {
      this.recalculateKeysPosition()
    },
    beforeUnmount() {
      clearTimeout(Rf), clearTimeout(zf)
    },
    data() {
      return {
        slide: `down`,
        lastReportsAmount: null,
        moneyInited: !1,
        moneyClasses: {
          cash: null,
          bank: null
        },
        keysPosition: 0,
        captcha: {
          scale: 50,
          direction: `forwards`,
          size: 80
        }
      }
    },
    teams: {
      types: [`empty`, `LSPD`, `EMS`, `SHPD`, `SANG`, `GOV`, `weazel`, `FIB`, `ballas`, `vagos`, `families`, `bloods`, `marabunta`,
        `cosa_nostra`, `russian_mafia`, `yakuza`, `mexican_cartel`, `lost_mc`, `angels`, `irish`
      ],
      shortNames: [`empty`, `LSPD`, `EMS`, `SHPD`, `SANG`, `GOV`, `WN`, `FIB`, `BLS`, `VGS`, `FAM`, `BLDS`, `MRBG`, `LCN`, `RM`, `YAK`,
        `MEX`, `LOST`, `AOD`, `IM`
      ]
    },
    svgIcons: {
      info: 1,
      warn: 1,
      success: 1,
      error: 1
    },
    weatherMap: {
      EXTRASUNNY: {
        day: `002-sunny`,
        night: `020-moon`
      },
      CLEAR: {
        day: `002-sunny`,
        night: `049-moon`
      },
      CLOUDS: {
        day: `016-cloudy`,
        night: `004-cloudy`
      },
      SMOG: {
        day: `016-cloudy`,
        night: `004-cloudy`
      },
      FOGGY: {
        day: `021-fog`,
        night: `004-cloudy`
      },
      OVERCAST: {
        day: `032-rainfall`,
        night: `036-night`
      },
      RAIN: {
        day: `032-rainfall`,
        night: `028-rainfall`
      },
      THUNDER: {
        day: `035-thunderstorm`,
        night: `031-thunderstorm`
      },
      CLEARING: {
        day: `032-rainfall`,
        night: `036-night`
      },
      NEUTRAL: {
        day: `032-rainfall`,
        night: `036-night`
      },
      SNOW: {
        day: `027-snow`,
        night: `027-snow`
      },
      BLIZZARD: {
        day: `014-blizzard`,
        night: `040-blizzard`
      },
      SNOWLIGHT: {
        day: `027-snow`,
        night: `027-snow`
      },
      XMAS: {
        day: `023-snowing`,
        night: `023-snowing`
      },
      HALLOWEEN: {
        day: `035-thunderstorm`,
        night: `031-thunderstorm`
      }
    },
    computed: {
      ...a({
        date: e => e.main.date,
        time: e => e.main.time,
        weekday: e => e.main.weekday,
        playerId: e => e.main.playerId,
        accountId: e => e.main.accountId,
        onlineCount: e => e.main.onlineCount,
        maxOnlineCount: e => e.main.maxOnlineCount,
        streetName: e => e.main.streetName,
        delay: e => e.main.speedoDelay,
        zoneName: e => e.main.zoneName,
        inVehicle: e => e.main.inVehicle,
        talking: e => e.main.talking,
        talkingImg: e => e.main.talkingImg,
        muteStatus: e => e.main.muteStatus,
        bank: e => e.bank.cardInfo,
        keys: e => e.main.keys,
        mapWidth: e => e.main.mapWidth,
        mapHeight: e => e.main.mapHeight,
        notificationWidth: e => e.main.notificationWidth,
        leftIndent: e => e.main.leftIndent,
        swidth: e => e.main.swidth,
        showHud: e => e.main.showHud,
        showSpeedo: e => e.main.showSpeedo,
        showLogo: e => e.main.showLogo,
        showOnline: e => e.main.showOnline,
        showPlayerid: e => e.main.showPlayerid,
        showIntroLogo: e => e.main.showIntroLogo,
        showPressButton: e => e.main.showPressButton,
        pressButtonStatus: e => e.main.pressButtonStatus,
        currentGPSSound: e => e.main.currentGPSSound,
        iphone: e => e.iphone.show,
        hotkeysValue: e => e.panelMenu.settings.config.find(e => e.key === `hotkeys`).value,
        showHotkeys: e => e.panelMenu.settings.config.find(e => e.key === `showHotkeys`)?.value,
        settingsHud: e => e.panelMenu.settings.config.find(e => e.key === `hud`).value,
        settingsCompass: e => e.panelMenu.settings.config.find(e => e.key === `compass`).value,
        drawText: e => e.main.drawText,
        wantedLevel: e => e.main.wantedLevel,
        gangs: e => e.main.gangs,
        ammo: e => e.main.ammo,
        clip: e => e.main.clip,
        capture: e => e.main.capture,
        fractionConfig: e => e.main.fractionConfig,
        notifications: e => e.main.notifications,
        newNotifications: e => e.main.newNotifications,
        demorgan: e => e.main.demorgan,
        errors: e => e.main.errors,
        server: e => e.main.server,
        serverName: e => e.main.serverName,
        radio: e => e.main.radio,
        showRadio: e => e.radio.show,
        askPressLetter: e => e.main.askPressLetter,
        mapNotifications: e => e.main.mapNotifications,
        showSkip: e => e.main.showSkip,
        speakingLanguage: e => e.main.speakingLanguage,
        statuses: e => e.main.statuses,
        weather: e => e.main.weather,
        showDragy: e => e.main.dragy.show,
        testDriveDragy: e => e.testDrive.show,
        online2023Hours: e => e.main.online2023Hours,
        admin: e => e.main.admin,
        countDefaultReports: e => e.panelMenu.report.countDefaultReports,
        countModerationReports: e => e.panelMenu.report.countModerationReports,
        recording: e => e.main.recording,
        speedRadar: e => e.main.speedRadar,
        isPlayingMinigame: e => e.miniGames.isPlaying,
        showClickIntro: e => e.main.showClickIntro,
        showDisclaimer: e => e.main.showDisclaimer,
        hint: e => e.main.hint,
        fireman: e => e.main.fireman,
        tradePropose: e => e.main.tradePropose,
        cameraOpened: e => e.iphone.cameraOpened,
        cash: e => e.main.cash,
        mission: e => e.main.mission,
        speedoType: e => e.panelMenu.settings.config.find(e => e.key === `speedoType`).value,
        hearts: e => e.main.hearts,
        giftsReceived: e => e.main.giftsReceived,
        wheelCounterNumber: e => e.main.wheelCounterNumber,
        theme: function(e) {
          return Lf[e.panelMenu.settings.config.find(e => e.key === `capture-hud`).value]
        },
        isSpeedoActive() {
          return this.showHud && this.inVehicle && this.speedoTypeValue !== z.Disabled && this.showSpeedo && !this.iphone && !this
            .showRadio
        },
        isDragyActive() {
          return this.showHud && !this.iphone && this.showDragy
        },
        timezone: e => e.main.timezone,
        miniGamesIsPlaying: e => e.miniGames.isPlaying,
        isDead: e => e.main?.isDead
      }),
      ...re({
        photoUrl: `main/photoUrl`
      }),
      speedoTypeValue() {
        return If[i.speedoType].list[this.speedoType]
      },
      formattedDate() {
        return this.date?.format && typeof this.date?.format == `function` ? this.date.format(`DD.MM.YYYY`) : `-`
      },
      flagName() {
        return this.server.includes(`DE`) && !this.server.includes(`DEVELOP`) ? `Germany` : this.server.includes(`PL`) ? `Poland` : this
          .server.includes(`BR`) ? `Brazil` : null
      },
      weatherTypeComputed() {
        if (!isNaN(this?.weather?.weatherType)) {
          let e = Number(this.weather.weatherType),
            t = Object.keys(this.$options.weatherMap);
          return t[e] || t[0]
        } else if (typeof this?.weather?.weatherType == `string`) return this?.weather?.weatherType.toUpperCase()
      },
      captTimer() {
        if (!this.capture) return 0;
        let e = Math.floor(this.capture.timer / 60),
          t = this.capture.timer - e * 60;
        return `${e<10?`0`+e:e}:${t<10?`0`+t:t}`
      }
    },
    methods: {
      initMoney() {
        this.moneyInited = !0
      },
      escapeString(e) {
        return e == null || typeof e != `string` ? e : e.replace(/&/g, `&amp;`).replace(/</g, `&lt;`).replace(/>/g, `&gt;`).replace(/"/g,
          `&quot;`).replace(/'/g, `&#39;`).replace(/\//g, `&#x2F;`).replace(/`/g, `&#x60;`).replace(/=/g, `&#x3D;`)
      },
      recalculateKeysPosition() {
        if (!this.showHud || !this.$refs.missionContainer || !this.$refs.keysContainer) return;
        let e = this.windowHeight / 2 - this.$refs.keysContainer.clientHeight / 2,
          t = this.$refs.missionContainer.getBoundingClientRect().bottom;
        if (t > e) {
          this.keysPosition = `calc(${t}px + ${this.calculateToVh(1080,30)}vh)`;
          return
        }
        this.keysPosition = `${e}px`
      },
      getDefenderLogo() {
        return this.capture ? this.capture.isFamily && this.capture.team1.id == -1 ?
          `/cdn/cdn.majestic-files.net/public/master/static/img/ipad/apps/organizations/family.svg` : this.capture.isFamily ?
          `${this.cdnUserUploads}${this.capture.team1.url}` ||
          `/cdn/cdn.majestic-files.net/public/master/static/img/ipad/apps/organizations/family.svg` :
          `${this.cdn}/img/main/hud/gangs/${this.fractionConfig[this.capture.team1.id]}.svg` : ``
      },
      getAttackerLogo() {
        return this.capture ? this.capture.isFamily ? `${this.cdnUserUploads}${this.capture.team2.url}` ||
          `/cdn/cdn.majestic-files.net/public/master/static/img/ipad/apps/organizations/family.svg` :
          `${this.cdn}/img/main/hud/gangs/${this.fractionConfig[this.capture.team2.id]}.svg` : ``
      },
      formatMessageMoney(e) {
        return !e || e === `null` ? `` : e.replace(/\$(\d+)/gm, (e, t) => `$${new Intl.NumberFormat(`en-EN`).format(t).replace(/,/g,` `)}`)
      },
      prepareMessageText(e) {
        if (!e) return ``;
        let t = this.formatMessageMoney(e);
        return t = t.replace(/(?:\r\n|\r|\n)/g, `<br />`).replace(/\[br\]/g, `<br />`), this.unescapeString(this.unescapeString(t))
      }
    },
    watch: {
      showPressButton(e) {
        if (!this.$refs.blotter || !e) return;
        let t = this.$refs.blotter.blotter.texts[0];
        t.value = e, this.$refs.blotter.blotter.needsUpdate = !0
      },
      cash(e, t) {
        this.moneyClasses = {
          ...this.moneyClasses,
          cash: e - t > 0 ? `positive` : `negative`
        }, Rf = setTimeout(() => this.moneyClasses.cash = ``, this.$options.MONEY_ANIMATION)
      },
      "bank.amount"(e, t) {
        this.moneyClasses = {
          ...this.moneyClasses,
          bank: e - t > 0 ? `positive` : `negative`
        }, zf = setTimeout(() => this.moneyClasses.bank = ``, this.$options.MONEY_ANIMATION)
      },
      showHud(e) {
        e && this.$nextTick(() => {
          this.recalculateKeysPosition()
        })
      },
      mission() {
        this.$nextTick(() => {
          this.recalculateKeysPosition()
        })
      },
      windowHeight() {
        this.$nextTick(() => {
          this.recalculateKeysPosition()
        })
      },
      ammo() {
        setTimeout(this.recalculateKeysPosition, 500)
      },
      wantedLevel() {
        setTimeout(this.recalculateKeysPosition, 500)
      }
    }
  },
  Vf = {
    class: `weather row-block full-width`
  },
  Hf = {
    class: `weather__text-temperature`
  },
  Uf = [`src`],
  Wf = {
    class: `weather__text-name`
  },
  Gf = U(G({
    __name: `Weather`,
    setup(e) {
      let {
        weatherMap: t
      } = Bf, {
        t: n
      } = x(), r = T(), i = V(() => r.state.main.weather), a = V(() => r.state.main.weather.dayType), o = V(() => {
        if (!isNaN(i.value.weatherType)) {
          let e = Number(i.value.weatherType),
            n = Object.keys(t);
          return n[e] || n[0]
        } else if (typeof i.value.weatherType == `string`) return i.value.weatherType.toUpperCase();
        return `CLEAR`
      }), c = V(() => {
        let e = i.value.temperature.toFixed(1);
        return `${e>0?`+`:``} ${e}`
      });
      return (e, r) => (s(), W(`div`, Vf, [I(`span`, Hf, j(c.value), 1), I(`img`, {
        class: `weather__picture`,
        src: `${P(L)}/img/main/hud/weather/${P(t)[o.value][a.value]}.svg`,
        alt: ``
      }, null, 8, Uf), I(`span`, Wf, j(P(n)(`cef.main.hud.weather.${o.value}`)), 1)]))
    }
  }), [
    [`__scopeId`, `data-v-c1f21f6d`]
  ]),
  $ = function(e) {
    return e.CASH = `cash`, e.BANK = `bank`, e
  }($ || {}),
  Kf = G({
    __name: `Money`,
    setup(e) {
      let {
        MONEY_ANIMATION: t
      } = Bf, n = B(!1), i = B({
        [$.CASH]: null,
        [$.BANK]: null
      }), a = {
        [$.CASH]: null,
        [$.BANK]: null
      }, o = T(), c = V(() => o.state.main.cash), l = V(() => o.state.bank.cardInfo.amount), u = V(() => o.state.main.showHud), d = V(
      () => !!o.state.panelMenu.settings.config.find(e => e.key === `hud`).value), f = () => n.value = !0, p = (e, n, r) => {
        i.value = {
          ...i.value,
          [e]: n - r > 0 ? `positive` : `negative`
        }, a[e] = setTimeout(() => {
          i.value[e] = ``
        }, t)
      };
      return r(c, (e, t) => p($.CASH, e, t)), r(l, (e, t) => p($.BANK, e, t)), ne(() => {
        a[$.CASH] !== null && clearTimeout(a[$.CASH]), a[$.BANK] !== null && clearTimeout(a[$.BANK])
      }), (e, r) => (s(), F(Dc, {
        "show-rule": u.value && d.value,
        moneyClasses: i.value,
        moneyAnimationTime: P(t),
        moneyInited: n.value,
        onInit: f,
        iconsPath: `img/main/russia/hud/`,
        currency: `RUB`,
        currencySymbol: `₽`
      }, null, 8, [`show-rule`, `moneyClasses`, `moneyAnimationTime`, `moneyInited`]))
    }
  }),
  qf = {
    class: `time-container`
  },
  Jf = {
    class: `main-time`
  },
  Yf = {
    class: `main-time__text-hours`
  },
  Xf = {
    class: `main-time__text-date`
  },
  Zf = {
    class: `time-container__text-weekday`
  },
  Qf = U(G({
    __name: `Time`,
    setup(e) {
      let t = T(),
        n = V(() => t.state.main.time),
        r = V(() => t.state.main.date),
        i = V(() => t.state.main.weekday),
        a = V(() => r.value.format ? r.value.format(`DD.MM.YYYY`) : `-`);
      return (e, t) => (s(), W(`div`, qf, [I(`div`, Jf, [I(`div`, Yf, j(n.value), 1), I(`div`, Xf, j(a.value), 1)]), I(`div`, Zf, j(i
        .value), 1)]))
    }
  }), [
    [`__scopeId`, `data-v-54561e42`]
  ]),
  $f = {
    class: `status-container`
  },
  ep = {
    class: `info-container`
  },
  tp = {
    class: `hud-info`
  },
  np = {
    class: `place-voice`
  },
  rp = {
    class: `place-info`
  },
  ip = {
    class: `region`
  },
  ap = {
    class: `street`
  },
  op = {
    class: `voice`
  },
  sp = [`src`],
  cp = [`src`],
  lp = U(G({
    __name: `index`,
    setup(e) {
      let t = T(),
        {
          unescapeString: n
        } = Le(),
        r = V(() => t.state.main.showHud),
        i = V(() => t.state.main.isDead),
        a = V(() => !!t.state.panelMenu.settings.config.find(e => e.key === `hud`).value),
        o = V(() => t.state.main.mapWidth),
        c = V(() => t.state.miniGames.isPlaying),
        l = V(() => t.state.main.zoneName),
        u = V(() => t.state.main.streetName),
        d = V(() => t.state.main.muteStatus),
        f = V(() => t.state.main.talking),
        p = V(() => t.state.main.talkingImg);
      return (e, t) => ve((s(), W(`div`, {
        style: q({
          "margin-left": `${o.value}px`
        }),
        class: O([{
          "is-playing-minigames": c.value
        }, `user-container`])
      }, [I(`div`, $f, [C(Wn)]), I(`div`, ep, [C(Gf), I(`div`, tp, [C(Qf), I(`div`, np, [I(`div`, rp, [I(`span`, ip, j(P(n)(l
        .value)), 1), I(`span`, ap, j(P(n)(u.value)), 1)]), I(`div`, op, [f.value ? (s(), W(`img`, {
        key: 0,
        src: `${P(L)}/img/main/hud/${p.value}.svg`,
        alt: ``
      }, null, 8, sp)) : d.value ? (s(), W(`img`, {
        key: 1,
        src: `${P(L)}/img/main/hud/microphone-mute.svg`,
        alt: ``
      }, null, 8, cp)) : A(``, !0)])])])]), C(Kf)], 6)), [
        [fe, r.value && a.value && !i.value]
      ])
    }
  }), [
    [`__scopeId`, `data-v-8f7df91f`]
  ]),
  up = {
    "~r~": `F53939`,
    "~b~": `78D7EF`,
    "~g~": `58DE80`,
    "~y~": `FFC130`,
    "~p~": `9D65F1`,
    "~q~": `F3336E`,
    "~o~": `FC9336`,
    "~c~": `B1B2BA`,
    "~m~": `4F505A`,
    "~u~": `121213`,
    "~w~": `FFFFFF`
  },
  dp = (e, t) => {
    let n = e.exec(t),
      r = [];
    for (; n;) r.push(n), n = e.exec(t);
    return r
  },
  fp = (e, t = !1) => {
    e = String(e).trim();
    let n = Object.keys(up),
      r = Object.values(up);
    for (let t = 0; t < n.length; t++) e = e.replace(n[t], `@{${r[t]}}`);
    let i = [],
      a;
    if (a = dp(t ? /@{([a-zA-Z])+}/g : /@{([a-fA-F0-9]{6}|[a-fA-F0-9]{3})}/g, e), !a.length) return i = [{
      text: e,
      color: t ? `default` : `white`
    }], i;
    let o = 0,
      s = 0;
    a[0].index !== 0 && i.push({
      text: e.slice(0, a[0].index),
      color: t ? `default` : `#fff`
    });
    for (let n = 0; n < a.length; n++) {
      let r = a[n];
      o = r.index + r[0].length, s = n + 1 >= a.length ? e.length : a[n + 1].index, i.push({
        text: e.slice(o, s),
        color: t ? r[0].slice(2, r[0].length - 1) : `#${r[1]}`
      })
    }
    return i
  },
  pp = e => e == null || typeof e != `string` ? e : e.replace(/&amp;/g, `&`).replace(/&lt;/g, `<`).replace(/&gt;/g, `>`).replace(/&quot;/g,
    `"`).replace(/&#39;/g, `'`).replace(/&#x2F;/g, `/`).replace(/&#x60;/g, "`").replace(/&#x3D;/g, `=`),
  hp = () => ({
    getConvertedMessage: fp,
    matchAll: dp,
    unescapeString: pp
  }),
  gp = {
    class: `big-notify`
  },
  _p = {
    class: `headers`
  },
  vp = {
    class: `headers__title`
  },
  yp = {
    class: `headers__subtitle`
  },
  bp = [`src`],
  xp = U(G({
    __name: `BigNotify`,
    props: {
      notify: {}
    },
    setup(e) {
      let {
        getConvertedMessage: t,
        unescapeString: n
      } = hp();
      return (r, i) => (s(), W(`div`, gp, [I(`header`, null, [I(`div`, {
        class: `picture`,
        style: q({
          "background-image": `url(${e.notify.localIcon?`${P(L)}/img/main/hud/notification_icons/${e.notify.localIcon}.png`:e.notify.icon})`
        })
      }, null, 4), I(`div`, _p, [I(`span`, vp, j(e.notify.title), 1), I(`span`, yp, j(e.notify.subtitle), 1)]), I(`img`, {
        class: `icon`,
        src: `${P(L)}/img/main/hud/notifications/map/message.png`,
        alt: ``
      }, null, 8, bp)]), I(`main`, null, [I(`div`, null, [(s(!0), W(N, null, D(P(t)(e.notify.message), e => (s(), F(Ie, {
        tag: `span`,
        class: `main-text`,
        style: q({
          color: e.color
        }),
        data: P(n)(e.text.replace(/(?:\r\n|\r|\n)/g, `<br />`).replace(/\[br\]/g, ` `)),
        params: {
          ALLOWED_TAGS: [`br`],
          ALLOWED_ATTR: []
        }
      }, null, 8, [`style`, `data`]))), 256))]), I(`span`, {
        class: O([`description`, {
          "from-player": e.notify.fromPlayer
        }])
      }, j(e.notify.description), 3)])]))
    }
  }), [
    [`__scopeId`, `data-v-ca3d67de`]
  ]),
  Sp = {
    class: `small-notify`
  },
  Cp = [`src`],
  wp = {
    class: `text-container`
  },
  Tp = U(G({
    __name: `SmallNotify`,
    props: {
      notify: {}
    },
    setup(e) {
      let t = Object.keys(Bf.svgIcons),
        {
          getConvertedMessage: n
        } = hp();
      return (r, i) => {
        let a = g(`SVGComponent`);
        return s(), W(`div`, Sp, [P(t).includes(e.notify.type) ? (s(), W(`img`, {
          key: 0,
          src: `${P(L)}/img/main/hud/notifications/bottom/${e.notify.type}.svg`,
          class: `small-notify__icon`,
          alt: ``
        }, null, 8, Cp)) : (s(), W(`div`, {
          key: 1,
          style: q({
            "--svg-color": e.notify.iconColor
          }),
          class: `icon-container`
        }, [C(a, {
          path: `icons/main/hud/map-notifications/${e.notify.type}.svg`,
          class: `small-notify__icon`
        }, null, 8, [`path`])], 4)), I(`div`, wp, [(s(!0), W(N, null, D(P(n)(e.notify.message), e => (s(), W(`span`, {
          style: q({
            color: e.color
          })
        }, j(e.text), 5))), 256))])])
      }
    }
  }), [
    [`__scopeId`, `data-v-adca5f77`]
  ]),
  Ep = U(G({
    __name: `index`,
    setup(e) {
      let t = T(),
        n = V(() => t.state.main.notificationWidth),
        r = V(() => t.state.main.mapNotifications);
      return (e, t) => (s(), F(me, {
        class: `map-notifications`,
        key: `map-notifications`,
        name: `list-animation`,
        tag: `div`,
        appear: ``
      }, {
        default: H(() => [(s(!0), W(N, null, D(r.value, (e, t) => (s(), W(`div`, {
          class: O([`map-notification list-animation-item`, e.small ? `small` : `big`]),
          style: q({
            "--width": `${n.value}px`
          }),
          key: `${t}-${e.type}`
        }, [e.small ? (s(), F(Tp, {
          key: 0,
          notify: e
        }, null, 8, [`notify`])) : (s(), F(xp, {
          key: 1,
          notify: e
        }, null, 8, [`notify`]))], 6))), 128))]),
        _: 1
      }))
    }
  }), [
    [`__scopeId`, `data-v-688ae3e0`]
  ]),
  Dp = e(Ve()),
  Op = {
    class: `body-cam`
  },
  kp = {
    class: `body-cam__content`
  },
  Ap = {
    class: `body-cam__content-title`
  },
  jp = [`innerHTML`],
  Mp = {
    class: `body-cam__content-value`
  },
  Np = U(G({
    __name: `SpeedRadar`,
    setup(e) {
      let t = T(),
        {
          t: n
        } = x(),
        r = V(() => t.state.main.speedRadar);
      return (e, t) => {
        let i = g(`SVGComponent`);
        return s(), W(`div`, Op, [C(i, {
          path: `icons/main/hud/speedRadar.svg`,
          class: `body-cam__picture`
        }), I(`div`, kp, [I(`span`, Ap, j(r.value.title), 1), I(`span`, {
          class: `body-cam__content-subtitle`,
          innerHTML: P(Dp.sanitize)(r.value.model)
        }, null, 8, jp), I(`span`, Mp, j(P(n)(`cef.main.hud.body-cam.speed`, {
          speed: r.value.speed
        })), 1)])])
      }
    }
  }), [
    [`__scopeId`, `data-v-f12eaaa0`]
  ]),
  Pp = {
    class: `body-cam`
  },
  Fp = {
    class: `body-cam__content`
  },
  Ip = {
    class: `body-cam__content-title`
  },
  Lp = [`innerHTML`],
  Rp = {
    class: `body-cam__content-value`
  },
  zp = {
    key: 0,
    class: `body-cam__circle`
  },
  Bp = U(G({
    __name: `Recording`,
    setup(e) {
      let {
        t
      } = x(), n = T(), r = V(() => n.state.main.recording);
      return (e, n) => {
        let i = g(`SVGComponent`);
        return s(), W(`div`, Pp, [C(i, {
          path: `icons/main/hud/camera.svg`,
          class: `body-cam__picture`
        }), I(`div`, Fp, [I(`span`, Ip, j(r.value.title), 1), I(`span`, {
          class: `body-cam__content-subtitle`,
          innerHTML: P(Dp.sanitize)(r.value.startDate)
        }, null, 8, Lp), I(`span`, Rp, j(P(t)(`cef.main.hud.body-cam.time`, {
          time: r.value.time
        })), 1)]), r.value.isStart ? (s(), W(`div`, zp)) : A(``, !0)])
      }
    }
  }), [
    [`__scopeId`, `data-v-9f24ae31`]
  ]),
  Vp = {
    key: 0,
    class: `bodycam`
  },
  Hp = U(G({
    __name: `index`,
    setup(e) {
      let t = T(),
        n = V(() => t.state.main.isDead),
        r = V(() => t.state.main.recording),
        i = V(() => t.state.main.speedRadar);
      return (e, t) => n.value ? A(``, !0) : (s(), W(`div`, Vp, [i.value ? (s(), F(Np, {
        key: 0
      })) : A(``, !0), r.value ? (s(), F(Bp, {
        key: 1
      })) : A(``, !0)]))
    }
  }), [
    [`__scopeId`, `data-v-8f9203e6`]
  ]),
  Up = {
    class: `progress`
  },
  Wp = {
    class: `progress-header`
  },
  Gp = {
    class: `progress-header__title`
  },
  Kp = {
    class: `progress-header__title`
  },
  qp = {
    class: `progress-line`
  },
  Jp = U(G({
    __name: `Progress`,
    props: {
      value: {},
      i18nString: {},
      type: {}
    },
    setup(e) {
      let {
        t
      } = x();
      return (n, r) => (s(), W(`div`, Up, [I(`div`, Wp, [I(`span`, Gp, j(P(t)(`cef.main.hud.${e.i18nString}`)), 1), I(`span`, Kp, j(e
        .value) + `%`, 1)]), I(`div`, qp, [I(`div`, {
        class: O([e.type, `progress-value`]),
        style: q({
          width: `${e.value}%`
        })
      }, null, 6)])]))
    }
  }), [
    [`__scopeId`, `data-v-39c73b3d`]
  ]),
  Yp = {
    key: 0,
    class: `fireman`
  },
  Xp = U(G({
    __name: `index`,
    setup(e) {
      let t = T(),
        n = V(() => t.state.main.fireman),
        r = V(() => t.state.main.isDead),
        i = V(() => n.value.extinguisherVolume),
        a = V(() => n.value.waterTank);
      return (e, t) => n.value && !r.value ? (s(), W(`div`, Yp, [i.value ? (s(), F(Jp, {
        key: 0,
        "i18n-string": `extinguisher-volume`,
        type: `extinguisher`,
        value: i.value
      }, null, 8, [`value`])) : A(``, !0), a.value ? (s(), F(Jp, {
        key: 1,
        "i18n-string": `water-tank`,
        type: `water`,
        value: a.value
      }, null, 8, [`value`])) : A(``, !0)])) : A(``, !0)
    }
  }), [
    [`__scopeId`, `data-v-d87ec47b`]
  ]),
  Zp = U(G({
    __name: `index`,
    setup(e) {
      let t = T(),
        n = V(() => t.state.main.showHud),
        r = V(() => t.state.main.mapHeight),
        i = V(() => t.state.main.leftIndent),
        a = V(() => t.state.main.notificationWidth),
        o = V(() => ({
          bottom: `${r.value}px`,
          left: `${i.value}px`,
          maxWidth: `${a.value}px`,
          minWidth: `${a.value}px`
        }));
      return (e, t) => n.value ? (s(), W(`div`, {
        key: 0,
        class: `top-map-panel`,
        style: q(o.value)
      }, [C(Yt), C(Ep), C(dr), C(Hp), C(Xp)], 4)) : A(``, !0)
    }
  }), [
    [`__scopeId`, `data-v-9b9f81aa`]
  ]),
  Qp = {
    class: `server-info`
  },
  $p = {
    class: `players`
  },
  em = {
    class: `value`
  },
  tm = {
    class: `server-id`
  },
  nm = U(G({
    __name: `ServerInfo`,
    setup(e) {
      let t = T(),
        n = V(() => t.state.main.serverName),
        r = V(() => t.state.main.onlineCount);
      return (e, t) => {
        let i = g(`SVGComponent`);
        return s(), W(`div`, Qp, [I(`div`, $p, [I(`span`, em, j(r.value), 1), C(i, {
          class: `players-icon`,
          path: `img/main/russia/hud/players.svg`
        })]), I(`div`, tm, j(n.value), 1)])
      }
    }
  }), [
    [`__scopeId`, `data-v-594d0c6f`]
  ]),
  rm = {
    class: `player-data`
  },
  im = {
    class: `player-id`
  },
  am = {
    class: `static-id`
  },
  om = U(G({
    __name: `PlayerData`,
    setup(e) {
      let t = T(),
        n = V(() => t.state.main.playerId),
        r = V(() => t.state.main.accountId);
      return (e, t) => {
        let i = g(`SVGComponent`);
        return s(), W(`div`, rm, [I(`div`, im, `ID: ` + j(n.value), 1), t[0] ||= I(`div`, {
          class: `divider`
        }, null, -1), I(`div`, am, `#` + j(r.value), 1), C(i, {
          class: `players-icon`,
          path: `img/main/russia/hud/static.svg`
        })])
      }
    }
  }), [
    [`__scopeId`, `data-v-5b2e4c63`]
  ]),
  sm = {
    class: `ammo`
  },
  cm = {
    key: 0,
    class: `current`
  },
  lm = {
    class: `clip`
  },
  um = U(G({
    __name: `Ammo`,
    setup(e) {
      let t = T(),
        n = V(() => t.state.main.ammo),
        r = V(() => t.state.main.clip),
        i = V(() => r.value != null && r.value >= 0);
      return (e, t) => {
        let a = g(`SVGComponent`);
        return s(), W(`div`, sm, [i.value ? (s(), W(`span`, cm, j(r.value), 1)) : A(``, !0), I(`span`, lm, [i.value ? (s(), W(N, {
          key: 0
        }, [K(`/`)], 64)) : A(``, !0), K(` ` + j(n.value), 1)]), C(a, {
          class: `icon`,
          path: `img/main/russia/hud/ammo.svg`
        })])
      }
    }
  }), [
    [`__scopeId`, `data-v-4e21757a`]
  ]),
  dm = {
    class: `wanted-level`
  },
  fm = U(G({
    __name: `WantedLevel`,
    setup(e) {
      let t = T(),
        n = V(() => t.state.main.wantedLevel);
      return (e, t) => {
        let r = g(`SVGComponent`);
        return s(), W(`div`, dm, [(s(), W(N, null, D(5, e => C(r, {
          class: O([{
            active: n.value >= e
          }, `star`]),
          path: `img/main/russia/hud/star.svg`
        }, null, 8, [`class`])), 64))])
      }
    }
  }), [
    [`__scopeId`, `data-v-e0585e74`]
  ]),
  pm = {
    class: `coins`
  },
  mm = {
    class: `coins-amount`
  },
  hm = {
    class: `coins-amount__title`
  },
  gm = [`src`],
  _m = {
    class: `coins-amount__text`
  },
  vm = {
    class: `time-left`
  },
  ym = {
    key: 0,
    class: `time-left__title`
  },
  bm = {
    class: `time-left__value`
  },
  xm = U(G({
    __name: `Coins`,
    setup(e) {
      let {
        t
      } = x(), n = T(), r = V(() => n.state.main.coins);
      return (e, n) => (s(), W(`div`, pm, [I(`div`, mm, [I(`span`, hm, j(r.value.quest.amount), 1), I(`img`, {
        class: `coins-amount__picture`,
        src: `${P(L)}/img/main/russia/hud/coins.svg`,
        alt: ``
      }, null, 8, gm), I(`span`, _m, j(P(t)(`cef.main.hud.free`)), 1)]), I(`div`, vm, [r.value.quest.finished ? A(``, !0) : (
      s(), W(`span`, ym, j(P(t)(`cef.main.hud.time-left`)) + `: `, 1)), I(`span`, bm, j(r.value.quest.finished ? P(t)(
        `cef.main.hud.mission.finished`) : r.value.quest.title), 1)])]))
    }
  }), [
    [`__scopeId`, `data-v-eb2da546`]
  ]),
  Sm = {
    class: `vehicle`
  },
  Cm = [`src`, `alt`],
  wm = U(G({
    __name: `Vehicle`,
    setup(e) {
      let t = T(),
        n = V(() => t.state.main.mission),
        r = V(() => t.state.main.coins),
        {
          getValidVehicleName: i
        } = ze(),
        a = V(() => i(n.value));
      return (e, t) => (s(), W(`div`, Sm, [I(`img`, {
        src: P(w)(`img/vehicles/${r.value.model}.png`),
        alt: `${r.value.model}.png`,
        class: `vehicle-image`
      }, null, 8, Cm), C(ui, {
        data: r.value,
        limit: r.value.limit,
        title: a.value
      }, null, 8, [`data`, `limit`, `title`])]))
    }
  }), [
    [`__scopeId`, `data-v-2f9940f8`]
  ]),
  Tm = {
    class: `case`
  },
  Em = [`src`, `alt`],
  Dm = U(G({
    __name: `Case`,
    setup(e) {
      let t = T(),
        n = V(() => t.state.main.coins);
      return (e, t) => (s(), W(`div`, Tm, [n.value.case?.type ? (s(), W(`img`, {
        key: 0,
        src: P(w)(`img/panelMenu/donate/cases/${n.value.case.type}.png`),
        alt: `${n.value.case.type}.png`,
        class: `case-image`
      }, null, 8, Em)) : A(``, !0), C(ui, {
        data: n.value,
        limit: n.value.limit,
        title: `cef.main.hud.case`
      }, null, 8, [`data`, `limit`])]))
    }
  }), [
    [`__scopeId`, `data-v-90bf1ba8`]
  ]),
  Om = {
    class: `clothes`
  },
  km = [`src`],
  Am = U(G({
    __name: `Clothes`,
    setup(e) {
      let t = T(),
        n = V(() => t.state.main.coins),
        r = V(() => t.state.main.gender),
        {
          createClothesImageHash: i,
          getCustomClothesTitle: a
        } = Pe(),
        o = V(() => {
          if (n.value.type === `clothes`) {
            let e = n.value.isProp ? `props` : `components`,
              t = (n.value.gender ? n.value.gender : r.value) === 0 ? `male` : `female`,
              a = n.value.component,
              o = n.value.drawable,
              s = n.value.texture;
            return `${L}/clothesImages/${i(e,t,a,o,s)}.webp`
          }
          return ``
        }),
        c = V(() => a({
          component: n.value.component,
          isProp: n.value.isProp,
          gender: n.value.gender,
          drawable: n.value.drawable,
          texture: n.value.texture
        }));
      return (e, t) => (s(), W(`div`, Om, [I(`img`, {
        src: o.value,
        alt: `cloth-alt`,
        class: `clothes-image`
      }, null, 8, km), C(ui, {
        data: n.value,
        limit: n.value.limit,
        title: c.value
      }, null, 8, [`data`, `limit`, `title`])]))
    }
  }), [
    [`__scopeId`, `data-v-c435b7dd`]
  ]),
  jm = {
    class: `images`
  },
  Mm = [`src`, `alt`],
  Nm = [`src`, `alt`],
  Pm = U(G({
    __name: `Combined`,
    setup(e) {
      let t = T(),
        n = V(() => t.state.main.coins);
      return (e, t) => (s(), W(`div`, {
        class: O([`combined`, n.value.name])
      }, [I(`div`, jm, [n.value.data?.model ? (s(), W(`img`, {
        key: 0,
        src: P(w)(`img/vehicles/${n.value.data.model}.png`),
        alt: `${n.value.data.model}.png`,
        class: `vehicle-image`
      }, null, 8, Mm)) : A(``, !0), n.value.data?.case ? (s(), W(`img`, {
        key: 1,
        src: P(w)(`img/panelMenu/donate/cases/${n.value.data.case.type}.png`),
        alt: `${n.value.data.case.type}.png`,
        class: `case-image`
      }, null, 8, Nm)) : A(``, !0)]), C(ui, {
        data: n.value,
        limit: n.value.data?.limit,
        title: `cef.main.hud.combined.${n.value.name}`
      }, null, 8, [`data`, `limit`, `title`])], 2))
    }
  }), [
    [`__scopeId`, `data-v-1a8b981b`]
  ]),
  Fm = {
    class: `active-mission`
  },
  Im = {
    class: `title`
  },
  Lm = {
    class: `text`
  },
  Rm = {
    key: 0
  },
  zm = {
    class: `text`
  },
  Bm = {
    class: `quests`
  },
  Vm = {
    class: `checkbox`
  },
  Hm = {
    class: `title`
  },
  Um = U(G({
    __name: `ActiveMission`,
    setup(e) {
      let t = T(),
        n = V(() => t.state.main.mission),
        {
          t: r
        } = x(),
        i = B(!1),
        a = () => {
          i.value = !i.value
        };
      return (e, t) => {
        let o = g(`SVGComponent`);
        return s(), W(`div`, Fm, [I(`header`, {
          class: O({
            "rounded-bottom": !i.value
          }),
          onClick: a
        }, [I(`span`, Im, j(P(r)(n.value.personName)), 1), I(`span`, Lm, j(P(r)(n.value.personJob)), 1), I(`div`, {
          class: O([`collapse`, {
            rotated: i.value
          }])
        }, [C(o, {
          path: `/img/main/russia/hud/chevron.svg`
        })], 2)], 2), i.value ? (s(), W(`main`, Rm, [I(`span`, zm, j(P(r)(n.value.description)), 1), I(`div`, Bm, [(s(!0), W(N,
          null, D(n.value.quests, e => (s(), W(`div`, {
            class: O([{
              finished: e.finished
            }, `quest-block`])
          }, [I(`div`, Vm, [C(o, {
            path: `/img/main/russia/hud/check.svg`
          })]), I(`span`, Hm, j(P(r)(e.title)), 1)], 2))), 256))])])) : A(``, !0)])
      }
    }
  }), [
    [`__scopeId`, `data-v-2084b031`]
  ]),
  Wm = function(e) {
    return e.Coins = `coins`, e.Case = `case`, e.Vehicle = `vehicle`, e.Clothes = `clothes`, e.Combined = `combined`, e
  }({}),
  Gm = U(G({
    __name: `index`,
    setup(e) {
      let t = T(),
        r = V(() => t.state.main.mission),
        i = V(() => t.state.main.coins),
        a = V(() => t.state.panelMenu.settings.config.find(e => e.key === `hotkeys`).value),
        o = {
          [Wm.Coins]: xm,
          [Wm.Case]: Dm,
          [Wm.Vehicle]: wm,
          [Wm.Clothes]: Am,
          [Wm.Combined]: Pm
        },
        c = V(() => o[i.value.type] || null);
      return (e, t) => (s(), F(n, {
        name: `local-fade`,
        appear: ``
      }, {
        default: H(() => [I(`div`, {
          class: O([{
            hidden: a.value === 2 || !i.value.shown
          }, `mission`])
        }, [c.value ? (s(), W(`div`, {
          key: 0,
          class: O([`quest-content`, [{
            special: i.value.type === `coins`
          }, i.value.type]])
        }, [(s(), F(h(c.value)))], 2)) : A(``, !0), r.value && r.value.shown ? (s(), F(Um, {
          key: 1
        })) : A(``, !0)], 2)]),
        _: 1
      }))
    }
  }), [
    [`__scopeId`, `data-v-7f7348e5`]
  ]),
  Km = {
    class: `gift-image`
  },
  qm = {
    class: `gift-image__count`
  },
  Jm = {
    class: `gift-text`
  },
  Ym = U(G({
    __name: `Gift`,
    props: {
      giftsReceived: {}
    },
    setup(e) {
      let {
        t
      } = x(), n = globalThis.isRussia ? `russia` : `default`, r = () => {
        k(`W2C:Global:OpenModalGift`)
      };
      return (i, a) => {
        let o = g(`SVGComponent`);
        return s(), W(`div`, {
          class: O([`gift`, P(n)]),
          onClick: r
        }, [I(`div`, Km, [C(o, {
          path: `icons/main/hud/gift.svg`
        }), I(`div`, qm, [I(`p`, null, j(e.giftsReceived), 1)])]), I(`div`, Jm, [I(`p`, null, j(P(t)(
          `cef.main.hud.giftsReceived.received`)), 1), I(`div`, null, j(P(t)(`cef.main.hud.giftsReceived.click`)), 1)])], 2)
      }
    }
  }), [
    [`__scopeId`, `data-v-7652977c`]
  ]),
  Xm = {
    class: `right-panel`
  },
  Zm = {
    class: `main-container`
  },
  Qm = U(G({
    __name: `index`,
    setup(e) {
      let t = T(),
        n = V(() => t.state.main.ammo),
        r = V(() => t.state.main.showHud),
        i = V(() => t.state.main.wantedLevel),
        a = V(() => t.state.main.showOnline),
        o = V(() => t.state.main.showPlayerid),
        c = V(() => t.state.miniGames.isPlaying),
        l = V(() => t.state.main.giftsReceived),
        u = V(() => t.state.panelMenu.settings.config.find(e => e.key === `hotkeys`).value),
        d = V(() => u.value === 2);
      return (e, t) => (s(), W(`div`, Xm, [t[0] ||= I(`div`, {
        class: `background-shadow`
      }, null, -1), I(`div`, Zm, [C(Oe, {
        class: `logo`,
        path: `img/main/russia/hud/logo.svg`
      }), a.value ? (s(), F(nm, {
        key: 0
      })) : A(``, !0), o.value ? (s(), F(om, {
        key: 1
      })) : A(``, !0), n.value ? (s(), F(um, {
        key: 2
      })) : A(``, !0), i.value ? (s(), F(fm, {
        key: 3
      })) : A(``, !0)]), r.value && !c.value ? (s(), W(`div`, {
        key: 0,
        class: O([{
          hidden: d.value
        }, `missions-container`])
      }, [C(Gm)], 2)) : A(``, !0), l.value > 0 ? (s(), F(Ym, {
        key: 1,
        giftsReceived: l.value
      }, null, 8, [`giftsReceived`])) : A(``, !0), C(hr)]))
    }
  }), [
    [`__scopeId`, `data-v-5cabb348`]
  ]),
  $m = U(G({
    __name: `index`,
    setup(e) {
      let {
        t
      } = x(), n = T(), r = V(() => n.state.main.showHud), i = V(() => n.state.main.isDead), a = V(() => n.state.panelMenu.settings
        .config), o = V(() => !!a.value.find(e => e.key === `showHotkeys`)?.value), c = V(() => parseInt(a.value.find(e => e.key ===
        `hotkeys`)?.value) || 0), l = V(() => n.state.main.keys);
      return (e, n) => r.value && !i.value ? (s(), W(`div`, {
        key: 0,
        class: O([`keys-block-main`, {
          hidden: !o.value || c.value > 0
        }])
      }, [(s(!0), W(N, null, D(l.value, (e, n) => (s(), F(ke, {
        key: `${e.value}-${n}`,
        bind: e.keyId,
        class: O({
          active: e.active
        })
      }, {
        title: H(() => [I(`p`, null, j(e.title ? e.title : P(t)(`cef.main.hud.keys.${e.meaning}`)), 1)]),
        _: 2
      }, 1032, [`bind`, `class`]))), 128))], 2)) : A(``, !0)
    }
  }), [
    [`__scopeId`, `data-v-e9d304d4`]
  ]),
  eh = {
    key: 0,
    class: `press-button-wrapper`
  },
  th = U(G({
    __name: `JobCaptcha`,
    setup(e) {
      let t = T(),
        i = V(() => t.state.main.showPressButton);
      return r(i, () => {}), (e, t) => i.value ? (s(), W(`div`, eh, [C(n, {
        name: `slide`,
        mode: `out-in`,
        appear: ``
      }, {
        default: H(() => [(s(), W(`div`, {
          class: `current-button`,
          key: i.value
        }, [C(pt, {
          value: i.value
        }, null, 8, [`value`])]))]),
        _: 1
      })])) : A(``, !0)
    }
  }), [
    [`__scopeId`, `data-v-12254e75`]
  ]),
  nh = {
    class: `radio`
  },
  rh = {
    class: `radio-item`
  },
  ih = {
    class: `radio-item__text-login`
  },
  ah = {
    class: `radio-item__text-id`
  },
  oh = U(G({
    __name: `Radio`,
    setup(e) {
      let t = T(),
        n = V(() => t.state.main.radio);
      return (e, t) => (s(), W(`div`, nh, [(s(!0), W(N, null, D(n.value, e => (s(), W(`div`, rh, [I(`div`, {
        class: O([`is-active`, {
          active: e.active
        }])
      }, null, 2), I(`span`, ih, j(e.login), 1), I(`span`, ah, `#` + j(e.id), 1)]))), 256))]))
    }
  }), [
    [`__scopeId`, `data-v-7fd3c2ff`]
  ]),
  sh = {
    class: `skip-intro row-block align-center`
  },
  ch = U(G({
    __name: `ShowSkip`,
    setup(e) {
      let {
        t
      } = x();
      return (e, n) => (s(), W(`div`, sh, [I(`span`, null, j(P(t)(`cef.main.hud.press`)), 1), n[0] ||= I(`div`, {
        class: `button`
      }, `esc`, -1), I(`span`, null, j(P(t)(`cef.main.hud.skip-intro`)), 1)]))
    }
  }), [
    [`__scopeId`, `data-v-024ab4dd`]
  ]),
  lh = {
    class: `intro-content`
  },
  uh = {
    key: 0,
    class: `logotype`
  },
  dh = [`src`],
  fh = {
    key: 0,
    class: `disclaimer full-width full-height column-block`
  },
  ph = [`src`],
  mh = {
    class: `disclaimer__title`
  },
  hh = {
    class: `disclaimer__text`
  },
  gh = U(G({
    __name: `Intro`,
    setup(e) {
      let {
        t
      } = x(), r = T(), i = V(() => r.state.main.showIntroLogo), a = V(() => r.state.main.showClickIntro), o = V(() => r.state.main
        .showDisclaimer);
      return (e, r) => (s(), W(`div`, lh, [C(n, {
        appear: ``,
        name: `logotype`
      }, {
        default: H(() => [i.value ? (s(), W(`div`, uh, [I(`img`, {
          src: `${P(L)}/img/main/russia/hud/logo.svg`,
          alt: ``
        }, null, 8, dh)])) : A(``, !0)]),
        _: 1
      }), C(n, {
        appear: ``,
        name: `local-fade`
      }, {
        default: H(() => [a.value ? (s(), F(uu, {
          key: 0,
          logoPath: `img/main/russia/hud/logo.svg`
        })) : A(``, !0)]),
        _: 1
      }), C(n, {
        appear: ``,
        name: `local-fade`
      }, {
        default: H(() => [o.value ? (s(), W(`div`, fh, [I(`img`, {
          class: `disclaimer__logo`,
          src: `${P(L)}/img/main/russia/hud/logo.svg`,
          alt: ``
        }, null, 8, ph), I(`span`, mh, j(P(t)(`cef.disclaimer.title`)), 1), I(`span`, hh, j(P(t)(
          `cef.disclaimer.text`)), 1), r[0] ||= I(`div`, {
          class: `disclaimer__progress-wrapper`
        }, [I(`div`, {
          class: `disclaimer__progress-value`
        })], -1)])) : A(``, !0)]),
        _: 1
      })]))
    }
  }), [
    [`__scopeId`, `data-v-190cce9e`]
  ]),
  _h = [`hidden`],
  vh = {
    class: `chat-container`
  },
  yh = U(G({
    __name: `hud`,
    setup(e) {
      let t = T(),
        r = V(() => t.state.panelMenu.settings.config),
        i = V(() => !!r.value.find(e => e.key === `compass`)?.value),
        a = V(() => r.value.find(e => e.key === `hotkeys`)?.value === 3),
        o = V(() => !!r.value.find(e => e.key === `hud`)?.value),
        c = V(() => t.state.main.cameraOpened),
        l = V(() => !!(a.value || c.value)),
        u = V(() => t.state.miniGames.isPlaying),
        d = V(() => t.state.main.newNotifications),
        f = V(() => t.state.main.tradePropose),
        p = V(() => t.state.main.showSkip),
        h = V(() => t.state.main.drawText),
        g = V(() => t.state.main.capture),
        _ = V(() => t.state.main.showHud),
        v = V(() => t.state.main.isDead),
        ee = V(() => t.state.main.radio),
        te = V(() => t.state.main.hint),
        y = V(() => t.state.main.showLogo),
        b = V(() => t.state.main.showOnline),
        ne = V(() => t.state.main.showPlayerid),
        x = V(() => t.state.main.timezone),
        re = V(() => !!((y.value || b.value || ne.value) && _.value && o.value)),
        ie = V(() => !!(_.value && o.value && !v.value));
      return m(() => {
        let e = (0, ja.default)(new Date().toLocaleString(`en-US`, {
          timeZone: x.value
        })).locale(E.value);
        t.commit(`main/setTime`, {
          date: e,
          time: e.format(`HH:mm`),
          weekday: e.format(`dddd`),
          shortWeekDay: e.format(`dd`),
          monthDay: e.format(`DD`),
          year: e.format(`YYYY`)
        })
      }, 1e3, {
        immediate: !0
      }), (e, t) => (s(), W(`div`, {
        class: `hud`,
        hidden: l.value
      }, [re.value ? (s(), F(Qm, {
        key: 0
      })) : A(``, !0), ie.value ? (s(), F(lp, {
        key: 1
      })) : A(``, !0), C(Ff), C(th), C(Pf), ve(C(Lo, null, null, 512), [
        [fe, _.value]
      ]), _.value && ee.value ? (s(), F(oh, {
        key: 2
      })) : A(``, !0), _.value && i.value ? (s(), F(Ss, {
        key: 3,
        class: O({
          capture: g.value,
          isPlayingMinigame: u.value
        })
      }, null, 8, [`class`])) : A(``, !0), I(`div`, vh, [C(Qa)]), C(n, {
        name: `fade`,
        appear: ``
      }, {
        default: H(() => [_.value ? (s(), F(jr, {
          key: 0
        })) : A(``, !0)]),
        _: 1
      }), C(n, {
        name: `fade`,
        appear: ``
      }, {
        default: H(() => [p.value ? (s(), F(ch, {
          key: 0
        })) : A(``, !0)]),
        _: 1
      }), C(n, {
        name: `fade`,
        appear: ``
      }, {
        default: H(() => [d.value.length > 0 ? (s(), F(un, {
          key: 0,
          newNotifications: d.value
        }, null, 8, [`newNotifications`])) : A(``, !0)]),
        _: 1
      }), u.value ? A(``, !0) : (s(), W(N, {
        key: 4
      }, [C(gh), C(gn), C(Zp), C($m), te.value && !v.value ? (s(), F(n, {
        key: 0,
        name: `fade`,
        appear: ``
      }, {
        default: H(() => [C(Mc)]),
        _: 1
      })) : A(``, !0)], 64)), _.value && h.value?.show ? (s(), F(Es, {
        key: 5,
        drawText: h.value
      }, null, 8, [`drawText`])) : A(``, !0), C(n, {
        appear: ``,
        name: `local-fade`
      }, {
        default: H(() => [f.value && f.value.text ? (s(), F(Gs, {
          key: 0
        })) : A(``, !0)]),
        _: 1
      })], 8, _h))
    }
  }), [
    [`__scopeId`, `data-v-05d63668`]
  ]);
export {
  Ke as _, vc as a, lt as c, ot as d, Y as f, rt as g, it as h, iu as i, ct as l, nt as m, Nf as n, lc as o, at as p, vu as r, $s as s,
  yh as t, st as u, qe as v
};
