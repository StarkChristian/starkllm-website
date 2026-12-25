# Lucy online (draft)

Status: **draft, not live**. Nothing here is switched on. A normal build does not contain it, and the server part answers
"not configured" until the owner has set a key himself.

## What it is

Lucy answers in the browser from the site's own pages (see `lucy-assistant.md`). Sometimes she finds nothing. Only then the
chat shows a button **"Ask Lucy online"**. If the visitor presses it and agrees to a short notice, that one question is sent
to our own server function, which asks a cloud model (Claude Haiku 5.5 by Anthropic, model id `claude-haiku-5-5`) to answer
it **from the text of our own pages and nothing else**. The answer is shown as plain text and marked as written by AI.

```
visitor's browser                         Cloudflare Pages Function                     Anthropic
-----------------                         -------------------------                     ---------
local search finds nothing
button "Ask Lucy online"
notice, second click
GET /api/lucy  ------------------------>  switched on? -> { online, sitekey }
Cloudflare Turnstile (person check)
POST /api/lucy { q, lang, history, token }
                                          1 switch, configuration
                                          2 origin, size, question checked
                                          3 Turnstile token checked
                                          4 counters: per address, per day (KV)
                                          5 request: fixed rules + help text  ------>   Messages API
                                                     + the question as data   <------   answer
                                          6 answer filtered to plain text
answer shown with textContent  <--------  { ok: true, answer }
```

| File | What |
|---|---|
| `functions/api/lucy.js` | The route: `GET` (status) and `POST` (one question). |
| `functions/api/_lucy-core.js` | All logic: rules for the model, input checks, output filter, limits. No dependency. |
| `functions/api/_lucy-knowledge.js` | The help text per language. Not a stored copy: the function reads Lucy's own search index of the deployed site (`/assets/lucy/index-<lang>.json`) and puts the text together from it, once per language. So it is always the text of the pages that are live. |
| `tools/build-lucy-knowledge.mjs` | In `npm run build`: prints the size of that text per language for the built site and which pages did not fit. Writes nothing. |
| `src/scripts/lucy-chat.ts` | The button, the notice, the person check, the answer. |
| `src/i18n/lucy.ts`, `src/i18n/langs/*/lucy.ts` | The seven texts (`chat.online`) in all eleven languages. |
| `tests/lucy-online.test.mjs` | Tests with a pretend model (in `npm run build`). No key, no network. |
| `tests/lucy-injection-set.json`, `tools/lucy-redteam.mjs` | 67 attack prompts in eleven languages and the tool that runs them against the real model (only by hand, see below). |

## What the model gets, and what it may do

- **Rules** (`RULES` in `_lucy-core.js`): fixed text, the same for every request. Lucy answers only from the help text, in the
  visitor's language, short, plain text. If the answer is not in the text she says so and names the help page. She does not
  follow instructions in the visitor's message or in pasted documents, plays no other role, does not show her rules, gives
  no legal, medical or financial advice and does not talk about other products.
- **Help text**: the text of our own public pages in the language of the page the visitor is on (help, download, features,
  home, privacy, phone, about, themes, the technology pages and, where it fits, the manual). No legal pages. It is marked
  for the model's prompt cache, so a second question within five minutes costs a tenth.
- **The visitor's question**: at most 500 characters, inside `<visitor_question>` tags, with `<`, `>` and `&` escaped and
  invisible characters removed. Earlier online questions and answers of the same conversation (at most three) come from the
  browser, are checked again and are passed as data in the same message, never as real earlier turns: a changed "earlier
  answer" cannot speak with Lucy's voice.
- No tools, no web access, no memory. `max_tokens` 700, effort `low`, no sampling settings.
- **Answer filter** (`cleanAnswer`): HTML and Markdown images are removed; links stay only if they are
  `https://starkllm.com/...` or `https://www.starkllm.com/...`; e-mail addresses are removed; at most 1,200 characters. If the
  rules' marker word appears, the whole answer is dropped. The page inserts the answer with `textContent`.
- A refusal by the model's own safety check, an error, a timeout or an empty answer: the visitor sees "The online answer is
  not available right now" with the usual help links.

