const path = require("path");
const loadCsv = require("../utility/loadCsv");
const writeOutput = require("../utility/writeOutput");

const MATCHES_PATH = path.join(__dirname, "../data/matches.csv");

function computeMatchesPlayedPerTeam(error, matches) {
  if (error) {
    console.error(` Failed to load CSV: ${error}`);
    return;
  }

  const matchesPerTeamPerSeason = {};

  for (const match of matches) {
    const season = match.season;
    const winner = match.winner;
    if (!matchesPerTeamPerSeason[season]) {
      matchesPerTeamPerSeason[season] = {};
    }

    if (!matchesPerTeamPerSeason[season][winner]) {
      matchesPerTeamPerSeason[season][winner] = 0;
    }
    matchesPerTeamPerSeason[season][winner] += 1;
  }

  console.log(" Matches played per team per season:");
  console.log(JSON.stringify(matchesPerTeamPerSeason, null, 2));

  writeOutput(
    "q02_matches_played_per_team_per_year.json",
    matchesPerTeamPerSeason
  );
}

loadCsv(MATCHES_PATH, computeMatchesPlayedPerTeam);
