import type { WeeklyHours } from "../../types";
import { getOpenStatus } from "../../lib/hours";
import { ClockIcon } from "./icons";

// Pillola "Aperto adesso / Chiuso" calcolata dagli orari settimanali.
// Verde = aperto, grigio = chiuso. Include un testo (es. "chiude alle 18:00").
export function StatusPill({ orari }: { orari: WeeklyHours }) {
  const { open, message } = getOpenStatus(orari);
  return (
    <span
      className={[
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold",
        open ? "bg-emerald-100 text-emerald-800" : "bg-slate-100 text-slate-600",
      ].join(" ")}
    >
      <span
        aria-hidden
        className={["h-2 w-2 rounded-full", open ? "bg-emerald-500" : "bg-slate-400"].join(" ")}
      />
      <ClockIcon className="text-sm" />
      {message}
    </span>
  );
}
