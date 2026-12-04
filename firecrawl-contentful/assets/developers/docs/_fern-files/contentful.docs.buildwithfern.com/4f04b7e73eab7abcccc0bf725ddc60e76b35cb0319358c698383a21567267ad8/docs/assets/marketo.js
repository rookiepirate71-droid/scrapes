/**
 * Marketo Munchkin tracking
 *
 * Gates behind DataGrail performance consent:
 * - dg_consent_performance_signal
 *
 * During migration, falls back to the legacy Osano mirror cookie:
 * - consent_analytics
 *
 * On consent denial or withdrawal: deletes _mkto_trk across all cookie scopes it could have been
 * set under — host-only, Domain=contentful.com, and Domain=.contentful.com.
 *
 * On SPA navigation: fires visitWebPage for each route change detected via history patching.
 * Consent changes cause a full page reload handled by consent.js, so re-initialization happens
 * naturally on the next load.
 */
(function () {
  "use strict";

  var SITE_ID = window.__MUNCHKIN_SITE_ID__;
  if (!SITE_ID) return;

  var COOKIE_ROOT_DOMAIN = "contentful.com";
  var SHARED_COOKIE_DOMAIN = ".contentful.com";

  var CONSENT_COOKIE_NAMES = {
    performance: "dg_consent_performance_signal",
    legacyAnalytics: "consent_analytics",
  };

  // ─── Cookie helpers ───────────────────────────────────────────────────────────
  function getCookie(name) {
    var match = document.cookie.match(
      new RegExp(
        "(?:^|; )" +
          name.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, "\\$&") +
          "=([^;]*)",
      ),
    );
    return match ? decodeURIComponent(match[1]) : null;
  }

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

  function isExplicitConsentValue(value) {
    return value === "1" || value === "0";
  }

  function migrateLegacyAnalyticsConsentCookie() {
    var legacyValue = getCookie(CONSENT_COOKIE_NAMES.legacyAnalytics);
    var currentValue = getCookie(CONSENT_COOKIE_NAMES.performance);

    if (
      isExplicitConsentValue(legacyValue) &&
      !isExplicitConsentValue(currentValue)
    ) {
      setCookie(CONSENT_COOKIE_NAMES.performance, legacyValue, 365);
      currentValue = legacyValue;
    }

    if (isExplicitConsentValue(legacyValue)) {
      deleteCookieAcrossScopes(CONSENT_COOKIE_NAMES.legacyAnalytics);
    }

    return currentValue;
  }

  function getDeleteDomains() {
    var host = window.location.hostname;
    if (
      host === "localhost" ||
      host.endsWith(".localhost") ||
      /^[0-9.]+$/.test(host) ||
      host.includes(":")
    )
      return [];

    var parts = host.split(".").filter(Boolean);
    if (parts.length < 2) return [];

    var root = parts.slice(-2).join(".");
    return [root, "." + root];
  }

  function deleteMktoCookie() {
    try {
      var base =
        "_mkto_trk=; Expires=Thu, 01 Jan 1970 00:00:00 GMT; Path=/; SameSite=Lax";

      document.cookie = base;

      if (location.protocol === "https:") {
        document.cookie = base + "; Secure";
      }

      var domains = getDeleteDomains();

      for (var i = 0; i < domains.length; i++) {
        document.cookie = base + "; Domain=" + domains[i];

        if (location.protocol === "https:") {
          document.cookie = base + "; Domain=" + domains[i] + "; Secure";
        }
      }
    } catch (e) {}
  }

  // ─── Consent check ────────────────────────────────────────────────────────────
  function hasAnalyticsConsent() {
    var migratedValue = migrateLegacyAnalyticsConsentCookie();
    var v = migratedValue || getCookie(CONSENT_COOKIE_NAMES.performance);

    if (v === "1") return true;
    if (v === "0") return false;

    return false;
  }

  // ─── Munchkin init & page tracking ───────────────────────────────────────────
  function initMunchkin() {
    if (window.__munchkinInitialized) return;
    if (!window.Munchkin || typeof window.Munchkin.init !== "function") return;

    window.Munchkin.init(SITE_ID, { asyncOnly: true });
    window.__munchkinInitialized = true;
  }

  function trackPage(url) {
    if (!hasAnalyticsConsent()) {
      deleteMktoCookie();
      return;
    }

    if (
      !window.Munchkin ||
      typeof window.Munchkin.munchkinFunction !== "function"
    ) {
      return;
    }

    try {
      window.Munchkin.munchkinFunction("visitWebPage", {
        url: url || window.location.href,
      });
    } catch (e) {}
  }

  function loadAndInit() {
    if (!hasAnalyticsConsent()) {
      deleteMktoCookie();
      return;
    }

    if (document.getElementById("munchkin-script")) {
      initMunchkin();
      return;
    }

    var script = document.createElement("script");
    script.id = "munchkin-script";
    script.src = "https://munchkin.marketo.net/munchkin.js";
    script.async = true;

    script.onload = function () {
      initMunchkin();
      trackPage();
    };

    document.head.appendChild(script);
  }

  // ─── SPA route change detection ───────────────────────────────────────────────
  function setupSpaTracking() {
    if (window.__munchkinSpaTrackingSetup) return;
    window.__munchkinSpaTrackingSetup = true;

    var lastUrl = window.location.href;

    function onRouteChange(url) {
      window.setTimeout(function () {
        var nextUrl = url || window.location.href;

        if (nextUrl === lastUrl) return;

        lastUrl = nextUrl;
        trackPage(nextUrl);
      }, 0);
    }

    if (
      window.navigation &&
      typeof window.navigation.addEventListener === "function"
    ) {
      window.navigation.addEventListener("navigate", function (event) {
        var url = event && event.destination && event.destination.url;
        onRouteChange(url);
      });
    } else {
      var originalPushState = window.history.pushState;
      var originalReplaceState = window.history.replaceState;

      window.history.pushState = function () {
        originalPushState.apply(window.history, arguments);
        onRouteChange(window.location.href);
      };

      window.history.replaceState = function () {
        originalReplaceState.apply(window.history, arguments);
        onRouteChange(window.location.href);
      };

      window.addEventListener("popstate", function () {
        onRouteChange(window.location.href);
      });
    }
  }

  // ─── Initial load ─────────────────────────────────────────────────────────────
  setupSpaTracking();

  // Give DataGrail a short moment to initialize consent state before checking consent.
  window.setTimeout(function () {
    loadAndInit();
  }, 500);
})();
