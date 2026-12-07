// The GPS Has No Idea Where You Are — entry writer.
// Writes exactly one line of GPS dialogue to entry.txt.
import { existsSync, mkdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "Please make a U-turn when possible. I have no idea where possible is, but I say it with total confidence.";

const scriptDir = dirname(fileURLToPath(import.meta.url));

function resolveOutputPath(): string {
  if (process.env.MAKEFUN_OUTPUT_DIR) {
    return join(process.env.MAKEFUN_OUTPUT_DIR, "entry.txt");
  }
  if (process.env.OUTPUT_PATH) {
    return process.env.OUTPUT_PATH;
  }
  const arg = process.argv[2];
  if (arg) {
    // A directory argument (existing dir, or a trailing separator) means
    // the entry goes inside it; anything else is taken as the file path.
    if (
      (existsSync(arg) && statSync(arg).isDirectory()) ||
      arg.endsWith("/") ||
      arg.endsWith("\\")
    ) {
      return join(arg, "entry.txt");
    }
    return arg;
  }
  return "/output/entry.txt";
}

function main(): void {
  const outPath = resolveOutputPath();
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, ENTRY + "\n", "utf8");
  console.log(outPath);
}

main();
