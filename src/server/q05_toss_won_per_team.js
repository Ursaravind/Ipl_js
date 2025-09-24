const path = require("path");
const writeOutput = require("../utility/writeOutput");
const loadCsv = require("../utility/loadCsv");

const MATCHES_PATH = path.join(__dirname, "../data/matches.csv");
loadCsv(MATCHES_PATH, (matchesError, matches) => {
  if (matchesError) {
    console.log(matchesError);
  }
  const tossAndMatchWinner = {};
  for (const match of matches) {
    tossWinner = match.toss_winner;
    winner = match.winner;

    if (match.result === "no result" || !tossWinner || !winner) {
      continue;
    }
    if (tossWinner == winner) {
      tossAndMatchWinner[winner] = (tossAndMatchWinner[winner] || 0) + 1;
    }
  }
  console.log("Team that won toss and match");
  console.log(tossAndMatchWinner);
  writeOutput("q05_toss_and_match_wins.json",tossAndMatchWinner)
  
  
});
