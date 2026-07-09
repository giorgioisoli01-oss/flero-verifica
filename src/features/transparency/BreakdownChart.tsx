import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Cell, Tooltip } from "recharts";
import { formatEuro, formatEuroCompatto, formatPercentuale } from "../../lib/format";

export interface BreakdownDatum {
  label: string;
  value: number;
}

// Palette con buon contrasto, pensata per essere distinguibile.
const COLORI = ["#0f8650", "#0b62b7", "#a15c00", "#7c3aed", "#0891b2", "#be185d", "#4d7c0f", "#b45309"];

// Tooltip personalizzato: mostra euro e percentuale sul totale.
function TooltipContenuto({ active, payload, totale }: any) {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload as BreakdownDatum;
  return (
    <div className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm shadow-card">
      <p className="font-semibold text-ink">{d.label}</p>
      <p className="text-slate-600">
        {formatEuro(d.value)} - {formatPercentuale(d.value / totale)}
      </p>
    </div>
  );
}

// ============================================================================
// Grafico a barre ORIZZONTALI: il piu leggibile per confrontare voci di spesa
// o di entrata anche per chi non e esperto. Include una tabella equivalente
// nascosta (sr-only) per l'accessibilita agli screen reader.
// ============================================================================
export function BreakdownChart({
  data,
  titoloTabella,
}: {
  data: BreakdownDatum[];
  titoloTabella: string;
}) {
  const totale = data.reduce((s, d) => s + d.value, 0);
  // Altezza proporzionale al numero di voci (barre leggibili e ben spaziate).
  const altezza = Math.max(180, data.length * 46);

  return (
    <div>
      <div style={{ width: "100%", height: altezza }} aria-hidden>
        <ResponsiveContainer>
          <BarChart data={data} layout="vertical" margin={{ left: 8, right: 16, top: 4, bottom: 4 }}>
            <XAxis type="number" tickFormatter={(v) => formatEuroCompatto(Number(v))} tick={{ fontSize: 12 }} />
            <YAxis
              type="category"
              dataKey="label"
              width={140}
              tick={{ fontSize: 12, fill: "#334155" }}
              interval={0}
            />
            <Tooltip content={<TooltipContenuto totale={totale} />} cursor={{ fill: "rgba(15,23,42,.04)" }} />
            <Bar dataKey="value" radius={[0, 6, 6, 0]}>
              {data.map((_, i) => (
                <Cell key={i} fill={COLORI[i % COLORI.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Tabella equivalente per screen reader (non visibile) */}
      <table className="sr-only">
        <caption>{titoloTabella}</caption>
        <thead>
          <tr>
            <th>Voce</th>
            <th>Importo</th>
            <th>Percentuale</th>
          </tr>
        </thead>
        <tbody>
          {data.map((d) => (
            <tr key={d.label}>
              <td>{d.label}</td>
              <td>{formatEuro(d.value)}</td>
              <td>{formatPercentuale(d.value / totale)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
