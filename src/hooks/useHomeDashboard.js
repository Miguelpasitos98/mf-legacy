import { useEffect, useState } from "react";
import { base44 } from "@/api/base44Client";

const count = async (entity, query = {}) => {
  try { return await entity.count(query); } catch { return 0; }
};
const rows = result => (Array.isArray(result) ? result : result?.items || []);

// Resumen general del catálogo: totales, cobertura y destacados reales.
export default function useHomeDashboard() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let live = true;
    (async () => {
      try {
        const [
          players, teams, leagues, countries, trophies, managers,
          stats, valuations, careers, lineups, profiles, matches,
          withCA, withPhoto, fm27, candidates,
          topPlayersRes, topTeamsRes, seasonRes, competitionRes, jobRes,
        ] = await Promise.all([
          count(base44.entities.Player),
          count(base44.entities.Team),
          count(base44.entities.League),
          count(base44.entities.Country),
          count(base44.entities.Trophy),
          count(base44.entities.Manager),
          count(base44.entities.PlayerSeasonStats),
          count(base44.entities.PlayerHistoricalValuation),
          count(base44.entities.PlayerCareer),
          count(base44.entities.TeamLineup),
          count(base44.entities.ManagerTacticalProfile),
          count(base44.entities.TeamSeasonMatches),
          count(base44.entities.Player, { ca: { $gt: 0 } }),
          count(base44.entities.Player, { photo_url: { $exists: true, $ne: "" } }),
          count(base44.entities.Player, { fm27_ca: { $gt: 0 } }),
          count(base44.entities.Player, { manager_fit_candidate: true }),
          base44.entities.Player.filter({ ca: { $gt: 0 } }, { sort: "-ca", limit: 6 }),
          base44.entities.Team.filter({}, { sort: "-reputation", limit: 6 }),
          base44.entities.PlayerSeasonStats.list({ distinct: "season" }),
          base44.entities.PlayerSeasonStats.list({ distinct: "competition" }),
          base44.entities.ImportJob.list({ sort: "-created_date", limit: 5 }),
        ]);

        const topPlayers = rows(topPlayersRes);
        const ids = [...new Set(topPlayers.map(p => p.team_id).filter(Boolean))];
        const teamRows = ids.length ? rows(await base44.entities.Team.filter({ id: { $in: ids } })) : [];
        const teamMap = new Map(teamRows.map(t => [t.id, t.name]));

        if (!live) return;
        setData({
          totals: { players, teams, leagues, countries, trophies, managers, stats, valuations, careers, lineups, profiles, matches },
          coverage: { withCA, withPhoto, fm27, candidates },
          topPlayers: topPlayers.map(p => ({ ...p, club: teamMap.get(p.team_id) || "" })),
          topTeams: rows(topTeamsRes),
          seasons: rows(seasonRes).filter(Boolean).sort().slice(-8),
          competitions: rows(competitionRes).filter(Boolean).length,
          jobs: rows(jobRes),
        });
      } catch (e) {
        if (live) setError(e.message || "No se pudo cargar el resumen del catálogo.");
      }
    })();
    return () => { live = false; };
  }, []);

  return { data, error, loading: !data && !error };
}