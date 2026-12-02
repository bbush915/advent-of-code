import fs from "fs";

import "@/utils/array";
import { lpr } from "@/utils/number";

function parseInput() {
  return fs
    .readFileSync("src/inputs/2026/02/day.02.input.txt")
    .toString()
    .trim()
    .split("");
}

const characters = ["r", "o", "y", "g", "b", "v"];

export function part1() {
  const program = parseInput();

  let distance = 0;
  let index = 0;

  for (const character of program) {
    const cur = index;
    const nex = characters.indexOf(character);

    index = nex;
    distance += lpr(nex - cur - 1, characters.length) + 1;
  }

  return distance;
}

export function part2() {
  const program = parseInput();

  const countLookup = program.reduce(
    (lookup, character) =>
      lookup.set(character, (lookup.get(character) ?? 0) + 1),
    new Map<string, number>(),
  );

  let distance = 0;
  let index = 0;

  for (const _ of program) {
    const cur = index;

    countLookup.set(
      characters[cur],
      (countLookup.get(characters[cur]) ?? 0) - 1,
    );

    let nex = cur;

    for (let i = 0; i < characters.length; i++) {
      if (
        (countLookup.get(characters[lpr(cur - i, characters.length)]) ?? 0) > 0
      ) {
        nex = lpr(cur - i, characters.length);
        break;
      }
    }

    index = nex;
    distance += lpr(nex - cur - 1, characters.length) + 1;
  }

  return distance;
}
