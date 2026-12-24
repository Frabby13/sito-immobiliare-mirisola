/*
 * IMMOBILI DIMOSTRATIVI, DA SOSTITUIRE.
 * Nomi, zone, prezzi, superfici, classi energetiche, descrizioni e planimetrie
 * sono inventati per mostrare il sito. Le foto sono di archivio (vedi CREDITS.md)
 * e non ritraggono immobili in vendita. Prima di pubblicare sostituisci tutto.
 *
 * Foto: per ogni immagine servono nome-480/960/1620/2400.webp, in proporzione 3:2;
 * in "src" va il file da 1620.
 * La home ripete nell'HTML i quattro immobili con inEvidenza: true.
 */
window.IMMOBILI = [
  {
    "id": "villa-piscina",
    "nome": "Villa con il camino sulla piscina",
    "contratto": "vendita",
    "tipologia": "Villa",
    "zona": "Collina",
    "prezzo": 890000,
    "superficie": 340,
    "locali": 6,
    "bagni": 3,
    "piano": "Su due livelli",
    "ascensore": false,
    "riscaldamento": "Autonomo, pompa di calore a pavimento",
    "speseCondominiali": 0,
    "anno": 2019,
    "stato": "Ottimo",
    "classeEnergetica": "A2",
    "indicePrestazione": 38.6,
    "descrizione": "Il soggiorno è a doppia altezza e le vetrate scorrono fino al bordo del prato. Davanti al divano c'è il camino, dietro la scala in pietra che sale alle camere. Dal soggiorno si esce direttamente in piscina.",
    "immagini": [
      {
        "src": "assets/img/villa-piscina-1-1620.webp",
        "alt": "Soggiorno con camino e vetrate sulla piscina"
      },
      {
        "src": "assets/img/villa-piscina-2-1620.webp",
        "alt": "Soggiorno a doppia altezza con parquet e rivestimento in legno"
      },
      {
        "src": "assets/img/villa-piscina-3-1620.webp",
        "alt": "Divani davanti al camino e scala a sbalzo"
      },
      {
        "src": "assets/img/villa-piscina-4-1620.webp",
        "alt": "Facciata in legno e pietra con la piscina sul prato"
      },
      {
        "src": "assets/img/villa-piscina-5-1620.webp",
        "alt": "Camera matrimoniale con parquet e due poltrone"
      },
      {
        "src": "assets/img/villa-piscina-6-1620.webp",
        "alt": "Vasca con finestra d'angolo e rivestimento in pietra grigia"
      }
    ],
    "planimetria": "assets/img/pianta-villa-piscina.svg",
    "inEvidenza": true,
    "data": "2026-12-18"
  },
  {
    "id": "casa-mattoni",
    "nome": "Casa di mattoni con il parco",
    "contratto": "vendita",
    "tipologia": "Villa",
    "zona": "Campagna",
    "prezzo": 1250000,
    "superficie": 520,
    "locali": 9,
    "bagni": 5,
    "piano": "Su tre livelli",
    "ascensore": false,
    "riscaldamento": "Autonomo a metano, caldaia a condensazione",
    "speseCondominiali": 0,
    "anno": 2012,
    "stato": "Ottimo",
    "classeEnergetica": "B",
    "indicePrestazione": 72.4,
    "descrizione": "Mattoni a vista fuori, intonaco chiaro e parquet a spina dentro. La veranda ha finestre a tutta parete sugli alberi. Dal soggiorno si passa alla sala da pranzo senza porte.",
    "immagini": [
      {
        "src": "assets/img/casa-mattoni-parco-1-1620.webp",
        "alt": "Soggiorno ampio con camino e parquet a spina"
      },
      {
        "src": "assets/img/casa-mattoni-parco-2-1620.webp",
        "alt": "Sala da pranzo con tavolo in legno e due finestre"
      },
      {
        "src": "assets/img/casa-mattoni-parco-3-1620.webp",
        "alt": "Camera con parquet, finestre alte e poltrona sospesa"
      },
      {
        "src": "assets/img/casa-mattoni-parco-4-1620.webp",
        "alt": "Veranda con grandi finestre sul giardino"
      },
      {
        "src": "assets/img/casa-mattoni-parco-5-1620.webp",
        "alt": "Cucina chiara con isola e sgabelli"
      },
      {
        "src": "assets/img/casa-mattoni-parco-6-1620.webp",
        "alt": "La casa vista dal fondo del prato"
      }
    ],
    "planimetria": "assets/img/pianta-casa-mattoni.svg",
    "inEvidenza": true,
    "data": "2026-11-30"
  },
  {
    "id": "attico-arco",
    "nome": "Attico con la finestra ad arco",
    "contratto": "vendita",
    "tipologia": "Attico",
    "zona": "Centro storico",
    "prezzo": 620000,
    "superficie": 175,
    "locali": 4,
    "bagni": 2,
    "piano": "Quinto e ultimo, con mansarda",
    "ascensore": true,
    "riscaldamento": "Centralizzato con contabilizzatori",
    "speseCondominiali": 2400,
    "anno": 1958,
    "stato": "Ristrutturato nel 2024",
    "classeEnergetica": "C",
    "indicePrestazione": 96.2,
    "descrizione": "Il soggiorno ha le finestre in fila e il sole arriva sul parquet scuro. Sotto il tetto, la camera guarda gli alberi da una finestra ad arco. Il bagno è in marmo, con la vasca davanti alla finestra.",
    "immagini": [
      {
        "src": "assets/img/attico-arco-1-1620.webp",
        "alt": "Soggiorno con parquet scuro, sole e finestre in fila"
      },
      {
        "src": "assets/img/attico-arco-2-1620.webp",
        "alt": "Camera mansardata con finestra ad arco"
      },
      {
        "src": "assets/img/attico-arco-3-1620.webp",
        "alt": "Zona giorno con armadi a muro e cucina sul fondo"
      },
      {
        "src": "assets/img/attico-arco-4-1620.webp",
        "alt": "Stanza mansardata con lucernari"
      },
      {
        "src": "assets/img/attico-arco-5-1620.webp",
        "alt": "Vasca ovale davanti alla finestra, bagno in marmo"
      },
      {
        "src": "assets/img/attico-arco-6-1620.webp",
        "alt": "Vasca e finestra viste di fronte"
      }
    ],
    "planimetria": "assets/img/pianta-attico-arco.svg",
    "inEvidenza": false,
    "data": "2026-12-12"
  },
  {
    "id": "bilocale-ardesia",
    "nome": "Bilocale con la cucina in ardesia",
    "contratto": "affitto",
    "tipologia": "Appartamento",
    "zona": "Lungofiume",
    "prezzo": 850,
    "superficie": 52,
    "locali": 2,
    "bagni": 1,
    "piano": "Terzo",
    "ascensore": true,
    "riscaldamento": "Autonomo a metano, caldaia a condensazione",
    "speseCondominiali": 960,
    "anno": 2018,
    "stato": "Ottimo",
    "classeEnergetica": "B",
    "indicePrestazione": 68,
    "descrizione": "Cucina scura con piano da colazione per due, camera verde bosco, doccia rivestita in legno. Si affitta arredato.",
    "immagini": [
      {
        "src": "assets/img/bilocale-ardesia-1-1620.webp",
        "alt": "Cucina scura con piano snack e porta della camera"
      },
      {
        "src": "assets/img/bilocale-ardesia-2-1620.webp",
        "alt": "Soggiorno con tende lunghe e cucina in pietra scura"
      },
      {
        "src": "assets/img/bilocale-ardesia-3-1620.webp",
        "alt": "Camera con parete verde, letto e due finestre"
      },
      {
        "src": "assets/img/bilocale-ardesia-4-1620.webp",
        "alt": "Lavabo su mensola in marmo scuro e specchio rotondo"
      },
      {
        "src": "assets/img/bilocale-ardesia-5-1620.webp",
        "alt": "Camera con armadio a muro aperto"
      },
      {
        "src": "assets/img/bilocale-ardesia-6-1620.webp",
        "alt": "Doccia con parete effetto legno"
      }
    ],
    "planimetria": "assets/img/pianta-bilocale-ardesia.svg",
    "inEvidenza": false,
    "data": "2026-12-20"
  },
  {
    "id": "trilocale-blu",
    "nome": "Trilocale con le tende blu",
    "contratto": "vendita",
    "tipologia": "Appartamento",
    "zona": "Parco Nord",
    "prezzo": 298000,
    "superficie": 88,
    "locali": 3,
    "bagni": 1,
    "piano": "Ottavo",
    "ascensore": true,
    "riscaldamento": "Centralizzato con contabilizzatori",
    "speseCondominiali": 1500,
    "anno": 2021,
    "stato": "Ottimo",
    "classeEnergetica": "A1",
    "indicePrestazione": 44.1,
    "descrizione": "Ottavo piano, finestre grandi e tende di velluto blu. Il tavolo tondo sta tra divano e cucina. La camera ha una cabina armadio su tre lati.",
    "immagini": [
      {
        "src": "assets/img/trilocale-blu-1-1620.webp",
        "alt": "Zona giorno con divano chiaro e parete in legno"
      },
      {
        "src": "assets/img/trilocale-blu-2-1620.webp",
        "alt": "Soggiorno con tende blu e tavolo tondo"
      },
      {
        "src": "assets/img/trilocale-blu-3-1620.webp",
        "alt": "Tavolo da pranzo, divano e bancone della cucina"
      },
      {
        "src": "assets/img/trilocale-blu-4-1620.webp",
        "alt": "Camera con letto blu e vista sulla città"
      },
      {
        "src": "assets/img/trilocale-blu-5-1620.webp",
        "alt": "Bagno in marmo con doppio lavabo"
      },
      {
        "src": "assets/img/trilocale-blu-6-1620.webp",
        "alt": "Cabina armadio in legno su tre lati"
      }
    ],
    "planimetria": "assets/img/pianta-trilocale-blu.svg",
    "inEvidenza": false,
    "data": "2026-12-05"
  },
  {
    "id": "loft-mattoni",
    "nome": "Loft dei mattoni e delle tre finestre",
    "contratto": "vendita",
    "tipologia": "Loft",
    "zona": "Centro storico",
    "prezzo": 385000,
    "superficie": 110,
    "locali": 3,
    "bagni": 1,
    "piano": "Secondo",
    "ascensore": false,
    "riscaldamento": "Autonomo a metano, caldaia a condensazione",
    "speseCondominiali": 600,
    "anno": 1905,
    "stato": "Ristrutturato nel 2017",
    "classeEnergetica": "E",
    "indicePrestazione": 162.5,
    "descrizione": "Muri di mattoni imbiancati, libreria a parete e un bovindo con tre finestre. La cucina è rialzata di un gradino. Il pavimento all'ingresso è fatto di frammenti di pietra.",
    "immagini": [
      {
        "src": "assets/img/loft-mattoni-1-1620.webp",
        "alt": "Soggiorno con muro in mattoni, libreria e bovindo"
      },
      {
        "src": "assets/img/loft-mattoni-2-1620.webp",
        "alt": "Zona giorno con cucina rialzata"
      },
      {
        "src": "assets/img/loft-mattoni-3-1620.webp",
        "alt": "Tavolo da pranzo nel bovindo"
      },
      {
        "src": "assets/img/loft-mattoni-4-1620.webp",
        "alt": "Poltrona accanto alle tre finestre"
      },
      {
        "src": "assets/img/loft-mattoni-5-1620.webp",
        "alt": "Camera con letto in ferro battuto"
      },
      {
        "src": "assets/img/loft-mattoni-6-1620.webp",
        "alt": "Bagno con carta da parati e mobile in legno"
      }
    ],
    "planimetria": "assets/img/pianta-loft-mattoni.svg",
    "inEvidenza": true,
    "data": "2026-11-22"
  },
  {
    "id": "sottotetto-nuovo",
    "nome": "Nuovo trilocale sotto il tetto",
    "contratto": "affitto",
    "tipologia": "Appartamento",
    "zona": "Stazione",
    "prezzo": 980,
    "superficie": 96,
    "locali": 3,
    "bagni": 1,
    "piano": "Quarto, sottotetto",
    "ascensore": true,
    "riscaldamento": "Autonomo a metano, caldaia a condensazione",
    "speseCondominiali": 840,
    "anno": 2025,
    "stato": "Nuova costruzione",
    "classeEnergetica": "A3",
    "indicePrestazione": 31.2,
    "descrizione": "Mai abitato. Zona giorno aperta con isola, camera con parete color vinaccia e due esposizioni, cucina con porta finestra.",
    "immagini": [
      {
        "src": "assets/img/sottotetto-nuovo-1-1620.webp",
        "alt": "Zona giorno aperta con parete grigia e parquet chiaro"
      },
      {
        "src": "assets/img/sottotetto-nuovo-2-1620.webp",
        "alt": "Cucina con isola e lampade a filo"
      },
      {
        "src": "assets/img/sottotetto-nuovo-3-1620.webp",
        "alt": "Stanza con parete vinaccia, porta finestra e finestra"
      },
      {
        "src": "assets/img/sottotetto-nuovo-4-1620.webp",
        "alt": "Cucina con porta finestra sul verde"
      },
      {
        "src": "assets/img/sottotetto-nuovo-5-1620.webp",
        "alt": "Camera con armadio a muro"
      },
      {
        "src": "assets/img/sottotetto-nuovo-6-1620.webp",
        "alt": "Bagno con vasca e rivestimento effetto legno"
      }
    ],
    "planimetria": "assets/img/pianta-sottotetto-nuovo.svg",
    "inEvidenza": false,
    "data": "2026-12-22"
  },
  {
    "id": "signorile-boiserie",
    "nome": "Appartamento con boiserie in noce",
    "contratto": "vendita",
    "tipologia": "Appartamento",
    "zona": "Centro storico",
    "prezzo": 740000,
    "superficie": 230,
    "locali": 6,
    "bagni": 3,
    "piano": "Terzo",
    "ascensore": true,
    "riscaldamento": "Centralizzato con contabilizzatori",
    "speseCondominiali": 3600,
    "anno": 1995,
    "stato": "Buono",
    "classeEnergetica": "D",
    "indicePrestazione": 118.3,
    "descrizione": "Salone con parquet intarsiato e una fila di finestre in curva. Ingresso rivestito in legno scuro, cucina con isola, camera con letto in noce.",
    "immagini": [
      {
        "src": "assets/img/signorile-boiserie-1-1620.webp",
        "alt": "Salone con parquet intarsiato e finestre in curva"
      },
      {
        "src": "assets/img/signorile-boiserie-2-1620.webp",
        "alt": "Soggiorno con divano in pelle e sala da pranzo"
      },
      {
        "src": "assets/img/signorile-boiserie-3-1620.webp",
        "alt": "Cucina in legno scuro con isola e sgabelli"
      },
      {
        "src": "assets/img/signorile-boiserie-4-1620.webp",
        "alt": "Camera matrimoniale con mobili in noce"
      },
      {
        "src": "assets/img/signorile-boiserie-5-1620.webp",
        "alt": "Ingresso rivestito in boiserie"
      },
      {
        "src": "assets/img/signorile-boiserie-6-1620.webp",
        "alt": "Bagno con vasca e mosaico dorato"
      }
    ],
    "planimetria": "assets/img/pianta-signorile-boiserie.svg",
    "inEvidenza": true,
    "data": "2026-10-28"
  },
  {
    "id": "salotto-camino",
    "nome": "Il salotto con il camino bianco",
    "contratto": "affitto",
    "tipologia": "Appartamento",
    "zona": "Parco Nord",
    "prezzo": 1350,
    "superficie": 105,
    "locali": 3,
    "bagni": 1,
    "piano": "Sesto",
    "ascensore": true,
    "riscaldamento": "Autonomo a metano, caldaia a condensazione",
    "speseCondominiali": 1440,
    "anno": 2014,
    "stato": "Ottimo",
    "classeEnergetica": "B",
    "indicePrestazione": 65.7,
    "descrizione": "Il divano di velluto guarda il camino bianco, dietro c'è il bovindo pieno di piante. Cucina chiusa con banco in legno. Si affitta arredato.",
    "immagini": [
      {
        "src": "assets/img/salotto-camino-1-1620.webp",
        "alt": "Salotto con divano in velluto e camino bianco"
      },
      {
        "src": "assets/img/salotto-camino-2-1620.webp",
        "alt": "Sala da pranzo con tende viola e porta in legno"
      },
      {
        "src": "assets/img/salotto-camino-3-1620.webp",
        "alt": "Cucina color crema con banco in legno"
      },
      {
        "src": "assets/img/salotto-camino-4-1620.webp",
        "alt": "Camera con letto marrone e tende scure"
      },
      {
        "src": "assets/img/salotto-camino-5-1620.webp",
        "alt": "Il salotto visto dal divano"
      },
      {
        "src": "assets/img/salotto-camino-6-1620.webp",
        "alt": "Bagno con vasca e maioliche grigie"
      }
    ],
    "planimetria": "assets/img/pianta-salotto-camino.svg",
    "inEvidenza": false,
    "data": "2026-12-01"
  },
  {
    "id": "trilocale-ottone",
    "nome": "Trilocale con il bagno a mosaico",
    "contratto": "vendita",
    "tipologia": "Appartamento",
    "zona": "Lungofiume",
    "prezzo": 345000,
    "superficie": 98,
    "locali": 3,
    "bagni": 2,
    "piano": "Quarto",
    "ascensore": true,
    "riscaldamento": "Centralizzato con contabilizzatori",
    "speseCondominiali": 1800,
    "anno": 2016,
    "stato": "Ottimo",
    "classeEnergetica": "B",
    "indicePrestazione": 71,
    "descrizione": "Cucina bianca con piano nero aperta sul divano. Due camere con parquet a spina. Nel bagno principale la vasca è chiusa da una parete di mosaico blu e oro.",
    "immagini": [
      {
        "src": "assets/img/trilocale-ottone-1-1620.webp",
        "alt": "Zona giorno con cucina bianca e divano"
      },
      {
        "src": "assets/img/trilocale-ottone-2-1620.webp",
        "alt": "Camera con copriletto verde e tende chiare"
      },
      {
        "src": "assets/img/trilocale-ottone-3-1620.webp",
        "alt": "Camera con letto basso e tende color senape"
      },
      {
        "src": "assets/img/trilocale-ottone-4-1620.webp",
        "alt": "Camera con parete imbottita e lampada a stella"
      },
      {
        "src": "assets/img/trilocale-ottone-5-1620.webp",
        "alt": "Cucina bianca con piano nero"
      },
      {
        "src": "assets/img/trilocale-ottone-6-1620.webp",
        "alt": "Bagno con mosaico blu e oro"
      }
    ],
    "planimetria": "assets/img/pianta-trilocale-ottone.svg",
    "inEvidenza": false,
    "data": "2026-11-08"
  },
  {
    "id": "noce-librerie",
    "nome": "Casa delle librerie in noce",
    "contratto": "vendita",
    "tipologia": "Appartamento",
    "zona": "Collina",
    "prezzo": 415000,
    "superficie": 142,
    "locali": 4,
    "bagni": 2,
    "piano": "Primo",
    "ascensore": false,
    "riscaldamento": "Autonomo a metano, caldaia a condensazione",
    "speseCondominiali": 1100,
    "anno": 1962,
    "stato": "Ristrutturato nel 2023",
    "classeEnergetica": "C",
    "indicePrestazione": 92.8,
    "descrizione": "Una zona giorno lunga con due affacci, uno studio con la libreria su misura, una camera con porta finestra. Cabina armadio in noce tra camera e bagno.",
    "immagini": [
      {
        "src": "assets/img/noce-librerie-1-1620.webp",
        "alt": "Zona giorno ampia con parquet chiaro"
      },
      {
        "src": "assets/img/noce-librerie-2-1620.webp",
        "alt": "Studio con libreria in noce e divano"
      },
      {
        "src": "assets/img/noce-librerie-3-1620.webp",
        "alt": "Soggiorno con tavolo in legno vicino alla finestra"
      },
      {
        "src": "assets/img/noce-librerie-4-1620.webp",
        "alt": "Camera con porta finestra e letto"
      },
      {
        "src": "assets/img/noce-librerie-5-1620.webp",
        "alt": "Cabina armadio rivestita in noce"
      },
      {
        "src": "assets/img/noce-librerie-6-1620.webp",
        "alt": "Bagno in marmo con doppio lavabo"
      }
    ],
    "planimetria": "assets/img/pianta-noce-librerie.svg",
    "inEvidenza": false,
    "data": "2026-10-14"
  },
  {
    "id": "villa-giardino",
    "nome": "Villa con il giardino a terrazze",
    "contratto": "affitto",
    "tipologia": "Villa",
    "zona": "Collina",
    "prezzo": 3800,
    "superficie": 460,
    "locali": 8,
    "bagni": 4,
    "piano": "Su tre livelli",
    "ascensore": false,
    "riscaldamento": "Autonomo a metano, caldaia a condensazione",
    "speseCondominiali": 0,
    "anno": 2008,
    "stato": "Buono",
    "classeEnergetica": "D",
    "indicePrestazione": 124.6,
    "descrizione": "Salone con camino, cucina con isola, tavolo da dieci. Fuori il giardino scende a gradini tra le conifere fino al gazebo in legno.",
    "immagini": [
      {
        "src": "assets/img/villa-giardino-1-1620.webp",
        "alt": "Salone con camino, poltrone e mobili in legno"
      },
      {
        "src": "assets/img/villa-giardino-2-1620.webp",
        "alt": "Cucina chiara con isola e finestra"
      },
      {
        "src": "assets/img/villa-giardino-3-1620.webp",
        "alt": "Sala da pranzo con tavolo lungo"
      },
      {
        "src": "assets/img/villa-giardino-4-1620.webp",
        "alt": "Camera con due letti e parquet"
      },
      {
        "src": "assets/img/villa-giardino-5-1620.webp",
        "alt": "La villa e la piscina coperta viste dal giardino"
      },
      {
        "src": "assets/img/villa-giardino-6-1620.webp",
        "alt": "Gazebo in legno in cima ai gradini"
      }
    ],
    "planimetria": "assets/img/pianta-villa-giardino.svg",
    "inEvidenza": false,
    "data": "2026-09-30"
  }
];
