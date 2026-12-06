import Icon from "./Icons";

const BAND_COLOR = { green: "#2e7d32", amber: "#b45309", red: "#c62828" };
export const BAND_WORD = { green: "Good choice", amber: "Okay sometimes", red: "Once in a while" };

// Circular score ring — the overall traffic-light verdict as one bold mark.
export function ScoreRing({ band, label, size = 150 }) {
  const color = BAND_COLOR[band] || BAND_COLOR.amber;
  const stroke = 11;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const frac = band === "green" ? 0.92 : band === "amber" ? 0.6 : 0.3;
  return (
    <svg className="ring" width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label={"Overall score: " + label}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#efe6d3" strokeWidth={stroke} />
      <circle
        cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={stroke}
        strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - frac)}
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
      />
      <text x="50%" y="47%" textAnchor="middle" dominantBaseline="middle" className="ring-label" fontSize={size * 0.17} fill={color}>{label}</text>
      <text x="50%" y="64%" textAnchor="middle" dominantBaseline="middle" fontSize={size * 0.085} fill="#7a6f5e" fontWeight="600">{BAND_WORD[band]}</text>
    </svg>
  );
}

// One nutrient's bar: amount vs the red threshold, coloured by its band.
export function NutrientBar({ label, value, unit, band, pct }) {
  return (
    <div className="nutrient">
      <div className="nutrient-top">
        <span><b>{label}</b> &nbsp;<span className="muted">{value}{unit} per 100g</span></span>
        <span className={"band-word " + band}>
          <span className={"dot dot-" + band}></span>
          {band === "green" ? "Low" : band === "amber" ? "Medium" : "High"}
        </span>
      </div>
      <div className={"bar bar-" + band}><span style={{ width: Math.min(100, pct) + "%" }}></span></div>
    </div>
  );
}

// Small traffic-light dot + word, used in lists.
export function BandTag({ band, label }) {
  return (
    <span className={"badge badge-" + band}>{label}</span>
  );
}

export function CheckMark() {
  return <span className="result-mark right"><Icon name="check" size={16} /></span>;
}
export function CrossMark() {
  return <span className="result-mark wrong"><Icon name="x" size={15} /></span>;
}
