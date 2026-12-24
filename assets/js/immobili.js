/* Elenco: filtri riflessi nell'URL, ordinamento, scacchiera. */
(function () {
  "use strict";

  const case_ = window.IMMOBILI || [];
  const modulo = document.getElementById("filtri");
  const lista = document.getElementById("risultati");
  const conteggio = document.getElementById("conteggio");
  const vuoto = document.getElementById("vuoto");
  const notaPrezzo = document.getElementById("nota-prezzo");
  const modello = document.getElementById("modello-voce");
  const campi = ["contratto", "tipologia", "zona", "prezzo", "superficie", "locali", "ordine"];
  const nomi = { contratto: "il contratto", tipologia: "la tipologia", zona: "la zona", prezzo: "il prezzo massimo", superficie: "la superficie minima", locali: "il numero di locali" };
  const tetti = {
    vendita: [200000, 300000, 400000, 600000, 800000, 1000000, 1500000],
    affitto: [700, 900, 1200, 1500, 2500, 4000]
  };

  function leggiURL() {
    const q = new URLSearchParams(location.search);
    modulo.elements.contratto.value = q.get("contratto") || "";
    preparaPrezzi();
    campi.slice(1).forEach((nome) => {
      const select = modulo.elements[nome];
      const valore = q.get(nome) || "";
      select.value = valore;
      if (select.selectedIndex < 0) select.value = nome === "ordine" ? "recenti" : "";
    });
    if (!modulo.elements.contratto.value) modulo.elements.contratto.value = "";
  }

  function preparaPrezzi() {
    const contratto = modulo.elements.contratto.value;
    const select = modulo.elements.prezzo;
    const prima = select.value;
    select.replaceChildren(new Option("Qualsiasi", ""));
    (tetti[contratto] || []).forEach((t) => select.add(new Option("€ " + Sito.numero(t), t)));
    select.value = prima;
    if (select.selectedIndex < 0) select.value = "";
    select.disabled = !tetti[contratto];
    notaPrezzo.hidden = !select.disabled;
  }

  function valori() {
    const v = {};
    campi.forEach((nome) => { v[nome] = modulo.elements[nome].disabled ? "" : modulo.elements[nome].value; });
    return v;
  }

  function filtra(v) {
    return case_.filter((c) =>
      (!v.contratto || c.contratto === v.contratto) &&
      (!v.tipologia || Sito.slug(c.tipologia) === v.tipologia) &&
      (!v.zona || Sito.slug(c.zona) === v.zona) &&
      (!v.prezzo || c.prezzo <= Number(v.prezzo)) &&
      (!v.superficie || c.superficie >= Number(v.superficie)) &&
      (!v.locali || c.locali >= Number(v.locali)));
  }

  const ordini = {
    recenti: (a, b) => b.data.localeCompare(a.data),
    "prezzo-su": (a, b) => a.prezzo - b.prezzo,
    "prezzo-giu": (a, b) => b.prezzo - a.prezzo,
    "superficie-su": (a, b) => a.superficie - b.superficie,
    "superficie-giu": (a, b) => b.superficie - a.superficie
  };

  function voce(casa, i) {
    const nodo = modello.content.cloneNode(true);
    const li = nodo.querySelector("li");
    li.dataset.id = casa.id;
    const img = nodo.querySelector("img");
    img.alt = casa.immagini[0].alt;
    img.loading = i < 2 ? "eager" : "lazy";
    Sito.foto(img, casa.immagini[0].src, "(min-width: 90rem) 22vw, (min-width: 64rem) 42vw, (min-width: 40rem) 50vw, 100vw");
    nodo.querySelectorAll("a").forEach((a) => { a.href = Sito.scheda(casa); });
    const testo = {
      nome: casa.nome,
      zona: casa.zona + (casa.contratto === "affitto" ? ", in affitto" : ", in vendita"),
      prezzo: Sito.prezzo(casa),
      superficie: Sito.numero(casa.superficie) + " m²",
      locali: casa.locali,
      classe: casa.classeEnergetica
    };
    Object.keys(testo).forEach((k) => { nodo.querySelector("[data-" + k + "]").textContent = testo[k]; });
    return nodo;
  }

  function suggerisci(v) {
    let migliore = null;
    Object.keys(nomi).forEach((nome) => {
      if (!v[nome]) return;
      const prova = Object.assign({}, v, { [nome]: "" });
      if (nome === "contratto") prova.prezzo = "";
      const n = filtra(prova).length;
      if (n && (!migliore || n > migliore.n)) migliore = { nome, n };
    });
    const bottone = document.getElementById("allarga");
    bottone.hidden = !migliore;
    if (!migliore) {
      document.getElementById("suggerimento").textContent = "Con questi filtri insieme non c'è nulla. Azzerali e riparti dalla zona o dal contratto.";
      return;
    }
    document.getElementById("suggerimento").textContent =
      "Togli " + nomi[migliore.nome] + ": troveresti " + migliore.n + (migliore.n === 1 ? " immobile." : " immobili.");
    bottone.textContent = "Togli " + nomi[migliore.nome];
    bottone.dataset.filtro = migliore.nome;
  }

  function mostra() {
    const v = valori();
    const trovati = filtra(v).sort(ordini[v.ordine] || ordini.recenti);
    lista.replaceChildren(...trovati.map(voce));
    conteggio.textContent = trovati.length === 1 ? "1 immobile" : trovati.length + " immobili";
    vuoto.hidden = trovati.length > 0;
    if (!trovati.length) suggerisci(v);
  }

  function scriviURL() {
    const q = new URLSearchParams();
    Object.entries(valori()).forEach(([k, val]) => { if (val && !(k === "ordine" && val === "recenti")) q.set(k, val); });
    const stringa = q.toString();
    try {
      history.pushState(null, "", stringa ? "?" + stringa : location.pathname);
    } catch (errore) { /* alcuni browser lo negano su file:// */ }
  }

  function applica() { preparaPrezzi(); mostra(); scriviURL(); }

  function azzera() {
    campi.forEach((nome) => { modulo.elements[nome].value = nome === "ordine" ? "recenti" : ""; });
    applica();
  }

  modulo.addEventListener("change", applica);
  modulo.addEventListener("submit", (e) => e.preventDefault());
  document.querySelectorAll("[data-azzera]").forEach((b) => b.addEventListener("click", () => { azzera(); modulo.elements.contratto.focus(); }));
  document.getElementById("allarga").addEventListener("click", (e) => {
    const nome = e.currentTarget.dataset.filtro;
    modulo.elements[nome].value = "";
    applica();
    modulo.elements[nome].focus();
  });
  addEventListener("popstate", () => { leggiURL(); mostra(); });

  /* "Entra" dall'elenco. Il nome resta sulla foto, così con Indietro rientra nel riquadro. */
  lista.addEventListener("click", (e) => {
    const a = e.target.closest("a");
    if (!a) return;
    const li = a.closest("li");
    Sito.soglia(li.querySelector(".voce-foto"));
  });

  leggiURL();
  mostra();

  /* Ritorno dalla scheda, quando il browser ricostruisce la pagina */
  const da = window.navigation && navigation.activation && navigation.activation.from;
  const id = da && new URL(da.url).searchParams.get("id");
  const riquadro = id && [...lista.children].find((li) => li.dataset.id === id);
  if (riquadro && navigation.activation.navigationType === "traverse") {
    const foto = riquadro.querySelector(".voce-foto");
    foto.querySelector("img").loading = "eager";
    Sito.soglia(foto);
  }
})();
