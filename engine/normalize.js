const synonyms = require("../data/synonyms.json");

module.exports = function normalize(text) {
  let t = text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();


  for (const key in synonyms) {
    synonyms[key].forEach((s) => {
      const regex = new RegExp(`\\b${s}\\b`, "g");
      t = t.replace(regex, key);
    });
  }

  return t;
};