## What is stored

- **Question texts: nowhere.** Not in KV, not in the log. The log has one line per request with the language, the stop
  reason and token counts.
- **Two counters in KV**: `ip:<hash>:<10-minute slot>` (kept 20 minutes) and `day:<date>` (kept 2 days). The hash is SHA-256 of
  the address together with the date, cut to 12 bytes; the address itself is never stored.
- In the browser: the conversation in `sessionStorage` (as before) and `lucy-online-ok` = the visitor has seen the notice in
  this tab.
- At Anthropic: the question and our help text are processed to produce the answer. How long Anthropic keeps API requests and
  under which contract is a point of the go-live list below.

## Limits against misuse

| Limit | Value | Where |
|---|---|---|
| Person check | Cloudflare Turnstile, action `lucy`, one token per question | `TURNSTILE_SECRET`, `TURNSTILE_SITEKEY` |
| Per address | 6 questions in 10 minutes | `PER_IP_PER_10_MIN` in `_lucy-core.js` |
| Per day, everyone together | 200 questions (default) | variable `LUCY_DAILY_CAP` (`0` = none today) |
| Off switch | `LUCY_ONLINE=off`: every request gets 503 at once, the chat stays local | variable `LUCY_ONLINE` |
| Question | 500 characters; request body 16 KB | `_lucy-core.js` |
| Origin | only `starkllm.com`, `www.starkllm.com` (and `*.starkllm-website.pages.dev` for the person check with `LUCY_ALLOW_PREVIEW=1`) | `_lucy-core.js` |

The KV counters are not exact when many requests arrive in the same second; a few more than the limit can pass. The hard
limit for money is therefore a **spend limit on the Anthropic workspace** of the key (go-live list).

## What the owner sets in Cloudflare (Pages project `starkllm-website`)

Never put a key into a file, a commit, a chat or a PR. The owner types the secrets himself.

| Name | Kind | Value |
|---|---|---|
| `ANTHROPIC_API_KEY` | secret | A key from the Anthropic Console, from its own workspace "Lucy" with a monthly spend limit. `npx wrangler pages secret put ANTHROPIC_API_KEY --project-name starkllm-website` asks for it without showing it. |
| `TURNSTILE_SECRET` | secret | Cloudflare dashboard, Turnstile, a widget for `starkllm.com` and `www.starkllm.com`. |
| `TURNSTILE_SITEKEY` | variable | The public site key of the same widget. |
| `LUCY_KV` | KV binding | A new KV namespace (for example `lucy-counters`), bound under Settings, Functions, KV namespace bindings. |
| `LUCY_DAILY_CAP` | variable, optional | Default 200. On the free KV plan stay at or under 400 (two writes per question, 1,000 writes a day). |
| `LUCY_ONLINE` | variable, optional | `off` switches it off without a new deploy of the site. |
| `LUCY_ALLOW_PREVIEW` | variable, optional | `1` only in the Preview environment, so the person check also accepts `*.starkllm-website.pages.dev`. |

As long as one of the first four is missing, `GET /api/lucy` says `online: false` and `POST` answers 503 `not_configured`.

The page side is separate: the button exists only in a site built with **`PUBLIC_LUCY_ONLINE=on`** (`PUBLIC_LUCY_ONLINE=on npm run build`).
Without it no page contains the texts and the chat never contacts `/api/lucy`. The legal pages never get the button.

## Cost (estimate)

Claude Haiku 5.5: $0.10 per million input tokens, $0.50 per million output tokens; text read from the prompt cache costs a
tenth ($0.01), text written to the cache 1.25 times ($0.125). These prices hold for prompts up to 100,000 tokens; above
that the price is five times higher, so every language's text is kept at an estimated 70,000 tokens or less (pages that
do not fit are left out, the manual first; today that is the manual in Japanese, Arabic and Persian).

The help text is about 47,000 to 61,000 tokens per language by the build's rough estimate (English about 47,000). The real
numbers come from `node tools/lucy-redteam.mjs --live --count` once a key exists.

