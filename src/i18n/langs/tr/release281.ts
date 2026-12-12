// StarkLLM 2.8.1 (tr): news pill, changelog entry, manual section, help note and feature points, translated from the
// release notes of the app (PR 505, RELEASE_NOTES.md). Nothing of it shows before the GitHub release is 2.8.1 or newer
// (src/i18n/release281.ts), so an early merge is harmless.
export default {
  "tag": "2.8.1’de yeni",
  "pill": "Uygulamada yardım, hatırlayan uzun sohbetler",
  "title": "Uygulamada yardım, daha çok hatırlayan uzun sohbetler, belgelerinizden daha net yanıtlar",
  "notes": "- **Uygulamada yardım.** İlk başlangıçta kısa bir tanıtım turu ve uygulamada bir yardım merkezi. Lucy, StarkLLM hakkındaki soruları bu bilgisayardaki yardımdan yanıtlar. Destek talepleri ve öneriler için bir form; mesajlarınız 90 gün saklanır.\n- **Uzun sohbetler daha çok hatırlar.** Sürekli güncellenen bir özet baştaki bilgileri korur, bir gösterge sohbetin ne kadar dolduğunu gösterir ve boyutu Ayarlar › Sohbet bölümünde seçersiniz. Sabitlenmiş bir mesaj kelimesi kelimesine kalır, sabitlenmiş bir belge de her yanıtta anılır.\n- **Belgelerinizden daha iyi yanıtlar.** Küçük bir çalışma alanı baştan sona okunur; daha büyüklerinde her belgenin en iyi bölümleri kullanılır, yeterli belleği olan bilgisayarlarda öncekinin üç katı kadar.\n- **Doğru haftanın günleri.** StarkLLM bir tarihin hangi güne denk geldiğini yapay zekâ modeline saydırmak yerine kendisi hesaplar.\n- **Temiz yanıtlar.** Modelin kendi iç düşünmesi artık yanıtın ortasında görünmez.\n- **Sessiz bekleme yok.** Bir model yüklenirken uygulama bunu söyler. Model üç dakika içinde yanıt vermezse bir kez daha dener, sonra açık bir mesaj gösterir.\n- **Daha fazla dolandırıcılık işareti.** E-postalarda ve kısa mesajlarda sık görülen dolandırıcılık kalıpları, örneğin PIN’inizi ya da onay kodunuzu hazır tutmanızı isteyen bir “bloke kart” mesajı, artık açık bir uyarı alır. Bu uyarılar yardımcı olur ama her dolandırıcılığı yakalayamaz.\n- **Sohbetten n8n.** StarkLLM, n8n’in kendi MCP erişimi üzerinden n8n iş akışlarınızı listeleyebilir, açıklayabilir, oluşturabilir, değiştirebilir ve test edebilir. Bir iş akışını etkinleştirmeden ya da silmeden önce size sorar ve her değişiklikten önce bir yedek alır. Hatalar uygulamanın dilinde gösterilir.\n- **Denetleyebileceğiniz web görevleri.** Bir web görevi bulduklarını not eder ve “tamamlandı” demeyi yalnızca kanıtla yapar.\n- **Karalama Gece**, hiç tema seçmemiş herkes için yeni varsayılan görünümdür.\n- **Daha güvenli güncellemeler.** Her güncelleme hatası gösterilir ve motor ancak tüm dosyaları eksiksiz olduğunda başlar.\n- Birçok küçük düzeltme. Her güncellemeden önce verilerinizin bir kopyası alınır.\n\nBelgeleriniz, sohbetleriniz ve arama dizininiz olduğu gibi kalır.\n\n**2.0.7 veya sonrasından:** Ayarlar › StarkLLM Hakkında › “Güncellemeleri denetle” › “İndir ve kur”.",
  "manual": {
    "nav": "2.8.1’deki yenilikler",
    "h2": "2.8.1’deki yenilikler",
    "intro": "StarkLLM 2.8.1 yardımı uygulamanın içine getirir, uzun sohbetlerde daha çok şey hatırlar ve belgelerinizden daha net yanıtlar verir. 2.8.0 ve önceki sürümlerdeki tüm yenilikler (aşağıda) uygulamanın parçası olmaya devam ediyor."
  },
  "help": "2.8.1’den itibaren uygulamanın kendi yardımı var: ilk başlangıçta kısa bir tanıtım turu, bir yardım merkezi (F1), StarkLLM hakkındaki soruları bilgisayarınızdaki yardımdan yanıtlayan Lucy ve destek talepleri ile öneriler için bir form.",
  "features": {
    "documents": [
      {
        "k": "Uzun sohbetler",
        "v": "Sürekli güncellenen bir özet baştaki bilgileri korur, bir gösterge de sohbetin ne kadar dolduğunu gösterir; boyutu Ayarlar › Sohbet bölümünde seçersiniz. Sabitlenmiş bir mesaj kelimesi kelimesine kalır."
      },
      {
        "k": "Belgelerden daha iyi yanıtlar",
        "v": "Küçük bir çalışma alanı baştan sona okunur; daha büyüklerinde her belgenin en iyi bölümleri kullanılır."
      }
    ],
    "tools": [
      {
        "k": "Sohbetten n8n",
        "v": "Kendi n8n’inizle StarkLLM, n8n’in MCP erişimi üzerinden iş akışlarınızı listeleyebilir, açıklayabilir, oluşturabilir, değiştirebilir ve test edebilir. Bir iş akışını etkinleştirmeden ya da silmeden önce sorar ve her değişiklikten önce yedek alır. n8n ayrı bir programdır; StarkLLM onu içermez."
      }
    ],
    "themes": [
      {
        "k": "Varsayılan: Karalama Gece",
        "v": "Hiç tema seçmemiş olan herkes StarkLLM’i Karalama Gece temasıyla görür."
      }
    ]
  }
};
