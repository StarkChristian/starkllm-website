# Website plan "Bright desk": shared status

One file for everyone who works on the new website plan (approved by the owner on 6 Dec 2026).
Update it in the same PR as the work. Newest stage first. "Blocked on" names who has to act.

## Stage 1: base (6 Dec 2026)

### Done (in review, PRs into `redesign`)

| Item | PR | Notes |
|---|---|---|
| Release data generated at build | data + download PR | `tools/fetch_release.mjs` reads the latest GitHub release before every `npm run build` / `npm run dev` and writes `src/data/release.json` (version, date, installer name, URL, size, SHA-256). The file is not in git. If GitHub cannot be reached or the release is incomplete, the build stops with a clear message; there is no fallback to old numbers. The page makes no network request. |
| No hard-coded current version | data + download PR | "StarkLLM 2.6.0" in the features description, the pending-media labels and the clip lede is gone in all 10 languages; the `-Version` example of the terminal install shows the current version. Remaining version numbers on the site are history ("New in 2.7.0", "since 2.5.0", manual chapters, changelog), not the current release. |
| /download meta description | data + download PR | New description in all 10 languages (no "Research Beta", no Docker, version from the release data); the old unused head files with the 1.0-era text are removed. The download hero no longer says "Windows Research Beta". |
| hreflang | already on `redesign` | Every translated page links all 10 languages plus `x-default` (`src/i18n/ui.ts` `alternatesFor`). Checked in the built HTML. |
| Empty video slot | data + download PR | The home hero shows a still of the app (a letter, the answer with its source: `03-chat-sources`) instead of the "new video coming soon" loop. Clip slots without a file show the same still. No video work before 2.8. |
| Requirements box | requirements PR | Static box under the download button. Values only in `src/data/requirements.json`, taken from the app repo (see that file). |
| Design tokens | tokens PR | `src/styles/tokens.css`: paper, ink, purple, marker (deadlines and amounts only), green ("on this PC"), red (warnings only), dark theme. Logical CSS properties for RTL. |

### Open

- Fonts: **Geist kept; Inter not added** (change from the plan, coordinator 6 Dec 2026: no font download). Latin
  pages use the self-hosted Geist (OFL); Vazirmatn (fa, ar) and system fonts (zh, ja) as planned. No font from another host.
- The older prerequisites list and the help page still type RAM and disk figures into the text (10 languages);
  they match `requirements.json` today. Move them to the data file in stage 2.
- Model names: the download setup step, its FAQ answer and the help checklist step now say that the app picks a qwen3
  chat model to match the hardware (no model sizes), in all 10 languages. The help troubleshooting answers and the
  manual still name qwen2.5 models; stage 2. **Owner of task: website agent.**
- PR #51 (media recorded again, hero clips): **held by the coordinator until after 2.8; leave it alone.**

### Blocked

- Going live: all stage 1 PRs need the coordinator's review and merge; deploy only after that.
  **Blocked on: coordinator.**
