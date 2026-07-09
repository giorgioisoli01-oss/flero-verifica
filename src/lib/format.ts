// ============================================================================
// FORMATTAZIONE (in italiano, it-IT)
// ----------------------------------------------------------------------------
// Funzioni per mostrare euro, numeri e date in modo leggibile e coerente.
// ============================================================================

// Formatta un importo in euro senza decimali (es. 1200000 -> "1.200.000 €").
const euroFmt = new Intl.NumberFormat("it-IT", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
});
export function formatEuro(importo: number): string {
  return euroFmt.format(importo);
}

// Versione "compatta" per i grafici (es. 1200000 -> "1,2 mln €").
export function formatEuroCompatto(importo: number): string {
  if (Math.abs(importo) >= 1_000_000) {
    const mln = importo / 1_000_000;
    return `${mln.toLocaleString("it-IT", { maximumFractionDigits: 1 })} mln €`;
  }
  if (Math.abs(importo) >= 1_000) {
    const mila = importo / 1_000;
    return `${mila.toLocaleString("it-IT", { maximumFractionDigits: 0 })} mila €`;
  }
  return formatEuro(importo);
}

// Numero con separatore delle migliaia (es. 8700 -> "8.700").
export function formatNumero(n: number): string {
  return n.toLocaleString("it-IT");
}

// Percentuale leggibile (es. 0.185 -> "18,5%").
export function formatPercentuale(frazione: number): string {
  return `${(frazione * 100).toLocaleString("it-IT", { maximumFractionDigits: 1 })}%`;
}

// --- Date -------------------------------------------------------------------

// Da "YYYY-MM-DD" a Date (a mezzogiorno, per evitare problemi di fuso).
function parseISODate(iso: string): Date {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, (m ?? 1) - 1, d ?? 1, 12, 0, 0);
}

const dataLungaFmt = new Intl.DateTimeFormat("it-IT", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
});
const dataBreveFmt = new Intl.DateTimeFormat("it-IT", {
  day: "numeric",
  month: "short",
});

// Es. "lunedi 6 luglio 2026"
export function formatDataLunga(iso: string): string {
  return dataLungaFmt.format(parseISODate(iso));
}

// Es. "6 lug"
export function formatDataBreve(iso: string): string {
  return dataBreveFmt.format(parseISODate(iso));
}

// Intervallo di date leggibile: singolo giorno o "dal ... al ...".
export function formatIntervalloDate(inizio: string, fine: string): string {
  if (inizio === fine) return formatDataLunga(inizio);
  return `Dal ${formatDataLunga(inizio)} al ${formatDataLunga(fine)}`;
}
