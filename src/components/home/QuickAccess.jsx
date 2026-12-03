import React from "react";
import { Link } from "react-router-dom";
import { Users, Shield, BarChart3, Trophy, UserRoundCog, ClipboardList, Database, Target } from "lucide-react";

const LINKS = [
  { label: "Jugadores", hint: "Fichas y atributos", to: "/players", icon: Users },
  { label: "Equipos", hint: "Clubes y estadios", to: "/teams", icon: Shield },
  { label: "Stats", hint: "Rendimiento real", to: "/stats", icon: BarChart3 },
  { label: "Trofeos", hint: "Palmarés", to: "/trophies", icon: Trophy },
  { label: "Entrenadores", hint: "ADN táctico", to: "/managers", icon: UserRoundCog },
  { label: "Plantillas", hint: "Onces y táctica", to: "/squads", icon: ClipboardList },
  { label: "Manager Fit", hint: "Scouting", to: "/manager-fit", icon: Target },
  { label: "Importar", hint: "Studio", to: "/import-center", icon: Database },
];

export default function QuickAccess() {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-4">
      <header className="mb-3">
        <p className="team-section-label text-[9px] text-[#003399]">Navegación</p>
        <h2 className="mt-1 text-lg font-extrabold text-slate-900">Accesos rápidos</h2>
      </header>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 xl:grid-cols-8">
        {LINKS.map(({ label, hint, to, icon: Icon }) => (
          <Link key={to} to={to} className="flex items-center gap-2 rounded-xl border border-slate-200 px-2.5 py-2 transition-colors hover:border-[#003399]/30 hover:bg-blue-50/40">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#003399]"><Icon size={16} strokeWidth={1.8} /></span>
            <span className="min-w-0">
              <span className="block truncate text-xs font-bold text-slate-900">{label}</span>
              <span className="block truncate text-[10px] text-slate-500">{hint}</span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}