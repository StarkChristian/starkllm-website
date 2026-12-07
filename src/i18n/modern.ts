// Texts of the three "modern home" design concepts (design/modern-home, Dec 2026). Only what the 2026 home (start.ts,
// desk.ts, release280.ts) does not already have. en, de and fa are written; the other languages fall back to English
// for these few strings. Demo letters: invented names, numbers and addresses only.
import type { Lang } from './ui';

const I = (s: string) => `⁦${s}⁩`; // isolate a Latin piece inside right-to-left text

export type DemoLetter = {
  tab: string; from: string; subj: string;
  /** lines of the letter; [[...]] is the part StarkLLM picks out */
  lines: string[];
  /** k: label, v: value, line: which line it comes from */
  fields: { k: string; v: string; line: number }[];
  warn?: string; q: string; a: string; src: string;
};

const en = {
  preview: 'Design preview',
  concepts: ['A · Cinematic', 'B · Playground', 'C · Spatial', 'D · Mixed'],
  replay: 'Play again',
  a: { local: 'On this PC', added: 'Letter added', reading: 'Reading page 1', ask: 'Ask about your documents', win: 'Demo: StarkLLM reads a sample letter and answers with its source' },
  b: {
    h2: 'Try it here.',
    lede: 'Three sample letters with invented names. Pick one and watch what StarkLLM finds. Everything runs in this page: no AI, nothing is sent.',
    pick: 'Sample letters', found: 'Found in the letter', deadline: 'Deadline', safe: 'No warning signs found in this letter.', warnH: 'Warning',
    ask: 'Ask', answer: 'Answer', src: 'Source', tab1: 'Water bill',
    switchLede: 'Press the switch and watch the connections cut off.',
    states: [
      'Connected: online features work, each one only when you switch it on or start it.',
      'Offline: every line to the outside is cut. Your documents and the AI keep working.',
      'Confidential: offline, and in addition no web task, no task in a project folder and nothing copied to the clipboard.',
    ],
    pc: 'Your PC', local: ['Documents', 'AI model', 'Search index'], clip: 'Clipboard', folder: 'Project folder',
    themesH: '23 themes. Try them on.',
    themesLede: 'The colours of the 23 app themes. Pick one and this page wears it.',
    themeNow: 'Theme',
    more: 'Everything else it does',
    letters: [
      {
        tab: 'Parcel notice', from: 'Parcel Center Express', subj: 'Your parcel is on hold',
        lines: ['Your parcel PX-55-901 could not be delivered.', 'A customs fee of [[€2.99]] is still open.', 'Pay it [[within 24 hours]], or the parcel goes back.', 'Pay only with a [[gift card code]] at [[parcel-release.example]].'],
        fields: [{ k: 'Amount', v: '€2.99', line: 1 }, { k: 'Pay by', v: 'Within 24 hours', line: 2 }, { k: 'Payment', v: 'Gift card code, through a link', line: 3 }],
        warn: 'Payment by gift card code through a link, under time pressure: signs of a fake letter. Do not pay before you have checked with the sender through a contact you already know.',
        q: 'Should I pay this?', a: 'Be careful. The letter asks for a gift card code through a link, within 24 hours. These are signs of a fake letter: check with the carrier first.', src: 'Parcel notice, page 1',
      },
      {
        tab: 'Tax notice', from: 'Tax Office Exampleton', subj: 'Income tax assessment 2025',
        lines: ['We have assessed your income tax for 2025.', 'You will receive a refund of [[€312.00]].', 'It will be paid to your account ending in [[0042]].', 'You can object to this notice [[by 11 January 2027]].'],
        fields: [{ k: 'Refund', v: '€312.00', line: 1 }, { k: 'Account', v: 'Ending in 0042', line: 2 }, { k: 'Object by', v: '11 January 2027', line: 3 }],
        q: 'How much do I get back?', a: 'A refund of €312.00, paid to your account ending in 0042. You can object by 11 January 2027.', src: 'Tax notice, page 1',
      },
    ] as DemoLetter[],
  },
  c: {
    h2: 'Your data stays on this PC, unless you turn on a feature that goes online.',
    lede: 'Letters, scans and recordings come to your PC and stay there unless you send them somewhere yourself. The AI model comes to them, not the other way round.',
    cloud: 'Somebody else’s server', blocked: 'Not uploaded', pc: 'Your PC', read: 'read',
    logo: 'StarkLLM mark: a violet trefoil band knot',
  },
};

