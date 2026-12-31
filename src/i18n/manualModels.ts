// Manual §6 "Recommended models": the models StarkLLM 2.8 really chooses at the first start, by hardware
// (app repo, main: backend/app/core/model_tiers.json, read by desktop/engine.js; search model: DEFAULT_EMBEDDING_MODEL).
// The manual HTML holds {{MODELS}}; LocalizedPage.astro fills it in. Change TIERS when model_tiers.json changes.
// From 2.9.0 the small tier depends on the app's language: qwen3:4b-instruct, or gemma3:4b for fa, tr, ar, pt and ja.
import type { Lang } from './ui';
import { has290 } from './release281';

export const TIERS = [
  { gpu: 0, chat: has290 ? 'qwen3:4b-instruct / gemma3:4b' : 'qwen3:4b', image: 'gemma3:4b' },
  { gpu: 11, chat: 'qwen3:8b', image: 'qwen2.5vl:7b' },
  { gpu: 20, chat: 'qwen3:14b', image: 'gemma3:12b' },
];
export const SEARCH_MODEL = 'nomic-embed-text';

type T = { h4: string; p: string; low: string; mid: string; high: string; chat: string; image: string; search: string; byLang: string };
const texts: Record<Lang, T> = {
  en: { h4: 'Which AI model StarkLLM uses', p: 'At the first start StarkLLM looks at your computer and downloads the chat model that fits it, plus a small model for the search. The image model listed below is downloaded once, when a scan or picture has too little readable text. To ask about a picture you paste into the chat, install it in the model list if StarkLLM asks for it. If a suitable model is already installed in Ollama, it uses that one. You can choose another model in the settings at any time.',
    low: 'No graphics card of its own, or less than 11 GB of video memory', mid: '11 GB of video memory or more', high: '20 GB of video memory or more', chat: 'chat', image: 'images', search: 'Search, on every computer', byLang: 'depends on the language of the app' },
  de: { h4: 'Welches KI-Modell StarkLLM nutzt', p: 'Beim ersten Start prüft StarkLLM Ihren Computer und lädt das passende Chatmodell und ein kleines Modell für die Suche. Das unten genannte Bildmodell wird einmalig geladen, wenn ein Scan oder Bild zu wenig lesbaren Text hat. Wollen Sie nach einem Bild fragen, das Sie in den Chat einfügen, installieren Sie es in der Modellliste, wenn StarkLLM Sie darum bittet. Ist in Ollama schon ein passendes Modell installiert, nutzt es dieses. Ein anderes Modell können Sie jederzeit in den Einstellungen wählen.',
    low: 'Keine eigene Grafikkarte oder weniger als 11 GB Grafikspeicher', mid: '11 GB Grafikspeicher oder mehr', high: '20 GB Grafikspeicher oder mehr', chat: 'Chat', image: 'Bilder', search: 'Suche, auf jedem Computer', byLang: 'je nach Sprache der App' },
  es: { h4: 'Qué modelo de IA usa StarkLLM', p: 'En el primer inicio, StarkLLM examina su ordenador y descarga el modelo de chat adecuado y un modelo pequeño para la búsqueda. El modelo de imágenes indicado abajo se descarga una vez, cuando un escaneo o una imagen tiene poco texto legible. Para preguntar por una imagen que pega en el chat, instálelo desde la lista de modelos si StarkLLM se lo pide. Si en Ollama ya hay un modelo adecuado, usa ese. Puede elegir otro modelo en los ajustes cuando quiera.',
    low: 'Sin tarjeta gráfica propia o con menos de 11 GB de memoria de vídeo', mid: '11 GB de memoria de vídeo o más', high: '20 GB de memoria de vídeo o más', chat: 'chat', image: 'imágenes', search: 'Búsqueda, en todos los ordenadores', byLang: 'según el idioma de la app' },
  pt: { h4: 'Qual modelo de IA o StarkLLM usa', p: 'Na primeira abertura, o StarkLLM examina o seu computador e baixa o modelo de chat adequado e um modelo pequeno para a busca. O modelo de imagens indicado abaixo é baixado uma vez, quando um documento digitalizado ou uma imagem tem pouco texto legível. Para perguntar sobre uma imagem colada no chat, instale-o pela lista de modelos quando o StarkLLM pedir. Se já houver no Ollama um modelo adequado, ele usa esse. Você pode escolher outro modelo nas configurações quando quiser.',
    low: 'Sem placa de vídeo própria ou com menos de 11 GB de memória de vídeo', mid: '11 GB de memória de vídeo ou mais', high: '20 GB de memória de vídeo ou mais', chat: 'chat', image: 'imagens', search: 'Busca, em todos os computadores', byLang: 'conforme o idioma do app' },
  fr: { h4: 'Quel modèle d’IA StarkLLM utilise', p: 'Au premier démarrage, StarkLLM examine votre ordinateur et télécharge le modèle de discussion qui lui convient et un petit modèle pour la recherche. Le modèle d’images indiqué ci-dessous est téléchargé une fois, quand un scan ou une image contient trop peu de texte lisible. Pour poser une question sur une image collée dans la discussion, installez-le depuis la liste des modèles si StarkLLM vous le demande. Si un modèle adapté est déjà installé dans Ollama, il l’utilise. Vous pouvez choisir un autre modèle à tout moment dans les paramètres.',
    low: 'Pas de carte graphique dédiée, ou moins de 11 Go de mémoire vidéo', mid: '11 Go de mémoire vidéo ou plus', high: '20 Go de mémoire vidéo ou plus', chat: 'discussion', image: 'images', search: 'Recherche, sur tous les ordinateurs', byLang: 'selon la langue de l’app' },
  it: { h4: 'Quale modello di IA usa StarkLLM', p: 'Al primo avvio StarkLLM esamina il computer e scarica il modello di chat adatto e un piccolo modello per la ricerca. Il modello per le immagini indicato sotto viene scaricato una volta, quando una scansione o un’immagine contiene troppo poco testo leggibile. Per fare domande su un’immagine incollata nella chat, lo installi dall’elenco dei modelli se StarkLLM glielo chiede. Se in Ollama è già installato un modello adatto, usa quello. Può scegliere un altro modello nelle impostazioni in qualsiasi momento.',
    low: 'Nessuna scheda grafica dedicata o meno di 11 GB di memoria video', mid: '11 GB di memoria video o più', high: '20 GB di memoria video o più', chat: 'chat', image: 'immagini', search: 'Ricerca, su ogni computer', byLang: 'secondo la lingua dell’app' },
  tr: { h4: 'StarkLLM hangi yapay zekâ modelini kullanır', p: 'StarkLLM ilk açılışta bilgisayarınıza bakar ve ona uyan sohbet modelini ve arama için küçük bir modeli indirir. Aşağıda belirtilen görsel modeli, bir taramada veya görselde okunabilir metin çok az olduğunda bir kez indirilir. Sohbete yapıştırdığınız bir görsel hakkında soru sormak için, StarkLLM isterse onu model listesinden kurun. Ollama’da uygun bir model zaten kuruluysa onu kullanır. Ayarlardan istediğiniz zaman başka bir model seçebilirsiniz.',
    low: 'Ayrı ekran kartı yok veya 11 GB’tan az video belleği', mid: '11 GB veya daha fazla video belleği', high: '20 GB veya daha fazla video belleği', chat: 'sohbet', image: 'görseller', search: 'Arama, her bilgisayarda', byLang: 'uygulamanın diline göre' },
  zh: { h4: 'StarkLLM 使用哪个 AI 模型', p: '首次启动时，StarkLLM 会检查您的电脑，下载适合它的聊天模型和一个用于搜索的小模型。下面列出的图像模型会在扫描件或图片中可读文字太少时下载一次。若要就粘贴到聊天中的图片提问，请在 StarkLLM 提示时从模型列表中安装它。如果 Ollama 中已经装有合适的模型，就使用该模型。您随时可以在设置中选择其他模型。',
    low: '没有独立显卡，或显存少于 11 GB', mid: '显存 11 GB 或以上', high: '显存 20 GB 或以上', chat: '聊天', image: '图像', search: '搜索（所有电脑）', byLang: '取决于应用的语言' },
  ja: { h4: 'StarkLLMが使うAIモデル', p: '初回起動時にStarkLLMはパソコンを調べ、そのパソコンに合ったチャットモデルと検索用の小さなモデルをダウンロードします。下に示す画像モデルは、スキャンや画像に読み取れる文字が少なすぎるときに一度だけダウンロードされます。チャットに貼り付けた画像について質問するには、StarkLLMに求められたらモデル一覧からインストールしてください。Ollamaに適したモデルがすでにあれば、それを使います。設定でいつでも別のモデルを選べます。',
    low: '専用のグラフィックスカードがない、またはビデオメモリが11 GB未満', mid: 'ビデオメモリ11 GB以上', high: 'ビデオメモリ20 GB以上', chat: 'チャット', image: '画像', search: '検索（すべてのパソコン）', byLang: 'アプリの言語によって異なります' },
  fa: { h4: 'StarkLLM از کدام مدل هوش مصنوعی استفاده می‌کند', p: 'در اولین اجرا، StarkLLM مشخصات رایانه شما را بررسی می‌کند و متناسب با آن، یک مدل گفت‌وگو و یک مدل کوچک برای جست‌وجو دانلود می‌کند. مدل تصویری نیز در صورت نیاز، یعنی زمانی که اسکن یا تصویر متن خوانای کافی نداشته باشد، یک‌بار دانلود می‌شود. برای پرسش دربارهٔ تصاویری که در گفت‌وگو قرار می‌دهید، می‌توانید در صورت درخواست برنامه، مدل مربوط را از فهرست مدل‌ها نصب کنید. اگر از قبل مدل سازگاری در Ollama نصب کرده باشید، StarkLLM از همان استفاده می‌کند. همچنین هر زمان بخواهید، می‌توانید از بخش تنظیمات مدل دیگری را انتخاب کنید.',
    low: 'بدون کارت گرافیک جداگانه یا با کمتر از ۱۱ گیگابایت حافظهٔ گرافیکی', mid: '۱۱ گیگابایت حافظهٔ گرافیکی یا بیشتر', high: '۲۰ گیگابایت حافظهٔ گرافیکی یا بیشتر', chat: 'گفت‌وگو', image: 'تصویر', search: 'جست‌وجو، روی همهٔ رایانه‌ها', byLang: 'بسته به زبان برنامه' },
  ar: { h4: 'أيّ نموذج ذكاء اصطناعي يستخدم StarkLLM', p: 'عند التشغيل الأول يفحص StarkLLM حاسوبك ويُنزّل نموذج المحادثة المناسب له ونموذجًا صغيرًا للبحث. أما نموذج الصور المذكور أدناه فيُنزَّل مرة واحدة، عندما يكون في صورة أو مستند ممسوح ضوئيًا نص مقروء قليل جدًا. ولكي تسأل عن صورة تلصقها في المحادثة، ثبّته من قائمة النماذج إذا طلب StarkLLM ذلك. وإذا كان في Ollama نموذج مناسب مثبّت مسبقًا، فإنه يستخدمه. يمكنك اختيار نموذج آخر من الإعدادات في أي وقت.',
    low: 'بلا بطاقة رسومات مستقلة، أو بذاكرة رسومات أقل من 11 غيغابايت', mid: 'ذاكرة رسومات 11 غيغابايت أو أكثر', high: 'ذاكرة رسومات 20 غيغابايت أو أكثر', chat: 'المحادثة', image: 'الصور', search: 'البحث، على كل حاسوب', byLang: 'بحسب لغة التطبيق' },
  uk: { h4: 'Яку модель ШІ використовує StarkLLM', p: 'Під час першого запуску StarkLLM перевіряє ваш комп’ютер і завантажує модель для чату, яка йому підходить, а також малу модель для пошуку. Зазначена нижче модель для зображень завантажується один раз, коли на скані чи зображенні замало тексту, який можна прочитати. Щоб запитати про зображення, яке ви вставили в чат, установіть її зі списку моделей, якщо StarkLLM про це попросить. Якщо в Ollama вже встановлено відповідну модель, StarkLLM використовує її. Ви можете будь-коли вибрати іншу модель у налаштуваннях.',
    low: 'Немає власної відеокарти або відеопам’яті менше ніж 11 ГБ', mid: '11 ГБ відеопам’яті або більше', high: '20 ГБ відеопам’яті або більше', chat: 'чат', image: 'зображення', search: 'Пошук, на кожному комп’ютері', byLang: 'залежить від мови застосунку' },
};

