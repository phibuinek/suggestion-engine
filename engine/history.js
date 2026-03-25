const fs = require("fs");
const FILE = "history.json";

function loadHistory() {
  if (!fs.existsSync(FILE)) return {};
  return JSON.parse(fs.readFileSync(FILE));
}

function saveHistory(history) {
  fs.writeFileSync(FILE, JSON.stringify(history));
}

// decay để tránh bias
function decayHistory(history) {
  for (const key in history) {
    history[key] *= 0.9;
  }
}

function updateHistory(history, suggestions) {
  suggestions.forEach((s) => {
    history[s.text] = (history[s.text] || 0) + 1;
  });
}

module.exports = { loadHistory, saveHistory, updateHistory, decayHistory };
