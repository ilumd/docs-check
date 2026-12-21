# Changelog

The ilumd docs pack's releases: the `ilumd-docs` CLI, the `ilumd/docs-check` GitHub Action, the GitLab template and the ilumd skills share one version. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.1.3] - 2026-12-21

### Changed

- The `ilumd/docs-check` Action's description is shorter, so the Action can be listed on the GitHub Marketplace. The checks are the same.

## [0.1.2] - 2026-12-13

### Changed

- Released from the `ilumd` organisation's publishing account. It replaces 0.1.0 and 0.1.1: update a pinned version or commit to 0.1.2. The checks are the same.

## [0.1.0] - 2026-12-10

### Added

- `ilumd-docs` as a package of its own: one file, built from the rules ilumd runs (rules 0.8.0).
- `style/spelling`, a tip: words spelt another region's way, for `locale` in `.ilumd-docs.yml` (`en-US` by default, `en-GB` or `en-AU`). It skips code, links, URLs, quoted, bold and italic text and names, and `ilumd-docs fix` changes a word where it is once on its line.
- `ilumd-docs init`: writes `.ilumd-docs.yml`, the baseline and the CI files, previewing each. Optional pre-commit hook, AI draft workflow, `@AGENTS.md` in CLAUDE.md, and skill links for Claude Code.
- `ilumd-docs check --format sarif` for GitHub code scanning, and `--format codequality` for GitLab.
- `ilumd-docs check --hook claude`, a Claude Code hook that checks each doc Claude edits; `init --claude-hook` adds it to `.claude/settings.json`.
- `ilumd-docs check --staged` for pre-commit hooks, and `--off <rule>` to turn a rule off for one run.
- `ilumd-docs codeowners`: CODEOWNERS entries from each doc's `owner` and `covers`.
- The `ilumd/docs-check` GitHub Action: the pull request check (annotations, one comment edited in place, the job summary) and the weekly check (one issue).
- The GitLab CI template: a merge request job and a scheduled job, with a code quality report.
- The `ilumd-setup` skill (asks a few questions, then runs `ilumd-docs init`) and the `ilumd-docs-for-change` skill (updates the docs a change makes out of date, found by `check --changed`). The AI draft workflow and the pull request hint name `ilumd-docs-for-change`.
- The agent-skills index for the skills (`node scripts/build-skills-index.mjs`): the Agent Skills Discovery RFC v0.2.0 index, a deterministic `.tar.gz` per skill with its `sha256` digest and a URL pinned to a commit, and the v0.1 index.
