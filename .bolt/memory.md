# Project memory

## Product intent & audience

- Vite + React landing, Supabase-backed. Template «Психолог после измены» cloned into «Психолог при тревоге» via user TZ (tech spec).
- Single-page consultation landing with booking flow («Записаться на консультацию» CTA + MAX messenger); audience — prospective clients seeking help with anxiety, online consultations (60 мин, 1500 ₽).
- TZ pattern: reuse existing landing structure, swap semantic copy, colors, photos, targeted tweaks. Third such adaptation applied; expect similar future requests. Deployed URL: https://prostranstvo-trevoga.bolt.host (sibling: https://prostranstvo-izmena.bolt.host).
- Landing sections: hero, «Узнаёте себя?», «Почему так трудно…», «Чем поможет психолог?», «Как проходит консультация?» (4 steps), «Пространство психологии», «Стоимость», «Как записаться» (3 steps), заключительный блок, thank-you page after form submit.
- Anchors exist for all major sections; two synthetic anchors (`#garantiya`, `#chto-vazhno`) added as hidden markers inside «Стоимость» and «Пространство психологии» blocks for Yandex Direct quick links.

## Brand personality & voice

- Calm, empathetic, supportive; speaks directly to the reader («вы»), names feelings without judgment.
- Copy is fully user-supplied in each TZ — transpose exactly, don't rewrite semantics.

## Visual design & UX direction

- Palette (anxiety theme): light-blue bg #EDF3F7, white sections, buttons/accents #54758B, body text #293D4B, final block #304B60. Previous theme was lavender.
- Logo recolored via CSS filter to accent #54758B in header/footer; underlying image file untouched. Check logo recoloring in every theme swap.
- Photography: theme-matched stock; preserve template fonts, card/button dimensions, mobile adaptation across swaps; TZ may authorize deviations.
- «Узнаёте себя?» cards: single vertical column on all breakpoints; desktop card text spans full card width. Step digits 01–04 enlarged on desktop only — breakpoint-scoped tweaks are an accepted pattern.
- Mobile UX: sticky bottom action bar («Записаться», «Написать в MAX») — scroll-triggered reveal at «Узнаёте себя?». Must be preserved.
- Smooth scroll-to-anchor is configured site-wide; anchors must keep section headings fully visible after navigation — required for future anchor/quick-link work.
- OG/social meta: anxiety-topic title/description, logo as preview image. Update OG tags on every theme swap.

## Decisions, constraints & rationale

- TZ-driven swaps: change only what the TZ specifies — no extra edits, no silent fixes; report causes first if anything must change beyond TZ. Confirm completion using the numbered-checklist structure.
- Synthetic anchors within existing blocks are an accepted technique for quick links when no dedicated section exists (invisible, no design impact).
- Quick-link format constraints from TZ: headings ≤30 chars, descriptions ≤60 chars, non-repeating headings; explicit verification of each link required before delivery.
- Supabase requires env vars in `.env` — never store credentials in memory. Past issue: `supabaseUrl is required` if dev server starts before `.env`; fix by touching `.env` to restart.
- Lead flow: form submit → DB + Supabase edge function Telegram notification (source «6 Психолог при тревоге лендинг») → redirect to thank-you page.
- Analytics: Yandex.Metrika 116543209 on main + thank-you pages; replaced old counter 115056069. Counter codes are user-supplied; install verbatim on any new page.
- Secrets: never store/repeat secrets in chat; route through Bolt Secrets UI only; exposed bot tokens must be revoked via @BotFather.
- Telegram caches link previews; reset stale previews via @webpagebot → /update.

## Open questions & assumptions

- Pending: user review of desktop «Узнаёте себя?» text width; enlarged desktop step digits; and the new anchor links before ad launch (assistant cannot visually verify on live devices).
- Pending: verify Telegram link preview shows new title/description/logo; possible dedicated large og:image request.
- Pending: `TELEGRAM_BOT_TOKEN` / `TELEGRAM_CHAT_ID` in Bolt Secrets; end-to-end test submission. Unknown if old exposed token was revoked.
- Pending: confirm Metrika 116543209 data flow after publish; whether old counter 115056069 was deleted in Metrika.
- Unknown: whether Supabase credentials point to the intended instance; where form submissions land.
- Booking via CTA + MAX messenger + form → Telegram + thank-you redirect; no online scheduling system inferred.
- Assumption: future theme variants arrive as TZ copy blocks; palette/copy are per-TZ rather than a global design system.