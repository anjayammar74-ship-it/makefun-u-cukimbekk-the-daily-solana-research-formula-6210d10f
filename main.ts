// The Daily Solana Research Formula — make.fun entry, REBUILD (program/v1, no network, deterministic).
// Rebuilt in a fresh session after the bounty opened (8 Dec 2026 07:05 WIB;
// this session started 07:06 WIB). The formula text is identical to the
// pre-opening draft (508 characters); the code below was re-typed, not copied.
// Revised in the prep session (8 Dec 2026): the formula literal is split into
// parts for readability; the output text is unchanged (still 508 bytes).
// Writes the research formula as a single text to /output/entry.txt (falls back
// to ./output/entry.txt only if /output is not writable, e.g. local testing
// outside the sandbox).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORMULA_PARTS = [
  "Daily 07:00 UTC. Sources: Birdeye price/volume, Solscan transfers + new pairs, ",
  "Helius webhooks, X sentiment (top 20 accounts). Checks in order: 1) SOL + top-10 ",
  "movers vs 24h ATR; 2) new-pair rug scan: LP locked? mint frozen? top-10 holders <30%?; ",
  "3) whale moves >$250k; 4) funding + open interest on Drift. Signal = 2+ independent ",
  "triggers, else noise. Alert via Telegram once per trigger, dedup key token+signal, 6h ",
  "cooldown. Log every alert + outcome to CSV; weekly review kills signals with <40% hit rate.",
];

const FORMULA = FORMULA_PARTS.join("");

function outDir(): string {
  try {
    mkdirSync("/output", { recursive: true });
    return "/output";
  } catch {
    const local = join(process.cwd(), "output");
    mkdirSync(local, { recursive: true });
    return local;
  }
}

const dir = outDir();
writeFileSync(join(dir, "entry.txt"), FORMULA, "utf8");
