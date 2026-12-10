// NutriParent backend — Community Project BCS308P1
// Node.js + Express, JSON-file datastore. Port 4000.
const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");
const { scoreFood } = require("./lib/scoring");

const app = express();
app.use(cors());
app.use(express.json());
// Bad JSON in a request body -> a clear 400, not a crash or an HTML page.
app.use((err, req, res, next) => {
  if (err && err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Request body is not valid JSON." });
  }
  next(err);
});

const dataDir = path.join(__dirname, "data");
function load(name) {
  return JSON.parse(fs.readFileSync(path.join(dataDir, name), "utf8"));
}
function save(name, data) {
  fs.writeFileSync(path.join(dataDir, name), JSON.stringify(data, null, 2));
}

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", service: "nutriparent-backend", version: "1.1.0" });
});

// Foods — with traffic-light scores attached. Typical values: check the packet.
app.get("/api/foods", (req, res) => {
  const data = load("foods.json");
  const q = (req.query.q || "").toLowerCase().trim();
  let foods = data.foods;
  if (q) foods = foods.filter((f) => f.name.toLowerCase().includes(q) || f.category.toLowerCase().includes(q));
  const withScores = foods.map((f) => ({ ...f, score: scoreFood(f) }));
  res.json({ count: withScores.length, note: data.note, foods: withScores });
});

app.get("/api/foods/:id", (req, res) => {
  const data = load("foods.json");
  const food = data.foods.find((f) => f.id === req.params.id);
  if (!food) return res.status(404).json({ error: "Food not found" });
  res.json({ ...food, score: scoreFood(food), datasetNote: data.note });
});

// Label checker — parent enters values from a packet, per 100g.
// All four nutrients are required, must be numbers, and must be 0–100g
// (a nutrient cannot be more than 100g in 100g of food).
app.post("/api/label-check", (req, res) => {
  const { name, sugar, salt, fat, saturatedFat } = req.body || {};
  const fields = ["sugar", "salt", "fat", "saturatedFat"];
  for (const f of fields) {
    const v = req.body && req.body[f];
    if (v === undefined || v === null || v === "" || !Number.isFinite(Number(v)) || Number(v) < 0 || Number(v) > 100) {
      return res.status(400).json({ error: "Send " + f + " as a number per 100g (0 to 100). All four values — sugar, salt, fat and saturatedFat — are required." });
    }
  }
  if (name !== undefined && (typeof name !== "string" || name.trim().length > 100)) {
    return res.status(400).json({ error: "Food name must be text of 100 characters or fewer." });
  }
  const values = {
    sugar: Number(sugar),
    salt: Number(salt),
    fat: Number(fat),
    saturatedFat: Number(saturatedFat),
  };
  const score = scoreFood(values);
  res.json({ name: (name && name.trim()) || "Your food", values, score });
});

app.get("/api/meals", (req, res) => {
  const data = load("meals.json");
  res.json(data);
});

// Weekly shopping list, built from the tiffin plan — grouped by day,
// plus one combined list with duplicates removed (in day order).
app.get("/api/shopping-list", (req, res) => {
  const data = load("meals.json");
  const byDay = data.meals.map((m) => ({ day: m.day, tiffin: m.tiffin, items: m.shopping || [] }));
  const combined = [];
  byDay.forEach((d) => d.items.forEach((item) => { if (!combined.includes(item)) combined.push(item); }));
  res.json({ byDay, combined, totalItems: combined.length });
});

app.get("/api/learn", (req, res) => {
  res.json(load("learn.json"));
});

app.get("/api/quiz", (req, res) => {
  const data = load("quiz.json");
  // Send questions without the answers.
  res.json({ questions: data.questions.map((q, i) => ({ id: i, question: q.question, options: q.options })) });
});

app.post("/api/quiz/submit", (req, res) => {
  const data = load("quiz.json");
  const answers = req.body && req.body.answers;
  if (!Array.isArray(answers) || answers.length !== data.questions.length) {
    return res.status(400).json({ error: "Send answers as a list of " + data.questions.length + " numbers, one per question." });
  }
  for (let i = 0; i < answers.length; i++) {
    const a = answers[i];
    if (!Number.isInteger(a) || a < -1 || a >= data.questions[i].options.length) {
      return res.status(400).json({ error: "Answer " + (i + 1) + " must be a valid option number (0 to " + (data.questions[i].options.length - 1) + "), or -1 if unanswered." });
    }
  }
  let correct = 0;
  const results = data.questions.map((q, i) => {
    const ok = answers[i] === q.correct;
    if (ok) correct++;
    return { id: i, correct: ok, correctOption: q.options[q.correct], explanation: q.explanation };
  });
  res.json({ total: data.questions.length, correct, score: correct + "/" + data.questions.length, results });
});

// Pantry — stored in data/pantry.json (items: food ids). POST {action:"add"|"remove", foodId}
// On Vercel the filesystem is read-only, so writes to pantry.json fail
// with a 500. Keep the pantry in memory and treat a failed disk write
// as non-fatal: the pantry still works for the session, it just does
// not persist across a cold start on Vercel. Locally (node server.js)
// the file write still works and the pantry persists.
let pantryMemory = null;
function loadPantry() {
  if (!pantryMemory) {
    try { pantryMemory = load("pantry.json"); } catch (e) { pantryMemory = { items: [], challenge: [] }; }
    if (!Array.isArray(pantryMemory.items)) pantryMemory.items = [];
  }
  return pantryMemory;
}
function savePantry(pantry) {
  pantryMemory = pantry;
  try { save("pantry.json", pantry); } catch (e) { /* read-only filesystem (Vercel): keep in-memory only */ }
}
app.get("/api/pantry", (req, res) => {
  const pantry = loadPantry();
  const foods = load("foods.json").foods;
  const items = pantry.items
    .map((id) => foods.find((f) => f.id === id))
    .filter(Boolean)
    .map((f) => ({ ...f, score: scoreFood(f) }));
  const counts = { green: 0, amber: 0, red: 0 };
  items.forEach((f) => counts[f.score.overall]++);
  let homeScore = "No foods added yet";
  if (items.length) {
    const redShare = counts.red / items.length;
    const greenShare = counts.green / items.length;
    homeScore = redShare > 0.5 ? "Needs work — most foods at home are red" : greenShare >= 0.5 ? "Good — most foods at home are green" : "Mixed — some swaps would help";
  }
  res.json({ items, counts, homeScore, challenge: pantry.challenge });
});

app.post("/api/pantry", (req, res) => {
  const { action, foodId } = req.body || {};
  if (action !== "add" && action !== "remove") {
    return res.status(400).json({ error: 'action must be "add" or "remove".' });
  }
  if (typeof foodId !== "string" || !foodId.trim()) {
    return res.status(400).json({ error: "foodId is required and must be a food id, e.g. \"lays\"." });
  }
  const foods = load("foods.json").foods;
  if (!foods.find((f) => f.id === foodId)) return res.status(404).json({ error: "Food not found" });
  const pantry = loadPantry();
  if (action === "add") {
    if (!pantry.items.includes(foodId)) pantry.items.push(foodId);
  } else {
    pantry.items = pantry.items.filter((id) => id !== foodId);
  }
  savePantry(pantry);
  res.json({ ok: true, items: pantry.items });
});

app.delete("/api/pantry/:foodId", (req, res) => {
  const pantry = loadPantry();
  pantry.items = pantry.items.filter((id) => id !== req.params.foodId);
  savePantry(pantry);
  res.json({ ok: true, items: pantry.items });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log("NutriParent backend running on http://localhost:" + PORT));
