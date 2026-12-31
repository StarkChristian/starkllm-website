# starkllm.com website (redesign branch)

Astro static site. Output keeps the legacy URLs (`about.html`, `tech-rag.html`, ...), so inbound links and SEO survive.

```bash
npm install
npm run dev            # http://localhost:4321
npm run build          # -> dist/
npm run check-links    # build first; checks every local href/src in dist/
npm run check-i18n     # build first; checks <html lang>, canonical, hreflang, language switcher and sitemap
```

## Layout

| Path | What |
|---|---|
| `src/layouts/SiteLayout.astro` | The page shell: nav, footer, fonts, design tokens, canonical, hreflang, Open Graph (one image per page, `src/pages/og/`), JSON-LD, speculation rules, theme toggle. |
| `src/styles/{tokens,base,components}.css` | The 2026 design system: OKLCH colours with `light-dark()`, type scale, spacing, components. No framework. |
| `src/i18n/langs/<lang>/{common,media,start,features,phone,privacy,about,changelog}.ts` | Texts of the 2026 pages, one file per language and page, loaded by `src/i18n/site.ts`. es/fr/it/tr: see `docs/translating-2026.md`. |
| `src/components/AppShot.astro` | App screenshots by media name, with a placeholder until the file exists (see "Media"). |
| `src/data/RELEASE_NOTES.md`, `src/data/changelog.ts` | The app's release notes, parsed at build time into `/changelog`. Copy the new file over it for a new release. |
| `src/i18n/ui.ts` | **The language setup**: `languages`, `defaultLang`, `localizedPaths` (which pages exist in which language), `localePath()`, `alternatesFor()`, and the nav/footer strings. |
| `src/i18n/pages.ts` | The translated pages and what renders them (`home`, `product`, `download`, `help`, `tech-*`). |
| `src/pages/[...page].astro`, `src/pages/[lang]/` | One route template for every translated page: English at the root (`/product`), every other language under its code (`/de/product`). No per-language page files. |
| `src/components/LocalizedPage.astro` | Picks body component, title, description and head tags for a (language, page). |
| `src/components/{Home,FeaturesPage,PhonePage,PrivacyPage,AboutPage,ChangelogPage,DownloadPage,HelpPage,TechPage}.astro` | The page bodies. Download, help and technology copy is in `src/i18n/{download,help,tech}.ts` (+ `langs/<lang>/`); the 2026 pages read `src/i18n/langs/<lang>/<page>.ts`. |
| `src/i18n/shots.ts`, `src/assets/shots/` | Screenshots of the app per UI language, with alt texts. |
| `src/pages/{manual,about,contact,impressum,datenschutz}.astro` | Pages that exist once (the manual is English, the legal pages are German). Body HTML is in `src/content-html/*.main.html`. They have no hreflang tags and no language switcher. |
| `src/components/` | `SiteNav`/`SiteFooter`; the language switcher in the nav lists only the languages a page really exists in. |
| `src/assets/fonts/` | Self-hosted Geist (latin and latin-ext, the second for Turkish ğ ş İ) and Geist Mono (latin), SIL OFL. Source and version: `src/styles/fonts.css`. |
| `public/` | Copied as-is: `CNAME`, `.nojekyll`, `robots.txt`, `favicon.ico`, `assets/`. |
| `public/install.ps1`, `public/install.sh` | The terminal installers, served as https://starkllm.com/install.ps1 (`irm https://starkllm.com/install.ps1 \| iex`) and /install.sh (macOS, says "coming soon" for now). Copies of `scripts/install/` in StarkChristian/StarkLLM, which has the tests and `docs/install-terminal.md`: change them there and copy them here unchanged. After a deploy, purge both URLs in Cloudflare. |
| `legacy/` | The pre-redesign pages, kept for reference until Phase 3 is done. Not built. |
| `mockups/` | The three design directions (A was chosen). Not built. |
| `downloads/` | Gitignored. Installers are on GitHub Releases, not on this site. |

## Lucy (the mascot and website assistant)

Lucy is docked in the bottom-right corner of every page (home: she starts in the hero and walks down while you scroll). Click her and she answers questions about StarkLLM from this website's own pages, entirely in the browser: no LLM, no server, nothing is sent anywhere. The plan, the decisions and why are in `docs/lucy-assistant.md`.

