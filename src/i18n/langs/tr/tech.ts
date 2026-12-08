// Türkçe özellik sayfaları (yapay zekâ destekli taslak, ana dili Türkçe olan biri tarafından gözden geçirilmeli).
// Menü ve düğme adları uygulamanın Türkçe arayüzündeki gibidir (frontend/src/i18n/tr.json, v2.6.0); uygulamanın İngilizce gösterdiği "Personal KB" İngilizce kalır.
const labels = { what: 'Nedir?', why: 'Neden önemli?', how: 'StarkLLM bunu nasıl yapar?', example: 'Örnek', limits: 'Bilmekte yarar var', more: 'Diğer özellikler', cta: 'StarkLLM’i indirin', manual: 'Kılavuzu okuyun' };

type L = typeof labels;
type Section = { h: string; p?: string; list?: string[] };
const s = (l: L, what: string, why: string, how: string | Section, example: string, limits?: string): Section[] => [
  { h: l.what, p: what },
  { h: l.why, p: why },
  typeof how === 'string' ? { h: l.how, p: how } : { h: l.how, ...how },
  { h: l.example, p: example },
  ...(limits ? [{ h: l.limits, p: limits }] : []),
];
const en = labels;

const pages = {
  'tech-rag': {
    title: 'Belgelerinizden yanıtlar (RAG) | StarkLLM', eyebrow: 'Erişimle zenginleştirilmiş üretim',
    h1: 'Belgelerinizden yanıtlar', lede: 'StarkLLM, yanıt vermeden önce dosyalarınızın ilgili pasajlarını okur ve bunların nerede olduğunu söyler.',
    shot: 'chat', shotAlt: 'StarkLLM, yerel bir PDF’ten bir soruyu kaynak göstererek yanıtlıyor (arayüz İngilizce)',
    sections: s(en,
      'Retrieval-augmented generation (RAG, erişimle zenginleştirilmiş üretim), modelin önce sorunuza uyan belge pasajlarını alması ve yanıtını bunlara dayandırması demektir.',
      'Bir dil modeli sözleşmeleriniz, raporlarınız veya notlarınız hakkında hiçbir şey bilmez. Pasajlarınız olmadan tahmin yürütür ve bir tahmin ikna edici görünebilir.',
      'Sorunuz çalışma alanında (ve açıksa Bilgi Tabanınızda) aranır. En iyi pasajlar yeniden sıralanır ve soruyla birlikte modele verilir. Her yanıt, kaynaklarını dosya adı ve sayfa veya bölümle listeler.',
      '“Yılmaz sözleşmesindeki ihbar süresi nedir?” diye sorarsınız. StarkLLM maddeyi PDF’te bulur, yanıtı ondan verir ve “Yılmaz sözleşmesi.pdf, sayfa 4” bilgisini gösterir.',
      'Model bir pasajı yine de yanlış okuyabilir. Önemli kararlar için alıntılanan sayfayı açın ve kontrol edin.'),
  },
  'tech-hybrid-search': {
    title: 'Hibrit arama | StarkLLM', eyebrow: 'Arama',
    h1: 'Hibrit arama', lede: 'Anlama göre ve tam sözcüklere göre aynı anda arama.',
    sections: s(en,
      'Hibrit arama, aynı anlama gelen pasajları bulan vektör aramasını, tam sözcükleri, adları ve sayıları bulan anahtar kelime aramasıyla (BM25) birleştirir.',
      'Bazı sorular anlama ihtiyaç duyar (“Bir zararı nasıl ele alırız?”), bazıları tam terime (“8492-B numaralı fatura”). Her yöntem tek başına ikisinden birini kaçırır.',
      'StarkLLM her iki aramayı yerel dizininiz üzerinde çalıştırır, sonuçları birleştirir ve dil modeli bunları görmeden önce küçük bir yerel modelle (TinyBERT çapraz kodlayıcı) yeniden sıralar.',
      '“NASA bütçesi” araması, “Ulusal Havacılık ve Uzay Dairesi için ayrılan kaynaklar” ifadesini içeren pasajı da, “NASA” adını tam olarak anan pasajı da bulur.'),
  },
  'tech-semantic-chunking': {
    title: 'Anlamsal parçalama | StarkLLM', eyebrow: 'Dizinleme',
    h1: 'Anlamsal parçalama', lede: 'Belgeler, belirli bir karakter sayısından sonra değil, anlamın değiştiği yerde bölünür.',
    sections: s(en,
      'Bir belge aranabilir hale gelmeden önce pasajlara (“chunk”, parça) bölünür. Her pasaj, dosyasıyla, sayfasıyla veya bölümüyle birlikte saklanır.',
      'Bir cümlenin veya maddenin ortasından kesilen pasaj anlamını yitirir ve arama bu durumda yarım yanıtlar döndürür.',
      'StarkLLM metni cümlelere ayırır ve konunun değiştiği yerde, gömme modeliyle ölçerek yeni bir pasaj başlatır. Bu mümkün değilse paragraflardan ve cümlelerden, küçük bir örtüşmeyle böler. Tablolar (CSV, Excel, Word tabloları) sütun adlarıyla birlikte satır satır tutulur.',
      'Bir sözleşme madde madde dizinlenir. “Sorumluluk” hakkında bir soru, iki yarım parça değil, sorumluluk maddesinin tamamını getirir.',
      'Bazı günlükler gibi noktalama işareti olmayan uzun dosyalar yine de büyük pasajlara dönüşebilir; bunların içindeki tek tek değerleri bulmak daha zordur.'),
  },
  'tech-knowledge-base': {
    title: 'Bilgi Tabanı | StarkLLM', eyebrow: 'Kütüphane',
    h1: 'Bilgi Tabanı (Knowledge Base)', lede: 'Bilgisayarınızda, her sohbetin arayabildiği bir klasör.',
    shot: 'kb', shotAlt: 'StarkLLM Bilgi Tabanı ve dizinlenmiş bir klasör (arayüz İngilizce)',
    sections: s(en,
      'Bilgi Tabanı, bilgisayarınızdaki bir klasördür (varsayılan olarak Belgeler klasörünüzdeki “StarkLLM Knowledge Base”); StarkLLM bu klasördeki dosyaları dizinler ve güncel tutar.',
      'Prosedürler, kılavuzlar veya notlar gibi başvuru materyallerine birçok projede ihtiyaç duyulur. Ortak bir kütüphane olmadan aynı dosyaları her çalışma alanına yüklemeniz gerekirdi.',
      'StarkLLM kayıtlı klasörleri her 30 saniyede bir denetler ve yeni ve değişen dosyaları dizinler; “Şimdi Eşitle” bunu hemen yapar. Sohbetteki Bilgi Tabanı anahtarı, bu dosyaların da aranıp aranmayacağını belirler. Buradan gelen kaynaklar, Bilgi Tabanı klasörünüzdeki dosyanın adını belirtir.',
      'Ekip el kitabınızı klasörde tutarsınız. Yeni bir projenin çalışma alanında, aynı soruda hem proje dosyalarını hem de el kitabını sorabilirsiniz.'),
  },
  'tech-workspaces': {
    title: 'Çalışma alanları | StarkLLM', eyebrow: 'Düzen',
    h1: 'Çalışma alanları (workspace)', lede: 'Her proje için kendi belgeleri ve sohbetleri olan bir çalışma alanı.',
    sections: s(en,
      'Bir çalışma alanı, bir projenin belgelerini ve sohbetlerini barındırır. Bilgi Tabanı ise tüm çalışma alanları arasında paylaşılır.',
      'Tüm dosyalar tek bir yerdeyse bir konu hakkındaki soru başka bir konunun pasajlarını alabilir.',
      'Her çalışma alanının kendi dizini vardır. Bir sohbet yalnızca kendi çalışma alanının belgelerinde arar; Bilgi Tabanını açarsanız onda da arar.',
      '“2025 vergi beyannamesi” çalışma alanından “Web sitesi yenileme” çalışma alanına geçersiniz. Yanıtlar artık yalnızca web sitesi belgelerinden gelir.'),
  },
  'tech-multimodal': {
    title: 'Desteklenen dosyalar ve görüntüler | StarkLLM', eyebrow: 'Dosyalar',
    h1: 'Dosyalar, taramalar ve görüntüler', lede: 'Belgeler, taramalar, görüntüler ve kayıtlar.',
    sections: s(en,
      'StarkLLM belgeleri okur: PDF, Word (DOCX), Excel (XLSX), PowerPoint (PPTX), EPUB, TXT, Markdown, CSV, JSON, XML, HTML, günlükler ve görüntüler (PNG, JPG, WEBP, TIFF), her biri en fazla 100 MB. Kayıtlar (MP3, M4A, WAV, OGG, FLAC, MP4, MOV ve MKV videolarının ses kanalı ve daha fazlası, en fazla 500 MB) bilgisayarınızda zaman bilgileriyle yazıya dökülür. Bunları ataş simgesiyle ya da pencerenin üzerine bırakarak eklersiniz.',
      'Gerçek belgeler çoğu zaman seçilebilir metin değil, tarama veya fotoğraftır. Düz bir metin çıkarıcı bunlarda hiçbir şey bulamaz.',
      { p: 'Her türün kendi okuyucusu vardır:', list: [
        'Metin içeren PDF sayfaları doğrudan okunur; taranmış sayfalar yerel OCR’dan (Tesseract) geçer, bu çok az şey bulursa yerel bir görüntü modelinden geçer.',
        'Bir resimde veya taranmış bir sayfada okunabilir metin çok azsa görüntü, yerel bir görsel modeliyle betimlenir. Bu model bilgisayarınıza göre seçilir ve bir kez indirilir (yaklaşık 3 ila 8 GB).',
        'Hesap tabloları ve tablolar sütun adlarını korur; böylece değerler anlamlarıyla bağlı kalır.',
      ] },
      'Bir otopark tabelasının fotoğrafını eklersiniz. Daha sonra “Ziyaretçi otoparkı hangi katta?” diye sorarsınız ve fotoğrafı kaynak göstererek “P2 katı, 40 ila 55 numaralı yerler” yanıtını alırsınız.',
      'El yazısı ile küçük veya bulanık metinler daha az güvenilir okunur. Görüntü modeli basılı metni beyaz tahtalardan daha iyi okur.'),
  },
  'tech-local-models': {
    title: 'Ollama ile yerel modeller | StarkLLM', eyebrow: 'Modeller',
    h1: 'Ollama ile yerel modeller', lede: 'Dil modeli bilgisayarınızda, kendi donanımınızla çalışır.',
    sections: s(en,
      'Ollama, Qwen, Llama veya Mistral gibi açık dil modellerini CPU’nuzda ya da ekran kartınızda çalıştıran ücretsiz bir programdır. StarkLLM onu sohbet, arama ve görüntüler için kullanır.',
      'Yerel bir model hesap ve abonelik gerektirmez, indirildikten sonra internetsiz de çalışmayı sürdürür ve belgeleriniz hiçbir model sağlayıcısına gitmez.',
      'StarkLLM, kuruluysa Ollama’yı başlatır, varsayılan modelleri ilk başlatmada indirir (yaklaşık 3-10 GB) ve modeller arasında Model Merkezi’nde geçiş yapmanızı sağlar. Qwen 3 gibi düşünen modeller de çalışır.',
      'Wi-Fi olmayan bir trende bir PDF eklersiniz ve onun hakkında sorular sorarsınız. Her şey dizüstü bilgisayarda çalışır.',
      'Yanıt kalitesi ve hız modele ve donanımınıza bağlıdır. Varsayılan model (qwen3:4b) 8 GB RAM ile çalışır; daha büyük modeller daha iyi yanıt verir ama daha fazla bellek ister, ideal olarak bir ekran kartında.'),
  },
  'tech-privacy': {
    title: 'Gizlilik | StarkLLM', eyebrow: 'Gizlilik',
    h1: 'Bilgisayarınızda ne kalır?', lede: 'Belgeler, dizin, sohbetler ve modeller bilgisayarınızda kalır. İsteğe bağlı birkaç özellik çevrimiçi olur; o da yalnızca onları kullandığınızda.',
    sections: [
      { h: en.what, p: 'StarkLLM veritabanını, arama dizinini ve web arayüzünü bilgisayarınızda (kendi motorunda, v2.2’den beri Docker olmadan), dil modelini ise yine bilgisayarınızdaki Ollama’da çalıştırır. Telemetrisi yoktur ve bir sunucuda hesabı yoktur.' },
      { h: en.why, p: 'Sözleşmeler, hasta dosyaları veya araştırma verileri, yalnızca onlar hakkında bir soru sormak için bir bulut hizmetine gönderilmemelidir.' },
      { h: 'İsteğe bağlı çevrimiçi özellikler', p: 'Bunlar yalnızca siz açtığınızda veya başlattığınızda internete bağlanır. Bir soru bilgisayarınızdan çıktığında sohbet bunu söyler. Ayarlar › Gizlilik ve ağ her bağlantıyı listeler ve gizlilik anahtarının “Çevrimdışı” düzeyi hepsini reddeder.', list: [
        'Web araması (sohbetteki anahtar): sorunuz DuckDuckGo’ya gider; yalnızca o yanıt vermezse Startpage’e, ardından Mojeek’e ve son çare olarak Wikipedia’nın herkese açık aramasına. Her seferinde yalnızca biri.',
        'Evden uzaktaki telefon (Ayarlar › Telefon, telefon başına, varsayılan olarak kapalı): bilgisayar StarkLLM aktarıcısıyla (relay.starkllm.com) bir bağlantı tutar. Önce doğrudan, şifreli bir bağlantı denenir; aktarıcı yedek yoldur ve yalnızca şifreli baytları iletir. Sorular, yanıtlar ve belgeler her iki durumda da telefondan bilgisayara kadar şifreli kalır.',
        'Web görevleri (sohbetteki “Web görevi” anahtarı): StarkLLM görevin web sitelerini kendi penceresinde açar; bu siteler IP adresinizi ve görevin oraya girdiklerini alır.',
        'Bulut model sağlayıcıları (Ayarlar, örneğin DeepSeek, OpenRouter, Groq): sorunuz ve bulunan pasajlar o sağlayıcıya gider.',
        'Web’den içe aktarma (web sayfası, YouTube, GitHub): uygulama, girdiğiniz sayfayı, transkripti veya depoyu indirir.',
        'Ollama bulut modelleri (adı “:cloud” ile biten modeller): sorunuz ve bulunan pasajlar Ollama’nın sunucularına gider.',
        'Metin tanıma (OCR) dilleri: uygulamanın on dili dâhildir; başka bir dil için (Ayarlar › Fotoğrafları ve taramaları okuma) GitHub’dan bir dil dosyası indirilir.',
        'Piyasa fiyatları (bileşen, varsayılan olarak kapalı): Yahoo Finance ve CoinGecko’dan alınır.',
        'Güncelleme denetimi (ilk başlatmada bir kez sorulur): GitHub’dan yalnızca en yeni sürüm numarasını ister, başka bir şey istemez.',
      ] },
      { h: 'Bir kerelik indirmeler', p: 'Yapay zekâ modelleri (Ollama’dan), görsel modeli (yalnızca bir resimde veya taranmış sayfada okunabilir metin çok azsa), Whisper base konuşma modeli (ilk sesli girişte, yaklaşık 140 MB) ve Whisper large-v3-turbo (ilk kayıtta, yaklaşık 1,6 GB) bir kez indirilir. Bunlarla birlikte belge, soru veya kullanım verisi gönderilmez. Aramanın yeniden sıralayıcısı uygulamanın parçasıdır ve çevrimdışı çalışır.' },
      { h: 'Ağ listesinde olmayanlar', p: 'Terminal’de izin verdiğiniz komutlar (örneğin npm install veya git push) ve Ayarlar › Yerel Araçlar bölümünde eklediğiniz MCP araç sunucuları sizin kendi programlarınız olarak çalışır. Kendileri internete bağlanabilirler ve bağlantıları Ayarlar › Gizlilik ve ağ listesinde görünmez. “Çevrimdışı” düzeyinde internet kullanan Terminal komutları reddedilir ve araç sunucuları başlamaz.' },
      { h: en.example, p: 'İlk başlatmadan sonra Wi-Fi’yi kapatabilirsiniz. Belge ekleme, arama ve yanıtlama çalışmayı sürdürür.' },
    ],
  },
  'tech-local-tools': {
    title: 'Onaylı yerel araçlar | StarkLLM', eyebrow: 'Araçlar',
    h1: 'Yerel araçlar, sizin onayınızla', lede: 'Model bir şeye bakmak isteyebilir. Siz onaylayana kadar hiçbir şey çalışmaz.',
    sections: s(en,
      'StarkLLM’in küçük, yerleşik bir araç ana bilgisayarı (MCP) vardır. Model salt okunur üç araç isteyebilir: çalışma alanının dosyalarını listelemek, Bilgi Tabanında arama yapmak ve alıntılanan bir pasajın tam metnini getirmek.',
      'Araçlarla model tahmin yürütmek yerine olguları kontrol edebilir. Denetim olmadan araçlar, istemediğiniz şeyler yapabilirdi.',
      { p: 'Her araç çağrısı sohbette bir kartta durur:', list: [
        'Kart aracı ve bağımsız değişkenlerini gösterir; bunları düzenleyebilir, çağrıyı çalıştırabilir veya iptal edebilirsiniz.',
        'Üç yerleşik araç yalnızca okur. Terminal (sizin seçtiğiniz bir proje klasörü) dosyaları değiştirebilir ve PowerShell komutları çalıştırabilir; her değişiklik önce gösterilir ve bir şeyi değiştirebilecek her komut ancak onayınızdan sonra çalışır.',
        'Sunucu bir araç çağrısını yalnızca o karttaki tek kullanımlık bir belirteçle kabul eder.',
      ] },
      'Model, bir belgenin hangi sürümünün en yeni olduğundan emin değildir ve çalışma alanı dosyalarının listelenmesini ister. İsteği görürsünüz, çalıştırırsınız ve yanıt gerçek dosya listesini kullanır.'),
  },
  'tech-voice': {
    title: 'Sesli giriş ve çıkış | StarkLLM', eyebrow: 'Ses',
    h1: 'Sesli giriş ve çıkış', lede: 'Konuşarak sorun ve yanıtı dinleyin; hepsi bilgisayarınızda işlenir.',
    shot: 'settings', shotAlt: 'StarkLLM ayarları (arayüz İngilizce)',
    sections: s(en,
      'Konuşmadan metne dönüştürme sorunuzu metne çevirir; metinden konuşmaya dönüştürme yanıtı sesli okur.',
      'Uzun sorular için konuşmak yazmaktan hızlıdır; elleriniz veya gözleriniz meşgulken dinlemek yardımcı olur.',
      'StarkLLM, konuşma tanıma için Whisper’ı, İngilizce ve Almanca için Piper seslerini kullanır; ikisi de yerel çalışır. Ses hiçbir hizmete gönderilmez. Bir çalışma alanına eklediğiniz kayıtlar (toplantılar, dersler, sesli notlar) bu bilgisayarda Whisper large-v3-turbo ile zaman bilgileriyle yazıya dökülür; ardından onlar hakkında her belge gibi soru sorarsınız.',
      'Basılı bir belgeyi okurken mikrofona tıklarsınız, sorunuzu sorarsınız ve yanıtı dinlersiniz.',
      'Konuşma tanıma modeli (Whisper base, yaklaşık 140 MB) ilk sesli girişte, Whisper large-v3-turbo (yaklaşık 1,6 GB) ise ilk kayıtta indirilir. “Çevrimdışı” düzeyinde kayıtlar, bilgisayarda varsa daha küçük modeli kullanır.'),
  },
  'tech-themes': {
    title: 'Temalar | StarkLLM', eyebrow: 'Görünüm',
    shot: 'appearance', shotAlt: 'StarkLLM ayarları, Appearance (Görünüm): tema galerisi (arayüz İngilizce)',
    h1: 'Temalar', lede: 'Koyu ve açık temalardan yüksek kontrasta ve desenli temalara kadar 23 renk teması.',
    sections: [
      { h: en.what, p: 'StarkLLM’in 23 teması vardır: koyu, açık, yüksek kontrastlı ve desenli temalar. Yeni kurulumlarda varsayılan koyu tema Karalama Gece, açık tema Kâğıt’tır; Sıvı Cam kaldırıldı ve onu kullananlar Gece Yarısı temasına geçer.' },
      { h: en.why, p: 'Kontrast ve parlaklık ekranınıza ve odanıza uyduğunda uzun oturumlar gözlere daha az yük bindirir.' },
      { h: en.how, p: 'Temayı kenar çubuğunun altındaki palet düğmesiyle veya Ayarlar › Görünüm bölümünden değiştirin. Seçim kaydedilir ve hemen uygulanır.' },
    ],
  },
};

export default { labels, pages };
