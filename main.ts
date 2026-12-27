// make.fun entry: coffee machine excuse for being slow on Monday, first-person voice (91 chars).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE: string =
  "Your coffee is coming. I spent the weekend unplugged and I'm still emotionally in Saturday.";

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY_LINE, "utf8");
