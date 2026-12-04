(function () {
  "use strict";

  // ======== CONFIG ========
  const CONFIG = {
    // Determines which links get UTM params
    // "same-origin": only links to the exact same domain, protocol, and port
    // "same-host": any link to the same hostname (ignoring protocol/port)
    // "all": modifies every http(s) link (use with caution)
    domainScope: "same-host",

    // How to handle links that already have some of the same query params
    // "overwrite": replace existing values with those from the page URL
    // "preserve": keep existing link values and don't overwrite
    mergeStrategy: "overwrite",

    // Which params to include
    // "allExceptSensitive": include everything except secret/auth params
    // "allowMarketing": include only typical marketing params (utm_*, ref, etc.)
    includeMode: "allExceptSensitive",

    // Explicitly allow or deny certain parameter keys (case-insensitive)
    explicitAllow: [], // Example: ["ref"]
    explicitDeny: [],  // Example: ["debug"]

    // Skip links that start with these protocols (don't touch them)
    skipProtocols: ["mailto:", "tel:", "javascript:", "data:"],

    // Watch the DOM for new elements and update them automatically
    observeMutations: true,

    // On click, redecorate the clicked link before navigation
    // (useful if hrefs change dynamically right before the click)
    decorateOnClick: true,

    // Re-run the logic when SPA routes change (pushState/replaceState/popstate)
    handleSpaNav: true
  };

  // ======== HELPER CONSTANTS ========

  // Set of key names that look sensitive (we never want to propagate these)
  const SENSITIVE_KEYS = new Set([
    "password","pass","pwd",
    "token","access_token","id_token","refresh_token",
    "auth","auth_token","authorization","bearer",
    "secret","apikey","api_key","key",
    "code","state",          // OAuth-like params
    "session","sessionid","sid","phpsessid","jsessionid",
    "_ga","_gid","_gac"      // Google Analytics internal IDs
  ]);

  // Function that returns true if a param name looks like a marketing param
  const marketingLike = (k) =>
    /^utm_/.test(k) ||               // starts with utm_
    /(clid|braid)$/i.test(k) ||      // ends with clid/braid (ad click IDs)
    /^(ref|campaign|source|medium|content|term)$/i.test(k); // common attribution keys

  // ======== CORE HELPERS ========

  // Parse URL query params (returns an object)
  function parseSearchParams(search) {
    const out = {};
    if (!search) return out;
    // Strip leading ? if present
    const sp = new URLSearchParams(search.startsWith("?") ? search.slice(1) : search);
    // Loop through each param and add it to the object
    sp.forEach((v, k) => { if (!(k in out)) out[k] = v; });
    return out;
  }

  // Filter out sensitive or disallowed params according to CONFIG
  function filterParams(params) {
    const filtered = {};
    for (const [rawK, v] of Object.entries(params)) {
      const k = String(rawK).toLowerCase();
      if (CONFIG.explicitDeny.includes(k)) continue;        // skip explicitly denied
      if (CONFIG.explicitAllow.includes(k)) {               // always include explicitly allowed
        filtered[rawK] = v;
        continue;
      }
      if (CONFIG.includeMode === "allowMarketing") {         // marketing-only mode
        if (marketingLike(k)) filtered[rawK] = v;
        continue;
      }
      if (SENSITIVE_KEYS.has(k)) continue;                  // skip known sensitive keys
      if (k.startsWith("_")) continue;                      // skip "internal" keys (start with _)
      filtered[rawK] = v;                                   // keep everything else
    }
    return filtered;
  }

  // Check if a given href should be skipped (non-HTTP links, anchors, etc.)
  function isSkippableHref(href) {
    if (!href) return true;                // empty
    if (href[0] === "#") return true;      // in-page anchor
    const lower = href.trim().toLowerCase();
    // skip mailto:, tel:, javascript:, etc.
    return CONFIG.skipProtocols.some(p => lower.startsWith(p));
  }

  // Check whether a link's URL is within our domain scope (so we don't mess with external links)
  function withinScope(urlObj) {
    try {
      if (CONFIG.domainScope === "all")
        return urlObj.protocol === "http:" || urlObj.protocol === "https:";
      if (CONFIG.domainScope === "same-host")
        return urlObj.hostname === location.hostname;
      // default: same-origin (exact protocol+host+port match)
      return urlObj.origin === location.origin;
    } catch {
      return false;
    }
  }

  // Merge the collected params into a given URL object, respecting the mergeStrategy
  function mergeParamsIntoUrl(urlObj, extraParams) {
    const sp = urlObj.searchParams;
    for (const [k, v] of Object.entries(extraParams)) {
      if (CONFIG.mergeStrategy === "preserve" && sp.has(k)) continue; // keep existing
      sp.set(k, v); // add or overwrite param
    }
    // Update the URL's search string
    urlObj.search = sp.toString();
    // Return the modified URL string
    return urlObj.toString();
  }

  // Extract the query params from the *current page URL*, filtered for safety
  function getCurrentParams() {
    const fromUrl = parseSearchParams(location.search);
    return filterParams(fromUrl);
  }

  // Store the params from the current page (no cookies/localStorage)
  let CURRENT_PARAMS = getCurrentParams();

  // If there are no params at all, we can stop early (nothing to propagate)
  if (!Object.keys(CURRENT_PARAMS).length) {
    return;
  }

  // ======== MAIN DECORATION LOGIC ========

  // Add UTM (and other) params to a single element's href
  function decorateHrefOnElement(el) {
    // If no params exist, skip
    if (!Object.keys(CURRENT_PARAMS).length) return;

    const raw = el.getAttribute("href");
    // Skip non-http, anchors, etc.
    if (isSkippableHref(raw)) return;

    let url;
    try {
      // Build an absolute URL using the current page as a base (handles relative links)
      url = new URL(raw, location.href);
    } catch {
      return; // skip malformed URLs
    }

    // Skip links outside our scope (e.g., external domains)
    if (!withinScope(url)) return;

    // Check if any params need to be added or changed
    let needsChange = false;
    for (const [k, v] of Object.entries(CURRENT_PARAMS)) {
      if (CONFIG.mergeStrategy === "preserve" && url.searchParams.has(k)) continue;
      if (url.searchParams.get(k) !== String(v)) {
        needsChange = true;
        break;
      }
    }
    if (!needsChange) return;

    // Build the updated URL and apply it to the element
    const newHref = mergeParamsIntoUrl(url, CURRENT_PARAMS);
    el.setAttribute("href", newHref);
  }

  // Apply decoration to all elements on the page with an href
  function decorateAll() {
    if (!Object.keys(CURRENT_PARAMS).length) return;
    document.querySelectorAll("[href]").forEach(decorateHrefOnElement);
  }

  // ======== INITIALIZATION ========

  // Run once the DOM is ready (handles script placement anywhere)
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", decorateAll, { once: true });
  } else {
    decorateAll();
  }

  // ======== HANDLE DYNAMIC CHANGES ========

  // Observe new/changed hrefs in the DOM (for SPAs or dynamically loaded content)
  if (CONFIG.observeMutations && "MutationObserver" in window) {
    const mo = new MutationObserver((mutations) => {
      if (!Object.keys(CURRENT_PARAMS).length) return;
      for (const m of mutations) {
        // If an element's href attribute changed
        if (m.type === "attributes" && m.attributeName === "href" && m.target?.getAttribute) {
          decorateHrefOnElement(m.target);
        }
        // If new elements were added to the DOM
        if (m.type === "childList" && (m.addedNodes?.length)) {
          m.addedNodes.forEach(node => {
            if (node.nodeType === 1) {
              // If the new node itself has an href
              if (node.hasAttribute?.("href")) decorateHrefOnElement(node);
              // Or if it contains children with hrefs
              node.querySelectorAll?.("[href]")?.forEach(decorateHrefOnElement);
            }
          });
        }
      }
    });
    // Start observing the entire document for new/updated hrefs
    mo.observe(document.documentElement, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ["href"]
    });
  }

  // Add a click listener that re-decorates the clicked link just before navigation
  // (catches last-moment changes, e.g., JS updates hrefs on click)
  if (CONFIG.decorateOnClick) {
    document.addEventListener("click", function(e) {
      if (!Object.keys(CURRENT_PARAMS).length) return;
      // Find the nearest ancestor element with an href (in case the click is on a child)
      const target = e.target.closest?.("[href]");
      if (!target) return;
      decorateHrefOnElement(target);
    }, true); // capture phase ensures it runs before navigation
  }

  // ======== SPA ROUTE SUPPORT ========

  // When the URL changes without a full reload (pushState, replaceState, etc.)
  // we re-check params and redecorate all links.
  function reevalParamsAndDecorate() {
    CURRENT_PARAMS = getCurrentParams();
    decorateAll();
  }

  if (CONFIG.handleSpaNav) {
    // Monkey-patch pushState and replaceState to re-run our logic
    const _pushState = history.pushState;
    const _replaceState = history.replaceState;
    history.pushState = function() {
      _pushState.apply(this, arguments);
      setTimeout(reevalParamsAndDecorate, 0);
    };
    history.replaceState = function() {
      _replaceState.apply(this, arguments);
      setTimeout(reevalParamsAndDecorate, 0);
    };
    // Also listen for back/forward navigation and hash changes
    window.addEventListener("popstate", reevalParamsAndDecorate);
    window.addEventListener("hashchange", reevalParamsAndDecorate);
  }

})();

