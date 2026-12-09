/* Origen de la visita: guarda la primera fuente (UTM o sitio de referencia)
   de la sesión para enviarla con el formulario. No usa cookies. */
(function () {
  var KEY = 'sky_origen';
  try {
    if (sessionStorage.getItem(KEY)) return;
    var p = new URLSearchParams(location.search);
    var ref = '';
    try {
      if (document.referrer) {
        var h = new URL(document.referrer).hostname;
        if (h && h !== location.hostname) ref = h;
      }
    } catch (_) {}
    sessionStorage.setItem(KEY, JSON.stringify({
      utm_source: p.get('utm_source') || '',
      utm_medium: p.get('utm_medium') || '',
      utm_campaign: p.get('utm_campaign') || '',
      referente: ref,
      pagina_entrada: location.pathname
    }));
  } catch (_) {}
})();
window.skyOrigen = function () {
  try { return JSON.parse(sessionStorage.getItem('sky_origen')) || {}; } catch (_) { return {}; }
};
