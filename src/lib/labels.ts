import type {
  ServiceCategory,
  EventCategory,
  EventKind,
  PublicWorkStatus,
} from "../types";

// ============================================================================
// ETICHETTE E COLORI (un unico posto per traduzioni e stile dei badge)
// ----------------------------------------------------------------------------
// Le classi colore sono pensate per un buon contrasto (testo scuro su sfondo
// tenue): leggibili anche da chi ha difficolta visive (WCAG AA).
// ============================================================================

export interface Categoria {
  label: string;
  classe: string; // classi Tailwind per il badge
}

// --- Categorie dei SERVIZI ---------------------------------------------------
export const SERVICE_CATEGORIES: Record<ServiceCategory, Categoria> = {
  ambiente: { label: "Ambiente", classe: "bg-emerald-100 text-emerald-800" },
  sport: { label: "Sport", classe: "bg-sky-100 text-sky-800" },
  istruzione: { label: "Istruzione", classe: "bg-amber-100 text-amber-900" },
  uffici: { label: "Uffici comunali", classe: "bg-slate-200 text-slate-800" },
  cultura: { label: "Cultura", classe: "bg-violet-100 text-violet-800" },
  sociale: { label: "Sociale", classe: "bg-rose-100 text-rose-800" },
  salute: { label: "Salute", classe: "bg-teal-100 text-teal-800" },
  commercio: { label: "Edicole e tabacchi", classe: "bg-cyan-100 text-cyan-800" },
};

// --- Categorie di AVVISI/EVENTI ---------------------------------------------
export const EVENT_CATEGORIES: Record<EventCategory, Categoria> = {
  sagra: { label: "Sagra e feste", classe: "bg-orange-100 text-orange-900" },
  cultura: { label: "Cultura", classe: "bg-violet-100 text-violet-800" },
  sport: { label: "Sport", classe: "bg-sky-100 text-sky-800" },
  istituzionale: { label: "Istituzionale", classe: "bg-slate-200 text-slate-800" },
  viabilita: { label: "Viabilita", classe: "bg-amber-100 text-amber-900" },
  rifiuti: { label: "Rifiuti", classe: "bg-emerald-100 text-emerald-800" },
  scuola: { label: "Scuola", classe: "bg-indigo-100 text-indigo-800" },
  allerta: { label: "Allerta", classe: "bg-red-100 text-red-800" },
};

// --- Tipo avviso vs evento ---------------------------------------------------
export const EVENT_KINDS: Record<EventKind, Categoria> = {
  evento: { label: "Evento", classe: "bg-brand-100 text-brand-800" },
  avviso: { label: "Avviso", classe: "bg-amber-100 text-amber-900" },
};

// --- Stato delle opere pubbliche --------------------------------------------
export const PUBLIC_WORK_STATUSES: Record<PublicWorkStatus, Categoria> = {
  progettata: { label: "Progettata", classe: "bg-slate-200 text-slate-700" },
  "in-corso": { label: "In corso", classe: "bg-sky-100 text-sky-800" },
  completata: { label: "Completata", classe: "bg-emerald-100 text-emerald-800" },
};