type M = typeof en;

const de: M = {
  preview: 'Design-Vorschau',
  concepts: ['A · Kino', 'B · Spielwiese', 'C · Raum', 'D · Mischung'],
  replay: 'Noch einmal abspielen',
  a: { local: 'Auf diesem PC', added: 'Brief hinzugefügt', reading: 'Liest Seite 1', ask: 'Fragen Sie Ihre Dokumente', win: 'Demo: StarkLLM liest einen Beispielbrief und antwortet mit der Quelle' },
  b: {
    h2: 'Probieren Sie es hier aus.',
    lede: 'Drei Beispielbriefe mit erfundenen Namen. Wählen Sie einen und sehen Sie, was StarkLLM findet. Alles läuft in dieser Seite: keine KI, nichts wird gesendet.',
    pick: 'Beispielbriefe', found: 'Im Brief gefunden', deadline: 'Frist', safe: 'Keine Warnzeichen in diesem Brief.', warnH: 'Warnung',
    ask: 'Frage', answer: 'Antwort', src: 'Quelle', tab1: 'Wasserrechnung',
    switchLede: 'Drücken Sie den Schalter und sehen Sie, wie die Verbindungen getrennt werden.',
    states: [
      'Verbunden: Online-Funktionen arbeiten, jede erst, wenn Sie sie einschalten oder starten.',
      'Offline: Jede Leitung nach außen ist gekappt. Ihre Dokumente und die KI arbeiten weiter.',
      'Vertraulich: offline und zusätzlich keine Web-Aufgabe, keine Aufgabe in einem Projektordner und nichts in der Zwischenablage.',
    ],
    pc: 'Ihr PC', local: ['Dokumente', 'KI-Modell', 'Suchindex'], clip: 'Zwischenablage', folder: 'Projektordner',
    themesH: '23 Themes. Probieren Sie sie an.',
    themesLede: 'Die Farben der 23 App-Themes. Wählen Sie eines, und diese Seite trägt es.',
    themeNow: 'Theme',
    more: 'Was es sonst noch kann',
    letters: [
      {
        tab: 'Paketnachricht', from: 'Paketzentrum Express', subj: 'Ihr Paket wird zurückgehalten',
        lines: ['Ihr Paket PX-55-901 konnte nicht zugestellt werden.', 'Eine Zollgebühr von [[2,99 €]] ist noch offen.', 'Zahlen Sie [[innerhalb von 24 Stunden]], sonst geht das Paket zurück.', 'Zahlung nur per [[Gutscheincode]] über [[parcel-release.example]].'],
        fields: [{ k: 'Betrag', v: '2,99 €', line: 1 }, { k: 'Zahlen bis', v: 'Innerhalb von 24 Stunden', line: 2 }, { k: 'Zahlungsweg', v: 'Gutscheincode über einen Link', line: 3 }],
        warn: 'Zahlung per Gutscheincode über einen Link, unter Zeitdruck: Anzeichen eines gefälschten Briefs. Zahlen Sie nicht, bevor Sie beim Absender über einen Kontakt nachgefragt haben, den Sie schon kennen.',
        q: 'Soll ich das bezahlen?', a: 'Vorsicht. Der Brief verlangt einen Gutscheincode über einen Link, innerhalb von 24 Stunden. Das sind Anzeichen eines gefälschten Briefs: Fragen Sie zuerst beim Paketdienst nach.', src: 'Paketnachricht, Seite 1',
      },
      {
        tab: 'Steuerbescheid', from: 'Finanzamt Musterstadt', subj: 'Einkommensteuerbescheid 2025',
        lines: ['Wir haben Ihre Einkommensteuer für 2025 festgesetzt.', 'Sie erhalten eine Erstattung von [[312,00 €]].', 'Sie wird auf Ihr Konto mit der Endung [[0042]] überwiesen.', 'Einspruch ist möglich [[bis 11. Januar 2027]].'],
        fields: [{ k: 'Erstattung', v: '312,00 €', line: 1 }, { k: 'Konto', v: 'Endung 0042', line: 2 }, { k: 'Einspruch bis', v: '11. Januar 2027', line: 3 }],
        q: 'Wie viel bekomme ich zurück?', a: '312,00 € Erstattung auf Ihr Konto mit der Endung 0042. Einspruch ist bis 11. Januar 2027 möglich.', src: 'Steuerbescheid, Seite 1',
      },
    ],
  },
  c: {
    h2: 'Ihre Daten bleiben auf diesem PC, außer Sie schalten eine Online-Funktion ein.',
    lede: 'Briefe, Scans und Aufnahmen kommen auf Ihren PC und bleiben dort, solange Sie sie nicht selbst weitergeben. Das KI-Modell kommt zu ihnen, nicht umgekehrt.',
    cloud: 'Fremder Server', blocked: 'Nicht hochgeladen', pc: 'Ihr PC', read: 'gelesen',
    logo: 'StarkLLM-Zeichen: ein violetter Kleeblattknoten aus einem Band',
  },
};

