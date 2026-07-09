# Flero Verifica

**Sito** informativo del cittadino per un **singolo comune**: servizi e orari,
avvisi ed eventi, e la **trasparenza** ("Dove vanno i miei soldi") con l'**andamento
degli ultimi anni**, tutto in linguaggio semplice e **mobile-first**.

Comune configurato: **Comune di Flero (BS)**. I dati precaricati sono **reali**,
raccolti da fonti pubbliche (vedi "Fonti dei dati" in fondo). Orari, eventi e cifre
di bilancio possono cambiare nel tempo: **verifica sui canali ufficiali** prima di
un uso in produzione.

---

## Demo online

Il sito è pubblicato su GitHub Pages:
**https://giorgioisoli01-oss.github.io/flero-verifica/**

- Ad ogni `git push` su `master` il workflow `.github/workflows/deploy.yml`
  ricostruisce e ripubblica il sito da solo (1–2 minuti).
- In cima a ogni pagina c'è un **banner "prototipo dimostrativo"**: chiarisce
  che non è il sito ufficiale del Comune (correttezza verso chi riceve il link).
- La demo è **esclusa dai motori di ricerca** (meta `noindex` + `robots.txt`).
- Repo: https://github.com/giorgioisoli01-oss/flero-verifica (pubblico; la
  cartella `commerciale/` con prezzi e strategia è esclusa via `.gitignore`).

---

## Stack tecnico

- **React + Vite + TypeScript** — interfaccia veloce e tipizzata.
- **TailwindCSS** — stile, tema e accessibilita (contrasto, focus visibili).
- **React Router** — navigazione tra le pagine.
- **Recharts** — grafici della trasparenza.
- **Leaflet + OpenStreetMap** — mini-mappe degli indirizzi (gratis, senza chiave API).
- **Nessun backend**: i dati stanno in file JSON in `src/data/`. Un livello
  astratto (`dataProvider`) permette di passare in futuro a una vera API senza
  riscrivere i componenti.

---

## Avvio in locale

Serve **Node.js 18+** (consigliato 20+). Da terminale, nella cartella `cittachiara/`:

```bash
npm install        # installa le dipendenze (solo la prima volta)
npm run dev        # avvia il sito in sviluppo
```

Poi apri il browser su **http://localhost:5273** (si apre da solo). Il sito e
raggiungibile anche dal telefono sulla stessa rete WiFi, all'indirizzo
`http://<ip-del-pc>:5273`.

Altri comandi:

```bash
npm run build      # crea la versione ottimizzata in dist/
npm run preview    # anteprima locale della build
npm run typecheck  # controlla i tipi TypeScript senza costruire
```

---

## Struttura del progetto

```
src/
  config/comune.ts        Config del comune (nome, stemma, colori, mappa, contatti)
  data/                   >>> I DATI DA AGGIORNARE A MANO <<<
    services.json           Servizi e orari
    events.json             Avvisi ed eventi
    transparency.json       Bilancio e opere pubbliche
    history.json            Andamento storico (bilancio e popolazione)
    benchmark.json          Confronto con comuni simili (spesa per abitante)
  types/index.ts          Forma dei dati (tipi TypeScript)
  dataProvider/           Strato astratto tra dati e interfaccia
    types.ts                Il "contratto" (interfaccia DataProvider)
    localJsonProvider.ts    Implementazione attiva: legge i JSON
    apiProvider.ts.example  Bozza (non attiva) per il backend futuro
    index.ts                Sceglie quale provider usare
  hooks/                  useServices / useEvents / useTransparency / useHistory
  lib/                    Utility: format euro/date, orari, ricerca, etichette
  components/             Componenti riutilizzabili (layout + UI)
  features/               Le 3 sezioni: services / events / transparency
  pages/                  HomePage, NotFound
  router.tsx              Le rotte dell'app
```

**Regola d'oro:** i componenti non leggono mai i JSON direttamente. Passano
sempre dagli **hook** → **dataProvider**. Cosi domani si cambia solo la sorgente.

---

## Come aggiornare i dati

Tutti i contenuti sono in tre file JSON dentro `src/data/`. Modificali con un
editor di testo e salva: in modalita `npm run dev` l'app si aggiorna da sola.

