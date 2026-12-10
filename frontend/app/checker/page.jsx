"use client";
import { useEffect, useState } from "react";
import { api, API_URL } from "../../lib/api";
import Link from "next/link";
import Icon from "../../components/Icons";
import { ScoreRing, NutrientBar, BandTag } from "../../components/ScoreRing";

// Bar length is relative to the red threshold for that nutrient.
const RED_AT = { sugar: 22.5, fat: 17.5, saturatedFat: 5, salt: 1.5 };

export default function CheckerPage() {
  const [foods, setFoods] = useState([]);
  const [note, setNote] = useState("");
  const [q, setQ] = useState("");
  const [selected, setSelected] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => { load(""); }, []);
  useEffect(() => {
    if (selected) {
      document.getElementById("food-detail")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [selected]);
  async function load(query) {
    setError(""); setLoading(true);
    try {
      const data = await api("/api/foods" + (query ? "?q=" + encodeURIComponent(query) : ""));
      setFoods(data.foods); setNote(data.note);
    } catch (e) { setError("Backend is not running. Start it first: cd backend, then node server.js (it runs at " + API_URL + ")."); }
    setLoading(false);
  }

  return (
    <div>
      <header className="page-head">
        <p className="kicker">The pantry, decoded</p>
        <h1>Food Checker</h1>
        <p className="lead">Search a packaged food and see its sugar, salt and fat in red, amber and green &mdash; per 100g. Tap any food for the full breakdown.</p>
      </header>
      {error && <div className="error">{error}</div>}

      <div className="search-wrap">
        <span className="search-icon"><Icon name="search" size={20} /></span>
        <label htmlFor="search" style={{ position: "absolute", left: "-9999px" }}>Search a food</label>
        <input id="search" value={q} placeholder="Try: Maggi, biscuits, chips, juice, noodles…" onChange={(e) => { setQ(e.target.value); load(e.target.value); }} />
      </div>
      {loading ? <p className="loading">Loading foods…</p> : <p className="count-line">{foods.length} foods found. {note}</p>}

      <div className="food-list">
        {foods.map((f) => (
          <div key={f.id}>
            <div className="food-row">
              <button onClick={() => setSelected(selected && selected.id === f.id ? null : f)}>
                {f.name} <span className="cat">&mdash; {f.category}</span>
              </button>
              <BandTag band={f.score.overall} label={f.score.overallLabel} />
            </div>
            {selected && selected.id === f.id && (
              <article className="paper-card detail" id="food-detail" aria-label={"Details for " + selected.name}>
                <div className="detail-grid">
                  <div style={{ textAlign: "center" }}>
                    <ScoreRing band={selected.score.overall} label={selected.score.overallLabel} />
                  </div>
                  <div>
                    <h2 style={{ marginTop: 0 }}>{selected.name}</h2>
                    <p className="detail-note">{selected.note}</p>
                    <NutrientBar label="Sugar" value={selected.sugar} unit="g" band={selected.score.scores.sugar} pct={(selected.sugar / RED_AT.sugar) * 100} />
                    <NutrientBar label="Total fat" value={selected.fat} unit="g" band={selected.score.scores.fat} pct={(selected.fat / RED_AT.fat) * 100} />
                    <NutrientBar label="Saturated fat" value={selected.saturatedFat} unit="g" band={selected.score.scores.saturatedFat} pct={(selected.saturatedFat / RED_AT.saturatedFat) * 100} />
                    <NutrientBar label="Salt" value={selected.salt} unit="g" band={selected.score.scores.salt} pct={(selected.salt / RED_AT.salt) * 100} />
                    <p style={{ marginTop: 12 }}><strong>Protein:</strong> {selected.protein} g per 100g</p>
                  </div>
                </div>
                <p className="verdict"><strong>Verdict:</strong> {selected.score.verdict}</p>
                <div className="swap-card">
                  <p className="kicker">Swap this for</p>
                  <p><strong>{selected.swap}</strong></p>
                  <p className="muted" style={{ marginTop: 6 }}>Same craving, better numbers &mdash; and usually cheaper, too.</p>
                </div>
                <div style={{ marginTop: 16 }}>
                  <button className="btn btn-secondary btn-small" onClick={() => setSelected(null)}>Close this food</button>
                </div>
              </article>
            )}
          </div>
        ))}
        {foods.length === 0 && !error && !loading && <p style={{ padding: "18px 0" }}>No foods match that search. Try another name, or check its label below.</p>}
      </div>
      <p style={{ marginTop: 18 }}>Can&apos;t find it? <Link href="/label">Check its label</Link> &mdash; type the values from the packet and get the same red, amber and green score.</p>
    </div>
  );
}
