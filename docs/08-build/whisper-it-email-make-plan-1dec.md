# Whisper It → email to her, via MAKE · PLAN (roadmap item 2) · 1 Dec 2026 · waits her yes

## What happens (in everyday words)
1. A visitor sends a question in Whisper It → it is saved in Supabase (table `whisper_questions`), as today.
2. NEW: the moment a row is saved, Supabase "rings a doorbell" (a Database Webhook) at a private Make address.
3. NEW: Make receives the question and sends her ONE email: subject "New Whisper It question", body = the question, language, time.

Nothing on the website changes (no code, no deploy, no Vercel build). The Make address lives only inside Supabase, never in the site code.

## Choices made (Technical Director)
- Trigger = Supabase Database Webhook on INSERT (instant, uses Make credits only when a question really arrives). Rejected: Make "Supabase → Watch rows" (checks every 15 min and spends credits even when nothing came).
- Email = Make module "Email → Send an email to a team member" = sends to the email she uses to log in to Make, needs NO Gmail connection. Rejected: Make Gmail module (a personal @gmail.com needs her own Google Cloud project; in "Testing" it must be re-authorised every week) and SMTP + app password (community reports mixed).
  [VERIFY at step 4: the exact module name in her Make screen.]

## Cost (observed from Make's pricing sources, 1 Dec; confirm on make.com/pricing)
Free plan = 1,000 credits a month, max 2 active scenarios. Each question = 2 credits (doorbell + email) → about 500 questions a month free. Supabase webhooks: free plan.

## Steps (she does them; Claude checks each from her screenshot)
MAKE
1. make.com → sign up / log in (free plan) → Create a new scenario.
2. Big "+" → search "Webhooks" → "Custom webhook" → Add → name "Orarito Whisper It" → Save → COPY the address it shows (looks like https://hook.eu2.make.com/...). Keep it private.
3. Click "Run once" (Make now waits for a test question).
SUPABASE
4. supabase.com → project → Database → Webhooks (newer screens: Integrations → Database Webhooks) → Enable if asked → Create a new hook: name `whisper_to_make` · table `whisper_questions` · event Insert only · type HTTP Request · method POST · URL = the Make address · Save.
TEST
5. She sends a test question on www.orarito.app (e.g. "test 1") → Make shows a green bubble with the question.
MAKE
6. Add a module after the webhook → "Email" → "Send an email to a team member" → To = herself · Subject "New Whisper It question" · Content: Question = record.question · Language = record.locale · Time = record.created_at.
7. Scheduling = "Immediately" → switch the scenario ON → Save.
8. Test again ("test 2") → the email arrives. Proof = screenshot of the email.
9. Delete the 2 test questions in Supabase (Table editor → whisper_questions).

## Risk (said once)
- Make becomes a new service that sees the question text. The privacy page names Supabase only (privacy-design.html, "Supabase stores Whisper It questions…"). Adding a line about Make = writer job (orarito-arabic-creative-director) + her yes, then one push with the next batch.
- If the Make address leaks, someone could send her fake emails (not read anything). It stays in Supabase only.
