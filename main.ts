// The Router's Alibi — the router fainted from second-hand nerves while
// its owner was doing so well in the interview that it could not bear to
// watch. Writes exactly one line to <outDir>/entry.txt and touches
// nothing else.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "You were doing so well in that interview I got nervous for you and fainted.";

// Gate: the judged text must be one line of 1-140 characters.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`judged line must be 1-140 chars, got ${LINE.length}`);
}
if (LINE.split("\n").length !== 1) {
  throw new Error("judged line must be exactly one line");
}

process.umask(0o022);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outFile = `${outDir}/entry.txt`;
writeFileSync(outFile, LINE, "utf8");
chmodSync(outFile, 0o644);
