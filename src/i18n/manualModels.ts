// Manual §6 "Recommended models": the models StarkLLM 2.8 really chooses at the first start, by hardware
// (app repo, main: backend/app/core/model_tiers.json, read by desktop/engine.js; search model: DEFAULT_EMBEDDING_MODEL).
// The manual HTML holds {{MODELS}}; LocalizedPage.astro fills it in. Change TIERS when model_tiers.json changes.
import type { Lang } from './ui';

export const TIERS = [
  { gpu: 0, chat: 'qwen3:4b', image: 'gemma3:4b' },
  { gpu: 11, chat: 'qwen3:8b', image: 'qwen2.5vl:7b' },
  { gpu: 20, chat: 'qwen3:14b', image: 'gemma3:12b' },
];
export const SEARCH_MODEL = 'nomic-embed-text';

type T = { h4: string; p: string; low: string; mid: string; high: string; chat: string; image: string; search: string };
const texts: Record<Lang, T> = {
  en: { h4: 'Which AI model StarkLLM uses', p: 'At the first start StarkLLM looks at your PC and downloads the chat model that fits it, plus a small model for the search. The image model that fits is downloaded the first time you ask about an image. If a suitable model is already installed in Ollama, it uses that one. You can choose another model in the settings at any time.',
    low: 'No graphics card of its own, or less than 11 GB of video memory', mid: '11 GB of video memory or more', high: '20 GB of video memory or more', chat: 'chat', image: 'images', search: 'Search, on every PC' },
  de: { h4: 'Welches KI-Modell StarkLLM nutzt', p: 'Beim ersten Start prüft StarkLLM Ihren PC und lädt das passende Chatmodell und ein kleines Modell für die Suche. Das passende Bildmodell lädt es, wenn Sie zum ersten Mal nach einem Bild fragen. Ist in Ollama schon ein passendes Modell installiert, nutzt es dieses. Ein anderes Modell können Sie jederzeit in den Einstellungen wählen.',
    low: 'Keine eigene Grafikkarte oder weniger als 11 GB Grafikspeicher', mid: '11 GB Grafikspeicher oder mehr', high: '20 GB Grafikspeicher oder mehr', chat: 'Chat', image: 'Bilder', search: 'Suche, auf jedem PC' },
  es: { h4: 'Qué modelo de IA usa StarkLLM', p: 'En el primer inicio, StarkLLM examina su PC y descarga el modelo de chat adecuado y un modelo pequeño para la búsqueda. El modelo de imágenes adecuado se descarga la primera vez que pregunta por una imagen. Si en Ollama ya hay un modelo adecuado, usa ese. Puede elegir otro modelo en los ajustes cuando quiera.',
    low: 'Sin tarjeta gráfica propia o con menos de 11 GB de memoria de vídeo', mid: '11 GB de memoria de vídeo o más', high: '20 GB de memoria de vídeo o más', chat: 'chat', image: 'imágenes', search: 'Búsqueda, en todos los PC' },
  fr: { h4: 'Quel modèle d’IA StarkLLM utilise', p: 'Au premier démarrage, StarkLLM examine votre PC et télécharge le modèle de discussion qui lui convient et un petit modèle pour la recherche. Le modèle d’images adapté est téléchargé la première fois que vous posez une question sur une image. Si un modèle adapté est déjà installé dans Ollama, il l’utilise. Vous pouvez choisir un autre modèle à tout moment dans les paramètres.',
    low: 'Pas de carte graphique dédiée, ou moins de 11 Go de mémoire vidéo', mid: '11 Go de mémoire vidéo ou plus', high: '20 Go de mémoire vidéo ou plus', chat: 'discussion', image: 'images', search: 'Recherche, sur tous les PC' },
  it: { h4: 'Quale modello di IA usa StarkLLM', p: 'Al primo avvio StarkLLM esamina il PC e scarica il modello di chat adatto e un piccolo modello per la ricerca. Il modello per le immagini adatto viene scaricato la prima volta che fa una domanda su un’immagine. Se in Ollama è già installato un modello adatto, usa quello. Può scegliere un altro modello nelle impostazioni in qualsiasi momento.',
    low: 'Nessuna scheda grafica dedicata o meno di 11 GB di memoria video', mid: '11 GB di memoria video o più', high: '20 GB di memoria video o più', chat: 'chat', image: 'immagini', search: 'Ricerca, su ogni PC' },
  tr: { h4: 'StarkLLM hangi yapay zekâ modelini kullanır', p: 'StarkLLM ilk açılışta bilgisayarınıza bakar ve ona uyan sohbet modelini ve arama için küçük bir modeli indirir. Uygun görsel modeli, bir görsel hakkında ilk kez soru sorduğunuzda indirilir. Ollama’da uygun bir model zaten kuruluysa onu kullanır. Ayarlardan istediğiniz zaman başka bir model seçebilirsiniz.',
    low: 'Ayrı ekran kartı yok veya 11 GB’tan az video belleği', mid: '11 GB veya daha fazla video belleği', high: '20 GB veya daha fazla video belleği', chat: 'sohbet', image: 'görseller', search: 'Arama, her bilgisayarda' },
  zh: { h4: 'StarkLLM 使用哪个 AI 模型', p: '首次启动时，StarkLLM 会检查您的电脑，下载适合它的聊天模型和一个用于搜索的小模型。适合的图像模型会在您第一次就图片提问时下载。如果 Ollama 中已经装有合适的模型，就使用该模型。您随时可以在设置中选择其他模型。',
    low: '没有独立显卡，或显存少于 11 GB', mid: '显存 11 GB 或以上', high: '显存 20 GB 或以上', chat: '聊天', image: '图像', search: '搜索（所有电脑）' },
  ja: { h4: 'StarkLLMが使うAIモデル', p: '初回起動時にStarkLLMはPCを調べ、そのPCに合ったチャットモデルと検索用の小さなモデルをダウンロードします。合った画像モデルは、初めて画像について質問したときにダウンロードされます。Ollamaに適したモデルがすでにあれば、それを使います。設定でいつでも別のモデルを選べます。',
    low: '専用のグラフィックカードがない、またはビデオメモリが11 GB未満', mid: 'ビデオメモリ11 GB以上', high: 'ビデオメモリ20 GB以上', chat: 'チャット', image: '画像', search: '検索（すべてのPC）' },
  fa: { h4: 'StarkLLM از کدام مدل هوش مصنوعی استفاده می‌کند', p: 'StarkLLM در اولین اجرا رایانهٔ شما را بررسی می‌کند و مدل گفت‌وگوی مناسب آن و یک مدل کوچک برای جست‌وجو را دانلود می‌کند. مدل تصویری مناسب نخستین باری دانلود می‌شود که دربارهٔ یک تصویر بپرسید. اگر مدل مناسبی از قبل در Ollama نصب باشد، از همان استفاده می‌کند. هر زمان بخواهید می‌توانید در تنظیمات مدل دیگری انتخاب کنید.',
    low: 'بدون کارت گرافیک جداگانه یا با کمتر از ۱۱ گیگابایت حافظهٔ گرافیکی', mid: '۱۱ گیگابایت حافظهٔ گرافیکی یا بیشتر', high: '۲۰ گیگابایت حافظهٔ گرافیکی یا بیشتر', chat: 'گفت‌وگو', image: 'تصویر', search: 'جست‌وجو، روی همهٔ رایانه‌ها' },
  ar: { h4: 'أيّ نموذج ذكاء اصطناعي يستخدم StarkLLM', p: 'عند التشغيل الأول يفحص StarkLLM حاسوبك ويُنزّل نموذج المحادثة المناسب له ونموذجًا صغيرًا للبحث. أما نموذج الصور المناسب فيُنزَّل عند أول سؤال عن صورة. وإذا كان في Ollama نموذج مناسب مثبّت مسبقًا، فإنه يستخدمه. يمكنك اختيار نموذج آخر من الإعدادات في أي وقت.',
    low: 'بلا بطاقة رسومات مستقلة، أو بذاكرة رسومات أقل من 11 غيغابايت', mid: 'ذاكرة رسومات 11 غيغابايت أو أكثر', high: 'ذاكرة رسومات 20 غيغابايت أو أكثر', chat: 'المحادثة', image: 'الصور', search: 'البحث، على كل حاسوب' },
};

const esc = (s: string) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const code = (s: string) => `<bdi dir="ltr"><code>${s}</code></bdi>`;
/** the HTML of manual §6 in one language */
export function manualModelsHtml(lang: Lang): string {
  const t = texts[lang] ?? texts.en;
  const colon = lang === 'zh' || lang === 'ja' ? '：' : lang === 'fr' ? ' : ' : ': ';
  const sep = lang === 'zh' || lang === 'ja' ? '，' : lang === 'fa' || lang === 'ar' ? '، ' : ', ';
  const row = (label: string, i: number) => `<li><strong>${esc(label)}</strong>${colon}${esc(t.chat)} ${code(TIERS[i].chat)}${sep}${esc(t.image)} ${code(TIERS[i].image)}</li>`;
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