> Suggerimento: incolla il contenuto in un validatore JSON online prima di
> salvare, per essere sicuro che non manchino virgole o parentesi.

### `services.json` — Servizi e orari

Una lista `[ ... ]` di servizi. Campi di ciascuno:

| Campo         | Obbligatorio | Note |
|---------------|:---:|------|
| `id`          | si | identificatore univoco, senza spazi (es. `"biblioteca"`) |
| `nome`        | si | nome mostrato |
| `categoria`   | si | una tra: `ambiente`, `sport`, `istruzione`, `uffici`, `cultura`, `sociale` |
| `descrizione` | si | testo semplice |
| `indirizzo`   | si | `{ via, cap, citta, lat, lng }` — `lat`/`lng` servono alla mappa |
| `orari`       | si | vedi sotto |
| `contatti`    | si | `{ telefono?, email?, sito? }` (tutti opzionali) |
| `note`        | no | riquadro "Buono a sapersi" |

**Orari** (`orari`): un oggetto con i 7 giorni `lun, mar, mer, gio, ven, sab, dom`.
Ogni giorno e una lista di fasce `["apertura","chiusura"]`. Giorno **chiuso** = lista vuota `[]`.

```jsonc
"orari": {
  "lun": [["08:00", "12:30"], ["14:00", "18:00"]],  // due fasce (pausa pranzo)
  "mar": [["08:00", "12:30"]],                        // una fascia
  "mer": [],                                          // chiuso
  "gio": [["14:00", "18:00"]],
  "ven": [["08:00", "12:30"]],
  "sab": [["09:00", "12:00"]],
  "dom": []
}
```

Da questi orari l'app calcola da sola il badge **"Aperto adesso / Chiuso"**.

### `events.json` — Avvisi ed eventi

Una lista `[ ... ]`. Campi:

| Campo          | Obbligatorio | Note |
|----------------|:---:|------|
| `id`           | si | univoco |
| `tipo`         | si | `"evento"` (feste, sagre...) oppure `"avviso"` (comunicazioni) |
| `titolo`       | si | |
| `categoria`    | si | eventi: `sagra`, `cultura`, `sport`, `istituzionale` — avvisi: `viabilita`, `rifiuti`, `scuola`, `allerta` |
| `dataInizio`   | si | formato `"AAAA-MM-GG"` (es. `"2026-07-06"`) |
| `dataFine`     | si | uguale a `dataInizio` se dura un solo giorno |
| `oraInizio`    | no | `"HH:MM"` |
| `oraFine`      | no | `"HH:MM"` |
| `tuttoIlGiorno`| si | `true`/`false` |
| `luogo`        | si | `{ nome, lat?, lng? }` — con `lat`/`lng` appare la mappa |
| `descrizione`  | si | |
| `immagine`     | no | `null` oppure un percorso/URL |

### `transparency.json` — Trasparenza

Un unico oggetto `{ ... }`:

- `anno`, `valuta`, `popolazione`
- `fonte`: nota sulla provenienza dei dati (mostrata come avviso in pagina)
- `riepilogo`: `{ spesaTotale, entrateTotali, entrateDaTributi }`
- `spesePerCategoria`: lista di `{ categoria, importo }`
- `entratePerFonte`: lista di `{ fonte, importo }`
- `operePubbliche`: lista di opere, ognuna con
  `{ id, nome, descrizione, costo, stato, anno, categoria, luogo? }`
  dove `stato` e uno tra `"progettata"`, `"in-corso"`, `"completata"`.

Gli importi sono numeri interi in euro (es. `1200000` = 1.200.000 €).

> I dati precaricati provengono dal **Rendiconto (consuntivo) 2021** di Flero
> (ultimo esercizio completo su openbilanci.it) e dagli **investimenti PNRR** sul
> territorio (OpenPNRR). Il campo `categoria` di `operePubbliche` distingue i
> settori. Per aggiornarli con l'ultimo bilancio, consulta la sezione
> "Amministrazione Trasparente" del sito del Comune.

---

## Aggiungere / cambiare comune

L'app e pensata per **un comune alla volta**. Per adattarla a un altro comune:

