import { join } from "path";

const args = Bun.argv.slice(2);
const input = args[0] ?? "example";

const file = await Bun.file(join(import.meta.dir, `${input}.txt`)).text();
const lines = file.split("\n").filter((l) => l.length > 0);
console.log(lines);
