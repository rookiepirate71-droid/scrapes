/**
 * See docs/ADRs/2026-05-18-analytics-and-tracking-implementation.md for a full breadown
 * of datalayer implementation details and rationale.
 *
 * DataGrail migration:
 * - analytics consent now reads dg_consent_performance_signal
 * - legacy Osano consent_analytics is migrated during the transition
 */

(() => {
  // --- Utilities ---

  /**
   * Standalone reimplementation of js-cookie's `Cookie.get()`.
   *
   * Parses `document.cookie`, URL-decodes names and values, and strips
   *
   * @param {string} [name] - The cookie name to look up. Omit to get all cookies.
   * @returns {string|undefined|Object} The decoded cookie value if `name` is provided and found;
   *   `undefined` if `name` is provided but not found; a `{ name: value }` map of all
   *   cookies if called with no argument.
   */
  function getCookie(name) {
    if (typeof document === "undefined" || (arguments.length && !name)) {
      return;
    }

    var cookies = document.cookie ? document.cookie.split("; ") : [];
    var jar = {};

    for (var i = 0; i < cookies.length; i++) {
      var parts = cookies[i].split("=");
      var rawValue = parts.slice(1).join("=");

      try {
        var found = decodeURIComponent(parts[0]);
        if (!(found in jar)) {
          var value = rawValue;
          if (value[0] === '"') {
            value = value.slice(1, -1);
          }
          jar[found] = value.replace(/(%[\dA-F]{2})+/gi, decodeURIComponent);
        }
        if (name === found) {
          break;
        }
      } catch (_e) {
        // ignore malformed cookie entries
      }
    }

    return name ? jar[name] : jar;
  }

  const COOKIE_ROOT_DOMAIN = "contentful.com";
  const SHARED_COOKIE_DOMAIN = ".contentful.com";

  const CONSENT_COOKIE_NAMES = {
    performance: "dg_consent_performance_signal",
    functional: "dg_consent_functional_signal",
    legacyAnalytics: "consent_analytics",
    legacyPersonalization: "consent_p13n",
  };

  const getSharedCookieDomain = () => {
    try {
      const hostname =
        window.location && window.location.hostname
          ? window.location.hostname.split(":")[0]
          : "";

      if (
        hostname === COOKIE_ROOT_DOMAIN ||
        hostname.endsWith(`.${COOKIE_ROOT_DOMAIN}`)
      ) {
        return SHARED_COOKIE_DOMAIN;
      }
    } catch {}

    return "";
  };

  const setCookie = (name, value, days) => {
    try {
      let cookie =
        encodeURIComponent(name) + "=" + encodeURIComponent(String(value));

      if (typeof days === "number") {
        cookie +=
          "; Expires=" + new Date(Date.now() + days * 864e5).toUTCString();
      }

      cookie += "; Path=/; SameSite=Lax";

      const domain = getSharedCookieDomain();
      if (domain) {
        cookie += "; Domain=" + domain;
      }

      if (location.protocol === "https:") {
        cookie += "; Secure";
      }

      document.cookie = cookie;
    } catch {}
  };

  const deleteCookie = (name, domain) => {
    try {
      let cookie =
        encodeURIComponent(name) +
        "=; Expires=Thu, 01 Jan 1970 00:00:00 GMT; Path=/; SameSite=Lax";

      if (domain) {
        cookie += "; Domain=" + domain;
      }

      if (location.protocol === "https:") {
        cookie += "; Secure";
      }

      document.cookie = cookie;
    } catch {}
  };

  const deleteCookieAcrossScopes = (name) => {
    deleteCookie(name);

    const domain = getSharedCookieDomain();
    if (domain) {
      deleteCookie(name, COOKIE_ROOT_DOMAIN);
      deleteCookie(name, SHARED_COOKIE_DOMAIN);
    }
  };

  const isExplicitConsentValue = (value) => value === "1" || value === "0";

  const migrateLegacyConsentCookies = () => {
    try {
      const migrations = [
        {
          current: CONSENT_COOKIE_NAMES.performance,
          legacy: CONSENT_COOKIE_NAMES.legacyAnalytics,
        },
        {
          current: CONSENT_COOKIE_NAMES.functional,
          legacy: CONSENT_COOKIE_NAMES.legacyPersonalization,
        },
      ];

      for (let i = 0; i < migrations.length; i++) {
        const item = migrations[i];
        const legacyValue = getCookie(item.legacy);
        const currentValue = getCookie(item.current);

        if (!isExplicitConsentValue(legacyValue)) {
          continue;
        }

        if (!isExplicitConsentValue(currentValue)) {
          setCookie(item.current, legacyValue, 365);
        }

        deleteCookieAcrossScopes(item.legacy);
      }
    } catch {}
  };

  /**
   * Safely pushes a payload onto `window.dataLayer`, initializing the array if needed.
   * No-ops silently on error — never throws.
   *
   * @param {Record<string, any>} payload - The GTM event object to push.
   * @returns {void}
   */
  const dlPush = (payload) => {
    try {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push(payload);
    } catch {}
  };

  // --- Consent ---

  /**
   * Returns true if the named cookie is set to `'1'`.
   * Treats only an explicit `'1'` value as consent — everything else, including
   * missing, `'0'`, or any other string, is treated as no consent.
   *
   * @param {string} cookieName - The cookie name to check.
   * @returns {boolean} Whether the cookie value is exactly `'1'`.
   */
  const hasConsentCookie = (cookieName) => {
    try {
      return getCookie(cookieName) === "1";
    } catch {
      return false;
    }
  };

  const getConsentCookieValue = (currentCookieName, legacyCookieName) => {
    return getCookie(currentCookieName) || getCookie(legacyCookieName);
  };

  /**
   * Returns true if the user has granted analytics/performance consent.
   *
   * DataGrail mirror cookie:
   * - dg_consent_performance_signal
   *
   * Legacy Osano mirror cookie during migration:
   * - consent_analytics
   *
   * @returns {boolean}
   */
  const hasAnalyticsConsentCookie = () => {
    try {
      return (
        getConsentCookieValue(
          CONSENT_COOKIE_NAMES.performance,
          CONSENT_COOKIE_NAMES.legacyAnalytics,
        ) === "1"
      );
    } catch {
      return false;
    }
  };

  /**
   * Derives the current consent state, preferring authoritative values from middleware
   * context over the cookie fallback. Middleware consent flags are more reliable than
   * cookies because they are resolved server-side before the page loads.
   *
   * @param {{ dg_consent_performance_signal?: boolean, consent_analytics?: boolean }|null} mw
   * @returns {{ analytics: boolean }} Resolved consent state.
   */
  const getConsentState = (mw) => {
    const analytics =
      typeof mw?.[CONSENT_COOKIE_NAMES.performance] === "boolean"
        ? mw[CONSENT_COOKIE_NAMES.performance]
        : typeof mw?.[CONSENT_COOKIE_NAMES.legacyAnalytics] === "boolean"
          ? mw[CONSENT_COOKIE_NAMES.legacyAnalytics]
          : hasAnalyticsConsentCookie();

    return { analytics };
  };

  // --- Middleware context ---

  /**
   * Reads the middleware context object injected by the edge/middleware layer into
   * `window.__CTFL_MW_CONTEXT__` as a `beforeInteractive` script. Contains server-resolved
   * values such as consent flags, geo data, and ABM context.
   *
   * @returns {Record<string, any>|null} The `window.__CTFL_MW_CONTEXT__` object, or `null`
   *   if not yet set or inaccessible.
   */
  const mwFromWindow = () => {
    try {
      const v = window.__CTFL_MW_CONTEXT__;
      return v && typeof v === "object" ? v : null;
    } catch {
      return null;
    }
  };

  // --- Identity ---

  /**
   * Returns true if the current visitor is an identified customer, determined by the
   * presence of a non-null Segment `ajs_user_id` cookie. The cookie is set by the
   * Contentful app upon login; its value being the string `'null'` indicates a logged-out
   * state and is treated as anonymous.
   *
   * @returns {boolean}
   */
  const isCustomerUser = () => {
    const id = getCookie("ajs_user_id");
    return !!(id && id !== "null");
  };

  // --- Events ---

  /**
   * Pushes a `ctfl_page_view` event to `window.dataLayer` for the given page navigation.
   *
   * This is a Contentful-internal event name (not the GA4-reserved `page_view`) so that
   * GTM can trigger vendor tags independently of GA4's own listener. Both events carry
   * the same page context; GTM routes each to the appropriate downstream vendor.
   *
   * Deduplicates by path via `window.__CTFL_LAST_CTFL_PAGE_VIEW_KEY__` — silently no-ops
   * if the same path was already fired this session.
   *
   * @param {string} path - The page path to record.
   * @param {string} gaUserId - The GA/GTM user ID.
   * @param {'customer'|'anonymous'} userStatus - Whether the visitor is an identified customer.
   * @param {string} [userId] - User ID when analytics consent is granted.
   * @returns {void}
   */
  const ctflPageViewDataLayer = (path, gaUserId, userStatus, userId) => {
    if (typeof window === "undefined") return;

    const pagePath = path || window.location.pathname;

    if (window.__CTFL_LAST_CTFL_PAGE_VIEW_KEY__ === pagePath) {
      return;
    }
    window.__CTFL_LAST_CTFL_PAGE_VIEW_KEY__ = pagePath;

    const payload = {
      event: "ctfl_page_view",
      page_path: pagePath,
      page_url: window.location.href,
      page_view_id: window.crypto?.randomUUID?.() || `${Date.now()}`,
      ga_user_id: gaUserId || "",
      event_label:
        userStatus === "customer" ? "user_id_customer" : "user_id_anonymous",
    };

    if (userId) payload.user_id = userId;

    dlPush(payload);
  };

  // --- Initialisation ---

  migrateLegacyConsentCookies();

  const gaAnonId = window.crypto?.randomUUID?.() || `${Date.now()}`;

  const fireCtflPageView = () => {
    migrateLegacyConsentCookies();

    const mw = mwFromWindow();
    const consent = getConsentState(mw);
    const path = window.location.pathname;

    const segmentAnonId = getCookie("ajs_anonymous_id") || "";
    const gaUserId =
      consent.analytics && segmentAnonId ? segmentAnonId : gaAnonId;

    const userStatus = isCustomerUser() ? "customer" : "anonymous";

    const userCookieId = getCookie("ajs_user_id") || "";
    const userUuid = window.crypto?.randomUUID?.() || `${Date.now()}`;
    const userId = consent.analytics
      ? userCookieId || segmentAnonId || userUuid
      : "";

    ctflPageViewDataLayer(path, gaUserId, userStatus, userId);
  };

  const afterRouteChange = (callback) => {
    window.setTimeout(callback, 0);
  };

  fireCtflPageView();

  if (!window.__CTFL_HISTORY_PATCHED__) {
    window.__CTFL_HISTORY_PATCHED__ = true;

    window.addEventListener("popstate", () => {
      afterRouteChange(fireCtflPageView);
    });

    const originalPushState = window.history.pushState;
    window.history.pushState = function (...args) {
      const result = originalPushState.apply(this, args);
      afterRouteChange(fireCtflPageView);
      return result;
    };

    const originalReplaceState = window.history.replaceState;
    window.history.replaceState = function (...args) {
      const result = originalReplaceState.apply(this, args);
      afterRouteChange(fireCtflPageView);
      return result;
    };
  }
})();
