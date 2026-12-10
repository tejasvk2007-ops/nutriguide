# NutriParent — Community Project BCS308P1

**Topic:** "Promoting Nutritional Literacy and Healthy Dietary Choices Among Parents of School Children"

- **Course:** Community Project / Societal Project (Project-Based Learning) — BCS308P1, III Semester CSE, VTU, 2026-27
- **College:** Sahyadri College of Engineering & Management, Mangaluru
- **Guide:** Mrs. Aparna Krishnan, Assistant Professor, Dept. of CSE
- **Team:**
  - K Thejas Suvarna — 4SF25CS106
  - Tejas VK — 4SF25CS222
  - Ahaan Rai — 4SF25CS020
  - Suvin Krishnan Nair — 4SF25CS216

## What it is

A full-stack app for parents of school children. It checks packaged foods, teaches parents to read labels, audits the home pantry, plans balanced tiffins, and tests what parents learned.

- **Food Checker** — search 28 packaged foods, see sugar / salt / fat in red, amber and green, with a healthier swap. Can&apos;t find a food? A &ldquo;Can&apos;t find it? Check its label&rdquo; link goes to the Label Checker.
- **Label Checker** — type the values from any packet (per 100g) and get the same traffic-light score instantly.
- **Pantry Audit** — add the foods at home, get a home health score, plus a 7-day junk-food-reduction challenge.
- **Tiffin Planner** — 7-day balanced tiffin plan with cheap, local foods (ragi, dal, egg, curd, seasonal veg/fruit) and a working &ldquo;View weekly shopping list&rdquo; button — ingredients grouped by day, with tickable checkboxes.
- **Learn** — 9 short cards: protein, iron, calcium, vitamins, the sugar trap, salt as sodium, ads vs labels, the balanced plate, and how to read a label in 30 seconds.
- **Quiz** — 5 questions on label reading, junk food and balanced diets, with explanations.

## Tech

