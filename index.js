const readline = require("readline");
const suggestionsData = require("./data/suggestions.json");

const { detectTags } = require("./engine/rules");
const { scoreSuggestions } = require("./engine/scorer");
const {
  loadHistory,
  saveHistory,
  updateHistory,
  decayHistory,
} = require("./engine/history");
const { selectTop } = require("./engine/selector");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function ask() {
  rl.question(
    "\n👉 Bạn đang cảm thấy gì? (gõ 'exit' để thoát)\n> ",
    (input) => {
      const cmd = input.trim().toLowerCase();

      // 🛑 điều kiện thoát
      if (cmd === "exit" || cmd === "quit" || cmd === "q") {
        console.log("👋 Tạm biệt!");
        rl.close();
        return;
      }

      const tagWeights = detectTags(input);

      const history = loadHistory();
      decayHistory(history);

      const scored = scoreSuggestions(suggestionsData, tagWeights, history);

      const result = selectTop(scored, 3);

      console.log("\n👉 Gợi ý cho bạn:\n");

      result.forEach((r, i) => {
        console.log(`${i + 1}. ${r.text}`);
        console.log(`   → ${r.reason}\n`);
      });

      updateHistory(history, result);
      saveHistory(history);

      // 🔁 lặp lại
      ask();
    },
  );
}

// 🚀 start
ask();
