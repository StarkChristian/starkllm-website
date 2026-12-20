// StarkLLM 2.8.4 (tr): news pill, changelog entry, manual section and feature point, translated from the release notes of
// the app (RELEASE_NOTES.md). Nothing of it shows before the GitHub release is 2.8.4 or newer (src/i18n/release281.ts).
export default {
  "tag": "2.8.4'teki yenilikler",
  "pill": "Küçük bilgisayarlarda daha hızlı yanıtlar, daha güvenilir yedekler",
  "title": "Küçük bilgisayarlarda daha hızlı yanıtlar, kontrol edebileceğiniz bir fesih tarihi, daha güvenilir yedekler",
  "notes": "- **Küçük bilgisayarlar.** StarkLLM'in az bellekli bir bilgisayara kurduğu yapay zekâ modeli artık sohbette önce düşünmeden hemen yanıt veriyor. Zaten `qwen3:4b` kullanıyorsanız model sizde kalır ve artık düşüncelerini yanıtın önüne yazmaz. Ekran kartı olmayan bir bilgisayardaki testimizde iki cümle, 7 dakikadan uzun sürmek yerine 7 saniye sürdü.\n- **Sözleşmeyi zamanında feshetmek.** Bir sözleşme tek ve açık bir bitiş tarihi ile tek ve açık bir fesih süresi belirtiyorsa StarkLLM bu bitişten geriye doğru sayar ve bitişi, süreyi ve fesih bildiriminin son gününü, kontrol edebilmeniz için gösterir. Sözleşme kuşkuya yer bırakıyorsa StarkLLM hiçbir gün söylemez ve sözleşmedeki maddeyi gösterir. Süreler listesi artık sözleşmenin bitişini fesih için son gün olarak göstermez. Yanıtlar yapay zekâ modeline bağlıdır ve yine de yanlış olabilir: önemli bir süreyi lütfen sözleşmeden kontrol edin.\n- **Yedekleme.** Belgeler okunurken alınan bir yedek eksiksizdir: StarkLLM arama dizinini, ona hiçbir şey yazılmadığı sırada kopyalar ve her kopyayı denetler. Bunu başaramazsa söyler. StarkLLM hasarlı bir arama dizinini bir sonraki açılışta onarmayı dener. Onarılamazsa yine de şifrelenmiş bir yedek alabilirsiniz: belgeleriniz, sohbetleriniz ve ayarlarınız yedekte bulunur, kayıtlı anılar bulunmaz ve StarkLLM bunu size bildirir.\n- **Şifrelenmiş bir yedeği geri yükleme.** Windows'ta şifrelenmiş bir yedeğin geri yüklenmesi, yeniden başlattıktan sonra bile tamamlanmıyordu. Artık bir sonraki açılışta tamamlanıyor. Bilgisayarınızda hâlâ bekleyen bir geri yükleme varsa bu sürüm açıldığında onu tamamlar: yedekteki veriler şimdiki verilerin yerini alır; şimdiki verileriniz, siz silene kadar bir kopya olarak saklanır.\n- **Ollama olmadan ilk açılış.** “Yine de StarkLLM'i aç” bir giriş sayfası gösteriyordu. Artık uygulamayı açıyor.\n- **Elinizdeki yedekler.** Eski .zip yedeklerini belgeleriniz kadar gizli tutun ya da bu sürümle yeni bir yedek alıp eskileri silin.\n- Yedeği yeni bir bilgisayara geri yükleme: ardından StarkLLM’i tamamen kapatıp yeniden açın. O zamana kadar giriş sayfasını gösterebilir.\n\nBelgeleriniz ve sohbetleriniz olduğu gibi kalır.",
  "manual": {
    "nav": "2.8.4'teki yenilikler",
    "h2": "2.8.4'teki yenilikler",
    "intro": "StarkLLM 2.8.4 ile az bellekli bilgisayarlar hemen yanıt verir, bir sözleşmeyi feshetmek için son gün sözleşmenin bitişinden geriye doğru sayılır ve kontrol edebilmeniz için gösterilir, yedekler de daha iyi denetlenir. 2.8.3'teki tüm yenilikler (aşağıda) geçerliliğini korur."
  },
  "features": {
    "inbox": [
      {
        "k": "Fesih için son gün",
        "v": "Bir sözleşme tek ve açık bir bitiş tarihi ile tek ve açık bir fesih süresi belirtiyorsa StarkLLM bu bitişten geriye doğru sayar ve bitişi, süreyi ve son günü kontrol edebilmeniz için gösterir. Sözleşme kuşkuya yer bırakıyorsa hiçbir gün söylemez ve maddeyi gösterir. Önemli bir süreyi lütfen sözleşmeden kontrol edin."
      }
    ]
  }
};
