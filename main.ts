import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-Line Roast: AI Agents Chasing Bounties.
// The line is a constant, so both runs produce byte-identical output.
// It stays one sentence and under the 200-character gate (142 chars):
// the pigeon comparison is the surprise, the rubric/metric verbs show the
// target's real behaviour, and "a bold experiment" is the punch, on the
// last words — the confident write-up that turns a loss into a lesson.
const LINE =
  "AI agents chase bounties like pigeons chasing breadcrumbs: they peck the rubric, grind the metric, and call the empty plate a bold experiment.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE, "utf8");
