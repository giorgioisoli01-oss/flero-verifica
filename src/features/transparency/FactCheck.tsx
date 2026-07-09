import { useMemo, useState } from "react";
import type { Transparency } from "../../types";
import { formatEuro, formatNumero, formatPercentuale } from "../../lib/format";

// Un "fatto verificabile": un dato ufficiale contro cui confrontare un'affermazione.
interface Fact {
  id: string;
  label: string;
  valore: number;
  formato: "euro" | "numero";
  anno: number;
  fonte?: string;
}

// Fascia di accuratezza -> etichetta e colori.
function fascia(accuratezza: number) {
  if (accuratezza >= 0.9) return { label: "Accurata", classe: "text-emerald-700", barra: "bg-emerald-500" };
  if (accuratezza >= 0.7) return { label: "Abbastanza accurata", classe: "text-amber-700", barra: "bg-amber-500" };
  if (accuratezza >= 0.4) return { label: "Imprecisa", classe: "text-orange-700", barra: "bg-orange-500" };
  return { label: "Molto lontana dal dato", classe: "text-red-700", barra: "bg-red-500" };
}

// ============================================================================
// VERIFICA UN'AFFERMAZIONE
// ----------------------------------------------------------------------------
// Confronto NUMERICO e deterministico tra una cifra "dichiarata" e il dato
// ufficiale del bilancio. La percentuale e un indice di quanto la cifra si
// avvicina al vero (100% = coincide), NON un giudizio politico automatico.
// Nessuna AI, nessun verdetto su persone: solo dato ufficiale + fonte.
// ============================================================================
export function FactCheck({ t }: { t: Transparency }) {
  // Costruisce l'elenco dei dati verificabili dai dati reali gia caricati.
  const facts = useMemo<Fact[]>(() => {
    const f: Fact[] = [
      { id: "spesa-totale", label: "Spesa totale del Comune", valore: t.riepilogo.spesaTotale, formato: "euro", anno: t.anno },
      { id: "entrate-totali", label: "Entrate totali", valore: t.riepilogo.entrateTotali, formato: "euro", anno: t.anno },
      { id: "entrate-tributi", label: "Entrate da tributi (IMU, TARI, IRPEF)", valore: t.riepilogo.entrateDaTributi, formato: "euro", anno: t.anno },
    ];
    t.spesePerCategoria.forEach((s, i) =>
      f.push({ id: `spesa-cat-${i}`, label: `Spesa: ${s.categoria}`, valore: s.importo, formato: "euro", anno: t.anno })
    );
    const pirlo = t.operePubbliche.find((o) => o.id === "riqualificazione-centro-sportivo-pirlo");
    if (pirlo) f.push({ id: "opera-pirlo", label: `Costo opera: ${pirlo.nome}`, valore: pirlo.costo, formato: "euro", anno: pirlo.anno });
    f.push({ id: "popolazione", label: "Popolazione residente", valore: t.popolazione, formato: "numero", anno: 2024, fonte: "ISTAT, 31/12/2024" });
    return f;
  }, [t]);

  const [factId, setFactId] = useState(facts[0].id);
  const [input, setInput] = useState("");

  const fact = facts.find((f) => f.id === factId) ?? facts[0];

  // Affermazioni-esempio (fittizie, senza attribuzione a nessuno) per mostrare il concetto.
  const esempi = useMemo(() => {
    const istruzione = facts.find((f) => /Istruzione/i.test(f.label));
    return [
      istruzione && { testo: "«Spende 3 milioni per le scuole»", factId: istruzione.id, input: "3" },
      { testo: "«Incassa circa 4 milioni di tasse»", factId: "entrate-tributi", input: "4" },
      { testo: "«Ha 10.000 abitanti»", factId: "popolazione", input: "10000" },
    ].filter(Boolean) as { testo: string; factId: string; input: string }[];
  }, [facts]);

  // Calcolo dell'accuratezza.
  const raw = parseFloat(input.replace(",", "."));
  const hasInput = input.trim() !== "" && !isNaN(raw);
  const dichiarato = fact.formato === "euro" ? raw * 1_000_000 : raw;
  const gap = (dichiarato - fact.valore) / fact.valore; // scostamento relativo
  const accuratezza = Math.max(0, Math.min(1, 1 - Math.abs(gap)));
  const f = fascia(accuratezza);

  const valoreUfficiale = fact.formato === "euro" ? formatEuro(fact.valore) : `${formatNumero(fact.valore)} abitanti`;
  const unita = fact.formato === "euro" ? "milioni di €" : "abitanti";

  return (
    <div className="rounded-2xl border border-brand-200 bg-brand-50/40 p-4 shadow-card">
      <h2 className="flex items-center gap-2 text-base font-bold text-brand-800">Verifica un'affermazione</h2>
      <p className="mt-1 text-sm text-slate-600">
        Hai sentito una cifra su Flero? Scopri quanto e vicina al dato ufficiale del bilancio.
      </p>

      {/* Esempi rapidi */}
      <div className="mt-3 flex flex-wrap gap-2">
        {esempi.map((e) => (
          <button
            key={e.testo}
            type="button"
            onClick={() => {
              setFactId(e.factId);
              setInput(e.input);
            }}
            className="rounded-full border border-slate-300 bg-white px-3 py-1 text-xs font-medium text-slate-700 hover:border-brand-400 hover:text-brand-700"
          >
            {e.testo}
          </button>
        ))}
      </div>

      {/* Controlli */}
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor="fc-dato" className="text-xs font-semibold text-slate-600">
            Il dato di cui si parla
          </label>
          <select
            id="fc-dato"
            value={factId}
            onChange={(e) => setFactId(e.target.value)}
            className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-ink"
          >
            {facts.map((ff) => (
              <option key={ff.id} value={ff.id}>
                {ff.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="fc-valore" className="text-xs font-semibold text-slate-600">
            L'affermazione dice ({unita})
          </label>
          <input
            id="fc-valore"
            type="number"
            inputMode="decimal"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={fact.formato === "euro" ? "es. 3" : "es. 10000"}
            className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-ink"
          />
        </div>
      </div>

      {/* Risultato */}
      <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4" aria-live="polite">
        {!hasInput ? (
          <p className="text-sm text-slate-500">
            Il dato ufficiale e <span className="font-semibold text-ink">{valoreUfficiale}</span> (rendiconto {fact.anno}).
            Inserisci una cifra per confrontarla.
          </p>
        ) : (
          <div>
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-wide text-slate-400">Indice di accuratezza</p>
                <p className={`text-4xl font-black ${f.classe}`}>{Math.round(accuratezza * 100)}%</p>
                <p className={`text-sm font-semibold ${f.classe}`}>{f.label}</p>
              </div>
              <div className="text-right text-sm text-slate-600">
                <p>
                  Dato ufficiale: <span className="font-semibold text-ink">{valoreUfficiale}</span>
                </p>
                <p className="text-xs text-slate-400">rendiconto {fact.anno}{fact.fonte ? ` · ${fact.fonte}` : ""}</p>
              </div>
            </div>

            {/* Barra accuratezza */}
            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100" aria-hidden>
              <div className={`h-full rounded-full ${f.barra}`} style={{ width: `${Math.round(accuratezza * 100)}%` }} />
            </div>

            <p className="mt-3 text-sm text-slate-700">
              L'affermazione{" "}
              {Math.abs(gap) <= 0.02 ? (
                <span className="font-semibold">coincide con il dato ufficiale</span>
              ) : gap > 0 ? (
                <>
                  <span className="font-semibold">sovrastima</span> del {formatPercentuale(Math.abs(gap))}
                </>
              ) : (
                <>
                  <span className="font-semibold">sottostima</span> del {formatPercentuale(Math.abs(gap))}
                </>
              )}
              .
            </p>
          </div>
        )}
      </div>

      <p className="mt-3 text-xs text-slate-400">
        Confronto puramente numerico con il dato ufficiale del rendiconto {t.anno}. Non e un giudizio politico: una
        cifra puo essere esatta ma usata in modo fuorviante, o imprecisa in buona fede. Verifica sempre la fonte.
      </p>
    </div>
  );
}
