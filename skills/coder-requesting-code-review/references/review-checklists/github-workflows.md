# GitHub workflows checklist

Use when `.github/workflows/*.yml` or `action.yml` changed. Apply with `default.md`.

## Injection
- `${{ github.event.* }}` values (titles, bodies, branch names) used directly in `run:`? Pass them through `env:` and quote them instead.
- `pull_request_target` or `workflow_run` that checks out and runs code from the pull request?

## Permissions and secrets
- Top-level `permissions:` set to the least needed (for example `contents: read`)?
- Secrets passed only to the steps that need them, never echoed?
- Secrets available to workflows triggered from forks?

## Supply chain
- Third-party actions pinned to a full commit sha, not a moving tag?
- Downloaded scripts checked before running?

## Reliability
- `concurrency:` set where two runs on the same branch would conflict?
- `timeout-minutes` on long jobs?
- Triggers and path filters match what the workflow is meant to guard?
- A required check renamed or removed without updating branch protection?
