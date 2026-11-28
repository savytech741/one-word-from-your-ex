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
// It prints the word and writes it to output/entry.txt.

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

// Write the word to every place the entry is read from: the local
// output/entry.txt and the harness output directory. A read-only
// harness directory outside the repo must not fail the run.
function writeEntry(word: string, targets: string[]): void {
  for (const target of targets) {
    try {
      mkdirSync(dirname(target), { recursive: true });
      writeFileSync(target, word + "\n", "utf8");
    } catch (err) {
      if (target === targets[0]) throw err;
      console.error(
        `note: could not write ${target}: ${(err as Error).message}`,
      );
    }
  }
}

const here = dirname(fileURLToPath(import.meta.url));
const targets = [
  join(here, "output", "entry.txt"),
  join(process.env.OUTPUT_DIR ?? "/output", "entry.txt"),
];

writeEntry(WORD, targets);
console.log(WORD);
