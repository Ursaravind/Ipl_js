const path = require("path");
const loadCsv = require("../utility/loadCsv");
const writeOutput = require("../utility/writeOutput");

const MATCHES_PATH = path.join(__dirname, "../data/matches.csv");
const DELIVERIES_PATH = path.join(__dirname, "../data/deliveries.csv");

function computeExtraRuns2016(error, result) {
  if (error) {
    console.log(`Error loading matches: ${error}`);
    return;
  }
  const match_ids_2016 = new Set();
  for (const match of result) {
    if (match.season === 2016) {
      match_ids_2016.add(match.id);
    }
  }
  loadCsv(DELIVERIES_PATH, (deliveriesError, deliveries) => {
    if (deliveriesError) {
      console.log(`Error loading deliveries: ${deliveriesError}`);
      return;
    }
    const extraRunsPerTeam = {};
    for (const delivery of deliveries) {
      if (match_ids_2016.has(delivery.match_id)) {  // Added filter for 2016
        const team = delivery.bowling_team;
        const extraRuns = parseInt(delivery.extra_runs, 10) || 0;
        if (!extraRunsPerTeam[team]) {
          extraRunsPerTeam[team] = 0;
        }
        extraRunsPerTeam[team] += extraRuns;
      }
    }
    console.log(extraRunsPerTeam);
    writeOutput('q03_extra_runs_2016.json',extraRunsPerTeam);
  });
}

loadCsv(MATCHES_PATH, computeExtraRuns2016);