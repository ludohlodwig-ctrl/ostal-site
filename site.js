"use strict";
(function () {
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const NOMS = { windows: "Windows", mac: "Mac", linux: "Linux" };
  const RESSENTI = { plait: "Ça me plaît", mitige: "Mitigé", coince: "Ça coince" };

  // --- choix du système (rien n'est enregistré)
  const ua = navigator.userAgent;
  const mobile = /Android|iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  function choisir(os) {
    $$("[data-os]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.os === os)));
    $$("[data-systeme]").forEach((b) => { b.hidden = b.dataset.systeme !== os; });
    $$("[data-nom-os]").forEach((e) => { e.textContent = " pour " + NOMS[os]; });
      }
  if ($("[data-os]")) {
    $$("[data-choix]").forEach((e) => { e.hidden = false; });
    $$("[data-os]").forEach((b) => b.addEventListener("click", () => choisir(b.dataset.os)));
    choisir(mobile ? "windows" : /Macintosh/.test(ua) ? "mac" : /Linux/.test(ua) ? "linux" : "windows");
    if (mobile) $$("[data-mobile]").forEach((e) => { e.hidden = false; });
  }

})();
