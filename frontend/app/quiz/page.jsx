"use client";
import { useEffect, useState } from "react";
import { api, API_URL } from "../../lib/api";
import Icon from "../../components/Icons";
import { CheckMark, CrossMark } from "../../components/ScoreRing";

export default function QuizPage() {
  const [quiz, setQuiz] = useState(null);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    api("/api/quiz").then(setQuiz).catch(() => setError("Backend is not running. Start it first: cd backend, then node server.js (it runs at " + API_URL + ").")).finally(() => setLoading(false));
  }, []);

  async function submit() {
    setError("");
    try {
      const qs = quiz.questions;
      const arr = qs.map((q) => (answers[q.id] === undefined ? -1 : answers[q.id]));
      const data = await api("/api/quiz/submit", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ answers: arr }) });
      setResult(data);
    } catch (e) { setError(e.message); }
  }

  const answeredCount = Object.keys(answers).length;
  const total = quiz?.questions.length || 5;

  return (
    <div>
      <header className="page-head">
        <p className="kicker">Test yourself &mdash; then test again</p>
        <h1>Nutrition Quiz</h1>
        <p className="lead">5 questions on label reading, junk food and balanced diets. Take it now, learn from the answers, and take it again &mdash; the score should go up.</p>
      </header>
      {error && <div className="error">{error}</div>}
      {loading && <p className="loading">Loading the quiz…</p>}
      {!loading && !quiz && !error && <div className="empty">No quiz found. Check that the backend is running.</div>}

      {quiz && !result && (
        <div>
          <div className="progress">
            <div className="progress-track"><span style={{ width: (answeredCount / total) * 100 + "%" }}></span></div>
            <span className="progress-label">{answeredCount} of {total} answered</span>
          </div>
          {quiz.questions.map((q) => (
            <div className="paper-card quiz-card" key={q.id}>
              <p className="article-num">Question {q.id + 1} of {total}</p>
              <p className="quiz-q">{q.question}</p>
              {q.options.map((opt, i) => (
                <label key={i} className={"option" + (answers[q.id] === i ? " selected" : "")}>
                  <input type="radio" name={"q" + q.id} checked={answers[q.id] === i} onChange={() => setAnswers({ ...answers, [q.id]: i })} />
                  <span>{opt}</span>
                </label>
              ))}
            </div>
          ))}
          <button className="btn" style={{ marginTop: 18 }} onClick={submit}><Icon name="check" size={18} /> See my score</button>
        </div>
      )}

      {result && (
        <div>
          <div className="paper-card" style={{ textAlign: "center", padding: "28px 22px" }}>
            <p className="kicker">Your score</p>
            <p className="score-big" style={{ margin: "4px 0 8px" }}>{result.score}</p>
            <p className="lead" style={{ margin: "0 auto", maxWidth: 480 }}>
              {result.correct === result.total ? "Excellent — you know how to read a label." : result.correct >= 3 ? "Good — read the Learn cards and try again." : "A good start — read the Learn cards, then retake the quiz."}
            </p>
          </div>
          <div className="paper-card" style={{ marginTop: 16, paddingTop: 8, paddingBottom: 8 }}>
            {result.results.map((r) => (
              <div className="result-row" key={r.id}>
                {r.correct ? <CheckMark /> : <CrossMark />}
                <div>
                  <p style={{ margin: "0 0 4px" }}><strong>Question {r.id + 1}:</strong> {r.correct ? "Correct." : "Not quite — correct answer: " + r.correctOption}</p>
                  <p className="muted" style={{ margin: 0 }}>{r.explanation}</p>
                </div>
              </div>
            ))}
          </div>
          <button className="btn btn-secondary" style={{ marginTop: 16 }} onClick={() => { setResult(null); setAnswers({}); }}>Retake the quiz</button>
        </div>
      )}
    </div>
  );
}
