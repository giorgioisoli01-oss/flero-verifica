import { useMemo, useState } from "react";
import { Page } from "../../components/layout/Page";
import { Card } from "../../components/ui/Card";
import { Badge } from "../../components/ui/Badge";
import { CategoryFilter, type FilterOption } from "../../components/ui/CategoryFilter";
import { Loading, ErrorState, EmptyState } from "../../components/ui/StateViews";
import { InfoIcon } from "../../components/ui/icons";
import { SpendingChart } from "./SpendingChart";
import { RevenueChart } from "./RevenueChart";
import { PublicWorkCard } from "./PublicWorkCard";
import { TrendChart } from "./TrendChart";
import { BenchmarkChart } from "./BenchmarkChart";
import { FactCheck } from "./FactCheck";
import { useTransparency } from "../../hooks/useTransparency";
import { useHistory } from "../../hooks/useHistory";
import { useBenchmark } from "../../hooks/useBenchmark";
import { PUBLIC_WORK_STATUSES } from "../../lib/labels";
import { formatEuro, formatEuroCompatto, formatNumero, formatPercentuale } from "../../lib/format";
import type { PublicWorkStatus } from "../../types";

// Piccola "scheda numero" per il riepilogo in cima alla pagina.
function StatCard({ etichetta, valore, nota }: { etichetta: string; valore: string; nota?: string }) {
  return (
    <Card className="text-center">
      <p className="text-xs font-medium uppercase tracking-wide text-slate-500">{etichetta}</p>
      <p className="mt-1 text-xl font-bold text-ink sm:text-2xl">{valore}</p>
      {nota && <p className="mt-0.5 text-xs text-slate-400">{nota}</p>}
    </Card>
  );
}

