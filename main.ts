import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "By December 2027, AI agents will originate more than half of all stablecoin transactions, paying each other for data and compute without human approval.";

const outputPath = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
writeFileSync(outputPath, `${line}\n`, "utf8");
