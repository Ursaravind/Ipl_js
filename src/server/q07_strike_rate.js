const path = require("path");
const writeOutput = require("../utility/writeOutput");
const loadCsv = require("../utility/loadCsv");

const MATCHES_PATH = path.join(__dirname, "../data/matches.csv");
const DELIVERIES_PATH = path.join(__dirname, "../data/deliveries.csv");

function computeBatsmanStrikeRatePerSeason() {
  loadCsv(MATCHES_PATH, (matchesError, matches) => {
    if (matchesError) {
      console.log(`Error loading matches CSV: ${matchesError}`);
      return;
    }

    // Map season to match IDs
    const seasonToMatchIds = {};
    for (const match of matches) {
      const season = match.season;
      const matchId = match.id;
      if (!season || !matchId || match.result === "no result") continue;

      if (!seasonToMatchIds[season]) {
        seasonToMatchIds[season] = new Set();
      }
      seasonToMatchIds[season].add(matchId);
    }

    loadCsv(DELIVERIES_PATH, (deliveriesError, deliveries) => {
      if (deliveriesError) {
        console.log(`Error loading deliveries CSV: ${deliveriesError}`);
        return;
      }

      const batsmanStats = {};

      for (const delivery of deliveries) {
        const matchId = delivery.match_id;
        const batsman = delivery.batsman;
        const runs = parseInt(delivery.batsman_runs || "0", 10);
        const wideRuns = parseInt(delivery.wide_runs || "0", 10);
        const noBallRuns = parseInt(delivery.noball_runs || "0", 10);
        const isLegalDelivery = wideRuns === 0 && noBallRuns === 0;

        // Find season for this match
        let season = null;
        for (const [s, matchIds] of Object.entries(seasonToMatchIds)) {
          if (matchIds.has(matchId)) {
            season = s;
            break;
          }
        }
        if (!season) continue;

        // Initialize stats
        if (!batsmanStats[season]) {
          batsmanStats[season] = {};
        }
        if (!batsmanStats[season][batsman]) {
          batsmanStats[season][batsman] = { runs: 0, balls: 0 };
        }

        batsmanStats[season][batsman].runs += runs;
        if (isLegalDelivery) {
          batsmanStats[season][batsman].balls += 1;
        }
      }

      // Compute strike rates
      const strikeRatePerSeason = {};
      for (const [season, batsmen] of Object.entries(batsmanStats)) {
        strikeRatePerSeason[season] = {};
        for (const [batsman, stats] of Object.entries(batsmen)) {
          const { runs, balls } = stats;
          const strikeRate = balls > 0 ? ((runs / balls) * 100).toFixed(2) : "0.00";
          strikeRatePerSeason[season][batsman] = parseFloat(strikeRate);
        }
      }

      writeOutput("batsmanStrikeRatePerSeason.json", strikeRatePerSeason);
    });
  });
}

computeBatsmanStrikeRatePerSeason();
