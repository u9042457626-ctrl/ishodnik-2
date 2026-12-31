# Project memory

## Product intent & audience

- Vite + React landing, Supabase-backed. Template «Психолог после измены» cloned into «Психолог при тревоге» via user TZ (tech spec).
- Single-page consultation landing with booking flow («Записаться на консультацию» CTA + MAX messenger); audience — prospective clients seeking help with anxiety, booking online consultations (60 мин, 1500 ₽).
- TZ pattern: reuse existing landing structure, swap semantic copy, colors, photos, targeted layout tweaks. Third such adaptation applied; expect similar future requests. Deployed URL: https://prostranstvo-trevoga.bolt.host (sibling: https://prostranstvo-izmena.bolt.host).
- Landing sections: hero, «Узнаёте себя?», «Почему так трудно…», «Чем поможет психолог?», «Как проходит консультация?» (4 steps), «Пространство психологии», «Стоимость», «Как записаться» (3 steps), заключительный блок.

## Brand personality & voice

- Calm, empathetic, supportive; speaks directly to the reader («вы»), names feelings without judgment.
- Copy is fully user-supplied in each TZ — transpose exactly, don't rewrite semantics. Watch for wording corrections between TZ rounds.

## Visual design & UX direction

- Palette (anxiety theme): light-blue bg #EDF3F7, white sections, buttons/accents #54758B, body text #293D4B, final block #304B60. Previous theme was lavender.
- Logo recolored via CSS filter to accent #54758B in header/footer; underlying image file untouched. Check logo recoloring in every theme swap.
- Photography: theme-matched stock (woman at window, online consultation on laptop, calming nature in final block).
- Preserve template's fonts, card/button dimensions, and mobile adaptation across swaps; TZ may authorize targeted deviations.
- «Узнаёте себя?» cards: single vertical column (01–06 stacked) on all breakpoints (user-directed). Later refinement: on desktop, card text is no longer constrained to a narrow width — lines span full card width so cards are shorter and the block is more compact vertically; mobile unchanged. Keep both behaviors unless TZ says otherwise.
- «Как проходит консультация?» step digits 01–04 enlarged on desktop only; mobile unchanged — breakpoint-scoped typography/layout tweaks are an accepted pattern.
- Mobile UX: sticky bottom action bar («Записаться на консультацию», «Написать в MAX») — scroll-triggered reveal at «Узнаёте себя?». Must be preserved.
- OG/social meta: title «Психолог при тревоге — онлайн | Пространство психологии», anxiety-topic description, logo as preview image. Update OG tags on every theme swap. Offer pending: dedicated large og:image instead of small square logo.

## Decisions, constraints & rationale

- TZ-driven swaps: change only what the TZ specifies — no extra edits, no silent fixes; report causes first if something must change beyond TZ.
- TZ compliance checklist pattern: numbered changes + general requirements (keep design/colors/fonts, verify desktop + mobile, leave the rest untouched). Follow that structure when confirming completion.
- Supabase requires env vars in `.env` — never store credentials in memory. Past issue: `supabaseUrl is required` when dev server started before `.env`; fixed by touching `.env` to restart server.
- Lead flow: form submit → DB + Supabase edge function sends Telegram notification (fields: имя, телефон, способ связи, комментарий, дата/время Москва, страница). Fixed emoji-headed format (🔔 Новая заявка / 📍 Источник / 👤 Имя / 📱 Телефон / 💬 Способ связи / 📝 Комментарий / 📅 Дата и время / 🔗 Страница). Source string: «6 Психолог при тревоге лендинг».
- Secrets: never store/repeat secrets in chat; route through Bolt Secrets UI only; exposed bot tokens must be revoked via @BotFather.
- Telegram caches link previews; stale previews reset via @webpagebot → /update.

## Open questions & assumptions

- Pending: user review of desktop «Узнаёте себя?» text width change — further compaction (card height/spacing) offered if requested. Also pending: review of enlarged desktop step digits.
- Pending: verify Telegram link preview shows new title/description/logo (may need @webpagebot reset); possible dedicated large og:image request.
- Pending: `TELEGRAM_BOT_TOKEN` / `TELEGRAM_CHAT_ID` must be in Bolt Secrets; test submission needed to verify end-to-end delivery. Unknown whether old exposed token was revoked.
- Unknown: whether Supabase credentials point to the intended instance; where form submissions land.
- Booking currently via CTA + MAX messenger + form → Telegram; no online scheduling system inferred.
- Assumption: future theme variants arrive as TZ copy blocks; palette/copy are per-TZ rather than a global design system.