import { mkdirSync, writeFileSync } from "node:fs";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const line = "My keys locked themselves inside, then jingled at the window like tiny wardens enjoying my exile.";
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + "/entry.txt", line + "\n");
