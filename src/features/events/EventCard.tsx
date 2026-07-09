import type { CityEvent } from "../../types";
import { LinkCard } from "../../components/ui/Card";
import { Badge } from "../../components/ui/Badge";
import { MapPinIcon, EventiIcon, AlertIcon } from "../../components/ui/icons";
import { EVENT_CATEGORIES, EVENT_KINDS } from "../../lib/labels";
import { formatDataBreve, formatIntervalloDate } from "../../lib/format";

// Card di un avviso/evento: data in evidenza a sinistra, dettagli a destra.
export function EventCard({ event }: { event: CityEvent }) {
  const cat = EVENT_CATEGORIES[event.categoria];
  const kind = EVENT_KINDS[event.tipo];
  const isAvviso = event.tipo === "avviso";

  return (
    <LinkCard to={`/eventi/${event.id}`}>
      <div className="flex gap-3">
        {/* Blocco data */}
        <div
          className={[
            "flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-xl text-center",
            isAvviso ? "bg-amber-100 text-amber-900" : "bg-brand-100 text-brand-800",
          ].join(" ")}
          aria-hidden
        >
          {isAvviso ? <AlertIcon className="text-xl" /> : <EventiIcon className="text-xl" />}
          <span className="mt-0.5 text-[11px] font-bold leading-none">{formatDataBreve(event.dataInizio)}</span>
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <Badge classe={kind.classe}>{kind.label}</Badge>
            <Badge classe={cat.classe}>{cat.label}</Badge>
          </div>
          <h3 className="mt-1.5 text-base font-semibold text-ink">{event.titolo}</h3>
          <p className="mt-0.5 text-sm text-slate-500">{formatIntervalloDate(event.dataInizio, event.dataFine)}</p>
          <p className="mt-0.5 flex items-center gap-1.5 text-sm text-slate-600">
            <MapPinIcon className="shrink-0 text-base text-slate-400" />
            {event.luogo.nome}
          </p>
        </div>
      </div>
    </LinkCard>
  );
}
