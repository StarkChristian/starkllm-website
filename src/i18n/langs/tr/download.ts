// Türkçe indirme sayfası metni (yapay zekâ destekli taslak, ana dili Türkçe olan biri tarafından gözden geçirilmeli).
import { V, RELEASE } from '../../../data/release';

// Boyutlar sürümün kendisinden gelir, bu yüzden eskimezler.
const mb = (b: number, locale: string) => (b / 1_000_000).toLocaleString(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const bytes = (b: number, locale: string) => b.toLocaleString(locale);
const SETUP = RELEASE.setup.size, PORTABLE = RELEASE.portable?.size ?? 0;

export default {
  meta: { title: 'İndir | StarkLLM', description: `Windows 10 ve 11 için StarkLLM ${V} sürümünü indirin: belgelerinizden kendi bilgisayarınızda yanıt veren ücretsiz, açık kaynaklı bir yapay zekâ asistanı. Yükleyici, SHA-256, kurulum ve gereksinimler.` },
  hero: { eyebrow: 'İndir', h1: 'StarkLLM’i indirin', lede: 'Windows 10 ve 11 için ücretsiz. Belgeleriniz bilgisayarınızda kalır.' },
  helpCallout: { h: 'Kurulum çalışmıyor mu?', text: 'StarkLLM kendi motorunu beraberinde getirir; ihtiyaç duyduğu tek diğer program yapay zekâ modelleri için Ollama’dır ve StarkLLM, Ollama’yı da sizin için kurabilir. Yardım sayfasında her adım için bir testin yer aldığı bir kontrol listesi ve en sık görülen sorunların çözümleri bulunur.', link: 'Yardım ve sorun gidermeyi açın' },
  release: {
    h2: 'Sürüm paketi',
    facts: [
      ['Sürüm', `v${V} Windows için (her şey dâhil; yalnızca Ollama eklenir ve StarkLLM onu kurabilir)`],
      ['Lisans', 'Apache 2.0 (açık kaynak)'],
      ['Yükleyici boyutu', `${mb(SETUP, 'tr-TR')} MB (${bytes(SETUP, 'tr-TR')} bayt)`],
      ...(PORTABLE ? [['Taşınabilir uygulama boyutu', `${mb(PORTABLE, 'tr-TR')} MB (${bytes(PORTABLE, 'tr-TR')} bayt)`]] : []),
    ],
    installer: `v${V} yükleyicisini indir (.exe)`,
    portable: 'Taşınabilir (.exe)',
    github: 'GitHub',
    shaH: 'SHA-256 sağlama toplamları',
    shaLede: 'Dosyanın eksiksiz ve değişmemiş olduğundan emin olmak için, çalıştırmadan önce indirdiğiniz dosyanın SHA-256 sağlama toplamını aşağıdakiyle karşılaştırın:',
    setupLabel: `StarkLLM-v${V}-Setup.exe (Windows yükleyicisi)`,
    portableLabel: `StarkLLM-v${V}-Portable.exe (taşınabilir çalıştırılabilir dosya)`,
    verify: 'PowerShell’de doğrulayın:',
  },
  setup: {
    h2: 'Kurulum adımları',
    intro: 'StarkLLM kendi motorunu beraberinde getirir; Docker Desktop ve WSL2 gerekmez. İlk başlatma, henüz sahip olmadığınız yapay zekâ modellerini (yaklaşık 3-10 GB) ve izin verirseniz Ollama’yı indirir; sonraki başlatmalar saniyeler sürer. Zaten kurulu mu (2.0.7 veya sonrası)? Ayarlar › StarkLLM Hakkında › Güncellemeleri denetle › İndir ve kur.',
    steps: [
      { t: 'StarkLLM yükleyicisini çalıştırın', v: `StarkLLM-v${V}-Setup.exe dosyasını indirin ve çalıştırın. Yükleyici motoru içerir ve masaüstü kısayolları oluşturur.` },
      { t: 'StarkLLM’i başlatın', v: 'StarkLLM kısayoluna tıklayın. Uygulama motorunu başlatır ve Ollama’yı denetler.' },
      { t: 'Eksikse Ollama’yı kurun', v: 'Ollama kurulu değilse pencere “Ollama’yı benim için kur” seçeneğini sunar: StarkLLM resmî yükleyiciyi ollama.com adresinden indirir (yaklaşık 2 GB), imzasını denetler ve kurar; yönetici hakları gerekmez. Ollama’yı ollama.com adresinden kendiniz de kurabilirsiniz.' },
      { t: 'İlk başlatmayı bekleyin', v: 'StarkLLM yapay zekâ modellerini indirir (StarkLLM’in bu bilgisayarın donanımına göre seçtiği qwen3 ailesinden bir sohbet modeli ve nomic-embed-text; Ollama’da zaten bulunan uygun modeller kullanılır), ilerlemeyi gösterir ve ardından kendi penceresinde açılır. Bir şey eksikse pencere neyin eksik olduğunu ve nasıl giderileceğini söyler (günlükler: %APPDATA%\\StarkLLM\\engine.log ve engine-native.log).' },
      { t: 'Bir çalışma alanı oluşturun ve bir belge ekleyin', v: 'StarkLLM sizi bu bilgisayarın kullanıcısı olarak oturum açtırır; çevrimiçi bir hesap oluşturmanız gerekmez. Bir çalışma alanı oluşturun, bir belge ekleyin ve onunla ilgili bir soru sorun.' },
    ],
  },
  prereq: {
    h2: 'Ön koşullar kontrol listesi',
    lede: 'StarkLLM’i başlatmadan önce aşağıdakilerin hepsinin hazır olduğundan emin olun:',
    items: [
      ['İşletim sistemi', 'Windows 10 veya 11 (64 bit). Mac: yakında. Mac sürümü son testlerde ve yakında Apple geliştirici sertifikamızla imzalanmış olarak yayımlanacak.'],
      ['Yazılım', 'Yalnızca yapay zekâ modelleri için Ollama. StarkLLM resmî sürümü sizin için kurabilir (“Ollama’yı benim için kur”) ya da onu ollama.com adresinden indirebilirsiniz. Docker Desktop ve WSL2, v2.2’den beri gerekmez.'],
      ['Modeller ve disk', 'İlk başlatmada otomatik olarak indirilir (yaklaşık 3-10 GB). En az 15 GB boş disk alanı bırakın.'],
      ['Donanım', 'En az 8 GB RAM, 16 GB önerilir. Ekran kartı isteğe bağlıdır ama şiddetle önerilir: en az 6 GB kendi belleği olan bir kart yanıtları çok hızlandırır. v2.3’ten beri StarkLLM, Ollama’nın tümleşik AMD Radeon ve Intel Arc/Iris grafiklerini de kullanmasına izin verir. StarkLLM yapay zekâ modelini bilgisayara göre seçer; kılavuz hangisi olduğunu gösterir.'],
      ['Desteklenen biçimler', 'Belgeler: PDF, Word (DOCX, tablolarla), Excel (XLSX), PowerPoint (PPTX), EPUB, TXT, Markdown, CSV, JSON, XML, HTML, günlükler ve görüntüler (OCR’lı PNG, JPG, WEBP, TIFF), en fazla 100 MB. Kayıtlar: MP3, M4A, WAV, OGG, FLAC, MP4, MOV ve MKV videolarının ses kanalı ve daha fazlası, en fazla 500 MB.'],
    ],
  },
  smart: {
    h2: 'Kod imzalama: Yükleyiciyi nasıl kontrol edersiniz?',
    text: 'v2.1.2’den itibaren yükleyici, StarkLLM.exe ve kaldırma programı, Certum’un “Open Source Developer Christian Stark” adına verdiği bir kod imzalama sertifikasıyla, zaman damgalı olarak imzalanmıştır. İmza, Windows’un yayımcıyı doğrulamasını sağlar ve dosyaların imzalandıktan sonra değiştirilmediğini gösterir. Yerleşik güncelleyici yalnızca bu adla imzalanmış güncellemeleri yükler.',
    checkH: 'İmzayı kendiniz kontrol edin',
    check: [
      `İndirdiğiniz yükleyiciye (StarkLLM-v${V}-Setup.exe) sağ tıklayın ve Özellikler’i (Properties) seçin.`,
      'Dijital İmzalar (Digital Signatures) sekmesini açın. İmzalayan olarak “Open Source Developer Christian Stark” görünmelidir.',
      'İmzayı seçin ve Ayrıntılar’a (Details) tıklayın. Windows, dijital imzanın geçerli olduğunu bildirmelidir (İngilizce Windows’ta: “This digital signature is OK”).',
    ],
    dlls: 'Başka projelerin yaptığı bazı parçalar (DLL dosyaları) bizim tarafımızdan imzalanmaz. Bu bilinçli bir tercihtir: yükleyici, StarkLLM.exe, kaldırma programı ve motorun program dosyaları imzalıdır.',
    warnH: 'Windows yine de uyarı mı gösteriyor (SmartScreen veya Smart App Control)?',
    warn: 'İmza, Windows’un yayımcıyı doğrulamasını sağlar; ancak Windows henüz az gördüğü bir dosya için yine de uyarı gösterebilir. Yayımcı adını yukarıda anlatıldığı gibi kontrol edin ve SHA-256 sağlama toplamını karşılaştırın. İkisi de eşleşiyorsa devam edebilirsiniz (SmartScreen’de: Daha fazla bilgi (More info), ardından Yine de çalıştır (Run anyway)). Ad farklıysa, Dijital İmzalar sekmesi yoksa veya sağlama toplamı eşleşmiyorsa dosyayı çalıştırmayın: Dosyayı bu sayfadan yeniden indirin ve info@starkllm.com adresinden bize yazın. StarkLLM’i yüklemek için Smart App Control’ü (Akıllı Uygulama Denetimi), SmartScreen’i veya başka bir güvenlik ayarını kapatmayın.',
  },
  notes: { h: 'Önemli notlar', items: ['StarkLLM ücretsiz ve açık kaynaklıdır (Apache 2.0); kişisel, araştırma ve ticari kullanım için.', 'Hiçbir türde garanti veya sorumluluk olmaksızın, “olduğu gibi” sunulur.'] },
  walk: {
    h2: 'Uygulamaya genel bakış',
    lede: 'StarkLLM’i makinenizde çalıştırdığınızda sizi nelerin beklediğine adım adım bir bakış.',
    steps: [
      { t: 'Adım 1: Bilgi Tabanı ve çalışma alanları', v: 'Belgeleri kalıcı bir Bilgi Tabanı katmanına dizinlemek için yerel klasörleri bağlayın.', kind: 'kb', alt: 'StarkLLM Bilgi Tabanı yapılandırması (arayüz İngilizce)' },
      { t: 'Adım 2: Belgelerinizle sohbet', v: 'Bir soru sorun ve her yanıtın hangi dosyadan geldiğini görün.', kind: 'chat', alt: 'StarkLLM belgelerle sohbet (arayüz İngilizce)' },
      { t: 'Adım 3: Kontrol edebileceğiniz kaynaklar', v: 'Bir yanıtın altındaki kaynağa tıklayarak dayandığı pasajları kelimesi kelimesine okuyun ve belgeyi o sayfada açın.', kind: 'sources', alt: 'Bir yanıtın dayandığı pasajlar kelimesi kelimesine ve sayfaya bağlantıyla gösteriliyor (arayüz İngilizce)' },
      { t: 'Adım 4: Güvenli yerel araçlar', v: 'Süreç içi model aracı çağrılarını doğrudan sohbette inceleyin, düzenleyin ve onaylayın.', kind: 'tool' },
      { t: 'Adım 5: 23 tema', v: 'Karalama Gece, Kâğıt, Yüksek Karşıtlık Koyu ve daha fazlası arasında anında geçiş yapın.', kind: 'appearance', alt: 'StarkLLM ayarları ve tema galerisi (arayüz İngilizce)' },
    ],
  },
  faq: {
    h2: 'Sık sorulan sorular',
    items: [
      ['Verilerim bilgisayarımdan çıkıyor mu?', 'StarkLLM, verilerinizi makinenizde tutacak şekilde tasarlanmıştır. Belgeleriniz bilgisayarınızda saklanır ve yapay zekâ bilgisayarınızda Ollama ile çalışır. İsteğe bağlı bir çevrimiçi özelliği siz açmadığınız sürece hiçbir şey bilgisayarınızdan çıkmaz; örneğin web araması, bir web görevi, bir bulut model sağlayıcısı, web’den içe aktarma, piyasa fiyatları, evden uzakta telefon (doğrudan veya StarkLLM aktarıcısı üzerinden) veya güncelleme denetimi; Gizlilik sayfası hepsini listeler. Ayarlar › Gizlilik ve ağ, StarkLLM’in kurduğu her bağlantıyı listeler ve gizlilik anahtarının “Çevrimdışı” düzeyi hepsini reddeder. Terminal’de izin verdiğiniz komutlar ve eklediğiniz araç sunucuları sizin kendi programlarınız olarak çalışır ve listede yer almaz.'],
      ['Telefonum için bir uygulama var mı?', 'Evet, Android için, önizleme olarak. Bilgisayarınızdaki StarkLLM ile birlikte çalışır. Android uygulaması Google Play’de test aşamasındadır. Bağlantıyı almak için e-posta adresinizi info@starkllm.com adresine gönderin.'],
      ['StarkLLM ücretsiz mi?', 'Evet. Kişisel, araştırma ve ticari kullanım için Apache 2.0 altında ücretsiz ve açık kaynaklıdır. Abonelik, telemetri veya gizli kademe yoktur. Garanti verilmeksizin “olduğu gibi” sunulur.'],
      ['Yanıtlar neden yavaş olabilir?', 'Hız donanımınıza bağlıdır. Kendi ekran kartı yoksa yapay zekâ ana işlemcide çalışır; bu çok daha yavaştır. En az 6 GB kendi belleği olan bir ekran kartı yanıtları çok daha hızlı yapar.'],
      ['Yükleyici imzalı mı? SmartScreen veya Smart App Control uyarı verirse ne yapmalıyım?', 'Evet. v2.1.2’den itibaren yükleyici, StarkLLM.exe ve kaldırma programı “Open Source Developer Christian Stark” tarafından imzalanmıştır; böylece Windows yayımcıyı doğrulayabilir. Windows yine de uyarırsa yayımcı adını kontrol edin (yükleyiciye sağ tıklayın, Özellikler, Dijital İmzalar) ve bu sayfadaki SHA-256 sağlama toplamını karşılaştırın. Dosyayı yalnızca ikisi de eşleşiyorsa çalıştırın. Smart App Control’ü veya başka bir güvenlik ayarını kapatmayın.'],
      ['Nasıl bir donanıma ihtiyacım var?', 'En az 8 GB RAM (16 GB önerilir) ve 15 GB boş disk alanı. StarkLLM yapay zekâ modelini bilgisayarınıza göre seçer: işlemcide veya en fazla 10 GB belleği olan bir ekran kartında qwen3:4b, 11 GB’tan itibaren qwen3:8b, 20 GB’tan itibaren qwen3:14b.'],
      ['Normal sohbet ile belge sohbeti arasındaki fark nedir?', 'Normal sohbet yalnızca modelin eğitimde öğrendiklerini kullanır. Belge sohbeti önce belgelerinizde arar, uygun pasajları modele verir ve yanıtın nereden geldiğini gösterir.'],
      ['Çalışma alanı (workspace) belgeleri ile Bilgi Tabanı arasındaki fark nedir?', 'Çalışma alanı belgeleri tek bir projeye yalıtılmıştır. Bilgi Tabanı ise makinenizde, her sohbetin başvurabileceği kalıcı, genel bir klasördür.'],
      ['Pencere “StarkLLM başlatılamadı” diyor. Şimdi ne yapmalı?', 'StarkLLM kendi motorunu ve Ollama’yı kendisi başlatır. Bir adım başarısız olduğunda pencere neyin eksik olduğunu listeler (örneğin Ollama kurulu değil, meşgul bir port (başka bir program aynı bağlantıyı kullanıyor), Windows’un engellediği bir program dosyası ya da son günlük satırlarıyla bir motor hatası) ve bir “Yeniden dene” düğmesi sunar. Günlükler %APPDATA%\\StarkLLM klasöründedir (engine.log ve motor için engine-native.log). Yardım sayfası çözümleri listeler.'],
      ['Uygulama açılıyor ama sohbet bağlanmıyorsa ne olur?', 'Sohbet Ollama’ya ihtiyaç duyar. Pencere “StarkLLM, yapay zeka çalışma ortamı olmadan çalışıyor” dediyse Ollama’yı kurun veya başlatın ve “Yeniden dene” düğmesine basın; StarkLLM ardından modelleri (bilgisayarın donanımına uygun bir qwen3 sohbet modeli ve nomic-embed-text) indirir. Motor, bilgisayarınızdaki Ollama ile 127.0.0.1:11434 adresinde konuşur.'],
      ['Kaynak kodunu inceleyebilir miyim?', 'Evet. StarkLLM, GitHub’da StarkChristian/StarkLLM adresinde Apache 2.0 lisansıyla tamamen açık kaynaklıdır.'],
      ['Geri bildirimi nereye gönderebilirim veya nasıl katkıda bulunabilirim?', 'Geri bildirimden memnuniyet duyarız. info@starkllm.com adresine e-posta gönderin veya GitHub deposunda bir issue açın.'],
    ],
  },
  terminal: {
    h2: 'Terminalden kurulum',
    lede: 'PowerShell’de tek bir satır, en son sürümü GitHub’dan indirir, SHA-256 sağlama toplamını ve imzasını (Christian Stark, Certum) doğrular ve StarkLLM’i ancak bundan sonra kullanıcınız için kurar. Yönetici hakları gerekmez.',
    winH: 'Windows (PowerShell)',
    safeH: 'Daha güvenli: indirin, okuyun, sonra çalıştırın',
    safeText: `Betiği indirin, okuyun ve sonra çalıştırın. Seçenekler betiğin kendisinde ve GitHub sayfasında açıklanır.`,
    macH: 'macOS',
    soon: 'Yakında',
    macText: 'Mac sürümü son testlerde ve yakında Apple geliştirici sertifikamızla imzalanmış olarak yayımlanacak.',
    copy: 'Kopyala',
    copied: 'Kopyalandı',
    docs: 'Betiğin neleri doğruladığı, adım adım (GitHub)',
  },
  contribute: { h2: 'Katkıda bulunun ve iyileştirme önerin', text: 'StarkLLM açık ve sürekli gelişen bir projedir. Bir hata bulduysanız, bir özellik fikriniz varsa ya da kaynak kodu incelemek istiyorsanız:', repo: 'Kaynak koda göz atın ve issue açın.', mail: 'E-posta' },
};
