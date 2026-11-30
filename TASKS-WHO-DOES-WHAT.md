# Orarito · who does what to make the site live (30 Nov 2026)

Three people: **Yumna** (founder) · **ChatGPT** (writer) · **Claude** (checks facts, builds, technical).
Order of work for every page: ChatGPT writes → Yumna pastes it to Claude → Claude checks the facts → Yumna says yes → Claude builds.

## YUMNA (only you can do these)
1. **Domain**: choose the name (orarito.com is taken; e.g. orarito.co, orarito.app, getorarito.com) and buy it (Vercel → Domains, about 10–40 USD a year, estimate). Tell Claude the name.
2. **Supabase, one setting** (2 minutes, Claude sends the steps with pictures): add the site address so the sign-in link brings people back to the site.
3. **Resend account** (free to start, for emails at volume): after the domain. Claude sends the steps.
4. **Vercel plan**: decide on the paid plan (about 20 USD a month). As far as Claude knows, the free plan is for personal, non-commercial sites and has a daily limit on updates (we hit it on 30 Nov). Check on vercel.com/pricing.
5. **Logo file** (PNG or SVG) for the small icon in the browser tab and the picture that shows when the link is shared on WhatsApp.
6. **Answers**: (a) when you test Whisper It, does an email reach you? (b) the Orarito Instagram name, if there is one.
7. **ChatGPT**: send it the tasks in CHATGPT-INBOX.md one by one, paste each answer to Claude, then approve the words.
8. **Last step**: your "yes" to remove the password.

## CHATGPT (writing) → full list: CHATGPT-INBOX.md
Daily Ritual v2 (if still wanted) · Hyaluronic acid hero page · 4 "how to deal with" pages (bleeding gums, bad breath, dry mouth, sensitivity) · About · Privacy, Terms, Cookies, Medical disclaimer, Affiliate disclosure · Tool hygiene page · Teeth whitening (wait: its facts file is not ready yet).
One line to start each: "Read CHATGPT-INBOX.md in yumii25/orarito and do task 1. Give me the full text."

## CLAUDE (technical + building)
1. LATER (her decision 30 Nov): sign-in (Supabase magic link) + saving to an account. For now everything saves on the visitor's phone; the fake sign-in boxes were removed.
2. Emails through Resend (sign-in link, welcome) once the domain and account exist.
3. Whisper It: an email to Yumna with every new question + a simple page to read and answer them.
4. Build every page Yumna approves; take it off the "Coming soon" list (src/lib/coming-soon.ts).
5. Small icon + share picture (from her logo) · Orarito "page not found" page.
6. Let Google see the site: remove "do not index", add the page list (sitemap) · remove the brown "Prototype" strip.
7. Speed fix for /ritual, /routine, /shelf.
8. Full check of every page on phone + desktop with the visual QA editor.
9. Teeth whitening facts file (evidence writer) so ChatGPT can write that page.
10. Remove the password only after Yumna's yes.
