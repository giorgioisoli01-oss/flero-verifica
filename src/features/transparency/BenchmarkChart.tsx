import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Cell,
  Tooltip,
  ReferenceLine,
} from "recharts";
import type { Benchmark } from "../../types";
import { formatEuro, formatEuroCompatto, formatNumero } from "../../lib/format";

const COLORE_RIFERIMENTO = "#0f8650"; // Flero (verde brand)
const COLORE_ALTRI = "#94a3b8"; // altri comuni (grigio)

function TooltipContenuto({ active, payload }: any) {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm shadow-card">
      <p className="font-semibold text-ink">{d.nome}</p>
      <p className="text-slate-600">{formatEuro(d.spesaPerAbitante)} per abitante</p>
      <p className="text-xs text-slate-400">{formatNumero(d.popolazione)} abitanti</p>
    </div>
  );
}

// ============================================================================
// Confronto della spesa per abitante tra comuni simili. Barre orizzontali,
// il comune di riferimento (Flero) evidenziato, con la linea della media.
// Include una tabella equivalente nascosta (sr-only) per gli screen reader.
// ============================================================================
export function BenchmarkChart({ benchmark }: { benchmark: Benchmark }) {
  // Ordina dal valore piu basso al piu alto (lettura tipo classifica).
  const data = [...benchmark.comuni].sort((a, b) => a.spesaPerAbitante - b.spesaPerAbitante);

  const media = Math.round(
    data.reduce((s, c) => s + c.spesaPerAbitante, 0) / (data.length || 1)
  );

  const altezza = Math.max(200, data.length * 46);

  return (
    <div>
      <div style={{ width: "100%", height: altezza }} aria-hidden>
        <ResponsiveContainer>
          <BarChart data={data} layout="vertical" margin={{ left: 8, right: 20, top: 8, bottom: 4 }}>
            <XAxis
              type="number"
              tickFormatter={(v) => formatEuroCompatto(Number(v))}
              tick={{ fontSize: 12 }}
            />
            <YAxis
              type="category"
              dataKey="nome"
              width={112}
              tick={{ fontSize: 12, fill: "#334155" }}
              interval={0}
            />
            <Tooltip content={<TooltipContenuto />} cursor={{ fill: "rgba(15,23,42,.04)" }} />
            <ReferenceLine
              x={media}
              stroke="#0f172a"
              strokeDasharray="4 4"
              label={{ value: `media ${formatEuro(media)}`, position: "top", fontSize: 11, fill: "#0f172a" }}
            />
            <Bar dataKey="spesaPerAbitante" radius={[0, 6, 6, 0]}>
              {data.map((c) => (
                <Cell key={c.nome} fill={c.isRiferimento ? COLORE_RIFERIMENTO : COLORE_ALTRI} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Tabella equivalente per screen reader */}
      <table className="sr-only">
        <caption>Spesa per abitante dei comuni a confronto (rendiconto {benchmark.anno})</caption>
        <thead>
          <tr>
            <th>Comune</th>
            <th>Spesa per abitante</th>
            <th>Abitanti</th>
          </tr>
        </thead>
        <tbody>
          {data.map((c) => (
            <tr key={c.nome}>
              <td>{c.nome}</td>
              <td>{formatEuro(c.spesaPerAbitante)}</td>
              <td>{formatNumero(c.popolazione)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
