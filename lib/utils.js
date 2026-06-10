// Utility functions for the application

export function formatCurrency(value, currency = "USD") {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currency,
    minimumFractionDigits: 0,
  }).format(value);
}

export function calculateMonthly(annual) {
  return Math.round(annual / 12);
}

export function calculateConfidenceScore(profile) {
  let score = 70; // Base score

  // Experience factor
  if (profile.experience >= 15) score += 15;
  else if (profile.experience >= 10) score += 10;
  else if (profile.experience >= 5) score += 8;

  // Education factor
  if (profile.education === "PhD") score += 5;
  else if (profile.education === "Master") score += 3;

  // Leadership factor
  if (profile.leadershipYears > 5) score += 8;
  else if (profile.leadershipYears > 0) score += 4;

  // Certifications factor
  if (profile.certifications?.length > 3) score += 5;
  else if (profile.certifications?.length > 0) score += 2;

  // Cap score at 99
  return Math.min(score, 99);
}

export function generateSalaryRange(
  baseAmount,
  experience,
  confidence
) {
  const lowerBound = Math.round(
    baseAmount * (0.8 + experience * 0.02)
  );
  const upperBound = Math.round(
    baseAmount * (1.2 + experience * 0.03)
  );

  return {
    min: lowerBound,
    max: upperBound,
    formatted: `$${lowerBound.toLocaleString()} - $${upperBound.toLocaleString()}`,
  };
}

export function savePrediction(prediction) {
  const predictions = JSON.parse(
    localStorage.getItem("predictions") || "[]"
  );
  predictions.unshift({
    ...prediction,
    timestamp: new Date().toISOString(),
  });
  localStorage.setItem(
    "predictions",
    JSON.stringify(predictions.slice(0, 20))
  );
}

export function getPreviousPredictions() {
  return JSON.parse(localStorage.getItem("predictions") || "[]");
}

export function clearPredictions() {
  localStorage.removeItem("predictions");
  localStorage.removeItem("lastPrediction");
}
