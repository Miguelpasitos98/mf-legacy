import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const fmt = value => Number(value || 0).toLocaleString("es-ES");

export default function HomeHero({ totals }) {
  const stats = [
    { label: "Jugadores", value: totals.players },
    { label: "Clubes", value: totals.teams },
    { label: "Registros de estadísticas", value: totals.stats },
    { label: "Trofeos", value: totals.trophies },
  ];
  return (
    <section className="relative overflow-hidden rounded-2xl bg-[#003399] px-5 py-6 text-white md:px-8 md:py-7">
      <div className="pointer-events-none absolute inset-0 opacity-[0.16]" style={{ backgroundImage: "radial-gradient(circle at 84% 12%, #ffffff 0%, transparent 46%)" }} />
      <div className="relative">
        <p className="team-section-label text-[9px] text-blue-200">MF LEGACY · Panel general</p>
        <h1 className="team-display-title mt-1.5 text-4xl md:text-5xl">Tu legado, de un vistazo</h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-blue-100">
          Todo lo que llevas construido: jugadores, clubes, competiciones, trofeos y estadísticas reales, con su cobertura de datos y el trabajo pendiente en un solo lugar.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Link to="/players" className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3.5 py-2 text-xs font-bold text-[#003399] transition-colors hover:bg-blue-50">
            Explorar jugadores <ArrowRight size={14} />
          </Link>
          <Link to="/stats" className="inline-flex items-center gap-1.5 rounded-lg border border-white/30 px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-white/10">
            Estadísticas
          </Link>
          <Link to="/import-center" className="inline-flex items-center gap-1.5 rounded-lg border border-white/30 px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-white/10">
            Importar datos
          </Link>
        </div>
        <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-white/15 pt-4 sm:grid-cols-4">
          {stats.map(stat => (
            <div key={stat.label}>
              <dt className="text-[9px] font-bold uppercase tracking-[.16em] text-blue-200">{stat.label}</dt>
              <dd className="font-heading text-2xl font-extrabold leading-tight tabular-nums">{fmt(stat.value)}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}