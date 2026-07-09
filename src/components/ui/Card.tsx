import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ChevronRightIcon } from "./icons";

// Contenitore "card" generico (bianco, arrotondato, ombra leggera).
export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-2xl border border-slate-200 bg-white p-4 shadow-card ${className}`}>
      {children}
    </div>
  );
}

// Card cliccabile che porta a una pagina di dettaglio. Tutta l'area e il link
// (comodo su mobile). La freccia a destra suggerisce l'azione.
export function LinkCard({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link
      to={to}
      className="group flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-card transition-colors hover:border-brand-300 hover:bg-brand-50/40"
    >
      <div className="min-w-0 flex-1">{children}</div>
      <ChevronRightIcon className="shrink-0 text-xl text-slate-300 transition-colors group-hover:text-brand-600" />
    </Link>
  );
}
