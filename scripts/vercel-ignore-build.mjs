import { spawnSync } from "node:child_process";

const git = (args) => spawnSync("git", args, { stdio: "ignore" }).status;

const previous = process.env.VERCEL_GIT_PREVIOUS_SHA;
let base = previous && git(["cat-file", "-e", `${previous}^{commit}`]) === 0
  ? previous
  : null;

if (!base && git(["rev-parse", "--verify", "-q", "HEAD^"]) === 0) {
  base = "HEAD^";
}

if (!base) {
  process.exit(1);
}

const pathspecs = [
  ".",
  ":!*.md",
  ":!docs/**",
  ":!screenshots/**",
  ":!.github/**",
  ":!LICENSE",
];

const diff = git(["diff", "--quiet", base, "HEAD", "--", ...pathspecs]);
process.exit(diff === 0 ? 0 : 1);
