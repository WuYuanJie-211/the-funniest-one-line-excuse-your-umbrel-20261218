import {
  chmodSync,
  mkdirSync,
  readFileSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { dirname } from "node:path";

// Funniest one-line excuse an umbrella could give for vanishing
// in the rain. The umbrella speaks for itself and denies leaving
// its owner: the wind promoted it to kite in the middle of the
// storm and forgot the paperwork, so it is still the same
// umbrella, only working from the sky now.
const entry =
  "I didn't leave you in the rain — the wind promoted me to " +
  "kite mid-storm and forgot the paperwork, so I'm still your " +
  "umbrella, just working from the sky.";

if (entry.length < 1 || entry.length > 280) {
  throw new Error(`entry length ${entry.length} outside 1..280`);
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
if ((statSync(out).mode & 0o777) !== 0o644) {
  throw new Error("entry mode is not 0644");
}
