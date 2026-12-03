(function () {
  const originalSetItem = localStorage.setItem;
  Storage.prototype.setItem = function (key, value) {
    const event = new CustomEvent('mintlify-localstorage', {
      detail: { key, value },
    });
    document.dispatchEvent(event);
    return originalSetItem.apply(this, arguments);
  };
})();
