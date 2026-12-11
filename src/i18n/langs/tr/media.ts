// Uygulama ekran görüntülerinin alternatif metinleri ve videoların başlıkları/altyazıları, medya adına göre (README.md, "Media").
// Dosyalar bu dildeki yayımlanmış 2.6.0 sürümünden gelir: src/assets/media/tr/tr-<ad>.png ve
// public/media/video/tr-<ad>.{webm,mp4,jpg,vtt}. Bir dosya henüz yoksa sayfa bu metinle bir yer tutucu gösterir.
export default {
  shots: {
    '01-home': 'StarkLLM başlangıç sayfası: mektuplarda bulunan yaklaşan son tarihler ve ödeme tarihleri, her biri tutarı ve sayfasıyla, ayrıca en yeni belgeler',
    '02-inbox': 'StarkLLM gelen kutusu: her mektup için gönderen, tutarlar ve son tarihle bir kart; ödemeden önce kontrol edilmesi gereken mektuplarda bir uyarı',
    '03-chat-sources': 'StarkLLM sohbeti: bir mektupla ilgili soru tutar ve son ödeme tarihiyle yanıtlanıyor, yanıtın altında kaynaklar',
    '04-source-page': 'Kendi sayfasında açılmış bir kaynak; yanıtın dayandığı pasaj işaretli',
    '05-scam-warning': 'Bir yanıtın üstünde bir uyarı: mektup yapay zekâ asistanlarına yönelik gizli bir not içeriyor; StarkLLM bu notu dikkate almadı ve ödemeden önce mektubu gönderenle kontrol etmeyi öneriyor',
    '06-book-summary': 'Bölüm özetlerinden oluşturulmuş, bütün bir kitap hakkında bir yanıt ve kapsadığı sayfalar',
    '07-image-question': 'Yapıştırılmış bir ekran görüntüsü hakkında soru; yanıtı bilgisayardaki bir görsel modeli veriyor',
    '08-recording': 'Zaman damgalarıyla metne dönüştürülmüş bir toplantı kaydı ve onunla ilgili bir soru',
    '09-web-task': 'StarkLLM tarayıcı penceresinde adres çubuğuyla bir web görevi; adımlar sayfanın yanında listeleniyor',
    '10-terminal': 'Bir proje klasöründe Terminal: bir dosya değişikliği yapılmadan önce gösteriliyor, izin vermek veya vermemek için düğmelerle',
    '11-compare-models': 'Modelleri karşılaştır: aynı soruya iki yerel modelin yan yana verdiği yanıtlar',
    '12-settings-phone': 'Ayarlar, Telefon: “Evden uzaktayken de (aktarıcı üzerinden)” anahtarıyla eşleştirilmiş bir Android telefon',
    '13-privacy-network': 'Ayarlar, Gizlilik ve ağ: zamanı, sunucusu ve amacıyla her bağlantının listesi ve düzeyleriyle gizlilik anahtarı',
    '14-themes': 'Ayarlar, Görünüm: tema galerisi, bir açık ve bir koyu tema',
    '15-settings-models': 'Ayarlar, Model ve Üretim: yerel sohbet modeli, bu bilgisayara uyup uymadığı ve üretim ayarları',
    'phone-01-chat': 'Android için StarkLLM uygulaması: elektrik faturası hakkında bir soru ve bilgisayarın tutar, son ödeme tarihi ve kaynaklarla verdiği yanıt, ardından bir kargo hatırlatması için dolandırıcılık uyarısı',
    'phone-02-home': 'Android için StarkLLM uygulaması: yaklaşan son tarihler, en yeni mektuplar ve bir dolandırıcılık uyarısıyla ana ekran',
  },
  videos: {
    'v1-letter-answer': { title: 'Bir mektup, bir soru, kaynağıyla bir yanıt', caption: 'Bir mektup eklenir. Yanıt tutarı ve tarihi söyler; kaynağa tıklayınca ilgili sayfa açılır.' },
    'v2-web-task': { title: 'Bir web görevi', caption: 'StarkLLM bir siteyi kendi tarayıcı penceresinde açar, sayfalar arasında tıklayarak ilerler ve bağlantıyla birlikte yanıt verir.' },
    'v3-terminal': { title: 'Terminal: kod yardımı', caption: 'Bir değişiklik önce gösterilir, onayınızdan sonra çalışır ve “Dosya değişikliklerini geri al” onu geri getirir.' },
    'v4-inbox': { title: 'Gelen kutusu', caption: 'Mektuplar gönderen başına yazışmalara dönüşür: son tarihler, tutarlar ve her birinin geldiği sayfayla.' },
    'v5-privacy': { title: 'Gizlilik ve ağ', caption: 'Her bağlantı listelenir ve gizlilik anahtarının “Çevrimdışı” düzeyi hepsini reddeder.' },
  },
};
