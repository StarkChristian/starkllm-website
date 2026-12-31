// Texts of the three "modern home" design concepts (design/modern-home, Dec 2026). Only what the 2026 home (start.ts,
// desk.ts, release280.ts) does not already have, in all ten languages. Demo letters: invented names, numbers and addresses only.
import type { Lang } from './ui';
import { themeName } from './themes';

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
  a: { local: 'On this computer', added: 'Letter added', reading: 'Reading page 1', ask: 'Ask about your documents', win: 'Demo: StarkLLM reads a sample letter and answers with its source' },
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
    pc: 'Your computer', local: ['Documents', 'AI model', 'Search index'], clip: 'Clipboard', folder: 'Project folder', flow: 'On your computer, documents go into the search index and from there to the AI model. At the Confidential level, the clipboard and the project folder are cut off from the model.',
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
    h2: 'Your data stays on this computer, unless you turn on a feature that goes online.',
    lede: 'Letters, scans and recordings come to your computer and stay there unless you send them somewhere yourself. The AI model comes to them, not the other way round.',
    cloud: 'Somebody else’s server', blocked: 'Not uploaded', pc: 'Your computer', read: 'read',
    logo: 'StarkLLM mark: a golden trefoil band knot',
  },
};

type M = typeof en;

const de: M = {
  preview: 'Design-Vorschau',
  concepts: ['A · Kino', 'B · Spielwiese', 'C · Raum', 'D · Mischung'],
  replay: 'Noch einmal abspielen',
  a: { local: 'Auf diesem Computer', added: 'Brief hinzugefügt', reading: 'Liest Seite 1', ask: 'Fragen Sie Ihre Dokumente', win: 'Demo: StarkLLM liest einen Beispielbrief und antwortet mit der Quelle' },
  b: {
    h2: 'Probieren Sie es hier aus.',
    lede: 'Drei Beispielbriefe mit erfundenen Namen. Wählen Sie einen und sehen Sie, was StarkLLM findet. Alles läuft auf dieser Seite: keine KI, nichts wird gesendet.',
    pick: 'Beispielbriefe', found: 'Im Brief gefunden', deadline: 'Frist', safe: 'Keine Warnzeichen in diesem Brief.', warnH: 'Warnung',
    ask: 'Frage', answer: 'Antwort', src: 'Quelle', tab1: 'Wasserrechnung',
    switchLede: 'Drücken Sie den Schalter und sehen Sie, wie die Verbindungen getrennt werden.',
    states: [
      'Verbunden: Online-Funktionen arbeiten, jede erst, wenn Sie sie einschalten oder starten.',
      'Offline: Jede Leitung nach außen ist gekappt. Ihre Dokumente und die KI arbeiten weiter.',
      'Vertraulich: offline und zusätzlich keine Web-Aufgabe, keine Aufgabe in einem Projektordner und nichts in der Zwischenablage.',
    ],
    pc: 'Ihr Computer', local: ['Dokumente', 'KI-Modell', 'Suchindex'], clip: 'Zwischenablage', folder: 'Projektordner', flow: 'Auf Ihrem Computer gehen die Dokumente in den Suchindex und von dort zum KI-Modell. In der Stufe „Vertraulich“ sind Zwischenablage und Projektordner vom Modell getrennt.',
    themesH: '23 Farbschemata. Probieren Sie sie an.',
    themesLede: 'Die Farben der 23 Farbschemata der App. Wählen Sie eines, und diese Seite trägt es.',
    themeNow: 'Farbschema',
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
    h2: 'Ihre Daten bleiben auf diesem Computer, außer Sie schalten eine Online-Funktion ein.',
    lede: 'Briefe, Scans und Aufnahmen kommen auf Ihren Computer und bleiben dort, solange Sie sie nicht selbst weitergeben. Das KI-Modell kommt zu ihnen, nicht umgekehrt.',
    cloud: 'Fremder Server', blocked: 'Nicht hochgeladen', pc: 'Ihr Computer', read: 'gelesen',
    logo: 'StarkLLM-Zeichen: ein goldener Kleeblattknoten aus einem Band',
  },
};

const fa: M = {
  preview: 'پیش‌نمایش طرح',
  concepts: ['الف · سینمایی', 'ب · زمین بازی', 'ج · سه‌بعدی', 'د · ترکیبی'],
  replay: 'پخش دوباره',
  a: { local: 'روی همین رایانه', added: 'نامه افزوده شد', reading: 'در حال خواندن صفحهٔ ۱', ask: 'از اسنادتان بپرسید', win: `نمایش: ${I('StarkLLM')} یک نامهٔ نمونه را می‌خواند و با ذکر منبع پاسخ می‌دهد` },
  b: {
    h2: 'همین‌جا امتحانش کنید.',
    lede: `سه نامهٔ نمونه با نام‌های ساختگی. یکی را انتخاب کنید و ببینید ${I('StarkLLM')} چه چیزهایی در آن پیدا می‌کند. همه‌چیز در همین صفحه انجام می‌شود: هوش مصنوعی‌ای در کار نیست و چیزی هم فرستاده نمی‌شود.`,
    pick: 'نامه‌های نمونه', found: 'آنچه در نامه یافت شد', deadline: 'مهلت', safe: 'در این نامه نشانهٔ هشداری یافت نشد.', warnH: 'هشدار',
    ask: 'پرسش', answer: 'پاسخ', src: 'منبع', tab1: 'قبض آب',
    switchLede: 'کلید را بزنید و قطع اتصالات را ببینید.',
    states: [
      'متصل: امکانات آنلاین کار می‌کنند، هر کدام فقط وقتی که خودتان روشنش کنید یا آغازش کنید.',
      'آفلاین: همهٔ اتصال‌ها به بیرون بسته است، ولی همه‌چیز روی رایانه شما مثل قبل کار می‌کند: اسناد، جست‌وجو و مدل هوش مصنوعی.',
      'محرمانه: همهٔ محدودیت‌های آفلاین، به‌اضافهٔ این‌که کار وب انجام نمی‌شود و مدل به کلیپ‌بورد و پوشهٔ پروژه دسترسی ندارد.',
    ],
    pc: 'رایانه شما', local: ['اسناد', 'مدل هوش مصنوعی', 'نمایهٔ جست‌وجو'], clip: 'کلیپ‌بورد', folder: 'پوشهٔ پروژه', flow: 'روی رایانه شما، اسناد به نمایهٔ جست‌وجو می‌روند و از آنجا به مدل هوش مصنوعی. در سطح «محرمانه»، کلیپ‌بورد و پوشهٔ پروژه از مدل جدا می‌شوند.',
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
    h2: 'داده‌های شما روی همین رایانه می‌ماند، مگر آنکه خودتان امکانی آنلاین را روشن کنید.',
    lede: 'نامه‌ها، اسکن‌ها و ضبط‌ها به رایانه شما می‌آیند و همان‌جا می‌مانند، مگر آنکه خودتان آن‌ها را جایی بفرستید. مدل هوش مصنوعی به سراغ آن‌ها می‌آید، نه برعکس.',
    cloud: 'سرور دیگران', blocked: 'بارگذاری نمی‌شود', pc: 'رایانه شما', read: 'خوانده شد',
    logo: `نشان ${I('StarkLLM')}: گره سه‌پر طلایی از یک نوار`,
  },
};

