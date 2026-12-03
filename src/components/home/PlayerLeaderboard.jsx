import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

export default function PlayerLeaderboard({ players = [] }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-4">
      <header className="mb-2 flex items-end justify-between gap-2">
        <div>
          <p className="team-section-label text-[9px] text-[#003399]">Ranking interno</p>
          <h2 className="mt-1 text-lg font-extrabold text-slate-900">Máximo Current Ability</h2>
        </div>
        <Link to="/players" className="inline-flex items-center gap-1 text-xs font-bold text-[#003399] hover:underline">
          Ver todos <ArrowUpRight size={13} />
        </Link>
      </header>
      <ol className="divide-y divide-slate-100">
        {players.map((p, index) => (
          <li key={p.id} className="flex items-center gap-3 py-2">
            <span className="w-4 shrink-0 text-center font-heading text-xs font-bold text-slate-400">{index + 1}</span>
            {p.photo
              ? <img src={p.photo} alt="" className="h-10 w-10 shrink-0 rounded-full bg-slate-100 object-cover" />
              : <span className="h-10 w-10 shrink-0 rounded-full bg-slate-100" />}
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-bold text-slate-900">{p.name}</p>
              <p className="truncate text-[11px] text-slate-500">{[p.club, p.position].filter(Boolean).join(" · ") || "Sin club"}</p>
            </div>
            <div className="shrink-0 text-right">
              <p className="font-heading text-lg font-extrabold leading-none tabular-nums text-[#003399]">{p.ca}</p>
              <p className="mt-0.5 text-[10px] font-semibold text-slate-400">CP {p.cp ?? "—"}</p>
            </div>
          </li>
        ))}
        {players.length === 0 && <li className="py-6 text-center text-sm text-slate-500">Sin jugadores con CA registrado.</li>}
      </ol>
    </section>
  );
}