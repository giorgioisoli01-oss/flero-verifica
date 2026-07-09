import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

export interface Serie {
  key: string; // nome del campo nei dati (es. "entrate")
  label: string; // etichetta leggibile (es. "Entrate")
  color: string;
}

interface TrendChartProps {
  // Ogni riga rappresenta un anno; ha una chiave "anno" + i campi delle serie.
  data: Array<Record<string, number>>;
  series: Serie[];
  // Formattazione dei valori sull'asse Y e nel tooltip.
  formatY: (n: number) => string;
  // Dominio Y opzionale (per "zoomare" su serie con piccole variazioni).
  yDomain?: [number | string, number | string];
  titoloTabella: string;
}

function TooltipContenuto({ active, payload, label, formatY }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm shadow-card">
      <p className="font-semibold text-ink">{label}</p>
      {payload.map((p: any) => (
        <p key={p.dataKey} style={{ color: p.color }}>
          {p.name}: <span className="font-medium">{formatY(Number(p.value))}</span>
        </p>
      ))}
    </div>
  );
}

// ============================================================================
// Grafico a LINEE per l'andamento negli anni (es. entrate/spese, popolazione).
// Include una tabella equivalente nascosta (sr-only) per gli screen reader.
// ============================================================================
export function TrendChart({ data, series, formatY, yDomain, titoloTabella }: TrendChartProps) {
  return (
    <div>
      <div style={{ width: "100%", height: 260 }} aria-hidden>
        <ResponsiveContainer>
          <LineChart data={data} margin={{ left: 6, right: 16, top: 8, bottom: 4 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
            <XAxis dataKey="anno" tick={{ fontSize: 12, fill: "#334155" }} />
            <YAxis
              tickFormatter={(v) => formatY(Number(v))}
              tick={{ fontSize: 12, fill: "#334155" }}
              width={64}
              domain={yDomain}
            />
            <Tooltip content={<TooltipContenuto formatY={formatY} />} />
            <Legend />
            {series.map((s) => (
              <Line
                key={s.key}
                type="monotone"
                dataKey={s.key}
                name={s.label}
                stroke={s.color}
                strokeWidth={2.5}
                dot={{ r: 3 }}
                activeDot={{ r: 5 }}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Tabella equivalente per screen reader */}
      <table className="sr-only">
        <caption>{titoloTabella}</caption>
        <thead>
          <tr>
            <th>Anno</th>
            {series.map((s) => (
              <th key={s.key}>{s.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((riga) => (
            <tr key={riga.anno}>
              <td>{riga.anno}</td>
              {series.map((s) => (
                <td key={s.key}>{formatY(Number(riga[s.key]))}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
