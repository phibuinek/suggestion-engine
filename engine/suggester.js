function weightedRandom(arr) {
  const total = arr.reduce((sum, i) => sum + i.score, 0);
  let rand = Math.random() * total;

  for (const item of arr) {
    rand -= item.score;
    if (rand <= 0) return item;
  }

  return arr[0];
}

function pickSuggestions(scored, user, limit = 3) {
  const last = user.lastSuggestions || [];

  const filtered = scored.filter((s) => !last.includes(s.text));
  const pool = filtered.length ? [...filtered] : [...scored];

  const result = [];

  for (let i = 0; i < limit && pool.length > 0; i++) {
    const pick = weightedRandom(pool);
    result.push(pick);

    const index = pool.indexOf(pick);
    if (index !== -1) pool.splice(index, 1);
  }

  return result;
}

module.exports = { pickSuggestions };
