function markEmptyEyebrows() {
  document.querySelectorAll(".eyebrow").forEach((el) => {
    if (el.textContent.trim()) {
      el.removeAttribute("data-empty");
    } else {
      el.setAttribute("data-empty", "");
    }
  });
}

function updateCurrentPath() {
  const currentPath = window.location.pathname.replace(/^\/docs(?=\/|$)/, "") || "/";
  document.body.setAttribute("data-current-path", currentPath);
  markEmptyEyebrows();
}

// Set immediately if DOM is ready
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", updateCurrentPath);
} else {
  updateCurrentPath();
}

// Handle browser back/forward
window.addEventListener("popstate", updateCurrentPath);

// Monitor for URL changes (for SPA routing)
let lastUrl = location.href;
new MutationObserver(() => {
  const url = location.href;
  if (url !== lastUrl) {
    lastUrl = url;
    updateCurrentPath();
  }
  markEmptyEyebrows();
}).observe(document, { subtree: true, childList: true, characterData: true });
