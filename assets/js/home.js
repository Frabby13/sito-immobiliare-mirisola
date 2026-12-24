/* Home: scene in dissolvenza e ricerca. */
(function () {
  "use strict";

  /* Ricerca: il tetto di prezzo cambia scala tra acquisto e affitto */
  const tetti = {
    vendita: [200000, 300000, 400000, 600000, 800000, 1000000, 1500000],
    affitto: [700, 900, 1200, 1500, 2500, 4000]
  };
  const modulo = document.getElementById("ricerca");
  const prezzo = modulo.elements.prezzo;

  function aggiornaPrezzi() {
    const contratto = modulo.elements.contratto.value;
    prezzo.replaceChildren(new Option("Qualsiasi prezzo", ""));
    tetti[contratto].forEach((t) => prezzo.add(new Option("€ " + Sito.numero(t), t)));
  }
  modulo.addEventListener("change", (e) => { if (e.target.name === "contratto") aggiornaPrezzi(); });
  aggiornaPrezzi();

  /* Scene */
  const scene = [...document.querySelectorAll("[data-scena]")];
  const ridotto = matchMedia("(prefers-reduced-motion: reduce)");
  let attuale = 0;
  let fuoco = false;
  let timer;

  function carica(i) {
    const img = scene[i].querySelector("img[data-src]");
    if (!img) return;
    Sito.foto(img, img.dataset.src, img.sizes);
    img.removeAttribute("data-src");
  }

  function mostra(i) {
    attuale = (i + scene.length) % scene.length;
    carica(attuale);
    scene.forEach((s, n) => {
      s.classList.toggle("attiva", n === attuale);
      s.inert = n !== attuale;
    });
    setTimeout(() => carica((attuale + 1) % scene.length), 2500);
  }

  function programma() {
    clearInterval(timer);
    if (fuoco || ridotto.matches || document.hidden) return;
    timer = setInterval(() => mostra(attuale + 1), 7000);
  }

  document.addEventListener("visibilitychange", programma);
  ridotto.addEventListener("change", programma);

  /* La foto non cambia mentre è selezionata da tastiera; il clic apre la casa mostrata */
  const contenitore = document.getElementById("scene");
  contenitore.addEventListener("focusin", () => { fuoco = true; programma(); });
  contenitore.addEventListener("focusout", () => { fuoco = false; programma(); });
  contenitore.addEventListener("click", () => Sito.soglia(scene[attuale]));
  addEventListener("pageshow", () => Sito.soglia(null));

  mostra(0);
  programma();
})();
