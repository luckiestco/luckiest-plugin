# SQL and migrations checklist

Use when `.sql` files or migration folders changed. Apply with `default.md`.

## Migrations
- Can it run twice, or on a database that already has part of it (`if not exists`)?
- Does it lock a large table (adding a non-null column with a default, rewriting a column type, creating an index without `concurrently`)?
- Is there a safe way back if it fails halfway?
- Does app code deployed before and after the migration both still work?

## Data safety
- `update` or `delete` with a missing or too-wide `where`?
- Dropped or renamed columns still read by code or views?
- New foreign keys with an index on the referencing column?

## Access
- New tables have row level security enabled and policies that match who should read and write them?
- `security definer` functions set a fixed `search_path` and check the caller?
- Grants limited to the roles that need them?

## Queries
- Filters and joins on indexed columns?
- `select *` in code that only needs a few columns?
- Dynamic SQL built from input instead of parameters?
