"use client";
import { useEffect, useState } from "react";
import { api, API_URL } from "../../lib/api";
import Icon from "../../components/Icons";
import { PHOTOS } from "../../lib/photos";

export default function MealsPage() {
  const [data, setData] = useState(null);
  const [shopping, setShopping] = useState(null);
  const [showList, setShowList] = useState(false);
  const [checked, setChecked] = useState({});
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api("/api/meals")
      .then(setData)
      .catch(() => setError("Backend is not running. Start it first: cd backend, then node server.js (it runs at " + API_URL + ")."))
      .finally(() => setLoading(false));
  }, []);

  async function toggleList() {
    if (!showList && !shopping) {
      try {
        setShopping(await api("/api/shopping-list"));
      } catch (e) {
        setError("Could not load the shopping list. Is the backend running at " + API_URL + "?");
        return;
      }
    }
    setShowList(!showList);
  }

  return (
    <div>
      <header className="page-head">
        <p className="kicker">A week of tiffins, planned once</p>
        <h1>Tiffin Planner &mdash; 7 days</h1>
        <p className="lead">Balanced, affordable tiffins made from cheap, local foods. Each day has a protein food, a grain, and a vegetable or fruit &mdash; and nothing that needs a special shop.</p>
      </header>
      {error && <div className="error">{error}</div>}
      {loading && <p className="loading">Loading the tiffin plan…</p>}
      {data && <p className="muted">{data.note}</p>}

      <button className="btn" onClick={toggleList} disabled={loading}>
        <Icon name="basket" size={18} /> {showList ? "Hide weekly shopping list" : "View weekly shopping list"}
      </button>

      {showList && shopping && (
        <section className="paper-card shop-panel" aria-label="Weekly shopping list">
          <p className="kicker">The market list</p>
          <h2 style={{ marginTop: 0 }}>Weekly shopping list</h2>
          <p className="muted">{shopping.totalItems} items for the whole week. Tick items off as you buy them.</p>
          {shopping.byDay.map((d) => (
            <div className="shop-day" key={d.day}>
              <h3>{d.day} &mdash; {d.tiffin}</h3>
              <div className="checklist">
                {d.items.map((item) => {
                  const key = d.day + ":" + item;
                  return (
                    <label key={key}>
                      <input type="checkbox" checked={!!checked[key]} onChange={() => setChecked({ ...checked, [key]: !checked[key] })} />
                      <span className={checked[key] ? "done" : undefined}>{item}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          ))}
          <p className="kicker">All items together</p>
          <p className="combined-list">{shopping.combined.join(", ")}.</p>
        </section>
      )}

      <div className="journal">
        {(data?.meals || []).map((m) => (
          <article className="day-row" key={m.day}>
            <div className="day-photo">
              <img src={PHOTOS.tiffin[m.day]} alt={m.tiffin} loading="lazy" />
            </div>
            <div>
              <p className="day-name">{m.day}</p>
              <h3>{m.tiffin}</h3>
              <p style={{ margin: "4px 0" }}>{m.why}</p>
              <p className="iron-note">{m.ironNote}</p>
            </div>
            <div className="protein-chip">Protein<br /><b>about {m.protein}</b></div>
          </article>
        ))}
      </div>
      {!loading && !error && (data?.meals || []).length === 0 && (
        <div className="empty">No tiffin plan found. Check that the backend is running.</div>
      )}
    </div>
  );
}
