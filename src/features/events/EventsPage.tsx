import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Page } from "../../components/layout/Page";
import { SearchBar } from "../../components/ui/SearchBar";
import { CategoryFilter, type FilterOption } from "../../components/ui/CategoryFilter";
import { Loading, ErrorState, EmptyState } from "../../components/ui/StateViews";
import { EventCard } from "./EventCard";
import { useEvents } from "../../hooks/useEvents";
import { EVENT_CATEGORIES } from "../../lib/labels";
import { corrisponde } from "../../lib/search";
import type { CityEvent, EventCategory } from "../../types";

// Data di oggi in formato "YYYY-MM-DD" (per distinguere eventi passati/futuri).
function oggiISO(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

// Sezione AVVISI ED EVENTI: comunicazioni di servizio e feste locali.
export function EventsPage() {
  const { data: events, loading, error } = useEvents();

  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  // Filtro "tipo": null = tutti, oppure "evento" / "avviso".
  const [tipo, setTipo] = useState<string | null>(null);
  const [categoria, setCategoria] = useState<string | null>(null);

  // Filtro per TIPO (evento / avviso).
  const opzioniTipo: FilterOption[] = useMemo(() => {
    if (!events) return [];
    return [
      { value: "evento", label: "Eventi", count: events.filter((e) => e.tipo === "evento").length },
      { value: "avviso", label: "Avvisi", count: events.filter((e) => e.tipo === "avviso").length },
    ];
  }, [events]);

  // Filtro per CATEGORIA (solo quelle effettivamente presenti nei dati).
  const opzioniCategoria: FilterOption[] = useMemo(() => {
    if (!events) return [];
    return (Object.keys(EVENT_CATEGORIES) as EventCategory[])
      .map((key) => ({
        value: key,
        label: EVENT_CATEGORIES[key].label,
        count: events.filter((e) => e.categoria === key).length,
      }))
      .filter((o) => o.count > 0);
  }, [events]);

  const risultati = useMemo(() => {
    if (!events) return [];
    const oggi = oggiISO();
    return events
      .filter((e) => {
        const okTipo = !tipo || e.tipo === tipo;
        const okCategoria = !categoria || e.categoria === categoria;
        const okQuery = corrisponde(query, e.titolo, e.descrizione, e.luogo.nome);
        return okTipo && okCategoria && okQuery;
      })
      .sort(ordinaEventi(oggi));
  }, [events, tipo, categoria, query]);

  return (
    <Page
      titolo="Avvisi ed eventi"
      descrizione="Comunicazioni del Comune e appuntamenti da non perdere: sagre, feste, lavori, allerte."
    >
      <div className="space-y-4">
        <SearchBar
          value={query}
          onChange={setQuery}
          placeholder="Cerca un avviso o un evento..."
          label="Cerca un avviso o un evento"
        />
        <CategoryFilter options={opzioniTipo} selected={tipo} onChange={setTipo} label="Filtra per tipo" />
        <CategoryFilter options={opzioniCategoria} selected={categoria} onChange={setCategoria} />
      </div>

      <div className="mt-6">
        {loading && <Loading />}
        {error && <ErrorState message={error} />}
        {!loading && !error && risultati.length === 0 && (
          <EmptyState titolo="Nessun avviso o evento" testo="Non ci sono elementi con i filtri scelti." />
        )}
        {!loading && !error && risultati.length > 0 && (
          <ul className="space-y-3">
            {risultati.map((e) => (
              <li key={e.id}>
                <EventCard event={e} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </Page>
  );
}

// Ordina: prima gli eventi ancora in corso o futuri (per data crescente),
// poi quelli gia passati (dai piu recenti).
function ordinaEventi(oggi: string) {
  return (a: CityEvent, b: CityEvent) => {
    const aPassato = a.dataFine < oggi;
    const bPassato = b.dataFine < oggi;
    if (aPassato !== bPassato) return aPassato ? 1 : -1; // i passati vanno in fondo
    if (aPassato) return a.dataInizio < b.dataInizio ? 1 : -1; // passati: dal piu recente
    return a.dataInizio < b.dataInizio ? -1 : 1; // futuri: dal piu vicino
  };
}