// Hero lede for the concepts. The 2026 home said "fully offline", which over-claims (MSI review, Dec 2026): the AI model
// has to be downloaded once. Same sentence in every language until the desk site's corrected text is merged.
const S = I('StarkLLM');
const LEDE: Record<Lang, string> = {
  en: 'StarkLLM is an AI assistant that runs on your own computer: it reads your letters and documents, answers your questions with the source page, and works without internet once the AI model is downloaded.',
  de: 'StarkLLM ist ein KI-Assistent, der auf Ihrem eigenen Computer läuft: Er liest Ihre Briefe und Dokumente, beantwortet Ihre Fragen mit der Quellseite und arbeitet ohne Internet, sobald das KI-Modell heruntergeladen ist.',
  fa: `${S} دستیار هوش مصنوعی‌ای است که روی رایانه خودتان اجرا می‌شود: نامه‌ها و اسنادتان را می‌خواند، با ذکر صفحهٔ منبع به پرسش‌هایتان پاسخ می‌دهد و پس از دانلود مدل هوش مصنوعی، بدون اینترنت هم کار می‌کند.`,
  ar: `${S} مساعد ذكاء اصطناعي يعمل على حاسوبك أنت: يقرأ خطاباتك ومستنداتك، ويجيب عن أسئلتك مع ذكر صفحة المصدر، ويعمل دون اتصال بالإنترنت بعد تنزيل نموذج الذكاء الاصطناعي.`,
  pt: 'O StarkLLM é um assistente de IA que roda no seu próprio computador: ele lê as suas cartas e documentos, responde às suas perguntas indicando a página de origem e funciona sem internet depois que o modelo de IA é baixado.',
  es: 'StarkLLM es un asistente de IA que funciona en su propio ordenador: lee sus cartas y documentos, responde a sus preguntas con la página de origen y funciona sin internet una vez descargado el modelo de IA.',
  fr: 'StarkLLM est un assistant IA qui fonctionne sur votre propre ordinateur : il lit vos courriers et vos documents, répond à vos questions en indiquant la page source et fonctionne sans internet une fois le modèle d’IA téléchargé.',
  it: 'StarkLLM è un assistente IA che funziona sul Suo computer: legge le Sue lettere e i Suoi documenti, risponde alle Sue domande indicando la pagina di origine e funziona senza internet una volta scaricato il modello di IA.',
  tr: 'StarkLLM, kendi bilgisayarınızda çalışan bir yapay zekâ asistanıdır: mektuplarınızı ve belgelerinizi okur, sorularınızı kaynak sayfasıyla yanıtlar ve yapay zekâ modeli indirildikten sonra internetsiz de çalışır.',
  zh: 'StarkLLM是一款在您自己的电脑上运行的AI助手：它阅读您的信件和文档，回答问题时注明出处页码；下载AI模型后，无需联网即可使用。',
  ja: 'StarkLLMは、あなた自身のパソコンで動くAIアシスタントです。手紙や文書を読み、質問には出典のページを添えて答えます。AIモデルをダウンロードすれば、インターネットなしでも動きます。',
  uk: 'StarkLLM — це ШІ-помічник, який працює на вашому власному комп’ютері: він читає ваші листи й документи, відповідає на ваші запитання із зазначенням сторінки-джерела і працює без інтернету, щойно модель ШІ завантажено.',
};
export const heroLede = (lang: Lang): string => LEDE[lang] ?? LEDE.en;

