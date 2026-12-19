import {
  chmodSync,
  mkdirSync,
  readFileSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { dirname } from "node:path";

// Funniest one-line excuse an umbrella could give for vanishing
// in the rain. The umbrella speaks for itself and denies vanishing:
// its owner lent it to coworker Greg in October 2024, and it has
// been living in Greg's Honda trunk under two jumper cables ever
// since — never lost, just never returned.
const entry =
  "You lent me to your coworker Greg in October 2024, and I " +
  "have been living in his Honda trunk under two jumper cables " +
  "ever since.";

if (entry.length !== 128 || entry.length > 280) {
  throw new Error(`entry length ${entry.length} is not the pinned 128 (cap 280)`);
}
if (!entry.endsWith(".")) {
  throw new Error("entry must end with a period");
}
if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (entry !== entry.trim()) {
  throw new Error("entry must not have leading or trailing whitespace");
}

const out = process.env.ENTRY_OUT || "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, entry, "utf8");
chmodSync(out, 0o644);

const back = readFileSync(out, "utf8");
if (back !== entry) {
  throw new Error("entry read-back mismatch");
}
if (back.endsWith("\n") || back.endsWith("\r")) {
  throw new Error("output must not end with a newline");
}
if ((statSync(out).mode & 0o777) !== 0o644) {
  throw new Error("entry mode is not 0644");
}