const fa: M = {
  preview: 'پیش‌نمایش طرح',
  concepts: ['الف · سینمایی', 'ب · زمین بازی', 'ج · سه‌بعدی', 'د · ترکیبی'],
  replay: 'پخش دوباره',
  a: { local: 'روی همین رایانه', added: 'نامه افزوده شد', reading: 'در حال خواندن صفحهٔ ۱', ask: 'از اسنادتان بپرسید', win: `نمایش: ${I('StarkLLM')} یک نامهٔ نمونه را می‌خواند و با ذکر منبع پاسخ می‌دهد` },
  b: {
    h2: 'همین‌جا امتحانش کنید.',
    lede: `سه نامهٔ نمونه با نام‌های ساختگی. یکی را برگزینید و ببینید ${I('StarkLLM')} چه می‌یابد. همه‌چیز در همین صفحه اجرا می‌شود: نه هوش مصنوعی در کار است و نه چیزی فرستاده می‌شود.`,
    pick: 'نامه‌های نمونه', found: 'آنچه در نامه یافت شد', deadline: 'مهلت', safe: 'در این نامه نشانهٔ هشداری یافت نشد.', warnH: 'هشدار',
    ask: 'پرسش', answer: 'پاسخ', src: 'منبع', tab1: 'قبض آب',
    switchLede: 'کلید را بزنید و قطع اتصالات را ببینید.',
    states: [
      'متصل: امکانات آنلاین کار می‌کنند، هر کدام فقط وقتی که خودتان روشنش کنید یا آغازش کنید.',
      'آفلاین: همهٔ خطوط رو به بیرون قطع است. اسناد و هوش مصنوعی شما همچنان کار می‌کنند.',
      'محرمانه: آفلاین، و افزون بر آن نه کار وب، نه کاری در پوشهٔ پروژه و نه رونوشتی در کلیپ‌بورد.',
    ],
    pc: 'رایانهٔ شما', local: ['اسناد', 'مدل هوش مصنوعی', 'نمایهٔ جست‌وجو'], clip: 'کلیپ‌بورد', folder: 'پوشهٔ پروژه',
    themesH: '۲۳ پوسته. امتحانشان کنید.',
    themesLede: 'رنگ‌های ۲۳ پوستهٔ برنامه. یکی را برگزینید تا این صفحه هم همان را بپوشد.',
    themeNow: 'پوسته',
    more: 'کارهای دیگری که انجام می‌دهد',
    letters: [
      {
        tab: 'اطلاعیهٔ مرسوله', from: 'مرکز مرسولات اکسپرس', subj: 'مرسولهٔ شما نگه داشته شده است',
        lines: [`مرسولهٔ شما با شمارهٔ ${I('PX-55-901')} تحویل نشد.`, 'عوارض گمرکی [[۲۹۹٬۰۰۰ ریال]] هنوز پرداخت نشده است.', 'آن را [[ظرف ۲۴ ساعت]] بپردازید، وگرنه مرسوله بازگردانده می‌شود.', `پرداخت فقط با [[کد کارت هدیه]] از طریق [[${I('parcel-release.example')}]].`],
        fields: [{ k: 'مبلغ', v: '۲۹۹٬۰۰۰ ریال', line: 1 }, { k: 'پرداخت تا', v: 'ظرف ۲۴ ساعت', line: 2 }, { k: 'روش پرداخت', v: 'کد کارت هدیه، از طریق پیوند', line: 3 }],
        warn: 'پرداخت با کد کارت هدیه از طریق یک پیوند، آن هم با فشار زمانی: نشانه‌های نامهٔ جعلی. پیش از آنکه از راه تماسی که از قبل می‌شناسید با فرستنده بررسی کنید، چیزی نپردازید.',
        q: 'آیا باید این را بپردازم؟', a: 'مراقب باشید. نامه ظرف ۲۴ ساعت کد کارت هدیه از طریق یک پیوند می‌خواهد. این‌ها نشانه‌های نامهٔ جعلی‌اند: اول با شرکت پست بررسی کنید.', src: 'اطلاعیهٔ مرسوله، صفحهٔ ۱',
      },
      {
        tab: 'برگهٔ مالیاتی', from: 'ادارهٔ مالیات شهر نمونه', subj: 'برگ تشخیص مالیات بر درآمد ۱۴۰۴',
        lines: ['مالیات بر درآمد شما برای سال ۱۴۰۴ تعیین شد.', 'مبلغ [[۳۱٬۲۰۰٬۰۰۰ ریال]] به شما بازپرداخت می‌شود.', 'این مبلغ به حسابی که به [[۰۰۴۲]] ختم می‌شود واریز می‌گردد.', 'می‌توانید [[تا ۲۱ دی ۱۴۰۵]] به این برگه اعتراض کنید.'],
        fields: [{ k: 'بازپرداخت', v: '۳۱٬۲۰۰٬۰۰۰ ریال', line: 1 }, { k: 'حساب', v: 'پایان‌یافته به ۰۰۴۲', line: 2 }, { k: 'اعتراض تا', v: '۲۱ دی ۱۴۰۵', line: 3 }],
        q: 'چقدر پس می‌گیرم؟', a: '۳۱٬۲۰۰٬۰۰۰ ریال، که به حساب پایان‌یافته به ۰۰۴۲ واریز می‌شود. تا ۲۱ دی ۱۴۰۵ می‌توانید اعتراض کنید.', src: 'برگهٔ مالیاتی، صفحهٔ ۱',
      },
    ],
  },
  c: {
    h2: 'داده‌های شما روی همین رایانه می‌ماند، مگر خودتان امکانی آنلاین را روشن کنید.',
    lede: 'نامه‌ها، اسکن‌ها و ضبط‌ها به رایانهٔ شما می‌آیند و همان‌جا می‌مانند، مگر خودتان آن‌ها را جایی بفرستید. مدل هوش مصنوعی به سراغ آن‌ها می‌آید، نه برعکس.',
    cloud: 'سرور دیگران', blocked: 'بارگذاری نمی‌شود', pc: 'رایانهٔ شما', read: 'خوانده شد',
    logo: `نشان ${I('StarkLLM')}: گره سه‌پر بنفش از یک نوار`,
  },
};

