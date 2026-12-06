# Python checklist

Use when `.py` files changed. Apply with `default.md`.

## Correctness
- Mutable default arguments (`def f(x=[])`)?
- `None` returned on some paths and used without a check?
- Bare `except:` or `except Exception: pass` hiding real failures?
- Integer vs float division, and off-by-one in slices and `range`?

## Resources
- Files, sockets, and locks opened with `with`?
- Subprocesses waited on, with a timeout?

## Async and concurrency
- Blocking calls (`time.sleep`, `requests`, file I/O) inside `async def`?
- Shared dicts or lists written from several threads without a lock?

## Security
- `subprocess` with `shell=True` and input in the command?
- `eval`, `exec`, `pickle.loads`, or `yaml.load` on untrusted data?
- SQL built with f-strings or `%` instead of query parameters?
- Paths from input joined without checking they stay inside the base folder?

## Types and style
- Type hints on new public functions match what is actually returned?
- Follows the project's formatter and import style?
