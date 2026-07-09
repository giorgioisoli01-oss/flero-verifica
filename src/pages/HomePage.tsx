import { useMemo, useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { COMUNE } from "../config/comune";
import { SearchBar } from "../components/ui/SearchBar";
import { EventCard } from "../features/events/EventCard";
import { Loading } from "../components/ui/StateViews";
import { useEvents } from "../hooks/useEvents";
import { ServiziIcon, EventiIcon, TrasparenzaIcon, ChevronRightIcon } from "../components/ui/icons";
import type { ComponentType, SVGProps } from "react";

// Card grande di una sezione nella home.
function SezioneCard({
  to,
  titolo,
  descrizione,
  Icon,
  classeIcona,
}: {
  to: string;
  titolo: string;
  descrizione: string;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
  classeIcona: string;
}) {
  return (
    <Link
      to={to}
      className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-card transition-all hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-lg"
    >
      <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-3xl ${classeIcona}`}>
        <Icon />
      </div>
      <div className="min-w-0 flex-1">
        <h2 className="text-lg font-bold text-ink">{titolo}</h2>
        <p className="mt-0.5 text-sm text-slate-600">{descrizione}</p>
      </div>
      <ChevronRightIcon className="shrink-0 text-2xl text-slate-300 transition-colors group-hover:text-brand-600" />
    </Link>
  );
}

// Data di oggi in formato "YYYY-MM-DD".
function oggiISO(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export function HomePage() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const { data: events, loading } = useEvents();

  // La ricerca in home porta all'elenco servizi con il testo gia applicato.
  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const q = query.trim();
    navigate(q ? `/servizi?q=${encodeURIComponent(q)}` : "/servizi");
  }

  // Prossimi 3 appuntamenti (eventi/avvisi futuri o in corso).
  const prossimi = useMemo(() => {
    if (!events) return [];
    const oggi = oggiISO();
    return events
      .filter((e) => e.dataFine >= oggi)
      .sort((a, b) => (a.dataInizio < b.dataInizio ? -1 : 1))
      .slice(0, 3);
  }, [events]);

  return (
    <div className="container-app py-6">
      {/* Intestazione / benvenuto */}
      <section className="rounded-3xl bg-gradient-to-br from-brand-600 to-brand-800 p-6 text-white shadow-card sm:p-8">
        <p className="text-sm font-medium text-brand-100">Benvenuto nel portale del cittadino</p>
        <h1 className="mt-1 text-2xl font-bold sm:text-3xl">{COMUNE.nome}</h1>
        <p className="mt-2 max-w-xl text-brand-50">
          Tutte le informazioni sul tuo Comune in un unico posto: servizi e orari, avvisi ed eventi, e come
          vengono spesi i soldi pubblici. In parole semplici.
        </p>

        <form onSubmit={onSubmit} className="mt-5" role="search">
          <SearchBar
            value={query}
            onChange={setQuery}
            placeholder="Cerca un servizio: biblioteca, rifiuti, piscina..."
            label="Cerca nel portale"
          />
        </form>
      </section>

      {/* Le 3 sezioni principali */}
      <section className="mt-6 space-y-3" aria-label="Sezioni principali">
        <SezioneCard
          to="/servizi"
          titolo="Servizi e orari"
          descrizione="Isola ecologica, piscina, scuole, uffici, biblioteca."
          Icon={ServiziIcon}
          classeIcona="bg-brand-100 text-brand-700"
        />
        <SezioneCard
          to="/eventi"
          titolo="Avvisi ed eventi"
          descrizione="Comunicazioni del Comune, sagre, feste e allerte."
          Icon={EventiIcon}
          classeIcona="bg-amber-100 text-amber-800"
        />
        <SezioneCard
          to="/trasparenza"
          titolo="Dove vanno i miei soldi"
          descrizione="Entrate, spese e opere pubbliche spiegate con grafici semplici."
          Icon={TrasparenzaIcon}
          classeIcona="bg-sky-100 text-sky-700"
        />
      </section>

      {/* Prossimi appuntamenti */}
      <section className="mt-8" aria-label="Prossimi appuntamenti">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-bold text-ink">In programma</h2>
          <Link to="/eventi" className="text-sm font-semibold text-brand-700 hover:underline">
            Vedi tutti
          </Link>
        </div>
        {loading ? (
          <Loading />
        ) : prossimi.length > 0 ? (
          <ul className="space-y-3">
            {prossimi.map((e) => (
              <li key={e.id}>
                <EventCard event={e} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-slate-500">Nessun appuntamento in programma al momento.</p>
        )}
      </section>
    </div>
  );
}
