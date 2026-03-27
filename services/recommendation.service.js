const { detectTags } = require("../engine/detector");
const { scoreSuggestions } = require("../engine/scorer");
const { pickSuggestions } = require("../engine/suggester");
const { loadUser, saveUser } = require("../engine/storage");
const suggestions = require("../data/suggestions.json");

function recommend(input) {
  const tags = detectTags(input);
  const user = loadUser();

  const scored = scoreSuggestions(tags, suggestions, user);
  const results = pickSuggestions(scored, user);

  // save history
  user.history.push(tags);
  user.lastSuggestions = results.map((r) => r.text);

  saveUser(user);

  return { tags, results };
}

module.exports = { recommend };
