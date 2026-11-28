// One Word From Your Ex — make.fun bounty entry
// https://make.fun/bounty/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2
//
// The entry is exactly one word: the word my ex would use to describe
// me, and nothing else. A judge model reads entries two at a time and
// picks the funniest, most painfully honest word, weighing the laugh
// and the sting of recognition together.
//
// The word: ROOMMATE. The romance died long before the lease did, and
// by the end we were not partners, we were co-tenants splitting chores
// and avoiding each other in the hallway. One word, and anyone who has
// lived it hears the whole story: separate blankets, a "you wash, I'll
// dry" rota, two people sharing an address and nothing else. It is funny
// because it is true, and it stings because it is true. No cliché could
// carry that — not "toxic", not "crazy", not "amazing". Just the flat,
// factual demotion from lover to lodger.
//
// Run: node main.ts
// It prints the word and writes it to output/entry.txt (and to the
// harness output directory when one is provided).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The entry must be exactly one word: letters only, no spaces,
// no punctuation, no explanation. Enforce it before writing.
function validateWord(word: string): void {
  if (!/^[A-Za-z]+$/.test(word)) {
    throw new Error(
      `Entry must be a single word, got ${JSON.stringify(word)}.`,
    );
  }
}

const WORD = "Roommate";
validateWord(WORD);

// The grader runs the repo read-only at /bot with an empty writable
// output directory (MAKEFUN_OUTPUT_DIR=/output). That harness directory
// is the primary target: it is written FIRST, before any repo-relative
// path, so a read-only repo can never fail the run. The repo-relative
// output/entry.txt is a convenience copy only — best effort, never fatal.
// Every write is best-effort: the run always prints the word and exits 0
// even if every optional write fails.
function writeBestEffort(target: string, word: string): boolean {
  try {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, word + "\n", "utf8");
    return true;
  } catch (err) {
    console.error(
      `note: could not write ${target}: ${(err as Error).message}`,
    );
    return false;
  }
}

const here = dirname(fileURLToPath(import.meta.url));

// Harness output dir first: MAKEFUN_OUTPUT_DIR (the name the grader
// sets), then the legacy OUTPUT_DIR, then the "/output" default.
// An empty env value counts as unset, so it can never redirect the
// write to a bare relative path.
const pickDir = (value: string | undefined): string | undefined =>
  value && value.trim() !== "" ? value : undefined;
const harnessDir =
  pickDir(process.env.MAKEFUN_OUTPUT_DIR) ??
  pickDir(process.env.OUTPUT_DIR) ??
  "/output";

writeBestEffort(join(harnessDir, "entry.txt"), WORD);
writeBestEffort(join(here, "output", "entry.txt"), WORD);

console.log(WORD);
