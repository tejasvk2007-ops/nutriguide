// NutriParent scoring — UK FSA traffic-light thresholds, per 100g.
// Sugar: green <=5g, amber 5-22.5g, red >22.5g
// Total fat: green <=3g, amber 3-17.5g, red >17.5g
// Saturated fat: green <=1.5g, amber 1.5-5g, red >5g
// Salt: green <=0.3g, amber 0.3-1.5g, red >1.5g
// Overall = the worst (reddest) nutrient. This is a guide, not a medical diagnosis.
function band(value, greenMax, amberMax) {
  if (value <= greenMax) return "green";
  if (value <= amberMax) return "amber";
  return "red";
}

function scoreFood(values) {
  const sugar = Number(values.sugar) || 0;
  const fat = Number(values.fat) || 0;
  const saturatedFat = Number(values.saturatedFat) || 0;
  const salt = Number(values.salt) || 0;
  const scores = {
    sugar: band(sugar, 5, 22.5),
    fat: band(fat, 3, 17.5),
    saturatedFat: band(saturatedFat, 1.5, 5),
    salt: band(salt, 0.3, 1.5),
  };
  const order = { green: 0, amber: 1, red: 2 };
  let overall = "green";
  for (const k of Object.keys(scores)) {
    if (order[scores[k]] > order[overall]) overall = scores[k];
  }
  const verdicts = {
    green: "Good choice — low in sugar, salt and unhealthy fat. Fine for a regular tiffin or snack.",
    amber: "Okay sometimes — some sugar, salt or fat is on the higher side. Keep the portion small and don't make it a daily habit.",
    red: "Best only once in a while — high in sugar, salt or unhealthy fat. Choose a healthier swap most days.",
  };
  const labels = { green: "Green", amber: "Amber", red: "Red" };
  return { scores, overall, overallLabel: labels[overall], verdict: verdicts[overall] };
}

module.exports = { scoreFood, band };