| Path | What |
|---|---|
| `src/components/Lucy.astro` | The figure as inline SVG. Props: `state` (idle, wave, walk, point, talk, celebrate), `pose` (static), `size`, `title`, `uid`. |
| `src/components/LucySay.astro` | Lucy with a speech bubble in the page flow (explanations next to screenshots, SmartScreen note, privacy note, About). |
| `src/components/LucyGuide.astro` | The dock markup, the page data (JSON: labels, chat strings, tour steps) and the scripts. On every page. |
| `src/scripts/lucy-dock.ts` | Always loaded (about 3 KB gzipped with the tour): position, descent on the home page, footer and link avoidance, hide. |
| `src/scripts/lucy-chat.ts` + `lucy-engine.js` | The chat panel and the answer engine (BM25 + curated FAQ). Loaded on first click. |
| `src/scripts/lucy-guide.ts` | The visitor-started "Show me around" tour (not on legal pages). |
| `tools/build-lucy-index.mjs` | After `astro build`: reads `dist/**/*.html`, writes `dist/assets/lucy/index-<lang>.json`. |
| `tools/test-lucy.mjs`, `tests/lucy/` | Quality gate in `npm run build`: questions with expected source pages, unrelated questions, legal-advice questions. `npm run test-lucy` lists every miss. |
| `src/data/lucy-faq/<lang>.json` | Per language: stop words, suffixes, curated FAQ (questions plus a phrase that must exist on a page; the build fails if it does not). |
| `src/i18n/lucy.ts` | Every word she says (English, German): chat, bubbles, tour steps. The scripts contain no words. |
| `public/assets/lucy/` | `lucy.svg`, `png/` poses, `lucy-face-{32,64,180}.png`, `og-lucy.png` (Open Graph, home page only). `tools/lucy/make_assets.py` makes the face and Open Graph images. |

Rules: no sound, no autoplay; `prefers-reduced-motion` means no walking and no looping animation; the dock moves aside when links, buttons or fields would be under her and stays above the footer; "Hide Lucy" is kept in `localStorage` (key `lucy-hidden`, try/catch) and applied before the first paint; the conversation lives in `sessionStorage` only; on imprint and privacy policy she never opens a bubble, gives no legal advice and answers only from the open page (in German, the language of those texts).

Adding a language: add `src/data/lucy-faq/<lang>.json`, the `chat` block and tour steps in `src/i18n/lucy.ts`, and `tests/lucy/questions.<lang>.json`.

## Release data

Version, date, download link, size and SHA-256 come from the latest GitHub release of `StarkChristian/StarkLLM`: `tools/fetch_release.mjs` runs before every `npm run build` and `npm run dev` and writes `src/data/release.json` (not in git); `src/data/release.ts` hands it to the pages. A new release needs no text edits; rebuild and deploy. If GitHub cannot be reached, the build stops: there is no offline fallback, so old numbers can never be shown. `GITHUB_TOKEN` or `GH_TOKEN`, if set, avoids the rate limit. The page itself makes no request to GitHub.

`tools/check_release.mjs` runs right after it in `npm run build` and stops the build when the SHA-256 is not 64 hex characters or is all zeros, when `v<version>` is not a public release, or when the installer's name, size, SHA-256 or date differ from that release. With `SITE_VERSION=2.8.0` it also stops when the release is another version. A private preview built with `npx astro build` and a hand-written `release.json` (placeholder hash) is never deployed.

## Deploy (go-live)

1. Wait until the release (e.g. v2.8.0) is **published** on GitHub: not a draft, not a pre-release, with its `-Setup.exe` asset. The download buttons link straight to that asset and are 404 before.
2. Build: `SITE_VERSION=2.8.0 npm run build && npm run check-links`.
3. Check the build log: `[release] v2.8.0 of <date>, StarkLLM-v2.8.0-Setup.exe, <size> bytes, sha256 <first 12>...` and `[release-check] OK: ...` with the same values as the GitHub release page.
4. Check the log line `[deploy-check] OK`. The build copies `functions/` (the `/api/newsletter` endpoint) into `dist/functions/` and writes `dist/_headers` (security headers; the CSP lists the hashes of the inline scripts the pages really have). Never copy `functions/` by hand.
5. Deploy `dist/` as a whole (the gh-pages tree must contain `functions/api/newsletter.js` and `_headers` at its root). Before pushing gh-pages, run `npm run deploy-check -- <gh-pages checkout>`: it stops when the endpoint or the headers are missing, or when a page has an inline script the CSP would block.
6. Purge the Cloudflare cache.

### Newsletter endpoint and headers