// The other seven languages (owner, 7 Dec 2026: the D home carries these texts in every language). Preview-only strings
// (design names, concept C's text) stay English; the demo letters use the same invented names and euro amounts.
const C_EN = en.c;
const fr: M = {
  preview: en.preview, concepts: en.concepts,
  replay: 'Rejouer',
  a: { local: 'Sur cet ordinateur', added: 'Courrier ajouté', reading: 'Lecture de la page 1', ask: 'Posez une question sur vos documents', win: 'Démo : StarkLLM lit un courrier d’exemple et répond en citant sa source' },
  b: {
    h2: 'Essayez ici.',
    lede: 'Trois courriers d’exemple aux noms inventés. Choisissez-en un et regardez ce que StarkLLM trouve. Tout se passe dans cette page : pas d’IA, rien n’est envoyé.',
    pick: 'Courriers d’exemple', found: 'Trouvé dans le courrier', deadline: 'Échéance', safe: 'Aucun signe d’alerte dans ce courrier.', warnH: 'Attention',
    ask: 'Question', answer: 'Réponse', src: 'Source', tab1: 'Facture d’eau',
    switchLede: '',
    states: [
      'Connecté : les fonctions en ligne marchent, chacune seulement quand vous l’activez ou la lancez.',
      'Hors ligne : toutes les lignes vers l’extérieur sont coupées. Vos documents et l’IA continuent de fonctionner.',
      'Confidentiel : hors ligne, et en plus aucune tâche web, aucune tâche dans un dossier de projet et rien dans le presse-papiers.',
    ],
    pc: 'Votre ordinateur', local: ['Documents', 'Modèle d’IA', 'Index de recherche'], clip: 'Presse-papiers', folder: 'Dossier de projet', flow: 'Sur votre ordinateur, les documents vont dans l’index de recherche, puis de là vers le modèle d’IA. Au niveau « Confidentiel », le presse-papiers et le dossier de projet sont coupés du modèle.',
    themesH: '', themesLede: '', themeNow: 'Thème', more: '',
    letters: [
      {
        tab: 'Avis de colis', from: 'Centre Colis Express', subj: 'Votre colis est retenu',
        lines: ['Votre colis PX-55-901 n’a pas pu être livré.', 'Des frais de douane de [[2,99 €]] restent à payer.', 'Payez [[sous 24 heures]], sinon le colis est renvoyé.', 'Paiement uniquement par [[code de carte cadeau]] sur [[parcel-release.example]].'],
        fields: [{ k: 'Montant', v: '2,99 €', line: 1 }, { k: 'À payer', v: 'Sous 24 heures', line: 2 }, { k: 'Paiement', v: 'Code de carte cadeau, via un lien', line: 3 }],
        warn: 'Paiement par code de carte cadeau via un lien, sous pression de temps : signes d’un faux courrier. Ne payez pas avant d’avoir vérifié auprès de l’expéditeur par un contact que vous connaissez déjà.',
        q: 'Dois-je payer ?', a: 'Prudence. Le courrier demande un code de carte cadeau via un lien, sous 24 heures. Ce sont des signes d’un faux courrier : vérifiez d’abord auprès du transporteur.', src: 'Avis de colis, page 1',
      },
      {
        tab: 'Avis d’impôt', from: 'Centre des impôts d’Exempleville', subj: 'Avis d’impôt sur le revenu 2025',
        lines: ['Nous avons calculé votre impôt sur le revenu 2025.', 'Vous recevrez un remboursement de [[312,00 €]].', 'Il sera versé sur votre compte se terminant par [[0042]].', 'Vous pouvez contester cet avis [[jusqu’au 11 janvier 2027]].'],
        fields: [{ k: 'Remboursement', v: '312,00 €', line: 1 }, { k: 'Compte', v: 'Se terminant par 0042', line: 2 }, { k: 'Contester avant le', v: '11 janvier 2027', line: 3 }],
        q: 'Combien vais-je récupérer ?', a: 'Un remboursement de 312,00 €, versé sur votre compte se terminant par 0042. Vous pouvez contester jusqu’au 11 janvier 2027.', src: 'Avis d’impôt, page 1',
      },
    ],
  },
  c: { ...C_EN, logo: 'Logo StarkLLM : un nœud de trèfle doré formé d’un ruban' },
};
const es: M = {
  preview: en.preview, concepts: en.concepts,
  replay: 'Reproducir de nuevo',
  a: { local: 'En este ordenador', added: 'Carta añadida', reading: 'Leyendo la página 1', ask: 'Pregunte sobre sus documentos', win: 'Demostración: StarkLLM lee una carta de ejemplo y responde con su fuente' },
  b: {
    h2: 'Pruébelo aquí.',
    lede: 'Tres cartas de ejemplo con nombres inventados. Elija una y vea lo que encuentra StarkLLM. Todo ocurre en esta página: sin IA, no se envía nada.',
    pick: 'Cartas de ejemplo', found: 'Encontrado en la carta', deadline: 'Plazo', safe: 'No hay señales de alerta en esta carta.', warnH: 'Advertencia',
    ask: 'Pregunta', answer: 'Respuesta', src: 'Fuente', tab1: 'Factura del agua',
    switchLede: '',
    states: [
      'Conectado: las funciones en línea funcionan, cada una solo cuando usted la activa o la inicia.',
      'Sin conexión: todas las líneas hacia fuera están cortadas. Sus documentos y la IA siguen funcionando.',
      'Confidencial: sin conexión y, además, ninguna tarea web, ninguna tarea en una carpeta de proyecto y nada en el portapapeles.',
    ],
    pc: 'Su ordenador', local: ['Documentos', 'Modelo de IA', 'Índice de búsqueda'], clip: 'Portapapeles', folder: 'Carpeta de proyecto', flow: 'En su ordenador, los documentos pasan al índice de búsqueda y de ahí al modelo de IA. En el nivel «Confidencial», el portapapeles y la carpeta de proyecto quedan separados del modelo.',
    themesH: '', themesLede: '', themeNow: 'Tema', more: '',
    letters: [
      {
        tab: 'Aviso de paquete', from: 'Centro de Paquetes Express', subj: 'Su paquete está retenido',
        lines: ['Su paquete PX-55-901 no se ha podido entregar.', 'Queda pendiente una tasa de aduana de [[2,99 €]].', 'Páguela [[en 24 horas]] o el paquete será devuelto.', 'Pago solo con un [[código de tarjeta regalo]] en [[parcel-release.example]].'],
        fields: [{ k: 'Importe', v: '2,99 €', line: 1 }, { k: 'Pagar', v: 'En 24 horas', line: 2 }, { k: 'Forma de pago', v: 'Código de tarjeta regalo, mediante un enlace', line: 3 }],
        warn: 'Pago con código de tarjeta regalo mediante un enlace y con prisas: señales de una carta falsa. No pague antes de comprobarlo con el remitente a través de un contacto que ya conozca.',
        q: '¿Debo pagar esto?', a: 'Cuidado. La carta pide un código de tarjeta regalo mediante un enlace, en 24 horas. Son señales de una carta falsa: compruébelo antes con la empresa de mensajería.', src: 'Aviso de paquete, página 1',
      },
      {
        tab: 'Notificación de Hacienda', from: 'Agencia Tributaria de Villamuestra', subj: 'Liquidación del impuesto sobre la renta 2025',
        lines: ['Hemos liquidado su impuesto sobre la renta de 2025.', 'Recibirá una devolución de [[312,00 €]].', 'Se ingresará en su cuenta terminada en [[0042]].', 'Puede reclamar contra esta notificación [[hasta el 11 de enero de 2027]].'],
        fields: [{ k: 'Devolución', v: '312,00 €', line: 1 }, { k: 'Cuenta', v: 'Terminada en 0042', line: 2 }, { k: 'Reclamar antes del', v: '11 de enero de 2027', line: 3 }],
        q: '¿Cuánto me devuelven?', a: 'Una devolución de 312,00 €, ingresada en su cuenta terminada en 0042. Puede reclamar hasta el 11 de enero de 2027.', src: 'Notificación de Hacienda, página 1',
      },
    ],
  },
  c: { ...C_EN, logo: 'Logotipo de StarkLLM: un nudo de trébol dorado hecho de una cinta' },
};
const pt: M = {
  preview: en.preview, concepts: en.concepts,
  replay: 'Ver de novo',
  a: { local: 'Neste computador', added: 'Carta adicionada', reading: 'Lendo a página 1', ask: 'Pergunte sobre os seus documentos', win: 'Demonstração: o StarkLLM lê uma carta de exemplo e responde indicando a fonte' },
  b: {
    h2: 'Experimente aqui.',
    lede: 'Três cartas de exemplo com nomes inventados. Escolha uma e veja o que o StarkLLM encontra. Tudo acontece nesta página: sem IA, nada é enviado.',
    pick: 'Cartas de exemplo', found: 'Encontrado na carta', deadline: 'Prazo', safe: 'Nenhum sinal de alerta nesta carta.', warnH: 'Aviso',
    ask: 'Pergunta', answer: 'Resposta', src: 'Fonte', tab1: 'Conta de água',
    switchLede: '',
    states: [
      'Conectado: as funções online funcionam, cada uma só quando você a ativa ou inicia.',
      'Sem conexão: todas as linhas para fora estão cortadas. Seus documentos e a IA continuam funcionando.',
      'Confidencial: sem conexão e, além disso, nenhuma tarefa na web, nenhuma tarefa em uma pasta de projeto e nada na área de transferência.',
    ],
    pc: 'Seu computador', local: ['Documentos', 'Modelo de IA', 'Índice de busca'], clip: 'Área de transferência', folder: 'Pasta de projeto', flow: 'No seu computador, os documentos vão para o índice de busca e dali para o modelo de IA. No nível «Confidencial», a área de transferência e a pasta de projeto ficam separadas do modelo.',
    themesH: '', themesLede: '', themeNow: 'Tema', more: '',
    letters: [
      {
        tab: 'Aviso de encomenda', from: 'Central de Encomendas Express', subj: 'Sua encomenda está retida',
        lines: ['Não foi possível entregar a sua encomenda PX-55-901.', 'Ainda há uma taxa alfandegária de [[2,99 €]] em aberto.', 'Pague [[em até 24 horas]] ou a encomenda será devolvida.', 'Pagamento só com um [[código de cartão-presente]] em [[parcel-release.example]].'],
        fields: [{ k: 'Valor', v: '2,99 €', line: 1 }, { k: 'Pagar', v: 'Em até 24 horas', line: 2 }, { k: 'Forma de pagamento', v: 'Código de cartão-presente, por um link', line: 3 }],
        warn: 'Pagamento com código de cartão-presente por um link e com pressa: sinais de uma carta falsa. Não pague antes de confirmar com o remetente por um contato que você já conheça.',
        q: 'Preciso pagar isto?', a: 'Cuidado. A carta pede um código de cartão-presente por um link, em 24 horas. São sinais de uma carta falsa: confirme antes com a transportadora.', src: 'Aviso de encomenda, página 1',
      },
      {
        tab: 'Notificação da Receita', from: 'Receita de Vila Exemplo', subj: 'Apuração do imposto de renda 2025',
        lines: ['Apuramos o seu imposto de renda de 2025.', 'Você vai receber uma restituição de [[312,00 €]].', 'Ela será paga na sua conta com final [[0042]].', 'Você pode contestar esta notificação [[até 11 de janeiro de 2027]].'],
        fields: [{ k: 'Restituição', v: '312,00 €', line: 1 }, { k: 'Conta', v: 'Final 0042', line: 2 }, { k: 'Contestar até', v: '11 de janeiro de 2027', line: 3 }],
        q: 'Quanto vou receber de volta?', a: 'Uma restituição de 312,00 €, paga na sua conta com final 0042. Você pode contestar até 11 de janeiro de 2027.', src: 'Notificação da Receita, página 1',
      },
    ],
  },
  c: { ...C_EN, logo: 'Logotipo do StarkLLM: um nó de trevo dourado feito de uma fita' },
};
const it: M = {
  preview: en.preview, concepts: en.concepts,
  replay: 'Ripeti la demo',
  a: { local: 'Su questo computer', added: 'Lettera aggiunta', reading: 'Lettura della pagina 1', ask: 'Chieda ai Suoi documenti', win: 'Demo: StarkLLM legge una lettera di esempio e risponde citando la fonte' },
  b: {
    h2: 'Lo provi qui.',
    lede: 'Tre lettere di esempio con nomi inventati. Ne scelga una e veda che cosa trova StarkLLM. Tutto avviene in questa pagina: nessuna IA, non viene inviato nulla.',
    pick: 'Lettere di esempio', found: 'Trovato nella lettera', deadline: 'Scadenza', safe: 'Nessun segnale di allarme in questa lettera.', warnH: 'Attenzione',
    ask: 'Domanda', answer: 'Risposta', src: 'Fonte', tab1: 'Bolletta dell’acqua',
    switchLede: '',
    states: [
      'Connesso: le funzioni online funzionano, ognuna solo quando Lei la attiva o la avvia.',
      'Offline: ogni linea verso l’esterno è interrotta. I Suoi documenti e l’IA continuano a funzionare.',
      'Riservato: offline e, in più, nessuna attività web, nessuna attività in una cartella di progetto e niente negli appunti.',
    ],
    pc: 'Il Suo computer', local: ['Documenti', 'Modello di IA', 'Indice di ricerca'], clip: 'Appunti', folder: 'Cartella di progetto', flow: 'Sul Suo computer i documenti vanno nell’indice di ricerca e da lì al modello di IA. Al livello «Riservato» gli appunti e la cartella di progetto sono scollegati dal modello.',
    themesH: '', themesLede: '', themeNow: 'Tema', more: '',
    letters: [
      {
        tab: 'Avviso pacco', from: 'Centro Pacchi Express', subj: 'Il Suo pacco è in giacenza',
        lines: ['Non è stato possibile consegnare il Suo pacco PX-55-901.', 'Resta da pagare un dazio doganale di [[2,99 €]].', 'Paghi [[entro 24 ore]], altrimenti il pacco viene rispedito.', 'Pagamento solo con [[codice di una carta regalo]] su [[parcel-release.example]].'],
        fields: [{ k: 'Importo', v: '2,99 €', line: 1 }, { k: 'Pagare entro', v: 'Entro 24 ore', line: 2 }, { k: 'Pagamento', v: 'Codice di una carta regalo, tramite un link', line: 3 }],
        warn: 'Pagamento con codice di una carta regalo tramite un link, con fretta: segnali di una lettera falsa. Non paghi prima di aver verificato con il mittente tramite un contatto che conosce già.',
        q: 'Devo pagarlo?', a: 'Attenzione. La lettera chiede il codice di una carta regalo tramite un link, entro 24 ore. Sono segnali di una lettera falsa: verifichi prima con il corriere.', src: 'Avviso pacco, pagina 1',
      },
      {
        tab: 'Avviso fiscale', from: 'Agenzia delle Entrate di Esempiopoli', subj: 'Liquidazione dell’imposta sul reddito 2025',
        lines: ['Abbiamo liquidato la Sua imposta sul reddito per il 2025.', 'Riceverà un rimborso di [[312,00 €]].', 'Sarà accreditato sul Suo conto che termina con [[0042]].', 'Può fare reclamo contro questo avviso [[entro l’11 gennaio 2027]].'],
        fields: [{ k: 'Rimborso', v: '312,00 €', line: 1 }, { k: 'Conto', v: 'Che termina con 0042', line: 2 }, { k: 'Reclamo entro il', v: '11 gennaio 2027', line: 3 }],
        q: 'Quanto mi viene rimborsato?', a: 'Un rimborso di 312,00 €, accreditato sul Suo conto che termina con 0042. Può fare reclamo entro l’11 gennaio 2027.', src: 'Avviso fiscale, pagina 1',
      },
    ],
  },
  c: { ...C_EN, logo: 'Marchio StarkLLM: un nodo a trifoglio dorato fatto di un nastro' },
};
const tr: M = {
  preview: en.preview, concepts: en.concepts,
  replay: 'Yeniden oynat',
  a: { local: 'Bu bilgisayarda', added: 'Mektup eklendi', reading: 'Sayfa 1 okunuyor', ask: 'Belgeleriniz hakkında sorun', win: 'Demo: StarkLLM örnek bir mektubu okur ve kaynağıyla yanıt verir' },
  b: {
    h2: 'Burada deneyin.',
    lede: 'Uydurma adlarla üç örnek mektup. Birini seçin ve StarkLLM’in neler bulduğunu izleyin. Her şey bu sayfada çalışır: yapay zekâ yok, hiçbir şey gönderilmez.',
    pick: 'Örnek mektuplar', found: 'Mektupta bulunanlar', deadline: 'Son tarih', safe: 'Bu mektupta uyarı işareti bulunmadı.', warnH: 'Uyarı',
    ask: 'Soru', answer: 'Yanıt', src: 'Kaynak', tab1: 'Su faturası',
    switchLede: '',
    states: [
      'Bağlı: çevrimiçi özellikler çalışır, her biri yalnızca siz açtığınızda ya da başlattığınızda.',
      'Çevrimdışı: dışarıya giden tüm hatlar kesik. Belgeleriniz ve yapay zekâ çalışmaya devam eder.',
      'Gizli: çevrimdışı, ayrıca web görevi yok, proje klasöründe görev yok ve panoya hiçbir şey kopyalanmaz.',
    ],
    pc: 'Bilgisayarınız', local: ['Belgeler', 'Yapay zekâ modeli', 'Arama dizini'], clip: 'Pano', folder: 'Proje klasörü', flow: 'Bilgisayarınızda belgeler arama dizinine, oradan da yapay zekâ modeline gider. “Gizli” düzeyinde pano ve proje klasörü modelden ayrılır.',
    themesH: '', themesLede: '', themeNow: 'Tema', more: '',
    letters: [
      {
        tab: 'Kargo bildirimi', from: 'Kargo Merkezi Ekspres', subj: 'Kargonuz bekletiliyor',
        lines: ['PX-55-901 numaralı kargonuz teslim edilemedi.', '[[2,99 €]] tutarında gümrük ücreti hâlâ ödenmedi.', '[[24 saat içinde]] ödeyin, yoksa kargo geri gönderilir.', 'Ödeme yalnızca [[hediye kartı koduyla]], [[parcel-release.example]] üzerinden.'],
        fields: [{ k: 'Tutar', v: '2,99 €', line: 1 }, { k: 'Son ödeme', v: '24 saat içinde', line: 2 }, { k: 'Ödeme yolu', v: 'Bağlantı üzerinden hediye kartı kodu', line: 3 }],
        warn: 'Bir bağlantı üzerinden, zaman baskısıyla hediye kartı koduyla ödeme: sahte mektup işaretleri. Zaten bildiğiniz bir iletişim yoluyla göndereni kontrol etmeden ödeme yapmayın.',
        q: 'Bunu ödemeli miyim?', a: 'Dikkat. Mektup 24 saat içinde bir bağlantı üzerinden hediye kartı kodu istiyor. Bunlar sahte mektup işaretleri: önce kargo şirketiyle kontrol edin.', src: 'Kargo bildirimi, sayfa 1',
      },
      {
        tab: 'Vergi bildirimi', from: 'Örnekkent Vergi Dairesi', subj: '2025 gelir vergisi tarhiyatı',
        lines: ['2025 yılı gelir verginizi hesapladık.', '[[312,00 €]] tutarında iade alacaksınız.', 'İade, sonu [[0042]] ile biten hesabınıza ödenecek.', 'Bu bildirime [[11 Ocak 2027’ye kadar]] itiraz edebilirsiniz.'],
        fields: [{ k: 'İade', v: '312,00 €', line: 1 }, { k: 'Hesap', v: 'Sonu 0042 ile biten', line: 2 }, { k: 'İtiraz son tarihi', v: '11 Ocak 2027', line: 3 }],
        q: 'Ne kadar geri alacağım?', a: 'Sonu 0042 ile biten hesabınıza 312,00 € iade ödenecek. 11 Ocak 2027’ye kadar itiraz edebilirsiniz.', src: 'Vergi bildirimi, sayfa 1',
      },
    ],
  },
  c: { ...C_EN, logo: 'StarkLLM işareti: bir şeritten oluşan altın yonca düğümü' },
};
const ja: M = {
  preview: en.preview, concepts: en.concepts,
  replay: 'もう一度再生',
  a: { local: 'このパソコン上', added: '手紙を追加しました', reading: '1ページ目を読んでいます', ask: '文書について質問する', win: 'デモ：StarkLLMがサンプルの手紙を読み、出典を添えて答えます' },
  b: {
    h2: 'ここで試してみてください。',
    lede: '架空の名前を使ったサンプルの手紙が3通あります。1通を選び、StarkLLMが何を見つけるかをご覧ください。すべてこのページ内で動きます。AIは使わず、何も送信されません。',
    pick: 'サンプルの手紙', found: '手紙から見つかったこと', deadline: '期限', safe: 'この手紙に警告のサインは見つかりませんでした。', warnH: '警告',
    ask: '質問', answer: '回答', src: '出典', tab1: '水道料金',
    switchLede: '',
    states: [
      '接続：オンライン機能が使えます。どれも、あなたがオンにしたときや開始したときだけです。',
      'オフライン：外部への接続はすべて切れています。文書とAIはそのまま使えます。',
      '機密：オフラインに加え、Webタスクもプロジェクトフォルダーでの作業も行わず、クリップボードにも何もコピーしません。',
    ],
    pc: 'あなたのパソコン', local: ['文書', 'AIモデル', '検索インデックス'], clip: 'クリップボード', folder: 'プロジェクトフォルダー', flow: 'あなたのパソコンの中で、文書は検索インデックスに入り、そこからAIモデルへ渡ります。「機密」レベルでは、クリップボードとプロジェクトフォルダーはモデルから切り離されます。',
    themesH: '', themesLede: '', themeNow: 'テーマ', more: '',
    letters: [
      {
        tab: '荷物のお知らせ', from: '荷物センター・エクスプレス', subj: 'お荷物を保管しています',
        lines: ['お荷物 PX-55-901 をお届けできませんでした。', '関税 [[2.99ユーロ]] が未払いです。', '[[24時間以内]]にお支払いください。過ぎると荷物は返送されます。', 'お支払いは [[parcel-release.example]] で[[ギフトカードのコード]]のみ。'],
        fields: [{ k: '金額', v: '2.99ユーロ', line: 1 }, { k: '支払期限', v: '24時間以内', line: 2 }, { k: '支払方法', v: 'リンク経由のギフトカードのコード', line: 3 }],
        warn: '時間で急かし、リンク経由でギフトカードのコードによる支払いを求めています。偽の手紙のサインです。すでに知っている連絡先で差出人に確認するまで支払わないでください。',
        q: 'これを支払うべきですか？', a: '注意してください。手紙は24時間以内にリンク経由でギフトカードのコードを求めています。偽の手紙のサインです。まず配送会社に確認してください。', src: '荷物のお知らせ、1ページ',
      },
      {
        tab: '税務通知', from: 'サンプル市税務署', subj: '2025年分 所得税の決定通知',
        lines: ['2025年分の所得税額を決定しました。', '[[312.00ユーロ]]が還付されます。', '末尾が[[0042]]の口座に振り込まれます。', 'この通知への異議は[[2027年1月11日まで]]申し立てられます。'],
        fields: [{ k: '還付額', v: '312.00ユーロ', line: 1 }, { k: '口座', v: '末尾 0042', line: 2 }, { k: '異議の期限', v: '2027年1月11日', line: 3 }],
        q: 'いくら戻ってきますか？', a: '312.00ユーロが、末尾が0042の口座に還付されます。異議は2027年1月11日まで申し立てられます。', src: '税務通知、1ページ',
      },
    ],
  },
  c: { ...C_EN, logo: 'StarkLLMのマーク：1本の帯でできた金色の三つ葉結び' },
};
const zh: M = {
  preview: en.preview, concepts: en.concepts,
  replay: '再播放一次',
  a: { local: '在这台电脑上', added: '已添加信件', reading: '正在阅读第1页', ask: '就您的文档提问', win: '演示：StarkLLM阅读一封示例信件，并注明出处作答' },
  b: {
    h2: '在这里试试。',
    lede: '三封使用虚构姓名的示例信件。选一封，看看StarkLLM能找到什么。一切都在本页面中运行：没有AI，也不发送任何内容。',
    pick: '示例信件', found: '在信中找到', deadline: '期限', safe: '这封信中没有发现警示迹象。', warnH: '警告',
    ask: '问题', answer: '回答', src: '来源', tab1: '水费账单',
    switchLede: '',
    states: [
      '已联网：在线功能可以使用，但每一项都只在您开启或启动时才运行。',
      '离线：所有对外线路都已切断。您的文档和AI照常工作。',
      '机密：离线，并且不执行网页任务、不在项目文件夹中执行任务，也不向剪贴板复制任何内容。',
    ],
    pc: '您的电脑', local: ['文档', 'AI模型', '搜索索引'], clip: '剪贴板', folder: '项目文件夹', flow: '在您的电脑上，文档进入搜索索引，再从那里交给AI模型。在“机密”级别下，剪贴板和项目文件夹与模型断开。',
    themesH: '', themesLede: '', themeNow: '主题', more: '',
    letters: [
      {
        tab: '包裹通知', from: '快递包裹中心', subj: '您的包裹被暂扣',
        lines: ['您的包裹PX-55-901未能投递。', '尚有[[2.99欧元]]的关税未付。', '请在[[24小时内]]付款，否则包裹将被退回。', '只能通过[[parcel-release.example]]用[[礼品卡代码]]付款。'],
        fields: [{ k: '金额', v: '2.99欧元', line: 1 }, { k: '付款期限', v: '24小时内', line: 2 }, { k: '付款方式', v: '通过链接提供礼品卡代码', line: 3 }],
        warn: '在时间压力下通过链接用礼品卡代码付款：这是假信件的迹象。在通过您已知的联系方式向寄件人核实之前，请不要付款。',
        q: '我应该付这笔钱吗？', a: '请小心。这封信要求在24小时内通过链接提供礼品卡代码。这些是假信件的迹象：请先向快递公司核实。', src: '包裹通知，第1页',
      },
      {
        tab: '税务通知', from: '示例市税务局', subj: '2025年度个人所得税核定通知',
        lines: ['我们已核定您2025年度的个人所得税。', '您将获得[[312.00欧元]]的退税。', '退税将汇入您尾号为[[0042]]的账户。', '您可以在[[2027年1月11日前]]对本通知提出异议。'],
        fields: [{ k: '退税', v: '312.00欧元', line: 1 }, { k: '账户', v: '尾号0042', line: 2 }, { k: '异议期限', v: '2027年1月11日', line: 3 }],
        q: '我能拿回多少钱？', a: '退税312.00欧元，汇入您尾号为0042的账户。您可以在2027年1月11日前提出异议。', src: '税务通知，第1页',
      },
    ],
  },
  c: { ...C_EN, logo: 'StarkLLM标志：一条金色丝带打成的三叶结' },
};
const ar: M = {
  preview: en.preview, concepts: en.concepts,
  replay: 'تشغيل مرة أخرى',
  a: { local: 'على هذا الحاسوب', added: 'أُضيف الخطاب', reading: 'قراءة الصفحة 1', ask: 'اسأل عن مستنداتك', win: `عرض توضيحي: ${I('StarkLLM')} يقرأ خطابًا نموذجيًا ويجيب مع ذكر المصدر` },
  b: {
    h2: 'جرّبه هنا.',
    lede: `ثلاثة خطابات نموذجية بأسماء مختلقة. اختر واحدًا وشاهد ما يجده ${I('StarkLLM')}. كل شيء يعمل داخل هذه الصفحة: لا ذكاء اصطناعي ولا يُرسل أي شيء.`,
    pick: 'خطابات نموذجية', found: 'ما وُجد في الخطاب', deadline: 'المهلة', safe: 'لم يُعثر على علامات تحذير في هذا الخطاب.', warnH: 'تحذير',
    ask: 'سؤال', answer: 'إجابة', src: 'المصدر', tab1: 'فاتورة المياه',
    switchLede: '',
    states: [
      'متصل: الميزات عبر الإنترنت تعمل، كل منها فقط عندما تشغّلها أو تبدؤها بنفسك.',
      'دون اتصال: كل الخطوط إلى الخارج مقطوعة. مستنداتك والذكاء الاصطناعي يواصلان العمل.',
      'سرّي: دون اتصال، وفوق ذلك لا مهام ويب ولا مهام في مجلد مشروع ولا نسخ لأي شيء إلى الحافظة.',
    ],
    pc: 'حاسوبك', local: ['المستندات', 'نموذج الذكاء الاصطناعي', 'فهرس البحث'], clip: 'الحافظة', folder: 'مجلد المشروع', flow: 'على حاسوبك تنتقل المستندات إلى فهرس البحث ومنه إلى نموذج الذكاء الاصطناعي. في المستوى «سرّي» تُفصل الحافظة ومجلد المشروع عن النموذج.',
    themesH: '', themesLede: '', themeNow: 'السمة', more: '',
    letters: [
      {
        tab: 'إشعار طرد', from: 'مركز الطرود السريع', subj: 'طردك محتجز',
        lines: [`تعذّر تسليم طردك ${I('PX-55-901')}.`, `ما زالت رسوم جمركية قدرها [[${I('2.99')} يورو]] غير مدفوعة.`, 'ادفعها [[خلال 24 ساعة]]، وإلا أُعيد الطرد.', `الدفع فقط بـ[[رمز بطاقة هدايا]] عبر [[${I('parcel-release.example')}]].`],
        fields: [{ k: 'المبلغ', v: `${I('2.99')} يورو`, line: 1 }, { k: 'الدفع حتى', v: 'خلال 24 ساعة', line: 2 }, { k: 'طريقة الدفع', v: 'رمز بطاقة هدايا عبر رابط', line: 3 }],
        warn: 'دفع برمز بطاقة هدايا عبر رابط وتحت ضغط الوقت: علامات خطاب مزيف. لا تدفع قبل أن تتحقق من المرسل عبر وسيلة اتصال تعرفها مسبقًا.',
        q: 'هل يجب أن أدفع هذا؟', a: 'احذر. يطلب الخطاب رمز بطاقة هدايا عبر رابط خلال 24 ساعة. هذه علامات خطاب مزيف: تحقق أولًا من شركة الشحن.', src: 'إشعار طرد، الصفحة 1',
      },
      {
        tab: 'إشعار ضريبي', from: 'مصلحة الضرائب في المدينة النموذجية', subj: 'ربط ضريبة الدخل لعام 2025',
        lines: ['حدّدنا ضريبة الدخل المستحقة عليك لعام 2025.', `ستحصل على استرداد قدره [[${I('312.00')} يورو]].`, `سيُحوَّل إلى حسابك المنتهي بـ[[${I('0042')}]].`, 'يمكنك الاعتراض على هذا الإشعار [[حتى 11 يناير 2027]].'],
        fields: [{ k: 'الاسترداد', v: `${I('312.00')} يورو`, line: 1 }, { k: 'الحساب', v: `المنتهي بـ${I('0042')}`, line: 2 }, { k: 'الاعتراض حتى', v: '11 يناير 2027', line: 3 }],
        q: 'كم سأسترد؟', a: `استرداد قدره ${I('312.00')} يورو، يُحوَّل إلى حسابك المنتهي بـ${I('0042')}. يمكنك الاعتراض حتى 11 يناير 2027.`, src: 'إشعار ضريبي، الصفحة 1',
      },
    ],
  },
  c: { ...C_EN, logo: `شعار ${I('StarkLLM')}: عقدة ثلاثية ذهبية من شريط واحد` },
};

