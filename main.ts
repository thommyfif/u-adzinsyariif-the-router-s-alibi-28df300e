// The Router's Alibi: one comedic line, <=140 chars, in a WiFi router's
// voice explaining why it dropped the connection at the worst moment.
// The program writes the judged text to /output/entry.txt.
//
// The line's move: the router is the one who cracked — it got nervous
// watching the user do well and fainted. No reboot gag, no microwave.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

process.umask(0o022);

const line =
  "You were doing so well in that interview I got nervous for you and fainted.";

if (line.length < 1 || line.length > 140 || line.includes("\n")) {
  throw new Error(`entry line must be one line of 1-140 characters, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
chmodSync(outDir, 0o755);
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, line, "utf8");
chmodSync(outFile, 0o644);
