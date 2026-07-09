import type { SpendingItem } from "../../types";
import { BreakdownChart, type BreakdownDatum } from "./BreakdownChart";

// Grafico delle SPESE per categoria. Ordina dalla voce piu grande.
export function SpendingChart({ items }: { items: SpendingItem[] }) {
  const data: BreakdownDatum[] = [...items]
    .sort((a, b) => b.importo - a.importo)
    .map((i) => ({ label: i.categoria, value: i.importo }));

  return <BreakdownChart data={data} titoloTabella="Spese del Comune per categoria" />;
}
