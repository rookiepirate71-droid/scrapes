var d = (e, i, t) => new Promise((a, n) => {
  var o = (s) => {
    try {
      l(t.next(s));
    } catch (c) {
      n(c);
    }
  }, r = (s) => {
    try {
      l(t.throw(s));
    } catch (c) {
      n(c);
    }
  }, l = (s) => s.done ? a(s.value) : Promise.resolve(s.value).then(o, r);
  l((t = t.apply(e, i)).next());
});
import { g as h, s as f, r as b, S as E, b as T, c as S, a as u, e as p } from "./pwt.es.js";
const $ = new class {
  constructor() {
    this.flags = {}, this.initialized = !1;
  }
  get(e) {
    if (!this.initialized) {
      const t = this.init();
      if (t !== null) return [t, null];
    }
    const i = this.flags[e];
    return i === void 0 ? (h.warn(`Flag ${e} does not exist in sq:flags. Make sure it has been added to flag_config. Returning null instead.`), [new Error(`Flag ${e} does not exist in sq:flags. Make sure it has been added to flag_config. Returning null instead.`), null]) : [null, i];
  }
  init() {
    const [e, i] = f("sq:flags");
    return e !== null ? new Error("sq:flags meta tag cannot be found or has invalid content.") : (this.flags = i, this.initialized = !0, null);
  }
}(), m = (e) => {
  const [i, t] = $.get(e);
  return i !== null ? (h.warn(i), !1) : t !== null && Array.isArray(t) ? t.length !== 0 && (t[0] === "*" || new RegExp(`^/[a-z]{2}/[a-z]{2}/(?:${t.join("|")})/?$`).test(window.location.pathname) || t.includes(window.location.pathname)) : (h.warn(new Error(`Feature flag: ${e} is not in the correct format`)), !1);
}, y = "_sqtraits", k = "_sqgroups", z = `https://api.${b.env === "production" ? "" : "broadway."}squareup.com/api/v1/xms/personalization/profiles`, g = `.${window.location.hostname}`, _ = 36e5, q = { key: "segmentation", cookieName: y, timeMS: 864e5, action: "Set Segmentation Cookie" }, v = { key: "groups", cookieName: k, timeMS: _, action: "Set Groups Cookie" };
new class {
  constructor() {
    this.entityType = null, this.entityId = null, window.Sq.Tracking.subscribe(E, (e) => d(this, null, function* () {
      this.analyticsTrackingEnabled = e.detail.analyticsTrackingEnabled, this.analyticsTrackingEnabled || this.deleteAllCookies();
    })), window.Sq.Tracking.subscribe(T, (e) => d(this, null, function* () {
      this.entityType = e.detail.entityType || null, this.entityId = e.detail.entityId || null, this.analyticsTrackingEnabled && (yield Promise.all([this.applySegment(), this.applyGroups()]), this.trackPersonalizedExperiences());
    })), window.Sq.Tracking.subscribe(S, (e) => d(this, null, function* () {
      this.analyticsTrackingEnabled = e.detail.analyticsTrackingEnabled, this.analyticsTrackingEnabled ? (yield Promise.all([this.applySegment(), this.applyGroups()]), this.trackPersonalizedExperiences()) : this.deleteAllCookies();
    }));
  }
  applySegment() {
    return m("personalization_segment_pages_list") && this.analyticsTrackingEnabled ? this.setCookieAndTrack(q) : Promise.resolve();
  }
  applyGroups() {
    return m("personalization_groups_pages_list") && this.analyticsTrackingEnabled ? this.setCookieAndTrack(v) : Promise.resolve();
  }
  trackPersonalizedExperiences() {
    const [e] = document.getElementsByName("optly_p13n_rendered");
    if (!e) return;
    const i = e.content.split(";");
    for (const t of i) {
      if (t.length === 0) continue;
      const [a, n] = t.split(":");
      a !== void 0 && n !== void 0 && window.Sq.Tracking.track({ action: "Set Personalized Experience", category: "", properties: { experimentName: a, variationName: n } }, { destinations: ["cdp"] });
    }
  }
  deleteAllCookies() {
    u.remove(y, { domain: g }), u.remove(k, { domain: g });
  }
  setCookieAndTrack(e) {
    return d(this, null, function* () {
      const { cookieName: i, key: t, action: a } = e;
      if (this.canSetCookie(e)) try {
        const n = yield fetch(this.url(t));
        if (!n.ok) throw new Error(`request returned a status of: ${n.status}`);
        const o = yield n.json();
        if (!o || !o.result || !o.result[t]) return void p.captureException(new Error(`Personalization: API response format is incorrect for setting ${i}`));
        const r = o.result[t], l = Object.entries(r).map(([c, w]) => `${c}=${w}`);
        l.push(`_ts=${(/* @__PURE__ */ new Date()).toISOString()}`);
        const s = l.join("&");
        u.set(i, s, { expires: 30, domain: g }), window.Sq.Tracking.track({ action: a, category: "", properties: r }, { destinations: ["cdp"] });
      } catch (n) {
        p.captureException(new Error(`could not set cookie ${i}: ${n}`));
      }
    });
  }
  canSetCookie(e) {
    const { cookieName: i, timeMS: t } = e;
    return !!this.isDataOlderThan(t, i) && this.entityType === "merchant" && (this.entityId !== null || (p.captureException(new Error("Personalization: Invalid entity id obtained from CDP")), !1));
  }
  url(e) {
    return `${z}/${this.entityType}/${this.entityId}/${e}`;
  }
  isDataOlderThan(e, i) {
    const t = u.get(i);
    if (!t) return !0;
    const a = Object.fromEntries(t.split("&").map((r) => r.split("=")))._ts, n = new Date(Number(a));
    if (Number.isNaN(n.getTime())) return !0;
    const o = new Date(Number(a)).getTime() + e;
    return Date.now() > o;
  }
}();
