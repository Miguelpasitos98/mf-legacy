import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const TONES = {
  blue: "bg-blue-50 text-[#003399]",
  green: "bg-emerald-50 text-emerald-700",
  amber: "bg-amber-50 text-amber-700",
  violet: "bg-violet-50 text-violet-700",
  rose: "bg-rose-50 text-rose-700",
  slate: "bg-slate-100 text-slate-700",
};

export default function MetricCard({ icon: Icon, value, label, hint, to, tone = "blue" }) {
  return (
    <Link to={to} className="group rounded-2xl border border-slate-200 bg-white p-3 transition-colors hover:border-[#003399]/30 hover:bg-blue-50/30">
      <div className="flex items-start justify-between">
        <span className={`flex h-9 w-9 items-center justify-center rounded-xl ${TONES[tone] || TONES.blue}`}>
          <Icon size={18} strokeWidth={1.8} />
        </span>
        <ArrowUpRight size={15} className="text-slate-300 transition-colors group-hover:text-[#003399]" />
      </div>
      <p className="mt-3 font-heading text-2xl font-extrabold leading-none tabular-nums text-slate-900">{value}</p>
      <p className="mt-1 text-[10px] font-bold uppercase tracking-[.14em] text-slate-500">{label}</p>
      {hint && <p className="mt-1 text-[11px] text-slate-400">{hint}</p>}
    </Link>
  );
}