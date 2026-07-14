import { useMemo, useState } from "react";
import type { Transparency } from "../../types";
import { formatEuro, formatNumero, formatPercentuale } from "../../lib/format";

// Una fonte ufficiale verificabile: etichetta + link diretto.
interface Fonte {
  label: string;
  url: string;
}

// Fonti ufficiali (link verificati). Il dettaglio per singolo tributo
// (IMU/TARI/IRPEF) non e separabile dai dati aperti: e aggregato.
const FONTE_ENTRATE: Fonte = {
  label: "Rendiconto 2021 — Open Bilanci (dati BDAP-MEF)",
  url: "https://openbilanci.it/armonizzati/bilanci/flero-comune-bs/entrate/dettaglio?year=2021&type=consuntivo",
};
const FONTE_SPESE: Fonte = {
  label: "Rendiconto 2021 — Open Bilanci (dati BDAP-MEF)",
  url: "https://openbilanci.it/armonizzati/bilanci/flero-comune-bs/spese/dettaglio?year=2021&type=consuntivo",
};
const FONTE_OPERE: Fonte = {
  label: "Programma Triennale LL.PP. — Portale Trasparenza del Comune di Flero",
  url: "https://trasparenza.comune.flero.bs.it/",
};
const FONTE_POP: Fonte = {
  label: "ISTAT (residenti al 31/12/2024) — via tuttitalia.it",
  url: "https://www.tuttitalia.it/lombardia/89-flero/statistiche/popolazione-andamento-demografico/",
};

// Un "fatto verificabile": un dato ufficiale contro cui confrontare un'affermazione.
interface Fact {
  id: string;
  label: string;
  valore: number;
  formato: "euro" | "numero";
  anno: number;
  periodo: string; // es. "rendiconto 2021", "al 31/12/2024"
  fonte: Fonte;
  // Denominatore per contestualizzare la cifra come quota (es. % della spesa totale).
  quotaSu?: { label: string; valore: number };
}

// Fascia di accuratezza -> etichetta e colori.
function fascia(accuratezza: number) {
  if (accuratezza >= 0.9) return { label: "Accurata", classe: "text-emerald-700", barra: "bg-emerald-500" };
  if (accuratezza >= 0.7) return { label: "Abbastanza accurata", classe: "text-amber-700", barra: "bg-amber-500" };
  if (accuratezza >= 0.4) return { label: "Imprecisa", classe: "text-orange-700", barra: "bg-orange-500" };
  return { label: "Molto lontana dal dato", classe: "text-red-700", barra: "bg-red-500" };
}

// Piccola "pillola" di contesto (per abitante, quota, periodo).
function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full bg-white px-2.5 py-1 text-xs font-medium text-slate-600 ring-1 ring-inset ring-slate-200">
      {children}
    </span>
  );
}

