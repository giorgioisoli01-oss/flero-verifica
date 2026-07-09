import type { Service } from "../../types";
import { LinkCard } from "../../components/ui/Card";
import { Badge } from "../../components/ui/Badge";
import { StatusPill } from "../../components/ui/StatusPill";
import { MapPinIcon } from "../../components/ui/icons";
import { SERVICE_CATEGORIES } from "../../lib/labels";

// Card di un servizio nella lista: nome, categoria, indirizzo e stato orari.
export function ServiceCard({ service }: { service: Service }) {
  const cat = SERVICE_CATEGORIES[service.categoria];
  return (
    <LinkCard to={`/servizi/${service.id}`}>
      <div className="flex flex-wrap items-center gap-2">
        <Badge classe={cat.classe}>{cat.label}</Badge>
        {service.orari && <StatusPill orari={service.orari} />}
      </div>
      <h3 className="mt-2 text-base font-semibold text-ink">{service.nome}</h3>
      <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-600">
        <MapPinIcon className="shrink-0 text-base text-slate-400" />
        {service.indirizzo.via}, {service.indirizzo.citta}
      </p>
    </LinkCard>
  );
}
