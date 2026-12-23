// "Lucy online" endpoint: https://www.starkllm.com/api/lucy (a Cloudflare Pages Function, same origin as the site).
//   GET  -> { ok, online, sitekey }: may the chat offer "Ask Lucy online" right now (sends and stores nothing)
//   POST -> one visitor question, answered by Claude Haiku 5.5 (Anthropic) from the text of our own pages only
// The logic and its limits are in _lucy-core.js; the text comes from Lucy's own search index of the deployed site
// (_lucy-knowledge.js). How it works, what it costs and the go-live list: docs/lucy-online.md.
//
// Set by the owner in the Cloudflare Pages project, never in git:
//   secrets   ANTHROPIC_API_KEY, TURNSTILE_SECRET
//   variables TURNSTILE_SITEKEY (public), LUCY_DAILY_CAP (default 200), LUCY_ONLINE (off = switched off), LUCY_ALLOW_PREVIEW (1 = also *.pages.dev)
//   binding   LUCY_KV (a KV namespace for the two counters)
// Until all of ANTHROPIC_API_KEY, TURNSTILE_SECRET, TURNSTILE_SITEKEY and LUCY_KV exist, every question gets 503 and the page
// keeps its local "I could not find that" answer.
import { loadKnowledge } from './_lucy-knowledge.js';
import { ask, status, json } from './_lucy-core.js';

export const onRequestPost = ({ request, env }) => ask(request, env, (lang) => loadKnowledge(lang, env, request));
export const onRequestGet = ({ env }) => status(env);
export const onRequest = () => json(405, { ok: false, error: 'method' });
