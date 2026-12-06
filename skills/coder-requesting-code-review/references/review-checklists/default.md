# Default review checklist

Use on every review, for every language.

## Correctness
- Does the logic do what the plan says, for empty, zero, one, many, and maximum inputs?
- Are errors handled or passed up, never swallowed?
- Is shared state safe when two requests or threads touch it at once?
- Do changed function signatures still match every caller?

## Security
- Is all outside input (request, file, env, LLM output) validated before use?
- Are queries, shell commands, and HTML built safely, never by string concatenation of input?
- Are secrets kept out of code, logs, and error messages?
- Is the permission check present on every new path that reads or writes user data?

## Performance
- Any query or network call inside a loop?
- Are files, connections, and timers closed or cleared?
- Is unbounded data loaded into memory?

## Maintainability
- Do names say what the thing does?
- Does the change follow the patterns already used nearby?
- Is new abstraction justified by more than one use?

## Tests
- Is each new branch of logic covered by a test that would fail if it broke?
- Do tests cover the edge cases above, not only the happy path?