// Sezione TRASPARENZA: "Dove vanno i miei soldi".
export function TransparencyPage() {
  const { data: t, loading, error } = useTransparency();
  const { data: history } = useHistory();
  const { data: benchmark } = useBenchmark();
  const [stato, setStato] = useState<string | null>(null);

  // Filtro delle opere pubbliche per stato (progettata / in corso / completata).
  const opzioniStato: FilterOption[] = useMemo(() => {
    if (!t) return [];
    return (Object.keys(PUBLIC_WORK_STATUSES) as PublicWorkStatus[])
      .map((key) => ({
        value: key,
        label: PUBLIC_WORK_STATUSES[key].label,
        count: t.operePubbliche.filter((o) => o.stato === key).length,
      }))
      .filter((o) => o.count > 0);
  }, [t]);

  const opere = useMemo(() => {
    if (!t) return [];
    return [...t.operePubbliche]
      .filter((o) => !stato || o.stato === stato)
      .sort((a, b) => b.costo - a.costo);
  }, [t, stato]);

  return (
    <Page
      titolo="Dove vanno i miei soldi"
      descrizione="Le entrate e le spese del Comune spiegate in modo semplice, e gli investimenti sul territorio."
    >
      {loading && <Loading />}
      {error && <ErrorState message={error} />}

      {!loading && !error && t && (
        <div className="space-y-6">
          {/* Avviso: dati illustrativi */}
          {t.fonte && (
            <div className="flex items-start gap-3 rounded-2xl border border-info/20 bg-sky-50 p-4 text-sm text-slate-700">
              <InfoIcon className="mt-0.5 shrink-0 text-lg text-info" />
              <p>{t.fonte}</p>
            </div>
          )}

          {/* Verifica un'affermazione (fact-check numerico) */}
          <FactCheck t={t} />

          {/* Riepilogo numeri chiave */}
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            <StatCard etichetta={`Spesa totale ${t.anno}`} valore={formatEuro(t.riepilogo.spesaTotale)} />
            <StatCard etichetta="Entrate totali" valore={formatEuro(t.riepilogo.entrateTotali)} />
            <StatCard
              etichetta="Entrate da tributi"
              valore={formatEuro(t.riepilogo.entrateDaTributi)}
              nota={`${formatPercentuale(t.riepilogo.entrateDaTributi / t.riepilogo.entrateTotali)} delle entrate`}
            />
            <StatCard
              etichetta="Spesa per abitante"
              valore={formatEuro(Math.round(t.riepilogo.spesaTotale / t.popolazione))}
              nota={`${formatNumero(t.popolazione)} abitanti`}
            />
          </div>

          {/* Andamento negli ultimi anni */}
          {history && (
            <Card>
              <h2 className="text-base font-bold">Andamento negli ultimi anni</h2>
              <p className="mt-1 text-sm text-slate-600">
                Come sono cambiati nel tempo il bilancio del Comune e la popolazione residente.
              </p>

              <h3 className="mt-4 text-sm font-semibold text-slate-700">Entrate e spese (rendiconto)</h3>
              <div className="mt-2">
                <TrendChart
                  data={history.bilancio as unknown as Array<Record<string, number>>}
                  series={[
                    { key: "entrate", label: "Entrate", color: "#0b62b7" },
                    { key: "spese", label: "Spese", color: "#b42318" },
                  ]}
                  formatY={formatEuroCompatto}
                  titoloTabella="Entrate e spese del Comune per anno"
                />
              </div>

              <h3 className="mt-6 text-sm font-semibold text-slate-700">
                Popolazione residente (al 31 dicembre)
              </h3>
              <div className="mt-2">
                <TrendChart
                  data={history.popolazione.map((p) => ({ anno: p.anno, abitanti: p.valore }))}
                  series={[{ key: "abitanti", label: "Abitanti", color: "#0f8650" }]}
                  formatY={formatNumero}
                  yDomain={[8200, 9000]}
                  titoloTabella="Popolazione residente di Flero per anno"
                />
              </div>

              {history.fonte && <p className="mt-4 text-xs text-slate-400">{history.fonte}</p>}
            </Card>
          )}

          {/* Confronto con comuni simili */}
          {benchmark && (
            <Card>
              <h2 className="text-base font-bold">Flero rispetto ai comuni simili</h2>
              <p className="mt-1 text-sm text-slate-600">
                {benchmark.metrica} nel {benchmark.anno}: confronto con altri comuni della provincia di
                Brescia di dimensione simile.
              </p>
              <div className="mt-4">
                <BenchmarkChart benchmark={benchmark} />
              </div>
              {benchmark.fonte && <p className="mt-3 text-xs text-slate-400">{benchmark.fonte}</p>}
            </Card>
          )}

          {/* Grafico spese */}
          <Card>
            <h2 className="text-base font-bold">Come vengono spesi i soldi</h2>
            <p className="mt-1 text-sm text-slate-600">
              Ripartizione della spesa del Comune per settore. Passa il dito o il mouse su una barra per i dettagli.
            </p>
            <div className="mt-4">
              <SpendingChart items={t.spesePerCategoria} />
            </div>
          </Card>

          {/* Grafico entrate */}
          <Card>
            <h2 className="text-base font-bold">Da dove arrivano i soldi</h2>
            <p className="mt-1 text-sm text-slate-600">
              Le principali fonti di entrata: tasse locali, trasferimenti dello Stato e altre voci.
            </p>
            <div className="mt-4">
              <RevenueChart items={t.entratePerFonte} />
            </div>
          </Card>

          {/* Opere pubbliche */}
          <div>
            <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base font-bold">Opere pubbliche e investimenti</h2>
              <Badge>{opere.length} voci</Badge>
            </div>
            <p className="mb-3 text-sm text-slate-600">
              Lavori dal Programma Triennale del Comune e investimenti PNRR sul territorio. Fonti: Comune di Flero,
              OpenPNRR.
            </p>
            <CategoryFilter
              options={opzioniStato}
              selected={stato}
              onChange={setStato}
              label="Filtra per stato"
            />
            <div className="mt-4">
              {opere.length === 0 ? (
                <EmptyState titolo="Nessuna opera" testo="Non ci sono opere con lo stato selezionato." />
              ) : (
                <div className="grid gap-3 sm:grid-cols-2">
                  {opere.map((o) => (
                    <PublicWorkCard key={o.id} work={o} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </Page>
  );
}
