import type { ReactNode } from "react";

// Etichetta colorata (badge) per categorie e stati.
// `classe` = classi Tailwind di colore (vedi src/lib/labels.ts).
export function Badge({ classe, children }: { classe?: string; children: ReactNode }) {
  return (
    <span
      className={[
        "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold",
        classe ?? "bg-slate-100 text-slate-700",
      ].join(" ")}
    >
      {children}
    </span>
  );
}
