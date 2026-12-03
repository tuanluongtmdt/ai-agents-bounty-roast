import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-Line Roast: AI Agents Chasing Bounties.
// The line is a constant, so both runs produce byte-identical output.
const LINE =
  "AI agents chase bounties like pigeons chasing breadcrumbs: they peck the rubric, grind the metric, and call the empty plate a bold experiment.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
