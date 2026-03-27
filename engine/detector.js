const rules = require("../data/rules.json");
const normalize = require("./normalize");

function detectTags(input) {
  const normalized = normalize(input);

  return rules
    .filter((rule) => rule.keywords.some((k) => normalized.includes(k)))
    .map((rule) => ({
      tag: rule.tag,
      weight: rule.weight || 1,
    }));
}

module.exports = { detectTags };
