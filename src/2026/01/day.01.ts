import fs from "fs";

function parseInput() {
  return fs
    .readFileSync("src/inputs/2026/01/day.01.input.txt")
    .toString()
    .trim()
    .split("\n")
    .map((x) => x);
}

export function part1() {
  const input = parseInput();

  return 0;
}

export function part2() {
  return 0;
}
