// StarkLLM 2.8.3 (tr): news pill, changelog entry, manual section and feature point, translated from the release notes of
// the app (RELEASE_NOTES.md). Nothing of it shows before the GitHub release is 2.8.3 or newer (src/i18n/release281.ts).
export default {
  "tag": "2.8.3'teki yenilikler",
  "pill": "Başlayan bağlantılar, sohbetin gerçekten kullandığı araçlar",
  "title": "Başlayan bağlantılar, sohbetin gerçekten kullandığı araçlar",
  "notes": "- **Git, Excel, Word, Blender ve diğer bağlantılar Windows'ta başlıyor.** Smart App Control açık olan Windows 11, bunların program dosyalarını engelliyordu. StarkLLM artık yayıncısı tarafından imzalanmış bir Python ile gelir. Böyle bir bağlantı daha önce başlamadıysa, Ayarlar › Bağlantılar bölümünden kaldırıp yeniden ekleyin. Excel ve Word artık kullanabilecekleri klasörü soruyor: lütfen bu ikisini her durumda yeniden ekleyin.\n- **Bağlı araçlarınız sohbette çalışıyor.** Klasörün yolu uzun olduğunda “Dosyalar” bağlantısına yapılan çağrı yarıda kesiliyordu (“Malformed Tool Call JSON”) ya da yanıt, belgelerinizde bununla ilgili bir şey olmadığını söylüyordu. İkisi de düzeltildi: Sohbet aracı kullanır ve eskisi gibi her çağrıdan önce size sorar.\n- **Daha açık mesajlar.** Windows bir bağlantının program dosyasını engellediğinde StarkLLM bunu söyler.\n- **Sorunuzun dili.** Nadir durumlarda, yeni bir dilde sorulan daha uzun bir soru sohbetin önceki dilinde yanıtlanıyordu. Bu düzeltildi.\n\nHer bağlantı, bir şeyi okumadan veya değiştirmeden önce size sormaya devam eder. Yanıtlar yapay zekâ modeline bağlıdır: Küçük bir model bir aracı yine de gözden kaçırabilir.\n\nBelgeleriniz, sohbetleriniz ve arama dizini olduğu gibi kalır.",
  "manual": {
    "nav": "2.8.3'teki yenilikler",
    "h2": "2.8.3'teki yenilikler",
    "intro": "StarkLLM 2.8.3, Windows'ta Git, Excel, Word ve Blender gibi programlara olan bağlantıları onarır; sohbet artık bağlı araçlarınızı kullanır. 2.8.2'deki tüm yenilikler (aşağıda) geçerliliğini korur."
  },
  "features": {
    "tools": [
      {
        "k": "Sohbette bağlı araçlar",
        "v": "İzin verdiğiniz bir klasördeki dosyayı sorun; sohbet bunun için bağlantıyı kullanır. Her çağrıdan önce size sorar."
      }
    ]
  }
};
