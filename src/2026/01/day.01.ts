import fs from "fs";

import "@/utils/array";

function parseInput() {
  return fs
    .readFileSync("src/inputs/2026/01/day.01.input.txt")
    .toString()
    .trim()
    .split("\n")
    .map(Number)
    .reduce(
      (lookup, id) => lookup.set(id, (lookup.get(id) ?? 0) + 1),
      new Map<number, number>(),
    );
}

export function part1() {
  return getProduct(compareDescending);
}

export function part2() {
  return getProduct(compareAscending);
}

function getProduct(
  comparator: (x: [number, number], y: [number, number]) => number,
) {
  const frequencyLookup = parseInput();

  return [...frequencyLookup.entries()]
    .sort(comparator)
    .slice(0, 3)
    .map((x) => x[0])
    .product();
}

function compareDescending(x: [number, number], y: [number, number]) {
  return y[1] - x[1];
}

function compareAscending(x: [number, number], y: [number, number]) {
  return x[1] - y[1];
}