- **Frontend:** Next.js 14.2.5 App Router, React 18, plain CSS design system, mobile-first. Editorial food-magazine look: warm cream paper background (#FDF6EC), deep green ink (#1B4332), terracotta accent (#C2410C), Fraunces display serif for headings + Inter for body (Google Fonts, with Georgia/system fallbacks if offline). Real food photography (Unsplash, every URL verified HTTP 200 — see `frontend/lib/photos.js`). Inline SVG icons throughout — no emoji icons.
- **Backend:** Node.js + Express (express, cors only), JSON-file datastore — no database to install. Port 4000. Version 1.1.0 — inputs are validated on all POST endpoints (bad or missing values get a clear 400 error), and there is a `GET /api/shopping-list` endpoint built from the tiffin plan.
- Frontend talks to the backend through `NEXT_PUBLIC_API_URL` (default `http://localhost:4000`). If the backend is not running, each page shows a clear message saying to start it.

## Run — Windows PowerShell, one command at a time

Open **two** PowerShell windows. Do the backend first.

**Window 1 — backend:**
```
cd nutriguide\backend
npm install
node server.js
```
Keep this window open. Backend runs at http://localhost:4000 — check it in the browser, you should see `{"status":"ok",...}`.

**Window 2 — frontend:**
```
cd nutriguide\frontend
npm install
npm run dev
```
Open http://localhost:3000 in the browser.

To stop either one: press `Ctrl + C` in its PowerShell window.

> If `npm install` was already run once, skip it. If you see `ENOENT … package.json`, you are in the wrong folder — `cd` into the inner folder that contains `package.json` (`backend` or `frontend`), not the outer `nutriguide` folder.

## API list (backend, port 4000)

| Method | Endpoint | What it does |
|---|---|---|
| GET | /api/health | Backend status |
| GET | /api/foods?q=biscuit | Search foods (28 foods, with scores) |
| GET | /api/foods/:id | One food, e.g. /api/foods/maggi |
| POST | /api/label-check | Body `{ "name", "sugar", "salt", "fat", "saturatedFat" }` per 100g — all four numbers required, 0–100, otherwise a 400 error — returns traffic-light scores |
| GET | /api/meals | 7-day tiffin plan, each day with a shopping list |
| GET | /api/shopping-list | Weekly shopping list built from the tiffin plan — grouped by day, plus one combined list |
| GET | /api/learn | 9 learn cards |
| GET | /api/quiz | 5 questions (answers not included) |
| POST | /api/quiz/submit | Body `{ "answers": [1, 0, 2, 1, 3] }` — must be 5 valid option numbers (or -1 for unanswered), otherwise a 400 error — returns score + explanations |
| GET | /api/pantry | Pantry items, counts, home score, challenge |
| POST | /api/pantry | Body `{ "action": "add", "foodId": "lays" }` or `"remove"` — action and foodId are validated, unknown food gives 404 |
| DELETE | /api/pantry/:foodId | Remove one food from the pantry |

## Scoring — traffic lights (UK FSA thresholds, per 100g)

- **Sugar:** green ≤5g, amber 5–22.5g, red >22.5g
- **Total fat:** green ≤3g, amber 3–17.5g, red >17.5g
- **Saturated fat:** green ≤1.5g, amber 1.5–5g, red >5g
- **Salt:** green ≤0.3g, amber 0.3–1.5g, red >1.5g
- **Overall score = the worst nutrient.** The logic lives in `backend/lib/scoring.js` and is used by every endpoint.

## Data — read this before the viva

- The 28 foods in `backend/data/foods.json` carry **typical per-100g values for guidance only — they are NOT exact brand lab values**. The app and the data file say this clearly. Always check the packet label, because recipes change.
- The 46.2% figure on the home page (parents finding it very difficult to reduce children's junk food) is from the JETIR study quoted in the project abstract.
- This app is for education only — it is not medical advice or a diagnosis.

## Visual redesign (Dec 2026) — full frontend rebuild, backend untouched

The frontend was rebuilt from scratch as a warm Indian food-magazine / editorial app, because the first version looked like a generic green AI app. No backend logic, API, data or scoring changed — only `frontend/` files.

- **Design system (`frontend/app/globals.css`):** cream paper `#FDF6EC`, deep green `#1B4332`, terracotta `#C2410C`. Traffic-light red/amber/green is used ONLY for food scores, never as the page palette. Fraunces serif headlines, generous white space, hairline rules, numbered index instead of generic cards.
- **Home:** editorial cover — big serif headline, hero photo of curry and rice in steel bowls, today's tiffin (computed from the day), a "Food of the day" feature on roasted chana with a real chickpea photo, and an "Inside this issue" numbered index of the 6 sections.
- **Food Checker:** clean list with score badges; tapping a food opens a detail panel with a large SVG score ring, per-nutrient bars (amount vs the red threshold), and the swap presented as a recipe card ("Swap this for…").
- **Label Checker:** two-column worksheet — "From the packet" form on the left, score ring + nutrient bars on the right, with a parent's trick in the margin note.
- **Pantry Audit:** a real pantry — home score as a big serif number, foods grouped onto green / amber / red shelves, a photo of packaged snack packets, and the 7-day challenge as a numbered journal list.
- **Tiffin Planner:** a weekly journal — each day is a row with a real photo of that kind of food (masala dosa Monday, rice Tuesday, naan + curry Wednesday, idli + sambar Friday, and more), a protein chip, and the iron note. The shopping list is a "market list" grouped by day with tickable checkboxes.
- **Learn:** magazine articles — lesson 1 (protein) is a full-width feature with a photo; the other 8 are article rows with photos (milk for calcium, fruit for vitamins, a burger for ads vs labels, a thali for the balanced plate).
- **Quiz:** a clean card deck with a progress bar ("2 of 5 answered"), selectable option rows, and a results page with a big score and a tick/cross per question with its explanation.
- **Photos:** all in `frontend/lib/photos.js`. Every URL was checked with `curl -I` (HTTP 200) and the image content was looked at to confirm it matches its caption (e.g. the dosa photo really is a dosa). If a photo ever fails, drop it — never ship a broken image. No emoji anywhere in the source (verified by scan); icons are the extended SVG set in `frontend/components/Icons.jsx`, plus the shared `ScoreRing` / `NutrientBar` components in `frontend/components/ScoreRing.jsx`.

## 2-minute viva demo

1. Home page — say the problem in one line: parents cannot tell which packet is healthy.
2. Food Checker — search "Maggi", open it: salt and saturated fat are red, verdict is "once in a while", swap is homemade noodles with vegetables. Point out the "Can't find it? Check its label" link at the bottom.
3. Label Checker — type a biscuit's sugar 30, fat 20, saturated fat 10, salt 0.5: it turns red instantly. This is the label-reading objective.
4. Pantry Audit — add 2–3 foods, show the home score; mention the 7-day challenge.
5. Tiffin Planner — show Monday's tiffin (ragi dosa + curd), then tap "View weekly shopping list" and tick an item off. Then answer one quiz question. End with: frontend is Next.js, backend is Node + Express, scoring is the UK traffic-light system.

## Project structure

```
nutriguide/
  README.md
  .gitignore
  backend/
    server.js            — Express app, all API routes
    lib/scoring.js       — traffic-light scoring
    data/foods.json      — 28 foods (typical values), matching the Figma v2 wireframe list
    data/meals.json      — 7-day tiffin plan, each day with a shopping list
    data/learn.json      — 9 learn cards
    data/quiz.json       — 5 quiz questions + answers (server only)
    data/pantry.json     — pantry items (starts empty) + challenge
  frontend/
    app/                 — Home, checker, label, pantry, meals, learn, quiz
    components/Navbar.jsx
    components/Icons.jsx — extended inline SVG icon set (no emoji)
    components/ScoreRing.jsx — SVG score ring + nutrient bars (shared)
    lib/api.js           — API base URL + fetch helper
    lib/photos.js        — all food photos, every URL verified HTTP 200
    app/globals.css      — editorial design system: cream paper, deep green, terracotta, Fraunces + Inter
```
