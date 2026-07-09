import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowLeftIcon } from "../ui/icons";

interface PageProps {
  titolo: string;
  descrizione?: string;
  // Se presente, mostra un link "indietro" verso questo percorso.
  backTo?: string;
  backLabel?: string;
  // Contenuto opzionale accanto al titolo (es. un badge).
  azione?: ReactNode;
  children: ReactNode;
}

// Contenitore standard di una pagina: intestazione coerente + spaziatura.
// Uniforma il layout di tutte le schermate (mobile-first).
export function Page({ titolo, descrizione, backTo, backLabel, azione, children }: PageProps) {
  return (
    <div className="container-app py-6">
      {backTo && (
        <Link
          to={backTo}
          className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-brand-700 hover:underline"
        >
          <ArrowLeftIcon className="text-base" />
          {backLabel ?? "Indietro"}
        </Link>
      )}

      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <h1>{titolo}</h1>
          {descrizione && <p className="mt-1.5 text-slate-600">{descrizione}</p>}
        </div>
        {azione}
      </div>

      {children}
    </div>
  );
}
