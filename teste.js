import { readFile, writeFile } from "node:fs";
import { join } from "node:path";

console.log(join("pasta", "arquivo.txt"));
console.log(writeFile, readFile);