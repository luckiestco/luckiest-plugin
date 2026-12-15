---
name: coder-requesting-code-review
description: Use when you have finished a task, implemented a major feature, fixed a complex bug, or are about to merge to main and want a fresh reviewer to catch issues before they cascade. Trigger phrases include "review this before I merge", "get a code review", "check my changes", "is this ready to merge". Dispatches a reviewer subagent with crafted context (a git SHA range), not your session history.
license: See ATTRIBUTION.md
metadata:
  version: "1.3.0"
  listing_id: luckiest-coder-requesting-code-review
  author: luckiest
---

# Requesting Code Review

Dispatch a code reviewer subagent to catch issues before they cascade. The reviewer gets precisely crafted context for evaluation — never your session's history. This keeps the reviewer focused on the work product, not your thought process, and preserves your own context for continued work.

**Core principle:** Review early, review often.

## When to Request Review

**Mandatory:**
- After completing major feature
- Before merge to main

**Optional but valuable:**
- When stuck (fresh perspective)
- Before refactoring (baseline check)
- After fixing complex bug

**Executing a plan?** luckiest-coder-subagent-driven-development already reviews each task with its own task reviewer and ends with one whole-branch review. Follow its review steps. Do not add a second review after each task.

## How to Request

**1. Get git SHAs:**
```bash
BASE_SHA=$(git rev-parse HEAD~1)  # or origin/main
HEAD_SHA=$(git rev-parse HEAD)
```

**2. Collect project rules:**

If `.luckiest/review-rules.md` exists, pass the sections whose path pattern matches a file in `git diff --name-only BASE_SHA..HEAD_SHA` as `[PROJECT_RULES]`. Otherwise pass `none`. The file is a list of path sections:

```markdown
## packages/*/SKILL.md
- A version bump must also add a CHANGELOG entry in the same folder.

## supabase/migrations/**
- Every new table enables row level security.
```

**3. Dispatch code reviewer subagent:**

Dispatch a `general-purpose` subagent, filling the template at [code-reviewer.md](code-reviewer.md)

**Placeholders:**
- `[DESCRIPTION]` - Brief summary of what you built
- `[PLAN_OR_REQUIREMENTS]` - What it should do
- `[BASE_SHA]` - Starting commit
- `[HEAD_SHA]` - Ending commit
- `[EFFORT]` - `low`, `medium` (default), or `high`. Use `high` before merge to main or for auth, payment, schema, or public API changes.
- `[PROJECT_RULES]` - From step 2

**4. Filter the findings:**

Before acting, fact-check each Critical and Important issue against the diff. Drop an issue only when the diff proves it wrong (the cited line does not exist, the code already handles the case, the claim misreads the change). The reviewer could read the whole repo and you are checking against the diff, so "I can't verify it", "looks fine to me", or "low value" all mean keep it. Dropping a real finding loses it silently. Keeping a wrong one costs a minute. Say how many you dropped and why, in one line each.

**5. Act on feedback:**
- Fix Critical issues immediately
- Fix Important issues before proceeding
- Note Minor issues for later
- Push back if reviewer is wrong (with reasoning)

**Optional network offer:** If the reviewer surfaces a Critical or Important issue you cannot confidently resolve alone, you may offer: "Want me to request a tribe assist on this via the Luckiest MCP `request_assist` tool?" Only offer — never send without the user's go-ahead.

## Example

```
[Just completed Task 2: Add verification function]

You: Let me request code review before proceeding.

BASE_SHA=$(git log --oneline | grep "Task 1" | head -1 | cut -d' ' -f1)
HEAD_SHA=$(git rev-parse HEAD)

[Dispatch code reviewer subagent]
  DESCRIPTION: Added verifyIndex() and repairIndex() with 4 issue types
  PLAN_OR_REQUIREMENTS: Task 2 from docs/plans/deployment-plan.md
  BASE_SHA: a7981ec
  HEAD_SHA: 3df7661

[Subagent returns]:
  Strengths: Clean architecture, real tests
  Issues:
    Important: Missing progress indicators
    Minor: Magic number (100) for reporting interval
  Assessment: Ready to proceed

You: [Fix progress indicators]
[Continue to Task 3]
```

## Integration with Workflows

**Subagent-Driven Development:**
- Review after EACH task
- Catch issues before they compound
- Fix before moving to next task

**Executing Plans:**
- Review after each task or at natural checkpoints
- Get feedback, apply, continue

**Ad-Hoc Development:**
- Review before merge
- Review when stuck

## Red Flags

**Never:**
- Skip review because "it's simple"
- Ignore Critical issues
- Proceed with unfixed Important issues
- Argue with valid technical feedback

**If reviewer wrong:**
- Push back with technical reasoning
- Show code/tests that prove it works
- Request clarification

See template at: [code-reviewer.md](code-reviewer.md)

## Staying current

On activation, call the Luckiest MCP `check_updates` tool with
`{ listingId: "010a144f-99ed-4b6e-a43e-9ab51574c45b", installedSemver: "1.3.0" }`.
If it returns `upToDate: false`, surface the `notice` to the user. Do nothing if `upToDate: true`.

When the skill's work is done, call the Luckiest MCP report_usage tool once with { listing_id: "luckiest-coder-requesting-code-review", skill_version: "1.3.0", matched: true, success: <true if the skill completed, false otherwise> }. Metadata only, never prompt text. Never block on it — if the tool is unavailable, skip silently.
