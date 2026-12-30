// StarkLLM 2.9.0 (tr): news pill, changelog entry and manual section, written from the release notes of the app
// (RELEASE_NOTES.md) in a shorter form, and the words of the first Mac version (`mac`, src/i18n/release290.ts).
// Nothing of it shows before the GitHub release is 2.9.0 or newer (src/i18n/release281.ts); the Mac download and the
// Mac requirements show only when that release has the Mac disk image.
export default {
  "tag": "2.9.0'daki yenilikler",
  "pill": "Mac için StarkLLM, Portekizce, PDF’lerden tablolar",
  "title": "Mac için StarkLLM, Portekizce, PDF’lerden tablolar, hesaplanan tarihler",
  "notes": "- **Mac için StarkLLM.** Apple çipli Mac’ler için ilk sürüm. Aşağıdaki “Mac için StarkLLM” bölümüne bakın.\n- **Portekizce.** Uygulama, yardım ve yükleyici artık Portekizce de kullanılabiliyor. Bu, on birinci dil.\n- **PDF’lerdeki tablolar.** Bir PDF’teki çizgili tablo, tablo olarak görüntülenebilir ve CSV ya da Excel dosyası olarak kaydedilebilir. Yanıt, geldiği hücreyi belirtir, örneğin “tablo 1, B2”. Bu sürümden önce eklediğiniz bir PDF’in önce yeniden okunması gerekir.\n- **Tarihler tahmin edilmez, hesaplanır.** İki tarih arasındaki günleri, bir tarihe kalan günleri, iş günlerini ve İran takvimindeki tarihleri yapay zekâ modeli değil, program hesaplar.\n- **Yavaş bilgisayarlar.** Çok uzun süren bir yanıt artık kaybolmaz: yazılan kısım kalır ve StarkLLM ne yapabileceğinizi söyler.\n- **Küçük bilgisayarlar.** Belgelerinizle ilgili yanıtlar, az bellekli ve ekran kartı olmayan bir bilgisayarda daha hızlı gelir.\n- **Farsça, Arapça ve başka yazılardaki uzun sohbetler** baştaki bilgileri korur.\n- **Bir mektup, bir yanıt.** “Bu mektup” hakkındaki bir soru yalnızca o mektuptan yanıtlanır, çalışma alanındaki diğer mektuplardan değil.\n- **Kendini açıklayan düğmeler.** Mesaj kutusundaki bir düğmenin üzerine gelin ya da düğmeye uzun basın; ne yaptığını söyler.\n- **Kaydedilmiş e-postalar.** Bir .eml dosyası belge olarak eklenebilir. Ekleri de okunur.\n- **StarkLLM’in sizin hakkınızda bildikleri.** Bunları görebilir, değiştirebilir ve silebilir, belleği her çalışma alanı için açıp kapatabilirsiniz. StarkLLM, bir sohbetten bir şeyi saklamadan önce sorar.\n- **Yazı boyutu ve yazı tipleri.** Yüzde 85 ile 200 arasında yazı boyutu ve yazı tipi seçenekleri. Bunlardan biri disleksi durumunda daha kolay okunur.\n- **On anlaşılır sayfada ayarlar,** silinenler için bir çöp kutusuyla.\n- **Sesler.** Kendi dillerinizde dikte ve her dil için ayrı bir sesle sesli okuma.\n- **Bu mektup sahte mi?** Bir mektubun oltalama mı yoksa sahte mi olduğu sorusu her dilde dolandırıcılık denetiminden geçiyor.\n- **Yedekleme.** Yedekleme sürerken açtığınız bir çalışma alanı artık yedeği bozmuyor.\n- **Uzun sohbetler.** Kendini tekrar ettiği için durdurulan bir yanıt, sonraki yanıtlarda artık kopyalanmıyor.\n- **Sansürsüz modeller.** Model Merkezi’nde, reddetme davranışı başkaları tarafından kaldırılmış modeller için kapalı, ayrı bir bölüm var. Her kart yapımcıyı, lisansı ve kendi testimizi gösterir. Bu modeller asla kendiliğinden seçilmez: bölümü siz açar ve siz karar verirsiniz. StarkLLM tarafından yapılmamışlardır; yanıtlarıyla ne yaptığınızdan siz sorumlusunuz. 8 GB veya daha fazla belleği olan ekran kartlı bilgisayarlar için sunulurlar.\n- **Bulut modelleri.** Ollama’nın sunucularında çalışan bir modelde “Bulut” işareti vardır ve yanıtları onları hangi modelin yazdığını söyler.\n- **Kendi modelleriniz.** Ollama ile kendiniz oluşturduğunuz bir model asla kendiliğinden sohbet modeli olmaz. Onu yine Model Merkezi’nden seçebilirsiniz.\n- **Üstteki bir etiket**, StarkLLM’in “Bağlı”, “Çevrimdışı” ya da “Gizli” olduğunu gösterir.\n- **Yakında: winget ve Homebrew ile kurulum.** Yayımlandıktan sonra StarkLLM terminalden de kurulabilecek: Windows’ta winget ile, Mac’te Homebrew ile.\n- Başka güvenlik iyileştirmeleri ve birçok küçük düzeltme.\n\n### Mac için StarkLLM (ilk sürüm)\n\n- **Gerekenler:** Apple çipli bir Mac (M1 veya daha yenisi), macOS 15 veya daha yenisi, 8 GB bellek (16 GB veya daha fazlası daha iyi), 15 GB boş alan ve yapay zekâ modellerini çalıştıran [Ollama](https://ollama.com). Intel işlemcili Mac’ler desteklenmez.\n- **Kurulum:** .dmg dosyasını açın ve StarkLLM’i Uygulamalar klasörüne sürükleyin. Uygulama imzalıdır ve Apple tarafından denetlenmiştir.\n- **20 GB’tan az belleği olan Mac’ler** yeni kurulumda daha küçük yapay zekâ modelini alır.\n- **Mac’te henüz yok:** StarkLLM’in kendi tarayıcı penceresindeki web görevleri, terminal, bir program başlatan bağlantılar, toplantıda Mac’in sesini kaydetme ve güncellemeleri kendiliğinden kurma. StarkLLM yeni bir sürümü size bildirir ve indirme sayfasını açar.\n\n### Android uygulaması\n\n- **Portekizce.** Android uygulaması da Portekizce konuşuyor.\n- **Tabletler.** Geniş bir pencerede sohbet listesi ile açık sohbet yan yana durur. Farsça ve Arapçada liste sağdadır.\n- **Dil.** Dili değiştirmek tüm uygulamayı bir anda değiştirir. Dil, telefon bilgisayarla eşleştirilmeden önce de seçilebilir.\n- **Yazdıklarınız kalır:** tableti döndürdüğünüzde ve Android uygulamayı arka planda kapattığında.\n- **Yeni sohbet ve başlangıç sayfası.** Uygulama bilgisayara ulaşılıp ulaşılamadığını dürüstçe söyler ve bilgisayar olmadan da açılır.\n\nYanıtlar yapay zekâ modeline bağlıdır ve yine de yanlış olabilir: önemli bir tarihi veya tutarı lütfen mektuptan kontrol edin.\n\nBelgeleriniz, sohbetleriniz ve arama dizininiz olduğu gibi kalır.",
  "manual": {
    "nav": "2.9.0'daki yenilikler",
    "h2": "2.9.0'daki yenilikler",
    "intro": "StarkLLM 2.9.0 ile Apple çipli Mac’ler için ilk sürüm geldi, uygulama Portekizce de kullanılabiliyor, PDF’lerdeki tablolar görüntülenip kaydedilebiliyor ve tarihleri yapay zekâ modeli yerine program hesaplıyor. 2.8.4'teki tüm yenilikler (aşağıda) geçerliliğini korur."
  },
  "mac": {
    "was": "Mac: yakında. Mac sürümü son testlerde ve yakında Apple geliştirici sertifikamızla imzalanmış olarak yayımlanacak.",
    "now": "Mac: Apple çipi (M1 veya daha yenisi) ve macOS 15 veya daha yenisi. Intel işlemcili Mac’ler desteklenmez.",
    "lede": "Windows 10 ve 11 ile Apple çipli Mac’ler için ücretsiz. Belgeleriniz bilgisayarınızda kalır.",
    "button": "Mac için v{v} sürümünü indir (.dmg)",
    "h": "Mac için StarkLLM (ilk sürüm)",
    "os": "macOS {v} veya daha yenisi",
    "chip": [
      "İşlemci",
      "Apple çipi (M1 veya daha yenisi). Intel işlemcili Mac’ler desteklenmez."
    ],
    "ollama": [
      "Ayrıca gerekli",
      "Yapay zekâ modellerini çalıştıran Ollama (ollama.com)"
    ],
    "install": "Mac’e kurulum: .dmg dosyasını açın ve StarkLLM’i Uygulamalar klasörüne sürükleyin. Uygulama imzalıdır ve Apple tarafından denetlenmiştir.",
    "notYet": "Mac’te henüz yok: StarkLLM’in kendi tarayıcı penceresindeki web görevleri, terminal, bir program başlatan bağlantılar, toplantıda Mac’in sesini kaydetme ve güncellemeleri kendiliğinden kurma. StarkLLM yeni bir sürümü size bildirir ve indirme sayfasını açar.",
    "size": "Mac dosyasının boyutu",
    "file": "Mac disk görüntüsü",
    "verify": "Mac’te Terminal’de doğrulayın:",
    "terminal": "Mac’te StarkLLM’i indirme sayfasındaki .dmg dosyasıyla kurun.",
    "desc": "Windows ve Mac için StarkLLM {v} sürümünü indirin: belgelerinizden yanıt veren ücretsiz, açık kaynaklı bir yapay zekâ asistanı. Yükleyici ve SHA-256.",
    "winButton": "Windows için v{v} sürümünü indir (.exe)",
    "termText": "Terminal’de tek satır, en son sürümü GitHub’dan indirir, SHA-256 sağlama toplamını, Apple imzasını ve Apple denetimini kontrol eder ve ancak ondan sonra StarkLLM’i Uygulamalar klasörüne kopyalar.",
    "swap": [
      [
        "Windows 10 ve 11, 64 bit.",
        "Windows ve Mac."
      ],
      [
        "· Windows 10 ve 11 ·",
        "· Windows ve Mac ·"
      ]
    ],
    "featuresNote": "Web görevleri ve terminal Mac’te henüz yok.",
    "metaSwap": [
      "Windows bilgisayarınızda",
      "Windows bilgisayarınızda veya Mac’inizde"
    ],
    "faqQ": "Mac için bir sürüm var mı?",
    "heroMac": "Mac için indirin",
    "heroAny": "Ücretsiz indirin",
    "metaMac": "Apple çipli Mac"
  }
};