// Hero lede for the concepts. The 2026 home said "fully offline", which over-claims (MSI review, Dec 2026): the AI model
// has to be downloaded once. Same sentence in every language until the desk site's corrected text is merged.
const S = I('StarkLLM');
const LEDE: Record<Lang, string> = {
  en: 'StarkLLM is an AI assistant that runs on your own PC: it reads your letters and documents, answers your questions with the source page, and works without internet once the AI model is downloaded.',
  de: 'StarkLLM ist ein KI-Assistent, der auf Ihrem eigenen PC läuft: Er liest Ihre Briefe und Dokumente, beantwortet Ihre Fragen mit der Quellseite und arbeitet ohne Internet, sobald das KI-Modell heruntergeladen ist.',
  fa: `${S} دستیار هوش مصنوعی‌ای است که روی رایانهٔ خودتان اجرا می‌شود: نامه‌ها و اسنادتان را می‌خواند، با ذکر صفحهٔ منبع به پرسش‌هایتان پاسخ می‌دهد و پس از دانلود مدل هوش مصنوعی، بدون اینترنت هم کار می‌کند.`,
  ar: `${S} مساعد ذكاء اصطناعي يعمل على حاسوبك أنت: يقرأ رسائلك ومستنداتك، ويجيب عن أسئلتك مع ذكر صفحة المصدر، ويعمل دون اتصال بالإنترنت بعد تنزيل نموذج الذكاء الاصطناعي.`,
  es: 'StarkLLM es un asistente de IA que funciona en su propio PC: lee sus cartas y documentos, responde a sus preguntas con la página de origen y funciona sin internet una vez descargado el modelo de IA.',
  fr: 'StarkLLM est un assistant IA qui fonctionne sur votre propre PC : il lit vos courriers et vos documents, répond à vos questions en indiquant la page source et fonctionne sans internet une fois le modèle d’IA téléchargé.',
  it: 'StarkLLM è un assistente IA che funziona sul Suo PC: legge le Sue lettere e i Suoi documenti, risponde alle Sue domande indicando la pagina di origine e funziona senza internet una volta scaricato il modello di IA.',
  tr: 'StarkLLM, kendi bilgisayarınızda çalışan bir yapay zekâ asistanıdır: mektuplarınızı ve belgelerinizi okur, sorularınızı kaynak sayfasıyla yanıtlar ve yapay zekâ modeli indirildikten sonra internetsiz de çalışır.',
  zh: 'StarkLLM是一款在您自己的电脑上运行的AI助手：它阅读您的信件和文档，回答问题时注明出处页码；下载AI模型后，无需联网即可使用。',
  ja: 'StarkLLMは、あなた自身のPCで動くAIアシスタントです。手紙や文書を読み、質問には出典のページを添えて答えます。AIモデルをダウンロードすれば、インターネットなしでも動きます。',
};
export const heroLede = (lang: Lang): string => LEDE[lang] ?? LEDE.en;

