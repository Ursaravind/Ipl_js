const path = require("path");
const writeOutput = require("../utility/writeOutput");
const loadCsv = require("../utility/loadCsv");

const DELIVERIES_PATH = path.join(__dirname, "../data/deliveries.csv");

function findBestEconomyInSuperOvers() {
  loadCsv(DELIVERIES_PATH, (deliveriesErr, deliveries) => {
    if (deliveriesErr) {
      throw new Error(deliveriesErr);
    }

    const bowlerStats = {};

    for (const delivery of deliveries) {
      if (delivery.is_super_over !== 1) continue;

      const bowler = delivery.bowler;
      const totalRuns = parseInt(delivery.total_runs || 0, 10);
      const wideRuns = parseInt(delivery.wide_runs || 0, 10);
      const noBallRuns = parseInt(delivery.noball_runs || 0, 10);
      const isLegalDelivery = wideRuns === 0 && noBallRuns === 0;

      if (!bowlerStats[bowler]) {
        bowlerStats[bowler] = { runs: 0, balls: 0 };
      }

      bowlerStats[bowler].runs += totalRuns;
      if (isLegalDelivery) {
        bowlerStats[bowler].balls += 1;
      }
    }

    let bestBowler = null;
    let bestEconomy = Infinity;

    for (const [bowler, stats] of Object.entries(bowlerStats)) {
      const { runs, balls } = stats;
      const overs = balls / 6;
      if (overs === 0) continue;

      const economy = runs / overs;
      if (economy < bestEconomy) {
        bestEconomy = economy;
        bestBowler = bowler;
      }
    }

    const result = bestBowler
      ? { bowler: bestBowler, economy: parseFloat(bestEconomy.toFixed(2)) }
      : { message: "No super over data found." };

    writeOutput("bestEconomyInSuperOvers.json", result);
  });
}

findBestEconomyInSuperOvers();
