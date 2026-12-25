import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const text: string =
  "psst. your mug here. it's 3pm, i'm empty, you're buffering, and coffee is ten steps away. refill me before you reply-all to something dumb.";
const outputPath: string = "/output/entry.txt";

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, `${text}\n`, "utf8");
