var Vt = Object.defineProperty, Ft = Object.defineProperties;
var Bt = Object.getOwnPropertyDescriptors;
var K = Object.getOwnPropertySymbols;
var Jt = Object.prototype.hasOwnProperty, Wt = Object.prototype.propertyIsEnumerable;
var H = (e, t, i) => t in e ? Vt(e, t, { enumerable: !0, configurable: !0, writable: !0, value: i }) : e[t] = i, d = (e, t) => {
  for (var i in t || (t = {}))
    Jt.call(t, i) && H(e, i, t[i]);
  if (K)
    for (var i of K(t))
      Wt.call(t, i) && H(e, i, t[i]);
  return e;
}, v = (e, t) => Ft(e, Bt(t));
var h = (e, t, i) => H(e, typeof t != "symbol" ? t + "" : t, i);
var p = (e, t, i) => new Promise((n, s) => {
  var o = (c) => {
    try {
      a(i.next(c));
    } catch (l) {
      s(l);
    }
  }, r = (c) => {
    try {
      a(i.throw(c));
    } catch (l) {
      s(l);
    }
  }, a = (c) => c.done ? n(c.value) : Promise.resolve(c.value).then(o, r);
  a((i = i.apply(e, t)).next());
});
const I = { strictlyNecessary: "C0001", performanceAndAnalytics: "C0002", functionality: "C0003", retargetingOrAdvertising: "C0004" }, X = "groups=", It = ["BE", "BG", "CZ", "DK", "DE", "EE", "IE", "GR", "ES", "FR", "IT", "CY", "LV", "LT", "LU", "HU", "MT", "NL", "AT", "PL", "PT", "RO", "SI", "SK", "FI", "SE", "GB", "HR", "LI", "NO", "IS"], Qt = /* @__PURE__ */ new Map([["US", ["CA"]]]), Kt = ["US", "CA"], Y = It;
class Z {
  constructor({ passSquareGeoToOneTrust: t = !1 } = {}) {
    h(this, "oneTrustPreferencesSet", !1);
    h(this, "strictlyNecessaryCookiesBlocked", !1);
    h(this, "performanceAndAnalyticsCookiesBlocked", !1);
    h(this, "functionalityCookiesBlocked", !1);
    h(this, "retargetingOrAdvertisingCookiesBlocked", !1);
    h(this, "locationDataHash", {});
    h(this, "userLocatedInEU", !1);
    h(this, "allCookiesAllowed", !1);
    h(this, "optanonConsentCookieString", "");
    h(this, "optanonAlertBoxClosedCookieString", "");
    h(this, "squareGeoCookieString", "");
    h(this, "squareGeoCookieCountry", "");
    h(this, "squareGeoCookieRegion", "");
    h(this, "squareGeoLocationHash", {});
    h(this, "squareGeoInEu");
    h(this, "artificialIntelligenceFunctionalityBlocked");
    h(this, "groupConsentHash", {});
    h(this, "defaultConsentRequired", !0);
    h(this, "accessToDataPrivacyPreferencesRequired", !0);
    h(this, "_passSquareGeoToOneTrust", !1);
    this._init(t);
  }
  _init(t) {
    this._setVars(t), this._setGeolocationData(), this._onUpdatedCookiePreferences(), this._setAIData();
  }
  _setVars(t) {
    this.optanonConsentCookieString = this._getCookieValue("OptanonConsent"), this.optanonAlertBoxClosedCookieString = this._getCookieValue("OptanonAlertBoxClosed"), this.squareGeoCookieString = this._getCookieValue("squareGeo"), this._passSquareGeoToOneTrust = t;
  }
  get isUserLocatedInEU() {
    return !!this.locationDataHash && this.checkIfUserLocatedInEU(this.locationDataHash.country);
  }
  get isSquareGeoInEu() {
    if (this.squareGeoCookieCountry) return this.checkIfUserLocatedInEU(this.squareGeoCookieCountry);
  }
  get isartificialIntelligenceFunctionalityBlocked() {
    const t = (Qt.get(this.squareGeoCookieCountry) || []).includes(this.squareGeoCookieRegion);
    return this.isSquareGeoInEu || t || this.retargetingOrAdvertisingCookiesBlocked;
  }
  get isAccessToDataPrivacyPreferencesRequired() {
    const t = this._getCountryInLocationDataHash();
    return !!t && (Kt.includes(t) || Y.includes(t));
  }
  get isDefaultConsentRequired() {
    const t = this._getCountryInLocationDataHash();
    return !t || Y.includes(t);
  }
  _getCountryInLocationDataHash() {
    return "country" in this.locationDataHash ? this.locationDataHash.country : "";
  }
  _dispatchUpdateEvent() {
    const t = new CustomEvent("oneTrustPreferencesChangedEvent", this.groupConsentHash);
    document.dispatchEvent(t);
  }
  _onUpdatedCookiePreferences() {
    this._oneTrustGroupChoicesSet() ? this._buildHashOfGroupConsentChoices() : this._buildHashOfGroupConsentFromActiveGroups(), Object.keys(this.groupConsentHash).length > 0 && (this._setConsentChoices(), this._dispatchUpdateEvent());
  }
  checkIfUserLocatedInEU(t) {
    const i = t || "";
    return It.includes(i);
  }
  _setGeolocationData() {
    var t;
    this.squareGeoCookieString.length >= 2 && this.squareGeoCookieString.length <= 6 ? (this._parseSquareGeoCookieForLocationData(), this.squareGeoInEu = this.isSquareGeoInEu, this.locationDataHash = this.squareGeoLocationHash, this.userLocatedInEU = this.squareGeoInEu, this.accessToDataPrivacyPreferencesRequired = this.isAccessToDataPrivacyPreferencesRequired, this.defaultConsentRequired = this.isDefaultConsentRequired, this._passSquareGeoToOneTrust && this.squareGeoCookieCountry && (globalThis.OneTrust = globalThis.OneTrust || { geolocationResponse: { stateCode: this.squareGeoCookieRegion, countryCode: this.squareGeoCookieCountry } })) : globalThis.OneTrust && (this.locationDataHash = ((t = OneTrust.getGeolocationData) == null ? void 0 : t.call(OneTrust)) || {}, this.userLocatedInEU = this.isUserLocatedInEU, this.accessToDataPrivacyPreferencesRequired = this.isAccessToDataPrivacyPreferencesRequired, this.defaultConsentRequired = this.isDefaultConsentRequired);
  }
  _setAIData() {
    this.artificialIntelligenceFunctionalityBlocked = this.isartificialIntelligenceFunctionalityBlocked;
  }
  _setConsentChoices() {
    this.optanonAlertBoxClosedCookieString.length > 0 && (this.oneTrustPreferencesSet = !0), Object.values(this.groupConsentHash).includes("0") ? this.allCookiesAllowed = !1 : Object.values(this.groupConsentHash).every((t) => t === "1") && Object.keys(this.groupConsentHash).length === Object.keys(I).length && (this.allCookiesAllowed = !0), this.groupConsentHash[I.strictlyNecessary] !== "1" && (this.strictlyNecessaryCookiesBlocked = !0), this.groupConsentHash[I.performanceAndAnalytics] !== "1" && (this.performanceAndAnalyticsCookiesBlocked = !0), this.groupConsentHash[I.functionality] !== "1" && (this.functionalityCookiesBlocked = !0), this.groupConsentHash[I.retargetingOrAdvertising] !== "1" && (this.retargetingOrAdvertisingCookiesBlocked = !0);
  }
  _buildHashOfGroupConsentChoices() {
    const t = this.optanonConsentCookieString.split("&").find((n) => n.includes(X));
    if (!t) throw new Error("No group cookie data string");
    const i = t.split("=")[1].split(",");
    return this.groupConsentHash = i.reduce((n, s) => {
      const o = s.split(":");
      return n[o[0]] = o[1], n;
    }, this.groupConsentHash), this.groupConsentHash;
  }
  _buildHashOfGroupConsentFromActiveGroups() {
    (globalThis.OnetrustActiveGroups || "").split(",").forEach((t) => {
      t !== "" && (this.groupConsentHash[t] = "1");
    });
  }
  _getCookieValue(t) {
    if (typeof document == "undefined") return "";
    const i = document.cookie ? document.cookie.split("; ") : [];
    for (const n of i) {
      const s = n.split("=");
      let o = s.slice(1).join("=");
      o[0] === '"' && (o = o.slice(1, -1));
      try {
        if (s[0] === t) return decodeURIComponent(o);
      } catch (r) {
        console.log(r);
      }
    }
    return "";
  }
  _parseSquareGeoCookieForLocationData() {
    const t = this.squareGeoCookieString.split("-");
    this.squareGeoCookieCountry = t[0] || "", this.squareGeoCookieRegion = t[1] || "", this.squareGeoLocationHash = { country: t[0], state: t[1] };
  }
  _oneTrustGroupChoicesSet() {
    return this.optanonConsentCookieString.includes(X);
  }
}
const P = /* @__PURE__ */ new Map();
function L(e) {
  if (P.has(e.id)) return P.get(e.id);
  const t = document.createElement("script");
  for (const [i, n] of Object.entries(e)) n && t.setAttribute(i, n);
  return P.set(e.id, new Promise((i, n) => {
    t.onload = () => i(void 0), t.onerror = (s, o, r, a, c) => {
      var u;
      var l;
      l = e.id, P.delete(l), (u = document.getElementById(l)) == null || u.remove(), n(new Error(`${e.src} Unknown error occurred - ${c}`));
    };
  })), document.head.appendChild(t), P.get(e.id);
}
const D = "sq:oneTrustInitialized", F = "sq:oneTrustChanged", Xt = "C0001", tt = "C0002", et = "C0003", it = "C0004", nt = "one-trust-integration", st = ".toggle-one-trust-prefs";
function ot() {
  return typeof navigator == "undefined" ? !1 : navigator.globalPrivacyControl === !0;
}
class Yt {
  constructor(t) {
    this.initialized = !1, this.trackingPermissions = { analyticsTrackingEnabled: !1, functionalityTrackingEnabled: !1, advertisingTrackingEnabled: !1 }, this.scriptSrc = t.one_trust_script_src, this.domainScript = t.one_trust_data_domain_script;
    const i = window.__oneTrustCallbackPending === !0;
    this.addOptAnonWrapper(), this.config = new Z({ passSquareGeoToOneTrust: !0 }), (i || !this.config.allCookiesAllowed && !this.config.oneTrustPreferencesSet) && (i || this.config.squareGeoInEu === void 0 || this.config.defaultConsentRequired || this.config.accessToDataPrivacyPreferencesRequired && ot()) || (this.init(), this.dispatchInitialization()), this.addScript(i), i && (window.__oneTrustCallbackPending = !1, window.OptanonWrapper());
  }
  init() {
    this.config = new Z({ passSquareGeoToOneTrust: !0 }), this.bindOnClickEvent(), this.trackingPermissions = { analyticsTrackingEnabled: this.cookieGroupEnabled(tt), functionalityTrackingEnabled: this.cookieGroupEnabled(et), advertisingTrackingEnabled: this.cookieGroupEnabled(it), defaultConsentRequired: this.config.defaultConsentRequired, accessToDataPrivacyPreferencesRequired: this.config.accessToDataPrivacyPreferencesRequired, isUserLocatedInEU: this.config.userLocatedInEU }, this.trackingPermissions.consentGroup = this.getOneTrustConsentGroupString();
  }
  addScript(t) {
    const i = document.querySelector(`script#${nt}`) !== null, n = { id: nt, src: this.scriptSrc, charset: "utf8", "data-domain-script": this.domainScript };
    this.config.defaultConsentRequired ? i || L(n) : this.config.accessToDataPrivacyPreferencesRequired && (t || ot() || this.dispatchInitialization(), i || (n.async = "true", L(n)));
  }
  addOptAnonWrapper() {
    window.OptanonWrapper = () => {
      this.previousState = d({}, this.trackingPermissions), this.init();
      const { defaultConsentRequired: t, oneTrustPreferencesSet: i } = this.config;
      (t && i || !t) && this.dispatchInitialization(), window.OneTrust.OnConsentChanged(() => {
        const n = Object.entries(this.trackingPermissions).some(([s, o]) => this.previousState[s] !== o);
        document.dispatchEvent(new CustomEvent(F, { detail: d({ changeDetected: this.initialized && n }, this.trackingPermissions) }));
      });
    };
  }
  onclick(t) {
    t.target && t.target.closest(st) && (t.preventDefault(), window.OneTrust.ToggleInfoDisplay());
  }
  bindOnClickEvent() {
    document.querySelector(st) && document.removeEventListener("click", this.onclick), document.addEventListener("click", this.onclick);
  }
  cookieGroupEnabled(t) {
    return !!this.config.allCookiesAllowed || (Object.keys(this.config.groupConsentHash).length > 0 ? this.config.groupConsentHash[t] === "1" : !this.config.defaultConsentRequired);
  }
  dispatchInitialization() {
    this.initialized = !0, document.dispatchEvent(new CustomEvent(D, { detail: d({}, this.trackingPermissions) }));
  }
  getOneTrustConsentGroupString() {
    if (!this.trackingPermissions) return "no consent data";
    let t = Xt;
    return this.trackingPermissions.analyticsTrackingEnabled && (t += `,${tt}`), this.trackingPermissions.functionalityTrackingEnabled && (t += `,${et}`), this.trackingPermissions.advertisingTrackingEnabled && (t += `,${it}`), t;
  }
}
/*! js-cookie v3.0.8 | MIT */
function A(e) {
  for (var t = 1; t < arguments.length; t++) {
    var i = arguments[t];
    for (var n in i) n !== "__proto__" && (e[n] = i[n]);
  }
  return e;
}
var f = function e(t, i) {
  function n(s, o, r) {
    if (typeof document != "undefined") {
      typeof (r = A({}, i, r)).expires == "number" && (r.expires = new Date(Date.now() + 864e5 * r.expires)), r.expires && (r.expires = r.expires.toUTCString()), s = encodeURIComponent(s).replace(/%(2[346B]|5E|60|7C)/g, decodeURIComponent).replace(/[()]/g, escape);
      var a = "";
      for (var c in r) r[c] && (a += "; " + c, r[c] !== !0 && (a += "=" + r[c].split(";")[0]));
      return document.cookie = s + "=" + t.write(o, s) + a;
    }
  }
  return Object.create({ set: n, get: function(s) {
    if (typeof document != "undefined" && (!arguments.length || s)) {
      for (var o = document.cookie ? document.cookie.split("; ") : [], r = {}, a = 0; a < o.length; a++) {
        var c = o[a].split("="), l = c.slice(1).join("=");
        try {
          var u = decodeURIComponent(c[0]);
          if (u in r || (r[u] = t.read(l, u)), s === u) break;
        } catch (w) {
        }
      }
      return s ? r[s] : r;
    }
  }, remove: function(s, o) {
    n(s, "", A({}, o, { expires: -1 }));
  }, withAttributes: function(s) {
    return e(this.converter, A({}, this.attributes, s));
  }, withConverter: function(s) {
    return e(A({}, this.converter, s), this.attributes);
  } }, { attributes: { value: Object.freeze(i) }, converter: { value: Object.freeze(t) } });
}({ read: function(e) {
  return e[0] === '"' && (e = e.slice(1, -1)), e.replace(/(%[\dA-F]{2})+/gi, decodeURIComponent);
}, write: function(e) {
  return encodeURIComponent(e).replace(/%(2[346BF]|3[AC-F]|40|5[BDE]|60|7[BCD])/g, decodeURIComponent);
} }, { path: "/" });
class G {
  constructor() {
    this.flushed = !1, this.queue = [];
  }
  size() {
    return this.queue.length;
  }
  add(t) {
    this.flushed ? t() : this.queue.push(t);
  }
  flush() {
    for (const t of this.queue) t();
    this.queue = [], this.flushed = !0;
  }
}
const Pt = { country_code: "US", lang_code: "en", locale: "en-US", env: "unknown", country_default_language: "en", default_country: "US", default_language: "en", supported_countries: ["US"], available_languages: ["en"], service_name: "pw-tracking" }, Ot = "content", B = (e) => {
  try {
    const [t, i] = ((n) => {
      const s = document.querySelector(`meta[name='${n}']`);
      return s === null ? [new Error(`meta tag with name ${n} does not exist`), null] : [null, s.getAttribute(Ot) || ""];
    })(e);
    return t !== null ? [t, null] : [null, JSON.parse(i)];
  } catch (t) {
    return [t, null];
  }
};
var Zt = Object.defineProperty, rt = Object.getOwnPropertySymbols, te = Object.prototype.hasOwnProperty, ee = Object.prototype.propertyIsEnumerable, at = (e, t, i) => t in e ? Zt(e, t, { enumerable: !0, configurable: !0, writable: !0, value: i }) : e[t] = i;
let m = Pt;
const [ie, ne] = B("sq:environment");
ie === null ? m = ((e, t) => {
  for (var i in t || (t = {})) te.call(t, i) && at(e, i, t[i]);
  if (rt) for (var i of rt(t)) ee.call(t, i) && at(e, i, t[i]);
  return e;
})({ service_name: Pt.service_name }, ne) : console.warn("Invalid sq:environment meta tag detected! Using default environment configuration"), Object.defineProperty(m, "website_host", { get() {
  return this.website_host_override ? this.website_host_override : this.env === "production" ? "https://squareup.com" : this.env === "staging" ? "https://squareupstaging.com" : "";
} });
const J = "sq:cdpTrackerInitialized", j = "sq:cdpTrackerFailedInitialization";
class se {
  constructor(t) {
    this.optimizelyMetadata = {}, this.config = t, this.queue = new G(), this.pageSessionToken = crypto.randomUUID();
  }
  track({ eventName: t, eventProps: i, options: n }) {
    const s = d(d({}, this.defaultProperties()), i);
    this.queue.add(() => {
      var o;
      this.client.trackStrict({ eventName: t, eventProps: v(d(d({}, this.optimizelyMetadata), s), { onetrust_active_group: (o = this.trackingPermissions) == null ? void 0 : o.consentGroup }), options: v(d({}, n), { page: { session_token: this.pageSessionToken } }) });
    });
  }
  identify({ entityId: t, entityType: i, traits: n, options: s }, o = !1) {
    const r = d(d({}, this.defaultProperties()), n), a = () => {
      var c;
      this.client.identifyStrict({ entityId: t, entityType: i, traits: v(d(d({}, this.optimizelyMetadata), r), { onetrust_active_group: (c = this.trackingPermissions) == null ? void 0 : c.consentGroup }), options: v(d({}, s), { page: { session_token: this.pageSessionToken } }) });
    };
    o ? a() : this.queue.add(a);
  }
  page({ pageCategory: t, pageName: i, eventProps: n, options: s }) {
    const o = d(d({}, this.defaultProperties()), n);
    this.queue.add(() => {
      var r;
      this.client.pageStrict({ pageCategory: t, pageName: i, eventProps: v(d(d({}, this.optimizelyMetadata), o), { onetrust_active_group: (r = this.trackingPermissions) == null ? void 0 : r.consentGroup }), options: v(d({}, s), { page: { session_token: this.pageSessionToken } }) });
    });
  }
  init(t) {
    return p(this, null, function* () {
      if (!this.config.cdp) return void document.dispatchEvent(new CustomEvent(j, { detail: { reason: "config" } }));
      if (t.isUserLocatedInEU && t.analyticsTrackingEnabled === !1) return;
      this.trackingPermissions = t;
      try {
        this.client = yield this.buildCDPClient();
      } catch (o) {
        throw document.dispatchEvent(new CustomEvent(j, { detail: { reason: "script_load" } })), o;
      }
      const i = this.client.user;
      this.entityType = this.config.cdp_entity_type || i.entityType || "anonymous_visitor", this.entityId = this.config.cdp_entity_id || i.entityId || f.get("_savt") || "", this.optimizelyMetadata = ((o) => {
        const r = document.querySelectorAll(`meta[name^='${o}']`), a = {};
        for (const c of r) {
          const l = c.getAttribute("name"), u = c.getAttribute(Ot);
          try {
            a[l] = JSON.parse(u || "");
          } catch (w) {
            a[l] = u;
          }
        }
        return a;
      })("optly_");
      const n = {}, s = f.get("optimizelyEndUserId");
      if (s && (n.optimizely_visitor_id = JSON.stringify([s, navigator.userAgent])), this.entityType === "anonymous_visitor" && !this.config.cdp_entity_id) try {
        if (!m.website_host_override) {
          const o = `${m.website_host || ""}/mp/status`, r = yield window.fetch(o);
          if (r.status >= 400) throw new Error("failed to fetch /mp/status");
          const { merchant_token: a } = yield r.json();
          a && (this.entityType = "merchant", this.entityId = a);
        }
      } catch (o) {
      }
      this.entityId !== void 0 && this.entityType !== void 0 && this.identify({ entityId: this.entityId, entityType: this.entityType, traits: n }, !0), this.queue.flush(), document.dispatchEvent(new CustomEvent(J, { detail: { entityId: this.entityId, entityType: this.entityType, AVT: f.get("_savt") } }));
    });
  }
  defaultProperties() {
    return v(d(d(d({}, this.windowData()), this.geoData()), this.performanceData()), { time_to_event: performance.now() });
  }
  windowData() {
    return { device_pixel_ratio: window.devicePixelRatio, window_height: window.innerHeight, window_width: window.innerWidth };
  }
  geoData() {
    return { square_geo: f.get("squareGeo") || "" };
  }
  performanceData() {
    if (this.cachedPerformanceData) return this.cachedPerformanceData;
    const t = window.performance.getEntriesByName(window.location.toString()).find((o) => {
      if (o.entryType === "navigation") return o;
    });
    if (t === void 0) return;
    const { responseEnd: i, domInteractive: n, startTime: s } = t;
    return this.cachedPerformanceData = { time_to_response_end: i - s, time_to_dom_interactive: n - s }, this.cachedPerformanceData;
  }
  buildCDPClient() {
    return p(this, null, function* () {
      const { CDP: t } = yield import("./cdp.es.js"), i = this.config.cdp_batch_size || 1, n = m.env, s = n === "production" && location.hostname === "squareup.com" || n === "staging" && location.hostname === "squareupstaging.com";
      return new t({ apiKey: this.config.cdp || "", application: { name: m.service_name }, batchSize: i, environment: n, useSameOrigin: s });
    });
  }
}
const oe = m.env === "development" || m.env === "staging" || !!globalThis.__CI__, $ = (e, t) => {
  oe && console[e](...t);
}, y = { log(...e) {
  $("log", e);
}, warn(...e) {
  $("warn", e);
}, error(...e) {
  $("error", e);
} }, E = new class {
  constructor() {
    this.initialized = !1;
  }
  captureException(e) {
    return p(this, null, function* () {
      this.initialized || (yield this.init()), yield this.client.captureException(e);
    });
  }
  captureMessage(e) {
    return p(this, null, function* () {
      this.initialized || (yield this.init()), yield this.client.captureMessage(e), y.warn(e);
    });
  }
  init() {
    return p(this, null, function* () {
      const { init: e, globalHandlersIntegration: t } = yield import("./sentry.es.js");
      this.client = e({ dsn: "https://d78302f5cf64a9e454e64c704f6ba3de@o160250.ingest.us.sentry.io/4508421901647872", environment: m.env, release: window.__VERSION__, integrations: [t({ onerror: !1, onunhandledrejection: !1 })] }), this.initialized = !0;
    });
  }
}(), At = "sq:gaTrackerInitialized", re = new Event(At);
class O {
  constructor(t) {
    var i, n;
    this.queue = new G(), this.trackerIds = (i = t.google_universal) != null ? i : [], this.contentGroups = (n = t.content_groups) != null ? n : {};
  }
  init(t) {
    return p(this, null, function* () {
      if (t.advertisingTrackingEnabled) {
        window.ga = window.ga || ((...i) => (ga.q = ga.q || []).push(i)), window.ga.l = Date.now();
        for (const i of this.trackerIds) {
          const n = O.trackerNameFrom(i), s = f.get("_savt"), o = f.get("_ga");
          ga("create", i, "auto", n, { transport: "beacon" }), ga(`${n}.set`, "userId", s), ga(`${n}.set`, "dimension9", o), ga(`${n}.set`, "dimension10", s);
          for (const [r, a] of Object.entries(this.contentGroups)) ga(`${n}.set`, `contentGroup${r}`, a);
        }
        yield L({ id: "googleAnalytics", src: "https://www.google-analytics.com/analytics.js", async: "true" }), this.queue.flush(), document.dispatchEvent(re);
      }
    });
  }
  track(t) {
    this.queue.add(() => {
      for (const i of this.trackerIds) {
        const n = O.trackerNameFrom(i);
        ga(`${n}.send`, "event", { eventCategory: t.category, eventAction: t.action, eventLabel: t.label, eventValue: t.value, fieldsObject: t.fields });
      }
    });
  }
  page(t) {
    this.trackerIds.forEach((i) => {
      const n = O.trackerNameFrom(i);
      ga(`${n}.set`, "page", t), ga(`${n}.send`, "pageview");
    });
  }
  identify() {
  }
  static trackerNameFrom(t) {
    return `tracker${t.replaceAll(/\W+/g, "")}`;
  }
}
const ct = "tealium-f.squarecdn.com", xt = "sq:gtmTrackerInitialized", ae = new Event(xt);
class ce {
  constructor() {
    this.options = {}, this.queue = new G();
    const [, t] = B("sq:gtm");
    t === null ? (this.enabled = !0, this.domain = ct, this.delay = 0) : (this.config = t, this.enabled = !!this.config.enabled, this.options = this.config.options || {}, this.domain = this.config.domain || ct, this.delay = this.config.delay || 0), this.baseUrl = `https://${this.domain}/gtm-container.html`, this.useMpStatusEndpointForMerchantToken = !1, this.options.useMpStatusEndpointForMerchantToken !== void 0 && (delete this.options.useMpStatusEndpointForMerchantToken, this.useMpStatusEndpointForMerchantToken = !0);
  }
  init(t) {
    return p(this, null, function* () {
      if (this.trackingPermissions = t, !t.advertisingTrackingEnabled) return;
      const i = () => p(this, null, function* () {
        yield this.enableGTMTrackerPromise = this.enableGTMTracker(), window.removeEventListener("load", i);
      });
      window.addEventListener("load", i), yield Promise.resolve();
    });
  }
  track(t) {
    this.queue.add(() => {
      const i = d({}, t);
      let n = document.querySelector("iframe.gtm-tracker");
      n && document.body.removeChild(n), n = document.createElement("iframe"), n.height = "0", n.width = "0", n.src = this.iframeUrl(i), n.className = "gtm-tracker", n.referrerPolicy = "no-referrer-when-downgrade", n.style.border = "0", n.style.display = "none", n.style.visibility = "hidden", i.onload && n.addEventListener("load", i.onload), document.body.appendChild(n);
    });
  }
  page() {
  }
  identify() {
  }
  get trackingUrl() {
    return this.useMpStatusEndpointForMerchantToken ? "/mp/status" : `${m ? m.website_host : ""}/tracking.json`;
  }
  getVisitorToken() {
    return p(this, null, function* () {
      try {
        const t = yield window.fetch(this.trackingUrl);
        if (t.status >= 400) return [new Error("bad request to the tracking url"), null];
        const i = yield t.json();
        return this.useMpStatusEndpointForMerchantToken ? [null, i.merchant_token] : [null, i.visitor_token];
      } catch (t) {
        return [t, null];
      }
    });
  }
  iframeUrl(t) {
    const i = d({}, t);
    i.country_code || (i.country_code = m.country_code), i.page_url || (i.page_url = window.location.href);
    const n = Object.fromEntries(new URLSearchParams(window.location.search).entries());
    n.gclid && (i.gclid || (i.gclid = n.gclid)), n.msclkid && (i.msclkid || (i.msclkid = n.msclkid)), n.fbclid && (i.fbclid || (i.fbclid = n.fbclid)), i.env || (i.env = m.env === "production" ? "prod" : "qa"), i.referrer = document.referrer;
    const s = f.get("_savt");
    s !== void 0 && (i.avt = s), this.visitorToken && (i.user_token = this.visitorToken);
    const o = new URLSearchParams(i).toString(), r = btoa(o);
    return `${this.baseUrl}?${o}#${r}`;
  }
  enableGTMTracker() {
    return p(this, null, function* () {
      if (this.enabled) {
        const [, n] = yield this.getVisitorToken();
        n !== null && (this.visitorToken = n);
      }
      this.queue.flush(), document.dispatchEvent(ae);
      const t = d({}, this.options), i = t.skipTrack;
      t.skipTrack !== void 0 && delete t.skipTrack, i || (this.delay > 0 ? window.setTimeout(() => {
        this.track(t);
      }, this.delay) : this.track(t));
    });
  }
}
const U = { a8: 90, unit_token: 90, _saasquatch: 365, rsCode: 365, incomingurl: 365 }, Lt = ["_saasquatch", "rsCode"], Nt = (e) => `${e}_mktg_affiliate_id`, le = new Event("sq:marketingCookiesSet"), de = /[^.]*\.([^.]*|..\...|...\...)$/, ue = /^[\d.]+$/, M = (e) => {
  const t = de.exec(e);
  return !ue.exec(e) && t ? `.${t[0]}` : "";
}, Dt = "sq:martechJsTrackerInitialized", he = new Event(Dt);
class ge {
  constructor() {
    this.queue = new G(), this.srcUrl = `https://martech-${m.env}-c.squarecdn.com/martech.js`;
    const t = {};
    Lt.forEach((i) => {
      const n = Nt(i), s = f.get(n);
      s && (t[n] = s);
    }), window.MARTECH_OPTIONS = window.MARTECH_OPTIONS || {}, window.MARTECH_OPTIONS.defaultPageLoadProps = d(d({}, window.MARTECH_OPTIONS.defaultPageLoadProps), t);
  }
  init(t) {
    return p(this, null, function* () {
      if (this.trackingPermissions = t, !this.trackingPermissions.advertisingTrackingEnabled) return;
      const i = () => p(this, null, function* () {
        yield this.scriptPromise = this.insertScript(), window.removeEventListener("load", i);
      });
      window.addEventListener("load", i), yield Promise.resolve();
    });
  }
  track(t) {
    this.queue.add(() => {
      window.martech && window.martech.track && window.martech.track(t);
    });
  }
  page() {
  }
  identify() {
  }
  insertScript() {
    return p(this, null, function* () {
      try {
        yield L({ id: "martech-script-tag", src: this.srcUrl, async: "true" }), document.dispatchEvent(he), this.queue.flush();
      } catch (t) {
        y.warn("Error loading martech.js script:", t);
      }
    });
  }
}
class pe {
  constructor(t) {
    this.trackers = t;
  }
  start(t) {
    this.trackers.cdp.page({ pageCategory: "", eventProps: {} });
    const i = window.location.pathname + window.location.search;
    t.advertisingTrackingEnabled && this.trackers.googleAnalytics.page(i);
  }
  stop() {
  }
}
const ke = [0.25, 0.5, 0.75, 1];
class me {
  constructor(t) {
    this.lastTrackedDepth = 0, this.trackers = t, this.scrollHandler = this.onScroll.bind(this);
  }
  start() {
    document.addEventListener("scroll", this.scrollHandler);
  }
  stop() {
    document.removeEventListener("scroll", this.scrollHandler);
  }
  onScroll() {
    const t = document.documentElement.scrollHeight - window.innerHeight, i = window.scrollY / t, n = ke.findLast((s) => i >= s);
    !n || n <= this.lastTrackedDepth || (this.emitScrollDepthEvent(n), this.trackReachedScrolledDepth(n), this.lastTrackedDepth = n);
  }
  emitScrollDepthEvent(t) {
    const i = new CustomEvent("sq:scrollDepth", { detail: { scrollDepth: 100 * t + "%" } });
    document.dispatchEvent(i);
  }
  trackReachedScrolledDepth(t) {
    const i = 100 * t, n = `${i}%`;
    this.trackers.googleAnalytics.track({ category: `Scroll Depth ${n}`, action: n }), this.trackers.cdp.track({ eventName: "Scroll Page", eventProps: { scrollDepth: i, pageTitle: document.title } });
  }
}
const Gt = 'a[href]:not([href=""])', N = (e) => {
  var t, i, n;
  if (e.parentNode === null) return null;
  const s = e.parentNode, o = s.closest("[data-tracking-parent-id]");
  return o !== null ? (t = o.dataset.trackingParentId) != null ? t : null : (n = (i = s.closest("[id]")) == null ? void 0 : i.getAttribute("id")) != null ? n : null;
}, fe = (e) => (e.textContent || "").trim().replaceAll(/\s\s+/g, " "), lt = (e) => {
  const t = {};
  for (const i in e) {
    const n = e[i];
    n != null && (typeof n == "string" && n.length === 0 || (t[i] = n));
  }
  return t;
}, we = (e, t) => {
  const i = { link_id: "linkId", link_parent_id: "linkParentId", link_title: "linkTitle", link_text: "linkText" }, n = {};
  for (const s of Object.keys(e)) {
    const o = e[s], r = i[s];
    o && o.length > 0 && (n[r] = o);
  }
  return n.linkUrl = t.includes("http") ? t : `${window.location.origin}${t}`, n;
};
class ve {
  constructor(t) {
    this.trackers = t, this.trackLinkImpl = this.trackLink.bind(this);
  }
  start() {
    document.addEventListener("click", this.trackLinkImpl);
  }
  stop() {
    document.removeEventListener("click", this.trackLinkImpl);
  }
  trackLink(t) {
    const i = ((r) => {
      let a;
      if (!(r.target && r.target instanceof Element && r.target.closest(Gt) !== null)) return;
      a = r.target, a.hasAttribute("href") || (a = a.closest("[href]"));
      const c = a.getAttribute("href") || "", l = { link_id: a.getAttribute("id"), link_parent_id: N(a), link_title: a.getAttribute("title"), link_text: fe(a) };
      if (!l.link_id && !l.link_parent_id) {
        const u = Array.isArray(a) ? a[0] : a;
        y.log("Sq.Tracking.trackLink(): No ID or parent ID associated with link:", u);
      }
      return { data: l, cdpProperties: we(l, c), href: c };
    })(t);
    if (!i) return;
    const { data: n, cdpProperties: s, href: o } = i;
    this.trackers.googleAnalytics.track({ action: o, category: "Link", label: JSON.stringify(n) }), this.trackers.cdp.track({ eventName: "Click Link", eventProps: s });
  }
}
const Ht = '[data-pwt-no-capture],[data-dd-privacy="hidden"]', dt = "data-dd-privacy", $t = '[contenteditable]:not([contenteditable="false" i])', ye = `${Ht},[data-dd-privacy^="mask"],${$t}`, be = /(?:^|\s)(?:cc-|one-time-code|(?:current|new)-password)/i, Ee = /(?:^|[^a-z])(?:c(?:c|ard|vc|vv|sc)|exp(?:iry)?|ssn|pin|[et]in|tax|iban|routing|otp|pass(?:wd|word)?|pwd|account[^a-z]*n(?:o|um|umber))(?:[^a-z]|$)/, ut = "data-tracking-parent-id", x = "[redacted]", W = "[-.·‐-―−]", Te = new RegExp(`\\d(?: ?${W}? ?\\d){12,}`, "g"), Ce = new RegExp(`(?:[\\d ]|${W})*\\S*$`), _e = /* @__PURE__ */ new Set(["mouse", "touch", "pen"]), Se = (e) => e.length >= 13 && e.length <= 19 && ((t) => {
  let i = 0;
  for (let n = 0; n < t.length; n++) {
    const s = Number(t[t.length - 1 - n]), o = n % 2 == 1 ? 2 * s : s;
    i += o % 10 + Math.floor(o / 10);
  }
  return i % 10 == 0;
})(e), ht = (e) => Math.max(e.length - 4, 0), Ut = (e, t) => Array.from(e).slice(0, t).join(""), gt = `(?: ?${W} ?| )`, qe = new RegExp(`(^|\\D)\\d{3}${gt}\\d{2}${gt}\\d{4}(?!\\d)`, "g"), Q = (e) => Ut(((t) => t.length > 256 ? t.slice(0, 256).replace(Ce, "") : t)(e.replaceAll(/\s+/g, " ").trim()).replaceAll(/\S+@\S+\.\S+/g, x).replaceAll(Te, (t) => ((i) => {
  const n = i.split(/\D+/);
  for (let s = 0; s < n.length; s++) {
    const o = ht(n[s]);
    let r = "";
    for (let a = s; a < n.length && r.length - o < 19; a++) {
      r += n[a];
      const c = a > s ? ht(n[a]) : 0;
      for (let l = 0; l <= o; l++) for (let u = 0; u <= c; u++) if (Se(r.slice(l, r.length - u))) return !0;
    }
  }
  return !1;
})(t) ? x : t).replaceAll(qe, `$1${x}`).replaceAll(/\d{8,}/g, x), 64).trim(), Mt = (e) => Ut(e.toLowerCase().replaceAll(/[^\p{L}\p{M}\p{N}]+/gu, "-").replaceAll(/^-|-$/g, ""), 32).replace(/-$/, ""), Ie = (e, t) => {
  var i, n, s;
  return Q((s = t ? (n = (i = e.parentElement) == null ? void 0 : i.closest(`[${ut}]`)) == null ? void 0 : n.getAttribute(ut) : N(e)) != null ? s : "") || "none";
}, R = (e) => Mt(Q(e != null ? e : "")), Pe = (e, t = "") => {
  const i = e.getAttribute("role"), n = i === "button" ? "button" : e.tagName.toLowerCase(), s = e.matches('select,input[type="checkbox" i],input[type="radio" i],[role="checkbox"],[role="radio"],[role="switch"],[role="combobox"],[role="listbox"],[role="listbox"] *,[role="option"],[role="menuitemradio"],[role="menuitemcheckbox"],[data-pwt-choice],[data-pwt-choice] *'), o = e.tagName.toLowerCase(), r = s || o === "input" || o === "textarea", a = ((g, T) => {
    var C, _, b, S;
    const q = (_ = (C = g.closest(`[${dt}]`)) == null ? void 0 : C.getAttribute(dt)) != null ? _ : "";
    if (q.startsWith("mask") && (T || q !== "mask-user-input") || g.closest($t) !== null) return !0;
    const jt = `${(b = g.getAttribute("name")) != null ? b : ""} ${g.id}`.replaceAll(/([a-z])([A-Z])/g, "$1 $2");
    return T && (g instanceof HTMLInputElement && g.type === "password" || be.test((S = g.getAttribute("autocomplete")) != null ? S : "") || Ee.test(jt.toLowerCase()));
  })(e, r), c = Ie(e, a || s), l = !(r || a || n !== "button" && n !== "summary" && i !== "tab" && i !== "menuitem"), u = l ? Q(((g) => {
    var T, C;
    const _ = (T = g.getAttribute("aria-label")) == null ? void 0 : T.trim();
    if (_) return _;
    const b = g.ownerDocument.createTreeWalker(g, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, { acceptNode: (q) => q instanceof Element && q.matches(ye) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
    let S = "";
    for (; b.nextNode(); ) S += b.currentNode.nodeType === Node.TEXT_NODE && (C = b.currentNode.nodeValue) != null ? C : "";
    return S;
  })(e)) : "", w = l || a ? "" : R(e.getAttribute("data-pwt-field")) || (s ? "" : R(e.getAttribute("name")) || R(e.getAttribute("aria-label")));
  return { elementKey: `${c}|${n}|${a ? "sensitive" : (l ? Mt(u) : w) || "unnamed"}`, elementParentId: c, elementTag: n, elementType: e instanceof HTMLInputElement ? e.type : i != null ? i : n, elementName: w || void 0, elementText: u || void 0, isSubmit: (e instanceof HTMLButtonElement || e instanceof HTMLInputElement) && (e.type === "submit" || e.type === "image") && e.form !== null, pointerType: _e.has(t) ? t : "unknown" };
}, Oe = /(headless|bot|crawl|spider|monkey|yeti|facebook)/i;
class Ae {
  constructor(t) {
    this.pendingSends = /* @__PURE__ */ new Set(), this.trackClick = (i) => {
      if (!this.isTrackingAllowed()) return;
      const n = ((r) => {
        const a = r instanceof Element && r.closest(`${Gt},${Ht}`) === null && !((c) => {
          const l = c.closest("label"), u = l == null ? void 0 : l.control;
          if (l === null || u == null || u.contains(c)) return !1;
          const w = c.closest('button,details,input:not([type="hidden" i]),select,textarea');
          return w === null || !l.contains(w);
        })(r) ? r.closest('button,input:not([type="hidden" i]),select,textarea,summary,[role="button"],[role="tab"],[role="checkbox"],[role="radio"],[role="switch"],[role="menuitem"],[role="combobox"],[role="option"],[role="menuitemradio"],[role="menuitemcheckbox"]') : null;
        return a != null && a.hasAttribute("data-pwt-proxy") ? null : a;
      })(i.target);
      if (n === null) return;
      const s = Pe(n, i.pointerType), o = window.setTimeout(() => {
        this.pendingSends.delete(o), this.isTrackingAllowed() && this.trackers.cdp.track({ eventName: "Click Element", eventProps: s, options: { integrations: { all: !1, snowflake: !0 } } });
      });
      this.pendingSends.add(o);
    }, this.trackers = t;
  }
  start(t) {
    this.permissions = t, this.isTrackingAllowed() && document.addEventListener("click", this.trackClick, !0);
  }
  stop() {
    document.removeEventListener("click", this.trackClick, !0), this.permissions = void 0;
    for (const t of this.pendingSends) window.clearTimeout(t);
    this.pendingSends.clear();
  }
  isTrackingAllowed() {
    var i;
    const t = navigator.globalPrivacyControl === !0;
    return ((i = this.permissions) == null ? void 0 : i.analyticsTrackingEnabled) === !0 && !t && !Oe.test(navigator.userAgent);
  }
}
const Rt = "data-track-in-view", pt = `[${Rt}]`;
class xe {
  constructor(t, { trackEntry: i = !0, trackExit: n = !1 } = {}) {
    this.trackedElements = /* @__PURE__ */ new WeakSet(), this.inViewSince = /* @__PURE__ */ new WeakMap(), this.trackers = t, this.trackEntry = i, this.trackExit = n;
  }
  start() {
    typeof IntersectionObserver != "undefined" && typeof MutationObserver != "undefined" && (this.intersectionObserver = new IntersectionObserver(this.onIntersection.bind(this)), this.observeElementsWithin(document.body), this.mutationObserver = new MutationObserver(this.onMutation.bind(this)), this.mutationObserver.observe(document.body, { childList: !0, subtree: !0 }));
  }
  stop() {
    var t, i;
    (t = this.intersectionObserver) == null || t.disconnect(), (i = this.mutationObserver) == null || i.disconnect();
  }
  observeElementsWithin(t) {
    t.matches(pt) && this.observeElement(t);
    for (const i of t.querySelectorAll(pt)) this.observeElement(i);
  }
  observeElement(t) {
    this.trackedElements.has(t) || this.intersectionObserver.observe(t);
  }
  onMutation(t) {
    for (const i of t) for (const n of i.addedNodes) n instanceof Element && this.observeElementsWithin(n);
  }
  onIntersection(t) {
    for (const i of t) i.isIntersecting ? this.onElementInView(i.target) : this.onElementOutOfView(i.target);
  }
  onElementInView(t) {
    this.trackedElements.has(t) || (this.resolveElementId(t) ? (this.trackedElements.add(t), this.trackExit ? this.inViewSince.set(t, performance.now()) : this.intersectionObserver.unobserve(t), this.trackEntry && this.trackElementInView(t)) : this.intersectionObserver.unobserve(t));
  }
  onElementOutOfView(t) {
    const i = this.inViewSince.get(t);
    i !== void 0 && (this.inViewSince.delete(t), this.intersectionObserver.unobserve(t), t.isConnected && this.trackElementOutOfView(t, Math.round(performance.now() - i)));
  }
  trackElementInView(t) {
    const i = this.resolveElementId(t);
    if (!i) return;
    const n = N(t);
    this.trackers.googleAnalytics.track({ category: "Element In View", action: i, label: JSON.stringify({ element_id: i, element_parent_id: n }) }), this.trackers.cdp.track({ eventName: "View Element", eventProps: lt({ elementId: i, elementParentId: n, pageTitle: document.title }) });
  }
  trackElementOutOfView(t, i) {
    const n = this.resolveElementId(t);
    if (!n) return;
    const s = N(t);
    this.trackers.googleAnalytics.track({ category: "Element Out Of View", action: n, label: JSON.stringify({ element_id: n, element_parent_id: s, time_in_view_ms: i }) }), this.trackers.cdp.track({ eventName: "Exit Element View", eventProps: lt({ elementId: n, elementParentId: s, pageTitle: document.title, timeInViewMs: i }) });
  }
  resolveElementId(t) {
    return t.getAttribute(Rt) || t.getAttribute("id") || (y.log("Sq.Tracking ElementInView: no identifier associated with element:", t), null);
  }
}
const kt = ["load", "click", "keypress", "touchstart", "mousemove", "mousedown", "scroll"];
class Le {
  constructor(t, i) {
    this.shouldTrackNextHeartbeat = !1, this.trackers = t, this.options = i, this.trackNextHeartbeat = this.trackNextHeartbeat.bind(this);
  }
  start() {
    const { intervalMs: t, requireHttps: i = !1 } = this.options;
    t <= 0 || i && !/https:\/\//.test(window.location.toString()) || (kt.forEach((n) => document.addEventListener(n, this.trackNextHeartbeat, !0)), this.intervalId = window.setInterval(this.trackHeartbeatIfStillActive.bind(this), t));
  }
  stop() {
    kt.forEach((t) => document.removeEventListener(t, this.trackNextHeartbeat, !0)), window.clearInterval(this.intervalId);
  }
  trackHeartbeatIfStillActive() {
    this.shouldTrackNextHeartbeat && (this.shouldTrackNextHeartbeat = !1, this.trackers.cdp.track({ eventName: "Heartbeat", options: { integrations: { all: !1, snowflake: !0 } } }));
  }
  trackNextHeartbeat() {
    this.shouldTrackNextHeartbeat = !0;
  }
}
const mt = "_sqxp";
class Ne {
  constructor(t) {
    this.trackers = t;
  }
  start() {
    const t = localStorage.getItem(mt);
    if (!t) return;
    const i = { integrations: { all: !0, optimizely: !1 } };
    let n;
    try {
      n = JSON.parse(t);
    } catch (s) {
      return void E.captureException(new Error(`Failed to parse the experiment JSON from localStorage: ${s.message}`));
    }
    n.forEach((s) => {
      this.trackers.cdp.track({ eventName: "View Experiment", eventProps: s, options: i });
    }), localStorage.setItem(mt, JSON.stringify([]));
  }
  stop() {
  }
}
const zt = "sq:trackersInitialized", De = [zt, J, At, xt, D, F, Dt, j], [z, V] = B("sq:tracking");
if (z) throw E.captureException(z), z;
document.addEventListener(D, (e) => {
  window.Sq.Tracking.analyticsTrackingEnabled = e.detail.analyticsTrackingEnabled, window.Sq.Tracking.functionalityTrackingEnabled = e.detail.functionalityTrackingEnabled, window.Sq.Tracking.advertisingTrackingEnabled = e.detail.advertisingTrackingEnabled;
}), V.autotrack = d({ heartbeat: !0, experiments: !0 }, V.autotrack);
const k = new class {
  constructor(e) {
    var t, i, n, s, o, r, a, c, l, u, w;
    if (this.subscriptions = {}, this.emittedEvents = [], this.handlers = [], this.trackers = { cdp: new se(e), googleAnalytics: new O(e), martechJs: new ge(), googleTagManager: new ce() }, this.addSubscriptionListeners(), document.addEventListener(D, (g) => this.init(g.detail)), document.addEventListener(F, (g) => this.permissionUpdate(g)), this.oneTrust = new Yt(e), this.autotracks = [], (t = e.autotrack) != null && t.page_view && this.autotracks.push(new pe(this.trackers)), (i = e.autotrack) != null && i.scroll_depth && this.autotracks.push(new me(this.trackers)), (n = e.autotrack) != null && n.link_click && this.autotracks.push(new ve(this.trackers)), (s = e.autotrack) != null && s.click_element && this.autotracks.push(new Ae(this.trackers)), ((o = e.autotrack) != null && o.element_in_view || (r = e.autotrack) != null && r.element_out_of_view) && this.autotracks.push(new xe(this.trackers, { trackEntry: !!((a = e.autotrack) != null && a.element_in_view), trackExit: !!((c = e.autotrack) != null && c.element_out_of_view) })), (l = e.autotrack) == null ? void 0 : l.heartbeat) {
      const g = 1e3 * ((u = e.cdp_heartbeat_interval_seconds) != null ? u : 0);
      this.autotracks.push(new Le(this.trackers, { intervalMs: g }));
    }
    (w = e.autotrack) != null && w.experiments && this.autotracks.push(new Ne(this.trackers));
  }
  subscribe(e, t) {
    this.subscriptions[e] === void 0 && (this.subscriptions[e] = []), this.subscriptions[e].push(t), this.emittedEvents.forEach((i) => {
      i.name === e && t(i.data);
    });
  }
  unsubscribe(e, t) {
    if (this.subscriptions[e] === void 0) return;
    const i = this.subscriptions[e].indexOf(t);
    this.subscriptions[e].splice(i, 1);
  }
  identify({ entityId: e, entityType: t, properties: i }, n) {
    ((n == null ? void 0 : n.destinations) || ["cdp"]).forEach((s) => {
      if (s === "cdp") this.trackers.cdp.identify({ entityId: e, entityType: t, traits: i });
      else {
        const o = new Error(`identify only exists for CDP right now, please either add the method for ${s} or do not call with said destination`);
        E.captureMessage(o.message), y.warn(o);
      }
    });
  }
  page(e, t) {
    const { pageName: i, pageCategory: n, path: s, properties: o } = e;
    ((t == null ? void 0 : t.destinations) || Object.keys(this.trackers)).forEach((r) => {
      switch (r) {
        case "googleAnalytics":
          if (s === void 0) {
            const a = new Error(`path required when including Google Tag Manager: ${JSON.stringify(e)}`);
            E.captureException(a), y.warn(a);
          } else this.trackers.googleAnalytics.page(s);
          break;
        case "cdp":
          if (i === void 0) {
            const a = new Error(`pageName is required when including CDP: ${JSON.stringify(e)}`);
            E.captureException(a), y.warn(a);
          } else this.trackers.cdp.page({ pageName: i, pageCategory: n, eventProps: o });
          break;
        case "martechJs":
          this.trackers.martechJs.page(void 0);
          break;
        case "googleTagManager":
          this.trackers.googleTagManager.page(void 0);
          break;
        case "optimizelyWeb":
          break;
        default:
          throw new Error(`destination: ${r} does not have the ability to track a page event`);
      }
    });
  }
  pageExplicit(e) {
    e.cdp && this.trackers.cdp.page(e.cdp), e.googleAnalytics && this.trackers.googleAnalytics.page(e.googleAnalytics);
  }
  track(e, t) {
    ((t == null ? void 0 : t.destinations) || Object.keys(this.trackers)).forEach((i) => {
      switch (i) {
        case "googleAnalytics":
          this.trackers.googleAnalytics.track({ category: e.category || "Uncategorized", action: e.action, fields: e.properties });
          break;
        case "cdp":
          this.trackers.cdp.track({ eventName: e.action, eventProps: e.properties });
          break;
        case "martechJs":
          this.trackers.martechJs.track(d({ eventName: e.action }, e.properties));
          break;
        case "googleTagManager":
          this.trackers.googleTagManager.track(d({ eventName: e.action }, e.properties));
          break;
        case "optimizelyWeb":
          break;
        default:
          throw new Error(`Unknown destination: ${i}`);
      }
    });
  }
  trackExplicit(e) {
    e.cdp && this.trackers.cdp.track(e.cdp), e.googleAnalytics && this.trackers.googleAnalytics.track(e.googleAnalytics), e.martechJs && this.trackers.martechJs.track(e.martechJs), e.googleTagManager && this.trackers.googleTagManager.track(e.googleTagManager);
  }
  init(e) {
    return p(this, null, function* () {
      if (this.initialized) return;
      this.trackingPermissions = e, f.get("_savt") === void 0 && f.set("_savt", crypto.randomUUID(), { expires: 1095, secure: !0, domain: M(location.hostname) }), this.trackingPermissions.advertisingTrackingEnabled && (() => {
        const n = window.location.search, s = new URLSearchParams(n);
        s.forEach((o, r) => {
          r in U && f.set(Nt(r), o, { expires: U[r], domain: M(location.hostname) });
        }), Lt.every((o) => s.get(o)) && f.set("incomingurl", window.location.href, { expires: U.incomingurl, domain: M(location.hostname) }), document.dispatchEvent(le);
      })(), document.addEventListener(J, (n) => {
        this.cdpUser = n.detail;
      });
      const t = [];
      for (const n of Object.values(this.trackers)) t.push(n.init(this.trackingPermissions));
      this.initialized = Promise.allSettled(t);
      const i = yield this.initialized;
      for (const n of i) n.status === "rejected" && E.captureException(n.reason);
      for (const n of this.autotracks) n.start(this.trackingPermissions);
      document.dispatchEvent(new CustomEvent(zt, { detail: d(d({}, this.trackingPermissions), this.cdpUser) }));
    });
  }
  removeSubscriptionListeners() {
    for (const { name: e, cb: t } of this.handlers) document.removeEventListener(e, t);
  }
  permissionUpdate(e) {
    this.track({ action: "Onetrust Consent Changed", category: "OneTrust" }, { destinations: ["cdp"] }), e.detail.changeDetected && location.reload();
  }
  addSubscriptionListeners() {
    for (const e of De) {
      const t = (i) => {
        this.emittedEvents.push({ name: e, data: i }), this.subscriptions[e] !== void 0 && this.subscriptions[e].forEach((n) => {
          n(i);
        });
      };
      this.handlers.push({ name: e, cb: t }), document.addEventListener(e, t.bind(this));
    }
  }
}(V);
window.Sq.Tracking.trackExplicit = k.trackExplicit.bind(k), window.Sq.Tracking.track = k.track.bind(k), window.Sq.Tracking.page = k.page.bind(k), window.Sq.Tracking.pageExplicit = k.pageExplicit.bind(k), window.Sq.Tracking.identify = k.identify.bind(k), window.Sq.Tracking.subscribe = k.subscribe.bind(k), window.Sq.Tracking.unsubscribe = k.unsubscribe.bind(k);
var ft, wt, vt, yt, bt, Et, Tt, Ct, _t, St, qt;
(wt = (ft = window.Sq) == null ? void 0 : ft.Tracking) != null && wt.queue && window.Sq.Tracking.queue.length > 0 && (window.Sq.Tracking.queue.forEach((e) => {
  ((t) => t.data !== void 0)(e) ? window.Sq.Tracking.track(e.data, e.destinations ? { destinations: e.destinations } : void 0) : window.Sq.Tracking.trackExplicit(e);
}), window.Sq.Tracking.queue = []), ((bt = (yt = (vt = window.Sq) == null ? void 0 : vt.Tracking) == null ? void 0 : yt.pageQueue) == null ? void 0 : bt.length) > 0 && (window.Sq.Tracking.pageQueue.forEach((e) => {
  ((t) => t.data !== void 0)(e) ? window.Sq.Tracking.page(e.data, e.destinations ? { destinations: e.destinations } : void 0) : window.Sq.Tracking.pageExplicit(e);
}), window.Sq.Tracking.pageQueue = []), ((Ct = (Tt = (Et = window.Sq) == null ? void 0 : Et.Tracking) == null ? void 0 : Tt.identifyQueue) == null ? void 0 : Ct.length) > 0 && (window.Sq.Tracking.identifyQueue.forEach((e) => {
  window.Sq.Tracking.identify(e.data, e.destinations ? { destinations: e.destinations } : void 0);
}), window.Sq.Tracking.identifyQueue = []), ((qt = (St = (_t = window.Sq) == null ? void 0 : _t.Tracking) == null ? void 0 : St.subscriptions) == null ? void 0 : qt.length) > 0 && (window.Sq.Tracking.subscriptions.forEach((e) => {
  e.type === "subscribe" ? window.Sq.Tracking.subscribe(e.eventName, e.callback) : window.Sq.Tracking.unsubscribe(e.eventName, e.callback);
}), window.Sq.Tracking.subscriptions = []);
export {
  D as S,
  f as a,
  J as b,
  F as c,
  E as e,
  y as g,
  m as r,
  B as s
};
