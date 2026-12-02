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

  while (true) {
    let waypoint: number | undefined;

    for (let i = 0; i < WAYPOINTS.length; i++) {
      const waypoint_ = lpr(location - i, WAYPOINTS.length);

      if ((frequencyLookup.get(waypoint_) ?? 0) > 0) {
        waypoint = waypoint_;
        break;
      }
    }

    if (waypoint === undefined) {
      break;
    }

    distance += lpr(waypoint - location - 1, WAYPOINTS.length) + 1;
    location = waypoint;

    frequencyLookup.set(location, frequencyLookup.get(location)! - 1);
  }

  return distance;
}
