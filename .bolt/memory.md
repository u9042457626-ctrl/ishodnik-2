# Project memory

## Product intent & audience

- Vite + React landing page (imported project), Supabase-backed.
- Landing includes a consultation booking flow; secondary screen/section titled «Узнаёте себя?». Audience likely prospective clients booking consultations (via a "Записаться на консультацию" CTA and MAX messenger).

## Brand personality & voice

- Not yet inferred.

## Visual design & UX direction

- Mobile UX pattern: sticky bottom action bar with buttons «Записаться на консультацию» and «Написать в MAX»; desired behavior — hidden at top of page, smoothly appears only after scrolling down to the «Узнаёте себя?» section (scroll-triggered reveal, not always-visible).
- Constraint: preserve existing design, copy, structure, and functionality otherwise unchanged.

## Decisions, constraints & rationale

- Supabase requires env vars (URL and key); values live in `.env` — never store actual key/token values in memory.
- Past issue: `supabaseUrl is required` — dev server started before `.env` was available; fixed by touching `.env` to trigger dev server restart (no code changes). Connection since confirmed working.
- User constraint: no modifications to source code, design, texts, or functionality without reporting causes; report before fixing silently.
- Sticky mobile bottom bar refactored from always-visible to scroll-triggered: appears only after scroll reaches the «Узнаёте себя?» section, with smooth transition. No other design/copy changes.
- Build and typecheck pass; browser diagnostics clean.

## Open questions & assumptions

- Assumption: scroll-trigger logic (threshold = «Узнаёте себя?» section) matches the user's intent — awaiting user confirmation on mobile preview.
- Unknown: whether Supabase credentials point to the correct intended instance/data.
- Unknown: full project purpose, brand voice, and broader design system — infer in later turns.