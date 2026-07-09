// ============================================================================
// RICERCA E NORMALIZZAZIONE TESTO
// ----------------------------------------------------------------------------
// Ricerca "accent-insensitive": "citta" trova "citta", "polizia" trova
// "Polizia", ecc. Toglie accenti e maiuscole prima del confronto.
// ============================================================================

// Rende un testo confrontabile: minuscolo e senza accenti.
export function normalizza(testo: string): string {
  return testo
    .toLowerCase()
    .normalize("NFD") // separa lettere e accenti (es. "à" -> "a" + accento)
    .replace(/[̀-ͯ]/g, "") // rimuove i segni di accento combinanti
    .trim();
}

// Vero se `query` compare in almeno uno dei campi passati.
export function corrisponde(query: string, ...campi: (string | undefined)[]): boolean {
  const q = normalizza(query);
  if (!q) return true; // query vuota = nessun filtro
  return campi.some((c) => c && normalizza(c).includes(q));
}
