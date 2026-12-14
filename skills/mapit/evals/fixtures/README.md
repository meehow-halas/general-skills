# Eval fixtures for _mapit

Workspaces the evals in `../evals.json` start from. Each eval runs in a fresh copy, never in this folder.

- `repo-cli/`: a small git repo (zero dependencies). Used by evals 1, 3 and 5. Contains `docs/backlog/cache-for-report-queries.md` (eval 3).
- `plan-tracker-read-only-mode/README.md`: a draft plan (`Planning: draft`). Copy it to `docs/plans/tracker-read-only-mode/README.md` in a copy of `repo-cli/`. Used by evals 4 and 6.
- Eval 2 needs no repo: run it in an empty folder that is not a git repo.

Setup for one run:

```bash
W=$(mktemp -d)
cp -R skills/mapit/evals/fixtures/repo-cli/. "$W"/
(cd "$W" && git init -q && git add -A && git -c user.email=t@t -c user.name=t commit -qm init)
# evals 4 and 6 only:
mkdir -p "$W/docs/plans/tracker-read-only-mode" && cp skills/mapit/evals/fixtures/plan-tracker-read-only-mode/README.md "$W/docs/plans/tracker-read-only-mode/"
```
