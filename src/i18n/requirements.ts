// Words of the requirements box under the download button, in all ten languages.
// The numbers are NOT here: they come from src/data/requirements.json and fill the {placeholders}.
// Persian: Persian digits and words only (no Latin letters); Arabic: Latin terms wrapped in isolates like elsewhere.
import type { Lang } from './ui';

export type ReqText = {
  h: string;
  os: [string, string];     // label, value with {a} {b} (Windows versions) and {bits}
  ram: [string, string];    // label, value with {min} {good}
  disk: [string, string];   // label, value with {n}
  gpu: [string, string];    // label, value (graphics card not required)
  unit: string;             // gigabyte unit after a number
  locale: string;           // number format
};

const L = (s: string) => `⁦${s}⁩`;

export const requirements: Record<Lang, ReqText> = {
  en: { h: 'System requirements', os: ['Operating system', 'Windows {a} or {b}, {bits}-bit'], ram: ['Memory (RAM)', '{min} minimum, {good} recommended'], disk: ['Free disk space', '{n}'], gpu: ['Graphics card', 'Optional; it makes answers faster'], unit: 'GB', locale: 'en-US' },
  de: { h: 'Systemvoraussetzungen', os: ['Betriebssystem', 'Windows {a} oder {b}, {bits} Bit'], ram: ['Arbeitsspeicher (RAM)', 'mindestens {min}, empfohlen {good}'], disk: ['Freier Speicherplatz', '{n}'], gpu: ['Grafikkarte', 'Optional; sie macht Antworten schneller'], unit: 'GB', locale: 'de-DE' },
  zh: { h: '系统要求', os: ['操作系统', 'Windows {a}或{b}（{bits}位）'], ram: ['内存（RAM）', '最低{min}，建议{good}'], disk: ['可用磁盘空间', '{n}'], gpu: ['显卡', '可选，可加快回答速度'], unit: 'GB', locale: 'zh-CN' },
  es: { h: 'Requisitos del sistema', os: ['Sistema operativo', 'Windows {a} u {b}, {bits} bits'], ram: ['Memoria (RAM)', 'mínimo {min}, recomendado {good}'], disk: ['Espacio libre en disco', '{n}'], gpu: ['Tarjeta gráfica', 'Opcional; acelera las respuestas'], unit: 'GB', locale: 'es-ES' },
  ar: { h: 'متطلبات النظام', os: ['نظام التشغيل', `${L('Windows')} {a} أو {b}، {bits} بت`], ram: ['الذاكرة العشوائية', '{min} على الأقل، و{good} موصى بها'], disk: ['المساحة الحرة على القرص', '{n}'], gpu: ['بطاقة الرسومات', 'اختيارية؛ تجعل الإجابات أسرع'], unit: 'غيغابايت', locale: 'en-US' },
  pt: { h: 'Requisitos do sistema', os: ['Sistema operacional', 'Windows {a} ou {b}, {bits} bits'], ram: ['Memória (RAM)', 'mínimo de {min}, recomendado {good}'], disk: ['Espaço livre em disco', '{n}'], gpu: ['Placa de vídeo', 'Opcional; deixa as respostas mais rápidas'], unit: 'GB', locale: 'pt-BR' },
  fr: { h: 'Configuration requise', os: ['Système d’exploitation', 'Windows {a} ou {b}, {bits} bits'], ram: ['Mémoire (RAM)', '{min} minimum, {good} recommandés'], disk: ['Espace disque libre', '{n}'], gpu: ['Carte graphique', 'Facultative ; elle accélère les réponses'], unit: 'Go', locale: 'fr-FR' },
  ja: { h: '動作環境', os: ['OS', 'Windows {a}または{b}（{bits}ビット）'], ram: ['メモリ（RAM）', '最小{min}、推奨{good}'], disk: ['空きディスク容量', '{n}'], gpu: ['グラフィックスカード', '任意（回答が速くなります）'], unit: 'GB', locale: 'ja-JP' },
  tr: { h: 'Sistem gereksinimleri', os: ['İşletim sistemi', 'Windows {a} veya {b}, {bits} bit'], ram: ['Bellek (RAM)', 'en az {min}, önerilen {good}'], disk: ['Boş disk alanı', '{n}'], gpu: ['Ekran kartı', 'İsteğe bağlı; yanıtları hızlandırır'], unit: 'GB', locale: 'tr-TR' },
  fa: { h: 'پیش‌نیازهای سیستم', os: ['سیستم‌عامل', 'ویندوز {a} یا {b}، {bits} بیتی'], ram: ['حافظه (رم)', 'دست‌کم {min}، پیشنهادی {good}'], disk: ['فضای خالی دیسک', '{n}'], gpu: ['کارت گرافیک', 'اختیاری؛ پاسخ‌ها را سریع‌تر می‌کند'], unit: 'گیگابایت', locale: 'fa-IR' },
  it: { h: 'Requisiti di sistema', os: ['Sistema operativo', 'Windows {a} o {b}, {bits} bit'], ram: ['Memoria (RAM)', 'minimo {min}, consigliati {good}'], disk: ['Spazio libero su disco', '{n}'], gpu: ['Scheda grafica', 'Facoltativa; rende le risposte più rapide'], unit: 'GB', locale: 'it-IT' },
  uk: { h: 'Системні вимоги', os: ['Операційна система', 'Windows {a} або {b}, {bits}-розрядна'], ram: ['Оперативна пам’ять (RAM)', 'щонайменше {min}, рекомендовано {good}'], disk: ['Вільне місце на диску', '{n}'], gpu: ['Відеокарта', 'Необов’язкова; з нею відповіді швидші'], unit: 'ГБ', locale: 'uk-UA' },
};
