import type { PublicWork } from "../../types";
import { Card } from "../../components/ui/Card";
import { Badge } from "../../components/ui/Badge";
import { PUBLIC_WORK_STATUSES } from "../../lib/labels";
import { formatEuro } from "../../lib/format";

// Scheda di un'opera pubblica: nome, stato, costo, anno e descrizione semplice.
export function PublicWorkCard({ work }: { work: PublicWork }) {
  const stato = PUBLIC_WORK_STATUSES[work.stato];

  // Barra di avanzamento indicativa in base allo stato (aiuto visivo immediato).
  const avanzamento = work.stato === "completata" ? 100 : work.stato === "in-corso" ? 55 : 10;

  return (
    <Card>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Badge classe={stato.classe}>{stato.label}</Badge>
        <span className="text-sm text-slate-500">Anno {work.anno}</span>
      </div>

      <h3 className="mt-2 text-base font-semibold text-ink">{work.nome}</h3>
      <p className="mt-1 text-sm text-slate-600">{work.descrizione}</p>

      {/* Barra di avanzamento (indicativa) */}
      <div className="mt-3" aria-hidden>
        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className={[
              "h-full rounded-full",
              work.stato === "completata"
                ? "bg-emerald-500"
                : work.stato === "in-corso"
                  ? "bg-sky-500"
                  : "bg-slate-300",
            ].join(" ")}
            style={{ width: `${avanzamento}%` }}
          />
        </div>
      </div>

      <div className="mt-3 flex items-baseline justify-between">
        <span className="text-xs uppercase tracking-wide text-slate-400">Importo</span>
        <span className="text-lg font-bold text-ink">{formatEuro(work.costo)}</span>
      </div>
    </Card>
  );
}
