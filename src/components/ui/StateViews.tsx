import type { ReactNode } from "react";
import { InfoIcon, AlertIcon } from "./icons";

// ============================================================================
// STATI TRASVERSALI: caricamento, errore, "nessun risultato"
// ----------------------------------------------------------------------------
// Componenti riutilizzati da tutte le sezioni per gestire in modo uniforme e
// accessibile i tre stati piu comuni.
// ============================================================================

// Segnaposto animato durante il caricamento (con role="status" per screen reader).
export function Loading({ label = "Caricamento in corso..." }: { label?: string }) {
  return (
    <div role="status" className="space-y-3" aria-label={label}>
      {[0, 1, 2].map((i) => (
        <div key={i} className="h-24 animate-pulse rounded-2xl bg-slate-200/70" />
      ))}
      <span className="sr-only">{label}</span>
    </div>
  );
}

// Messaggio di errore.
export function ErrorState({ message }: { message: string }) {
  return (
    <div
      role="alert"
      className="flex items-start gap-3 rounded-2xl border border-danger/20 bg-red-50 p-4 text-sm text-danger"
    >
      <AlertIcon className="mt-0.5 shrink-0 text-lg" />
      <div>
        <p className="font-semibold">Si e verificato un problema</p>
        <p className="mt-0.5">{message}</p>
      </div>
    </div>
  );
}

// Stato "vuoto": nessun elemento da mostrare (es. filtro senza risultati).
export function EmptyState({ titolo, testo, icona }: { titolo: string; testo?: string; icona?: ReactNode }) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
      <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-2xl text-slate-500">
        {icona ?? <InfoIcon />}
      </div>
      <p className="font-semibold text-ink">{titolo}</p>
      {testo && <p className="mt-1 text-sm text-slate-600">{testo}</p>}
    </div>
  );
}
