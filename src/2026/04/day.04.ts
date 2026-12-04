import fs from "fs";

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

  let instructions = 0;

  for (const barcode of barcodes) {
    outer: for (let i = 0; i < barcode.length; i++) {
      for (let j = 0; j <= i; j++) {
        const characters = new Set<string>();

        for (let k = 0; k < barcode.length; k += i + 1) {
          if (barcode[j + k] && barcode[j + k] !== "?") {
            characters.add(barcode[j + k]);
          }
        }

        if (characters.size > 1) {
          continue outer;
        }
      }

      instructions += i + 1;
      break;
    }
  }

  return instructions;
}

export function part2() {
  const barcodes = parseInput();

  const barcode = barcodes.flat();

  let instructions = 0;

  outer: for (let i = 0; i < barcode.length; i++) {
    for (let j = 0; j <= i; j++) {
      const characters = new Set<string>();

      for (let k = 0; k < barcode.length; k += i + 1) {
        if (barcode[j + k] && barcode[j + k] !== "?") {
          characters.add(barcode[j + k]);
        }
      }

      if (characters.size > 1) {
        continue outer;
      }
    }

    instructions += i + 1;
    break;
  }

  return instructions;
}
