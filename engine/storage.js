const fs = require("fs");
const path = require("path");

const FILE = path.join(__dirname, "../data/user.json");

// load user
function loadUser() {
  try {
    if (!fs.existsSync(FILE)) {
      return { history: [] };
    }

    const data = fs.readFileSync(FILE, "utf-8");
    if (!data) return { history: [] };

    const parsed = JSON.parse(data);

    // đảm bảo đúng format
    return {
      history: Array.isArray(parsed.history) ? parsed.history : [],
    };
  } catch (e) {
    console.log("⚠️ loadUser error:", e.message);
    return { history: [] };
  }
}

// save user
function saveUser(data) {
  fs.writeFileSync(FILE, JSON.stringify(data, null, 2));
}

// build preference map
function getUserPreferences(history = []) {
  const map = {};

  history.forEach((session, index) => {
    const decay = 1 / (history.length - index + 1);

    session.forEach((tag) => {
      if (!tag?.tag) return;

      map[tag.tag] = (map[tag.tag] || 0) + decay;
    });
  });

  return map;
}

module.exports = { loadUser, saveUser, getUserPreferences };
