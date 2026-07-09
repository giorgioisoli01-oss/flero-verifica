import { useParams } from "react-router-dom";
import { Page } from "../../components/layout/Page";
import { Card } from "../../components/ui/Card";
import { Badge } from "../../components/ui/Badge";
import { Loading, ErrorState, EmptyState } from "../../components/ui/StateViews";
import { MiniMap, mapsDirectionsUrl } from "../../components/ui/MiniMap";
import { MapPinIcon, ClockIcon } from "../../components/ui/icons";
import { useEvent } from "../../hooks/useEvents";
import { EVENT_CATEGORIES, EVENT_KINDS } from "../../lib/labels";
import { formatIntervalloDate } from "../../lib/format";

// Dettaglio di un singolo avviso/evento.
export function EventDetail() {
  const { id } = useParams();
  const { data: event, loading, error } = useEvent(id);

  if (loading) {
    return (
      <Page titolo="Avviso / Evento" backTo="/eventi" backLabel="Tutti gli avvisi">
        <Loading />
      </Page>
    );
  }
  if (error) {
    return (
      <Page titolo="Avviso / Evento" backTo="/eventi" backLabel="Tutti gli avvisi">
        <ErrorState message={error} />
      </Page>
    );
  }
  if (!event) {
    return (
      <Page titolo="Elemento non trovato" backTo="/eventi" backLabel="Tutti gli avvisi">
        <EmptyState titolo="Non disponibile" testo="L'avviso o evento richiesto non esiste." />
      </Page>
    );
  }

  const cat = EVENT_CATEGORIES[event.categoria];
  const kind = EVENT_KINDS[event.tipo];
  const haOrario = !event.tuttoIlGiorno && (event.oraInizio || event.oraFine);
  const haCoordinate = typeof event.luogo.lat === "number" && typeof event.luogo.lng === "number";

  return (
    <Page
      titolo={event.titolo}
      backTo="/eventi"
      backLabel="Tutti gli avvisi"
      azione={<Badge classe={kind.classe}>{kind.label}</Badge>}
    >
      <div className="space-y-5">
        <Badge classe={cat.classe}>{cat.label}</Badge>

        {/* Quando */}
        <Card>
          <h2 className="flex items-center gap-2 text-base font-bold">
            <ClockIcon className="text-lg text-brand-600" /> Quando
          </h2>
          <p className="mt-2 capitalize text-slate-700">{formatIntervalloDate(event.dataInizio, event.dataFine)}</p>
          {haOrario && (
            <p className="mt-1 text-slate-700">
              Orario: {event.oraInizio ?? "?"}
              {event.oraFine ? ` - ${event.oraFine}` : ""}
            </p>
          )}
          {event.tuttoIlGiorno && <p className="mt-1 text-sm text-slate-500">Tutto il giorno</p>}
        </Card>

        {/* Descrizione */}
        <Card>
          <h2 className="text-base font-bold">Descrizione</h2>
          <p className="mt-2 whitespace-pre-line text-slate-700">{event.descrizione}</p>
        </Card>

        {/* Dove */}
        <Card>
          <h2 className="flex items-center gap-2 text-base font-bold">
            <MapPinIcon className="text-lg text-brand-600" /> Dove
          </h2>
          <p className="mt-2 text-slate-700">{event.luogo.nome}</p>
          {haCoordinate && (
            <>
              <div className="mt-3">
                <MiniMap lat={event.luogo.lat!} lng={event.luogo.lng!} etichetta={event.luogo.nome} />
              </div>
              <a
                href={mapsDirectionsUrl(event.luogo.lat!, event.luogo.lng!)}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex items-center gap-2 rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-700"
              >
                <MapPinIcon className="text-base" /> Apri le indicazioni in mappe
              </a>
            </>
          )}
        </Card>
      </div>
    </Page>
  );
}
