const Papa = require("papaparse");
const fs = require("fs");
const { error } = require("console");
const path = require("path");
function loadCsv(filePath, callback) {
  const matchesData = [];
  const stream = fs.createReadStream(filePath).pipe(
    Papa.parse(Papa.NODE_STREAM_INPUT, {
      header: true,
      skipEmptyLines: true,
      dynamicTyping: true, // it autmatically converts numeric feilds into numbers
    })
  );
  stream.on("data", (row) => {
    matchesData.push(row);
  });
  stream.on("end", () => {
    callback(null, matchesData);
  });
  stream.on("error", () => {
    callback(error, null);
  });
}

module.exports = loadCsv