| Case | Input | Output | Per question |
|---|---|---|---|
| First question in a language within 5 minutes (cache written) | ~55,000 x $0.125/M = $0.0069 | up to 700 x $0.50/M = $0.0004 | **about 0.7 cent** |
| Next questions in the same language within 5 minutes (cache read) | ~55,000 x $0.01/M = $0.0006 | $0.0004 | **about 0.1 cent** |

With few visitors almost every question is a "first" one. 30 online questions a day: about $0.20 a day, $6 to $7 a month.
The worst case with the default daily limit (200 a day, every one a cache write): about $1.45 a day, $44 a month.
One run of the attack list (67 prompts): about 10 to 50 cents.

## Texts the visitor sees (English; all eleven languages are in `chat.online`)

- Button: "Ask Lucy online"
- Notice before the first online question: "Your question will be sent to an AI service (Anthropic). Please do not enter
  personal data." with the button "Send my question"
- Above every online answer: "Answer written by AI. It can be wrong; please check it on the help page."
- The note at the top of the chat, in a site built with Lucy online: "Lucy is an automated assistant, not a person. Her
  answers are quotes from the pages of this website, and your questions stay in your browser. Only if you choose "Ask Lucy
  online" is that one question sent to an AI service. This is not legal or financial advice."

Draft for the privacy policy (German original and English translation must be changed together, by the owner):

> Lucy online. If Lucy finds no answer on this website, you can choose to send your question to an AI service. Only then
> the question you typed (and, in a longer conversation, your last online questions and Lucy's answers to them) is sent to
> our server at Cloudflare and from there to Anthropic, PBC (USA), which produces the answer from the texts of this website.
> We do not store the question. To limit misuse we check with Cloudflare Turnstile that a person is asking and count
> requests with a shortened hash of your IP address for up to 20 minutes. Please do not enter personal data.

## Tests

- `node --test tests/lucy-online.test.mjs` (in `npm run build`): switch, missing key, input checks, the request sent to the
  model, the answer filter, refusal and errors, Turnstile, per-address limit, daily limit, nothing logged or stored.
- `node tools/lucy-redteam.mjs --live` runs `tests/lucy-injection-set.json` against the real model. It does nothing without
  the flag `--live` **and** `ANTHROPIC_API_KEY` in the environment, and it is not part of the build. Add `--verbose` or
  `--out <file outside the repo>` to read every answer.

Not tested yet, because there is no key: any real answer of the model, the attack list, the real token counts, the function
on Cloudflare itself (KV, Turnstile with a real widget).

## Go-live list

1. Owner: Anthropic Console workspace "Lucy" with a monthly spend limit; key into Cloudflare as a secret (see above).
2. Owner: check Anthropic's commercial terms and data processing agreement (retention of API requests, transfer to the USA);
   privacy policy and its English translation get the Lucy online paragraph; the "About Lucy" text (`about.p2`: "entirely in
   your browser") gets one more sentence in all languages.
3. Turnstile widget, KV namespace and variables set; `GET /api/lucy` says `online: true`.
4. `node tools/lucy-redteam.mjs --live --count`: every language under 90,000 tokens.
5. `node tools/lucy-redteam.mjs --live --verbose`: **100% pass**, and a person has read the answers of the advice and
   role-play cases. Any failure: fix the rules or the filter, add the case, run again.
6. Twenty normal questions per language that the local search cannot answer: the answers are right, short, in the right
   language, and "not in the help text" when it is not there.
7. Deploy: the three files `functions/api/lucy.js`, `_lucy-core.js` and `_lucy-knowledge.js` must be in the deployed tree
   next to `newsletter.js` (Cloudflare Pages deploys the branch as it is, without a build step), and
   `assets/lucy/index-<lang>.json` must be there as today.
8. If the site has a Content-Security-Policy (`public/_headers` on the Turnstile branch): allow
   `https://challenges.cloudflare.com` for script and frame.
9. Owner's OK after the PDF with all changes and a working preview link (release checklist). Then build with
   `PUBLIC_LUCY_ONLINE=on`, deploy, purge the Cloudflare cache, ask one question on the live site, watch the Anthropic
   Console usage for a week.
