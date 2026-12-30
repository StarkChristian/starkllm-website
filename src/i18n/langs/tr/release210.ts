// StarkLLM 2.10 (tr): news pill, manual section, help note, three new help problems and feature points, written from
// the merged changes since 2.9.2 and the app's own help (frontend/help/en). The changelog entry (title, notes) comes
// with the release notes. Nothing of it shows before the GitHub release is 2.10.0 or newer (src/i18n/release281.ts).
export default {
  "tag": "2.10'daki yenilikler",
  "pill": "StarkLLM ile konuşun, mektupları çevirin, formları doldurun",
  "manual": {
    "nav": "2.10'daki yenilikler",
    "h2": "2.10'daki yenilikler",
    "intro": "StarkLLM 2.10 ile StarkLLM ile konuşup yanıtı dinleyebilir, bir mektubu kendi dilinizde yan yana okuyabilir, bir PDF formu için yardım alabilir ve bir mektubu doğrudan gelen kutusuna tarayabilirsiniz. 2.9'daki tüm yenilikler (aşağıda) yine bunun parçasıdır.",
    "list": "- **Sesli sohbet.** Bir düğmeyi basılı tutun, konuşun ve yanıtı dinleyin. Sesiniz bilgisayarınızda yazıya dökülür ve saklanmaz. StarkLLM, sesinin bir yapay zekâ sesi olduğunu her zaman söyler.\n- **Bir mektubu çevirin.** Önizlemede **Çevir**, mektubu ve sade bir dille yapılmış çevirisini paragraf paragraf yan yana gösterir. Yalnızca bilgisayarınızdaki bir model çevirir. Geçerli olan asıl metindir.\n- **PDF formları.** StarkLLM bir formun kutularını listeler ve her birini **Buraya ne yazmalıyım?** ile açıklar. **Doldur** yalnızca belleğinizden bildiklerini önerir ve nereden geldiğini söyler. Sonra formu kaydedin veya yazdırın.\n- **Mektup tarayın.** **Gelen kutusu** içinde, ev ağınızdaki bir belge tarayıcı doğrudan StarkLLM'e tarar. Tüm sayfalar tek bir PDF olur.\n- **Geçici sohbet.** Kaydedilmeyen ve hatırlanmayan bir sohbet. Kapattığınızda kaybolur.\n- **Sohbette geri dönün.** **Buraya kadar geri dön** sonraki mesajları çıkarır, **Buradan yeni sohbet** ise o noktadan yeni bir sohbet başlatır. Çıkarılan mesajlar çöp kutusuna gider.\n- **StarkLLM'i Windows Hello ile kilitleyin.** Varsayılan olarak kapalıdır. StarkLLM kilitliyken sohbetleriniz gizli kalır ve telefonunuz onu kullanamaz.\n- **Takvim olarak son tarihler.** Son tarihler liste veya takvim olarak gösterilebilir, Farsçada İran takvimiyle.\n- **Gizli bilgilerden önce bir soru.** Bir mesaj parola, PIN, kod, kart numarası veya IBAN gibi görünüyorsa, StarkLLM göndermeden önce sorar."
  },
  "help": "2.10'daki yenilikler: Sesli sohbet, mektup çevirisi, PDF formları, gelen kutusundaki tarama düğmesi, geçici sohbet ve Windows Hello kilidi. Uygulamadaki yardım merkezi (F1) her birini açıklar.",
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
        "v": "StarkLLM bir PDF formunun kutularını listeler ve her birini “Buraya ne yazmalıyım?” ile sade bir dille açıklar. “Doldur” yalnızca belleğinizden bildiklerini önerir ve nereden geldiğini söyler. Vergi, kimlik ve banka numaralarını kendiniz yazarsınız. Sonra formu kaydedin veya yazdırın."
      },
      {
        "k": "Sohbette geri dönün",
        "v": "“Buraya kadar geri dön” bir sohbetten sonraki mesajları çıkarır, “Buradan yeni sohbet” ise o noktadan yeni bir sohbet başlatır. Çıkarılan mesajlar çöp kutusuna gider ve geri getirilebilir."
      }
    ],
    "privacy-switch": [
      {
        "k": "Geçici sohbet",
        "v": "Hiçbir şeyin saklamaması gereken bir soru için: geçici sohbet kaydedilmez, hatırlanmaz ve aramada bulunmaz. Kapattığınızda kaybolur."
      },
      {
        "k": "Windows Hello ile kilit",
        "v": "Varsayılan olarak kapalıdır. StarkLLM açılırken ve siz bir süre uzaklaştıktan sonra Windows Hello ister. O zamana kadar sohbetleriniz gizli kalır ve telefonunuz StarkLLM'i kullanamaz. Kilit StarkLLM'i gizler; hiçbir şeyi şifrelemez."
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
      }
    ]
  }
};
