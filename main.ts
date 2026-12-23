// The 2 AM Fridge Excuse.
// A good excuse reframes the crime as a public service performed
// in pyjamas, under fridge light, for the benefit of tomorrow.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Candidate = { line: string; denial: number; nobility: number; detail: number };

const candidates: Candidate[] = [
  { line: "The fridge was humming and I went to check it was not lonely.", denial: 3, nobility: 2, detail: 3 },
  { line: "I was not eating the leftovers at 2 AM; I was quality-testing them so tomorrow-me would not be poisoned by optimism.", denial: 5, nobility: 5, detail: 5 },
  { line: "Sleepwalking, but with excellent taste in cheese.", denial: 4, nobility: 1, detail: 3 },
  { line: "The leftovers expire soon and I am nothing if not a rescue service.", denial: 3, nobility: 4, detail: 3 },
];

const score = (c: Candidate): number => c.denial * 3 + c.nobility * 3 + c.detail * 2;

function check(line: string): string {
  if (line.includes("\n")) throw new Error("one excuse, delivered standing in fridge light");
  if (!line.includes("not eating")) throw new Error("deny first, explain second");
  if (!line.includes("tomorrow-me")) throw new Error("someone must benefit from this heroism");
  if (line.length > 130) throw new Error("nobody believes a long excuse at 2 AM");
  return line;
}

const ranked = [...candidates].sort((a, b) => score(b) - score(a));
if (score(ranked[0]) - score(ranked[1]) < 4) throw new Error("no clear winner");
const entry = check(ranked[0].line);

const folder = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(folder, { recursive: true });
writeFileSync(join(folder, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
