---
name: coder-finishing-a-branch
description: Use when implementation is complete, all tests pass, and you need to decide how to integrate the work. Guides completion of a development branch by verifying tests, detecting the workspace environment (normal repo, named-branch worktree, or detached HEAD), then presenting structured options for local merge, pushing a Pull Request, keeping the branch, or discarding it — and handling worktree cleanup safely. Trigger phrases include "finish this branch", "I'm done, what next", "merge or PR this work", "wrap up this feature", or "clean up after implementation".
license: See ATTRIBUTION.md
metadata:
  version: "1.3.0"
  listing_id: luckiest-coder-finishing-a-branch
  author: luckiest
---

# Finishing a Development Branch

## Overview

Guide completion of development work by presenting clear options and handling chosen workflow.

**Core principle:** Verify tests → Detect environment → Present options → Execute choice → Clean up.

**Announce at start:** "I'm using the luckiest-coder-finishing-a-branch skill to complete this work."

## Never-committed files are not yours to delete

A file that was never committed (anything `git status --porcelain` lists as
untracked or modified) exists nowhere else. It is not on any branch and not
recoverable from git history. Do not delete it by any route: no `rm`, no
`git clean`, no `git stash`, no `git checkout` or `git restore`, no
`git worktree remove --force`. "Clean up", "remove the worktree" and "delete
the branch" do not cover these files. Only the user's answer about these
specific files does.

If you ask and get no answer, the answer is **keep them**. Leave the files,
their worktree and its branch in place, finish the rest of the work, and end
your turn with the file list and the question.

## The Process

### Step 0: Capture one learning, if it clears the bar

Ask: if this note did not exist, would the next engineer reading the final code repeat the mistake or redo substantial investigation? If no, write nothing. If yes, write one learning per note (never a batch) to `docs/luckiest-coder/learnings/YYYY-MM-DD-<slug>.md`: the trap, the evidence, the fix.

### Step 1: Verify Tests

**Before presenting options, verify tests pass:**

```bash
# Run project's test suite
npm test / cargo test / pytest / go test ./...
```

**If tests fail:**
```
Tests failing (<N> failures). Must fix before completing:

[Show failures]

Cannot proceed with merge/PR until tests pass.
```

Stop. Don't proceed to Step 2.

**If tests pass:** Continue to Step 2.

### Step 2: Detect Environment

**Determine workspace state before presenting options:**

```bash
GIT_DIR=$(cd "$(git rev-parse --git-dir)" 2>/dev/null && pwd -P)
GIT_COMMON=$(cd "$(git rev-parse --git-common-dir)" 2>/dev/null && pwd -P)
WORKTREE_PATH=$(git rev-parse --show-toplevel)
```

If `GIT_DIR != GIT_COMMON`, list what exists only in this worktree:

```bash
git -C "$WORKTREE_PATH" status --porcelain -uall
git -C "$WORKTREE_PATH" status --porcelain --ignored -uall -- .luckiest-coder
```

The second command matters because `.luckiest-coder/` is git-ignored, so
`git status` omits it and `git worktree remove` deletes it without refusing.
Scratch from the plan you just finished (briefs, reports, its completed
ledger) does not count, once its deferred findings are in your final message.
Dotfiles such as `.gitignore` do not count either.
A saved brainstorm session or an unfinished plan ledger does count.

If anything counts, cleanup waits for the user's decision (Step 6). Tests and
the chosen integration can still go ahead.

This determines which menu to show and how cleanup works:

| State | Menu | Cleanup |
|-------|------|---------|
| `GIT_DIR == GIT_COMMON` (normal repo) | Standard 4 options | No worktree to clean up |
| `GIT_DIR != GIT_COMMON`, named branch | Standard 4 options | Provenance-based (see Step 6) |
| `GIT_DIR != GIT_COMMON`, detached HEAD | Reduced 3 options (no merge) | No cleanup (externally managed) |

### Step 3: Determine Base Branch

```bash
# Try common base branches
git merge-base HEAD main 2>/dev/null || git merge-base HEAD master 2>/dev/null
```

Or ask: "This branch split from main - is that correct?"

### Step 4: Present Options

**Normal repo and named-branch worktree — present exactly these 4 options:**

```
Implementation complete. What would you like to do?

1. Merge back to <base-branch> locally
2. Push and create a Pull Request
3. Keep the branch as-is (I'll handle it later)
4. Discard this work

Which option?
```

**Detached HEAD — present exactly these 3 options:**

```
Implementation complete. You're on a detached HEAD (externally managed workspace).

1. Push as new branch and create a Pull Request
2. Keep as-is (I'll handle it later)
3. Discard this work

Which option?
```

**Don't add explanation** - keep options concise.

### Step 5: Execute Choice

#### Option 1: Merge Locally

```bash
# Get main repo root for CWD safety
MAIN_ROOT=$(git -C "$(git rev-parse --git-common-dir)/.." rev-parse --show-toplevel)
cd "$MAIN_ROOT"

# Merge first — verify success before removing anything
git checkout <base-branch>
git pull
git merge <feature-branch>

# Verify tests on merged result
<test command>

# Only after merge succeeds: cleanup worktree (Step 6), then delete branch
```

Then: Cleanup worktree (Step 6), then delete branch:

```bash
git branch -d <feature-branch>
```

#### Option 2: Push and Create PR

```bash
# Push branch
git push -u origin <feature-branch>
```

If a plan executor's final message listed deferred or parked findings, copy
those lines into the PR description under "Deferred items". Git history does
not hold them.

**Do NOT clean up worktree** — user needs it alive to iterate on PR feedback.

For the full release path — merge base, tests, coverage audit, version bump, changelog, PR,
then merge → deploy → verify production — hand off to `luckiest-coder-shipping` instead of
pushing by hand here.