- `functions/api/newsletter.js` limits sign-ups per IPv4 address or IPv6 /64, per e-mail address (all language lists together) and in total per minute (numbers in `LIMITS`). The counters live in the worker's memory and the Cloudflare cache of one location; if a Workers KV namespace is bound as `NL_LIMITS` in the Pages project, they are also shared by all locations. Tests (fake Zoho, no network): `npm run test-newsletter`.
- Cloudflare Turnstile ("are you a person" check of the sign-up form): see the next section.
- `NL_ALLOW_PREVIEW=1` lets `*.starkllm-website.pages.dev` previews post to the endpoint; production leaves it unset.
- A new inline `<script>` needs nothing by hand: the build adds its hash to the CSP. An inline event handler (`onclick="…"`) stops the build; use `addEventListener` in a script instead.

### Cloudflare Turnstile for the sign-up form

What the code does: with a site key, every sign-up form carries the Turnstile widget (`src/components/NewsletterSignup.astro`). Its script is loaded from `https://challenges.cloudflare.com` only when the visitor goes into the email field, in the page's language and theme, and it shows a box only when Cloudflare wants a click. The build then allows that one host in `script-src` and `frame-src` of the CSP and adds one paragraph to the newsletter section of the privacy pages. Without a site key nothing of this is built: no widget, no extra host, no paragraph. The endpoint checks the token only while `NL_TURNSTILE=on`: it must come from `starkllm.com` or `www.starkllm.com` and carry the action `newsletter`; otherwise the answer is 403 `check` and the page asks the visitor to confirm and try again. The sign-up limits stay as they are.

Steps for the owner, in this order:

1. Cloudflare dashboard → **Turnstile** → **Add widget**. Name: e.g. `StarkLLM newsletter`. Hostnames: `starkllm.com` and `www.starkllm.com`. Widget mode: **Managed**. Create.
2. Cloudflare shows two keys. Give the **site key** to the coordinator (it is public and ends up in the pages): it goes into `turnstileSiteKey` in `src/config/newsletter.ts`, or into the build variable `PUBLIC_TURNSTILE_SITEKEY`. Keep the **secret key** to yourself.
3. The site is built and deployed with the site key (normal deploy, steps above). From now on the form sends a token; the endpoint does not ask for it yet, so nothing can break.
4. Cloudflare dashboard → **Workers & Pages** → `starkllm-website` → **Settings** → **Variables and Secrets** (Production):
   - add `TURNSTILE_SECRET`, type **Secret** (encrypted), value = the secret key. Type it in yourself; never put it into a chat, a file or git.
   - add `NL_TURNSTILE`, type **Text**, value `on`.
   Save and redeploy the project (variables apply to a new deployment). Do this only after step 3 is live: with `NL_TURNSTILE=on` and pages without the widget, every sign-up is refused.
5. Test: sign up on the live site with an address of your own; the confirmation mail must arrive. To switch the check off again, delete `NL_TURNSTILE` (or set it to `off`) and redeploy.
6. Optional, a second wall in front of the endpoint: **Security** → **WAF** → **Rate limiting rules** → Create rule: URI path equals `/api/newsletter` and request method equals `POST`; e.g. 5 requests per 10 seconds per IP → Block for 10 minutes. The free plan has one such rule (and may offer only some of these periods; take the nearest).

Previews on `*.starkllm-website.pages.dev` pass the check only if that hostname is also added to the widget and `NL_ALLOW_PREVIEW=1` is set. Local test of the markup with Cloudflare's public dummy key: `PUBLIC_TURNSTILE_SITEKEY=1x00000000000000000000AA npm run build`.

## Rules

- Installers go to GitHub Releases. Never put binaries under `public/`.
- Run `npm run build && npm run check-links` before every deploy. This is the check that would have caught the 404 download links.
- Legal pages (`impressum`, `datenschutz`) are German legal text: change them only on purpose. `/privacy-policy` is the English courtesy translation of `datenschutz`; the German text is legally binding, so change both together and keep the notice on both pages.
## Preview deploys

Previews go to a **separate** repo (`StarkChristian/starkllm-website-preview`, GitHub Pages), never to the live `gh-pages` of this repo.

- Preview URL: https://starkchristian.github.io/starkllm-website-preview/
- Publish by hand (Git Bash, from `website/`): `bash tools/publish-preview.sh`. It builds, runs the link check, applies `tools/prepare-preview.mjs`, and force-pushes to the preview repo.
- `tools/prepare-preview.mjs` rewrites root-absolute URLs to the preview base path, adds `noindex` and `robots.txt Disallow: /`, drops `CNAME` and `sitemap.xml`, and adds a yellow "PREVIEW BUILD <sha>" bar.
- Automatic previews on every push: `tools/preview.workflow.yml` is ready. Pushing a file under `.github/workflows/` needs a token with the `workflow` scope. Once you have one: `git mv tools/preview.workflow.yml .github/workflows/preview.yml`, commit and push. The secret `PREVIEW_DEPLOY_KEY` is already set on this repo.

