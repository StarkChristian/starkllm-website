// Manual §4 "Required hardware": what a PC needs, in step with the model choice of the app
// (app repo, main: backend/app/core/model_tiers.json; sizes from RECOMMENDED_MODELS in llm_service.py).
// The manual HTML holds {{HARDWARE}}; LocalizedPage.astro fills it in. The models themselves are in manualModels.ts (§6).
import type { Lang } from './ui';

type T = { h4: string; p: string; items: [string, string][] };
const texts: Record<Lang, T> = {
  en: { h4: 'What your computer needs', p: 'How fast and how well the AI answers depends on your computer. A graphics card with its own memory makes answers much faster. StarkLLM looks at the computer at the first start and picks the AI model to match it (section 6).',
    items: [
      ['Every PC', 'Windows 10 or 11 (64-bit), at least 8 GB of RAM (16 GB recommended). Without a graphics card of its own, the AI runs on the processor: it works, but answers come more slowly.'],
      ['Graphics card with 6 to 10 GB of its own memory', 'For example an NVIDIA RTX 3060 8 GB or RTX 4060: the same small model, but much faster answers.'],
      ['11 GB of video memory or more', 'For example an RTX 3060 12 GB or RTX 4070: a larger chat model with better answers.'],
      ['20 GB of video memory or more', 'For example an RTX 3090 or RTX 4090: the largest chat model, best for web tasks and the terminal.'],
      ['Disk', 'At least 15 GB free. The models of the first start take about 3 to 10 GB, depending on the computer; the image model follows when a scan or picture has too little readable text (about 3 to 8 GB). Plan 30 to 50 GB if you want to keep several larger models.'],
    ] },
  de: { h4: 'Was Ihr Computer braucht', p: 'Wie schnell und wie gut die KI antwortet, hängt von Ihrem Computer ab. Eine Grafikkarte mit eigenem Speicher macht Antworten deutlich schneller. StarkLLM prüft den Computer beim ersten Start und wählt das passende KI-Modell (Abschnitt 6).',
    items: [
      ['Jeder PC', 'Windows 10 oder 11 (64 Bit), mindestens 8 GB RAM (empfohlen 16 GB). Ohne eigene Grafikkarte rechnet die KI auf dem Hauptprozessor: Das funktioniert, die Antworten kommen aber langsamer.'],
      ['Grafikkarte mit 6 bis 10 GB eigenem Speicher', 'Zum Beispiel NVIDIA RTX 3060 8 GB oder RTX 4060: dasselbe kleine Modell, aber deutlich schnellere Antworten.'],
      ['11 GB Grafikspeicher oder mehr', 'Zum Beispiel RTX 3060 12 GB oder RTX 4070: ein größeres Chatmodell mit besseren Antworten.'],
      ['20 GB Grafikspeicher oder mehr', 'Zum Beispiel RTX 3090 oder RTX 4090: das größte Chatmodell, am besten für Web-Aufgaben und das Terminal.'],
      ['Speicherplatz', 'Mindestens 15 GB frei. Die Modelle des ersten Starts belegen je nach Computer etwa 3 bis 10 GB; das Bildmodell kommt dazu, wenn ein Scan oder Bild zu wenig lesbaren Text hat (etwa 3 bis 8 GB). Planen Sie 30 bis 50 GB ein, wenn Sie mehrere größere Modelle behalten möchten.'],
    ] },
  es: { h4: 'Lo que necesita su ordenador', p: 'La rapidez y la calidad de las respuestas dependen de su ordenador. Una tarjeta gráfica con memoria propia acelera mucho las respuestas. En el primer inicio, StarkLLM examina el ordenador y elige el modelo de IA adecuado (sección 6).',
    items: [
      ['Cualquier PC', 'Windows 10 u 11 (64 bits), al menos 8 GB de RAM (16 GB recomendados). Sin tarjeta gráfica propia, la IA se ejecuta en el procesador: funciona, pero las respuestas tardan más.'],
      ['Tarjeta gráfica con entre 6 y 10 GB de memoria de vídeo', 'Por ejemplo, una NVIDIA RTX 3060 de 8 GB o una RTX 4060: el mismo modelo pequeño, pero respuestas mucho más rápidas.'],
      ['11 GB de memoria de vídeo o más', 'Por ejemplo, una RTX 3060 de 12 GB o una RTX 4070: un modelo de chat más grande, con mejores respuestas.'],
      ['20 GB de memoria de vídeo o más', 'Por ejemplo, una RTX 3090 o una RTX 4090: el modelo de chat más grande, el mejor para tareas web y el terminal.'],
      ['Disco', 'Al menos 15 GB libres. Los modelos del primer inicio ocupan entre 3 y 10 GB, según el ordenador; el modelo de imágenes llega cuando un escaneo o una imagen tiene poco texto legible (entre 3 y 8 GB). Calcule de 30 a 50 GB si quiere conservar varios modelos grandes.'],
    ] },
  fr: { h4: 'Ce dont votre ordinateur a besoin', p: 'La rapidité et la qualité des réponses dépendent de votre ordinateur. Une carte graphique dotée de sa propre mémoire rend les réponses bien plus rapides. Au premier démarrage, StarkLLM examine l’ordinateur et choisit le modèle d’IA adapté (section 6).',
    items: [
      ['Tout PC', 'Windows 10 ou 11 (64 bits), au moins 8 Go de RAM (16 Go recommandés). Sans carte graphique dédiée, l’IA tourne sur le processeur : cela fonctionne, mais les réponses arrivent plus lentement.'],
      ['Carte graphique avec 6 à 10 Go de mémoire vidéo', 'Par exemple une NVIDIA RTX 3060 8 Go ou une RTX 4060 : le même petit modèle, mais des réponses bien plus rapides.'],
      ['11 Go de mémoire vidéo ou plus', 'Par exemple une RTX 3060 12 Go ou une RTX 4070 : un modèle de discussion plus grand, aux meilleures réponses.'],
      ['20 Go de mémoire vidéo ou plus', 'Par exemple une RTX 3090 ou une RTX 4090 : le plus grand modèle de discussion, le meilleur pour les tâches web et le terminal.'],
      ['Disque', 'Au moins 15 Go libres. Les modèles du premier démarrage occupent environ 3 à 10 Go selon l’ordinateur ; le modèle d’images arrive quand un scan ou une image contient trop peu de texte lisible (environ 3 à 8 Go). Prévoyez 30 à 50 Go si vous voulez garder plusieurs grands modèles.'],
    ] },
  pt: { h4: 'O que o seu computador precisa ter', p: 'A rapidez e a qualidade das respostas dependem do seu computador. Uma placa de vídeo com memória própria deixa as respostas muito mais rápidas. Na primeira abertura, o StarkLLM examina o computador e escolhe o modelo de IA adequado (seção 6).',
    items: [
      ['Qualquer PC', 'Windows 10 ou 11 (64 bits), pelo menos 8 GB de RAM (16 GB recomendados). Sem placa de vídeo própria, a IA roda no processador: funciona, mas as respostas demoram mais.'],
      ['Placa de vídeo com 6 a 10 GB de memória de vídeo', 'Por exemplo, uma NVIDIA RTX 3060 de 8 GB ou uma RTX 4060: o mesmo modelo pequeno, mas com respostas muito mais rápidas.'],
      ['11 GB de memória de vídeo ou mais', 'Por exemplo, uma RTX 3060 de 12 GB ou uma RTX 4070: um modelo de chat maior, com respostas melhores.'],
      ['20 GB de memória de vídeo ou mais', 'Por exemplo, uma RTX 3090 ou uma RTX 4090: o maior modelo de chat, o melhor para tarefas na web e para o terminal.'],
      ['Espaço em disco', 'Pelo menos 15 GB livres. Os modelos da primeira abertura ocupam de 3 a 10 GB, conforme o computador; o modelo de imagens vem depois, quando um documento digitalizado ou uma imagem tem pouco texto legível (de 3 a 8 GB). Reserve de 30 a 50 GB se quiser manter vários modelos grandes.'],
    ] },
  it: { h4: 'Che cosa serve al computer', p: 'La velocità e la qualità delle risposte dipendono dal computer. Una scheda grafica con memoria propria rende le risposte molto più veloci. Al primo avvio StarkLLM esamina il computer e sceglie il modello di IA adatto (sezione 6).',
    items: [
      ['Ogni PC', 'Windows 10 o 11 (64 bit), almeno 8 GB di RAM (consigliati 16 GB). Senza una scheda grafica dedicata l’IA lavora sul processore: funziona, ma le risposte arrivano più lentamente.'],
      ['Scheda grafica con 6-10 GB di memoria video', 'Per esempio una NVIDIA RTX 3060 da 8 GB o una RTX 4060: lo stesso modello piccolo, ma risposte molto più veloci.'],
      ['11 GB di memoria video o più', 'Per esempio una RTX 3060 da 12 GB o una RTX 4070: un modello di chat più grande, con risposte migliori.'],
      ['20 GB di memoria video o più', 'Per esempio una RTX 3090 o una RTX 4090: il modello di chat più grande, il migliore per le attività web e il terminale.'],
      ['Disco', 'Almeno 15 GB liberi. I modelli del primo avvio occupano da circa 3 a 10 GB, a seconda del computer; il modello per le immagini arriva quando una scansione o un’immagine contiene troppo poco testo leggibile (da circa 3 a 8 GB). Calcoli da 30 a 50 GB se vuole tenere più modelli grandi.'],
    ] },
  tr: { h4: 'Bilgisayarınızın ihtiyaçları', p: 'Yapay zekânın ne kadar hızlı ve iyi yanıt verdiği bilgisayarınıza bağlıdır. Kendi belleği olan bir ekran kartı yanıtları çok hızlandırır. StarkLLM ilk açılışta bilgisayara bakar ve ona uyan yapay zekâ modelini seçer (bölüm 6).',
    items: [
      ['Her bilgisayar', 'Windows 10 veya 11 (64 bit), en az 8 GB RAM (16 GB önerilir). Ayrı bir ekran kartı yoksa yapay zekâ işlemcide çalışır: çalışır, ama yanıtlar daha yavaş gelir.'],
      ['6 ile 10 GB arası kendi belleği olan ekran kartı', 'Örneğin NVIDIA RTX 3060 8 GB veya RTX 4060: aynı küçük model, ama çok daha hızlı yanıtlar.'],
      ['11 GB veya daha fazla video belleği', 'Örneğin RTX 3060 12 GB veya RTX 4070: daha iyi yanıtlar veren daha büyük bir sohbet modeli.'],
      ['20 GB veya daha fazla video belleği', 'Örneğin RTX 3090 veya RTX 4090: en büyük sohbet modeli, web görevleri ve terminal için en iyisi.'],
      ['Disk', 'En az 15 GB boş alan. İlk açılışın modelleri bilgisayara göre yaklaşık 3 ile 10 GB tutar; görsel modeli, bir taramada veya görselde okunabilir metin çok az olduğunda gelir (yaklaşık 3 ile 8 GB). Birkaç büyük modeli saklamak istiyorsanız 30 ile 50 GB ayırın.'],
    ] },
  zh: { h4: '您的电脑需要什么', p: 'AI 回答的速度和质量取决于您的电脑。带独立显存的显卡能让回答快得多。StarkLLM 会在首次启动时检查电脑，并选择适合的 AI 模型（第 6 节）。',
    items: [
      ['所有电脑', 'Windows 10 或 11（64 位），内存至少 8 GB（推荐 16 GB）。没有独立显卡时，AI 在处理器上运行：可以使用，但回答较慢。'],
      ['显存 6 到 10 GB 的显卡', '例如 NVIDIA RTX 3060 8 GB 或 RTX 4060：同样的小模型，但回答快得多。'],
      ['显存 11 GB 或以上', '例如 RTX 3060 12 GB 或 RTX 4070：更大的聊天模型，回答更好。'],
      ['显存 20 GB 或以上', '例如 RTX 3090 或 RTX 4090：最大的聊天模型，最适合网页任务和终端。'],
      ['磁盘', '至少 15 GB 可用空间。首次启动的模型根据电脑约占 3 到 10 GB；图像模型在扫描件或图片中可读文字太少时下载（约 3 到 8 GB）。如果想保留多个大模型，请预留 30 到 50 GB。'],
    ] },
  ja: { h4: 'パソコンに必要なもの', p: 'AIの回答の速さと質はパソコンによって決まります。専用メモリを持つグラフィックスカードがあると、回答がずっと速くなります。StarkLLMは初回起動時にパソコンを調べ、合ったAIモデルを選びます（第6節）。',
    items: [
      ['すべてのPC', 'Windows 10または11（64ビット）、メモリ8 GB以上（推奨16 GB）。専用のグラフィックスカードがない場合、AIはプロセッサーで動きます。使えますが、回答は遅くなります。'],
      ['専用メモリ6〜10 GBのグラフィックスカード', '例：NVIDIA RTX 3060 8 GBやRTX 4060。同じ小さなモデルですが、回答はずっと速くなります。'],
      ['ビデオメモリ11 GB以上', '例：RTX 3060 12 GBやRTX 4070。より大きなチャットモデルで、回答がよくなります。'],
      ['ビデオメモリ20 GB以上', '例：RTX 3090やRTX 4090。最大のチャットモデルで、ウェブタスクやターミナルに最適です。'],
      ['ディスク', '空き容量15 GB以上。初回起動のモデルはパソコンに応じて約3〜10 GB、画像モデルは、スキャンや画像に読み取れる文字が少なすぎるときに追加されます（約3〜8 GB）。大きなモデルを複数残したい場合は30〜50 GBを見込んでください。'],
    ] },
  fa: { h4: 'رایانه شما به چه نیاز دارد', p: 'سرعت و کیفیت پاسخ‌های هوش مصنوعی به رایانه شما بستگی دارد. کارت گرافیکی با حافظهٔ اختصاصی پاسخ‌ها را بسیار سریع‌تر می‌کند. StarkLLM در اولین اجرا رایانه را بررسی می‌کند و مدل هوش مصنوعی مناسب آن را انتخاب می‌کند (بخش ۶).',
    items: [
      ['همهٔ رایانه‌ها', 'ویندوز ۱۰ یا ۱۱ (۶۴ بیتی) و حداقل ۸ گیگابایت RAM؛ البته ۱۶ گیگابایت توصیه می‌شود. بدون کارت گرافیک مجزا، هوش مصنوعی روی پردازنده اجرا می‌شود، اما سرعت پاسخ‌گویی کمتر خواهد بود.'],
      ['۶ تا ۱۰ گیگابایت حافظهٔ گرافیکی', 'مانند <bdi>NVIDIA RTX 3060 8GB</bdi> یا <bdi>RTX 4060</bdi>؛ امکان اجرای مدل‌های کوچک با سرعت پاسخ‌گویی بالاتر فراهم است.'],
      ['۱۱ گیگابایت یا بیشتر', 'مانند <bdi>RTX 3060 12GB</bdi> یا <bdi>RTX 4070</bdi>؛ مناسب اجرای مدل‌های گفت‌وگوی بزرگ‌تر با پاسخ‌های بهتر.'],
      ['۲۰ گیگابایت یا بیشتر', 'مانند <bdi>RTX 3090</bdi> یا <bdi>RTX 4090</bdi>؛ مناسب اجرای بزرگ‌ترین مدل‌های گفت‌وگو و انجام کارهای وب و ترمینال.'],
      ['فضای ذخیره‌سازی', 'حداقل ۱۵ گیگابایت فضای خالی نیاز است. مدل‌های اولیه بسته به رایانه حدود ۳ تا ۱۰ گیگابایت فضا می‌گیرند. مدل تصویری نیز در صورت نیاز به تشخیص متن از اسکن‌ها و تصاویر، حدود ۳ تا ۸ گیگابایت فضا اشغال می‌کند. برای نگهداری چند مدل بزرگ، بهتر است ۳۰ تا ۵۰ گیگابایت فضای خالی داشته باشید.'],
    ] },
  ar: { h4: 'ما يحتاج إليه حاسوبك', p: 'تتوقف سرعة إجابات الذكاء الاصطناعي وجودتها على حاسوبك. وبطاقة الرسومات ذات الذاكرة الخاصة تجعل الإجابات أسرع بكثير. يفحص StarkLLM الحاسوب عند التشغيل الأول ويختار نموذج الذكاء الاصطناعي المناسب له (القسم 6).',
    items: [
      ['كل حاسوب', 'Windows 10 أو 11 (64 بت)، وذاكرة RAM لا تقل عن 8 غيغابايت (يُنصح بـ 16 غيغابايت). من دون بطاقة رسومات مستقلة يعمل الذكاء الاصطناعي على المعالج: يعمل، لكن الإجابات تأتي أبطأ.'],
      ['بطاقة رسومات بذاكرة خاصة من 6 إلى 10 غيغابايت', 'مثل <bdi>NVIDIA RTX 3060 8 GB</bdi> أو <bdi>RTX 4060</bdi>: النموذج الصغير نفسه، لكن بإجابات أسرع بكثير.'],
      ['ذاكرة رسومات 11 غيغابايت أو أكثر', 'مثل <bdi>RTX 3060 12 GB</bdi> أو <bdi>RTX 4070</bdi>: نموذج محادثة أكبر بإجابات أفضل.'],
      ['ذاكرة رسومات 20 غيغابايت أو أكثر', 'مثل <bdi>RTX 3090</bdi> أو <bdi>RTX 4090</bdi>: أكبر نموذج محادثة، والأفضل لمهام الويب والطرفية.'],
      ['القرص', '15 غيغابايت حرة على الأقل. تشغل نماذج التشغيل الأول نحو 3 إلى 10 غيغابايت بحسب الحاسوب، ويأتي نموذج الصور عندما يكون في صورة أو مستند ممسوح ضوئيًا نص مقروء قليل جدًا (نحو 3 إلى 8 غيغابايت). خصّص 30 إلى 50 غيغابايت إن أردت الاحتفاظ بعدة نماذج كبيرة.'],
    ] },
  uk: { h4: 'Що потрібно вашому комп’ютеру', p: 'Як швидко й наскільки добре відповідає ШІ, залежить від вашого комп’ютера. Відеокарта з власною пам’яттю робить відповіді набагато швидшими. Під час першого запуску StarkLLM перевіряє комп’ютер і вибирає відповідну модель ШІ (розділ 6).',
    items: [
      ['Будь-який комп’ютер', 'Windows 10 або 11 (64-розрядна), щонайменше 8 ГБ оперативної пам’яті (рекомендовано 16 ГБ). Без власної відеокарти ШІ працює на процесорі: це працює, але відповіді з’являються повільніше.'],
      ['Відеокарта з власною пам’яттю від 6 до 10 ГБ', 'Наприклад, NVIDIA RTX 3060 8 ГБ або RTX 4060: та сама мала модель, але значно швидші відповіді.'],
      ['11 ГБ відеопам’яті або більше', 'Наприклад, RTX 3060 12 ГБ або RTX 4070: більша модель для чату з кращими відповідями.'],
      ['20 ГБ відеопам’яті або більше', 'Наприклад, RTX 3090 або RTX 4090: найбільша модель для чату, найкраща для веб-завдань і термінала.'],
      ['Диск', 'Щонайменше 15 ГБ вільного місця. Моделі першого запуску займають приблизно від 3 до 10 ГБ залежно від комп’ютера; модель для зображень додається, коли на скані чи зображенні замало тексту, який можна прочитати (приблизно від 3 до 8 ГБ). Передбачте від 30 до 50 ГБ, якщо хочете тримати кілька більших моделей.'],
    ] },
};

/** the HTML of manual §4 in one language (alert + list) */
export function manualHardwareHtml(lang: Lang): string {
  const t = texts[lang] ?? texts.en;
  const colon = lang === 'zh' || lang === 'ja' ? '：' : lang === 'fr' ? ' :' : ':';
  const sp = lang === 'zh' || lang === 'ja' ? '' : ' ';
  const li = t.items.map(([k, v]) => `<li><strong>${k}${colon}</strong>${sp}${v}</li>`).join('\n');
  return `<div class="alert warning"><h4>${t.h4}</h4><p>${t.p}</p></div>\n<ul>\n${li}\n</ul>`;
}
