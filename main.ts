import fs from "node:fs";

// Locked entry text for "Release Notes From Real Life" — written byte-exact, no trailing newline.
const lockedText: string =
  "v2.4.0: Opened one tab to pay my $18 bill; 37 tabs later, my bill's late and I know a stranger's grout color.";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", lockedText, "utf8");
