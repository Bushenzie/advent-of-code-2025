import { parseArgs } from "util";
import { $ } from "bun";

const { values, positionals } = parseArgs({
  args: Bun.argv,
  options: {
    test: {
      type: "boolean",
      short: "t",
    },
  },
  allowPositionals: true,
});

const isTestRun = values.test === undefined ? false : true;
const dayNum = positionals[2];

(async () => {
  await $`bun run ./src/day-${dayNum}/index.ts ${isTestRun && "--test"}`;
})();
