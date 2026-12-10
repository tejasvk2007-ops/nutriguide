# NutriParent — Backend

Community Project BCS308P1, VTU III Sem CSE, Sahyadri College of Engineering & Management, Mangaluru. Guide: Mrs. Aparna Krishnan.

## Run (Windows PowerShell, one command at a time)

```
cd backend
npm install
node server.js
```

Backend runs at http://localhost:4000 — keep this window open.

## APIs

- `GET /api/health`
- `GET /api/foods?q=biscuit`
- `GET /api/foods/:id`
- `POST /api/label-check` — body `{ "name": "X", "sugar": 30, "salt": 0.5, "fat": 20, "saturatedFat": 10 }` (per 100g)
- `GET /api/meals` — 7-day tiffin plan, each day with a shopping list
- `GET /api/shopping-list` — weekly shopping list grouped by day, plus one combined list
- `GET /api/learn` — 9 learn cards
- `GET /api/quiz` — questions without answers
- `POST /api/quiz/submit` — body `{ "answers": [1, 0, 2, 1, 3] }` (5 valid option numbers, or -1 for unanswered)
- `GET /api/pantry`
- `POST /api/pantry` — body `{ "action": "add", "foodId": "lays" }` or `"remove"` (validated; unknown food gives 404)
- `DELETE /api/pantry/:foodId`

All POST endpoints validate their inputs and return a clear 400 error for missing, non-numeric or out-of-range values.

## Scoring (UK FSA traffic-light thresholds, per 100g)

Sugar: green ≤5g, amber 5–22.5g, red >22.5g. Fat: green ≤3g, amber 3–17.5g, red >17.5g. Saturated fat: green ≤1.5g, amber 1.5–5g, red >5g. Salt: green ≤0.3g, amber 0.3–1.5g, red >1.5g. Overall score = the worst nutrient. See `lib/scoring.js`.

## Data

`data/foods.json` — 28 foods, **typical per-100g values for guidance only, not exact brand lab values**. Always check the packet label. Pantry items are stored in `data/pantry.json`.
