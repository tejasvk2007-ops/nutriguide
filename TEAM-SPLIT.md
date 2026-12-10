# NutriParent — proposed 4-person split (DRAFT, for Tejas to approve)

Community Project BCS308P1 — "Promoting Nutritional Literacy and Healthy Dietary Choices
Among Parents of School Children". Guide: Mrs. Aparna Krishnan.

Status: DRAFT. This assigns each teammate a module to own, learn inside-out, and demo
in the viva. It is a proposal — swap roles if the team prefers. It does not claim anyone
has already coded their module: the combined MVP was built as one prototype, so each
person should run their part, read its code, and be able to explain and demo it.

## The split (matches the built MVP)

| Member | Roll No. | Owns | Files / APIs |
|---|---|---|---|
| Tejas VK | 4SF25CS222 | Lead + backend + scoring + integration | `backend/server.js` (all 12 APIs), `backend/lib/scoring.js`, `backend/data/*.json`, viva demo lead |
| Suvin Krishnan Nair | 4SF25CS216 | Food Checker + Label Checker | `frontend/app/checker/`, `frontend/app/label/`, `GET /api/foods`, `POST /api/label-check` |
| Ahaan Rai | 4SF25CS020 | Pantry Audit + Tiffin Planner | `frontend/app/pantry/`, `frontend/app/meals/`, `GET/POST/DELETE /api/pantry`, `GET /api/meals`, `GET /api/shopping-list` |
| K Thejas Suvarna | 4SF25CS106 | Learn + Quiz + report | `frontend/app/learn/` (9 cards), `frontend/app/quiz/`, `GET /api/learn`, `GET /api/quiz`, `POST /api/quiz/submit`, plus keeping the report/abstract aligned with the app |

Why this fits: Suvin did Search/Filter and Dashboard on Smart Note Taker, so the
search-led Checker suits him; Ahaan did reusable components/cards there, so the
card-led Pantry/Meals pages suit him; Tejas did the Next.js setup there and leads
here, so backend + integration sits with him; Thejas takes the content-led Learn/Quiz
plus the report, which is the part no one else owns yet.

## Each person's viva line (one line each)

- Tejas: "Parents can't tell which packet is healthy — the backend scores any food red/amber/green with UK traffic-light thresholds, and the frontend is Next.js."
- Suvin: "Search Maggi — salt is red, verdict is once in a while, swap is homemade noodles. Type any packet's numbers into Label Checker and it scores instantly."
- Ahaan: "Pantry Audit gives the home a health score and a 7-day junk-food challenge; Tiffin Planner gives a 7-day plan with cheap local foods."
- Thejas: "Learn cards teach protein, iron, calcium and label reading in 2 minutes, and the 5-question quiz shows awareness actually improved."

## Before the viva — each person runs their own part

Backend first (`cd nutriguide\backend`, `npm install`, `node server.js`), then frontend
(`cd nutriguide\frontend`, `npm install`, `npm run dev`), open http://localhost:3000.
Try the Food Checker first — search Maggi, it comes out red. Full run steps and the
2-minute demo script are in README.md.