const all: Partial<Record<Lang, M>> = { en, de, fa };
// The line under the privacy switch in every language (owner, 7 Dec 2026: "press the switch and see the connections cut").
const SWITCH_LEDE: Record<Lang, string> = {
  en: 'Press the switch and watch the connections cut off.',
  de: 'Drücken Sie den Schalter und sehen Sie, wie die Verbindungen getrennt werden.',
  fr: 'Appuyez sur l’interrupteur et regardez les connexions se couper.',
  es: 'Pulse el interruptor y vea cómo se cortan las conexiones.',
  it: 'Premi l’interruttore e guarda le connessioni interrompersi.',
  tr: 'Düğmeye basın ve bağlantıların kesildiğini görün.',
  ja: 'スイッチを押して、接続が切れる様子をご覧ください。',
  zh: '按下开关，看看连接如何被切断。',
  ar: 'اضغط على المفتاح وشاهد الاتصالات وهي تنقطع.',
  fa: 'کلید را بزنید و قطع اتصالات را ببینید.',
};
export const modern = (lang: Lang): M => {
  const m = all[lang] ?? en;
  return { ...m, b: { ...m.b, switchLede: SWITCH_LEDE[lang] ?? m.b.switchLede } };
};

// The 23 themes of the app (frontend/src/utils/themes.js, index.css, themes-extra.css of 2.8.1), in the order of the
// list in Settings: [id, light?, bg, card, text, muted, accent, accent-bright, border, on-accent]
export const THEMES: [string, boolean, string, string, string, string, string, string, string, string][] = [
  ['dark', false, '#05070a', '#121622', '#ffffff', '#8b97aa', '#8c14fc', '#b78cff', 'rgba(255,255,255,0.10)', '#ffffff'],
  ['pink', false, '#0a040b', '#220f28', '#fff1f2', '#fda4af', '#f43f5e', '#fb7185', 'rgba(244,63,94,0.22)', '#ffffff'],
  ['black', false, '#000000', '#101010', '#ffffff', '#9ca3af', '#0284c7', '#38bdf8', 'rgba(255,255,255,0.14)', '#ffffff'],
  ['emerald', false, '#030c08', '#0d281e', '#ecfdf5', '#6ee7b7', '#10b981', '#34d399', 'rgba(16,185,129,0.22)', '#022c22'],
  ['amber', false, '#0b0602', '#26190b', '#fffbeb', '#fcd34d', '#f59e0b', '#fbbf24', 'rgba(245,158,11,0.22)', '#1c1003'],
  ['nord', false, '#060f18', '#152c43', '#ecfeff', '#a5f3fc', '#0891b2', '#22d3ee', 'rgba(6,182,212,0.22)', '#ffffff'],
  ['light', true, '#f0f2f8', '#ffffff', '#111827', '#5f6673', '#8c14fc', '#7a10e0', 'rgba(0,0,0,0.10)', '#ffffff'],
  ['doodle', true, '#efe6dc', '#fffdf9', '#2b2118', '#685745', '#0f766e', '#115e59', 'rgba(91,74,58,0.16)', '#ffffff'],
  ['doodle-night', false, '#0b141a', '#1f2c33', '#e9edef', '#8696a0', '#14b8a6', '#2dd4bf', 'rgba(134,150,160,0.18)', '#042f2e'],
  ['flowers', true, '#fdf2f6', '#ffffff', '#3b1d2a', '#7f4862', '#db2777', '#9d174d', 'rgba(219,39,119,0.16)', '#ffffff'],
  ['matrix', false, '#000a03', '#02140a', '#dcfce7', '#4ade80', '#16a34a', '#22c55e', 'rgba(34,197,94,0.22)', '#ffffff'],
  ['stars', false, '#0a0f24', '#161e44', '#eef2ff', '#8b93c7', '#f59e0b', '#fbbf24', 'rgba(199,210,254,0.16)', '#1c1003'],
  ['midnight', false, '#0b0e14', '#161b26', '#f1f4f9', '#939db0', '#7c4dff', '#b9a2ff', 'rgba(255,255,255,0.08)', '#ffffff'],
  ['oled', false, '#000000', '#0f0f10', '#ffffff', '#a1a1aa', '#38bdf8', '#7dd3fc', 'rgba(255,255,255,0.13)', '#00131f'],
  ['ember', false, '#110c09', '#211913', '#fbf3ea', '#ad9a86', '#f97316', '#fdba74', 'rgba(255,220,190,0.10)', '#1a0b02'],
  ['fjord', false, '#0c141c', '#182532', '#e8f0f7', '#8fa3b6', '#22d3ee', '#67e8f9', 'rgba(148,180,210,0.14)', '#04202a'],
  ['forest', false, '#0a110e', '#15211b', '#ecf5f0', '#93ab9e', '#34d399', '#6ee7b7', 'rgba(180,230,200,0.10)', '#03140c'],
  ['paper', true, '#f4efe6', '#fffdf9', '#2b241d', '#6b5f52', '#245f8c', '#1f5180', 'rgba(60,45,30,0.14)', '#ffffff'],
  ['contrast-dark', false, '#000000', '#0a0a0a', '#ffffff', '#d0d0d0', '#ffd400', '#ffe14d', 'rgba(255,255,255,0.55)', '#000000'],
  ['contrast-light', true, '#ffffff', '#ffffff', '#000000', '#3a3a3a', '#0033cc', '#0033cc', 'rgba(0,0,0,0.6)', '#ffffff'],
  ['rose', false, '#120a10', '#22151f', '#fbf0f5', '#b597a6', '#f472b6', '#f9a8d4', 'rgba(255,200,225,0.10)', '#2a0618'],
  ['mist', true, '#eef2f5', '#ffffff', '#0f1d2a', '#526172', '#0f766e', '#0d5f58', 'rgba(15,40,60,0.12)', '#ffffff'],
  ['doodle-plus', true, '#f1e9df', '#fffdf9', '#2b2118', '#665446', '#0f766e', '#0d5f58', 'rgba(91,74,58,0.15)', '#ffffff'],
];

