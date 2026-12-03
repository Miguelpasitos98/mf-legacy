import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const fmt = value => Number(value || 0).toLocaleString("es-ES");

export default function SeasonPanel({ totals, competitions, seasons }) {
  const items = [
    { label: "Registros de temporada", value: totals.stats },
    { label: "Competiciones", value: competitions },
    { label: "Valoraciones históricas", value: totals.valuations },
  ];
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-4">
      <header className="mb-3 flex items-end justify-between gap-2">
        <div>
          <p className="team-section-label text-[9px] text-[#003399]">Datos reales</p>
          <h2 className="mt-1 text-lg font-extrabold text-slate-900">Estadísticas y temporadas</h2>
        </div>
        <Link to="/stats" className="inline-flex items-center gap-1 text-xs font-bold text-[#003399] hover:underline">
          Abrir <ArrowUpRight size={13} />
        </Link>
      </header>
      <div className="grid grid-cols-3 gap-2">
        {items.map(item => (
          <div key={item.label} className="rounded-xl bg-slate-50 p-2 text-center">
            <p className="font-heading text-base font-extrabold leading-none tabular-nums text-slate-900">{fmt(item.value)}</p>
            <p className="mt-1 text-[9px] font-bold uppercase leading-tight tracking-wide text-slate-500">{item.label}</p>
          </div>
        ))}
      </div>
      <p className="mb-1.5 mt-4 text-[9px] font-bold uppercase tracking-[.14em] text-slate-400">Temporadas con registros</p>
      <div className="flex flex-wrap gap-1">
        {seasons.map(season => (
          <span key={season} className="rounded-md border border-slate-200 bg-white px-1.5 py-0.5 text-[11px] font-semibold tabular-nums text-slate-700">{season}</span>
        ))}
      </div>
      <p className="mt-3 border-t border-slate-100 pt-2 text-[11px] text-slate-500">
        {fmt(totals.careers)} etapas de carrera · {fmt(totals.matches)} registros de partidos por equipo
      </p>
    </section>
  );
}