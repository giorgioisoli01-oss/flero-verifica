import type { DataProvider } from "./types";
import { localJsonProvider } from "./localJsonProvider";
// import { apiProvider } from "./apiProvider"; // <-- FUTURO (vedi apiProvider.ts.example)

// ============================================================================
// SELEZIONE DEL DATA PROVIDER (unico punto da cambiare per switchare sorgente)
// ----------------------------------------------------------------------------
// OGGI: usiamo i JSON locali.
//
// DOMANI (quando ci sara un backend con API):
//   1. Rinominare `apiProvider.ts.example` in `apiProvider.ts` e completarlo.
//   2. Scommentare l'import qui sopra.
//   3. Cambiare la riga sotto in:  export const dataProvider = apiProvider;
//   (facoltativo) scegliere in base a una variabile d'ambiente:
//   export const dataProvider = import.meta.env.VITE_API_URL ? apiProvider : localJsonProvider;
//
// Nessun componente/hook va modificato: dipendono solo dall'interfaccia.
// ============================================================================
export const dataProvider: DataProvider = localJsonProvider;

export type { DataProvider } from "./types";
