// StarkLLM 2.10 (tr): news pill, manual section, help note, three new help problems and feature points, written from
// the merged changes since 2.9.2 and the app's own help (frontend/help/en), and the changelog entry
// (title, notes) from the release notes (RELEASE_NOTES.md). Nothing of it shows before the GitHub release is 2.10.0 or newer (src/i18n/release281.ts).
export default {
  "tag": "2.10'daki yenilikler",
  "pill": "StarkLLM ile konuşun, mektupları çevirin, formları doldurun",
  "title": "StarkLLM ile sesli sohbet, sohbette geri dönme ve göndermeden önce soran bir mesaj kutusu",
  "notes": "- **Sesli sohbet.** Bir düğmeyi basılı tutun, konuşun ve yanıtı dinleyin. StarkLLM söylediklerinizi yazıya döker, iptal edebilmeniz için kısa bir süre gösterir ve yanıtı yazılırken sesli okur. Konuşarak sesi durdurabilirsiniz. StarkLLM başta bir yapay zekâ olduğunu söyler ve konuşurken panelde “Bilgisayar sesi” yazar. Sesli sohbet, sohbettekiyle aynı yanıtı okur, her sayıyı yazıldığı gibi. Klavye ve ekran okuyucuyla da çalışır. Ses bilgisayarınızda çalışır.\n- **Sohbette geri dönün.** “Buraya kadar geri dön” sonraki mesajları çöp kutusuna taşır, “Geri al” onları geri getirir. “Buradan yeni sohbet” sohbeti bir mesaja kadar kopyalar ve oradan devam eder.\n- **Geçici sohbet.** Kaydedilmeyen bir sohbet. Hiçbir listede, aramada veya yedekte yer almaz, belleği asla okumaz ve belleğe yazmaz, kapattığınızda kalıcı olarak silinir.\n- **Sohbette parola.** Bir mesajda parola, PIN, kod veya kart numarası varsa, mesaj kutusu göndermeden önce sorar. “Bunu hatırla” da böyle bir metni saklamadan önce sorar. IBAN bir mesajı durdurmaz ve asla bellekte saklanmaz.\n- **Ağdaki bir tarayıcıdan tarama.** StarkLLM ev ağınızda bir belge tarayıcı (eSCL) bulur, onu denetler ve bir mektubu doğrudan gelen kutusuna tarar. Kaydedilmiş bir belge tarayıcı kaldırılabilir. Birkaç sayfa tek bir PDF olur. Tarayıcıyla ilgili metinler her dilde daha sade.\n- **Telefon: birkaç sayfalık bir mektup.** Bilgisayar, tek bir mektubun fotoğraflarını tek bir PDF'ye dönüştürebilir. Telefon uygulamaları bunu sonraki bir sürümde kullanacak.\n- **Telefon: doğru mektup.** Telefondan gelen bir soru, az önce gönderdiğiniz veya gösterdiğiniz mektuba göre yanıtlanır, başka birine göre değil. Bu, bir mektubu sohbete eklediğinizde veya orada fotoğrafını çektiğinizde ve birkaç yeni mektup birlikte geldiğinde de geçerlidir.\n- **Telefon: daha fazlası.** Telefon önümüzdeki 30 günün son tarihlerini ve ipuçlarını gösterir, hatırlatmalar bilgisayar kapalıyken de gelir. Yeni bir telefon ancak bilgisayarda “İzin ver”e bastıktan sonra eşleştirilir ve telefon ile bilgisayar aynı altı rakamı gösterir. Bilgisayarın sertifikası yeniden eşleştirmeden yenilenir. Evden uzaktayken “Ulaşılamıyor” 15 saniye içinde görünür ve nedenini söyler.\n- **Sesli sohbet: sessiz mikrofon.** Mikrofon açılmazsa veya ses vermezse, Sesli sohbet artık beklemek yerine konuşmanızı bir mesajla bitirir. Düğmeyi mikrofon açılmadan önce bırakırsanız panel nedenini söyler.\n- **Sesli sohbet: çok hata yapan bir konuşma modeli.** Konuşma modeli dilinizde (Farsça, Arapça ve artık Hintçe) çok hata yapıyorsa Sesli sohbet bunu ilk kez konuşmanızdan önce söyler. Daha iyi bir model tek tık uzakta (**İndir**). Yalnızca siz evet derseniz indirilir.\n- **Telefon: kodu tarama.** Android kamerası eşleştirme kodunu daha kolay okuyor ve 10 saniye içinde sonuç çıkmazsa uygulama ne deneyeceğinizi söylüyor: bilgisayarın ekranını karartın ya da kamerayı kapatıp bağlantıyı yapıştırın. Bilgisayar telefonu kabul etmediyse **Yeniden tara** kamerayı yeniden açar. Kamera kendiliğinden değil, yalnızca siz dokunduğunuzda açılır.\n- **Telefon: kod için iPhone kamerası.** iPhone kamerası görüntünün ortasına odaklanır, telefonu o kadar yakın tutmanız gerekmesin diye biraz yakınlaştırır ve ışığı kodun üzerinden ölçer. 10 saniye içinde sonuç çıkmazsa sayfa ne deneyeceğinizi söyler: kodun tamamını yaklaşık 30 cm uzaktan gösterin, bilgisayarın ekranını karartın ya da bağlantıyı yapıştırın.\n- **Son tarihlerden önce ipuçları.** Başlangıç sayfası her son tarih için “Bitti” düğmeli bir kart gösterir. StarkLLM ayrıca bir sözleşmeyi feshetmek için son günü hatırlatır ve son aşamadan önceki iş günlerini sayar. Bir mektup için ipuçlarını son tarih listesinden yeniden açabilirsiniz.\n- **Son tarih takvimi.** Son tarihler liste veya takvim olarak gösterilebilir. Takvim iki aya kadar geriye bakar. Farsça, Hicri şemsi takvimi kullanır.\n- **“Bunu hatırla” düzeltmeleri.** Kaydedilen bir anı, kaydetmeden önce başka bir sohbet açsanız bile, mesajının çalışma alanını ve sohbetini korur. Bellek kapalıyken “Bunu hatırla” bunu söyler ve açmayı önerir. Yeni bir çalışma alanında bellek, siz açana kadar kapalıdır.\n- **Fişler ve tarihler.** Tarayıcıda tek başına duran bir fiş, hafif bir kontrast artırmayla ikinci kez okunur ve StarkLLM üzerinde çok daha fazla bilgi bulur. Yılıyla başlayan ve ortasında ay olmayan bir tarih, örneğin 1305/21/06, okunması zor olarak belirtilir. Dolu bir logonun yanındaki satırlar okunur, böylece gönderen artık atlanmaz. Okuma testlerine Fransızca, İspanyolca, İtalyanca, Çince ve Japonca daha fazla mektup ve mağaza fişleri eklendi.\n- **Küçük bilgisayarlarda daha hızlı yanıtlar.** Küçük bir bilgisayar sohbet modelini sorular arasında yüklü tutar; belgeler, anılar ve önceki sohbetler için soru başına tek bir arama isteği yapar ve yan istekler için sohbeti yeniden kullanır. Sohbet özeti yanıttan önce hazırlanır. Aynı anda gelen çok sayıda istek artık birbirini beklemez. Bir model yüklenirken on dakika boyunca hiçbir şey söylemezse sayfa durur ve bunu bildirir.\n- **Dilinize uygun model.** StarkLLM, bilgisayarınızdaki yapay zekâ modellerinden mesajınızın dilini en iyi yazanla yanıt verir. Yalnızca zaten orada olan modeller arasından seçer ve hiçbir şey indirmez. Ayarlardaki bir anahtar bunu kapatır ve kendi seçtiğiniz model korunur. Bir kerelik bir ipucu, yüklü olmayan daha iyi bir modelin adını söyler. Küçük bilgisayarlardaki yeni kurulumlar Arapça ve Japoncayı daha iyi yazan bir model alır.\n- **Bir mektubu çevirin.** Asıl metin ile sade bir dille yapılmış çevirisi yan yana durur. StarkLLM her paragraftaki tutarları, tarihleri ve adları denetler.\n- **PDF formları.** StarkLLM bir PDF formunun kutularını gösterir ve “Buraya ne yazmalıyım?” sorusunu açıklar. Bildiği bilgiler kutuları doldurur ve doldurulmuş formu yazdırabilirsiniz.\n- **StarkLLM'i kilitleyin.** Uygulama, açılırken ve siz uzaklaştıktan sonra Windows Hello (Mac'te Touch ID) isteyebilir. Varsayılan olarak kapalıdır. Windows Hello hiç kullanılamıyorsa (kaldırılmış, kapatılmış veya çalışmıyorsa), kilit sayfası StarkLLM'in bilgisayarı kilitleyip (Windows tuşu + L) Windows'ta yeniden oturum açmanızdan sonra da açıldığını söyler.\n- **Yeni diller.** Uygulamada, yardımda ve Android'de Rusça, Hintçe ve Endonezce. Android ayrıca Portekiz Portekizcesi konuşuyor; hâlâ Brezilya'ya özgü sözcükler gösteren on metin de artık Portekiz Portekizcesinde.\n- **“PC” değil, “bilgisayar”.** Uygulama, telefon uygulamaları ve yardım artık “bilgisayar” diyor. Gizlilik satırı şöyle diyor: “Siz bir çevrim içi özelliği açmadıkça StarkLLM hiçbir şey göndermez.”\n- **Bu yanıtı bildirin.** Bir yanıtı bilgisayardan ve Android'den bildirebilirsiniz. Bildirim bilgisayarda kalır.\n- **Yardım.** Yardım merkezindeki “Başka neler yapabilirim?” web görevlerine, n8n'e ve telefonunuza yönlendirir. Sesli sohbet, klavye ve ekran okuyucu, formlar, bellek, geçici sohbet, tarama, terminal soruları ve n8n sürümleri için yeni yardım sayfaları. “StarkLLM 2.10'daki yenilikler” sayfası değişiklikleri sade sözcüklerle listeler.\n- **Bağlantılar.** Denetlenmiş bir listenin bulunduğu tek bir sayfa: her girdi kendi platformlarını gösterir. Paperless-ngx, Nextcloud ve Zaman yeni, MarkItDown ve Docling kurulabilir. Bir araç yalnızca seçtiğiniz klasörlerdeki dosyaları alır. Her kurulum önce size sorar. İnternetteki bir Nextcloud için https gerekir.\n- **Adımlardan önce sorular.** Web görevleri ve araçlar, riskli adımlar için tek bir onay kartı kullanır. Bir terminal komutuyla ilgili soru, komutun kendisini, parçalarını ve gizli karakterleri gösterir. “Bu görev için izin ver” yalnızca bir Git projesine sadece bakan komutlar için sunulur. Web görevleri web sayfalarına karşı daha dikkatli.\n- **n8n.** StarkLLM güncel bir n8n sürümü kullanmanızı ve onu güncel tutmanızı ister.\n- **Daha iyi yanıtlar.** Yanlış giden bir yanıt, hedefe yönelik bir deneme daha alır. Bir dolandırıcılık mektubu hakkındaki yanıt, mektubun istediği şeyi asla tavsiye etmez. Bir tutar yalnızca sorduğunuz mektuptan gelir ve bir kurumun kısa adı tam adını bulur. Tutarlar uygulamanın dilini izler. StarkLLM hakkındaki bir görüş, web araması olmadan kendi bilgilerinden yanıtlanır. Farsça ve Arapça konu sözcükleri mektubu belirtir.\n- **Uzun sohbetler.** Kalıcı talimatlarınız arka planda kalır ve yanıtlarda tekrarlanmaz.\n- **Rusça ve Hintçe tarihler.** Rusça ve Hintçe mektuplar, Avrupa'nın çoğunda olduğu gibi önce gün gelecek şekilde okunur.\n- **Güncelleme sırasında çökme.** Bilgisayar bir yazma işleminin ortasında durursa StarkLLM sonrasında yine de başlar. Güncellemeden önce alınan veri kopyanız önce geçici bir adla yazılır, böylece yarıda kalan bir kopya asla tamamlanmış gibi görünmez.\n- **Daha hızlı açılış.** StarkLLM'in motoru yaklaşık 3,5 saniye daha hızlı başlar, çünkü dolandırıcılık mektupları için en büyük denetimleri ancak ilk mektup bunlara ihtiyaç duyduğunda hazırlanır.\n- **Meşgul veritabanı.** StarkLLM'in başka bir bölümü kayıt yaparken, bir istek artık 5 saniye sonra başarısız olmak yerine 30 saniyeye kadar bekler.\n- **Mac: donma yok.** macOS'un Anahtar Zinciri hakkındaki sorusu artık StarkLLM'i dondurmuyor.\n- **Mac: telefonlar eşleştirilmiş kalır.** Anahtar Zinciri sorusu henüz yanıtlanmadıysa veya “İzin Verme” yanıtını verirseniz StarkLLM telefon bağlantısının sertifikasını korur. Telefonlarınız eşleştirilmiş kalır ve yeniden eşleştirme gerekmez.\n- **Kalıcı olarak silme.** Kalıcı olarak sildiğiniz verilerin yalnızca yeri boş olarak işaretlenmez, veritabanında üzerine yazılır. Güncellemeden sonraki ilk başlangıç, veritabanını bir kez yeniden yazar; bunu önce bir kopyasını aldıktan sonra ve yalnızca yeterli boş disk alanı varsa yapar. Başlangıç ekranı bunu söyler ve işlem birkaç dakika sürebilir. Ortak bir çalışma alanında etkinlik, kalıcı olarak sildiğiniz bir belgenin adı yerine “silinmiş bir belge” gösterir. Yeniden yazma, örneğin yer olmadığı için başarısız olursa, her başlangıçta değil, bir hafta sonra bir kez daha denenir ve bunun için alınan kopya, bir güncellemeden önce alınan kopyanın yerine asla geçmez.\n- **29 Şubat.** 29 Şubat hakkında yıl belirtmeyen bir cümle, örneğin artık yıllarla ilgili olanı, bundan böyle yanlış bir düzeltme satırı almıyor.\n- **Sesli sohbet: ilk sözcükler korunur.** Sesin üzerine konuştuğunuzda söylediğiniz ilk sözcükler artık kaybolmaz: sözünüzün geri kalanıyla birlikte gönderilir.\n- **Sesli sohbet: duraklama.** “Konuşmayı bitirdiğimde gönder” her dilde 1,2 saniyelik sessizliği bekler; böylece düşünmek için verdiğiniz bir ara, sözünüzü artık erken göndermez.\n- **PDF formları: kutularınız kalır.** “Kutulara dön” ile geri gidip tekrar geldiğinizde yazdığınız değerler kalır. “Doldurulmuş kopyayı kaydet” yavaş bir bilgisayarda da hemen yanıt verir.\n- **Telefon: kod daha kolay okunuyor.** Ayarlar → Telefon bölümündeki eşleştirme kodu daha büyük ve koyu temada da beyaz bir kenarlık üzerinde duruyor.\n- **Telefon: gidiş ve dönüş.** Açık bir telefon uygulaması, bilgisayarın gittiğini veya geri geldiğini yaklaşık 15 saniye içinde fark eder. Bilgisayar telefonu kaldırdıysa uygulama artık eşleştirilmiş olmadığını söyler.\n- **Telefon: sohbette bir belge.** Android'de bir sohbete eklediğiniz belge, yanıt gelene kadar mesaj kutusunun üstünde küçük bir etiket olarak görünür. iPhone'da ise Android'de olduğu gibi bir sonraki sorunuzla birlikte gider.\n- **iPhone: metinler yeniden okundu.** iPhone uygulamasının İspanyolca, Fransızca, İtalyanca, Türkçe, Arapça, Farsça, Çince ve Japonca 26 metni düzeltildi; örneğin uygulamadakinden farklı olan düğme ve ayar adları.\n- **iPhone: VoiceOver ve büyük yazı.** VoiceOver bir tarihteki ayı sözcük olarak okur. Büyük yazıda Lucy ve son tarih noktası büyür, sohbet başlıkları da kesilmez.\n- **Bu yanıtı bildir, telefonda.** Telefonda yapılan veya geri alınan bir bildirim, bilgisayarda açık olan sohbette yaklaşık 20 saniye içinde görünür.\n- **Menüler.** İlk yanıtın altındaki menüler, sohbetin yanındaki düğmelerin üzerinde durur.\n- **Günlükte belge adı yok.** Motor günlüğü bir belgeyi adıyla değil, yalnızca bir numarayla belirtir. Docker'sız motorun günlüğü yalnızca son üç başlatmasını saklar.\n- **Küçük bilgisayarlar: özet bekler.** Küçük bir bilgisayarda uzun bir sohbetin özeti sohbet sakinken hazırlanır, böylece artık bir sonraki sorunuzla yarışmaz.\n- **Rusça, Hintçe ve Endonezce: mesaj kutusu önce sorar.** Bir PIN, tek kullanımlık kod veya parola gönderilmeden ya da kaydedilmeden önceki denetim artık bunların Rusça, Hintçe ve Endonezce sözcüklerini de tanıyor.\n- **Telefon: ortak ağ.** Windows ev ağınızı “Ortak” olarak işaretlediğinde, Ayarlar → Telefon bölümü Windows'un ağ ayarlarını açan bir düğme sunar. StarkLLM orada kendisi hiçbir şeyi değiştirmez.\n- **Android: dokunması daha kolay.** Android uygulamasındaki her düğmenin, ekran yakınlaştırıldığında da, en az 48 dp'lik bir dokunma alanı vardır. Görünüm olduğu gibi kaldı.\n- **Telefon: bir mektubun fotoğrafları.** Telefondan birkaç fotoğrafla gelen bir mektubu, telefon bağlantısı geçirdiğinde bilgisayar artık reddetmiyor.\n- **Tarayıcı: PDF sayfaları.** Bir tarayıcıdan gelen PDF'nin sayfaları teker teker ve sınırlı bir boyutta okunur; bir oturum yalnızca izin verdiği kadar sayfa tutar. Bozuk bir PDF, çökme yerine bir tarayıcı hatası verir.\n- **Konuşma.** Motorun ses kitaplığı konuşma modeliyle çalışan sürüme sabitlendi; böylece daha yeni bir sürüm artık konuşmayı durduramaz.\n- **Verilerinize her gün özen.** StarkLLM, bu sürüm eski bir veritabanını değiştirmeden önce onu kopyalar. Bir yedekleme testi, saklanan arama verilerini birebir denetler. Aynı veriler üzerinde asla ikinci bir motor olmaz. Sistem tepsisi, “Gizli”nin hiçbir belgeyi dışarı göndermediğini söyler.\n- **GPL bölümlerinin kaynak kodu.** Tam sürümler, yazılı teklif ve kaynak dosyalar her sürümle birlikte gelir.\n- **Temalar.** Her temanın kontrastı ekrana çizildiği hâliyle denetlenir ve düşük olduğu yerlerde düzeltilir.\n- Çok sayıda küçük düzeltme.\n\nBelgeleriniz ve sohbetleriniz olduğu gibi kalır.",
  "manual": {
    "nav": "2.10'daki yenilikler",
    "h2": "2.10'daki yenilikler",
    "intro": "StarkLLM 2.10 ile StarkLLM ile konuşup yanıtı dinleyebilir, bir mektubu kendi dilinizde yan yana okuyabilir, bir PDF formu için yardım alabilir ve bir mektubu doğrudan gelen kutusuna tarayabilirsiniz. 2.9'daki tüm yenilikler (aşağıda) yine bunun parçasıdır.",
    "list": "- **Sesli sohbet.** Bir düğmeyi basılı tutun, konuşun ve yanıtı dinleyin. Sesiniz bilgisayarınızda yazıya dökülür ve saklanmaz. StarkLLM, sesinin bir yapay zekâ sesi olduğunu her zaman söyler.\n- **Bir mektubu çevirin.** Önizlemede **Çevir**, mektubu ve sade bir dille yapılmış çevirisini paragraf paragraf yan yana gösterir. Yalnızca bilgisayarınızdaki bir model çevirir. Geçerli olan asıl metindir.\n- **PDF formları.** StarkLLM bir formun kutularını listeler ve her birini **Buraya ne yazmalıyım?** ile açıklar. **Doldur** yalnızca belleğinizden bildiklerini önerir ve nereden geldiğini söyler. Sonra formu kaydedin veya yazdırın.\n- **Mektup tarayın.** **Gelen kutusu** içinde, ev ağınızdaki bir belge tarayıcı doğrudan StarkLLM'e tarar. Tüm sayfalar tek bir PDF olur.\n- **Geçici sohbet.** Kaydedilmeyen ve hatırlanmayan bir sohbet. Kapattığınızda kaybolur.\n- **Sohbette geri dönün.** **Buraya kadar geri dön** sonraki mesajları çıkarır, **Buradan yeni sohbet** ise o noktadan yeni bir sohbet başlatır. Çıkarılan mesajlar çöp kutusuna gider.\n- **StarkLLM'i Windows Hello ile kilitleyin.** Varsayılan olarak kapalıdır. StarkLLM kilitliyken sohbetleriniz gizli kalır ve telefonunuz onu kullanamaz.\n- **Takvim olarak son tarihler.** Son tarihler liste veya takvim olarak gösterilebilir, Farsçada İran takvimiyle.\n- **Gizli bilgilerden önce bir soru.** Bir mesaj parola, PIN, kod, kart numarası veya IBAN gibi görünüyorsa, StarkLLM göndermeden önce sorar."
  },
  "help": "2.10'daki yenilikler: Sesli sohbet, mektup çevirisi, PDF formları, gelen kutusundaki tarama düğmesi, geçici sohbet ve Windows Hello kilidi. Uygulamadaki yardım merkezi (F1) her birini açıklar. Uygulamadaki “StarkLLM 2.10'daki yenilikler” sayfası değişiklikleri sade sözcüklerle listeler.",
  "problems": {
    "h": "2.10'daki yenilikler",
    "items": [
      {
        "q": "29. Sesli sohbet beni duymuyor veya yanıtı duymuyorum",
        "cause": "Sesli sohbet için mikrofon, bilgisayarınızda bir konuşma modeli ve yanıtın dili için bir ses gerekir. O dil için ses yoksa yanıt yalnızca yazılır.",
        "fix": [
          "Windows ayarlarında (Gizlilik > Mikrofon) ya da Mac'te Sistem Ayarları'nda (Gizlilik ve Güvenlik > Mikrofon) StarkLLM için mikrofona izin verin.",
          "Konuştuğunuz sürece düğmeyi basılı tutun ya da “Başlatmak ve bitirmek için dokunun” seçeneğini açın. Çok kısa bir basış yok sayılır.",
          "“Yanıtları sesli oku” seçeneğinin açık olduğunu kontrol edin. Ayarlar > Görünüm ve dil > Diller bölümünden bir ses ekleyin.",
          "Ses kendi kendini kesiyorsa kulaklık kullanın ya da “Konuşarak kes” seçeneğini kapatın."
        ]
      },
      {
        "q": "30. “Belge tarayıcı bulunamadı”",
        "cause": "Belge tarayıcı ile bilgisayar aynı ev ağında olmalı ve gizlilik anahtarı “Bağlı” düzeyinde olmalıdır. Bazı belge tarayıcılar aramaya yanıt vermez.",
        "fix": [
          "Belge tarayıcıyı açın ve uyandırın. Misafir ağında olmadığını kontrol edin.",
          "Üstteki gizlilik anahtarını “Bağlı” düzeyine getirin.",
          "Belge tarayıcının adresini yazın (örneğin 192.168.1.40) ve “Belge tarayıcı ekle”yi seçin. Adres, belge tarayıcının ekranında veya yönlendiricinizin cihaz listesindedir.",
          "Belge tarayıcınız ağ üzerinden tarayamıyorsa, bir klasöre kaydetmesini sağlayın ve o klasörü Ayarlar > Belgeler ve mektuplar > Bir klasörden mektuplar altına ekleyin."
        ]
      },
      {
        "q": "31. “Çeviri için bu bilgisayarda çalışan bir model gerekir.”",
        "cause": "StarkLLM bir mektubu yalnızca bilgisayarınızdaki bir yapay zekâ modeliyle çevirir, asla bir bulut modeliyle çevirmez.",
        "fix": [
          "Model Merkezi'nden bu bilgisayarda çalışan bir model seçin, sonra yeniden “Çevir”e basın.",
          "Çok uzun bir mektup parçalar hâlinde çevrilir. “Durdur” çeviriyi bitirir; çevrilmiş olan kalır."
        ]
      }
    ]
  },
  "features": {
    "documents": [
      {
        "k": "Bir mektubu çevirin",
        "v": "Önizlemede Çevir'e basın: mektup ve sade bir dille yapılmış çevirisi paragraf paragraf yan yana durur. Tutarlar, tarihler ve IBAN'lar asıl metinle karşılaştırılır. Yalnızca bilgisayarınızdaki bir model çevirir ve geçerli olan asıl metindir."
      },
      {
        "k": "PDF formları",
        "v": "StarkLLM bir PDF formunun kutularını listeler ve her birini “Buraya ne yazmalıyım?” ile sade bir dille açıklar. “Doldur” yalnızca belleğinizden bildiklerini önerir ve nereden geldiğini söyler. Vergi, kimlik ve banka numaralarını kendiniz yazarsınız. Kutulara geri döndüğünüzde yazdıklarınız kalır. Sonra formu kaydedin veya yazdırın."
      },
      {
        "k": "Sohbette geri dönün",
        "v": "“Buraya kadar geri dön” bir sohbetten sonraki mesajları çıkarır, “Buradan yeni sohbet” ise o noktadan yeni bir sohbet başlatır. Çıkarılan mesajlar çöp kutusuna gider ve geri getirilebilir."
      },
      {
        "k": "Kalıcı olarak silme",
        "v": "Kalıcı olarak sildiğiniz verilerin yalnızca yeri boş olarak işaretlenmez, veritabanında üzerine yazılır. Güncellemeden sonraki ilk başlangıç, veritabanını bir kez yeniden yazar; bunu önce bir kopyasını aldıktan sonra ve yalnızca yeterli boş disk alanı varsa yapar. İşlem birkaç dakika sürebilir."
      }
    ],
    "privacy-switch": [
      {
        "k": "Geçici sohbet",
        "v": "Hiçbir şeyin saklamaması gereken bir soru için: geçici sohbet kaydedilmez, hatırlanmaz ve aramada bulunmaz. Kapattığınızda kaybolur."
      },
      {
        "k": "Windows Hello ile kilit",
        "v": "Varsayılan olarak kapalıdır. StarkLLM açılırken ve siz bir süre uzaklaştıktan sonra Windows Hello ister. O zamana kadar sohbetleriniz gizli kalır ve telefonunuz StarkLLM'i kullanamaz. Kilit StarkLLM'i gizler; hiçbir şeyi şifrelemez. Windows Hello hiç kullanılamıyorsa StarkLLM, bilgisayarı kilitleyip (Windows tuşu + L) Windows'ta yeniden oturum açmanızdan sonra da açılır."
      }
    ],
    "inbox": [
      {
        "k": "Takvim olarak son tarihler",
        "v": "Son tarihleri liste veya takvim olarak gösterin. Farsçada takvim İran aylarını kullanır."
      },
      {
        "k": "Her son tarih için bir kart",
        "v": "Başlangıç sayfası, yaklaşan her son tarih için Bitti düğmeli bir kart gösterir."
      }
    ],
    "safety": [
      {
        "k": "Gizli bilgilerden önce bir soru",
        "v": "Bir mesaj parola, PIN, kod, kart numarası veya IBAN gibi görünüyorsa, StarkLLM göndermeden önce sorar."
      }
    ],
    "scans": [
      {
        "k": "Mektup tarayın",
        "v": "Gelen kutusunda, ev ağınızdaki bir belge tarayıcı doğrudan StarkLLM'e tarar; sürücü kurmanız gerekmez. Tüm sayfalar tek bir PDF olur. Gizlilik anahtarı Bağlı düzeyinde olmalıdır ve sayfalar yalnızca belge tarayıcıdan bilgisayarınıza gider."
      }
    ],
    "voice": [
      {
        "k": "Sesli sohbet",
        "v": "Bir düğmeyi basılı tutun, konuşun ve yanıtı dinleyin. Sesiniz bilgisayarınızda yazıya dökülür ve saklanmaz. Sesi Esc ile veya konuşarak durdurabilirsiniz. StarkLLM, sesinin bir insana değil yapay zekâya ait olduğunu her zaman söyler."
      },
      {
        "k": "Kendi tarzınızda konuşun",
        "v": "Düğmeyi veya boşluk tuşunu basılı tutun ya da başlatmak için bir kez, göndermek için bir kez dokunun. “Konuşmayı bitirdiğimde gönder” ve “Göndermeden önce her zaman onayla” Sesli sohbet ayarlarındadır. Sesli sohbet klavye ve ekran okuyucuyla çalışır."
      },
      {
        "k": "Yanıt yazıldığı gibi",
        "v": "Sesli sohbet, sohbettekiyle aynı yanıtı okur; her tutar, tarih ve sayı yazıldığı gibi. Bir IBAN dörtlü gruplar hâlinde okunur. Uzun bir yanıt uygun bir yerde durur ve “Kalanını oku” devam eder."
      },
      {
        "k": "Her zaman bir bilgisayar sesi",
        "v": "Sesli sohbet başta bir yapay zekâ sesi olduğunu söyler ve konuşurken panelde “Bilgisayar sesi” yazar. Mikrofon ses vermezse, Sesli sohbet konuşmanızı bir mesajla bitirir. Bu bildirimler kapatılamaz."
      }
    ]
  },
  "phone": {
    "h2": "2.10 ile telefonda yenilikler",
    "items": [
      {
        "icon": "key",
        "title": "Sizin izin verdiğiniz eşleştirme",
        "text": "Telefon ve bilgisayar aynı altı rakamı gösterir ve bir telefon ancak bilgisayarda “İzin ver”e bastıktan sonra eşleştirilir. Bilgisayardaki kod daha büyüktür ve beyaz bir kenarlık üzerinde durur; kamera da yalnızca siz dokunduğunuzda açılır. Kamera kodu 10 saniye içinde okuyamazsa uygulama ne deneyeceğinizi söyler."
      },
      {
        "icon": "calendar",
        "title": "Bilgisayar kapalıyken hatırlatmalar",
        "text": "Telefon önümüzdeki 30 günün son tarihlerini ve ipuçlarını saklar; böylece hatırlatmalar bilgisayar kapalıyken de gelir. Bulut hesabı kullanılmaz."
      },
      {
        "icon": "doc",
        "title": "Doğru mektup",
        "text": "Telefondan gelen bir soru, az önce gönderdiğiniz veya gösterdiğiniz mektuba göre yanıtlanır; bir mektubu sohbetin içinde fotoğrafladığınızda da."
      },
      {
        "icon": "home",
        "title": "Bağlanamadığında açık bilgi",
        "text": "Evden uzaktayken uygulama 15 saniye içinde “Ulaşılamıyor” gösterir ve nedenini söyler; bilgisayarın geri geldiğini de aynı hızla fark eder. Bilgisayar telefonu kaldırdıysa uygulama bunu söyler. Bilgisayar, sertifikasını yeniden eşleştirme olmadan yeniler."
      },
      {
        "icon": "chat",
        "title": "Sohbette bir belge",
        "text": "Bir sohbete eklediğiniz belge, Android'de ve iPhone'da bir sonraki sorunuzla birlikte gider. Telefonda bir yanıt için yapılan bildirim, bilgisayarda yaklaşık 20 saniye içinde görünür."
      },
      {
        "icon": "phone",
        "title": "iPhone: VoiceOver ve büyük yazı",
        "text": "VoiceOver bir tarihteki ayı sözcük olarak okur. Büyük yazıda Lucy ve son tarih noktası büyür, sohbet başlıkları da kesilmez."
      },
      {
        "icon": "globe",
        "title": "Daha fazla dil",
        "text": "Android uygulaması artık Rusça, Hintçe, Endonezce ve Portekiz Portekizcesi de konuşuyor."
      }
    ],
    "pairNote": "2.10'dan beri, bu adımdan sonra telefon ve bilgisayar aynı altı rakamı gösterir. Rakamlar aynıysa bilgisayarda “İzin ver”e basın."
  }
};
