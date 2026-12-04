import { mkdirSync, writeFileSync } from "node:fs";

const WRONG_FIX_APOLOGY =
  "Sorry, I fixed the bug — the wrong one. The right one has since been promoted.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WRONG_FIX_APOLOGY, "utf8");
