// Tema e lingua scelti dal visitatore: restano solo nel suo browser (localStorage, D-99).
// Senza JavaScript il sito segue il tema del sistema e il bottone del tema resta nascosto.
(function () {
  var root = document.documentElement;
  function load(key) { try { return window.localStorage.getItem(key); } catch (e) { return null; } }
  function save(key, value) { try { window.localStorage.setItem(key, value); } catch (e) { /* memoria non disponibile */ } }
  var stored = load("theme");
  if (stored === "dark" || stored === "light") { root.setAttribute("data-theme", stored); }
  function isDark() {
    var theme = root.getAttribute("data-theme");
    if (theme) { return theme === "dark"; }
    return !!(window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
  }
  document.addEventListener("DOMContentLoaded", function () {
    var button = document.querySelector(".theme-toggle");
    if (button) {
      // Il testo dice l'azione: "Tema chiaro" quando il tema è scuro, e viceversa
      var label = function () {
        button.textContent = button.getAttribute(isDark() ? "data-label-light" : "data-label-dark");
      };
      label();
      button.hidden = false;
      button.addEventListener("click", function () {
        var next = isDark() ? "light" : "dark";
        root.setAttribute("data-theme", next);
        save("theme", next);
        label();
      });
    }
    var links = document.querySelectorAll(".languages a[hreflang]");
    Array.prototype.forEach.call(links, function (link) {
      link.addEventListener("click", function () { save("lang", link.getAttribute("hreflang")); });
    });
  });
})();