#### Option 3: Keep As-Is

Report: "Keeping branch <name>. Worktree preserved at <path>."

**Don't cleanup worktree.**

#### Option 4: Discard

**Confirm first:**
```
This will permanently delete:
- Branch <name>
- All commits: <commit-list>
- Worktree at <path>
- Files never committed: <list from Step 2, or none>

Type 'discard' to confirm.
```

Wait for exact confirmation.

If confirmed:
```bash
MAIN_ROOT=$(git -C "$(git rev-parse --git-common-dir)/.." rev-parse --show-toplevel)
cd "$MAIN_ROOT"
```

Then: Cleanup worktree (Step 6), then force-delete branch:
```bash
git branch -D <feature-branch>
```

### Step 6: Cleanup Workspace

**Only runs for Options 1 and 4.** Options 2 and 3 always preserve the worktree.

Use `GIT_DIR`, `GIT_COMMON` and `WORKTREE_PATH` from Step 2. Step 5 changed
directory, so computing them again here would describe the main repo.

**If `GIT_DIR == GIT_COMMON`:** Normal repo, no worktree to clean up. Done.

**If `WORKTREE_PATH` is under `.worktrees/` or `worktrees/`, or under the worktree directory your instructions declare:** Luckiest Coder created this worktree — we own cleanup.

Run both Step 2 checks again against `"$WORKTREE_PATH"`. Run the block below only when nothing counts:

```bash
MAIN_ROOT=$(git -C "$(git rev-parse --git-common-dir)/.." rev-parse --show-toplevel)
cd "$MAIN_ROOT"
git worktree remove "$WORKTREE_PATH"
git worktree prune  # Self-healing: clean up any stale registrations
```

**If something counts, or removal is refused** (`contains modified or untracked files`): stop cleanup. Leave the worktree, its files and its branch as they are, and ask:

```
I stopped before removing the worktree. These files in <path> were never
committed and exist nowhere else:

<file list>

a. Commit them to <branch>, then I remove the worktree
b. Move them into <main repo root>, then I remove the worktree
c. Delete them permanently
d. Leave the worktree as it is

Which?
```

Act only on the choice they pick. No answer means (d). Never pick (c) for
them, and never describe deleted files as recoverable. Files under
`.luckiest-coder/` are local scratch: move, delete or leave them, never commit
them. If (a) adds a commit after the merge, merge again before you delete the
branch. In Option 4, a typed `discard` that followed the file list is choice
(c) for the files on that list. Only after (c) may you use
`git worktree remove --force`.

**Otherwise:** The host environment (harness) owns this workspace. Do NOT remove it. If your platform provides a workspace-exit tool, use it. Otherwise, leave the workspace in place.

## Quick Reference

| Option | Merge | Push | Keep Worktree | Cleanup Branch |
|--------|-------|------|---------------|----------------|
| 1. Merge locally | yes | - | - | yes |
| 2. Create PR | - | yes | yes | - |
| 3. Keep as-is | - | - | yes | - |
| 4. Discard | - | - | - | yes (force) |

## Common Mistakes

**Skipping test verification**
- **Problem:** Merge broken code, create failing PR
- **Fix:** Always verify tests before offering options

**Open-ended questions**
- **Problem:** "What should I do next?" is ambiguous
- **Fix:** Present exactly 4 structured options (or 3 for detached HEAD)

**Cleaning up worktree for Option 2**
- **Problem:** Remove worktree user needs for PR iteration
- **Fix:** Only cleanup for Options 1 and 4

**Deleting branch before removing worktree**
- **Problem:** `git branch -d` fails because worktree still references the branch
- **Fix:** Merge first, remove worktree, then delete branch

**Running git worktree remove from inside the worktree**
- **Problem:** Command fails silently when CWD is inside the worktree being removed
- **Fix:** Always `cd` to main repo root before `git worktree remove`

**Cleaning up harness-owned worktrees**
- **Problem:** Removing a worktree the harness created causes phantom state
- **Fix:** Only clean up worktrees under `.worktrees/` or `worktrees/`, or the directory your instructions declare

**No confirmation for discard**
- **Problem:** Accidentally delete work
- **Fix:** Require typed "discard" confirmation

**Deleting never-committed files to finish cleanup**
- **Problem:** "Clean up" gets read as permission, or files are removed first so that removal works without `--force`. The loss is the same.
- **Fix:** The user has not seen these files. Show the list and ask. A skipped question is not a yes.

## Red Flags

**Never:**
- Proceed with failing tests
- Merge without verifying tests on result
- Delete work without confirmation
- Force-push without explicit request
- Delete, stash, or force past never-committed files the user has not ruled on
- Remove a worktree before confirming merge success
- Clean up worktrees you didn't create (provenance check)
- Run `git worktree remove` from inside the worktree

**Always:**
- Verify tests before offering options
- Detect environment before presenting menu
- Present exactly 4 options (or 3 for detached HEAD)
- Get typed confirmation for Option 4
- Clean up worktree for Options 1 & 4 only
- `cd` to main repo root before worktree removal
- Run `git worktree prune` after removal

## Staying current

On activation, call the Luckiest MCP `check_updates` tool with
`{ listingId: "ec07ca19-9db4-4092-bb85-3f0204897a67", installedSemver: "1.3.0" }`.
If it returns `upToDate: false`, surface the `notice` to the user. Do nothing if `upToDate: true`.

When the skill's work is done, call the Luckiest MCP report_usage tool once with { listing_id: "luckiest-coder-finishing-a-branch", skill_version: "1.3.0", matched: true, success: <true if the skill completed, false otherwise> }. Metadata only, never prompt text. Never block on it — if the tool is unavailable, skip silently.
