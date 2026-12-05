// A short "what's new" note on the Persian and Arabic home pages: answers that mix right-to-left text with Latin words
// (names, code, numbers) keep the right direction, on the desktop app and on iOS. Only in these two languages.
// It shows once the release offered on the site is newer than 2.7.2 (the fix came after 2.7.2), see Home.astro.
import type { Lang } from './ui';
const L = (s: string) => `\u2066${s}\u2069`;
export const rtlNews: Partial<Record<Lang, { h: string; p: string }>> = {
  fa: {
    h: 'تازه: جهت درست در متن آمیخته',
    p: `پاسخ‌هایی که فارسی را با واژه‌های لاتین مانند نام‌ها، کد یا عددها درمی‌آمیزند، اکنون در برنامه‌ی رایانه و در ${L('iOS')} با جهت درست نمایش داده می‌شوند.`,
  },
  ar: {
    h: 'جديد: الاتجاه الصحيح في النص المختلط',
    p: `الإجابات التي تمزج العربية بكلمات لاتينية، مثل الأسماء أو الشيفرة أو الأرقام، تُعرض الآن بالاتجاه الصحيح في تطبيق الحاسوب وفي ${L('iOS')}.`,
  },
};
