const loadCsv = require("../utility/loadCsv");
const path = require("path");
const writeOutputFile = require("../utility/writeOutput")


const MATCHES_PATH = path.join(__dirname, "../data/matches.csv");

function matchesPlayedPerYear(err, matches) {
  if (err) {
    console.log("Error loading matches : ", err);
    return;
  }
  const matchesPerYear = {};
  matches.forEach((match) => {
    const season = match.season;
    matchesPerYear[season] = (matchesPerYear[season] || 0) + 1;
  });
  console.log("Number of matches played per year in IPL:");
  console.table(matchesPerYear);
  writeOutputFile('q01_total_matches_played.json', matchesPerYear)
}

loadCsv(MATCHES_PATH, matchesPlayedPerYear);
