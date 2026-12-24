/* Scheda immobile, letta da ?id=slug. */
(function () {
  "use strict";

  const tutte = window.IMMOBILI || [];
  const id = new URLSearchParams(location.search).get("id");
  const casa = tutte.find((c) => c.id === id);

  if (!casa) {
    document.getElementById("scheda").hidden = true;
    document.getElementById("barra-azioni").hidden = true;
    document.getElementById("assente").hidden = false;
    document.title = "Immobile non trovato | Immobiliare Mirisola";
    return;
  }

  const scrivi = (campo, valore) => document.querySelectorAll("[data-c='" + campo + "']").forEach((e) => { e.textContent = valore; });

  document.title = casa.nome + ", " + casa.zona + " | Immobiliare Mirisola";
  document.querySelector("meta[name='description']").content = casa.descrizione.slice(0, 155);

  const affitto = casa.contratto === "affitto";
  scrivi("nome", casa.nome);
  scrivi("zona", casa.zona + (affitto ? ", in affitto" : ", in vendita"));
  scrivi("prezzo", Sito.prezzo(casa));
  scrivi("descrizione", casa.descrizione);
  scrivi("superficie", Sito.numero(casa.superficie) + " m²");
  scrivi("locali", casa.locali);
  scrivi("bagni", casa.bagni);
  scrivi("piano", casa.piano);
  scrivi("ascensore", casa.ascensore ? "Sì" : "No");
  scrivi("riscaldamento", casa.riscaldamento);
  scrivi("spese", casa.speseCondominiali ? "€ " + Sito.numero(casa.speseCondominiali) + " all'anno" : "Nessuna");
  scrivi("anno", casa.anno);
  scrivi("stato", casa.stato);
  scrivi("classe", casa.classeEnergetica);
  scrivi("indice", new Intl.NumberFormat("it-IT", { minimumFractionDigits: 1 }).format(casa.indicePrestazione) + " kWh/m² anno");
  scrivi("tipologia", casa.tipologia);
  document.querySelectorAll("[data-classe]").forEach((e) => {
    if (e.dataset.classe === casa.classeEnergetica) {
      e.classList.remove("border-inchiostro/25");
      e.classList.add("border-accento", "bg-accento", "text-carta", "font-semibold");
      e.setAttribute("aria-current", "true");
    }
  });

  const pianta = document.getElementById("planimetria");
  pianta.src = casa.planimetria;
  pianta.alt = "Planimetria schematica: " + casa.locali + " locali e " + casa.bagni + (casa.bagni === 1 ? " bagno" : " bagni") + ", " + casa.superficie + " metri quadrati";
  const mappa = document.getElementById("mappa");
  mappa.src = "assets/img/zona-" + Sito.slug(casa.zona) + ".svg";
  mappa.alt = "Schema delle zone: evidenziata " + casa.zona;

  document.getElementById("riferimento").value = casa.id;
  scrivi("riferimento", casa.nome + " (rif. " + casa.id + ")");

  /* Galleria */
  const foto = casa.immagini;
  const palco = document.getElementById("palco");
  const prima = document.getElementById("foto");
  const barre = document.getElementById("barre");
  const due = (n) => String(n).padStart(2, "0");
  let attuale = 0;

  const immagini = foto.map((f, i) => {
    const img = i === 0 ? prima : prima.cloneNode();
    img.alt = f.alt;
    img.loading = i === 0 ? "eager" : "lazy";
    if (i > 0) {
      img.removeAttribute("id");
      img.removeAttribute("src");
      img.removeAttribute("srcset");
      img.removeAttribute("fetchpriority");
      img.classList.remove("attiva");
      palco.appendChild(img);
    } else {
      Sito.foto(img, f.src, "(min-width: 64rem) 85vw, 170vw");
    }
    const barra = document.createElement("button");
    barra.type = "button";
    barra.className = "barra-galleria";
    barra.setAttribute("aria-label", "Foto " + (i + 1) + " di " + foto.length);
    barra.addEventListener("click", () => vai(i));
    barre.appendChild(barra);
    return img;
  });

  function carica(i) {
    const img = immagini[i];
    if (!img.getAttribute("src")) {
      img.loading = "eager";
      Sito.foto(img, foto[i].src, "(min-width: 64rem) 85vw, 170vw");
    }
  }

  function vai(i) {
    attuale = (i + foto.length) % foto.length;
    carica(attuale);
    immagini.forEach((img, n) => {
      img.classList.toggle("attiva", n === attuale);
      img.setAttribute("aria-hidden", String(n !== attuale));
    });
    [...barre.children].forEach((b, n) => b.setAttribute("aria-current", String(n === attuale)));
    document.getElementById("contatore").textContent = due(attuale + 1) + " / " + due(foto.length);
    document.getElementById("annuncio").textContent = foto[attuale].alt;
    carica((attuale + 1) % foto.length);
  }

  document.getElementById("precedente").addEventListener("click", () => vai(attuale - 1));
  document.getElementById("seguente").addEventListener("click", () => vai(attuale + 1));
  document.addEventListener("keydown", (e) => {
    if (document.querySelector("dialog[open]") || e.target.closest("input, select, textarea, [popover]")) return;
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === "ArrowLeft") vai(attuale - 1);
    if (e.key === "ArrowRight") vai(attuale + 1);
  });

  let partenza = null;
  palco.addEventListener("pointerdown", (e) => { partenza = { x: e.clientX, y: e.clientY }; });
  palco.addEventListener("pointerup", (e) => {
    if (!partenza) return;
    const dx = e.clientX - partenza.x;
    const dy = e.clientY - partenza.y;
    partenza = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) vai(attuale + (dx < 0 ? 1 : -1));
  });
  palco.addEventListener("pointercancel", () => { partenza = null; });
  vai(0);

  /* Pannello dettagli */
  const pannello = document.getElementById("dettagli");
  document.getElementById("apri-dettagli").addEventListener("click", () => pannello.showModal());
  pannello.addEventListener("click", (e) => {
    if (e.target === pannello || e.target.closest("[data-chiudi]")) pannello.close();
  });

  /* Tre simili: stesso contratto, poi tipologia, zona e prezzo vicino */
  const punti = (c) =>
    (c.contratto === casa.contratto ? 8 : 0) + (c.tipologia === casa.tipologia ? 3 : 0) +
    (c.zona === casa.zona ? 2 : 0) - Math.min(Math.abs(c.prezzo - casa.prezzo) / casa.prezzo, 2);
  const simili = document.getElementById("simili");
  const modello = document.getElementById("modello-simile");
  tutte.filter((c) => c !== casa).sort((a, b) => punti(b) - punti(a)).slice(0, 3).forEach((c) => {
    const nodo = modello.content.cloneNode(true);
    nodo.querySelector("a").href = Sito.scheda(c);
    const img = nodo.querySelector("img");
    img.alt = c.immagini[0].alt;
    Sito.foto(img, c.immagini[0].src, "(min-width: 48rem) 30vw, 100vw");
    nodo.querySelector("[data-nome]").textContent = c.nome;
    nodo.querySelector("[data-zona]").textContent = c.zona;
    nodo.querySelector("[data-prezzo]").textContent = Sito.prezzo(c);
    simili.appendChild(nodo);
  });
  simili.addEventListener("click", (e) => {
    const a = e.target.closest("a");
    if (a) Sito.soglia(a.querySelector(".zoomabile"));
  });
  addEventListener("pageshow", () => Sito.soglia(document.getElementById("soglia")));
})();
