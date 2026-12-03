(function () {
  const clientId = 'd02eb40d2e47d18';

  const script = document.createElement('script');
  script.src = `https://static.reo.dev/${clientId}/reo.js`;
  script.defer = true;
  script.onload = function () {
    if (window.Reo) {
      window.Reo.init({ clientID: clientId });
    } else {
      console.error('Reo script loaded but Reo object not found');
    }
  };

  document.head.appendChild(script);
})();
