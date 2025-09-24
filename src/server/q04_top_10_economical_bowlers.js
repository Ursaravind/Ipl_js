const path = require("path");
const writeOutput = require("../utility/writeOutput");
const loadCsv = require("../utility/loadCsv");

const MATCHES_PATH = path.join(__dirname, "../data/matches.csv");
const DELIVERIES_PATH = path.join(__dirname, "../data/deliveries.csv");

function computeTop10EconomicalBowlers2015() {
  // Step 1: Load matches and filter for 2015 season
  loadCsv(MATCHES_PATH, (matchesError, matches) => {
    if (matchesError) {
      console.error(`Error loading matches: ${matchesError}`);
      return;
    }

    // Collect match IDs for 2015
    const matchIds2015 = new Set();
    for (const match of matches) {
      if (match.season === 2015) {
        matchIds2015.add(match.id);
      }
    }

    // Step 2: Load deliveries and compute economy rates
    loadCsv(DELIVERIES_PATH, (deliveriesError, deliveries) => {
      if (deliveriesError) {
        console.error(`Error loading deliveries: ${deliveriesError}`);
        return;
      }

      // Track runs and legal balls per bowler
      const bowlerStats = {};

      for (const delivery of deliveries) {
        if (matchIds2015.has(delivery.match_id)) {
          const bowler = delivery.bowler;
          const runs = parseInt(delivery.total_runs, 10) || 0;
          const isLegalDelivery = delivery.wide_runs === 0 && delivery.noball_runs === 0;

          if (!bowlerStats[bowler]) {
            bowlerStats[bowler] = { runs: 0, legalBalls: 0 };
          }

          bowlerStats[bowler].runs += runs;
          if (isLegalDelivery) {
            bowlerStats[bowler].legalBalls += 1;
          }
        }
      }

      // Step 3: Calculate economy rates and filter bowlers with >= 10 overs
      const MIN_OVERS = 10; // Minimum overs threshold
      const bowlerEconomy = [];
      for (const [bowler, stats] of Object.entries(bowlerStats)) {
        const overs = stats.legalBalls / 6; // Convert balls to overs
        if (overs >= MIN_OVERS) {
          const economy = stats.runs / overs; // Runs per over
          bowlerEconomy.push({
            bowler,
            overs: overs.toFixed(1),
            runs: stats.runs,
            economy: economy.toFixed(2)
          });
        }
      }

      // Step 4: Sort by economy rate (ascending) and get top 10
      bowlerEconomy.sort((a, b) => parseFloat(a.economy) - parseFloat(b.economy));
      const top10Bowlers = bowlerEconomy.slice(0, 10);

      // Step 5: Output results
      console.log("Top 10 Economical Bowlers in IPL 2015 (Minimum 10 Overs):");
      console.log(top10Bowlers);
      writeOutput("q04_top10_economical_bowlers_2015.json",top10Bowlers);
    });
  });
}

// Execute the function
computeTop10EconomicalBowlers2015();