// ============================================================================
// VERIFICA UN'AFFERMAZIONE
// ----------------------------------------------------------------------------
// Confronto NUMERICO e deterministico tra una cifra "dichiarata" e il dato
// ufficiale del bilancio. La percentuale e un indice di quanto la cifra si
// avvicina al vero (100% = coincide), NON un giudizio politico automatico.
// Nessuna AI, nessun verdetto su persone: solo dato ufficiale + fonte + metodo.
// ============================================================================
export function FactCheck({ t }: { t: Transparency }) {
  const pop = t.popolazione;

  // Costruisce l'elenco dei dati verificabili dai dati reali gia caricati.
  const facts = useMemo<Fact[]>(() => {
    const f: Fact[] = [
      { id: "spesa-totale", label: "Spesa totale del Comune", valore: t.riepilogo.spesaTotale, formato: "euro", anno: t.anno, periodo: `rendiconto ${t.anno}`, fonte: FONTE_SPESE },
      { id: "entrate-totali", label: "Entrate totali", valore: t.riepilogo.entrateTotali, formato: "euro", anno: t.anno, periodo: `rendiconto ${t.anno}`, fonte: FONTE_ENTRATE },
      {
        id: "entrate-tributi",
        label: "Entrate da tributi (IMU, TARI, IRPEF)",
        valore: t.riepilogo.entrateDaTributi,
        formato: "euro",
        anno: t.anno,
        periodo: `rendiconto ${t.anno}`,
        fonte: FONTE_ENTRATE,
        quotaSu: { label: "delle entrate totali", valore: t.riepilogo.entrateTotali },
      },
    ];
    t.spesePerCategoria.forEach((s, i) =>
      f.push({
        id: `spesa-cat-${i}`,
        label: `Spesa: ${s.categoria}`,
        valore: s.importo,
        formato: "euro",
        anno: t.anno,
        periodo: `rendiconto ${t.anno}`,
        fonte: FONTE_SPESE,
        quotaSu: { label: "della spesa totale", valore: t.riepilogo.spesaTotale },
      })
    );
    const pirlo = t.operePubbliche.find((o) => o.id === "riqualificazione-centro-sportivo-pirlo");
    if (pirlo)
      f.push({
        id: "opera-pirlo",
        label: `Costo opera: ${pirlo.nome}`,
        valore: pirlo.costo,
        formato: "euro",
        anno: pirlo.anno,
        periodo: "previsione 2026–2027",
        fonte: FONTE_OPERE,
      });
    f.push({ id: "popolazione", label: "Popolazione residente", valore: t.popolazione, formato: "numero", anno: 2024, periodo: "al 31/12/2024", fonte: FONTE_POP });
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

  const isEuro = fact.formato === "euro";
  const unita = isEuro ? "milioni di €" : "abitanti";

  // --- Contestualizzazione del dato ufficiale (denominatori) ---------------
  const valoreUfficiale = isEuro ? formatEuro(fact.valore) : `${formatNumero(fact.valore)} abitanti`;
  const perAbitante = isEuro ? fact.valore / pop : null; // euro pro capite
  const quotaPct = fact.quotaSu ? fact.valore / fact.quotaSu.valore : null;

  // --- Scostamento in termini tangibili (euro / per abitante) --------------
  const diffAssoluta = Math.abs(dichiarato - fact.valore);
  const diffPerAbitante = isEuro ? diffAssoluta / pop : null;

  const formattaValore = (v: number) => (isEuro ? formatEuro(v) : `${formatNumero(v)} ab.`);

  return (
    <div className="rounded-2xl border border-brand-200 bg-brand-50/40 p-4 shadow-card">
      <h2 className="flex items-center gap-2 text-base font-bold text-brand-800">Verifica un'affermazione</h2>
      <p className="mt-1 text-sm text-slate-600">
        Hai sentito una cifra su Flero? Confrontala con il dato ufficiale del Comune — con la fonte per
        controllare di persona.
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
            placeholder={isEuro ? "es. 3" : "es. 10000"}
            className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-ink"
          />
        </div>
      </div>

      {/* Il DATO UFFICIALE, sempre visibile: valore + contesto + fonte cliccabile */}
      <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4">
        <p className="text-xs uppercase tracking-wide text-slate-400">Dato ufficiale</p>
        <p className="mt-0.5 text-2xl font-black text-ink">{valoreUfficiale}</p>
        <div className="mt-2 flex flex-wrap gap-2">
          <Chip>{fact.periodo}</Chip>
          {perAbitante !== null && <Chip>≈ {formatEuro(Math.round(perAbitante))} per abitante</Chip>}
          {quotaPct !== null && fact.quotaSu && (
            <Chip>
              {formatPercentuale(quotaPct)} {fact.quotaSu.label}
            </Chip>
          )}
        </div>
        <p className="mt-3 text-xs text-slate-500">
          Fonte:{" "}
          <a className="font-medium text-brand-700 underline" href={fact.fonte.url} target="_blank" rel="noreferrer">
            {fact.fonte.label}
          </a>
        </p>
      </div>

      {/* Confronto: appare solo quando c'e una cifra da verificare */}
      <div className="mt-3" aria-live="polite">
        {!hasInput ? (
          <p className="rounded-xl border border-dashed border-slate-300 bg-white/60 p-3 text-sm text-slate-500">
            Inserisci una cifra qui sopra per confrontarla con questo dato.
          </p>
        ) : (
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-wide text-slate-400">Indice di accuratezza</p>
                <p className={`text-4xl font-black ${f.classe}`}>{Math.round(accuratezza * 100)}%</p>
                <p className={`text-sm font-semibold ${f.classe}`}>{f.label}</p>
              </div>
              <div className="text-right text-sm text-slate-600">
                <p>
                  Affermazione: <span className="font-semibold text-ink">{formattaValore(dichiarato)}</span>
                </p>
                <p className="text-xs text-slate-400">contro {valoreUfficiale} ufficiali</p>
              </div>
            </div>

            {/* Barra accuratezza */}
            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100" aria-hidden>
              <div className={`h-full rounded-full ${f.barra}`} style={{ width: `${Math.round(accuratezza * 100)}%` }} />
            </div>

            {/* Scostamento, in parole e in termini tangibili */}
            <p className="mt-3 text-sm text-slate-700">
              L'affermazione{" "}
              {Math.abs(gap) <= 0.02 ? (
                <span className="font-semibold">coincide con il dato ufficiale</span>
              ) : (
                <>
                  <span className="font-semibold">{gap > 0 ? "sovrastima" : "sottostima"}</span> di{" "}
                  <span className="font-semibold">{formattaValore(diffAssoluta)}</span> ({formatPercentuale(Math.abs(gap))})
                  {diffPerAbitante !== null && <> — pari a {formatEuro(Math.round(diffPerAbitante))} per abitante</>}
                </>
              )}
              .
            </p>

            {/* Retrobottega: come e stato calcolato l'indice (metodo trasparente) */}
            <details className="mt-3 rounded-lg border border-slate-200 bg-slate-50 text-sm">
              <summary className="cursor-pointer select-none px-3 py-2 font-medium text-slate-700">
                Come abbiamo calcolato questo indice
              </summary>
              <div className="border-t border-slate-200 px-3 py-3 text-slate-600">
                <dl className="space-y-1.5">
                  <div className="flex justify-between gap-4">
                    <dt>Cifra dell'affermazione</dt>
                    <dd className="font-medium text-ink">{formattaValore(dichiarato)}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt>Dato ufficiale ({fact.periodo})</dt>
                    <dd className="font-medium text-ink">{valoreUfficiale}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt>Differenza</dt>
                    <dd className="font-medium text-ink">
                      {gap >= 0 ? "+" : "−"}
                      {formattaValore(diffAssoluta)} ({formatPercentuale(Math.abs(gap))})
                    </dd>
                  </div>
                </dl>
                <p className="mt-3 rounded-md bg-white px-3 py-2 font-mono text-xs text-slate-500 ring-1 ring-inset ring-slate-200">
                  indice = max(0; 1 − |affermazione − ufficiale| ÷ ufficiale)
                </p>
                <p className="mt-2 text-xs text-slate-500">
                  L'indice misura solo <strong>quanto la cifra si avvicina al numero ufficiale</strong>: 100% = identici,
                  0% = distante almeno quanto il dato stesso. Non e un giudizio sul merito.
                </p>
              </div>
            </details>
          </div>
        )}
      </div>

      <p className="mt-3 text-xs text-slate-400">
        Confronto puramente numerico con i dati ufficiali (rendiconto {t.anno}, ISTAT, atti del Comune), sempre citati e
        collegati qui sopra. Non e un giudizio politico: una cifra puo essere esatta ma usata in modo fuorviante, o
        imprecisa in buona fede. E il periodo conta — un numero vero per un anno puo non esserlo per un altro.
      </p>
    </div>
  );
}
