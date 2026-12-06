"use client";
import { useEffect, useState } from "react";
import { api, API_URL } from "../../lib/api";
import { PHOTOS } from "../../lib/photos";

export default function LearnPage() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    api("/api/learn").then(setData).catch(() => setError("Backend is not running. Start it first: cd backend, then node server.js (it runs at " + API_URL + ").")).finally(() => setLoading(false));
  }, []);

  const cards = data?.cards || [];
  const feature = cards[0];
  const rest = cards.slice(1);

  return (
    <div>
      <header className="page-head">
        <p className="kicker">Short reads for busy parents</p>
        <h1>Learn in 2 minutes</h1>
        <p className="lead">Nine short pieces on what actually matters for a school child&rsquo;s food &mdash; no jargon, no lectures, just the numbers and the trick to remember.</p>
      </header>
      {error && <div className="error">{error}</div>}
      {loading && <p className="loading">Loading lessons…</p>}
      {!loading && cards.length === 0 && !error && <div className="empty">No lessons found. Check that the backend is running.</div>}

      {feature && (
        <article className="feature-article">
          <img src={PHOTOS.learn[0]} alt="A protein-rich plate" />
          <div className="feature-body">
            <p className="article-num">Lesson 01 &middot; The cover story</p>
            <h2>{feature.title}</h2>
            <p>{feature.body}</p>
          </div>
        </article>
      )}

      <div className="article-grid">
        {rest.map((c, i) => (
          <article className="article" key={c.title}>
            <img src={PHOTOS.learn[i + 1]} alt="" loading="lazy" />
            <div className="article-body">
              <p className="article-num">Lesson {String(i + 2).padStart(2, "0")}</p>
              <h3>{c.title}</h3>
              <p>{c.body}</p>
            </div>
          </article>
        ))}
      </div>
      {data && <p className="muted" style={{ marginTop: 20 }}>{data.note}</p>}
    </div>
  );
}
