// "More than documents" on the first page (src/components/MoreThanDocs.astro) and the extra sentence under the hero
// (KnotHero.astro). One file per language: src/i18n/langs/<lang>/agent.ts, English is the source.
import type { Lang } from './ui';

type Tile = { eb: string; h3: string; p: string; more: string };
export type AgentText = { ledeMore: string; eb: string; h2: string; lede: string; web: Tile; auto: Tile; phone: { h3: string; p: string } };
const all = Object.fromEntries(Object.entries(import.meta.glob('./langs/*/agent.ts', { eager: true, import: 'default' }))
  .map(([p, v]) => [p.split('/').slice(-2)[0], v as AgentText]));
export const agentText = (lang: Lang): AgentText => (all[lang] ?? all.en) as AgentText;
