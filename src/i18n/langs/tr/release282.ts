// StarkLLM 2.8.2 (tr): news pill, changelog entry, manual section and feature points, translated from the release notes of
// the app (RELEASE_NOTES.md). Nothing of it shows before the GitHub release is 2.8.2 or newer (src/i18n/release281.ts).
export default {
  "tag": "2.8.2’de yeni",
  "pill": "Daha güvenli web görevleri, doğru hesaplanan süreler",
  "title": "Daha güvenli web görevleri, doğru hesaplanan süreler, daha düzenli bir sohbet sayfası",
  "notes": "- **Sözünüzden çıkmayan web görevleri.** StarkLLM, randevu almadan ya da rezervasyon yapmadan önce günü ve saati isteğinizle karşılaştırır; vermediğiniz bir numarayı ya da adı yazmaz. Bir şey eksikse StarkLLM bir kez sorar, sonra neyi yapamadığını açıkça söyler. Hiçbir sayfada görünmeyen bir telefon numarası yanıttan çıkarılır.\n- **Çerezler ve oturum açma.** Çerez bildirimleri için seçiminiz her web görevinde geçerlidir. Geçiş anahtarı isteyen bir sayfa, görev sırasında artık Windows penceresini açmaz.\n- **Gizlilik anahtarı, sürmekte olanı da durdurur.** Çevrimdışı ve Gizli modları artık süren indirmeleri ve çevrimiçi yanıtları hemen durdurur. İki istisna vardır: başlamış bir web araması birkaç saniye daha sürebilir; Docker kullanılıyorsa motorun kendisinin başlamış indirmesi sonuna kadar devam eder.\n- **Mektuplarınızdaki süreler.** Mektubun tarihinden, bir satın alma gününden ya da bir sözleşmeden başlayan süreler, on dilin hepsinde o günden itibaren hesaplanır. İtiraz için son gün, iade için son gün ve bir sözleşmenin en erken bitiş tarihi daha güvenilir biçimde belirtilir.\n- **Maaş bordroları ve tutarlar.** Net maaş doğrudan bordrodan okunur; iki ay arasındaki farkı yapay zekâ modeli değil, program hesaplar.\n- **Dolandırıcılık işaretleri.** Dolandırıcılık işaretleri taşıyan bir mektuba artık gerçek denmez ve sahte bir ödeme hatırlatması artık gerçek faturanın yerine geçmez. Arapça ve Türkçe telefon sözleşmelerinin olağan koşulları artık işaretlenmez. Bu uyarılar yardımcı olur ama her dolandırıcılığı yakalayamaz.\n- **Daha düzenli bir sohbet sayfası.** Mesaj kutusunun anahtarları “+” menüsünde.\n- **n8n.** Bir kez oturum açın, n8n yeniden başlasa da bağlı kalın. Basit adımlardan ya da bir şablondan iş akışı oluşturun, sildiğiniz bir iş akışını geri getirin.\n- **Motor başlamazsa** ve güncelleme denetimine izin verdiyseniz uygulama hemen daha yeni bir sürüm önerir. Motor artık Microsoft Visual C++ çalışma zamanı bulunmayan bir bilgisayarda da başlar.\n- Birçok küçük düzeltme. Uygulama içinden yapılan her güncellemeden önce verilerinizin bir kopyası alınır.\n\nHâlâ zor olan: CAPTCHA isteyen ya da otomatik ziyaretçileri engelleyen sitelerdeki web görevleri, örneğin bazı uçuş aramaları. StarkLLM bu durumda görevi bitiremediğini söyler. Ayrıca Git, Blender, Word ve Excel bağlantıları bazı bilgisayarlarda başlamayabilir. Bir çözüm üzerinde çalışıyoruz.\n\nBelgeleriniz, sohbetleriniz ve arama dizininiz olduğu gibi kalır.\n\n**2.0.7 veya sonrasından:** Ayarlar › StarkLLM Hakkında › “Güncellemeleri denetle” › “İndir ve kur”.",
  "manual": {
    "nav": "2.8.2’deki yenilikler",
    "h2": "2.8.2’deki yenilikler",
    "intro": "StarkLLM 2.8.2 ile web görevleri sözünüzden çıkmaz, mektuplarınızdaki süreler daha güvenilir biçimde hesaplanır ve sohbet sayfası daha düzenlidir. 2.8.1 ve önceki sürümlerdeki tüm yenilikler (aşağıda) uygulamanın parçası olmaya devam eder."
  },
  "features": {
    "inbox": [
      {
        "k": "Mektuplarınızdaki süreler",
        "v": "Mektubun tarihinden, bir satın alma gününden ya da bir sözleşmeden başlayan süreler o günden itibaren hesaplanır."
      }
    ],
    "web-tasks": [
      {
        "k": "Sözünüzden çıkmayan web görevleri",
        "v": "StarkLLM, randevu almadan ya da rezervasyon yapmadan önce günü ve saati isteğinizle karşılaştırır; vermediğiniz bir numarayı ya da adı yazmaz. Bir şey eksikse StarkLLM bir kez sorar, sonra neyi yapamadığını açıkça söyler."
      }
    ],
    "tools": [
      {
        "k": "n8n’de oturumunuz açık kalır",
        "v": "Bir kez oturum açın, n8n yeniden başlasa da bağlı kalın."
      }
    ]
  }
};
