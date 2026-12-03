import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I dropped your job interview because the microwave filed for custody of the 2.4GHz band, and honestly, its lawyer scares me.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
