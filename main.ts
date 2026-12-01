// Sell Ice to a Penguin in One Line: writes one pitch line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sir, this isn't ice — it's a limited-edition, locally-sourced iceberg cube. Your neighbors already have three. And it's melting, so the price rises in five minutes.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`wrote ${[...line].length} chars`);
