import fs from "fs";

import "@/utils/array";

enum ButtonTypes {
  APPEND,
  MULTIPLY,
  DIVIDE,
  REPLACE,
  CONVERT,
  BACKSPACE,
}

type Button =
  | {
      type: ButtonTypes.APPEND | ButtonTypes.MULTIPLY | ButtonTypes.DIVIDE;
      value: number;
    }
  | {
      type: ButtonTypes.REPLACE;
      from: number;
      to: number;
    }
  | {
      type: ButtonTypes.CONVERT | ButtonTypes.BACKSPACE;
    };

type Node = {
  depth: number;
  value: number;
};

function parseInput() {
  return fs
    .readFileSync("src/inputs/2026/05/day.05.input.txt")
    .toString()
    .trim()
    .split(" ")
    .map(parseButton);
}

function parseButton(value: string): Button {
  if (value.match(/\[\d\]/)) {
    return { type: ButtonTypes.APPEND, value: Number(value[1]) };
  }

  if (value.match(/\[\*\d\]/)) {
    return { type: ButtonTypes.MULTIPLY, value: Number(value[2]) };
  }

  if (value.match(/\[\/\d\]/)) {
    return { type: ButtonTypes.DIVIDE, value: Number(value[2]) };
  }

  if (value.match(/\[\d\->\d\]/)) {
    return {
      type: ButtonTypes.REPLACE,
      from: Number(value[1]),
      to: Number(value[4]),
    };
  }

  if (value === "[oct]") {
    return { type: ButtonTypes.CONVERT };
  }

  if (value === "[bksp]") {
    return { type: ButtonTypes.BACKSPACE };
  }

  throw new Error("could not parse button");
}

export function part1() {
  return getReachableSum(3);
}

export function part2() {
  return getReachableSum(null);
}

function getReachableSum(depth: number | null) {
  const buttons = parseInput();

  const numbers = new Set<number>();

  const queue: Node[] = [{ depth: 0, value: 0 }];

  while (queue.length) {
    const node = queue.pop()!;

    if (depth && node.depth > depth) {
      continue;
    }

    numbers.add(node.value);

    for (const button of buttons) {
      const value = evaluate(node.value, button);

      if (!depth && (numbers.has(value) || value >= 10_000)) {
        continue;
      }

      queue.push({ depth: node.depth + 1, value });
    }
  }

  return [...numbers.values()].sum();
}

function evaluate(value: number, button: Button) {
  switch (button.type) {
    case ButtonTypes.APPEND: {
      return Number(String(value) + String(button.value));
    }

    case ButtonTypes.MULTIPLY: {
      return value * button.value;
    }

    case ButtonTypes.DIVIDE: {
      return Math.floor(value / button.value);
    }

    case ButtonTypes.REPLACE: {
      return Number(
        String(value).replaceAll(String(button.from), String(button.to)),
      );
    }

    case ButtonTypes.CONVERT: {
      return Number(value.toString(8));
    }

    case ButtonTypes.BACKSPACE: {
      return Math.floor(value / 10);
    }
  }
}
