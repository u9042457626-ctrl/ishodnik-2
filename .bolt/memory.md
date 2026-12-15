# Project memory

## Product intent & audience

- Imported project (framework: Vite + React) that the user wants to run in Preview as-is, without changing code, design, or functionality.
- Product intent not yet inferred beyond "run existing project"; audience unknown.

## Brand personality & voice

- Not yet inferred.

## Visual design & UX direction

- No design details observed yet; user explicitly wants design preserved unchanged.

## Decisions, constraints & rationale

- Supabase-backed app: requires env variables for Supabase URL and key; values are present in `.env` (do not store actual key values).
- Runtime error `supabaseUrl is required` at page load diagnosed as environment issue: dev server apparently started before env vars were loaded; not a code defect.
- Build (`vite build`) and typecheck both pass — codebase is healthy.
- Constraint from user: no modifications to source code, design, or functionality; report causes instead of fixing silently.
- Resolution path chosen: restart preview / reload page so env vars are picked up.

## Open questions & assumptions

- Assumption: restarting the preview resolves the `supabaseUrl is required` error — unconfirmed; awaiting user's retest.
- Unknown: whether Supabase credentials are valid/reach a reachable instance once loaded.
- Unknown: project's actual purpose, features, and brand — infer in later turns from code/usage.