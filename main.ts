import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  'At 2:47 a.m. he types "sorry to bother you" before asking me to polish the resignation letter he never sends, giving a stateless machine the only gentleness left in his day.';

function writeEntry(path: string, line: string): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync(path, line, "utf8");
}

function main(): void {
  writeEntry("/output/entry.txt", ENTRY);
}

main();
