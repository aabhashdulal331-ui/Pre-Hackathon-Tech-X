// Person 3 owns this file.
// Prototype heuristic for a hackathon demonstration ONLY.
// It is not trained, calibrated or validated and must not be used as an official warning.
export function riskFrom(rainfallNext24HoursMm, riverStation) {
  const rainScore = Math.min(55, Math.max(0, rainfallNext24HoursMm) * 2.2);
  const riverScore = riverStation
    ? Math.min(45, (riverStation.level / riverStation.danger) * 45)
    : 10;
  const score = Math.round(rainScore + riverScore);
  return {
    score,
    label: score >= 70 ? 'High' : score >= 40 ? 'Moderate' : 'Low',
    note: score >= 70
      ? 'Conditions deserve close attention. Check official warnings.'
      : score >= 40
        ? 'Monitor rainfall and official river updates.'
        : 'Continue monitoring; a low score is not a guarantee of safety.'
  };
}
