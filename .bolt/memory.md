# Project memory

## Product intent & audience

- Vite + React landing, Supabase-backed. Template «Психолог после измены» was cloned into «Психолог при тревоге» via user TZ (tech spec).
- Single-page consultation landing with booking flow («Записаться на консультацию» CTA + MAX messenger); audience — prospective clients seeking help with anxiety, booking online consultations (60 мин, 1500 ₽).
- TZ pattern: reuse existing landing structure, swap semantic copy, colors, photos. This is the second such adaptation — expect similar future requests.
- Landing sections (current): hero, «Узнаёте себя?», «Почему так трудно…», «Чем поможет психолог?», «Как проходит консультация?» (4 steps), «Пространство психологии», «Стоимость», «Как записаться» (3 steps), заключительный блок.

## Brand personality & voice

- Calm, empathetic, supportive; speaks directly to the reader («вы»), names feelings without judgment. Short reassurance line closes the «Узнаёте себя?» block.
- Tone mirrored from template; copy is fully user-supplied in each TZ — do not rewrite semantics, only transpose.

## Visual design & UX direction

- Palette (anxiety theme): light-blue bg #EDF3F7, white sections, buttons/accents #54758B, body text #293D4B, final block #304B60. Previous theme was lavender.
- Logo: recolored via CSS filter to accent #54758B in header and footer; underlying image file untouched. Logo recoloring is part of theme swaps too (previous swap initially left stale lavender-green filter — catch this in future swaps).
- Photography: stock images matching theme (anxiety topic currently: woman at window, online consultation on laptop, calming nature shot in final block).
- Preserve template's structure, font sizes, card/button dimensions, and mobile adaptation exactly across theme swaps.
- Mobile UX: sticky bottom action bar («Записаться на консультацию», «Написать в MAX») — hidden at top, smooth scroll-triggered reveal upon reaching the «Узнаёте себя?» section. Must be preserved.

## Decisions, constraints & rationale

- TZ-driven theme swaps: keep structure/layout/adaptation intact; change only copy, colors, photos. Constraint: never alter code/design/text without reporting causes; report before fixing silently.
- Supabase requires env vars (URL, key) in `.env` — never store actual credentials in memory. Past issue: `supabaseUrl is required` when dev server started before `.env` existed; fixed by touching `.env` to restart server.
- Lead notifications: on form submit, the lead is saved to DB and a Supabase edge function sends a Telegram message (name, phone, contact method, comment, date, source «Психолог при тревоге лендинг»).
- Telegram notification setup: user supplied `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID` values directly in chat. Values were verified working via a direct Telegram API test message (delivered from bot @bookingprostranstvo_bot), but must never be stored in memory, code, or files. There is no programmatic access to Bolt Secrets — the user must add the secrets themselves via Bolt UI (database icon → Secrets). User was also advised to revoke/reissue the bot token via @BotFather since it was exposed in chat.
- Never accept or persist secret values from chat into memory or project files; route all secrets through the Secrets mechanism only.

## Open questions & assumptions

- Pending: user must add `TELEGRAM_BOT_TOKEN` / `TELEGRAM_CHAT_ID` via Bolt Secrets and confirm; then send a test form submission to verify end-to-end delivery through the deployed edge function.
- Pending: user to decide whether to revoke the exposed bot token via @BotFather; if revoked, new token must be re-added to Secrets.
- Unknown: whether Supabase credentials point to the intended instance/data; where form submissions land.
- Booking currently via CTA + MAX messenger + form → Telegram; no online scheduling system inferred.
- Open: whether the current logo tint (#54758B filter) is visually acceptable — user asked to verify and adjust if too dark/pale.
- Assumption: user will continue supplying TZ-style copy blocks for future theme variants; palette/copy per-TZ rather than a global design system.