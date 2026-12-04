import fs from "fs";

import "@/utils/array";

function parseInput() {
  return fs
    .readFileSync("src/inputs/2026/04/day.04.input.txt")
    .toString()
    .trim()
    .split("\n")
    .map((x) => x.split(""));
}

export function part1() {
  const barcodes = parseInput();

  return barcodes.map(getMinimumInstructions).sum();
}

export function part2() {
  const barcodes = parseInput();

  return getMinimumInstructions(barcodes.flat());
}

function getMinimumInstructions(barcode: string[]): number {
  for (let i = 0; i < barcode.length; i++) {
    let valid = true;

    for (let j = 0; j <= i; j++) {
      const characters = new Set<string>();

      let k = 0;

      while (j + k < barcode.length) {
        if (barcode[j + k] !== "?") {
          characters.add(barcode[j + k]);
        }

        k += i + 1;
      }

      if (characters.size > 1) {
        valid = false;
        break;
      }
    }

    if (valid) {
      return i + 1;
    }
  }

  throw new Error("unreachable");
}
