import { n as e } from "./rolldown-runtime-BLXQ4ufn.js";
import { $ as t, $t as n, A as r, At as i, B as a, Bt as o, C as s, Ct as c, D as l, Dt as u, E as d, Et as f, F as p, Ft as m, G as h, Gt as g, H as _, Ht as v, I as y, It as b, J as x, Jt as S, K as C, Kt as ee, L as w, Lt as T, M as te, Mt as E, N as D, Nt as ne, O as re, Ot as O, P as k, Pt as ie, Q as A, Qt as ae, R as j, Rt as oe, S as M, St as se, T as N, Tt as P, U as ce, Ut as le, V as ue, Vt as de, W as F, Wt as I, X as L, Xt as R, Y as z, Yt as fe, Z as pe, _ as B, _t as me, a as he, at as ge, b as _e, bt as ve, c as ye, ct as be, d as xe, en as Se, et as Ce, f as V, ft as H, g as we, gt as Te, h as Ee, ht as De, i as Oe, it as ke, j as Ae, jt as je, k as Me, kt as Ne, l as Pe, lt as Fe, m as Ie, mt as Le, n as Re, nt as ze, o as U, ot as W, p as Be, pt as Ve, q as He, qt as Ue, r as We, rt as Ge, s as G, st as Ke, t as qe, tn as Je, tt as Ye, u as Xe, v as Ze, vt as K, w as Qe, wt as $e, x as et, xt as tt, y as nt, yt as rt, z as it, zt as at } from "./createStyled-CVIm0K_z.js";
import { D as ot, E as q, O as st, S as J, _t as ct, at as lt, b as ut, d as dt, f as ft, gt as pt, h as mt, ht, it as gt, o as Y, s as _t, u as vt, vt as yt, x as bt, xt, y as St } from "./_virtual_mf___mfe_internal__vis_mf_2_2_mf_2_scheduler__mf_owner__239648305913839__loadShare__shared-YheFLEF6.js";
import { n as Ct, t as wt } from "./emotion-cache.browser.esm--RCZvsJA.js";
import { S as Tt, _ as Et, a as Dt, b as Ot, c as X, d as kt, f as At, g as jt, i as Mt, m as Nt, n as Pt, o as Ft, p as It, r as Lt, s as Rt, u as zt, v as Bt, x as Vt, y as Ht } from "./useMediaQuery-C2VfwHeO.js";
var Ut = {}, Wt = /* @__PURE__ */ new Map(), Gt = { insert: void 0 }, Kt = (e2, t2) => {
  let n2 = wt(e2);
  return n2.sheet = new t2({ key: n2.key, nonce: n2.sheet.nonce, container: n2.sheet.container, speedy: n2.sheet.isSpeedy, prepend: n2.sheet.prepend, insertionPoint: n2.sheet.insertionPoint }), n2;
}, Z;
if (typeof document == `object` && (Z = document.querySelector(`[name="emotion-insertion-point"]`), !Z)) {
  Z = document.createElement(`meta`), Z.setAttribute(`name`, `emotion-insertion-point`), Z.setAttribute(`content`, ``);
  let e2 = document.querySelector(`head`);
  e2 && e2.prepend(Z);
}
function qt(e2, t2) {
  if (e2 || t2) {
    class n2 extends Ct {
      insert(e3, t3) {
        return Gt.insert ? Gt.insert(e3, t3) : (this.key && this.key.endsWith(`global`) && (this.before = Z), super.insert(e3, t3));
      }
    }
    let r2 = Kt({ key: t2 ? `mui` : `css`, insertionPoint: e2 ? Z : void 0 }, n2);
    if (t2) {
      let e3 = r2.insert;
      r2.insert = (...t3) => (t3[1].styles.match(/^@layer\s+[^{]*$/) || (t3[1].styles = `@layer mui {${t3[1].styles}}`), e3(...t3));
    }
    return r2;
  }
}
function Jt(e2) {
  let { injectFirst: t2, enableCssLayer: n2, children: r2 } = e2, i2 = q(() => {
    let e3 = `${t2}-${n2}`;
    if (typeof document == `object` && Wt.has(e3)) return Wt.get(e3);
    let r3 = qt(t2, n2);
    return Wt.set(e3, r3), r3;
  }, [t2, n2]);
  return i2 ? Y(ht, { value: i2, children: r2 }) : r2;
}
function Yt(e2) {
  return e2 == null || Object.keys(e2).length === 0;
}
function Xt(e2) {
  let { styles: t2, defaultTheme: n2 = {} } = e2;
  return Y(xt, { styles: typeof t2 == `function` ? (e3) => t2(Yt(e3) ? n2 : e3) : t2 });
}
function Zt(e2) {
  let t2 = Ve(e2);
  return e2 !== t2 && t2.styles ? (t2.styles.match(/^@layer\s+[^{]*$/) || (t2.styles = `@layer global{${t2.styles}}`), t2) : e2;
}
function Qt({ styles: e2, themeId: t2, defaultTheme: n2 = {} }) {
  let r2 = Et(n2), i2 = t2 && r2[t2] || r2, a2 = typeof e2 == `function` ? e2(i2) : e2;
  return i2.modularCssLayers && (a2 = Array.isArray(a2) ? a2.map((e3) => Zt(typeof e3 == `function` ? e3(i2) : e3)) : Zt(a2)), Y(Xt, { styles: a2 });
}
function $t(e2) {
  let t2 = Vt(), n2 = Bt() || ``, r2 = Le(), { modularCssLayers: i2 } = e2, a2 = `mui.global, mui.components, mui.theme, mui.custom, mui.sx`;
  return a2 = !i2 || t2 !== null ? `` : typeof i2 == `string` ? i2.replace(/mui(?!\.)/g, a2) : `@layer ${a2};`, Tt(() => {
    var _a2, _b;
    let e3 = document.querySelector(`head`);
    if (!e3) return;
    let t3 = e3.firstChild;
    if (a2) {
      if (t3 && ((_a2 = t3.hasAttribute) == null ? void 0 : _a2.call(t3, `data-mui-layer-order`)) && t3.getAttribute(`data-mui-layer-order`) === n2) return;
      let i3 = document.createElement(`style`);
      i3.setAttribute(`data-mui-layer-order`, n2), r2 && i3.setAttribute(`nonce`, r2), i3.textContent = a2, e3.prepend(i3);
    } else (_b = e3.querySelector(`style[data-mui-layer-order="${n2}"]`)) == null ? void 0 : _b.remove();
  }, [a2, n2, r2]), a2 ? Y(Qt, { styles: a2 }) : null;
}
var en = {};
function tn(e2, t2, n2, r2 = false) {
  return q(() => {
    let i2 = e2 && t2[e2] || t2;
    if (typeof n2 == `function`) {
      let a2 = n2(i2), o2 = e2 ? { ...t2, [e2]: a2 } : a2;
      return r2 ? () => o2 : o2;
    }
    return e2 ? { ...t2, [e2]: n2 } : { ...t2, ...n2 };
  }, [e2, t2, n2, r2]);
}
function nn(e2) {
  let { children: t2, theme: n2, themeId: r2 } = e2, i2 = Vt(en), a2 = lt() || en, o2 = tn(r2, i2, n2), s2 = tn(r2, a2, n2, true), c2 = (r2 ? o2[r2] : o2).direction === `rtl`, l2 = $t(o2);
  return Y(gt, { theme: s2, children: Y(pt.Provider, { value: o2, children: Y(Ht, { value: c2, children: _t(Fe, { value: r2 ? o2[r2].components : o2.components, children: [l2, t2] }) }) }) });
}
function rn() {
}
var an = ({ key: e2, storageWindow: t2 }) => (!t2 && typeof window < `u` && (t2 = window), { get(n2) {
  if (typeof window > `u`) return;
  if (!t2) return n2;
  let r2;
  try {
    r2 = t2.localStorage.getItem(e2);
  } catch {
  }
  return r2 || n2;
}, set: (n2) => {
  if (t2) try {
    t2.localStorage.setItem(e2, n2);
  } catch {
  }
}, subscribe: (n2) => {
  if (!t2) return rn;
  let r2 = (t3) => {
    let r3 = t3.newValue;
    t3.key === e2 && n2(r3);
  };
  return t2.addEventListener(`storage`, r2), () => {
    t2.removeEventListener(`storage`, r2);
  };
} });
function on() {
}
function sn(e2) {
  if (typeof window < `u` && typeof window.matchMedia == `function` && e2 === `system`) return window.matchMedia(`(prefers-color-scheme: dark)`).matches ? `dark` : `light`;
}
function cn(e2, t2) {
  if (e2.mode === `light` || e2.mode === `system` && e2.systemMode === `light`) return t2(`light`);
  if (e2.mode === `dark` || e2.mode === `system` && e2.systemMode === `dark`) return t2(`dark`);
}
function ln(e2) {
  return cn(e2, (t2) => {
    if (t2 === `light`) return e2.lightColorScheme;
    if (t2 === `dark`) return e2.darkColorScheme;
  });
}
function un(e2) {
  let { defaultMode: t2 = `light`, defaultLightColorScheme: n2, defaultDarkColorScheme: r2, supportedColorSchemes: i2 = [], modeStorageKey: a2 = Nt, colorSchemeStorageKey: o2 = It, storageWindow: s2 = typeof window > `u` ? void 0 : window, storageManager: c2 = an, noSsr: l2 = false } = e2, u2 = i2.join(`,`), d2 = i2.length > 1, f2 = q(() => c2 == null ? void 0 : c2({ key: a2, storageWindow: s2 }), [c2, a2, s2]), p2 = q(() => c2 == null ? void 0 : c2({ key: `${o2}-light`, storageWindow: s2 }), [c2, o2, s2]), m2 = q(() => c2 == null ? void 0 : c2({ key: `${o2}-dark`, storageWindow: s2 }), [c2, o2, s2]), [h2, g2] = st(() => {
    let e3 = (f2 == null ? void 0 : f2.get(t2)) || t2, i3 = (p2 == null ? void 0 : p2.get(n2)) || n2, a3 = (m2 == null ? void 0 : m2.get(r2)) || r2;
    return { mode: e3, systemMode: sn(e3), lightColorScheme: i3, darkColorScheme: a3 };
  }), [_2, v2] = st(l2 || !d2);
  J(() => {
    v2(true);
  }, []);
  let y2 = ln(h2), b2 = St((e3) => {
    g2((n3) => {
      if (e3 === n3.mode) return n3;
      let r3 = e3 ?? t2;
      return f2 == null ? void 0 : f2.set(r3), { ...n3, mode: r3, systemMode: sn(r3) };
    });
  }, [f2, t2]), x2 = St((e3) => {
    e3 ? typeof e3 == `string` ? e3 && !u2.includes(e3) ? console.error(`\`${e3}\` does not exist in \`theme.colorSchemes\`.`) : g2((t3) => {
      let n3 = { ...t3 };
      return cn(t3, (t4) => {
        t4 === `light` && (p2 == null ? void 0 : p2.set(e3), n3.lightColorScheme = e3), t4 === `dark` && (m2 == null ? void 0 : m2.set(e3), n3.darkColorScheme = e3);
      }), n3;
    }) : g2((t3) => {
      let i3 = { ...t3 }, a3 = e3.light === null ? n2 : e3.light, o3 = e3.dark === null ? r2 : e3.dark;
      return a3 && (u2.includes(a3) ? (i3.lightColorScheme = a3, p2 == null ? void 0 : p2.set(a3)) : console.error(`\`${a3}\` does not exist in \`theme.colorSchemes\`.`)), o3 && (u2.includes(o3) ? (i3.darkColorScheme = o3, m2 == null ? void 0 : m2.set(o3)) : console.error(`\`${o3}\` does not exist in \`theme.colorSchemes\`.`)), i3;
    }) : g2((e4) => (p2 == null ? void 0 : p2.set(n2), m2 == null ? void 0 : m2.set(r2), { ...e4, lightColorScheme: n2, darkColorScheme: r2 }));
  }, [u2, p2, m2, n2, r2]), S2 = St((e3) => {
    h2.mode === `system` && g2((t3) => {
      let n3 = (e3 == null ? void 0 : e3.matches) ? `dark` : `light`;
      return t3.systemMode === n3 ? t3 : { ...t3, systemMode: n3 };
    });
  }, [h2.mode]), C2 = ot(S2);
  return C2.current = S2, J(() => {
    if (typeof window.matchMedia != `function` || !d2) return;
    let e3 = (...e4) => C2.current(...e4), t3 = window.matchMedia(`(prefers-color-scheme: dark)`);
    return t3.addListener(e3), e3(t3), () => {
      t3.removeListener(e3);
    };
  }, [d2]), J(() => {
    if (d2) {
      let e3 = (f2 == null ? void 0 : f2.subscribe((e4) => {
        (!e4 || [`light`, `dark`, `system`].includes(e4)) && b2(e4 || t2);
      })) || on, n3 = (p2 == null ? void 0 : p2.subscribe((e4) => {
        (!e4 || u2.match(e4)) && x2({ light: e4 });
      })) || on, r3 = (m2 == null ? void 0 : m2.subscribe((e4) => {
        (!e4 || u2.match(e4)) && x2({ dark: e4 });
      })) || on;
      return () => {
        e3(), n3(), r3();
      };
    }
  }, [x2, b2, u2, t2, s2, d2, f2, p2, m2]), { ...h2, mode: _2 ? h2.mode : void 0, systemMode: _2 ? h2.systemMode : void 0, colorScheme: _2 ? y2 : void 0, setMode: b2, setColorScheme: x2 };
}
var dn = `*{-webkit-transition:none!important;-moz-transition:none!important;-o-transition:none!important;-ms-transition:none!important;transition:none!important}`;
function fn(e2) {
  let { themeId: t2, theme: n2 = {}, modeStorageKey: r2 = Nt, colorSchemeStorageKey: i2 = It, disableTransitionOnChange: a2 = false, defaultColorScheme: o2, resolveTheme: s2 } = e2, c2 = { allColorSchemes: [], colorScheme: void 0, darkColorScheme: void 0, lightColorScheme: void 0, mode: void 0, setColorScheme: () => {
  }, setMode: () => {
  }, systemMode: void 0 }, l2 = ft(void 0), u2 = () => ut(l2) || c2, d2 = {}, f2 = {};
  function p2(e3) {
    var _a2, _b, _c, _d;
    let { children: c3, theme: u3, modeStorageKey: p3 = r2, colorSchemeStorageKey: m3 = i2, disableTransitionOnChange: h3 = a2, storageManager: g2, storageWindow: _2 = typeof window > `u` ? void 0 : window, documentNode: v2 = typeof document > `u` ? void 0 : document, colorSchemeNode: y2 = typeof document > `u` ? void 0 : document.documentElement, disableNestedContext: b2 = false, disableStyleSheetGeneration: x2 = false, defaultMode: S2 = `system`, forceThemeRerender: C2 = false, noSsr: ee2 } = e3, w2 = ot(false), T2 = Le(), te2 = lt(), E2 = ut(l2), D2 = !!E2 && !b2, ne2 = q(() => u3 || (typeof n2 == `function` ? n2() : n2), [u3]), re2 = ne2[t2], O2 = re2 || ne2, { colorSchemes: k2 = d2, components: ie2 = f2, cssVarPrefix: A2 } = O2, ae2 = Object.keys(k2).filter((e4) => !!k2[e4]).join(`,`), j2 = q(() => ae2.split(`,`), [ae2]), oe2 = typeof o2 == `string` ? o2 : o2.light, M2 = typeof o2 == `string` ? o2 : o2.dark, { mode: se2, setMode: N2, systemMode: P2, lightColorScheme: ce2, darkColorScheme: le2, colorScheme: ue2, setColorScheme: de2 } = un({ supportedColorSchemes: j2, defaultLightColorScheme: oe2, defaultDarkColorScheme: M2, modeStorageKey: p3, colorSchemeStorageKey: m3, defaultMode: k2[oe2] && k2[M2] ? S2 : ((_b = (_a2 = k2[O2.defaultColorScheme]) == null ? void 0 : _a2.palette) == null ? void 0 : _b.mode) || ((_c = O2.palette) == null ? void 0 : _c.mode), storageManager: g2, storageWindow: _2, noSsr: ee2 }), F2 = se2, I2 = ue2;
    D2 && (F2 = E2.mode, I2 = E2.colorScheme);
    let L2 = I2 || O2.defaultColorScheme;
    O2.vars && !C2 && (L2 = O2.defaultColorScheme);
    let R2 = q(() => {
      var _a3;
      let e4 = ((_a3 = O2.generateThemeVars) == null ? void 0 : _a3.call(O2)) || O2.vars, t3 = { ...O2, components: ie2, colorSchemes: k2, cssVarPrefix: A2, vars: e4 };
      if (typeof t3.generateSpacing == `function` && (t3.spacing = t3.generateSpacing()), L2) {
        let e5 = k2[L2];
        e5 && typeof e5 == `object` && Object.keys(e5).forEach((n3) => {
          e5[n3] && typeof e5[n3] == `object` ? t3[n3] = { ...t3[n3], ...e5[n3] } : t3[n3] = e5[n3];
        });
      }
      return s2 ? s2(t3) : t3;
    }, [O2, L2, ie2, k2, A2]), z2 = O2.colorSchemeSelector;
    Tt(() => {
      if (I2 && y2 && z2 && z2 !== `media`) {
        let e4 = z2, t3 = z2;
        if (e4 === `class` && (t3 = `.%s`), e4 === `data` && (t3 = `[data-%s]`), (e4 == null ? void 0 : e4.startsWith(`data-`)) && !e4.includes(`%s`) && (t3 = `[${e4}="%s"]`), t3.startsWith(`.`)) y2.classList.remove(...j2.map((e5) => t3.substring(1).replace(`%s`, e5))), y2.classList.add(t3.substring(1).replace(`%s`, I2));
        else {
          let e5 = t3.replace(`%s`, I2).match(/\[([^\]]+)\]/);
          if (e5) {
            let [t4, n3] = e5[1].split(`=`);
            n3 || j2.forEach((e6) => {
              y2.removeAttribute(t4.replace(I2, e6));
            }), y2.setAttribute(t4, n3 ? n3.replace(/"|'/g, ``) : ``);
          } else y2.setAttribute(t3, I2);
        }
      }
    }, [I2, z2, y2, j2]), J(() => {
      let e4;
      if (h3 && w2.current && v2) {
        let t3 = v2.createElement(`style`);
        T2 && t3.setAttribute(`nonce`, T2), t3.appendChild(v2.createTextNode(dn)), v2.head.appendChild(t3), window.getComputedStyle(v2.body), e4 = setTimeout(() => {
          v2.head.removeChild(t3);
        }, 1);
      }
      return () => {
        clearTimeout(e4);
      };
    }, [I2, h3, v2, T2]), J(() => (w2.current = true, () => {
      w2.current = false;
    }), []);
    let fe2 = q(() => ({ allColorSchemes: j2, colorScheme: I2, darkColorScheme: le2, lightColorScheme: ce2, mode: F2, setColorScheme: de2, setMode: N2, systemMode: P2 }), [j2, I2, le2, ce2, F2, de2, N2, P2, R2.colorSchemeSelector]), pe2 = true;
    (x2 || O2.cssVariables === false || D2 && (te2 == null ? void 0 : te2.cssVarPrefix) === A2) && (pe2 = false);
    let B2 = _t(bt, { children: [Y(nn, { themeId: re2 ? t2 : void 0, theme: R2, children: c3 }), pe2 && Y(Xt, { styles: ((_d = R2.generateStyleSheets) == null ? void 0 : _d.call(R2)) || [] })] });
    return D2 ? B2 : Y(l2.Provider, { value: fe2, children: B2 });
  }
  let m2 = typeof o2 == `string` ? o2 : o2.light, h2 = typeof o2 == `string` ? o2 : o2.dark;
  return { CssVarsProvider: p2, useColorScheme: u2, getInitColorSchemeScript: (e3) => jt({ colorSchemeStorageKey: i2, defaultLightColorScheme: m2, defaultDarkColorScheme: h2, modeStorageKey: r2, ...e3 }) };
}
function pn({ colorSchemeSelector: e2 = `[${At}="%s"]`, ...t2 }) {
  let n2 = t2, r2 = Xe(n2, { ...t2, prefix: t2.cssVarPrefix, colorSchemeSelector: e2 });
  return n2.vars = r2.vars, n2.generateThemeVars = r2.generateThemeVars, n2.generateStyleSheets = r2.generateStyleSheets, n2.colorSchemeSelector = e2, n2.getColorSchemeSelector = Pe(e2), n2.internal_cache = {}, n2;
}
var mn = (e2) => {
  var _a2;
  let t2 = { systemProps: {}, otherProps: {} }, n2 = ((_a2 = e2 == null ? void 0 : e2.theme) == null ? void 0 : _a2.unstable_sxConfig) ?? Ee;
  return Object.keys(e2).forEach((r2) => {
    n2[r2] ? t2.systemProps[r2] = e2[r2] : t2.otherProps[r2] = e2[r2];
  }), t2;
};
function hn(e2) {
  let { sx: t2, ...r2 } = e2, { systemProps: i2, otherProps: a2 } = mn(r2), o2;
  return o2 = Array.isArray(t2) ? [i2, ...t2] : typeof t2 == `function` ? (...e3) => {
    let r3 = t2(...e3);
    return n(r3) ? { ...i2, ...r3 } : i2;
  } : { ...i2, ...t2 }, { ...a2, sx: o2 };
}
var gn = Lt();
function _n(e2) {
  return G(`MuiGrid`, e2);
}
var vn = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10], yn = [`column-reverse`, `column`, `row-reverse`, `row`], bn = [`nowrap`, `wrap-reverse`, `wrap`], Q = [`auto`, `grow`, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], xn = U(`MuiGrid`, [`root`, `container`, `item`, ...vn.map((e2) => `spacing-xs-${e2}`), ...yn.map((e2) => `direction-xs-${e2}`), ...bn.map((e2) => `wrap-xs-${e2}`), ...Q.map((e2) => `grid-xs-${e2}`), ...Q.map((e2) => `grid-sm-${e2}`), ...Q.map((e2) => `grid-md-${e2}`), ...Q.map((e2) => `grid-lg-${e2}`), ...Q.map((e2) => `grid-xl-${e2}`)]), Sn = f({ prop: `displayPrint`, cssProperty: false, transform: (e2) => ({ "@media print": { display: e2 } }) }), Cn = f({ prop: `display` }), wn = f({ prop: `overflow` }), Tn = f({ prop: `textOverflow` }), En = f({ prop: `visibility` }), Dn = f({ prop: `whiteSpace` }), On = W(Sn, Cn, wn, Tn, En, Dn), kn = f({ prop: `flexBasis` }), An = f({ prop: `flexDirection` }), jn = f({ prop: `flexWrap` }), Mn = f({ prop: `justifyContent` }), Nn = f({ prop: `alignItems` }), Pn = f({ prop: `alignContent` }), Fn = f({ prop: `order` }), In = f({ prop: `flex` }), Ln = f({ prop: `flexGrow` }), Rn = f({ prop: `flexShrink` }), zn = f({ prop: `alignSelf` }), Bn = f({ prop: `justifyItems` }), Vn = f({ prop: `justifySelf` }), Hn = W(kn, An, jn, Mn, Nn, Pn, Fn, In, Ln, Rn, zn, Bn, Vn), Un = f({ prop: `position` }), Wn = f({ prop: `zIndex`, themeKey: `zIndex` }), Gn = f({ prop: `top` }), Kn = f({ prop: `right` }), qn = f({ prop: `bottom` }), Jn = f({ prop: `left` }), Yn = W(Un, Wn, Gn, Kn, qn, Jn), Xn = f({ prop: `boxShadow`, themeKey: `shadows` }), Zn = f({ prop: `fontFamily`, themeKey: `typography` }), Qn = f({ prop: `fontSize`, themeKey: `typography` }), $n = f({ prop: `fontStyle`, themeKey: `typography` }), er = f({ prop: `fontWeight`, themeKey: `typography` }), tr = f({ prop: `letterSpacing` }), nr = f({ prop: `textTransform` }), rr = f({ prop: `lineHeight` }), ir = f({ prop: `textAlign` }), ar = f({ prop: `typography`, cssProperty: false, themeKey: `typography` }), or = W(ar, Zn, Qn, $n, er, tr, rr, ir, nr), sr = { borders: Ge, display: On, flexbox: Hn, grid: k, positions: Yn, palette: r, shadows: Xn, sizing: Qe, spacing: c, typography: or }, cr = Object.keys(sr).reduce((e2, t2) => {
  let n2 = sr[t2];
  for (let t3 of n2.filterProps) e2[t3] = n2;
  return e2;
}, {});
function lr(e2, t2, n2) {
  let r2 = { [e2]: t2, theme: n2 }, i2 = cr[e2];
  return i2 ? i2(r2) : { [e2]: t2 };
}
function ur(e2 = {}) {
  let { themeId: t2, defaultTheme: n2, defaultClassName: r2 = `MuiBox-root`, generateClassName: i2 } = e2, a2 = De(`div`, { shouldForwardProp: (e3) => e3 !== `theme` && e3 !== `sx` && e3 !== `as` })(Be);
  return mt(function(e3, o2) {
    let s2 = Et(n2), { className: c2, component: l2 = `div`, ...u2 } = e3;
    return Y(a2, { as: l2, ref: o2, className: H(c2, i2 ? i2(r2) : r2), theme: t2 && s2[t2] || s2, ...u2 });
  });
}
var dr = U(`MuiBox`, [`root`]), fr = ur({ defaultClassName: dr.root, generateClassName: ye.generate }), pr = { theme: void 0 };
function mr(e2) {
  let t2, n2;
  return function(r2) {
    let i2 = t2;
    return (i2 === void 0 || r2.theme !== n2) && (pr.theme = r2.theme, i2 = Oe(e2(pr)), t2 = i2, n2 = r2.theme), i2;
  };
}
function hr(e2 = ``) {
  function t2(...n2) {
    if (!n2.length) return ``;
    let r2 = n2[0];
    return typeof r2 == `string` && !r2.match(/(#|\(|\)|(-?(\d*\.)?\d+)(px|em|%|ex|ch|rem|vw|vh|vmin|vmax|cm|mm|in|pt|pc))|^(-?(\d*\.)?\d+)$|(\d+ \d+ \d+)/) ? `, var(--${e2 ? `${e2}-` : ``}${r2}${t2(...n2.slice(1))})` : `, ${r2}`;
  }
  return (n2, ...r2) => `var(--${e2 ? `${e2}-` : ``}${n2}${t2(...r2)})`;
}
var gr = `9.6.0`, _r = V(), vr = X(`div`, { name: `MuiContainer`, slot: `Root`, overridesResolver: (e2, t2) => {
  let { ownerState: n2 } = e2;
  return [t2.root, t2[`maxWidth${u(String(n2.maxWidth))}`], n2.fixed && t2.fixed, n2.disableGutters && t2.disableGutters];
} }), yr = (e2) => zt({ props: e2, name: `MuiContainer`, defaultTheme: _r }), br = (e2, t2) => {
  let n2 = (e3) => G(t2, e3), { classes: r2, fixed: i2, disableGutters: a2, maxWidth: o2 } = e2, s2 = { root: [`root`, o2 && `maxWidth${u(String(o2))}`, i2 && `fixed`, a2 && `disableGutters`] };
  return he(s2, n2, r2);
};
function xr(e2 = {}) {
  let { createStyledComponent: t2 = vr, useThemeProps: n2 = yr, componentName: r2 = `MuiContainer` } = e2, i2 = t2(({ theme: e3, ownerState: t3 }) => ({ width: `100%`, marginLeft: `auto`, boxSizing: `border-box`, marginRight: `auto`, ...!t3.disableGutters && { paddingLeft: e3.spacing(2), paddingRight: e3.spacing(2), [e3.breakpoints.up(`sm`)]: { paddingLeft: e3.spacing(3), paddingRight: e3.spacing(3) } } }), ({ theme: e3, ownerState: t3 }) => t3.fixed && Object.keys(e3.breakpoints.values).reduce((t4, n3) => {
    let r3 = n3, i3 = e3.breakpoints.values[r3];
    return i3 !== 0 && (t4[e3.breakpoints.up(r3)] = { maxWidth: `${i3}${e3.breakpoints.unit}` }), t4;
  }, {}), ({ theme: e3, ownerState: t3 }) => ({ ...t3.maxWidth === `xs` && { [e3.breakpoints.up(`xs`)]: { maxWidth: Math.max(e3.breakpoints.values.xs, 444) } }, ...t3.maxWidth && t3.maxWidth !== `xs` && { [e3.breakpoints.up(t3.maxWidth)]: { maxWidth: `${e3.breakpoints.values[t3.maxWidth]}${e3.breakpoints.unit}` } } }));
  return mt(function(e3, t3) {
    let a2 = n2(e3), { className: o2, component: s2 = `div`, disableGutters: c2 = false, fixed: l2 = false, maxWidth: u2 = `lg`, classes: d2, ...f2 } = a2, p2 = { ...a2, component: s2, disableGutters: c2, fixed: l2, maxWidth: u2 }, m2 = br(p2, r2);
    return Y(i2, { as: s2, ownerState: p2, className: H(m2.root, o2), ref: t3, ...f2 });
  });
}
var Sr = xr();
function Cr(e2) {
  return G(`MuiContainer`, e2);
}
var wr = U(`MuiContainer`, [`root`, `disableGutters`, `fixed`, `maxWidthXs`, `maxWidthSm`, `maxWidthMd`, `maxWidthLg`, `maxWidthXl`]), Tr = V(), Er = X(`div`, { name: `MuiStack`, slot: `Root` });
function Dr(e2) {
  return zt({ props: e2, name: `MuiStack`, defaultTheme: Tr });
}
function Or(e2, t2) {
  let n2 = vt.toArray(e2).filter(Boolean);
  return n2.reduce((e3, r2, i2) => (e3.push(r2), i2 < n2.length - 1 && e3.push(dt(t2, { key: `separator-${i2}` })), e3), []);
}
var kr = (e2) => ({ row: `Left`, "row-reverse": `Right`, column: `Top`, "column-reverse": `Bottom` })[e2], Ar = ({ ownerState: e2, theme: t2 }) => {
  let n2 = { display: `flex`, flexDirection: `column`, ...O({ theme: t2 }, i({ values: e2.direction, breakpoints: t2.breakpoints.values }), (e3) => ({ flexDirection: e3 })) };
  if (e2.spacing) {
    let r2 = Te(t2), a2 = Object.keys(t2.breakpoints.values).reduce((t3, n3) => ((typeof e2.spacing == `object` && e2.spacing[n3] != null || typeof e2.direction == `object` && e2.direction[n3] != null) && (t3[n3] = true), t3), {}), o2 = i({ values: e2.direction, base: a2 }), s2 = i({ values: e2.spacing, base: a2 });
    typeof o2 == `object` && Object.keys(o2).forEach((e3, t3, n3) => {
      if (!o2[e3]) {
        let r3 = t3 > 0 ? o2[n3[t3 - 1]] : `column`;
        o2[e3] = r3;
      }
    }), n2 = ae(n2, O({ theme: t2 }, s2, (t3, n3) => e2.useFlexGap ? { gap: K(r2, t3) } : { "& > :not(style):not(style)": { margin: 0 }, "& > :not(style) ~ :not(style)": { [`margin${kr(n3 && typeof o2 == `object` ? o2[n3] : e2.direction)}`]: K(r2, t3) } }));
  }
  return n2 = Ne(t2.breakpoints, n2), n2;
};
function jr(e2 = {}) {
  let { createStyledComponent: t2 = Er, useThemeProps: n2 = Dr, componentName: r2 = `MuiStack` } = e2, i2 = () => he({ root: [`root`] }, (e3) => G(r2, e3), {}), a2 = t2(Ar);
  return mt(function(e3, t3) {
    let { component: r3 = `div`, direction: o2 = `column`, spacing: s2 = 0, divider: c2, children: l2, className: u2, useFlexGap: d2 = false, ...f2 } = n2(e3), p2 = { direction: o2, spacing: s2, useFlexGap: d2 }, m2 = i2();
    return Y(a2, { as: r3, ownerState: p2, ref: t3, className: H(m2.root, u2), ...f2, children: c2 ? Or(l2, c2) : l2 });
  });
}
var Mr = jr();
function Nr(e2) {
  return G(`MuiStack`, e2);
}
var Pr = U(`MuiStack`, [`root`]), Fr = e({ Box: () => fr, Container: () => Sr, GlobalStyles: () => Qt, Grid: () => gn, RtlProvider: () => Ht, Stack: () => Mr, StyledEngineProvider: () => Jt, ThemeProvider: () => nn, alignContent: () => Pn, alignItems: () => Nn, alignSelf: () => zn, alpha: () => ne, backgroundColor: () => l, bgcolor: () => re, blend: () => ie, border: () => h, borderBottom: () => C, borderBottomColor: () => He, borderColor: () => x, borderLeft: () => z, borderLeftColor: () => L, borderRadius: () => pe, borderRight: () => A, borderRightColor: () => t, borderTop: () => Ce, borderTopColor: () => Ye, borderTransform: () => ze, borders: () => Ge, bottom: () => qn, boxClasses: () => dr, boxSizing: () => we, breakpoints: () => je, color: () => Me, colorChannel: () => m, columnGap: () => te, compose: () => W, containerClasses: () => wr, createBox: () => ur, createBreakpoints: () => Se, createContainer: () => xr, createGrid: () => Lt, createSpacing: () => Ke, createStack: () => jr, createStyled: () => qe, createTheme: () => V, createUnarySpacing: () => Te, createUnaryUnit: () => me, css: () => ct, cssContainerQueries: () => E, darken: () => b, decomposeColor: () => T, display: () => On, emphasize: () => oe, experimental_sx: () => Ir, flex: () => In, flexBasis: () => kn, flexDirection: () => An, flexGrow: () => Ln, flexShrink: () => Rn, flexWrap: () => jn, flexbox: () => Hn, fontFamily: () => Zn, fontSize: () => Qn, fontStyle: () => $n, fontWeight: () => er, gap: () => D, getContainerUtilityClass: () => Cr, getContrastRatio: () => at, getGridUtilityClass: () => _n, getLuminance: () => o, getPath: () => $e, getStackUtilityClass: () => Nr, getStyleValue: () => P, getThemeProps: () => kt, getValue: () => K, grid: () => k, gridArea: () => p, gridAutoColumns: () => y, gridAutoFlow: () => w, gridAutoRows: () => j, gridClasses: () => xn, gridColumn: () => it, gridRow: () => a, gridTemplateAreas: () => ue, gridTemplateColumns: () => _, gridTemplateRows: () => ce, handleBreakpoints: () => O, height: () => B, hexToRgb: () => de, hslToRgb: () => v, justifyContent: () => Mn, justifyItems: () => Bn, justifySelf: () => Vn, keyframes: () => yt, left: () => Jn, letterSpacing: () => tr, lighten: () => le, lineHeight: () => rr, major: () => 9, margin: () => rt, marginKeys: () => ve, maxHeight: () => Ze, maxWidth: () => nt, mergeBreakpointsInOrder: () => Ne, minHeight: () => _e, minWidth: () => et, minor: () => 6, order: () => Fn, outline: () => ke, outlineColor: () => ge, padding: () => tt, paddingKeys: () => se, palette: () => r, paletteTransform: () => Ae, patch: () => 0, position: () => Un, positions: () => Yn, prerelease: () => void 0, private_safeAlpha: () => I, private_safeColorChannel: () => g, private_safeDarken: () => ee, private_safeEmphasize: () => Ue, private_safeLighten: () => S, recomposeColor: () => fe, responsivePropType: () => Ut, rgbToHex: () => R, right: () => Kn, rowGap: () => F, shadows: () => Xn, shape: () => be, shouldForwardProp: () => Re, sizeHeight: () => M, sizeWidth: () => s, sizing: () => Qe, sizingTransform: () => N, spacing: () => c, stackClasses: () => Pr, style: () => f, styled: () => X, systemDefaultTheme: () => We, textAlign: () => ir, textTransform: () => nr, top: () => Gn, typography: () => or, typographyVariant: () => ar, unstable_createCssVarsProvider: () => fn, unstable_createCssVarsTheme: () => pn, unstable_createGetCssVar: () => hr, unstable_createStyleFunctionSx: () => Ie, unstable_cssVarsParser: () => xe, unstable_defaultSxConfig: () => Ee, unstable_extendSxProp: () => hn, unstable_generateDirectionClasses: () => Mt, unstable_generateSizeClassNames: () => Dt, unstable_generateSpacingClassNames: () => Ft, unstable_getThemeValue: () => lr, unstable_memoTheme: () => mr, unstable_prepareCssVars: () => Xe, unstable_resolveBreakpointValues: () => i, unstable_styleFunctionSx: () => Be, unstable_traverseBreakpoints: () => Rt, useMediaQuery: () => Pt, useRtl: () => Ot, useTheme: () => Et, useThemeProps: () => zt, useThemeWithoutDefault: () => Vt, version: () => gr, width: () => d, zIndex: () => Wn });
function Ir() {
  throw Error(Je(19));
}
var $ = Fr, Lr = $.experimental_sx, Rr = $.css, zr = $.keyframes, Br = $.StyledEngineProvider, Vr = $.GlobalStyles, Hr = $.borders, Ur = $.breakpoints, Wr = $.cssContainerQueries, Gr = $.handleBreakpoints, Kr = $.mergeBreakpointsInOrder, qr = $.unstable_resolveBreakpointValues, Jr = $.compose, Yr = $.display, Xr = $.flexbox, Zr = $.grid, Qr = $.palette, $r = $.positions, ei = $.shadows, ti = $.sizing, ni = $.spacing, ri = $.style, ii = $.getPath, ai = $.getStyleValue, oi = $.typography, si = $.unstable_styleFunctionSx, ci = $.unstable_createStyleFunctionSx, li = $.unstable_extendSxProp, ui = $.unstable_defaultSxConfig, di = $.unstable_getThemeValue, fi = $.Box, pi = $.createBox, mi = $.createStyled, hi = $.styled, gi = $.createTheme, _i = $.createBreakpoints, vi = $.createSpacing, yi = $.shape, bi = $.useThemeProps, xi = $.getThemeProps, Si = $.useTheme, Ci = $.useThemeWithoutDefault, wi = $.useMediaQuery, Ti = $.ThemeProvider, Ei = $.unstable_memoTheme, Di = $.unstable_createCssVarsProvider, Oi = $.unstable_createGetCssVar, ki = $.unstable_cssVarsParser, Ai = $.unstable_prepareCssVars, ji = $.unstable_createCssVarsTheme, Mi = $.responsivePropType, Ni = $.RtlProvider, Pi = $.createContainer, Fi = $.Container, Ii = $.Grid, Li = $.Stack, Ri = $.borderTransform, zi = $.border, Bi = $.borderTop, Vi = $.borderRight, Hi = $.borderBottom, Ui = $.borderLeft, Wi = $.borderColor, Gi = $.borderTopColor, Ki = $.borderRightColor, qi = $.borderBottomColor, Ji = $.borderLeftColor, Yi = $.outline, Xi = $.outlineColor, Zi = $.borderRadius, Qi = $.flexBasis, $i = $.flexDirection, ea = $.flexWrap, ta = $.justifyContent, na = $.alignItems, ra = $.alignContent, ia = $.order, aa = $.flex, oa = $.flexGrow, sa = $.flexShrink, ca = $.alignSelf, la = $.justifyItems, ua = $.justifySelf, da = $.gap, fa = $.columnGap, pa = $.rowGap, ma = $.gridColumn, ha = $.gridRow, ga = $.gridAutoFlow, _a = $.gridAutoColumns, va = $.gridAutoRows, ya = $.gridTemplateColumns, ba = $.gridTemplateRows, xa = $.gridTemplateAreas, Sa = $.gridArea, Ca = $.paletteTransform, wa = $.color, Ta = $.bgcolor, Ea = $.backgroundColor, Da = $.position, Oa = $.zIndex, ka = $.top, Aa = $.right, ja = $.bottom, Ma = $.left, Na = $.sizingTransform, Pa = $.width, Fa = $.maxWidth, Ia = $.minWidth, La = $.height, Ra = $.maxHeight, za = $.minHeight, Ba = $.sizeWidth, Va = $.sizeHeight, Ha = $.boxSizing, Ua = $.marginKeys, Wa = $.paddingKeys, Ga = $.createUnaryUnit, Ka = $.createUnarySpacing, qa = $.getValue, Ja = $.margin, Ya = $.padding, Xa = $.fontFamily, Za = $.fontSize, Qa = $.fontStyle, $a = $.fontWeight, eo = $.letterSpacing, to = $.textTransform, no = $.lineHeight, ro = $.textAlign, io = $.typographyVariant, ao = $.boxClasses, oo = $.systemDefaultTheme, so = $.shouldForwardProp, co = $.hexToRgb, lo = $.decomposeColor, uo = $.colorChannel, fo = $.private_safeColorChannel, po = $.recomposeColor, mo = $.rgbToHex, ho = $.hslToRgb, go = $.getLuminance, _o = $.getContrastRatio, vo = $.alpha, yo = $.private_safeAlpha, bo = $.darken, xo = $.private_safeDarken, So = $.lighten, Co = $.private_safeLighten, wo = $.emphasize, To = $.private_safeEmphasize, Eo = $.blend, Do = $.useRtl, Oo = $.version, ko = $.major, Ao = $.minor, jo = $.patch, Mo = $.prerelease, No = $.containerClasses, Po = $.getContainerUtilityClass, Fo = $.createGrid, Io = $.gridClasses, Lo = $.unstable_traverseBreakpoints, Ro = $.unstable_generateDirectionClasses, zo = $.unstable_generateSizeClassNames, Bo = $.unstable_generateSpacingClassNames, Vo = $.getGridUtilityClass, Ho = $.createStack, Uo = $.stackClasses, Wo = $.getStackUtilityClass, Go = Reflect.get(Fr, `default`) ?? Fr;
export {
  fi as Box,
  Fi as Container,
  Vr as GlobalStyles,
  Ii as Grid,
  Ni as RtlProvider,
  Li as Stack,
  Br as StyledEngineProvider,
  Ti as ThemeProvider,
  ra as alignContent,
  na as alignItems,
  ca as alignSelf,
  vo as alpha,
  Ea as backgroundColor,
  Ta as bgcolor,
  Eo as blend,
  zi as border,
  Hi as borderBottom,
  qi as borderBottomColor,
  Wi as borderColor,
  Ui as borderLeft,
  Ji as borderLeftColor,
  Zi as borderRadius,
  Vi as borderRight,
  Ki as borderRightColor,
  Bi as borderTop,
  Gi as borderTopColor,
  Ri as borderTransform,
  Hr as borders,
  ja as bottom,
  ao as boxClasses,
  Ha as boxSizing,
  Ur as breakpoints,
  wa as color,
  uo as colorChannel,
  fa as columnGap,
  Jr as compose,
  No as containerClasses,
  pi as createBox,
  _i as createBreakpoints,
  Pi as createContainer,
  Fo as createGrid,
  vi as createSpacing,
  Ho as createStack,
  mi as createStyled,
  gi as createTheme,
  Ka as createUnarySpacing,
  Ga as createUnaryUnit,
  Rr as css,
  Wr as cssContainerQueries,
  bo as darken,
  lo as decomposeColor,
  Go as default,
  Yr as display,
  wo as emphasize,
  Lr as experimental_sx,
  aa as flex,
  Qi as flexBasis,
  $i as flexDirection,
  oa as flexGrow,
  sa as flexShrink,
  ea as flexWrap,
  Xr as flexbox,
  Xa as fontFamily,
  Za as fontSize,
  Qa as fontStyle,
  $a as fontWeight,
  da as gap,
  Po as getContainerUtilityClass,
  _o as getContrastRatio,
  Vo as getGridUtilityClass,
  go as getLuminance,
  ii as getPath,
  Wo as getStackUtilityClass,
  ai as getStyleValue,
  xi as getThemeProps,
  qa as getValue,
  Zr as grid,
  Sa as gridArea,
  _a as gridAutoColumns,
  ga as gridAutoFlow,
  va as gridAutoRows,
  Io as gridClasses,
  ma as gridColumn,
  ha as gridRow,
  xa as gridTemplateAreas,
  ya as gridTemplateColumns,
  ba as gridTemplateRows,
  Gr as handleBreakpoints,
  La as height,
  co as hexToRgb,
  ho as hslToRgb,
  ta as justifyContent,
  la as justifyItems,
  ua as justifySelf,
  zr as keyframes,
  Ma as left,
  eo as letterSpacing,
  So as lighten,
  no as lineHeight,
  ko as major,
  Ja as margin,
  Ua as marginKeys,
  Ra as maxHeight,
  Fa as maxWidth,
  Kr as mergeBreakpointsInOrder,
  za as minHeight,
  Ia as minWidth,
  Ao as minor,
  ia as order,
  Yi as outline,
  Xi as outlineColor,
  Ya as padding,
  Wa as paddingKeys,
  Qr as palette,
  Ca as paletteTransform,
  jo as patch,
  Da as position,
  $r as positions,
  Mo as prerelease,
  yo as private_safeAlpha,
  fo as private_safeColorChannel,
  xo as private_safeDarken,
  To as private_safeEmphasize,
  Co as private_safeLighten,
  po as recomposeColor,
  Mi as responsivePropType,
  mo as rgbToHex,
  Aa as right,
  pa as rowGap,
  ei as shadows,
  yi as shape,
  so as shouldForwardProp,
  Va as sizeHeight,
  Ba as sizeWidth,
  ti as sizing,
  Na as sizingTransform,
  ni as spacing,
  Uo as stackClasses,
  ri as style,
  hi as styled,
  oo as systemDefaultTheme,
  ro as textAlign,
  to as textTransform,
  ka as top,
  oi as typography,
  io as typographyVariant,
  Di as unstable_createCssVarsProvider,
  ji as unstable_createCssVarsTheme,
  Oi as unstable_createGetCssVar,
  ci as unstable_createStyleFunctionSx,
  ki as unstable_cssVarsParser,
  ui as unstable_defaultSxConfig,
  li as unstable_extendSxProp,
  Ro as unstable_generateDirectionClasses,
  zo as unstable_generateSizeClassNames,
  Bo as unstable_generateSpacingClassNames,
  di as unstable_getThemeValue,
  Ei as unstable_memoTheme,
  Ai as unstable_prepareCssVars,
  qr as unstable_resolveBreakpointValues,
  si as unstable_styleFunctionSx,
  Lo as unstable_traverseBreakpoints,
  wi as useMediaQuery,
  Do as useRtl,
  Si as useTheme,
  bi as useThemeProps,
  Ci as useThemeWithoutDefault,
  Oo as version,
  Pa as width,
  Oa as zIndex
};
