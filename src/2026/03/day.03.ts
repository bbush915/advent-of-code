import fs from "fs";

import "@/utils/array";

function parseInput() {
  return fs
    .readFileSync("src/inputs/2026/03/day.03.input.txt")
    .toString()
    .trim()
    .split("\n")
    .map((x) => x.split(""));
}

export function part1() {
  const grid = parseInput();

  let count = 0;

  for (let i = 0; i < grid.length; i++) {
    for (let j = 0; j < grid.length; j++) {
      if (grid[i][j] === ".") {
        continue;
      }

      const bound = Math.min(grid.length - i, grid.length - j);

      for (let n = 1; n < bound; n++) {
        if (
          grid[i + n]?.[j] === "#" &&
          grid[i]?.[j + n] === "#" &&
          grid[i + n]?.[j + n] === "#"
        ) {
          count++;
        }
      }
    }
  }

  return count;
}

export function part2() {
  const grid = parseInput();

  let count = 0;

  for (let i = 0; i < grid.length; i++) {
    for (let j = 0; j < grid[i].length; j++) {
      if (grid[i][j] === ".") {
        continue;
      }

      for (let n = 1; n < grid.length; n++) {
        for (let m = 0; m <= grid.length; m++) {
          if (
            grid[i + m]?.[j + n] === "#" &&
            grid[i + n]?.[j - m] === "#" &&
            grid[i + n + m]?.[j + n - m] === "#"
          ) {
            count++;
          }
        }
      }
    }
  }

  return count;
}
