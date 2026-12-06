"use client";
import { useEffect, useState } from "react";
import { api, API_URL } from "../../lib/api";
import Icon from "../../components/Icons";
import { PHOTOS } from "../../lib/photos";

const SHELVES = [
  { band: "green", title: "The green shelf", sub: "Keep these stocked — everyday foods" },
  { band: "amber", title: "The amber shelf", sub: "Fine sometimes — not the daily default" },
  { band: "red", title: "The red shelf", sub: "Once in a while — and out of easy reach" },
];

export default function PantryPage() {
  const [pantry, setPantry] = useState(null);
  const [foods, setFoods] = useState([]);
  const [error, setError] = useState("");
  const [done, setDone] = useState({});
  const [loading, setLoading] = useState(true);

  async function load() {
    setError(""); setLoading(true);
    try {
      const [p, f] = await Promise.all([api("/api/pantry"), api("/api/foods")]);
      setPantry(p); setFoods(f.foods);
    } catch (e) { setError("Backend is not running. Start it first: cd backend, then node server.js (it runs at " + API_URL + ")."); }
    setLoading(false);
  }
  useEffect(() => { load(); }, []);

  async function change(action, foodId) {
    try {
      await api("/api/pantry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action, foodId }) });
      load();
    } catch (e) { setError(e.message); }
  }

  const inPantry = new Set((pantry?.items || []).map((i) => i.id));
  const byBand = (band) => (pantry?.items || []).filter((f) => f.score.overall === band);

  return (
    <div>
      <header className="page-head">
        <p className="kicker">What&rsquo;s actually in the kitchen</p>
        <h1>Pantry Audit</h1>
        <p className="lead">Add the packaged foods you keep at home. The app gives your home a health score &mdash; and a 7-day challenge to improve it, one shelf at a time.</p>
      </header>
      {error && <div className="error">{error}</div>}
      {loading && <p className="loading">Loading your pantry…</p>}

      <div className="pantry-photo">
        <img src={PHOTOS.pantryPackets} alt="A pile of packaged snack packets" />
      </div>

      {pantry && (
        <section aria-label="Home score">
          <div className="score-strip">
            <div>
              <p className="kicker" style={{ marginBottom: 2 }}>Your home score</p>
              <span className="score-big">{pantry.homeScore}</span>
            </div>
            <div className="score-counts">
              <span><span className="dot dot-green"></span><strong>{pantry.counts.green}</strong> green</span>
              <span><span className="dot dot-amber"></span><strong>{pantry.counts.amber}</strong> amber</span>
              <span><span className="dot dot-red"></span><strong>{pantry.counts.red}</strong> red</span>
              <span className="muted">{pantry.items.length} foods in the pantry</span>
            </div>
          </div>
          {pantry.items.length === 0 && <p className="muted">No foods added yet &mdash; pick from the list below, starting with what your child reaches for most.</p>}
        </section>
      )}

      {pantry && pantry.items.length > 0 && SHELVES.map((s) => {
        const items = byBand(s.band);
        if (items.length === 0) return null;
        return (
          <section className="shelf" key={s.band}>
            <div className="shelf-head">
              <span className={"dot dot-" + s.band} style={{ width: 13, height: 13 }}></span>
              <h3>{s.title}</h3><span>{s.sub} &middot; {items.length} item{items.length > 1 ? "s" : ""}</span>
            </div>
            {items.map((f) => (
              <div className="pantry-row" key={f.id}>
                <span className="name">{f.name}</span>
                <button className="btn btn-ghost btn-small" onClick={() => change("remove", f.id)}>
                  <Icon name="trash" size={15} /> Remove
                </button>
              </div>
            ))}
          </section>
        );
      })}

      <h2>Add foods from your home</h2>
      {loading && <p className="loading">Loading foods…</p>}
      {!loading && foods.length === 0 && !error && <div className="empty">No foods found. Check that the backend is running.</div>}
      <div className="paper-card" style={{ paddingTop: 8, paddingBottom: 8 }}>
        {foods.map((f) => (
          <div className="add-row" key={f.id}>
            <span><span className="name">{f.name}</span> <span className="cat">&mdash; {f.category}</span></span>
            {inPantry.has(f.id)
              ? <span className="muted"><Icon name="check" size={16} /> Added</span>
              : <button className="btn btn-small" onClick={() => change("add", f.id)}><Icon name="plus" size={15} /> Add</button>}
          </div>
        ))}
      </div>

      {pantry && (
        <section>
          <h2>The 7-day challenge</h2>
          <p className="lead" style={{ fontSize: 17 }}>One small change a day. Tick each day off, then do the Pantry Audit again on day 7 and compare your home score.</p>
          <div className="paper-card challenge">
            {pantry.challenge.map((c) => (
              <label key={c.day}>
                <input type="checkbox" checked={!!done[c.day]} onChange={() => setDone({ ...done, [c.day]: !done[c.day] })} />
                <span><span className="day-num">Day {c.day} &mdash;</span> {c.task}</span>
              </label>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
