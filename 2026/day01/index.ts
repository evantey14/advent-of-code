import { join } from "path";

const args = Bun.argv.slice(2);
const input = args[0] ?? "example";

const file = await Bun.file(join(import.meta.dir, `${input}.txt`)).text();
const lines = file.split("\n").filter((l) => l.length > 0);

const counts: Record<string, number> = {};

lines.forEach((value) => {
  if (counts[value] != null) {
    counts[value] += 1;
  } else {
    counts[value] = 1;
  }
});

const topThree = Object.entries(counts)
  .sort((a, b) => b[1] - a[1])
  .slice(0, 3)
  .map((entry) => parseInt(entry[0]));

console.log((topThree[0] ?? 0) * (topThree[1] ?? 0) * (topThree[2] ?? 0));

const bottomThree = Object.entries(counts)
  .sort((a, b) => a[1] - b[1])
  .slice(0, 3)
  .map((entry) => parseInt(entry[0]));

console.log((bottomThree[0] ?? 0) * (bottomThree[1] ?? 0) * (bottomThree[2] ?? 0));
