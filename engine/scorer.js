function scoreSuggestions(suggestions, tagWeights, history) {
  return suggestions.map((s) => {
    let score = 0;

    // tag matching có weight
    if (tagWeights[s.tag]) {
      score += tagWeights[s.tag] * 15;
    }

    // personalization (có decay)
    if (history[s.text]) {
      score += history[s.text] * 1.5;
    }

    // diversity boost
    if (!history[s.text]) {
      score += 5;
    }

    // randomness nhỏ
    score += Math.random() * 0.5;

    return { ...s, score };
  });
}

module.exports = { scoreSuggestions };
