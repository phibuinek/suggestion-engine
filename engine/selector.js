function selectTop(scored, n = 3) {
  const result = [];
  const usedTags = new Set();

  for (const s of scored.sort((a, b) => b.score - a.score)) {
    // tránh trùng tag
    if (!usedTags.has(s.tag)) {
      result.push(s);
      usedTags.add(s.tag);
    }

    if (result.length === n) break;
  }

  return result;
}

module.exports = { selectTop };
