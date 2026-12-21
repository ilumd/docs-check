# The ilumd/docs-check Action

`ilumd/docs-check` runs the `ilumd-docs` checker in GitHub Actions. It needs no Node set-up and no dependencies: the checker is bundled with it.

- **`mode: pr`** (the default) checks a pull request's changes against its base. It writes at most 10 annotations, the full list in the job summary, and one comment that is edited on each push, never repeated. It warns when the pull request changes code a doc's `covers` names without touching that doc.
- **`mode: weekly`** checks the whole repository and keeps new problems in one issue, labelled `docs-check` and edited in place, which closes itself when they are fixed.

Only problems not in `.ilumd-docs/baseline.json` are reported. There's no AI and no telemetry: the only network calls are to GitHub's API, for the comment or the issue.

## Use

Run `npx ilumd-docs init` to write the workflows, or add them by hand. Pin the Action by its release's commit SHA, with the version in a comment:

```yaml
permissions:
  contents: read
  pull-requests: write

steps:
  - uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7.0.1
    with:
      fetch-depth: 0
      persist-credentials: false
  - uses: ilumd/docs-check@<release commit SHA> # v0.1.3
```

The workflows `init` writes are in [templates](templates): the pull request check, the weekly check and the opt-in AI draft workflow.

## Inputs

| Input               | Default               | What it does                                                                                                 |
| ------------------- | --------------------- | ------------------------------------------------------------------------------------------------------------ |
| `mode`              | `pr`                  | `pr` checks a pull request; `weekly` checks the whole repository and keeps one issue.                        |
| `github-token`      | `${{ github.token }}` | Writes the comment (`pull-requests: write`) or the issue (`issues: write`). Read-only: the job summary only. |
| `strict`            | `false`               | Fails when a new problem is at `error` in `.ilumd-docs.yml`.                                                 |
| `comment`           | `true`                | `false` skips the pull request comment.                                                                      |
| `working-directory` | `.`                   | The repository's folder.                                                                                     |

Outputs: `findings` (new problems reported) and `errors` (how many are at `error`).

## Forks, drafts and ilumd's App

- A pull request from a fork gets the job summary only. Its token can't comment, and it is told only about its own files.
- A draft pull request isn't judged by the "code changed, doc not" rule until it is ready for review.
- If ilumd's GitHub App is connected to the repository, it sees this Action in a workflow and stays quiet. If the App has already checked a commit, the Action adds no comment. Both use the same hidden marker, so a pull request never gets two comments.

## Build

The Action is built from ilumd's source with `npm run pack:build`, which bundles `src/main.ts` and the CLI into `dist/`. The published `ilumd/docs-check` repository holds the built `dist/`, written by a sync from that source on each release, so a change made only there would be lost: open an issue instead.

## Licence

MIT. See [LICENSE](LICENSE).
