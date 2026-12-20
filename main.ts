import { mkdirSync, writeFileSync } from "node:fs";

const entry = "Can't come in, boss: my 6:17 cough woke the stairwell, Mrs. Chen arrived with soup, and you made her acting CEO — she's already cancelled your 9 a.m.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n");
console.log(entry);
