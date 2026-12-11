var e = function(e2, t2) {
  return new URL(e2, t2).href;
}, t = {}, n = {}, r = function(e2) {
  return e2.pathname.endsWith(`.css`);
}, i = function(e2, t2, n2) {
  if (t2 in e2) return e2[t2];
  let r2 = n2();
  if (!r2) {
    e2[t2] = void 0;
    return;
  }
  let i2 = r2.then(() => {
    e2[t2] = void 0;
  }, (n3) => {
    throw delete e2[t2], n3;
  });
  return e2[t2] = i2, i2;
}, a = function(a2, o, s) {
  let c = Promise.resolve();
  if (o && o.length > 0) {
    let d = function(e2) {
      return Promise.all(e2.map((e3) => Promise.resolve(e3).then((e4) => ({ status: `fulfilled`, value: e4 }), (e4) => ({ status: `rejected`, reason: e4 }))));
    }, f = function(e2) {
      return import.meta.resolve ? new URL(import.meta.resolve(e2)) : new URL(e2, import.meta.url);
    };
    let a3, l2 = document.querySelector(`meta[property=csp-nonce]`), u = (l2 == null ? void 0 : l2.nonce) || (l2 == null ? void 0 : l2.getAttribute(`nonce`));
    c = d(o.map((o2) => {
      o2 = e(o2, s);
      let c2 = f(o2), l3 = r(c2);
      return i(t, c2.href, () => {
        if (a3 === void 0) {
          a3 = { all: /* @__PURE__ */ new Set(), styles: /* @__PURE__ */ new Set() };
          let e3 = document.getElementsByTagName(`link`);
          for (let t3 = e3.length - 1; t3 >= 0; t3--) {
            let n2 = e3[t3];
            a3.all.add(n2.href), n2.rel === `stylesheet` && a3.styles.add(n2.href);
          }
        }
        let e2 = l3 ? a3.styles : a3.all, t2 = l3 ? n[c2.href] : void 0;
        if (!t2 && e2.has(c2.href)) return;
        let r2 = document.createElement(`link`);
        if (r2.rel = l3 ? `stylesheet` : `modulepreload`, l3 || (r2.as = `script`), r2.crossOrigin = ``, r2.href = c2.href, u && r2.setAttribute(`nonce`, u), t2 && delete n[c2.href], (t2 == null ? void 0 : t2.isConnected) ? t2.replaceWith(r2) : document.head.appendChild(r2), l3) return new Promise((e3, t3) => {
          let i2 = (a4) => {
            r2.removeEventListener(`load`, i2), r2.removeEventListener(`error`, i2), a4.type === `error` ? (n[c2.href] = r2, t3(Error(`Unable to preload CSS for ${c2}`))) : e3(a4);
          };
          r2.addEventListener(`load`, i2), r2.addEventListener(`error`, i2);
        });
      });
    }).filter((e2) => e2 !== void 0));
  }
  function l(e2) {
    let t2 = new Event(`vite:preloadError`, { cancelable: true });
    if (t2.payload = e2, window.dispatchEvent(t2), !t2.defaultPrevented) throw e2;
  }
  return c.then((e2) => {
    for (let t2 of e2 || []) t2.status === `rejected` && l(t2.reason);
    return a2().catch(l);
  });
};
export {
  a as t
};
