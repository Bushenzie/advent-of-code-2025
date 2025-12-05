import { solutionPartOne, solutionPartTwo } from "./solution";

import { parseArgs } from "util";
import { join, resolve } from "node:path";

const {
  values: { test: isTestRun },
} = parseArgs({
  args: Bun.argv,
  options: {
    test: {
      type: "boolean",
      short: "t",
    },
  },
  allowPositionals: true,
});

(async () => {
  const pathToData = isTestRun ? "./test-data.txt" : "./data.txt";
  const resolvedPath = resolve(join(__dirname, pathToData));

  const file = await Bun.file(resolvedPath);
  const data = await file.text();

  solutionPartOne(data);
  solutionPartTwo(data);
})();