const uk: M = {
  preview: en.preview, concepts: en.concepts,
  replay: 'Відтворити ще раз',
  a: { local: 'На цьому комп’ютері', added: 'Лист додано', reading: 'Читання сторінки 1', ask: 'Запитайте про свої документи', win: 'Демонстрація: StarkLLM читає зразок листа й відповідає, називаючи джерело' },
  b: {
    h2: 'Спробуйте тут.',
    lede: 'Три зразки листів із вигаданими іменами. Виберіть один і подивіться, що знайде StarkLLM. Усе відбувається на цій сторінці: без ШІ, нічого не надсилається.',
    pick: 'Зразки листів', found: 'Знайдено в листі', deadline: 'Строк', safe: 'У цьому листі тривожних ознак не знайдено.', warnH: 'Попередження',
    ask: 'Запитання', answer: 'Відповідь', src: 'Джерело', tab1: 'Рахунок за воду',
    switchLede: '',
    states: [
      'Онлайн: інтернет-функції працюють, кожна лише тоді, коли ви її вмикаєте або запускаєте.',
      'Офлайн: усі з’єднання із зовнішнім світом розірвано. Ваші документи та ШІ працюють далі.',
      'Конфіденційно: офлайн, а також жодних веб-завдань, жодних завдань у папці проєкту й нічого не копіюється в буфер обміну.',
    ],
    pc: 'Ваш комп’ютер', local: ['Документи', 'Модель ШІ', 'Пошуковий індекс'], clip: 'Буфер обміну', folder: 'Папка проєкту', flow: 'На вашому комп’ютері документи потрапляють у пошуковий індекс, а звідти — до моделі ШІ. У режимі «Конфіденційно» буфер обміну й папку проєкту відрізано від моделі.',
    themesH: '', themesLede: '', themeNow: 'Тема', more: '',
    letters: [
      {
        tab: 'Повідомлення про посилку', from: 'Посилковий центр Експрес', subj: 'Вашу посилку затримано',
        lines: ['Вашу посилку PX-55-901 не вдалося доставити.', 'Митний збір [[2,99 €]] ще не сплачено.', 'Сплатіть його [[протягом 24 годин]], інакше посилка повернеться.', 'Оплата лише [[кодом подарункової картки]] на [[parcel-release.example]].'],
        fields: [{ k: 'Сума', v: '2,99 €', line: 1 }, { k: 'Сплатити до', v: 'Протягом 24 годин', line: 2 }, { k: 'Спосіб оплати', v: 'Код подарункової картки, за посиланням', line: 3 }],
        warn: 'Оплата кодом подарункової картки за посиланням і під тиском часу: ознаки підробленого листа. Не платіть, доки не перевірите це у відправника через контакт, який ви вже знаєте.',
        q: 'Чи треба мені це платити?', a: 'Будьте обережні. Лист вимагає код подарункової картки за посиланням протягом 24 годин. Це ознаки підробленого листа: спочатку перевірте це в службі доставки.', src: 'Повідомлення про посилку, сторінка 1',
      },
      {
        tab: 'Податкове повідомлення', from: 'Податкова служба міста Зразкове', subj: 'Розрахунок податку на доходи за 2025 рік',
        lines: ['Ми розрахували ваш податок на доходи за 2025 рік.', 'Ви отримаєте повернення [[312,00 €]].', 'Гроші надійдуть на ваш рахунок, що закінчується на [[0042]].', 'Ви можете заперечити проти цього повідомлення [[до 11 січня 2027 року]].'],
        fields: [{ k: 'Повернення', v: '312,00 €', line: 1 }, { k: 'Рахунок', v: 'Закінчується на 0042', line: 2 }, { k: 'Заперечити до', v: '11 січня 2027 року', line: 3 }],
        q: 'Скільки мені повернуть?', a: 'Повернення 312,00 € на ваш рахунок, що закінчується на 0042. Ви можете подати заперечення до 11 січня 2027 року.', src: 'Податкове повідомлення, сторінка 1',
      },
    ],
  },
  c: { ...C_EN, logo: 'Знак StarkLLM: золотий вузол-трилисник зі стрічки' },
};

