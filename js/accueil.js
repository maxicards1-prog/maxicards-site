/* Accueil maxicards.net : bouton clair / sombre (le choix reste sur l'appareil, rien n'est envoyé). */
(function () {
  var racine = document.documentElement;
  function sombreActif() {
    var t = racine.getAttribute("data-theme");
    if (t) return t === "sombre";
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  }
  function majBouton(b) {
    var s = sombreActif();
    b.setAttribute("aria-pressed", s ? "true" : "false");
    b.setAttribute("aria-label", s ? "Passer en mode clair" : "Passer en mode sombre");
    b.title = s ? "Mode clair" : "Mode sombre";
  }
  document.addEventListener("DOMContentLoaded", function () {
    var b = document.getElementById("theme");
    if (!b) return;
    majBouton(b);
    b.addEventListener("click", function () {
      var nouveau = sombreActif() ? "clair" : "sombre";
      racine.setAttribute("data-theme", nouveau);
      try { localStorage.setItem("theme", nouveau); } catch (e) {}
      majBouton(b);
    });
  });
})();
