import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

export default function TeamLeaderboard({ teams = [] }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-4">
      <header className="mb-2 flex items-end justify-between gap-2">
        <div>
          <p className="team-section-label text-[9px] text-[#003399]">Reputación</p>
          <h2 className="mt-1 text-lg font-extrabold text-slate-900">Clubes destacados</h2>
        </div>
        <Link to="/teams" className="inline-flex items-center gap-1 text-xs font-bold text-[#003399] hover:underline">
          Ver todos <ArrowUpRight size={13} />
        </Link>
      </header>
      <ul className="divide-y divide-slate-100">
        {teams.map(team => (
          <li key={team.id} className="flex items-center gap-3 py-2">
            {team.logo
              ? <img src={team.logo} alt="" className="h-8 w-8 shrink-0 object-contain" />
              : <span className="h-8 w-8 shrink-0 rounded-lg bg-slate-100" />}
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-bold text-slate-900">{team.name}</p>
              <p className="truncate text-[11px] text-slate-500">{team.market || "Sin valor de mercado"}</p>
            </div>
            <span className="shrink-0 rounded-md bg-slate-100 px-1.5 py-0.5 font-heading text-xs font-bold tabular-nums text-slate-700">{team.reputation || "—"}</span>
          </li>
        ))}
        {teams.length === 0 && <li className="py-6 text-center text-sm text-slate-500">Todavía no hay clubes.</li>}
      </ul>
    </section>
  );
}