const all: Record<Lang, M> = { en, de, fa, fr, pt, es, it, tr, ja, zh, ar, uk };
// The line under the privacy switch in every language (owner, 7 Dec 2026: "press the switch and see the connections cut").
const SWITCH_LEDE: Record<Lang, string> = {
  en: 'Press the switch and watch the connections cut off.',
  de: 'Drücken Sie den Schalter und sehen Sie, wie die Verbindungen getrennt werden.',
  fr: 'Appuyez sur l’interrupteur et regardez les connexions se couper.',
  es: 'Pulse el interruptor y vea cómo se cortan las conexiones.',
  pt: 'Aperte o interruptor e veja as conexões sendo cortadas.',
  it: 'Prema l’interruttore e guardi le connessioni interrompersi.',
  tr: 'Düğmeye basın ve bağlantıların kesildiğini görün.',
  ja: 'スイッチを押して、接続が切れる様子をご覧ください。',
  zh: '按下开关，看看连接如何被切断。',
  ar: 'اضغط على المفتاح وشاهد الاتصالات وهي تنقطع.',
  fa: 'کلید را بزنید و قطع اتصالات را ببینید.',
  uk: 'Натисніть перемикач і подивіться, як розриваються з’єднання.',
};
export const modern = (lang: Lang): M => {
  const m = all[lang] ?? en;
  // empty strings: D uses the desk heading there (themes, "what it does"); the B preview keeps the English one
  const b = { ...m.b, switchLede: SWITCH_LEDE[lang] ?? m.b.switchLede };
  for (const k of ['themesH', 'themesLede', 'more'] as const) if (!b[k]) b[k] = en.b[k];
  return { ...m, b };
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

// Theme names as the app shows them, in every language (src/i18n/themeNames.ts via themes.ts), same order as THEMES.
export const themeNames = (lang: Lang): string[] => THEMES.map((t) => themeName(t[0], lang));

// Questions 2 and 3 of the live app window (A and D). {acct}, {bank} and {date} are filled from the sample letter of the
// same language (desk.ts: slip.fields.account.v / .s and slip.fields.object.v), so the answers always match the letter.
const MORE_Q: Record<Lang, [string, string, string, string]> = {
  en: ['Which account do I pay to?', 'To account {acct} at {bank}. Please quote your customer number.', 'Until when can I object?', 'Your objection must reach them in writing by {date}.'],
  de: ['Auf welches Konto zahle ich?', 'Auf das Konto {acct} bei der {bank}, mit Ihrer Kundennummer als Verwendungszweck.', 'Bis wann kann ich widersprechen?', 'Ihr Widerspruch muss bis zum {date} schriftlich dort eingehen.'],
  fr: ['Sur quel compte dois-je payer ?', 'Sur le compte {acct} à la {bank}, en indiquant votre numéro client.', 'Jusqu’à quand puis-je contester ?', 'Votre contestation doit leur parvenir par écrit avant le {date}.'],
  pt: ['Em qual conta devo pagar?', 'Na conta {acct} do {bank}, indicando o seu número de cliente.', 'Até quando posso contestar?', 'A sua contestação precisa chegar a eles por escrito até {date}.'],
  es: ['¿A qué cuenta tengo que pagar?', 'A la cuenta {acct} del {bank}, indicando su número de cliente.', '¿Hasta cuándo puedo reclamar?', 'Su reclamación debe llegarles por escrito hasta el {date}.'],
  it: ['Su quale conto devo pagare?', 'Sul conto {acct} presso la {bank}, indicando il Suo numero cliente.', 'Fino a quando posso fare reclamo?', 'Il reclamo deve pervenire per iscritto entro il {date}.'],
  tr: ['Hangi hesaba ödeme yapacağım?', '{bank}’daki {acct} numaralı hesaba, abone numaranızı belirterek.', 'Ne zamana kadar itiraz edebilirim?', 'İtirazınızın en geç {date} tarihine kadar yazılı olarak ulaşması gerekir.'],
  ja: ['どの口座に振り込めばいいですか？', '{bank}の口座 {acct} です。お客様番号を添えてお振り込みください。', '異議はいつまで申し立てられますか？', '書面が{date}までに届く必要があります。'],
  zh: ['我应该汇到哪个账户？', '汇入{bank}账户 {acct}，并注明您的客户编号。', '异议最晚什么时候提出？', '您的书面异议须在{date}前送达。'],
  ar: ['إلى أي حساب أدفع؟', 'إلى الحساب {acct} لدى {bank}، مع ذكر رقم المشترك.', 'حتى متى يمكنني الاعتراض؟', 'يجب أن يصلهم اعتراضكم كتابيًا حتى {date}.'],
  fa: ['به کدام حساب واریز کنم؟', 'به حساب {acct} نزد {bank}، با ذکر شمارهٔ اشتراک.', 'تا کی می‌توانم اعتراض کنم؟', 'نامهٔ اعتراض شما باید تا {date} به دست آن بخش رسیده باشد.'],
  uk: ['На який рахунок мені платити?', 'На рахунок {acct} ({bank}). Укажіть свій номер клієнта.', 'До якого числа можна подати заперечення?', 'Ваше заперечення має надійти до них письмово не пізніше {date}.'],
};
export function moreQ(lang: Lang, f: { acct: string; bank: string; date: string }) {
  const [q2, a2, q3, a3] = MORE_Q[lang] ?? MORE_Q.en;
  const put = (s: string) => s.replace('{acct}', f.acct).replace('{bank}', f.bank).replace('{date}', f.date);
  return [{ q: q2, a: put(a2) }, { q: q3, a: put(a3) }];
}
