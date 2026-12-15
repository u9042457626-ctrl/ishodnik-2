# Project memory

## Product intent & audience

- Vite + React landing page, imported project; user wants it running in Preview exactly as-is.
- Project is a Supabase-backed landing; specific product purpose, features, and audience still not inferred.

## Brand personality & voice

- Not yet inferred.

## Visual design & UX direction

- No design details observed; user constraint: preserve existing design, copy, structure, and functionality unchanged.

## Decisions, constraints & rationale

- Supabase requires env vars (URL and key); values live in `.env` — never store actual key values in memory.
- Root cause of `supabaseUrl is required`: dev server started before `.env` was available in the environment; `.env` file itself is valid (no hidden characters/line-ending issues), Supabase instance reachable.
- Fix applied: touched/updated `.env` to trigger automatic dev server restart so env vars are picked up — no code changes.
- Constraint from user: no modifications to source code, design, texts, or functionality; report causes instead of fixing silently.
- Build and typecheck pass; browser diagnostics clean after fix; Supabase connection confirmed working.

## Open questions & assumptions

- Assumption: env-triggered restart fully resolves the error — awaiting user confirmation after preview reload.
- Unknown: whether Supabase credentials point to the correct intended instance/data.
- Unknown: project's actual purpose, content, and brand — infer in later turns from code/usage.