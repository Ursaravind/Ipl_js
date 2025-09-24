const path = require("path");
const writeOutput = require("../utility/writeOutput");
const loadCsv = require("../utility/loadCsv");

const DELIVERIES_PATH = path.join(__dirname, "../data/deliveries.csv");

function findMostDismissalPair() {
  loadCsv(DELIVERIES_PATH, (deliveriesErr, deliveries) => {
    if (deliveriesErr) {
      throw new Error(deliveriesErr);
    }

    const dismissalMap = {};

    for (const delivery of deliveries) {
      const bowler = delivery.bowler;
      const batsman = delivery.batsman;
      const dismissed = delivery.player_dismissed;

      if (dismissed && dismissed === batsman) {
        const key = `${bowler}|${batsman}`;
        dismissalMap[key] = (dismissalMap[key] || 0) + 1;
      }
    }

    let maxCount = 0;
    let maxPair = null;

    for (const [key, count] of Object.entries(dismissalMap)) {
      if (count > maxCount) {
        maxCount = count;
        maxPair = key;
      }
    }

    if (maxPair) {
      const [bowler, batsman] = maxPair.split("|");
      const result = {
        bowler,
        batsman,
        dismissals: maxCount
      };
      writeOutput("q08_most_dismissal_pair.json", result);
    } else {
      console.log("No dismissals found.");
    }
  });
}

findMostDismissalPair();
