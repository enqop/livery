# Working on Livery

[AGENTS.md](../AGENTS.md) has the commands and the rules. They are the same for people and for agents.

## Releases

Nobody picks a version or makes a tag by hand. Every pull request becomes one commit on `main`, named after its title, and the next version comes from that.

| A title that starts with                                           | Makes            | Example        |
| ------------------------------------------------------------------ | ---------------- | -------------- |
| `fix:` or `perf:`                                                  | a patch          | 0.1.0 to 0.1.1 |
| `feat:`                                                            | a minor          | 0.1.1 to 0.2.0 |
| any kind with `!`, or `BREAKING CHANGE:` in the message            | a minor, for now | 0.2.0 to 0.3.0 |
| `docs:`, `test:`, `ci:`, `build:`, `chore:`, `style:`, `refactor:` | no release       |                |

1. A pull request is merged into `main`, and CI passes.
2. The Release workflow finds the next version, makes the tag and the GitHub release with what is new, and publishes the package to npm.

The workflow never pushes to `main`, so `package.json` always says `0.0.0-development` there. The right version is written in the package just before it is published.

npm trusts the file `release.yml` in this repository, so there is no token. If you rename that file, change it in the [settings of the package](https://www.npmjs.com/package/@enqop/livery/access) too.

### Version 1.0.0

Before 1.0.0 a breaking change makes a minor. When the design system is ready for 1.0.0, remove `releaseRules` from `.releaserc.json`. From then on a breaking change makes a major, and the first one makes 1.0.0.
