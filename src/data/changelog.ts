// The changelog, parsed at build time from src/data/RELEASE_NOTES.md (a copy of RELEASE_NOTES.md of the app, branch
// docs/release-notes-281 of PR 505: 2.8.1 down to 1.x). Sections newer than the GitHub release the site offers (2.8.1
// before its release) are left out by ChangelogPage.astro (src/i18n/release281.ts), so the file can run ahead.
// To update: copy the new RELEASE_NOTES.md over it and rebuild. Only a small Markdown subset is needed: headings,
// lists (nested by indentation), paragraphs, **bold**, *italic*, `code`, [links](url) and fenced code.
import raw from './RELEASE_NOTES.md?raw';
import { parseReleaseNotes } from './releaseNotes';
export { md, type Release } from './releaseNotes';

const parsed = parseReleaseNotes(raw);
export const releases = parsed.releases;
/** The research-beta notes before 2.0 (historical), as HTML. */
export const beforeHtml = parsed.beforeHtml;
