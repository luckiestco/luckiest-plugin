# TypeScript and JavaScript checklist

Use when `.ts`, `.tsx`, `.js`, `.jsx`, `.mjs`, or `.cjs` files changed. Apply with `default.md`.

## Types and nulls
- Optional values read without a check (`a.b.c` where `b` may be undefined)?
- `any`, `as` casts, or `!` assertions hiding a real type mismatch?
- `==` where `===` was meant? Falsy checks that wrongly reject `0` or `""`?

## Async
- Every promise awaited, returned, or deliberately caught? No floating promises.
- `forEach` with an async callback (does not wait)?
- Errors in `.then` chains reach a `.catch`?
- Race between two awaits that read and write the same state?

## React and UI
- Hook dependency arrays complete? No hooks inside conditions or loops.
- Effects that subscribe, set timers, or fetch clean up on unmount?
- List items keyed by a stable id, not the array index, when the list can reorder?
- User text rendered as text, never through `dangerouslySetInnerHTML` or `innerHTML`.

## Node and server
- Request input validated before reaching the database, file system, or a shell?
- `child_process` called with an argument array, never an interpolated string?
- File paths from input checked against path traversal (`..`)?
- Secrets read from env on the server only, never shipped in a client bundle?

## Modules
- New dependency needed, or does the platform or an existing one already do it?
- Imports that only work in one runtime (Node vs browser vs edge) used in the wrong one?