## Languages

English is the default language and lives at the site root; every other language lives under its code: German `/de/`, Spanish `/es/`, French `/fr/`, Italian `/it/`, Turkish `/tr/`, Arabic `/ar/`, Persian `/fa/` (both right-to-left), Simplified Chinese `/zh/` (`<html lang>` and hreflang `zh-Hans`), Japanese `/ja/`. Nothing on a page may assume the reader is in Germany, except the legal pages (`impressum`, `datenschutz`), which are German legal text (their `<html lang>` is `de`).

First visit: a visit from outside to an English page moves to the first language of the visitor's browser list that the site has (`langScript` in `SiteLayout.astro`). English first in the list, or no match, stays English. Inside the site (same-site referrer) and on the other languages' URLs nothing is moved, so the switcher works; `#lang-en` keeps English. Nothing is stored or sent.

The legal texts are not translated into the new languages. `/privacy-policy` is the English courtesy translation of the privacy policy, `datenschutz` and `impressum` are the legally binding German originals, and the footer of `es`, `fr`, `it`, `tr`, `zh` and `ja` links to a short notice page (`/<lang>/legal`) that points to all three. The text of the new languages is AI-drafted: every page shows a small notice in the footer (`footer.aiNote`) and the native-speaker review list is `docs/translation-review.md`.

Chinese and Japanese: since app 2.7.0 the app has an interface in all ten languages of the site (en, de, es, fr, it, tr, ar, fa, zh, ja); pages name app labels as the app shows them in that language (from `frontend/src/i18n/<lang>.json` of the app repo). Where an older page still gives an English label with a translation in brackets, the label was not found in the app's file. They use the system CJK fonts, no web font (`src/styles/cjk.css`: fonts, line height, `line-break: strict`, headline sizes). Lucy cuts CJK text into words with `Intl.Segmenter` and words into character pairs (`src/scripts/lucy-engine.js`); `tools/check_language_mix.py` counts CJK characters and tells Chinese from Japanese by kana. Languages added after the first six keep their 2.6.0 and phone sections in `src/i18n/langs/<lang>/release260.ts` and `release250.ts`.

Rules the build checks (`npm run check-i18n`): every page has one canonical URL (itself); a page that exists in several languages lists all of them plus `x-default` (the default language, or the first language of the page if the default has none) as `hreflang` alternates, and every alternate lists the same set; a page that exists in one language has no hreflang tags and no language switcher; every page is in `sitemap.xml`. `python3 tools/check_language_mix.py --root dist` checks that no page contains sentences of another language.

### Right-to-left languages (ar, fa)

- `dir: 'rtl'` in `allLanguages` (`src/i18n/ui.ts`) makes `SiteLayout` write `<html lang="ar" dir="rtl">`; `dirOf(lang)` gives the direction anywhere. `npm run check-i18n` checks that every ar/fa page has `dir="rtl"` and every other page `dir="ltr"`.
- The CSS uses logical properties (`padding-inline-start`, `inset-inline-end`, `text-align: start`, ...), so LTR is unchanged and RTL mirrors by itself. Mirrored on purpose: direction icons (`Icon` adds `ico-dir`, e.g. `arrow`), the hero glow, the privacy diagram (`PrivacyDiagram.astro`), Lucy's dock (bottom-left, `lucy-dock.ts`), her bubbles and the pointing Lucy. Never mirrored: logos, screenshots, the app-window and phone frames, code.
- Text: page strings are plain text, so English labels, paths, versions, URLs, SHA-256 and e-mail addresses inside ar/fa text are wrapped in Unicode isolates with `L()` (`\u2066…\u2069`, the plain-text form of `<bdi dir="ltr">`) at the top of each `src/i18n/langs/{ar,fa}/*.ts`; the HTML pages (manual, contact) use `<bdi>` and `dir="ltr"`. The changelog notes keep `lang="en" dir="ltr"`.
- Persian: Persian digits in prose (Latin in versions, SHA-256, technical tables, URLs), Persian ی/ک only, ZWNJ (می‌شود). Arabic: Western digits.
- Font: Vazirmatn v33.003 (SIL OFL), subset to Arabic + Latin as one variable woff2 (`src/assets/fonts/`, `src/styles/fonts.css`), loaded only on ar/fa pages (`tokens.css`); fallback Segoe UI, Tahoma. No negative letter-spacing on Arabic script.
- Lucy: `fold()` in `src/scripts/lucy-engine.js` normalises Arabic script (alef forms, ي/ى→ی, ك→ک, ة→ه, diacritics, tatweel, ZWNJ, bidi controls, Arabic-Indic and Persian digits); the FAQ json may list `prefixes` (Arabic article), stripped before the suffixes.
- Since app 2.7.0 the app has an Arabic and a Persian interface (right to left; the Persian interface shows Solar Hijri dates). Pages name buttons by the app's own ar/fa label; an English label with a translation in brackets is left only where the app's translation file has none.

