"use client";
import { useState } from "react";
import { api, API_URL } from "../../lib/api";
import Icon from "../../components/Icons";
import { ScoreRing, NutrientBar } from "../../components/ScoreRing";

// Bar length is relative to the red threshold for that nutrient.
const RED_AT = { sugar: 22.5, fat: 17.5, saturatedFat: 5, salt: 1.5 };

export default function LabelPage() {
  const [form, setForm] = useState({ name: "", sugar: "", salt: "", fat: "", saturatedFat: "" });
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  function set(key, value) { setForm({ ...form, [key]: value }); }

  async function check(e) {
    e.preventDefault();
    setError(""); setResult(null);
    try {
      const data = await api("/api/label-check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: form.name || "Your food", sugar: form.sugar, salt: form.salt, fat: form.fat, saturatedFat: form.saturatedFat }),
      });
      setResult(data);
    } catch (err) { setError(err.message + " Is the backend running at " + API_URL + "? Start it: cd backend, then node server.js."); }
  }

  return (
    <div>
      <header className="page-head">
        <p className="kicker">From the back of the packet</p>
        <h1>Label Checker</h1>
        <p className="lead">Take any packet, find the nutrition table on the back, and type the values <strong>per 100g</strong>. The app scores it instantly &mdash; no app, no brand, no ad in the way.</p>
      </header>

      <div className="notice">
        <strong>How to read the label:</strong> use the &ldquo;per 100g&rdquo; column, not &ldquo;per serving&rdquo; &mdash;
        serving sizes are chosen by the maker. Salt is sometimes written as sodium &mdash; salt (g) = sodium (g) &times; 2.5.
      </div>

      <div className="label-layout">
        <form onSubmit={check} className="paper-card">
          <p className="kicker">From the packet</p>
          <h2 style={{ marginTop: 0, fontSize: 24 }}>Type the numbers</h2>
          <label htmlFor="name">Food name</label>
          <input id="name" value={form.name} placeholder="e.g. Chocolate biscuits" onChange={(e) => set("name", e.target.value)} />
          <div className="form-row">
            <div><label htmlFor="sugar">Sugar (g per 100g)</label><input id="sugar" type="number" step="0.1" min="0" required value={form.sugar} onChange={(e) => set("sugar", e.target.value)} /></div>
            <div><label htmlFor="fat">Total fat (g per 100g)</label><input id="fat" type="number" step="0.1" min="0" required value={form.fat} onChange={(e) => set("fat", e.target.value)} /></div>
            <div><label htmlFor="sat">Saturated fat (g per 100g)</label><input id="sat" type="number" step="0.1" min="0" required value={form.saturatedFat} onChange={(e) => set("saturatedFat", e.target.value)} /></div>
            <div><label htmlFor="salt">Salt (g per 100g)</label><input id="salt" type="number" step="0.1" min="0" required value={form.salt} onChange={(e) => set("salt", e.target.value)} /></div>
          </div>
          <button className="btn" type="submit"><Icon name="scale" size={18} /> Check this food</button>
          <div className="margin-note">
            <b>A parent&rsquo;s trick:</b> read the first three ingredients. If sugar, maida or palm oil is first,
            the food is mostly that &mdash; whatever the front of the packet claims.
          </div>
        </form>

        <div>
          {error && <div className="error">{error}</div>}
          {!result && !error && (
            <div className="empty">
              <p style={{ margin: 0 }}>Your score will appear here.<br />Try a biscuit: sugar 30, fat 20, saturated fat 10, salt 0.5.</p>
            </div>
          )}
          {result && (
            <article className="paper-card" aria-label={"Score for " + result.name}>
              <div style={{ display: "flex", gap: 20, alignItems: "center", flexWrap: "wrap" }}>
                <ScoreRing band={result.score.overall} label={result.score.overallLabel} size={130} />
                <div>
                  <h2 style={{ margin: "0 0 4px", fontSize: 26 }}>{result.name}</h2>
                  <p className="muted" style={{ margin: 0 }}>Scored per 100g, UK traffic-light thresholds.</p>
                </div>
              </div>
              <div style={{ marginTop: 14 }}>
                {["sugar", "fat", "saturatedFat", "salt"].map((k) => (
                  <NutrientBar key={k} label={k === "saturatedFat" ? "Saturated fat" : k[0].toUpperCase() + k.slice(1)} value={result.values[k]} unit="g" band={result.score.scores[k]} pct={(result.values[k] / RED_AT[k]) * 100} />
                ))}
              </div>
              <p className="verdict"><strong>Verdict:</strong> {result.score.verdict}</p>
              <p className="thresholds">
                Scoring (per 100g): sugar green &le;5g, amber 5&ndash;22.5g, red &gt;22.5g; fat green &le;3g, amber 3&ndash;17.5g, red &gt;17.5g;
                saturated fat green &le;1.5g, amber 1.5&ndash;5g, red &gt;5g; salt green &le;0.3g, amber 0.3&ndash;1.5g, red &gt;1.5g.
                Overall = the worst nutrient.
              </p>
            </article>
          )}
        </div>
      </div>
    </div>
  );
}
