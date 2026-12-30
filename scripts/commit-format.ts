/**
 * Checks that the title of a pull request says what kind of change it is. It becomes the commit on
 * `main`, and the next version comes from that: `fix:` is a patch, `feat:` a minor, and `docs:` or `ci:` no release.
 *
 *     echo "feat: add a calendar" | bun scripts/commit-format.ts
 */
const format =
  /^(feat|fix|perf|docs|style|refactor|test|build|ci|chore|revert)(\([\w./@-]+\))?!?: \S|^(Merge|Revert) /;

const lines = (await Bun.stdin.text()).split("\n").filter(Boolean);
const wrong = lines.filter((line) => !format.test(line));

for (const line of wrong) console.error(`✗ ${line}`);
if (wrong.length > 0) {
  console.error(
    "\nStart with the kind of change, as in `feat: add a calendar` or `fix(tabs): keep the focus`.",
  );
  process.exit(1);
}
console.log(`${lines.length} read, all in the right format.`);

export {};
