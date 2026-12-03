import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const STATUS = {
  review: { label: "En revisión", tone: "bg-amber-50 text-amber-700 border-amber-200" },
  running: { label: "En curso", tone: "bg-blue-50 text-[#003399] border-blue-200" },
  queued: { label: "En cola", tone: "bg-slate-100 text-slate-600 border-slate-200" },
  completed: { label: "Completado", tone: "bg-emerald-50 text-emerald-700 border-emerald-200" },
  failed: { label: "Fallido", tone: "bg-rose-50 text-rose-700 border-rose-200" },
  cancelled: { label: "Cancelado", tone: "bg-slate-100 text-slate-500 border-slate-200" },
};

export default function ImportActivity({ jobs = [] }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-4">
      <header className="mb-2 flex items-end justify-between gap-2">
        <div>
          <p className="team-section-label text-[9px] text-[#003399]">Actividad</p>
          <h2 className="mt-1 text-lg font-extrabold text-slate-900">Últimas importaciones</h2>
        </div>
        <Link to="/import-histories" className="inline-flex items-center gap-1 text-xs font-bold text-[#003399] hover:underline">
          Historial <ArrowUpRight size={13} />
        </Link>
      </header>
      <ul className="divide-y divide-slate-100">
        {jobs.map(job => {
          const status = STATUS[job.status] || STATUS.queued;
          return (
            <li key={job.id} className="flex items-center justify-between gap-3 py-2">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-slate-900">{job.player_name || "Importación"}</p>
                <p className="text-[11px] text-slate-500">
                  {job.created_date ? new Date(job.created_date).toLocaleDateString("es-ES", { day: "2-digit", month: "short", year: "numeric" }) : ""}
                </p>
              </div>
              <span className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-bold ${status.tone}`}>{status.label}</span>
            </li>
          );
        })}
        {jobs.length === 0 && <li className="py-6 text-center text-sm text-slate-500">Sin importaciones registradas.</li>}
      </ul>
    </section>
  );
}