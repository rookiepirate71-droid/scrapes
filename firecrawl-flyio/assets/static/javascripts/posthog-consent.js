// Landing-site analytics loader + consent gate (PostHog and Google GA4/GTM).
//
// Companion to the vendored PostHog library at /static/javascripts/posthog.js
// (posthog-js 1.400.1 `array.no-external.js` — no remote code loading). Both are
// included by layouts/html.html.erb ONLY when POSTHOG_API_KEY is set at build time,
// so the site is completely inert when the key is absent.
//
// Landing has no server, so it asks ui-ex's /api/consent-scope (same fly.io origin,
// cookies included) for two things the static site can't determine itself:
//   * eu_scope     — did the visitor arrive via an EEA/UK edge (consent needed)?
//   * authenticated — is the visitor logged in?
//
// ALL tracking (PostHog and Google) is suppressed for authenticated visitors — the
// identity kill-switch ui-ex enforces server-side. Because auth/region are only known
// after that async fetch, GA4/GTM are loaded here client-side (mirroring ui-ex's
// gtag + GTM via the analytics.fly.io proxy) rather than synchronously in the layout,
// so we never load them for a logged-in visitor. Google Consent Mode v2 defaults to
// denied for undecided EEA/UK visitors and is granted via the same banner.
(function () {
  var root = window.FLY_ANALYTICS;
  if (!root) return;
  var ph = root.posthog || {};
  var ga = root.google || {};

  var CONSENT_KEY = "ph_consent"; // localStorage: "granted" | "denied" | null

  function storedConsent() {
    try {
      return window.localStorage.getItem(CONSENT_KEY);
    } catch (e) {
      return null;
    }
  }

  function persistConsent(value) {
    try {
      window.localStorage.setItem(CONSENT_KEY, value);
    } catch (e) {
      /* storage disabled — consent is session-only */
    }
  }

  // Fail CLOSED: if we can't reach ui-ex to confirm region + login state, load nothing.
  fetch("/api/consent-scope", { headers: { Accept: "application/json" } })
    .then(function (r) {
      return r.ok ? r.json() : null;
    })
    .catch(function () {
      return null;
    })
    .then(function (data) {
      if (!data) return;
      // Identity kill-switch: never run any analytics for a logged-in visitor.
      if (data.authenticated) return;
      start(Boolean(data.eu_scope));
    });

  function start(euScope) {
    var consent = storedConsent();
    initPosthog(euScope, consent);
    initGoogle(euScope, consent);

    if (euScope) {
      injectUI();
      setHidden("footer-cookie-prefs", false); // withdraw control (footer Legal column / docs About nav)
      if (consent === null) openBanner();
    }
  }

  // Hosts we treat as "us" for referrer attribution: the fly.io apex and any *.fly.io
  // subdomain (fly.io, www.fly.io, docs.fly.io, …) plus the current page host.
  function isInternalHost(host, currentHost) {
    return host === currentHost || host === "fly.io" || host.endsWith(".fly.io");
  }

  // Scrub self-referrals from NATIVE posthog captures. posthog-js reads
  // $referrer/$referring_domain straight from document.referrer, so internal
  // page-to-page navigation (marketing pages are full reloads, not an SPA) records
  // fly.io as the referring domain and pollutes source/channel breakdowns. Rewrite any
  // internal referrer (and the $initial_* pair) to PostHog's "$direct" sentinel.
  // Mirrors ui-ex assets/js/posthog.js. (PostHog has no native referral-exclusion list,
  // so before_send is the supported mechanism.)
  function scrubInternalReferrer(props, currentHost) {
    if (!props) return;
    var pairs = [
      ["$referring_domain", "$referrer"],
      ["$initial_referring_domain", "$initial_referrer"],
    ];
    for (var i = 0; i < pairs.length; i++) {
      var domainKey = pairs[i][0];
      var urlKey = pairs[i][1];
      var domain = props[domainKey];
      if (
        typeof domain === "string" &&
        domain !== "$direct" &&
        isInternalHost(domain, currentHost)
      ) {
        props[domainKey] = "$direct";
        props[urlKey] = "$direct";
      }
    }
  }

  function beforeSend(event) {
    if (!event || !event.properties) return event;
    var currentHost = window.location.hostname;
    scrubInternalReferrer(event.properties, currentHost);
    scrubInternalReferrer(event.properties.$set_once, currentHost);
    return event;
  }

  function initPosthog(euScope, consent) {
    if (!ph.apiKey || typeof window.posthog === "undefined") return;
    var startOptedOut = euScope && consent !== "granted";
    window.posthog.init(ph.apiKey, {
      api_host: ph.apiHost,
      ui_host: "https://eu.posthog.com",
      // Belt-and-braces vs the no-external vendored bundle: even though the build
      // strips the remote-extension loader, forbid any external dependency fetch so a
      // future bundle swap can't reintroduce remote code (matches ui-ex #4958).
      disable_external_dependency_loading: true,
      // Strip self-referrals (fly.io / *.fly.io) from native captures so internal
      // navigation doesn't overwrite the real traffic source. See beforeSend.
      before_send: beforeSend,
      autocapture: false,
      capture_dead_clicks: false,
      rageclick: false,
      enable_heatmaps: false,
      disable_session_recording: true,
      disable_surveys: true,
      capture_exceptions: false,
      person_profiles: "identified_only",
      capture_pageview: true,
      capture_pageleave: true,
      persistence: startOptedOut ? "memory" : "localStorage+cookie",
      opt_out_capturing_by_default: startOptedOut,
      advanced_disable_decide: true,
    });
  }

  // GA4 (gtag) + GTM through the first-party analytics.fly.io proxy — mirrors ui-ex's
  // FlyWeb.SharedHTML.google_tag/google_tag_manager, minus the user_id and the
  // client_id/session_id capture (landing is anonymous and has no signup flow).
  function initGoogle(euScope, consent) {
    if (!ga.gtmId || !ga.gaId || !ga.analyticsDomain) return;
    var base = "https://" + ga.analyticsDomain;

    window.dataLayer = window.dataLayer || [];
    window.gtag =
      window.gtag ||
      function () {
        dataLayer.push(arguments);
      };

    // Consent Mode v2 default: granted for non-EU (or already-accepted); denied for
    // undecided/declined EEA/UK. Must be set before the tags load.
    setGoogleConsent(!euScope || consent === "granted" ? "granted" : "denied");

    gtag("js", new Date());
    gtag("config", ga.gaId, { transport_url: base, first_party_collection: true });

    loadScript(base + "/gtag/js?id=" + ga.gaId);
    loadScript(base + "/gtm.js?id=" + ga.gtmId);
  }

  function setGoogleConsent(state) {
    gtag("consent", "default", consentPayload(state));
  }

  function updateGoogleConsent(state) {
    if (typeof window.gtag !== "function") return;
    window.gtag("consent", "update", consentPayload(state));
  }

  function consentPayload(state) {
    return {
      ad_storage: state,
      analytics_storage: state,
      ad_user_data: state,
      ad_personalization: state,
    };
  }

  function loadScript(src) {
    var s = document.createElement("script");
    s.async = true;
    s.src = src;
    document.head.appendChild(s);
  }

  function grant() {
    persistConsent("granted");
    if (typeof window.posthog !== "undefined" && window.posthog.opt_in_capturing) {
      window.posthog.opt_in_capturing({ captureEventName: false });
      window.posthog.capture("$pageview");
    }
    updateGoogleConsent("granted");
    closeBanner();
  }

  function deny() {
    persistConsent("denied");
    if (typeof window.posthog !== "undefined" && window.posthog.opt_out_capturing) {
      window.posthog.opt_out_capturing();
    }
    updateGoogleConsent("denied");
    closeBanner();
  }

  function openBanner() {
    setHidden("ph-consent-banner", false);
  }

  function closeBanner() {
    setHidden("ph-consent-banner", true);
  }

  function setHidden(id, hidden) {
    var el = document.getElementById(id);
    if (el) el.hidden = hidden;
  }

  // Clone the consent UI from the <template> the layout renders (markup lives in
  // pages/shared/_posthog_banner.html.erb) and wire up its controls.
  function injectUI() {
    if (document.getElementById("ph-consent-banner")) return;
    var tmpl = document.getElementById("ph-consent-template");
    if (!tmpl || !tmpl.content) return;
    document.body.appendChild(tmpl.content.cloneNode(true));
    document.getElementById("ph-consent-accept").addEventListener("click", grant);
    document.getElementById("ph-consent-reject").addEventListener("click", deny);
    // The "Cookie preferences" reopen control lives in the footer Legal column, or the
    // docs About nav (an <a href="#"> there — preventDefault stops the jump-to-top).
    var prefs = document.getElementById("footer-cookie-prefs");
    if (prefs) {
      prefs.addEventListener("click", function (e) {
        e.preventDefault();
        openBanner();
      });
    }
  }
})();
