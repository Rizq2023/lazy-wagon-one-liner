// Lazy one-liner entry: writes the single joke line to /output/entry.txt,
// after checking it against the gate (1-200 chars, not only whitespace,
// exactly one line), then reads it back to prove the bytes landed.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "I bought a $40 wagon to avoid carrying groceries 30 feet. " +
  "It lives in my trunk, so now it's two trips: groceries first, wagon second.";

function checkGate(text: string): void {
  if (text.trim().length === 0) throw new Error("entry is only whitespace");
  if (text.length < 1 || text.length > 200)
    throw new Error(`entry length ${text.length} outside 1..200`);
  if (text.includes("\n") || text.includes("\r"))
    throw new Error("entry must be a single line");
  if (text !== text.trim()) throw new Error("entry has stray outer whitespace");
}

checkGate(line);
const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, line + "\n", "utf8");

const readBack = readFileSync(outPath, "utf8").replace(/\n$/, "");
if (readBack !== line) throw new Error("read-back does not match the line");
checkGate(readBack);
console.log(readBack);
