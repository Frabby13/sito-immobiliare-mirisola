/* Moduli: controllo dei campi, passi, invio. */
(function () {
  "use strict";

  const config = window.CONFIG || {};

  function messaggio(campo) {
    const v = campo.validity;
    if (campo.type === "checkbox") return v.valueMissing ? "Spunta la casella per poter inviare la richiesta." : "";
    if (v.valueMissing || (campo.required && !campo.value.trim())) return campo.dataset.manca || "Compila questo campo.";
    if (!campo.value.trim()) return "";
    if (campo.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(campo.value.trim())) return "Controlla l'indirizzo: serve un formato come nome@dominio.it.";
    if (campo.type === "tel" && (campo.value.replace(/\D/g, "").length < 6 || /[^\d\s+().\/-]/.test(campo.value))) return "Scrivi il numero con almeno 6 cifre, senza lettere.";
    if (v.rangeUnderflow) return campo.type === "date" ? "Scegli un giorno da domani in poi." : "Il valore minimo è " + campo.min + ".";
    if (v.rangeOverflow) return "Il valore massimo è " + campo.max + ".";
    if (v.badInput) return "Scrivi solo cifre.";
    return "";
  }

  function controlla(campo) {
    const errore = document.getElementById(campo.id + "-errore");
    if (!errore) return true;
    const testo = messaggio(campo);
    errore.textContent = testo;
    campo.setAttribute("aria-invalid", testo ? "true" : "false");
    return !testo;
  }

  function controllaTutti(contenitore) {
    const sbagliati = [...contenitore.querySelectorAll("input, select, textarea")].filter((c) => !controlla(c));
    if (sbagliati.length) sbagliati[0].focus();
    return !sbagliati.length;
  }

  const domani = new Date();
  domani.setDate(domani.getDate() + 1);
  const giorno = [domani.getFullYear(), String(domani.getMonth() + 1).padStart(2, "0"), String(domani.getDate()).padStart(2, "0")].join("-");
  document.querySelectorAll("input[type='date']").forEach((c) => { c.min = giorno; });

  document.querySelectorAll("form[data-modulo]").forEach((modulo) => {
    modulo.noValidate = true;
    const esito = modulo.querySelector("[data-esito]");
    const passi = [...modulo.querySelectorAll("[data-passo]")];
    let passo = 0;

    modulo.addEventListener("focusout", (e) => {
      const campo = e.target;
      if (!campo.matches("input, select, textarea")) return;
      // Non rimproverare chi sta premendo "Indietro"
      if (e.relatedTarget && e.relatedTarget.matches("[data-indietro]")) return;
      controlla(campo);
    });
    modulo.addEventListener("input", (e) => { if (e.target.getAttribute("aria-invalid") === "true") controlla(e.target); });
    modulo.addEventListener("change", (e) => { if (e.target.type === "checkbox") controlla(e.target); });

    function vaiAlPasso(n, conFuoco) {
      passo = n;
      passi.forEach((p, i) => { p.hidden = i !== n; });
      modulo.querySelectorAll("[data-tappa]").forEach((t, i) => {
        const attuale = i === n;
        t.classList.toggle("border-accento", i <= n);
        t.classList.toggle("border-inchiostro/25", i > n);
        if (attuale) t.setAttribute("aria-current", "step");
        else t.removeAttribute("aria-current");
      });
      modulo.querySelector("[data-indietro]").hidden = n === 0;
      modulo.querySelector("[data-avanti]").hidden = n === passi.length - 1;
      modulo.querySelector("[type='submit']").hidden = n !== passi.length - 1;
      esito.replaceChildren();
      if (conFuoco) passi[n].querySelector("input, select, textarea").focus();
    }

    if (passi.length) {
      modulo.querySelector("[data-avanti]").addEventListener("click", () => {
        if (controllaTutti(passi[passo])) vaiAlPasso(passo + 1, true);
      });
      modulo.querySelector("[data-indietro]").addEventListener("click", () => vaiAlPasso(passo - 1, true));
      vaiAlPasso(0, false);
    }

    function paragrafo(testo, classe) {
      const p = document.createElement("p");
      p.textContent = testo;
      if (classe) p.className = classe;
      return p;
    }

    function alternative() {
      const riga = document.createElement("p");
      riga.className = "flex flex-wrap gap-x-6";
      const tel = document.createElement("a");
      tel.className = "collegamento tocco";
      tel.href = config.telefono ? "tel:" + config.telefono.replace(/[^\d+]/g, "") : "contatti.html#recapiti";
      tel.textContent = "Chiama " + (config.telefono || "[TELEFONO]");
      const mail = document.createElement("a");
      mail.className = "collegamento tocco";
      mail.href = config.email ? "mailto:" + config.email : "contatti.html#recapiti";
      mail.textContent = "Scrivi a " + (config.email || "info@immobiliaremirisola.it");
      riga.append(tel, mail);
      return riga;
    }

    modulo.addEventListener("submit", async (e) => {
      e.preventDefault();
      // Invio da tastiera in un passo intermedio: va avanti
      if (passi.length && passo < passi.length - 1) {
        if (controllaTutti(passi[passo])) vaiAlPasso(passo + 1, true);
        return;
      }
      if (!controllaTutti(modulo)) return;

      if (!config.endpoint) {
        esito.replaceChildren(
          paragrafo("Questo modulo non è ancora collegato, quindi la richiesta non è partita.", "text-errore"),
          paragrafo("I dati che hai scritto restano qui. Intanto puoi raggiungerci così:"),
          alternative());
        esito.focus();
        return;
      }

      const bottone = modulo.querySelector("[type='submit']");
      const etichetta = bottone.textContent;
      bottone.disabled = true;
      bottone.textContent = "Invio in corso";
      const stop = new AbortController();
      const scadenza = setTimeout(() => stop.abort(), 15000);
      try {
        const risposta = await fetch(config.endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(Object.assign({ modulo: modulo.dataset.modulo }, Object.fromEntries(new FormData(modulo)))),
          signal: stop.signal
        });
        if (!risposta.ok) throw new Error("HTTP " + risposta.status);
        [...modulo.children].forEach((figlio) => { if (figlio !== esito) figlio.hidden = true; });
        esito.replaceChildren(paragrafo("Richiesta inviata.", "sottotitolo"), paragrafo(modulo.dataset.conferma, "misura"));
      } catch (errore) {
        esito.replaceChildren(
          paragrafo("La richiesta non è partita. Controlla la connessione e premi di nuovo, oppure contattaci.", "text-errore"),
          alternative());
        bottone.disabled = false;
        bottone.textContent = etichetta;
      } finally {
        clearTimeout(scadenza);
      }
      esito.focus();
    });
  });
})();
