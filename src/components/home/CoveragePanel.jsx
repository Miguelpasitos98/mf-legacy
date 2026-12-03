import React from "react";

const BARS = [
  { key: "withCA", label: "CA registrado", tone: "bg-[#003399]" },
  { key: "withPhoto", label: "Foto disponible", tone: "bg-emerald-500" },
  { key: "fm27", label: "CA / CP FM27", tone: "bg-amber-500" },
  { key: "candidates", label: "Candidatos de scouting", tone: "bg-violet-500" },
];

export default function CoveragePanel({ coverage, players }) {
  const total = players || 0;
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-4">
      <header className="mb-3">
        <p className="team-section-label text-[9px] text-[#003399]">Calidad del catálogo</p>
        <h2 className="mt-1 text-lg font-extrabold text-slate-900">Cobertura de datos</h2>
        <p className="text-[11px] text-slate-500">Sobre {total.toLocaleString("es-ES")} jugadores registrados</p>
      </header>
      <ul className="space-y-3">
        {BARS.map(bar => {
          const value = coverage[bar.key] || 0;
          const pct = total ? Math.min(100, Math.round((value / total) * 1000) / 10) : 0;
          return (
            <li key={bar.key}>
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-xs font-semibold text-slate-700">{bar.label}</span>
                <span className="font-heading text-xs font-bold tabular-nums text-slate-900">
                  {value.toLocaleString("es-ES")} <span className="font-semibold text-slate-400">· {pct}%</span>
                </span>
              </div>
              <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-slate-100">
                <div className={`h-full rounded-full ${bar.tone}`} style={{ width: `${pct}%` }} />
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}