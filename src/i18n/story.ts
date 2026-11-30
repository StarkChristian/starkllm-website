// Texts of /story: a language has the page when it has src/i18n/langs/<lang>/story.ts and '/story' in localizedPaths (ui.ts).
import { byLang, type Lang } from './ui';
import fa from './langs/fa/story';
export const story = byLang(import.meta.glob('./langs/*/story.ts', { eager: true, import: 'default' }), fa, 'story') as Partial<Record<Lang, typeof fa>>;