### Adding a language

Example: Portuguese (`pt`, added Dec 2026; the pt files are the worked example). Nothing in the English or German files changes; everything for a language is in its own files, and the build fails with the list of missing keys if a file does not have every key (and the same list lengths) as the English one.

1. `src/i18n/ui.ts`: add `pt: { name: 'Português', locale: 'pt_PT' }` to `allLanguages`, add `pt` to `localizedPaths` (`[...translated, '/legal']`) and to `aiTranslated` (so it shows the AI notice and the English screenshots).
2. Create `src/i18n/langs/pt/`: the 2026 page texts `common.ts`, `media.ts`, `start.ts`, `features.ts`, `phone.ts`, `privacy.ts`, `about.ts`, `changelog.ts` (shaped like `src/i18n/langs/en/`), and `ui.ts`, `download.ts`, `help.ts`, `tech.ts` (`{ labels, pages }`), `shots.ts` (alt texts), `pages.ts` (titles and the legal-notice text), `lucy.ts`, each a default export shaped like the `en` object of the file of the same name in `src/i18n/`. Add the language's sections to `src/i18n/release250.ts` and `release260.ts`.
3. Create `src/content-html/manual.main.pt.html` and `contact.main.pt.html` (translations of the English ones; links go to `/pt/...`).
4. Lucy: `src/data/lucy-faq/pt.json` (stop words, suffixes, FAQ questions with the phrase of the answer passage) and `tests/lucy/questions.pt.json` (40+ questions, unrelated and legal-advice questions). `npm run build` runs the quality gate.
5. Build with `SITE_LANGS=en,pt npm run build` while working (only those languages are built), then `npm run build`, `npm run check-links`, `npm run check-i18n`.
6. A language that comes with a later app release (Ukrainian: 2.11) is gated: `src/data/langGate.ts` (`UK_SINCE`, `hasUk`)
   keeps it out of `languages` until the release the site offers is that version, so it has no pages, hreflang tags,
   sitemap entries or switcher entry before then, and its Lucy file carries a top-level `"since"` that the index build and
   the Lucy test respect. To preview it, lower the version locally and never commit that.

If the app has an interface in that language, add its screenshots (`tools/screenshots/`, `tools/make_shots.py --lang pt`) and point `shots` at them in `src/i18n/shots.ts` instead of the English ones.

## Media

Screenshots: `src/assets/media/<lang>/<lang>-<name>.png` (PNG, at least 1920 px wide; the build makes AVIF and WebP in 640/960/1280/1920). Names: `01-home`, `02-inbox`, `03-chat-sources`, `04-source-page`, `05-scam-warning`, `06-book-summary`, `07-image-question`, `08-recording`, `09-web-task`, `10-terminal`, `11-compare-models`, `12-settings-phone`, `13-privacy-network`, `14-themes`, `15-settings-models`, and the Android app `phone-01-chat` and `phone-02-home` (portrait, 1080 x 2340, from `SiteShotsTest` in the app repo: `./gradlew testDebugUnitTest --tests '*SiteShotsTest'`, output `build/outputs/screens/site-<lang>-*.png`; their top 28 dp stay empty for the status bar that `PhoneFrame.astro` draws). No videos and no film on the site until after 2.8 (owner, Dec 2026): every page shows still screenshots in the page language. Media must show the current app logo.

Old addresses: `/product` (every language) and `/android` are redirect pages to `/features` and `/phone` (`redirects` in `src/i18n/pages.ts`).

## Screenshots (older, 2.x)

`tools/screenshots/README.md` explains how the screenshots are made (invented demo data only). `tools/make_shots.py` turns them into the optimised WebP files.


First-visit redirect test: `npm run check-first-visit` (after a build) runs the script of `dist/index.html` with fake browsers (pt, pt-BR, pt-PT and every other language). Portuguese has no newsletter list yet: `functions/api/newsletter.js` sends pt sign-ups to the English list until a pt list key is added to `LIST_KEYS`.
