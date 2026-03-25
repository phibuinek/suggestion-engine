function normalize(text) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

const keywordMap = {
  chán: ["chan_nan", 2],
  chan: ["chan_nan", 2],
  "chán nản": ["chan_nan", 3],
  "chan nan": ["chan_nan", 3],

  buồn: ["buon", 2],
  buon: ["buon", 2],
};

function detectTags(input) {
  input = normalize(input);

  const tags = {};

  for (const key in keywordMap) {
    if (input.includes(normalize(key))) {
      const [tag, weight] = keywordMap[key];
      tags[tag] = (tags[tag] || 0) + weight;
    }
  }

  return tags;
}

module.exports = { detectTags };
