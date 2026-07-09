import type { RevenueItem } from "../../types";
import { BreakdownChart, type BreakdownDatum } from "./BreakdownChart";

// Grafico delle ENTRATE per fonte. Ordina dalla voce piu grande.
export function RevenueChart({ items }: { items: RevenueItem[] }) {
  const data: BreakdownDatum[] = [...items]
    .sort((a, b) => b.importo - a.importo)
    .map((i) => ({ label: i.fonte, value: i.importo }));

  return <BreakdownChart data={data} titoloTabella="Entrate del Comune per fonte" />;
}
