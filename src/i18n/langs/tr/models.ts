// /models "Which AI model is right for me?" (tr). English source and the type: src/i18n/models.ts.
import type { ModelsText } from '../../models';

const t: ModelsText = {
  nav: 'Hangi model?',
  title: 'Bana hangi yapay zekâ modeli uygun? | StarkLLM',
  description: 'Mektuplarınıza, uzun belgelerinize, mektup fotoğraflarınıza veya küçük bir bilgisayara hangi yapay zekâ modeli uyar: StarkLLM modelleri karşılaştırmalı, indirme boyutu ve bilgisayarınızın neye ihtiyaç duyduğuyla.',
  eyebrow: 'Modeller',
  h1: 'Bana hangi yapay zekâ modeli uygun?',
  lede: 'StarkLLM ilk açılışta bilgisayarınıza bakar ve ona uyan bir model seçer. Modeli istediğiniz zaman değiştirebilirsiniz. Bu sayfa hangi modelin hangi iş için uygun olduğunu gösterir. Her model kendi bilgisayarınızda çalışır.',
  tableH: 'Yapmak istediğinize göre',
  cols: ['İstediğiniz şey …', 'Model', 'İndirme', 'Bilgisayarınızın ihtiyacı'],
  rows: {
    letters: { want: 'Sıradan bir dizüstü bilgisayarda mektuplar, faturalar ve son tarihler', needs: '8 GB bellek. Ekran kartı gerekmez.', note: 'StarkLLM onu çoğu dizüstü bilgisayarda seçer. Tutarlar, tarihler ve kısa yanıtlar için iyidir.' },
    long: { want: 'Uzun belgeler ve sözleşmeler, daha özenli yanıtlar', needs: '11 GB video belleği olan bir ekran kartı veya 16 GB belleği olan bir Mac.', note: 'StarkLLM onu bu tür bilgisayarlarda seçer. Yanıtları küçük modelinkinden daha özenlidir.' },
    best: { want: 'En özenli yanıtlar, web görevleri ve terminal', needs: '20 GB video belleği olan bir ekran kartı veya 32 GB belleği olan bir Mac.', note: 'StarkLLM onu bu tür bilgisayarlarda seçer. Web görevleri ve terminal, bu boyutta veya daha büyük bir modelle en iyi çalışır.' },
    photos: { want: 'Mektupların fotoğrafları ve taramaları', needs: 'Küçük: 8 GB bellek. Orta: 11 GB video belleği. Büyük: 20 GB video belleği.', note: 'Bir görsel modeli fotoğrafı okur; sonra sohbet modeli yanıt verir. StarkLLM onu, ilk kez fotoğraf veya tarama eklediğinizde indirir.' },
    small: { want: 'Eski veya küçük bir bilgisayar', needs: 'En az 4 GB bellek, 8 GB daha iyidir.', note: 'En küçük ve en hızlı model. Belgelerde daha çok hata yapar: yanıtlarını kontrol edin.' },
  },
  changeH: 'Model nasıl değiştirilir',
  change: 'Modeli model seçicide seçin (Yapay Zeka Modeli, kenar çubuğunun sol altında). Model Merkezi modelleri listeler ve bilgisayarınıza uyup uymadıklarını gösterir. Yeni model, bir sonraki sorunuzdan itibaren yanıt verir; sohbetleriniz kalır.',
  knowH: 'Bilmekte fayda var',
  know: [
    'Daha büyük bir model daha özenli yanıt verir, ama daha yavaştır ve daha çok bellek ister.',
    'Açılıştan sonraki ilk yanıt daha uzun sürer: önce model yüklenir.',
    'Buradaki her model yanılabilir. Önemli bir tarihi veya tutarı mektuptan kontrol edin.',
    'Modeller bilgisayarınızda Ollama ile çalışır. İndirdikten sonra internet olmadan çalışırlar.',
  ],
  modH: 'Güvenlik eğitimi kaldırılmış modeller (“uncensored”)',
  mod: [
    'Bazı kişiler, güvenlik eğitimi kaldırılmış veya zayıflatılmış açık modellerin kopyalarını paylaşır. Bunlara çoğunlukla “uncensored” veya “abliterated” denir.',
    'StarkLLM bu tür modelleri sunmaz, listelemez ve önermez; kendiliğinden de hiçbirini seçmez. Birini adıyla kurarsanız, listemizin dışındaki diğer modeller gibi çalışır.',
    'Unutmayın: böyle bir model daha az reddeder, bu yüzden zararlı veya yanlış yanıtlar vermesi daha kolaydır. Onu kontrol etmedik ve tanımadığımız kişilerden geliyor. Modelleri yalnızca güvendiğiniz kaynaklardan kurun.',
  ],
  source: 'Boyutlar ve gereksinimler StarkLLM 2.9’un Model Merkezi bölümündeki gibidir.',
};
export default t;
