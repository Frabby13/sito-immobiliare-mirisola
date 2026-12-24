# Sito agenzia immobiliare

HTML statico, Tailwind CSS v4 e JavaScript senza librerie.

## Avvio

Per guardarlo basta aprire `index.html` con un doppio clic.

Per modificarlo (serve Node.js 20 o più recente):

```bash
npm install
npm run dev     # ricompila il CSS a ogni modifica
npm run build   # CSS compresso, da lanciare prima di pubblicare
```

`assets/css/style.css` è generato: si modifica `src/css/input.css`.

L'animazione che apre la foto di un immobile funziona nei browser che supportano le
View Transitions tra documenti, con il sito servito da un server web con cache attiva.
Senza cache può saltare e lasciare un avviso in console. Aprendo i file dal disco la
pagina si apre normalmente.

## Identità

Colori e caratteri sono definiti in `src/css/input.css`. Il bordeaux e la fascia rosa vengono dal logo
di Immobiliare Mirisola; nome composto in testo, da sostituire con il logo vettoriale se disponibile.
Nome ed email sono presi da immobiliaremirisola.it.

## Da completare prima di pubblicare

Cerca le parentesi quadre in tutti i file HTML:

- `[CITTÀ / ZONE]`, `[FASCIA DI MERCATO]`
- `[INDIRIZZO]`, `[TELEFONO]`, `[WHATSAPP]`, `[ORARI DI APERTURA]`, `[SOCIAL]`
- `[P.IVA]`, `[REA]`
- `[CHI GUIDA L'AGENZIA E CHI CI LAVORA]`, `[ELENCO DELLE ZONE SERVITE]`
- nelle pagine legali: `[BASE GIURIDICA]`, `[PERIODO DI CONSERVAZIONE]`, `[FORNITORE ...]`, `[DA VERIFICARE ...]`, `[DATA]`

Inoltre:

- `DOMINIO-DA-INSERIRE` nei tag `og:image`
- `INDIRIZZO-AGENZIA` nel link "Apri in Maps" di `contatti.html`
- `assets/js/config.js`: telefono, WhatsApp ed endpoint dei moduli.
  Finché l'endpoint è vuoto i moduli dichiarano di non essere collegati.
- `assets/js/dati-immobili.js`: i 12 immobili sono inventati. Anche zone e planimetrie.
- La home ripete in `index.html` i quattro immobili in evidenza: aggiornali insieme ai dati.
- Le foto sono di archivio (vedi `CREDITS.md`), compresa quella usata per l'ufficio.
- Privacy e cookie vanno verificati da un professionista.
- Le fasce orarie delle visite (9–13, 13–15, 15–19) nel modulo di prenotazione.
- I testi "Come lavoriamo" e i cinque passi di "Vendi" descrivono un modo di lavorare: confermali o correggili.
- `404.html` usa percorsi relativi: se l'hosting la mostra per indirizzi dentro sottocartelle, stile e immagini non si caricano.

## Foto

Per ogni immagine servono quattro file in proporzione 3:2:
`nome-480.webp`, `nome-960.webp`, `nome-1620.webp`, `nome-2400.webp`.
In `dati-immobili.js` si indica quello da 1620.
