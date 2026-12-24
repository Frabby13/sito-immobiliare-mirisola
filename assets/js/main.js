/* Comune a tutte le pagine: contatti e funzioni di servizio. */
(function () {
  "use strict";

  const config = window.CONFIG || {};
  const numero = new Intl.NumberFormat("it-IT", { useGrouping: "always" });

  window.Sito = {
    numero: (n) => numero.format(n),
    prezzo: (casa) => "€ " + numero.format(casa.prezzo) + (casa.contratto === "affitto" ? " al mese" : ""),
    slug: (testo) => testo.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
    scheda: (casa) => "immobile.html?id=" + encodeURIComponent(casa.id),
    foto: function (img, src, sizes) {
      // Le foto seguono lo schema nome-480/960/1620/2400.webp
      if (/-1620\.webp$/.test(src)) {
        img.sizes = sizes;
        img.srcset = [480, 960, 1620, 2400].map((l) => src.replace("-1620.webp", "-" + l + ".webp") + " " + l + "w").join(", ");
      } else {
        img.removeAttribute("srcset");
      }
      img.src = src;
    },
    /* "Entra": la foto cliccata prende il nome che la scheda usa per la sua galleria. */
    soglia: function (elemento) {
      document.querySelectorAll(".vt-soglia").forEach((e) => e.classList.remove("vt-soglia"));
      if (elemento) elemento.classList.add("vt-soglia");
    }
  };

  /* Da disco (file://) Chrome salta l'animazione tra pagine e lo segnala come errore: la spegniamo */
  if (location.protocol === "file:" && "adoptedStyleSheets" in document) {
    const foglio = new CSSStyleSheet();
    foglio.replaceSync("@view-transition { navigation: none; }");
    document.adoptedStyleSheets = [foglio];
  }

  /* Contatti da config.js */
  if (config.telefono) {
    document.querySelectorAll("[data-tel]").forEach((a) => {
      a.href = "tel:" + config.telefono.replace(/[^\d+]/g, "");
      const testo = a.querySelector("[data-testo]");
      if (testo) testo.textContent = config.telefono;
    });
  }
  if (config.email) {
    document.querySelectorAll("[data-mail]").forEach((a) => {
      a.href = "mailto:" + config.email;
      const testo = a.querySelector("[data-testo]");
      if (testo) testo.textContent = config.email;
    });
  }
  if (config.whatsapp) {
    document.querySelectorAll("[data-wa]").forEach((a) => {
      a.href = "https://wa.me/" + config.whatsapp.replace(/\D/g, "");
    });
  }
})();
