                Pre-hackathon:Tech-X

.Team name : Tech-X

.Members:
1) Chitransh Jha
2) Aabhash Dulal
3) Roshan Kumar Shah
4) Sanoj Chaudhary

.AI USED:
1) ChatGpt
2) Google
3) VS Code

.Research ( By:Aabhash Dulal )
Sources:
1) ChatGpt for images
2) Google for Data collection
3) Google map for detailed interactive map module
4) DeepSeek





# FloodNP AI – Hackathon prototype

## What is included
- React + Vite dashboard
- Open-Meteo weather forecast integration
- Open-Meteo air-quality model integration
- Leaflet map with illustrative Nepal river-station markers
- Transparent experimental flood-risk score
- Carbon-footprint estimate calculator

## Requirements
- Windows 10/11 or macOS/Linux
- Node.js LTS installed
- VS Code recommended
- Internet connection for live weather, air-quality, map tiles and Google Fonts

## Run on Windows
1. Install Node.js LTS from https://nodejs.org/ (choose the LTS installer).
2. Extract this ZIP.
3. Open the extracted `FloodNP-ai` folder in VS Code.
4. In VS Code choose Terminal > New Terminal.
5. Run:
   ```bash
   npm install
   ```
6. When installation finishes, run:
   ```bash
   npm run dev
   ```
7. Open the local URL shown in the terminal, usually http://localhost:5173

## Team workflow
- Laptop 1: final project owner; Person 1 integrates and Person 4 tests/content.
- Laptop 2: Person 2 owns `src/riverData.js`. Research official river stations and prepare verified data improvements. Keep unverified readings marked as demo.
- Laptop 3: Person 3 owns `src/riskEngine.js`. Review the transparent prototype risk calculation and document its limitations. Do not describe it as validated AI or an official forecast.
- Laptop 1: Person 1 owns `src/App.jsx` and integration. Person 4 tests the app, checks wording/data labels and prepares the presentation.
- Share only the two assigned files from laptops 2 and 3 with Person 1. Avoid editing the same file concurrently.

## Data integrity and safety
- Weather and air-quality values are model outputs from Open-Meteo at the selected coordinates; they are not necessarily ground-station measurements.
- River levels in this starter project are illustrative demo values. They are explicitly labelled Demo in the UI and must not be presented as live readings.
- The flood score is a transparent prototype heuristic, not a trained or validated ML model and not an official warning. It must never be used to decide whether to evacuate.
- For actual public warnings, integrate verified DHM/BIPAD information and follow official instructions.

## Useful sources
- Open-Meteo weather: https://open-meteo.com/en/docs
- Open-Meteo air quality: https://open-meteo.com/en/docs/air-quality-api
- BIPAD API: https://bipadportal.gov.np/api/
- DHM Nepal: https://www.dhm.gov.np/
- OpenStreetMap: https://www.openstreetmap.org/
