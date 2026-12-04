/**
 * Analytics & Consent
 *
 * This project uses DataGrail as its Consent Management Platform (CMP) to collect and store user
 * cookie preferences in compliance with GDPR and similar regulations. DataGrail renders the cookie
 * consent banner, persists the user's choices, and exposes consent state through its banner API
 * and dgEvent callbacks.
 *
 * Fern's native analytics.gtm and analytics.segment integrations handle loading Google Tag Manager
 * and Segment, but neither integration is natively aware of DataGrail. GTM uses its own consent API
 * — Google Consent Mode v2 — which reads consent signals from window.dataLayer in a different
 * format (granted/denied per storage category).
 *
 * consent.js bridges this gap. It loads beforeInteractive and does three things:
 *   (1) sets Google Consent Mode defaults to denied-by-default so GTM tags are blocked until
 *   consent is confirmed;
 *   (2) registers DataGrail callbacks, reads existing consent state for returning users, and
 *   mirrors consent into app-readable cookies;
 *   (3) translates DataGrail's consent vocabulary into Google's and pushes the update into
 *   dataLayer via gtag('consent', 'update', ...).
 *
 * Legacy Osano mirror cookies are migrated once:
 *   - consent_analytics -> dg_consent_performance_signal
 *   - consent_p13n      -> dg_consent_functional_signal
 */
