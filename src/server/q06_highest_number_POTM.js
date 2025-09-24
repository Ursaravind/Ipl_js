const path = require("path");
const writeOutput = require("../utility/writeOutput");
const loadCsv = require("../utility/loadCsv");

const MATCHES_PATH = path.join(__dirname, "../data/matches.csv");

loadCsv(MATCHES_PATH, (matchesError, matches) => {
  if (matchesError) {
    console.log("Error : " + matchesError);
    return;
  }
  const potmBySeason = {};
  for (const match of matches) {
    const season = match.season;
    const player = match.player_of_match;
    if (!season || !player || !match.result === "no result") {
      continue;
    }
    if (!potmBySeason[season]) {
      potmBySeason[season] = {};
    }
    potmBySeason[season][player] = (potmBySeason[season][player] || 0) + 1;
  }

  const topPotmPerSeason = {};
  for (const [season, players] of Object.entries(potmBySeason)) {
    const topPlayer = Object.entries(players).reduce(
      (max, [player, count]) => {
        if (count > max.count) {
          return { player, count };
        } else {
          return max;
        }
      },
      { player: null, count: 0 }
    );
    topPotmPerSeason[season] = topPlayer;
  }
  writeOutput("q06_top_POTM.json", topPotmPerSeason);
  console.log(topPotmPerSeason);
});
