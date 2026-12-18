// One Line: The Fridge at Midnight — hand-in program.
// Default-exported single function returning the entry line; when run
// directly it prints the line, and if MAKEFUN_OUTPUT_DIR is set it also
// writes the line there as line.txt. Node standard library only.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

export default function fridgeAtMidnight(): string {
  const line =
    "At midnight, I eat shredded cheese by the handful in the fridge light, confirming my cat's long-held theory that the house is haunted by a goblin with a mortgage.";
  const out = process.env.MAKEFUN_OUTPUT_DIR;
  if (out) {
    mkdirSync(out, { recursive: true });
    writeFileSync(join(out, 'line.txt'), line + '\n');
  }
  return line;
}

if (process.argv[1]?.endsWith('main.ts')) {
  console.log(fridgeAtMidnight());
}
