# Project memory

## Product intent & audience

- Vite + React landing, Supabase-backed. Template «Психолог после измены» cloned into «Психолог при тревоге» via user TZ (tech spec).
- Single-page consultation landing with booking flow («Записаться на консультацию» CTA + MAX messenger); audience — prospective clients seeking help with anxiety, booking online consultations (60 мин, 1500 ₽).
- TZ pattern: reuse existing landing structure, swap semantic copy, colors, photos. Second such adaptation — expect similar future requests. Deployed URL: https://prostranstvo-trevoga.bolt.host (sibling template: https://prostranstvo-izmena.bolt.host).
- Landing sections (current): hero, «Узнаёте себя?», «Почему так трудно…», «Чем поможет психолог?», «Как проходит консультация?» (4 steps), «Пространство психологии», «Стоимость», «Как записаться» (3 steps), заключительный блок.

## Brand personality & voice

- Calm, empathetic, supportive; speaks directly to the reader («вы»), names feelings without judgment. Short reassurance line closes the «Узнаёте себя?» block.
- Copy is fully user-supplied in each TZ — transpose, don't rewrite semantics.

## Visual design & UX direction

- Palette (anxiety theme): light-blue bg #EDF3F7, white sections, buttons/accents #54758B, body text #293D4B, final block #304B60. Previous theme was lavender.
- Logo recolored via CSS filter to accent #54758B in header/footer; underlying image file untouched. Check logo recoloring in every theme swap (a past swap left a stale lavender-green filter).
- Photography: theme-matched stock (anxiety topic: woman at window, online consultation on laptop, calming nature in final block).
- Preserve template's structure, font sizes, card/button dimensions, and mobile adaptation exactly across swaps.
- Mobile UX: sticky bottom action bar («Записаться на консультацию», «Написать в MAX») — hidden at top, scroll-triggered reveal at «Узнаёте себя?». Must be preserved.
- OG/social meta: fixed to theme — og title «Психолог при тревоге — онлайн | Пространство психологии», anxiety-topic description, logo as preview image. For future theme swaps, OG tags must be updated too (stale template text surfaced via Telegram link previews). Offer pending: dedicated large og:image (e.g. hero photo) instead of small square logo.

## Decisions, constraints & rationale

- TZ-driven theme swaps: keep structure/layout/adaptation intact; change only copy, colors, photos, meta tags. Never alter code/design/text without reporting causes first — no silent fixes.
- Supabase requires env vars (URL, key) in `.env` — never store actual credentials in memory. Past issue: `supabaseUrl is required` when dev server started before `.env` existed; fixed by touching `.env` to restart server.
- Lead flow: form submit → saved to DB + Supabase edge function sends Telegram notification with fields: имя, телефон, способ связи, комментарий, дата/время (Москва), страница.
- Telegram notification format is fixed per user spec: emoji-headed blocks (🔔 Новая заявка / 📍 Источник / 👤 Имя / 📱 Телефон / 💬 Способ связи / 📝 Комментарий / 📅 Дата и время / 🔗 Страница). Source string: «6 Психолог при тревоге лендинг» (sibling uses «4 Психолог после измены лендинг»); user corrections to source numbering override earlier stated values. Page field: https://prostranstvo-trevoga.bolt.host.
- Secrets handling: secrets were previously exposed in chat — never store or repeat them; route all secrets through Bolt Secrets UI only; exposed bot tokens should be revoked via @BotFather.
- Telegram caches link previews; stale previews can be reset via @webpagebot → /update with the URL.

## Open questions & assumptions

- Pending: verify Telegram link preview now shows new title/description/logo (may require @webpagebot cache reset); user may request a dedicated large og:image.
- Pending: user must add `TELEGRAM_BOT_TOKEN` / `TELEGRAM_CHAT_ID` via Bolt Secrets, then send a test form submission to verify end-to-end delivery through the redeployed edge function.
- Pending: whether the exposed bot token was revoked via @BotFather; if so, new token must be added to Secrets.
- Unknown: whether Supabase credentials point to the intended instance; where form submissions land.
- Booking currently via CTA + MAX messenger + form → Telegram; no online scheduling system inferred.
- Open: whether the current logo tint (#54758B filter) is visually acceptable — user asked to verify and adjust if too dark/pale.
- Assumption: user will continue supplying TZ-style copy blocks for future theme variants; palette/copy are per-TZ rather than a global design system.