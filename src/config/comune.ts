import type { ComuneConfig } from "../types";

// ============================================================================
// CONFIGURAZIONE DEL COMUNE
// ----------------------------------------------------------------------------
// Questo e l'UNICO file da modificare per adattare l'app a un altro comune
// (insieme ai 3 file JSON in /src/data). Vedi README, sezione
// "Aggiungere / cambiare comune".
// ============================================================================
export const COMUNE: ComuneConfig = {
  appName: "Flero Verifica",
  nome: "Comune di Flero",
  nomeBreve: "Flero",
  provincia: "Brescia (BS)",
  regione: "Lombardia",

  // Stemma mostrato nell'header. Sostituire il file in /public/stemma.svg.
  // BASE_URL: cosi il percorso regge anche se il sito e pubblicato in una
  // sottocartella (es. GitHub Pages).
  stemma: `${import.meta.env.BASE_URL}stemma.svg`,

  // Colore istituzionale (deve avere buon contrasto sul bianco).
  // NB: la palette Tailwind e in tailwind.config.js; questo serve a usi runtime.
  colorePrimario: "#0f8650",

  // Centro mappa di default: municipio di Flero (fonte: Istat/tuttitalia.it).
  mappa: { lat: 45.4835, lng: 10.1745, zoom: 14 },

  // Recapiti del Comune (fonte: sito ufficiale comune.flero.bs.it).
  contattiGenerali: {
    centralino: "030 2563173",
    email: "protocollo@comune.flero.bs.it",
    pec: "protocollo@pec.comune.flero.bs.it",
    sito: "https://www.comune.flero.bs.it",
  },

  // Pro Loco Flero (organizza feste e sagre; fonte: pagine social ufficiali).
  proLoco: {
    nome: "Pro Loco Flero",
    email: "prolocoflero@gmail.com",
    facebook: "https://www.facebook.com/fleroproloco",
    instagram: "https://www.instagram.com/proloco_flero",
  },

  // Anno di riferimento dei dati di bilancio mostrati (ultimo rendiconto completo).
  annoTrasparenza: 2021,
};
