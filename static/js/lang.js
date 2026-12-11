// Pagina radice: porta alla lingua scelta in una visita precedente (localStorage, D-99).
(function () {
  try {
    if (window.location.pathname === "/" && window.localStorage.getItem("lang") === "en") {
      window.location.replace("/en/");
    }
  } catch (e) { /* memoria non disponibile: resta il reindirizzamento all'italiano */ }
})();
