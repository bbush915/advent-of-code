import fs from "fs";

import { lpr } from "@/utils/number";

const WAYPOINTS = ["r", "o", "y", "g", "b", "v"];

function parseInput() {
  return fs
    .readFileSync("src/inputs/2026/02/day.02.input.txt")
    .toString()
    .trim()
    .split("")
    .map((x) => WAYPOINTS.indexOf(x));
}

export function part1() {
  const program = parseInput();

  let distance = 0;
  let location = 0;

  for (const waypoint of program) {
    distance += lpr(waypoint - location - 1, WAYPOINTS.length) + 1;
    location = waypoint;
  }

  return distance;
}

export function part2() {
  const program = parseInput();

  const frequencyLookup = program.reduce(
    (lookup, waypoint) => lookup.set(waypoint, (lookup.get(waypoint) ?? 0) + 1),
    new Map<number, number>(),
  );

  let distance = 0;
  let location = 0;

  for (let i = 0; i < WAYPOINTS.length; i++) {
    const waypoint = lpr(-i, WAYPOINTS.length);

    if (!frequencyLookup.has(waypoint)) {
      continue;
    }

    distance +=
      WAYPOINTS.length * ((frequencyLookup.get(waypoint) ?? 0) - 1) +
      lpr(waypoint - location - 1, WAYPOINTS.length) +
      1;
    location = waypoint;
  }

  return distance;
}
