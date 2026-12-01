import { spawnSync } from "node:child_process";
import fs from "node:fs";

const buildDir =
  "/home/hatch/workspace/bounty-01h-02des/minis/u-mgwals-release-notes-from-real-life-d5b2f040/grout-build";

const lockedText =
  "v2.4.0: Opened one tab to pay my $18 bill; 37 tabs later, my bill's late and I know a stranger's grout color.";

const run = spawnSync("node", [buildDir + "/main.ts"], { encoding: "utf8" });

if (run.status !== 0) {
  console.log("FAIL: main.ts exited with status " + run.status);
  if (run.stdout) console.log(run.stdout);
  if (run.stderr) console.log(run.stderr);
  process.exit(1);
}

const actualBuffer = fs.readFileSync("/output/entry.txt");
const expectedBuffer = Buffer.from(lockedText, "utf8");
const actual = actualBuffer.toString("utf8");

if (actualBuffer.equals(expectedBuffer)) {
  console.log("PASS: /output/entry.txt matches the locked text byte-for-byte");
  console.log("read-back: " + actual);
} else {
  console.log("FAIL: /output/entry.txt does not match the locked text");
  console.log("expected: " + JSON.stringify(lockedText));
  console.log("actual:   " + JSON.stringify(actual));
  process.exit(1);
}
