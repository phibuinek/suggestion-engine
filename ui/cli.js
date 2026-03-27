const readline = require("readline");
const { recommend } = require("../services/recommendation.service");

function startCLI() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  function ask() {
    rl.question("\nBạn đang cảm thấy gì? (gõ 'exit' để thoát)\n> ", (input) => {
      if (input.toLowerCase() === "exit") {
        console.log("👋 Tạm biệt!");
        return rl.close();
      }

      const { tags, results } = recommend(input);

      console.log("\n🧠 Tags detect:");
      if (tags.length === 0) {
        console.log("- Không nhận diện được cảm xúc rõ ràng");
      } else {
        tags.forEach((t) => {
          console.log(`- ${t.tag} (${t.weight})`);
        });
      }

      console.log("\n💡 Gợi ý cho bạn:\n");

      results.forEach((r, i) => {
        console.log(`${i + 1}. ${r.text}`);
        console.log(`   → ${r.reason}\n`);
      });

      ask();
    });
  }

  ask();
}

module.exports = { startCLI };
