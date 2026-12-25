// SPDX-License-Identifier: MIT

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

export const TEXT =
  "psst. your mug here. it's 3pm, i'm empty, you're buffering, and coffee is ten steps away. refill me before you reply-all to something dumb.";

export const SLUG =
  "u-luna-dev-empty-mug-3-pm-the-refill-text-08ecb2fd";

export const OUTPUT_PATH = "/output/entry.txt";

export function main(): string {
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, TEXT + "\n", "utf8");
  console.log(TEXT);
  return TEXT;
}

main();
