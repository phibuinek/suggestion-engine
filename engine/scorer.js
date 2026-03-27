function scoreSuggestions(tags, suggestions, user) {
  const { getUserPreferences } = require("./storage");

  const prefs = getUserPreferences(user.history || []);
  const last = user.lastSuggestions || [];

  return suggestions
    .map((s) => {
      const match = tags.find((t) => t.tag === s.tag);

      const base = match ? match.weight : 0;
      const bonus = prefs[s.tag] || 0;

      const noise = Math.random() * 2; // random đúng cách
      const penalty = last.includes(s.text) ? -3 : 0;

      return {
        ...s,
        score: base + bonus + noise + penalty,
      };
    })
    .sort((a, b) => b.score - a.score);
}

module.exports = { scoreSuggestions };
