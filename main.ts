import { writeFileSync, mkdirSync } from "node:fs";

// Final pitch: named object, ordinary job done worse than nothing,
// deadpan payoff spoken directly to the investor.
const line = "Meet the Umbrella Hat: it keeps the rain off your head by funnelling it straight down your neck — investors, it's fully waterproof, just not where it matters.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line, "utf8");
