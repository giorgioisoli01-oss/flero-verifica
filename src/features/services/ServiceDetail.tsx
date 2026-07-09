import { useParams } from "react-router-dom";
import { Page } from "../../components/layout/Page";
import { Card } from "../../components/ui/Card";
import { Badge } from "../../components/ui/Badge";
import { StatusPill } from "../../components/ui/StatusPill";
import { Loading, ErrorState, EmptyState } from "../../components/ui/StateViews";
import { MiniMap, mapsDirectionsUrl } from "../../components/ui/MiniMap";
import { MapPinIcon, PhoneIcon, MailIcon, GlobeIcon, ClockIcon } from "../../components/ui/icons";
import { useService } from "../../hooks/useServices";
import { SERVICE_CATEGORIES } from "../../lib/labels";
import { giorniOrdinati, formatFasce, getOpenStatus, type GiornoKey } from "../../lib/hours";

// Giorno di oggi (per evidenziarlo nella tabella orari).
const JS_DAY_TO_KEY: GiornoKey[] = ["dom", "lun", "mar", "mer", "gio", "ven", "sab"];

// Dettaglio di un singolo servizio.
export function ServiceDetail() {
  const { id } = useParams();
  const { data: service, loading, error } = useService(id);

  if (loading) {
    return (
      <Page titolo="Servizio" backTo="/servizi" backLabel="Tutti i servizi">
        <Loading />
      </Page>
    );
  }
  if (error) {
    return (
      <Page titolo="Servizio" backTo="/servizi" backLabel="Tutti i servizi">
        <ErrorState message={error} />
      </Page>
    );
  }
  if (!service) {
    return (
      <Page titolo="Servizio non trovato" backTo="/servizi" backLabel="Tutti i servizi">
        <EmptyState titolo="Servizio inesistente" testo="Il servizio richiesto non e disponibile." />
      </Page>
    );
  }

  const cat = SERVICE_CATEGORIES[service.categoria];
  const oggiKey = JS_DAY_TO_KEY[new Date().getDay()];
  const { indirizzo: ind, contatti } = service;

  return (
    <Page
      titolo={service.nome}
      backTo="/servizi"
      backLabel="Tutti i servizi"
      azione={<Badge classe={cat.classe}>{cat.label}</Badge>}
    >
      <div className="space-y-5">
        {service.orari && (
          <div>
            <StatusPill orari={service.orari} />
          </div>
        )}

        <p className="text-slate-700">{service.descrizione}</p>

        {/* Indirizzo + mappa */}
        <Card>
          <h2 className="flex items-center gap-2 text-base font-bold">
            <MapPinIcon className="text-lg text-brand-600" /> Dove si trova
          </h2>
          <p className="mt-2 text-slate-700">
            {ind.via}
            <br />
            {ind.cap} {ind.citta}
          </p>
          <div className="mt-3">
            <MiniMap lat={ind.lat} lng={ind.lng} etichetta={service.nome} />
          </div>
          <a
            href={mapsDirectionsUrl(ind.lat, ind.lng)}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex items-center gap-2 rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-700"
          >
            <MapPinIcon className="text-base" /> Apri le indicazioni in mappe
          </a>
        </Card>

        {/* Orari settimanali (solo se disponibili) */}
        {service.orari ? (
          <Card>
            <h2 className="flex items-center gap-2 text-base font-bold">
              <ClockIcon className="text-lg text-brand-600" /> Orari di apertura
            </h2>
            <table className="mt-3 w-full text-sm">
              <caption className="sr-only">Orari di apertura settimanali di {service.nome}</caption>
              <tbody>
                {giorniOrdinati(service.orari).map(({ key, label, fasce }) => {
                  const isOggi = key === oggiKey;
                  return (
                    <tr key={key} className={isOggi ? "font-semibold text-ink" : "text-slate-600"}>
                      <th scope="row" className="py-1.5 pr-4 text-left font-medium">
                        {label}
                        {isOggi && <span className="ml-2 text-xs text-brand-700">(oggi)</span>}
                      </th>
                      <td className="py-1.5 text-right tabular-nums">
                        {fasce.length === 0 ? <span className="text-slate-400">Chiuso</span> : formatFasce(fasce)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <p className="mt-3 text-xs text-slate-400">
              {getOpenStatus(service.orari).open ? "Aperto in questo momento." : "Chiuso in questo momento."} Gli
              orari possono variare nei giorni festivi e in estate.
            </p>
          </Card>
        ) : (
          <Card>
            <h2 className="flex items-center gap-2 text-base font-bold">
              <ClockIcon className="text-lg text-brand-600" /> Orari di apertura
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Orari non pubblicati online. Contatta la segreteria/il servizio o consulta il sito ufficiale.
            </p>
          </Card>
        )}

        {/* Contatti */}
        {(contatti.telefono || contatti.email || contatti.sito) && (
          <Card>
            <h2 className="text-base font-bold">Contatti</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {contatti.telefono && (
                <li className="flex items-center gap-2.5">
                  <PhoneIcon className="text-lg text-brand-600" />
                  <a className="text-brand-700 underline" href={`tel:${contatti.telefono.replace(/\s/g, "")}`}>
                    {contatti.telefono}
                  </a>
                </li>
              )}
              {contatti.email && (
                <li className="flex items-center gap-2.5">
                  <MailIcon className="text-lg text-brand-600" />
                  <a className="break-all text-brand-700 underline" href={`mailto:${contatti.email}`}>
                    {contatti.email}
                  </a>
                </li>
              )}
              {contatti.sito && (
                <li className="flex items-center gap-2.5">
                  <GlobeIcon className="text-lg text-brand-600" />
                  <a className="break-all text-brand-700 underline" href={contatti.sito} target="_blank" rel="noreferrer">
                    {contatti.sito}
                  </a>
                </li>
              )}
            </ul>
          </Card>
        )}

        {/* Note */}
        {service.note && (
          <Card className="bg-amber-50">
            <h2 className="text-base font-bold">Buono a sapersi</h2>
            <p className="mt-1.5 text-sm text-slate-700">{service.note}</p>
          </Card>
        )}
      </div>
    </Page>
  );
}
