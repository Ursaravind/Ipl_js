# 🏏 JS_IPL Analytics

A Node.js-based data analysis project for IPL (Indian Premier League) matches. This project processes CSV datasets to generate insights like strike rates, top performers, economical bowlers, and more.

---

## 📦 Project Structure
`
src/
├── data/         # Raw CSV files (matches.csv, deliveries.csv, umpire_count.csv)
├── output/       # Generated analysis outputs (e.g., strike rates, boundaries)
├── server/       # Server-side CSVs for frontend/API use
├── utility/      # Helper functions (loadCsv.js, writeOutput.js)
`
## 🚀 Features

- Number of matches played per year for all the years in IPL.
- Number of matches won per team per year in IPL.
- Extra runs conceded per team in the year 2016
- Top 10 economical bowlers in the year 2015
- Find the number of times each team won the toss and also won the match
- Find a player who has won the highest number of Player of the Match awards for each season
- Find the strike rate of a batsman for each season
- Find the highest number of times one player has been dismissed by another player
- Find the bowler with the best economy in super overs

---

## 📊 Data Sources

- `matches.csv`: Contains match-level metadata
- `deliveries.csv`: Contains ball-by-ball delivery data

---

## 🛠️ Setup

```bash
npm install
node src/analysis/yourScript.js
📁 Output
All results are saved in src/output/ as CSV or JSON files.