const esc = (s: string) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const code = (s: string) => `<bdi dir="ltr"><code>${s}</code></bdi>`;
/** the HTML of manual §6 in one language */
export function manualModelsHtml(lang: Lang): string {
  const t = texts[lang] ?? texts.en;
  const colon = lang === 'zh' || lang === 'ja' ? '：' : lang === 'fr' ? ' : ' : ': ';
  const sep = lang === 'zh' ? '，' : lang === 'ja' ? '、' : lang === 'fa' || lang === 'ar' ? '، ' : ', ';
  const row = (label: string, i: number) => `<li><strong>${esc(label)}</strong>${colon}${esc(t.chat)} ${TIERS[i].chat.split(' / ').map(code).join(' / ')}${TIERS[i].chat.includes(' / ') ? (colon === '：' ? `（${esc(t.byLang)}）` : ` (${esc(t.byLang)})`) : ''}${sep}${esc(t.image)} ${code(TIERS[i].image)}</li>`;
  return `<div class="alert info">
                    <h4>${esc(t.h4)}</h4>
                    <p>${esc(t.p)}</p>
                </div>
                <ul>
                    ${row(t.low, 0)}
                    ${row(t.mid, 1)}
                    ${row(t.high, 2)}
                    <li><strong>${esc(t.search)}</strong>${colon}${code(SEARCH_MODEL)}</li>
                </ul>`;
}
