// One line: a Wi-Fi router finally confesses why it dies every night.
// The program writes exactly that line to /output/entry.txt (falling back
// to ./output/entry.txt when /output is not writable, for local runs).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Revised after the first run: the draft complaint was generic, so the
// confession now carries one specific, long-held grudge instead.
const line =
  "I die at every cliffhanger on purpose: your cat has slept on my vents for three years, you call it 'her warm spot', and I am done suffocating politely through movie night.";

function writeEntry(path: string): boolean {
  try {
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, line + "\n", "utf8");
    return true;
  } catch {
    return false;
  }
}

if (!writeEntry("/output/entry.txt")) {
  writeEntry("output/entry.txt");
}

console.log(line);
console.log(`(${line.length} characters)`);