1. Apri `src/config/comune.ts` e aggiorna nome, provincia, regione, contatti e
   soprattutto `mappa` (coordinate del centro paese) e `annoTrasparenza`.
2. Sostituisci lo stemma in `public/stemma.svg` (o cambia il percorso `stemma`).
3. Riempi i tre file in `src/data/` con i dati del nuovo comune.

Non serve toccare i componenti: tutto il resto si adatta da solo.

Per gestire **piu comuni** in futuro, la strada e sostituire i JSON con una vera
API (vedi sotto) che serve i dati del comune giusto.

---

## Backend futuro (previsto, non ancora attivo)

Oggi non c'e backend. Il codice e gia predisposto per aggiungerne uno senza
riscrivere l'interfaccia:

- Il file `src/dataProvider/apiProvider.ts.example` contiene la bozza di un
  provider che legge i dati da un'API REST, con la **stessa interfaccia** del
  provider locale.
- Un possibile backend: **Node/Express + SQLite** con un **pannello admin** per
  inserire e modificare i dati senza toccare i JSON a mano.
- Per attivarlo: rinominare `apiProvider.ts.example` in `apiProvider.ts`,
  impostare `VITE_API_URL` e cambiare una riga in `src/dataProvider/index.ts`.

---

## Accessibilita

- Contrasto dei colori conforme a **WCAG AA**, testo ridimensionabile.
- Focus da tastiera sempre visibile e link "Salta al contenuto".
- Le icone sono decorative (`aria-hidden`) con etichette testuali accanto.
- I grafici hanno una **tabella equivalente nascosta** per gli screen reader.

---

## Fonti dei dati (Flero, BS)

I contenuti precaricati sono stati raccolti (luglio 2026) dalle seguenti fonti
pubbliche. Le **date degli eventi ricorrenti** (Festa del Patrono, Flero in Piazza,
Sagra della Polenta, Mercatini di Natale, Festa del Giovane) sono **indicative** e
vanno confermate ogni anno; dove note, sono basate sull'edizione piu recente.

- **Servizi, uffici e orari**: sito ufficiale del Comune di Flero
  (`comune.flero.bs.it` e `old.comune.flero.bs.it`). NB: molti orari provengono dal
  vecchio sito e andrebbero riconfermati (tel. 030 2563173).
- **Rifiuti / isola ecologica / calendario raccolta**: Comune di Flero e consorzio
  **CBBO** (`cbbo.it/flero`). I giorni di raccolta per frazione ("orari dei
  netturbini") sono presi dall'**Ecocalendario 2026** ufficiale (PDF CBBO).
- **Opere pubbliche / lavori**: **Programma Triennale dei Lavori Pubblici** del
  Comune (`trasparenza.comune.flero.bs.it`) — es. Riqualificazione del Centro
  Sportivo "A. Pirlo", € 1.401.499,30 (CUP I62H25000090006).
- **Edicole e tabaccherie**: PagineGialle, Fermopoint e orari-poste (indirizzi e
  orari; alcuni orari sono da verificare).
- **Piscina / sport**: **Aqvasport** (`aqvasport.it`) — gestione privata.
- **Biblioteca**: Comune di Flero — Rete Bibliotecaria Bresciana e Cremonese.
- **Scuole**: Istituto Comprensivo di Flero (`icflero.edu.it`) e Scuola in Chiaro /
  Unica Istruzione (codici meccanografici).
- **Pro Loco Flero ed eventi**: pagine ufficiali della Pro Loco (Facebook
  `fleroproloco`, Instagram `proloco_flero`, email `prolocoflero@gmail.com`),
  sito del Comune, Oratorio Don Bosco, stampa locale (QuiBrescia, BresciaToday,
  Giornale di Brescia). Mercato settimanale: **martedi mattina, Via San Martino**.
- **Bilancio**: **openbilanci.it** (Rendiconto/consuntivo 2021, dati BDAP-MEF).
- **Investimenti PNRR**: **OpenPNRR** (`openpnrr.it/territorio/017072`).
- **Popolazione e coordinate**: ISTAT / tuttitalia.it e OpenStreetMap (Nominatim).

I recapiti e gli indirizzi sono nei tre file in `src/data/` (campo `note` di ogni
voce) e in `src/config/comune.ts`.
