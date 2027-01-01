// Texts of the newsletter sign-up block (src/components/NewsletterSignup.astro), all ten languages.
// German and English are the reference; the other languages were translated with AI assistance and need the usual review.
import type { Lang } from './ui';

export type NewsletterText = {
  title: string;
  label: string;
  button: string;
  consent: string;
  privacyLink: string;
  sent: string;
  invalid: string;
  failed: string;
  /** shown when the "are you a person" check (Cloudflare Turnstile) did not pass or is waiting for a click */
  check: string;
};

export const newsletter: Record<Lang, NewsletterText> = {
  en: {
    title: 'Get notified about new versions',
    label: 'Email address',
    button: 'Notify me',
    consent: 'Only announcements of new versions. You confirm by email first and can unsubscribe in every email.',
    privacyLink: 'Privacy policy',
    sent: 'Almost done: please check your inbox and click the confirmation link.',
    invalid: 'Please enter a valid email address.',
    failed: 'That did not work. Please try again in a moment.',
    check: 'Please confirm that you are a person and try again.',
  },
  de: {
    title: 'Über neue Versionen informiert werden',
    label: 'E-Mail-Adresse',
    button: 'Benachrichtigen',
    consent: 'Nur Hinweise auf neue Versionen. Sie bestätigen zuerst per E-Mail und können sich in jeder Mail abmelden.',
    privacyLink: 'Datenschutzerklärung',
    sent: 'Fast geschafft: Bitte prüfen Sie Ihr Postfach und klicken Sie auf den Bestätigungslink.',
    invalid: 'Bitte geben Sie eine gültige E-Mail-Adresse ein.',
    failed: 'Das hat nicht geklappt. Bitte versuchen Sie es gleich noch einmal.',
    check: 'Bitte bestätigen Sie, dass Sie ein Mensch sind, und versuchen Sie es noch einmal.',
  },
  es: {
    title: 'Recibe un aviso de las nuevas versiones',
    label: 'Correo electrónico',
    button: 'Avisarme',
    consent: 'Solo avisos de nuevas versiones. Primero confirmas por correo y puedes darte de baja en cada mensaje.',
    privacyLink: 'Política de privacidad (en inglés)',
    sent: 'Casi listo: revisa tu bandeja de entrada y pulsa el enlace de confirmación.',
    invalid: 'Introduce una dirección de correo válida.',
    failed: 'No ha funcionado. Inténtalo de nuevo en un momento.',
    check: 'Confirma que eres una persona e inténtalo de nuevo.',
  },
  pt: {
    title: 'Receba um aviso sobre as novas versões',
    label: 'E-mail',
    button: 'Avisar-me',
    consent: 'Só avisos de novas versões. Primeiro você confirma por e-mail e pode cancelar o recebimento em cada mensagem.',
    privacyLink: 'Política de privacidade (em inglês)',
    sent: 'Quase pronto: veja sua caixa de entrada e clique no link de confirmação.',
    invalid: 'Digite um endereço de e-mail válido.',
    failed: 'Não deu certo. Tente novamente daqui a pouco.',
  },
  fr: {
    title: 'Être averti des nouvelles versions',
    label: 'Adresse e-mail',
    button: 'M’avertir',
    consent: 'Uniquement les annonces de nouvelles versions. Vous confirmez d’abord par e-mail et pouvez vous désinscrire dans chaque message.',
    privacyLink: 'Politique de confidentialité (en anglais)',
    sent: 'Presque terminé : consultez votre boîte de réception et cliquez sur le lien de confirmation.',
    invalid: 'Veuillez saisir une adresse e-mail valide.',
    failed: 'Cela n’a pas fonctionné. Réessayez dans un instant.',
    check: 'Veuillez confirmer que vous êtes une personne, puis réessayez.',
  },
  it: {
    title: 'Ricevi un avviso per le nuove versioni',
    label: 'Indirizzo email',
    button: 'Avvisami',
    consent: 'Solo annunci di nuove versioni. Prima confermi via email e puoi annullare l’iscrizione in ogni messaggio.',
    privacyLink: 'Informativa sulla privacy (in inglese)',
    sent: 'Quasi fatto: controlla la posta in arrivo e fai clic sul link di conferma.',
    invalid: 'Inserisci un indirizzo email valido.',
    failed: 'Non ha funzionato. Riprova tra un momento.',
    check: 'Conferma di essere una persona e riprova.',
  },
  tr: {
    title: 'Yeni sürümlerden haberdar olun',
    label: 'E-posta adresi',
    button: 'Bana haber ver',
    consent: 'Yalnızca yeni sürüm duyuruları. Önce e-postayla onaylarsınız ve her e-postada abonelikten çıkabilirsiniz.',
    privacyLink: 'Gizlilik politikası (İngilizce)',
    sent: 'Neredeyse bitti: gelen kutunuzu kontrol edin ve onay bağlantısına tıklayın.',
    invalid: 'Lütfen geçerli bir e-posta adresi girin.',
    failed: 'Olmadı. Lütfen birazdan tekrar deneyin.',
    check: 'Lütfen insan olduğunuzu onaylayın ve tekrar deneyin.',
  },
  fa: {
    title: 'از نسخه‌های تازه باخبر شوید',
    label: 'نشانی ایمیل',
    button: 'خبرم کنید',
    consent: 'فقط اعلام نسخه‌های تازه. نخست با ایمیل تأیید می‌کنید و در هر ایمیل می‌توانید اشتراک را لغو کنید.',
    privacyLink: 'سیاست حریم خصوصی (به انگلیسی)',
    sent: 'تقریباً تمام شد: صندوق ایمیل خود را ببینید و روی پیوند تأیید بزنید.',
    invalid: 'لطفاً یک نشانی ایمیل درست وارد کنید.',
    failed: 'انجام نشد. لطفاً کمی بعد دوباره امتحان کنید.',
    check: 'لطفاً تأیید کنید که ربات نیستید و دوباره امتحان کنید.',
  },
  ar: {
    title: 'تلقَّ إشعارًا بالإصدارات الجديدة',
    label: 'عنوان البريد الإلكتروني',
    button: 'أعلمني',
    consent: 'إعلانات الإصدارات الجديدة فقط. تؤكد اشتراكك بالبريد أولًا ويمكنك إلغاء الاشتراك من كل رسالة.',
    privacyLink: 'سياسة الخصوصية (بالإنجليزية)',
    sent: 'أوشكت على الانتهاء: افحص بريدك الوارد واضغط على رابط التأكيد.',
    invalid: 'يُرجى إدخال عنوان بريد إلكتروني صالح.',
    failed: 'لم ينجح ذلك. يُرجى المحاولة مرة أخرى بعد قليل.',
    check: 'يُرجى تأكيد أنك إنسان ثم المحاولة مرة أخرى.',
  },
  zh: {
    title: '新版本发布时通知我',
    label: '电子邮箱',
    button: '通知我',
    consent: '仅发送新版本公告。需先通过邮件确认，每封邮件中都可退订。',
    privacyLink: '隐私政策（英文）',
    sent: '快完成了：请查看收件箱并点击确认链接。',
    invalid: '请输入有效的电子邮箱地址。',
    failed: '未能提交，请稍后再试。',
    check: '请确认您是真人，然后再试一次。',
  },
  ja: {
    title: '新しいバージョンのお知らせを受け取る',
    label: 'メールアドレス',
    button: '通知を受け取る',
    consent: '新バージョンのお知らせのみをお送りします。メールで確認してから登録され、各メールから配信停止できます。',
    privacyLink: 'プライバシーポリシー（英語）',
    sent: 'あと少しです：受信トレイを確認し、確認リンクをクリックしてください。',
    invalid: '有効なメールアドレスを入力してください。',
    failed: '送信できませんでした。しばらくしてからもう一度お試しください。',
    check: 'ロボットでないことを確認してから、もう一度お試しください。',
  },
  uk: {
    title: 'Дізнавайтеся про нові версії',
    label: 'Адреса ел. пошти',
    button: 'Повідомити мене',
    consent: 'Лише повідомлення про нові версії. Спочатку ви підтверджуєте підписку через ел. пошту, а відписатися можна в кожному листі.',
    privacyLink: 'Політика конфіденційності (англійською)',
    sent: 'Майже готово: перевірте свою пошту й натисніть посилання для підтвердження.',
    invalid: 'Введіть правильну адресу ел. пошти.',
    failed: 'Не вдалося. Спробуйте ще раз за мить.',
    check: 'Підтвердьте, що ви людина, і спробуйте ще раз.',
  },
};

/** Where the newsletter section of the privacy policy lives: German pages link the binding German text, all others the English one. */
export const newsletterPrivacyHref = (lang: Lang) => (lang === 'de' ? '/datenschutz#newsletter' : '/privacy-policy#newsletter');
