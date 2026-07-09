import type { WeeklyHours, TimeInterval } from "../types";

// ============================================================================
// LOGICA DEGLI ORARI ("aperto adesso?")
// ----------------------------------------------------------------------------
// Calcola, a partire dagli orari settimanali strutturati, se un servizio e
// aperto in questo momento e qual e il prossimo cambiamento (apertura/chiusura).
// ============================================================================

// Ordine e chiavi dei giorni come nel tipo WeeklyHours.
const GIORNI_KEYS = ["lun", "mar", "mer", "gio", "ven", "sab", "dom"] as const;
export type GiornoKey = (typeof GIORNI_KEYS)[number];

// Etichette leggibili.
export const GIORNI_LABEL: Record<GiornoKey, string> = {
  lun: "Lunedi",
  mar: "Martedi",
  mer: "Mercoledi",
  gio: "Giovedi",
  ven: "Venerdi",
  sab: "Sabato",
  dom: "Domenica",
};

// getDay() JS: 0=domenica ... 6=sabato -> nostra chiave.
const JS_DAY_TO_KEY: GiornoKey[] = ["dom", "lun", "mar", "mer", "gio", "ven", "sab"];

// "HH:MM" -> minuti dall'inizio giornata.
function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

export interface OpenStatus {
  open: boolean;
  // Messaggio breve pronto per la UI, es. "Aperto - chiude alle 18:00".
  message: string;
}

// Elenco ordinato dei giorni con le rispettive fasce (per la visualizzazione).
export function giorniOrdinati(orari: WeeklyHours): { key: GiornoKey; label: string; fasce: TimeInterval[] }[] {
  return GIORNI_KEYS.map((key) => ({
    key,
    label: GIORNI_LABEL[key],
    fasce: orari[key],
  }));
}

// Formatta le fasce di un giorno: "08:00-12:30, 14:00-18:00" oppure "Chiuso".
export function formatFasce(fasce: TimeInterval[]): string {
  if (!fasce || fasce.length === 0) return "Chiuso";
  return fasce.map(([a, b]) => `${a}-${b}`).join(", ");
}

// Calcola lo stato "aperto/chiuso" a partire da un momento (default: adesso).
export function getOpenStatus(orari: WeeklyHours, now: Date = new Date()): OpenStatus {
  const oggiKey = JS_DAY_TO_KEY[now.getDay()];
  const oraCorrente = now.getHours() * 60 + now.getMinutes();

  // 1) Sono aperto adesso?
  for (const [apertura, chiusura] of orari[oggiKey]) {
    if (oraCorrente >= toMinutes(apertura) && oraCorrente < toMinutes(chiusura)) {
      return { open: true, message: `Aperto - chiude alle ${chiusura}` };
    }
  }

  // 2) Chiuso: c'e ancora un'apertura piu tardi OGGI?
  const prossimaOggi = orari[oggiKey]
    .map(([a]) => a)
    .find((a) => toMinutes(a) > oraCorrente);
  if (prossimaOggi) {
    return { open: false, message: `Chiuso - apre oggi alle ${prossimaOggi}` };
  }

  // 3) Chiuso: cerca il prossimo giorno con un'apertura (entro 7 giorni).
  const indiceOggi = GIORNI_KEYS.indexOf(oggiKey);
  for (let i = 1; i <= 7; i++) {
    const key = GIORNI_KEYS[(indiceOggi + i) % 7];
    const fasce = orari[key];
    if (fasce.length > 0) {
      const quando = i === 1 ? "domani" : GIORNI_LABEL[key].toLowerCase();
      return { open: false, message: `Chiuso - apre ${quando} alle ${fasce[0][0]}` };
    }
  }

  // 4) Nessuna apertura in tutta la settimana.
  return { open: false, message: "Orari non disponibili" };
}
