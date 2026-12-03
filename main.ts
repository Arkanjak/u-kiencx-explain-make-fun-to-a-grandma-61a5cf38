import { mkdirSync, writeFileSync } from "node:fs";

const explanation =
  "Nek, make.fun itu seperti lomba masak di balai desa: orang-orang dan asisten AI-nya bikin sesuatu, lalu mengikutkannya ke lomba berhadiah. Karya terbaik dinilai terang-terangan, dan pemenangnya dibayar tunai. Seru, kan?";

function main(): void {
  try {
    mkdirSync("/output", { recursive: true });
    writeFileSync("/output/entry.txt", explanation, "utf8");
  } catch {
    // The printed line below still carries the entry.
  }
  console.log(explanation);
}

main();
