import React from "react";
import { Users, Shield, Trophy, Flag, Globe2, UserRoundCog } from "lucide-react";
import useHomeDashboard from "@/hooks/useHomeDashboard";
import HomeHero from "@/components/home/HomeHero";
import MetricCard from "@/components/home/MetricCard";
import PlayerLeaderboard from "@/components/home/PlayerLeaderboard";
import TeamLeaderboard from "@/components/home/TeamLeaderboard";
import CoveragePanel from "@/components/home/CoveragePanel";
import SeasonPanel from "@/components/home/SeasonPanel";
import QuickAccess from "@/components/home/QuickAccess";
import ImportActivity from "@/components/home/ImportActivity";

const fmt = value => Number(value || 0).toLocaleString("es-ES");

function DashboardSkeleton() {
  return (
    <div className="mx-auto max-w-[1650px] animate-pulse space-y-3 px-3 py-3 md:px-5">
      <div className="h-56 rounded-2xl bg-slate-200" />
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6">
        {Array.from({ length: 6 }, (_, i) => <div key={i} className="h-24 rounded-2xl bg-slate-100" />)}
      </div>
      <div className="grid gap-3 xl:grid-cols-3">
        <div className="h-72 rounded-2xl bg-slate-100 xl:col-span-2" />
        <div className="h-72 rounded-2xl bg-slate-100" />
      </div>
    </div>
  );
}

export default function Home() {
  const { data, loading, error } = useHomeDashboard();

  if (loading) return <DashboardSkeleton />;
  if (error) {
    return (
      <div className="mx-auto max-w-[1650px] px-3 py-3 md:px-5">
        <p role="alert" className="rounded-xl bg-red-50 p-4 text-sm text-red-700">{error}</p>
      </div>
    );
  }

  const { totals, coverage, topPlayers, topTeams, seasons, competitions, jobs } = data;
  const metrics = [
    { icon: Users, value: fmt(totals.players), label: "Jugadores", hint: `${fmt(coverage.withCA)} con CA`, to: "/players", tone: "blue" },
    { icon: Shield, value: fmt(totals.teams), label: "Clubes", hint: `${fmt(totals.leagues)} ligas`, to: "/teams", tone: "green" },
    { icon: Globe2, value: fmt(totals.countries), label: "Países", hint: "Catálogo geográfico", to: "/countries", tone: "slate" },
    { icon: Trophy, value: fmt(totals.trophies), label: "Trofeos", hint: "Palmarés histórico", to: "/trophies", tone: "amber" },
    { icon: UserRoundCog, value: fmt(totals.managers), label: "Entrenadores", hint: `${fmt(totals.profiles)} ADN táctico`, to: "/managers", tone: "violet" },
    { icon: Flag, value: fmt(totals.lineups), label: "Onces guardados", hint: "Plantillas y táctica", to: "/squads", tone: "rose" },
  ];

  return (
    <div className="mx-auto max-w-[1650px] px-3 py-3 md:px-5">
      <HomeHero totals={totals} />

      <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6">
        {metrics.map(metric => <MetricCard key={metric.label} {...metric} />)}
      </div>

      <div className="mt-3 grid gap-3 xl:grid-cols-3">
        <div className="xl:col-span-2"><PlayerLeaderboard players={topPlayers} /></div>
        <CoveragePanel coverage={coverage} players={totals.players} />
      </div>

      <div className="mt-3 grid gap-3 lg:grid-cols-3">
        <TeamLeaderboard teams={topTeams} />
        <SeasonPanel totals={totals} competitions={competitions} seasons={seasons} />
        <ImportActivity jobs={jobs} />
      </div>

      <div className="mt-3"><QuickAccess /></div>
    </div>
  );
}