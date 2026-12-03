import fs from "fs";

import { toKey } from "@/utils/common";

enum Cell {
  TREE = "#",
  GROUND = ".",
}

function parseInput() {
  const grid = fs
    .readFileSync("src/inputs/2026/03/day.03.input.txt")
    .toString()
    .trim()
    .split("\n")
    .map((x) => x.split("") as Cell[]);

  const trees: [number, number][] = [];
  const lookup = new Set<string>();

  for (let i = 0; i < grid.length; i++) {
    for (let j = 0; j < grid.length; j++) {
      if (grid[i][j] === Cell.TREE) {
        const key = toKey([i, j]);

        trees.push([i, j]);
        lookup.add(key);
      }
    }
  }

  return { trees, lookup };
}

export function part1() {
  return countSquares(isPossibleGridAlignedSquare);
}

export function part2() {
  return countSquares(isPossibleRotatedSquare);
}

function countSquares(
  isPossibleSquare: (x: [number, number], y: [number, number]) => boolean,
) {
  const { trees, lookup } = parseInput();

  let count = 0;

  for (let i = 0; i < trees.length; i++) {
    for (let j = i + 1; j < trees.length; j++) {
      if (!isPossibleSquare(trees[i], trees[j])) {
        continue;
      }

      const x = trees[i][0];
      const y = trees[i][1];

      const dx = trees[j][0] - trees[i][0];
      const dy = trees[j][1] - trees[i][1];

      if (
        lookup.has(toKey([x + dy, y - dx])) &&
        lookup.has(toKey([x + dx + dy, y + dy - dx]))
      ) {
        count++;
      }
    }
  }

  return count;
}

function isPossibleGridAlignedSquare(x: [number, number], y: [number, number]) {
  return x[0] === y[0];
}

function isPossibleRotatedSquare(x: [number, number], y: [number, number]) {
  return x[0] <= y[0] && x[1] < y[1];
}
