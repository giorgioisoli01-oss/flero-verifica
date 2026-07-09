import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Page } from "../../components/layout/Page";
import { SearchBar } from "../../components/ui/SearchBar";
import { CategoryFilter, type FilterOption } from "../../components/ui/CategoryFilter";
import { Loading, ErrorState, EmptyState } from "../../components/ui/StateViews";
import { ServiceCard } from "./ServiceCard";
import { useServices } from "../../hooks/useServices";
import { SERVICE_CATEGORIES } from "../../lib/labels";
import { corrisponde } from "../../lib/search";
import type { ServiceCategory } from "../../types";

// Sezione SERVIZI E ORARI: elenco filtrabile per categoria e ricercabile.
export function ServicesPage() {
  const { data: services, loading, error } = useServices();

  // La ricerca puo arrivare dalla home tramite ?q=...
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  const [categoria, setCategoria] = useState<string | null>(null);

  // Opzioni del filtro con il conteggio per categoria.
  const opzioni: FilterOption[] = useMemo(() => {
    if (!services) return [];
    return (Object.keys(SERVICE_CATEGORIES) as ServiceCategory[])
      .map((key) => ({
        value: key,
        label: SERVICE_CATEGORIES[key].label,
        count: services.filter((s) => s.categoria === key).length,
      }))
      .filter((o) => o.count > 0); // mostra solo le categorie presenti
  }, [services]);

  // Applica ricerca + filtro categoria.
  const risultati = useMemo(() => {
    if (!services) return [];
    return services.filter((s) => {
      const okCategoria = !categoria || s.categoria === categoria;
      const okQuery = corrisponde(query, s.nome, s.descrizione, s.indirizzo.via, s.note);
      return okCategoria && okQuery;
    });
  }, [services, categoria, query]);

  return (
    <Page
      titolo="Servizi e orari"
      descrizione="Isola ecologica, piscina, scuole, uffici, biblioteca e altri servizi del Comune."
    >
      <div className="space-y-4">
        <SearchBar
          value={query}
          onChange={setQuery}
          placeholder="Cerca un servizio (es. biblioteca, rifiuti...)"
          label="Cerca un servizio"
        />
        <CategoryFilter options={opzioni} selected={categoria} onChange={setCategoria} />
      </div>

      <div className="mt-6">
        {loading && <Loading />}
        {error && <ErrorState message={error} />}
        {!loading && !error && risultati.length === 0 && (
          <EmptyState
            titolo="Nessun servizio trovato"
            testo="Prova a cambiare i filtri o il testo cercato."
          />
        )}
        {!loading && !error && risultati.length > 0 && (
          <ul className="space-y-3">
            {risultati.map((s) => (
              <li key={s.id}>
                <ServiceCard service={s} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </Page>
  );
}
