posthog.init("sTMFPsFhdP1Ssg", {
    api_host: "https://internal-c.posthog.com",
    ui_host: "https://us.posthog.com",
    defaults: 'latest',
    asset_host: "https://us-assets.i.posthog.com",
    strict_script_versioning: true,
    capture_pageview: false,
    capture_pageleave: true,
    // A windowed page scrolls inside its app window, not the document, so the default
    // document scroll root reports "100% scrolled" for everyone. ScrollArea marks the
    // viewport with data-scroll-root while that viewport is what scrolls, and 'html'
    // keeps the default behavior for a page that scrolls the document instead.
    scroll_root_selector: ['[data-scroll-root]', 'html'],
    persistence: 'localStorage+cookie',
    cookie_persisted_properties: ['prod_interest'],
    uuid_version:'v7',
    session_recording: {
        maskAllInputs: false,
        maskInputOptions: {
            password: true,
        },
    },
    error_tracking: {
        __capturePostHogExceptions: true,
    },
    metrics: {
        flags: true,
        serviceName: 'posthog.com',
    },
    // Drop exceptions coming from local dev servers so developers' local
    // exceptions (e.g. Gatsby dev-server ChunkLoadErrors on hot recompiles)
    // don't pollute production error tracking. Real users are never on localhost.
    before_send: function (event) {
        var hostname = window.location.hostname
        if (event && event.event === '$exception' && (hostname === 'localhost' || hostname === '127.0.0.1')) {
            return null
        }
        return event
    },
    capture_webmcp: true,
    person_profiles: 'identified_only',
    __preview_heatmaps: true,
    opt_in_site_apps: true,
    __preview_remote_config: true,
    __preview_flags_v2: true,
    __preview_lazy_load_replay: true,
    __preview_capture_bot_pageviews: true,
    __preview_disable_xhr_credentials: true,
    // Tune rageclick detection to cut false positives from toggles and other
    // flip-to-see controls: require 4 rapid clicks (default 3) within 750ms of
    // each other (default 1000ms) before treating a burst as a $rageclick.
    rageclick: {
        click_count: 4,
        timeout_ms: 750,
    },
})