// Theme names as the app shows them (frontend/src/i18n/<lang>.json of the app), same order as THEMES.
const NAMES: Record<string, string[]> = {
  en: ['Midnight Indigo', 'Cyberpunk Rose', 'OLED Pitch Black', 'Matrix Emerald', 'Sunset Volcano', 'Arctic Frost', 'Daylight Minimal', 'Doodle Chat', 'Doodle Night', 'Flower Meadow', 'Matrix Code', 'Starry Night', 'Midnight', 'True Black', 'Ember', 'Fjord', 'Forest', 'Paper', 'High Contrast Dark', 'High Contrast Light', 'Rose Dusk', 'Mist', 'Doodle'],
  __JSON__: [],
};
export const themeNames = (lang: Lang): string[] => NAMES[lang] ?? NAMES.en;

// Questions 2 and 3 of the live app window (A and D). {acct}, {bank} and {date} are filled from the sample letter of the
// same language (desk.ts: slip.fields.account.v / .s and slip.fields.object.v), so the answers always match the letter.
const MORE_Q: Record<Lang, [string, string, string, string]> = {
  en: ['Which account do I pay to?', 'To account {acct} at {bank}. Please quote your customer number.', 'Until when can I object?', 'Your objection must reach them in writing by {date}.'],
  de: ['Auf welches Konto zahle ich?', 'Auf das Konto {acct} bei der {bank}, mit Ihrer Kundennummer als Verwendungszweck.', 'Bis wann kann ich widersprechen?', 'Ihr Widerspruch muss bis zum {date} schriftlich dort eingehen.'],
  fr: ['Sur quel compte dois-je payer ?', 'Sur le compte {acct} à la {bank}, en indiquant votre numéro client.', 'Jusqu’à quand puis-je contester ?', 'Votre contestation doit leur parvenir par écrit avant le {date}.'],
  es: ['¿A qué cuenta tengo que pagar?', 'A la cuenta {acct} del {bank}, indicando su número de cliente.', '¿Hasta cuándo puedo reclamar?', 'Su reclamación debe llegarles por escrito hasta el {date}.'],
  it: ['Su quale conto devo pagare?', 'Sul conto {acct} presso la {bank}, indicando il Suo numero cliente.', 'Fino a quando posso fare reclamo?', 'Il reclamo deve pervenire per iscritto entro il {date}.'],
  tr: ['Hangi hesaba ödeme yapacağım?', '{bank}’daki {acct} numaralı hesaba, abone numaranızı belirterek.', 'Ne zamana kadar itiraz edebilirim?', 'İtirazınız en geç {date} tarihinde yazılı olarak ulaşmış olmalıdır.'],
  ja: ['どの口座に振り込めばいいですか？', '{bank}の口座 {acct} です。お客様番号を添えてお振り込みください。', '異議はいつまで申し立てられますか？', '書面が{date}までに届く必要があります。'],
  zh: ['我应该汇到哪个账户？', '汇入{bank}账户 {acct}，并注明您的客户编号。', '异议最晚什么时候提出？', '您的书面异议须在{date}前送达。'],
  ar: ['إلى أي حساب أدفع؟', 'إلى الحساب {acct} لدى {bank}، مع ذكر رقم المشترك.', 'حتى متى يمكنني الاعتراض؟', 'يجب أن يصلهم اعتراضكم كتابيًا حتى {date}.'],
  fa: ['به کدام حساب واریز کنم؟', 'به حساب {acct} نزد {bank}، با ذکر شمارهٔ اشتراک.', 'تا کی می‌توانم اعتراض کنم؟', 'نامهٔ اعتراض شما باید تا {date} به دست آن بخش رسیده باشد.'],
};
export function moreQ(lang: Lang, f: { acct: string; bank: string; date: string }) {
  const [q2, a2, q3, a3] = MORE_Q[lang] ?? MORE_Q.en;
  const put = (s: string) => s.replace('{acct}', f.acct).replace('{bank}', f.bank).replace('{date}', f.date);
  return [{ q: q2, a: put(a2) }, { q: q3, a: put(a3) }];
}