(function () {
  "use strict";

  var COOKIE_ROOT_DOMAIN = "contentful.com";
  var SHARED_COOKIE_DOMAIN = ".contentful.com";

  var CONSENT_COOKIE_NAMES = {
    performance: "dg_consent_performance_signal",
    functional: "dg_consent_functional_signal",
    legacyAnalytics: "consent_analytics",
    legacyPersonalization: "consent_p13n",
  };

  // ─── Google Consent Mode v2 defaults ─────────────────────────────────────────
  window.dataLayer = window.dataLayer || [];
  window.dgEvent = window.dgEvent || [];

  function gtag() {
    window.dataLayer.push(arguments);
  }

  gtag("consent", "default", {
    ad_storage: "denied",
    analytics_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    personalization_storage: "denied",
    functionality_storage: "granted",
    security_storage: "granted",
    wait_for_update: 1500,
  });

  gtag("set", "ads_data_redaction", true);
  gtag("set", "url_passthrough", true);

  // ─── Cookie helpers ──────────────────────────────────────────────────────────
  function getSharedCookieDomain() {
    try {
      var hostname =
        window.location && window.location.hostname
          ? window.location.hostname.split(":")[0]
          : "";

      if (
        hostname === COOKIE_ROOT_DOMAIN ||
        hostname.endsWith("." + COOKIE_ROOT_DOMAIN)
      ) {
        return SHARED_COOKIE_DOMAIN;
      }
    } catch (e) {}

    return "";
  }

  function setCookie(name, value, days) {
    try {
      var cookie =
        encodeURIComponent(name) + "=" + encodeURIComponent(String(value));

      if (typeof days === "number") {
        cookie +=
          "; Expires=" + new Date(Date.now() + days * 864e5).toUTCString();
      }

      cookie += "; Path=/; SameSite=Lax";

      var domain = getSharedCookieDomain();
      if (domain) {
        cookie += "; Domain=" + domain;
      }

      if (location.protocol === "https:") {
        cookie += "; Secure";
      }

      document.cookie = cookie;
    } catch (e) {}
  }

  function deleteCookie(name, domain) {
    try {
      var cookie =
        encodeURIComponent(name) +
        "=; Expires=Thu, 01 Jan 1970 00:00:00 GMT; Path=/; SameSite=Lax";

      if (domain) {
        cookie += "; Domain=" + domain;
      }

      if (location.protocol === "https:") {
        cookie += "; Secure";
      }

      document.cookie = cookie;
    } catch (e) {}
  }

  function deleteCookieAcrossScopes(name) {
    deleteCookie(name);

    var domain = getSharedCookieDomain();
    if (domain) {
      deleteCookie(name, COOKIE_ROOT_DOMAIN);
      deleteCookie(name, SHARED_COOKIE_DOMAIN);
    }
  }

  function getCookie(name) {
    try {
      var parts = document.cookie ? document.cookie.split("; ") : [];

      for (var i = 0; i < parts.length; i++) {
        var part = parts[i];
        var eqIndex = part.indexOf("=");
        var key = eqIndex >= 0 ? part.slice(0, eqIndex) : part;

        if (decodeURIComponent(key) === name) {
          return eqIndex >= 0
            ? decodeURIComponent(part.slice(eqIndex + 1))
            : "";
        }
      }

      return "";
    } catch (e) {
      return "";
    }
  }

  function isExplicitConsentValue(value) {
    return value === "1" || value === "0";
  }

  function migrateLegacyConsentCookies() {
    var migrations = [
      {
        current: CONSENT_COOKIE_NAMES.performance,
        legacy: CONSENT_COOKIE_NAMES.legacyAnalytics,
      },
      {
        current: CONSENT_COOKIE_NAMES.functional,
        legacy: CONSENT_COOKIE_NAMES.legacyPersonalization,
      },
    ];

    for (var i = 0; i < migrations.length; i++) {
      var item = migrations[i];
      var legacyValue = getCookie(item.legacy);
      var currentValue = getCookie(item.current);

      if (!isExplicitConsentValue(legacyValue)) {
        continue;
      }

      if (!isExplicitConsentValue(currentValue)) {
        setCookie(item.current, legacyValue, 365);
      }

      deleteCookieAcrossScopes(item.legacy);
    }
  }

  // ─── DataGrail helpers ───────────────────────────────────────────────────────
  function dgConsentValueFromPayload(payload, category) {
    try {
      var items =
        payload &&
        payload.consentPreferences &&
        payload.consentPreferences.cookieOptions;

      if (!Array.isArray(items)) return "unknown";

      var expectedKey = "dg-category-" + category;

      for (var i = 0; i < items.length; i++) {
        var item = items[i];

        if (item && item.gtm_key === expectedKey) {
          if (typeof item.isEnabled === "boolean") {
            return item.isEnabled ? "granted" : "denied";
          }

          return "unknown";
        }
      }

      return "unknown";
    } catch (e) {
      return "unknown";
    }
  }

  function dgConsentValue(category, payload) {
    try {
      if (
        window.DG_BANNER_API &&
        typeof window.DG_BANNER_API.categoryEnabled === "function"
      ) {
        var enabled = window.DG_BANNER_API.categoryEnabled(category);

        if (typeof enabled === "boolean") {
          return enabled ? "granted" : "denied";
        }
      }
    } catch (e) {}

    return dgConsentValueFromPayload(payload, category);
  }

  function normalizeStatus(value) {
    return value === "granted" ? "granted" : "denied";
  }

  function resolveCookieStatus(currentCookieName, legacyCookieName) {
    var currentValue = getCookie(currentCookieName);

    if (currentValue === "1") return "granted";
    if (currentValue === "0") return "denied";

    var legacyValue = getCookie(legacyCookieName);

    if (legacyValue === "1") return "granted";
    if (legacyValue === "0") return "denied";

    return "denied";
  }

  function resolveConsentStatus(
    payload,
    category,
    currentCookieName,
    legacyCookieName,
  ) {
    var value = dgConsentValue(category, payload);

    if (value === "granted" || value === "denied") {
      return value;
    }

    return resolveCookieStatus(currentCookieName, legacyCookieName);
  }

  function statusToCookieValue(status) {
    return status === "granted" ? "1" : "0";
  }

  function getResolvedConsent(payload) {
    return {
      essential: normalizeStatus(dgConsentValue("essential", payload)),
      functional: resolveConsentStatus(
        payload,
        "functional",
        CONSENT_COOKIE_NAMES.functional,
        CONSENT_COOKIE_NAMES.legacyPersonalization,
      ),
      performance: resolveConsentStatus(
        payload,
        "performance",
        CONSENT_COOKIE_NAMES.performance,
        CONSENT_COOKIE_NAMES.legacyAnalytics,
      ),
      marketing: normalizeStatus(dgConsentValue("marketing", payload)),
    };
  }

  function mapConsent(resolvedConsent) {
    return {
      analytics_storage: resolvedConsent.performance,
      ad_storage: resolvedConsent.marketing,
      ad_user_data: resolvedConsent.marketing,
      ad_personalization: resolvedConsent.marketing,
      personalization_storage: resolvedConsent.functional,
      functionality_storage: "granted",
      security_storage: "granted",
    };
  }

  function syncAppConsentCookies(resolvedConsent) {
    setCookie(
      CONSENT_COOKIE_NAMES.performance,
      statusToCookieValue(resolvedConsent.performance),
      365,
    );

    setCookie(
      CONSENT_COOKIE_NAMES.functional,
      statusToCookieValue(resolvedConsent.functional),
      365,
    );

    deleteCookieAcrossScopes(CONSENT_COOKIE_NAMES.legacyAnalytics);
    deleteCookieAcrossScopes(CONSENT_COOKIE_NAMES.legacyPersonalization);
  }

  function pushDGConsentState(payload, callbackEventName) {
    window.dataLayer = window.dataLayer || [];

    migrateLegacyConsentCookies();

    var resolvedConsent = getResolvedConsent(payload);
    var googleConsent = mapConsent(resolvedConsent);

    syncAppConsentCookies(resolvedConsent);

    gtag("consent", "update", googleConsent);

    var pagePath = "";
    var pageLocation = "";

    try {
      pagePath =
        window.location && window.location.pathname
          ? window.location.pathname
          : "";
      pageLocation =
        window.location && window.location.href ? window.location.href : "";
    } catch (e) {}

    window.dataLayer.push({
      event: "dg_consent_state",
      dg_consent_callback_event: callbackEventName || "",
      dg_consent_action: (payload && payload.action) || "",
      dg_consent_policy: (payload && payload.policyName) || "",

      dg_consent_essential: resolvedConsent.essential,
      dg_consent_functional: resolvedConsent.functional,
      dg_consent_performance: resolvedConsent.performance,
      dg_consent_marketing: resolvedConsent.marketing,

      // app mirror consent fields
      dg_consent_performance_signal: resolvedConsent.performance === "granted",
      dg_consent_functional_signal: resolvedConsent.functional === "granted",

      page_path: pagePath,
      page_location: pageLocation,
      googleConsent: googleConsent,
    });
  }

  // ─── Initial migration ───────────────────────────────────────────────────────
  migrateLegacyConsentCookies();

  // ─── DataGrail callbacks ─────────────────────────────────────────────────────
  if (!window.__CTFL_DG_CONSENT_CALLBACKS_REGISTERED__) {
    window.__CTFL_DG_CONSENT_CALLBACKS_REGISTERED__ = true;

    window.dgEvent.push({
      event: "initial_preference_callback",
      params: function (payload) {
        pushDGConsentState(payload, "initial_preference_callback");
      },
    });

    window.dgEvent.push({
      event: "preference_callback",
      params: function (payload) {
        pushDGConsentState(payload, "preference_callback");

        // Preserve the prior consent.js behavior: after a preference save,
        // reload so vendor scripts initialize/stop from a clean page state.
        window.location.reload();
      },
    });
  }
})();
