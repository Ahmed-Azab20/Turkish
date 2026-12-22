import type { ConfusableTrap, GradedStory, WritingPrompt } from '../types';
import { toTrLower } from '../engine/turkishMorphology';

// =========================================================
// 1. GRADED A1 READING STORIES (Clickable Word Glossary + Quiz)
// =========================================================

export const GRADED_STORIES: GradedStory[] = [
  {
    id: 'story-istanbul',
    unitId: 3,
    titleTr: "İstanbul'da Bir Gün",
    titleAr: 'يوم في إسطنبول',
    levelNoteAr: 'يطبق الزمن الحاضر المستمر، حروف الجر، والساعة التركية.',
    paragraphsTr: [
      "Merhaba! Benim adım Kerim. Ben Mısırlıyım ama şimdi İstanbul'da yaşıyorum. Her sabah saat yedide kalkıyorum ve mutfakta güzel bir kahvaltı yapıyorum. Kahvaltıda peynir, zeytin, yumurta ve sıcak çay var.",
      "Saat sekiz buçukta evden çıkıyorum ve metroya biniyorum. Saat dokuzu çeyrek geçe kursa geliyorum. Sınıfta on iki öğrenci var. Hepimiz Türkçe öğrenmeyi çok seviyoruz.",
      "Dersten sonra arkadaşlarımla Kadıköy'de bir kafeye gidiyoruz. Orada şekersiz Türk kahvesi içiyoruz ve Türkçe pratik yapıyoruz. Akşam saat yedide eve dönüyorum."
    ],
    translationAr: [
      'مرحباً! اسمي كريم. أنا مصري ولكنني أعيش الآن في إسطنبول. أستيقظ كل صباح في الساعة السابعة وأعد فطوراً جميلاً في المطبخ. يوجد في الفطور جبن وزيتون وبيض وشاي ساخن.',
      'في الساعة الثامنة والنصف أخرج من البيت وأركب المترو. وفي التاسعة والربع أصل إلى الكورس. يوجد في الفصل اثنا عشر طالباً. كلنا نحب تعلم اللغة التركية كثيراً.',
      'بعد الدرس نذهب مع أصدقائي إلى مقهى في كاديكوي. نشرب هناك قهوة تركية بدون سكر ونتدرب على التركية. وفي الساعة السابعة مساءً أعود إلى البيت.'
    ],
    glossary: {
      merhaba: { ar: 'مرحباً' },
      benim: { ar: 'ملكي / لي', breakdown: 'ben + im' },
      adım: { ar: 'اسمي', breakdown: 'ad + ım (ملكية المتكلم)' },
      mısırlıyım: { ar: 'أنا مصري', breakdown: 'Mısır + lı + y + ım' },
      şimdi: { ar: 'الآن' },
      "istanbul'da": { ar: 'في إسطنبول', breakdown: "İstanbul + 'da (حالة التواجد)" },
      yaşıyorum: { ar: 'أعيش', breakdown: 'yaşa → yaşı + yor + um (تضييق صوتي)' },
      sabah: { ar: 'صباح' },
      yedide: { ar: 'في السابعة', breakdown: 'yedi + de' },
      kalkıyorum: { ar: 'أستيقظ', breakdown: 'kalk + ı + yor + um' },
      mutfakta: { ar: 'في المطبخ', breakdown: 'mutfak + ta (تشديد k→t)' },
      kahvaltı: { ar: 'فطور' },
      yapıyorum: { ar: 'أعد / أفعل', breakdown: 'yap + ı + yor + um' },
      kahvaltıda: { ar: 'في الفطور', breakdown: 'kahvaltı + da' },
      peynir: { ar: 'جبن' },
      zeytin: { ar: 'زيتون' },
      yumurta: { ar: 'بيض' },
      sıcak: { ar: 'ساخن' },
      buçukta: { ar: 'في النصف', breakdown: 'buçuk + ta (تشديد k→t)' },
      evden: { ar: 'من البيت', breakdown: 'ev + den' },
      çıkıyorum: { ar: 'أخرج', breakdown: 'çık + ı + yor + um' },
      metroya: { ar: 'إلى المترو', breakdown: 'metro + y + a (حماية y)' },
      biniyorum: { ar: 'أركب', breakdown: 'bin + i + yor + um (يأخذ -(y)A)' },
      dokuzu: { ar: 'التاسعة (مع geçe)', breakdown: 'dokuz + u (مفعول به للساعة)' },
      çeyrek: { ar: 'ربع' },
      geçe: { ar: 'و (للمواعيد)' },
      kursa: { ar: 'إلى الكورس', breakdown: 'kurs + a' },
      geliyorum: { ar: 'آتي / أصل', breakdown: 'gel + i + yor + um' },
      sınıfta: { ar: 'في الفصل', breakdown: 'sınıf + ta (تشديد f→t)' },
      öğrenci: { ar: 'طالب (مفرد بعد رقم!)' },
      hepimiz: { ar: 'كلنا / جميعنا' },
      öğrenmeyi: { ar: 'التعلم (مع sevmek)', breakdown: 'öğren + me + y + i' },
      seviyoruz: { ar: 'نحب', breakdown: 'sev + i + yor + uz' },
      dersten: { ar: 'من الدرس (قبل sonra)', breakdown: 'ders + ten (تشديد s→t)' },
      sonra: { ar: 'بعد' },
      arkadaşlarımla: { ar: 'مع أصدقائي', breakdown: 'arkadaş + lar + ım + la' },
      kafeye: { ar: 'إلى المقهى', breakdown: 'kafe + y + e' },
      gidiyoruz: { ar: 'نذهب', breakdown: 'git → gid + i + yor + uz (تليين t→d)' },
      orada: { ar: 'هناك' },
      şekersiz: { ar: 'بدون سكر', breakdown: 'şeker + siz' },
      kahvesi: { ar: 'قهوة (إضافة نكرة)', breakdown: 'kahve + si' },
      içiyoruz: { ar: 'نشرب', breakdown: 'iç + i + yor + uz' },
      dönüyorum: { ar: 'أعود', breakdown: 'dön + ü + yor + um' }
    },
    questions: [
      {
        id: 'st1-q1',
        promptAr: 'في أي ساعة يخرج كريم من البيت كل صباح؟',
        options: ['07:00', '08:30', '09:15', '19:00'],
        answer: '08:30',
        explanationAr: 'ذكر النص: Saat sekiz buçukta evden çıkıyorum (يخرج في الثامنة والنصف).'
      },
      {
        id: 'st1-q2',
        promptAr: 'بأي وسيلة مواصلات يذهب كريم إلى الكورس؟',
        options: ['بالحافلة (otobüs)', 'بالمترو (metro)', 'بالتاكسي (taksi)', 'مشياً على الأقدام'],
        answer: 'بالمترو (metro)',
        explanationAr: 'ذكر النص: metroya biniyorum (يركب المترو).'
      },
      {
        id: 'st1-q3',
        promptAr: 'كيف يشرب كريم وزملاؤه القهوة التركية بعد الدرس؟',
        options: ['بسكر كثير', 'بحليب', 'بدون سكر', 'لا يشربون قهوة'],
        answer: 'بدون سكر',
        explanationAr: 'ذكر النص: şekersiz Türk kahvesi içiyoruz (بدون سكر).'
      }
    ]
  },
  {
    id: 'story-family',
    unitId: 4,
    titleTr: "Ali'nin Ailesi ve Yeni Evi",
    titleAr: 'عائلة علي وبيته الجديد',
    levelNoteAr: 'يطبق لواحق الملكية، المضاف والمضاف إليه، والظروف المكانية.',
    paragraphsTr: [
      "Ali'nin ailesi geçen ay yeni bir eve taşındı. Evleri büyük bir parkın tam karşısında ve dördüncü katta. Evde üç oda, geniş bir salon ve aydınlık bir mutfak var.",
      "Salonun ortasında mavi bir halı, pencerenin önünde ise büyük bir koltuk duruyor. Ali'nin odası mutfağın yanında. Odasının içinde çalışma masası, kitaplık ve yeni bir bilgisayar var.",
      "Ali'nin babası doktor, annesi ise İngilizce öğretmeni. Küçük kız kardeşi Zeynep masanın üstünde resim yapıyor. Onların kedisi Pamuk yatağın altında uyuyor."
    ],
    translationAr: [
      'انتقلت عائلة علي الشهر الماضي إلى بيت جديد. بيتهم يقع مقابل حديقة كبيرة تماماً وفي الطابق الرابع. يوجد في البيت ثلاث غرف وصالة واسعة ومطبخ مضيء.',
      'في وسط الصالة توجد سجادة زرقاء، وأمام النافذة توجد كنبة كبيرة. غرفة علي بجانب المطبخ. داخل غرفته توجد طاولة دراسة ومكتبة كتب وحاسوب جديد.',
      'والد علي طبيب، وأمه معلمة لغة إنجليزية. أخته الصغيرة زينب ترسم فوق الطاولة. وقطتهم باموك تنام تحت السرير.'
    ],
    glossary: {
      "ali'nin": { ar: 'الخاص بعلي', breakdown: "Ali + 'nin (مضاف إليه)" },
      ailesi: { ar: 'عائلته', breakdown: 'aile + si (ملكية الغائب)' },
      geçen: { ar: 'الماضي' },
      taşındı: { ar: 'انتقل للسكن', breakdown: 'taşın + dı (ماضي)' },
      evleri: { ar: 'بيتهم', breakdown: 'ev + leri (ملكية Onların)' },
      parkın: { ar: 'الحديقة (مضاف إليه)', breakdown: 'park + ın' },
      karşısında: { ar: 'مقابل / قصاد', breakdown: 'karşı + sı + n + da' },
      dördüncü: { ar: 'الرابع', breakdown: 'dört → dörd + üncü (تليين t→d)' },
      katta: { ar: 'في الطابق', breakdown: 'kat + ta (تشديد t+t)' },
      geniş: { ar: 'واسع' },
      aydınlık: { ar: 'مضيء / منور', breakdown: 'aydın + lık' },
      salonun: { ar: 'الصالة (مضاف إليه)', breakdown: 'salon + un' },
      ortasında: { ar: 'في وسط', breakdown: 'orta + sı + n + da' },
      halı: { ar: 'سجادة' },
      pencerenin: { ar: 'النافذة (مضاف إليه)', breakdown: 'pencere + nin' },
      önünde: { ar: 'أمام', breakdown: 'ön + ü + n + de' },
      koltuk: { ar: 'كنبة / مقعد' },
      odası: { ar: 'غرفته', breakdown: 'oda + sı' },
      mutfağın: { ar: 'المطبخ (مضاف إليه)', breakdown: 'mutfak → mutfağ + ın (تليين k→ğ)' },
      yanında: { ar: 'بجانب', breakdown: 'yan + ı + n + da' },
      odasınin: { ar: 'غرفته (مضاف إليه)', breakdown: 'oda + sı + nın' },
      odasının: { ar: 'غرفته (مضاف إليه)', breakdown: 'oda + sı + nın' },
      içinde: { ar: 'داخل', breakdown: 'iç + i + n + de' },
      kitaplık: { ar: 'مكتبة كتب', breakdown: 'kitap + lık' },
      babası: { ar: 'والده', breakdown: 'baba + sı' },
      annesi: { ar: 'والدته', breakdown: 'anne + si' },
      öğretmeni: { ar: 'معلمة (إضافة نكرة)', breakdown: 'öğretmen + i' },
      üstünde: { ar: 'فوق', breakdown: 'üst + ü + n + de' },
      kedisi: { ar: 'قطتهم', breakdown: 'kedi + si' },
      yatağın: { ar: 'السرير (مضاف إليه)', breakdown: 'yatak → yatağ + ın (تليين k→ğ)' },
      altında: { ar: 'تحت', breakdown: 'alt + ı + n + da' },
      uyuyor: { ar: 'ينام', breakdown: 'uyu + yor' }
    },
    questions: [
      {
        id: 'st2-q1',
        promptAr: 'في أي طابق يقع بيت عائلة علي الجديد؟',
        options: ['الطابق الأول', 'الطابق الثالث', 'الطابق الرابع', 'الطابق الخامس'],
        answer: 'الطابق الرابع',
        explanationAr: 'ذكر النص: dördüncü katta (في الطابق الرابع).'
      },
      {
        id: 'st2-q2',
        promptAr: 'أين تنام القطة باموك؟',
        options: ['فوق الطاولة', 'أمام النافذة', 'تحت السرير', 'في المطبخ'],
        answer: 'تحت السرير',
        explanationAr: 'ذكر النص: yatağın altında uyuyor (تنام تحت السرير).'
      },
      {
        id: 'st2-q3',
        promptAr: 'ما مهنة والدة علي؟',
        options: ['طبيبة', 'معلمة لغة إنجليزية', 'مهندسة', 'صحفية'],
        answer: 'معلمة لغة إنجليزية',
        explanationAr: 'ذكر النص: annesi ise İngilizce öğretmeni.'
      }
    ]
  },
  {
    id: 'story-antalya',
    unitId: 6,
    titleTr: "Antalya'ya Güzel Bir Tatil",
    titleAr: 'عطلة جميلة في أنطاليا',
    levelNoteAr: 'يطبق الزمن الماضي المحدد للأفعال، الماضي للجملة الاسمية، والمقارنة.',
    paragraphsTr: [
      "Geçen yaz ailemle uçakla Antalya'ya gittik. Hava İstanbul'dan daha sıcaktı ama deniz harikaydı. Otelimiz plaja çok yakındı ve odamız çok temizdi.",
      "İlk gün bütün gün denizde yüzdük ve sahilde dinlendik. Akşam eski şehirde yürüdük, çok lezzetli balık yedik ve fotoğraf çektik. Dondurma da çok güzeldi.",
      "Üçüncü gün bir tekne turuna katıldık. Hiç yorulmadık çünkü tatil çok eğlenceliydi. Gelecek yaz tekrar Antalya'ya gideceğiz!"
    ],
    translationAr: [
      'في الصيف الماضي ذهبنا مع عائلتي بالطائرة إلى أنطاليا. كان الطقس أحرّ من إسطنبول لكن البحر كان رائعاً. فندقنا كان قريباً جداً من الشاطئ وغرفتنا كانت نظيفة جداً.',
      'في اليوم الأول سبحنا في البحر طوال اليوم واسترحنا على الساحل. وفي المساء مشينا في المدينة القديمة وأكلنا سمكاً لذيذاً جداً والتقطنا صوراً. وكان الآيس كريم أيضاً جميلاً جداً.',
      'في اليوم الثالث شاركنا في جولة بالقارب. لم نتعب أبداً لأن العطلة كانت ممتعة جداً. في الصيف القادم سنذهب إلى أنطاليا مجدداً!'
    ],
    glossary: {
      yaz: { ar: 'صيف' },
      ailemle: { ar: 'مع عائلتي', breakdown: 'aile + m + le' },
      uçakla: { ar: 'بالطائرة', breakdown: 'uçak + la' },
      gittik: { ar: 'ذهبنا', breakdown: 'git + ti + k (Biz في الماضي = k!)' },
      "istanbul'dan": { ar: 'من إسطنبول (للمقارنة)', breakdown: "İstanbul + 'dan" },
      daha: { ar: 'أكثر (مقارنة)' },
      sıcaktı: { ar: 'كان حاراً', breakdown: 'sıcak + tı (ماضي اسمي + تشديد)' },
      harikaydı: { ar: 'كان رائعاً', breakdown: 'harika + y + dı (حماية y في الماضي الاسمي)' },
      otelimiz: { ar: 'فندقنا', breakdown: 'otel + imiz' },
      plaja: { ar: 'إلى الشاطئ', breakdown: 'plaj + a' },
      yakındı: { ar: 'كان قريباً', breakdown: 'yakın + dı' },
      temizdi: { ar: 'كان نظيفاً', breakdown: 'temiz + di' },
      yüzdük: { ar: 'سبحنا', breakdown: 'yüz + dü + k' },
      dinlendik: { ar: 'استرحنا', breakdown: 'dinlen + di + k' },
      yürüdük: { ar: 'مشينا', breakdown: 'yürü + dü + k' },
      yedik: { ar: 'أكلنا', breakdown: 'ye + di + k' },
      çektik: { ar: 'التقطنا (صوراً)', breakdown: 'çek + ti + k' },
      katıldık: { ar: 'شاركنا', breakdown: 'katıl + dı + k' },
      yorulmadık: { ar: 'لم نتعب', breakdown: 'yorul + ma + dı + k (مع hiç)' },
      çünkü: { ar: 'لأن (للسبب)' },
      eğlenceliydi: { ar: 'كان ممتعاً', breakdown: 'eğlence + li + y + di' },
      gideceğiz: { ar: 'سنذهب', breakdown: 'git → gid + ecek → eceğ + iz (مستقبل)' }
    },
    questions: [
      {
        id: 'st3-q1',
        promptAr: 'كيف سافرت العائلة إلى أنطاليا؟',
        options: ['بالسيارة', 'بالقطار', 'بالطائرة', 'بالسفينة'],
        answer: 'بالطائرة',
        explanationAr: 'ذكر النص: uçakla Antalya\'ya gittik (بالطائرة).'
      },
      {
        id: 'st3-q2',
        promptAr: 'ماذا فعلت العائلة في اليوم الثالث؟',
        options: ['عادوا إلى إسطنبول', 'شاركوا في جولة بالقارب', 'ذهبوا إلى المستشفى', 'تسوقوا في المول'],
        answer: 'شاركوا في جولة بالقارب',
        explanationAr: 'ذكر النص: Üçüncü gün bir tekne turuna katıldık.'
      },
      {
        id: 'st3-q3',
        promptAr: 'لماذا لم تتعب العائلة خلال الرحلة؟',
        options: ['لأن الطقس كان بارداً', 'لأنهم لم يخرجوا من الفندق', 'لأن العطلة كانت ممتعة جداً', 'لأن الرحلة كانت يوماً واحداً'],
        answer: 'لأن العطلة كانت ممتعة جداً',
        explanationAr: 'ذكر النص: Hiç yorulmadık çünkü tatil çok eğlenceliydi.'
      }
    ]
  },
  {
    id: 'story-bazaar',
    unitId: 5,
    titleTr: "Kapalıçarşı'da Alışveriş",
    titleAr: 'التسوق في السوق المسقوف',
    levelNoteAr: 'يطبق اللاحقة -ki، الروابط، وأسلوب التسوق والاقتراح.',
    paragraphsTr: [
      "Bugün cumartesi, bu yüzden arkadaşımla Kapalıçarşı'ya gittik. Çarşıdaki dükkanlar çok renkli ve kalabalıktı. Ben annem için güzel bir şal aradım.",
      "Vitrindeki kırmızı şalı çok beğendim ama biraz pahalıydı. Satıcı bize sıcak elma çayı ikram etti ve biraz indirim yaptı. Benim şalım kırmızı, arkadaşımınki ise mavi.",
      "Alışverişten sonra çok acıktık. Arkadaşım bana 'Hadi şu lokantada yemek yiyelim!' dedi. Çok güzel bir gün geçirdik."
    ],
    translationAr: [
      'اليوم هو السبت، لذلك ذهبت مع صديقي إلى السوق المسقوف. الدكاكين التي في السوق كانت ملونة ومزدحمة جداً. بحثتُ عن شال جميل من أجل أمي.',
      'أعجبني جداً الشال الأحمر الذي في الواجهة لكنه كان غالياً قليلاً. قدّم لنا البائع شاي تفاح ساخناً وعمل لنا خصماً بسيطاً. شالي أحمر، أما الخاص بصديقي فأزرق.',
      'بعد التسوق جعنا كثيراً. قال لي صديقي: "هيا نأكل في ذلك المطعم!" قضينا يوماً جميلاً جداً.'
    ],
    glossary: {
      cumartesi: { ar: 'السبت' },
      çarşıdaki: { ar: 'الذي في السوق', breakdown: 'çarşı + da + ki' },
      dükkanlar: { ar: 'دكاكين / محلات', breakdown: 'dükkan + lar' },
      renkli: { ar: 'ملون', breakdown: 'renk + li' },
      kalabalıktı: { ar: 'كان مزدحماً', breakdown: 'kalabalık + tı' },
      için: { ar: 'من أجل' },
      aradım: { ar: 'بحثتُ', breakdown: 'ara + dı + m' },
      vitrindeki: { ar: 'الذي في الواجهة', breakdown: 'vitrin + de + ki' },
      şalı: { ar: 'الشال (مفعول به محدد)', breakdown: 'şal + ı' },
      beğendim: { ar: 'أعجبني', breakdown: 'beğen + di + m' },
      pahalıydı: { ar: 'كان غالياً', breakdown: 'pahalı + y + dı' },
      satıcı: { ar: 'البائع', breakdown: 'sat + ıcı' },
      indirim: { ar: 'خصم / تخفيض' },
      arkadaşımınki: { ar: 'الخاص بصديقي', breakdown: 'arkadaş + ım + ın + ki' },
      alışverişten: { ar: 'من التسوق (قبل sonra)', breakdown: 'alışveriş + ten' },
      acıktık: { ar: 'جعنا', breakdown: 'acık + tı + k' },
      yiyelim: { ar: 'هيا نأكل / لنأكل', breakdown: 'ye → yiy + elim (صيغة الاقتراح)' },
      geçirdik: { ar: 'قضينا', breakdown: 'geçir + di + k' }
    },
    questions: [
      {
        id: 'st4-q1',
        promptAr: 'لمن اشترى المتحدث الشال الأحمر؟',
        options: ['لأخته', 'لأمه', 'لصديقه', 'لأستاذه'],
        answer: 'لأمه',
        explanationAr: 'ذكر النص: Ben annem için güzel bir şal aradım (من أجل أمي).'
      },
      {
        id: 'st4-q2',
        promptAr: 'ما لون الشال الذي اشتراه صديقه؟',
        options: ['أحمر', 'أسود', 'أزرق', 'أخضر'],
        answer: 'أزرق',
        explanationAr: 'ذكر النص: arkadaşımınki ise mavi (الخاص بصديقي أزرق).'
      },
      {
        id: 'st4-q3',
        promptAr: 'ماذا قدّم البائع لهما في الدكان؟',
        options: ['قهوة تركية', 'شاي تفاح ساخن', 'عصير برتقال', 'ماء بارد'],
        answer: 'شاي تفاح ساخن',
        explanationAr: 'ذكر النص: Satıcı bize sıcak elma çayı ikram etti.'
      }
    ]
  }
];

// =========================================================
// 2. WRITING LAB PROMPTS (TÖMER A1 Yazma) + MISTAKE DETECTOR
// =========================================================

export const WRITING_PROMPTS: WritingPrompt[] = [
  {
    id: 'wr-intro',
    unitId: 2,
    titleAr: 'عرّف بنفسك وعائلتك',
    titleTr: 'Kendini ve Aileni Tanıt',
    instructionsAr:
      'اكتب فقرة قصيرة تذكر فيها اسمك وعمرك وجنسيتك ومهنتك أو دراستك، وعرفنا بأفراد عائلتك ومهنهم.',
    minWords: 25,
    maxWords: 70,
    helperPhrases: [
      { tr: 'Merhaba, benim adım ...', ar: 'مرحباً، اسمي...' },
      { tr: 'Ben ... yaşındayım ve Mısırlıyım.', ar: 'عمري ... وأنا مصري.' },
      { tr: 'Üniversitede okuyorum.', ar: 'أدرس في الجامعة.' },
      { tr: 'Benim iki kardeşim var.', ar: 'لديّ أخوان.' },
      { tr: 'Babam ..., annem ise ...', ar: 'أبي ... وأما أمي فـ...' }
    ],
    sampleTr:
      "Merhaba! Benim adım Ahmet. Yirmi bir yaşındayım ve Mısırlıyım. Kahire'de yaşıyorum ve üniversitede bilgisayar mühendisliği okuyorum. Dört kişilik bir ailem var. Babam mühendis, annem öğretmen. Bir küçük kardeşim var, o lisede öğrenci. Boş zamanlarımda Türkçe öğrenmeyi çok seviyorum."
  },
  {
    id: 'wr-routine',
    unitId: 3,
    titleAr: 'صف يومك الروتيني مع الساعات',
    titleTr: 'Günlük Rutinim',
    instructionsAr:
      'استخدم الزمن الحاضر المستمر (-(I)yor) مع الساعات (Saat kaçta?) لوصف يومك من الاستيقاظ حتى النوم.',
    minWords: 30,
    maxWords: 80,
    helperPhrases: [
      { tr: 'Her sabah saat yedide kalkıyorum.', ar: 'أستيقظ كل صباح في السابعة.' },
      { tr: 'Kahvaltıdan sonra evden çıkıyorum.', ar: 'بعد الفطور أخرج من البيت.' },
      { tr: 'Saat dokuzdan beşe kadar ...', ar: 'من التاسعة حتى الخامسة...' },
      { tr: 'Akşamları kitap okumayı seviyorum.', ar: 'أحب قراءة الكتب مساءً.' },
      { tr: 'Gece on birde uyuyorum.', ar: 'أنام في الحادية عشرة ليلاً.' }
    ],
    sampleTr:
      "Her sabah saat yedi buçukta kalkıyorum. Önce yüzümü yıkıyorum ve mutfakta kahvaltı yapıyorum. Saat sekizi çeyrek geçe evden çıkıyorum ve otobüse biniyorum. Saat dokuzdan üçe kadar üniversitede derslere giriyorum. Akşam eve dönüyorum, ailemle yemek yiyorum ve bir saat Türkçe çalışıyorum. Gece on bir buçukta uyuyorum."
  },
  {
    id: 'wr-city',
    unitId: 5,
    titleAr: 'تحدث عن مدينتك المفضلة وقارنها بمدينة أخرى',
    titleTr: 'En Sevdiğim Şehir',
    instructionsAr:
      'اوصف مدينتك المفضلة باستخدام الصفات والمقارنة (-dAn daha) والتفضيل (en) والظروف المكانية.',
    minWords: 25,
    maxWords: 75,
    helperPhrases: [
      { tr: 'En sevdiğim şehir ...', ar: 'مدينتي المفضلة هي...' },
      { tr: '... diğer şehirlerden daha büyük.', ar: '... أكبر من المدن الأخرى.' },
      { tr: 'Şehrin ortasında ... var.', ar: 'في وسط المدينة يوجد...' },
      { tr: 'Yazın hava çok sıcak oluyor.', ar: 'في الصيف يكون الجو حاراً.' },
      { tr: 'Bana göre ...', ar: 'برأيي...' }
    ],
    sampleTr:
      "Bana göre en güzel şehir İskenderiye. İskenderiye, Kahire'den daha sakin ve havası yazın daha serin. Şehrin yanında uzun ve masmavi bir deniz var. Sahilde yürümekten ve taze balık yemekten çok hoşlanıyorum. Kütüphanesi de çok ünlü ve güzel."
  },
  {
    id: 'wr-weekend',
    unitId: 6,
    titleAr: 'ماذا فعلت في عطلة نهاية الأسبوع الماضي؟',
    titleTr: 'Geçen Hafta Sonu Ne Yaptım?',
    instructionsAr:
      'استخدم الزمن الماضي المحدد للأفعال (-dI/-tI) والماضي للجملة الاسمية (-(y)dI) لوصف عطلتك الماضية.',
    minWords: 25,
    maxWords: 75,
    helperPhrases: [
      { tr: 'Geçen hafta sonu çok güzeldi.', ar: 'كانت العطلة الماضية جميلة جداً.' },
      { tr: 'Cumartesi sabahı arkadaşlarımla buluştum.', ar: 'صباح السبت التقيت بأصدقائي.' },
      { tr: 'Beraber kahve içtik ve konuştuk.', ar: 'شربنا القهوة معاً وتحدثنا.' },
      { tr: 'Pazar günü evde dinlendim.', ar: 'يوم الأحد استرحت في البيت.' },
      { tr: 'Hiç sıkılmadım çünkü ...', ar: 'لم أملّ أبداً لأن...' }
    ],
    sampleTr:
      "Geçen hafta sonu hava çok güneşliydi. Cumartesi sabahı erken kalktım ve arkadaşlarımla parkta buluştum. Önce beraber kahvaltı yaptık, sonra sinemaya gittik. Film çok komikti. Pazar günü dışarı çıkmadım çünkü biraz yorgundum. Evde kitap okudum ve Türkçe derslerimi tekrar ettim."
  },
  {
    id: 'wr-invite',
    unitId: 6,
    titleAr: 'اكتب رسالة دعوة لصديقك',
    titleTr: 'Arkadaşına Davet Mesajı',
    instructionsAr:
      'اكتب رسالة قصيرة لصديقك تقترح فيها اللقاء باستخدام صيغة الاقتراح (-(y)AlIm) وحدد المكان والساعة.',
    minWords: 20,
    maxWords: 60,
    helperPhrases: [
      { tr: 'Selam ..., nasılsın?', ar: 'أهلاً ...، كيف حالك؟' },
      { tr: 'Yarın akşam boş musun?', ar: 'هل أنت متفرغ مساء الغد؟' },
      { tr: 'Beraber kahve içelim mi?', ar: 'هل نشرب القهوة معاً؟' },
      { tr: 'Saat altıda ... önünde buluşalım.', ar: 'لنلتقِ في السادسة أمام...' },
      { tr: 'Görüşmek üzere!', ar: 'أراك قريباً!' }
    ],
    sampleTr:
      "Selam Ali, nasılsın? Uzun zamandır görüşmedik. Yarın akşam boş musun? Hava çok güzel olacak, sahildeki yeni kafede buluşalım ve beraber çay içelim mi? Saat altı buçukta kafenin önünde seni bekleyeceğim. Cevabını bekliyorum, görüşürüz!"
  }
];

export interface WritingCheckReport {
  wordCount: number;
  issues: { found: string; suggestion: string; reasonAr: string }[];
  positivesAr: string[];
  scoreOutOf25: number;
}

const A1_MISTAKE_PATTERNS: {
  regex: RegExp;
  suggestion: string;
  reasonAr: string;
}[] = [
  {
    regex: /\bsaatlar\b/gi,
    suggestion: 'saatler',
    reasonAr: 'كلمة saat استثناء يأخذ التوافق الخفيف دائماً (saatler).',
  },
  {
    regex: /\bkalplar\b/gi,
    suggestion: 'kalpler',
    reasonAr: 'كلمة kalp استثناء يأخذ التوافق الخفيف دائماً (kalpler).',
  },
  {
    regex: /\b(bene|sene)\b/gi,
    suggestion: 'bana / sana',
    reasonAr: 'الضميران Ben و Sen مع -(y)A يتحولان شاذّاً إلى bana و sana.',
  },
  {
    regex: /\bgitiyorum\b/gi,
    suggestion: 'gidiyorum',
    reasonAr: 'الفعل gitmek يلين حرفه t إلى d في الزمن الحاضر المستمر (gidiyorum).',
  },
  {
    regex: /\b(mutfakda|sınıfda|parkda|otobüsde|ofisde|işde|ağaçda|katda)\b/gi,
    suggestion: 'mutfakta / sınıfta / parkta / otobüste / ofiste / işte / ağaçta / katta',
    reasonAr: 'تطبيق قاعدة Fıstıkçı Şahap: تحول d إلى t بعد الحروف الحادة (f,s,t,k,ç,ş,h,p).',
  },
  {
    regex: /\b(okumak|yüzmek|dinlemek|yazmak|gitmek|yemek|içmek)\s+sev/gi,
    suggestion: '-mayı / -meyi seviyorum',
    reasonAr: 'الفعل sevmek يأخذ دائماً -mayı / -meyi مع الأنشطة وليس -mak / -mek.',
  },
  {
    regex: /\bherkez\b/gi,
    suggestion: 'herkes',
    reasonAr: 'الكلمة الصحيحة تنتهي بحرف s وليس z: herkes.',
  },
  {
    regex: /\bherşey\b/gi,
    suggestion: 'her şey',
    reasonAr: 'كلمة şey تكتب دائماً منفصلة بمسافة في التركية: her şey.',
  },
  {
    regex: /\b(dünki|bugünki)\b/gi,
    suggestion: 'dünkü / bugünkü',
    reasonAr: 'كلمتا dünkü و bugünkü هما الاستثناءان الوحيدان اللذان تتحول فيهما -ki إلى -kü.',
  },
  {
    regex: /\b(odasıda|arabasıda|evide|çantasıda)\b/gi,
    suggestion: 'odasında / arabasında / evinde / çantasında',
    reasonAr: 'يجب وضع حرف الحماية n بعد لاحقة ملكية الغائب قبل حرف الجر.',
  },
  {
    regex: /\b(iki|üç|dört|beş|altı|yedi|sekiz|dokuz|on|çok|birkaç)\s+[a-zçğıİöşü]+(lar|ler)\b/gi,
    suggestion: 'اسم مفرد بدون -lar / -ler',
    reasonAr: 'في اللغة التركية يمنع جمع الاسم بعد الأرقام أو كلمات الكمية (çok / birkaç / kaç).',
  },
  {
    regex: /\b(evde|hasta|mutlu)\s+mi(din|dim|dik|diniz)\b/gi,
    suggestion: 'miydin / mıydım / muyduk / miydiniz',
    reasonAr: 'في سؤال الماضي للجملة الاسمية يجب وضع حرف الحماية y بعد أداة السؤال mI.',
  },
];

export function analyzeTurkishWriting(
  text: string,
  prompt: WritingPrompt
): WritingCheckReport {
  const cleaned = text.trim();
  const words = cleaned ? cleaned.split(/\s+/).filter(Boolean) : [];
  const wordCount = words.length;
  const issues: { found: string; suggestion: string; reasonAr: string }[] = [];

  for (const rule of A1_MISTAKE_PATTERNS) {
    const match = cleaned.match(rule.regex);
    if (match) {
      issues.push({
        found: match[0],
        suggestion: rule.suggestion,
        reasonAr: rule.reasonAr,
      });
    }
  }

  // Check asla/hiç with positive verb heuristic
  const lower = toTrLower(cleaned);
  if (/\b(asla|hiçbir zaman)\b/.test(lower) && !/(mıyor|miyor|muyor|müyor|madım|medim|madı|medi|yok|değil)/.test(lower)) {
    issues.push({
      found: 'asla / hiçbir zaman',
      suggestion: 'استخدم فعلاً منفياً (-mIyor / -mAdI)',
      reasonAr: 'الظرف asla أو hiçbir zaman يتطلب دائماً فعلاً منفياً في اللغة التركية.',
    });
  }

  const positivesAr: string[] = [];
  if (wordCount >= prompt.minWords) {
    positivesAr.push(`طول النص ممتاز (${wordCount} كلمة، حققت الحد الأدنى المطلوب).`);
  }
  if (/[çğışöüÇĞİŞÖÜ]/.test(cleaned)) {
    positivesAr.push('ممتاز! استخدمت الحروف التركية الخاصة بشكل سليم.');
  }
  if (/(yorum|yorsun|yoruz|dım|dim|dum|düm|tım|tim|tum|tüm|dık|dik|tık|tik|alım|elim|ayım|eyim)/i.test(cleaned)) {
    positivesAr.push('وظفت لواحق الأزمنة والضمائر التركية بنجاح.');
  }
  if (/(ve|ama|çünkü|bu yüzden|sonra|önce)/i.test(lower)) {
    positivesAr.push('ربطت الجمل بأدوات ربط طبيعية تجعل الفقرة متماسكة.');
  }

  let score = 10;
  if (wordCount >= prompt.minWords) score += 8;
  else if (wordCount >= Math.floor(prompt.minWords / 2)) score += 4;

  score += Math.min(7, positivesAr.length * 2);
  score -= issues.length * 3;
  score = Math.max(0, Math.min(25, score));

  return { wordCount, issues, positivesAr, scoreOutOf25: score };
}

// =========================================================
// 3. CONFUSABLE TRAPS VISUAL COMPARISON GUIDE (8 Pairs)
// =========================================================

export const CONFUSABLE_TRAPS: ConfusableTrap[] = [
  {
    id: 'trap-da',
    lessonId: 'u2-locative',
    titleAr: 'الفرق بين اللاحقة المتصلة (-dA/-tA) وأداة الربط المنفصلة (da / de)',
    leftLabel: '-da / -de / -ta / -te (متصلة)',
    leftRuleAr: 'حرف الجر "في / على / عند"، تتصل بالكلمة وتتأثر بقاعدة Fıstıkçı Şahap فتتحول إلى -ta / -te.',
    leftExampleTr: 'Ahmet sınıfta. / Kitap masada.',
    leftExampleAr: 'أحمد في الفصل. / الكتاب على الطاولة.',
    rightLabel: 'da / de (منفصلة بمسافة)',
    rightRuleAr: 'أداة عطف بمعنى "أيضاً"، تكتب منفصلة دائماً ولا تتحول أبداً إلى ta / te حتى بعد الحروف الحادة!',
    rightExampleTr: 'Ahmet de geliyor. / Ben de iyiyim.',
    rightExampleAr: 'وأحمد أيضاً قادم. / وأنا أيضاً بخير.',
    quickQuiz: {
      promptAr: 'اختر الجملة الصحيحة لمعنى "ويوسف أيضاً في المكتب":',
      options: ['Yusuf te ofiste.', 'Yusuf de ofisde.', 'Yusuf da ofiste.', 'Yusufta ofiste.'],
      answer: 'Yusuf da ofiste.',
      explanationAr: 'da بمعنى "أيضاً" تكتب منفصلة ولا تتشدد، بينما ofis تنتهي بـ s فتأخذ -te المتصلة: ofiste.',
    },
  },
  {
    id: 'trap-degil-yok',
    lessonId: 'u2-var-yok',
    titleAr: 'الفرق بين النفي بـ değil والنفي بـ yok',
    leftLabel: 'değil (ليس)',
    leftRuleAr: 'تنفي الصفة أو الهوية أو تواجد شخص محدد (عكس الجملة الاسمية المثبتة).',
    leftExampleTr: 'Bu çay sıcak değil. / Ali evde değil.',
    leftExampleAr: 'هذا الشاي ليس ساخناً. / علي ليس في البيت.',
    rightLabel: 'yok (لا يوجد / ليس لديّ)',
    rightRuleAr: 'تنفي وجود شيء في مكان أو امتلاكك له (عكس كلمة var دائماً).',
    rightExampleTr: 'Evde çay yok. / Benim arabam yok.',
    rightExampleAr: 'لا يوجد شاي في البيت. / ليس عندي سيارة.',
    quickQuiz: {
      promptAr: 'أكمل الجملة: "Bugün cüzdanımda hiç para ______."',
      options: ['değil', 'yok', 'değilim', 'mı'],
      answer: 'yok',
      explanationAr: 'ننفي وجود النقود في المحفظة، فنستخدم yok دائماً.',
    },
  },
  {
    id: 'trap-acc-poss',
    lessonId: 'u3-accusative',
    titleAr: 'الفرق بين المفعول به المحدد -(y)I وملكية الغائب -(s)I',
    leftLabel: '-(y)I (المفعول به المحدد)',
    leftRuleAr: 'تعرف الشيء الذي يقع عليه الفعل، وحرف حمايتها بعد الصوتي هو y.',
    leftExampleTr: 'Arabayı yıkıyorum. (أغسل السيارة)',
    leftExampleAr: 'حرف الحماية y = مفعول به للسيارة.',
    rightLabel: '-(s)I (ملكية الغائب Onun)',
    rightRuleAr: 'تنسب الشيء لغائب (له/لها)، وحرف حمايتها بعد الصوتي هو s (وعند إضافة مفعول به نضع n!).',
    rightExampleTr: 'Arabası yeni. / Arabasını yıkıyorum.',
    rightExampleAr: 'سيارته جديدة. / أغسل سيارته (s + n + ı).',
    quickQuiz: {
      promptAr: 'ما المعنى الصحيح لجملة "Annesini arıyor"؟',
      options: ['يتصل بالأم', 'يتصل بأمه (والدته)', 'والدته تتصل', 'أمي تتصل'],
      answer: 'يتصل بأمه (والدته)',
      explanationAr: 'anne + si (أمه) + n (حماية) + i (مفعول به) = يتصل بأمه.',
    },
  },
  {
    id: 'trap-clock',
    lessonId: 'u3-time-clock',
    titleAr: 'الفرق بين Saat kaç? (كم الساعة الآن؟) و Saat kaçta? (في أي ساعة؟)',
    leftLabel: 'Saat kaç? (geçiyor / var)',
    leftRuleAr: 'نستخدمها لمعرفة التوقيت الحالي الآن فقط.',
    leftExampleTr: 'Saat üçü on geçiyor. / Dörde çeyrek var.',
    leftExampleAr: 'الساعة الثالثة وعشر الآن. / الرابعة إلا ربعاً الآن.',
    rightLabel: 'Saat kaçta? (geçe / kala / -dA)',
    rightRuleAr: 'نستخدمها لتحديد موعد حدوث فعل معين (ولا نضع -da بعد geçe أو kala!).',
    rightExampleTr: 'Üçü on geçe geldim. / Dörde çeyrek kala başlıyor.',
    rightExampleAr: 'جئت في الثالثة وعشر. / يبدأ في الرابعة إلا ربعاً.',
    quickQuiz: {
      promptAr: 'أكمل الجملة: "Otobüs saat beşi yirmi ______ kalkıyor."',
      options: ['geçiyor', 'geçe', 'var', 'geçede'],
      answer: 'geçe',
      explanationAr: 'نحدد موعد إقلاع الحافلة مع "و"، فنستخدم geçe (بدون -de).',
    },
  },
  {
    id: 'trap-bazi-birkac',
    lessonId: 'u5-questions-indefinites',
    titleAr: 'الفرق بين bazı (بعض) و birkaç (بضعة / عدة)',
    leftLabel: 'bazı + اسم جمع (-lAr)',
    leftRuleAr: 'كلمة bazı تتبعها الأسماء في صيغة الجمع (-lar / -ler).',
    leftExampleTr: 'Bazı öğrenciler erken geldi.',
    leftExampleAr: 'بعض الطلاب جاؤوا مبكراً.',
    rightLabel: 'birkaç + اسم مفرد (بدون -lAr!)',
    rightRuleAr: 'كلمة birkaç تعامل معاملة الأرقام، فالاسم بعدها مفرد دائماً بدون -lar / -ler.',
    rightExampleTr: 'Birkaç öğrenci erken geldi.',
    rightExampleAr: 'جاء بضعة طلاب مبكراً.',
    quickQuiz: {
      promptAr: 'اختر العبارة الصحيحة لـ "بعد بضعة أيام":',
      options: ['birkaç günler sonra', 'birkaç gün sonra', 'bazı gün sonra', 'birkaç günden sonra'],
      answer: 'birkaç gün sonra',
      explanationAr: 'بعد birkaç يأتي الاسم مفرداً (gün)، ومع المدة المعدودة لا نضع -den قبل sonra.',
    },
  },
  {
    id: 'trap-yarim-bucuk',
    lessonId: 'u2-numbers',
    titleAr: 'الفرق بين yarım و buçuk (كلاهما يعني نصف!)',
    leftLabel: 'yarım (نصف بمفرده)',
    leftRuleAr: 'تستخدم للنصف الواحد فقط بدون أي رقم صحيح قبلها.',
    leftExampleTr: 'Yarım kilo domates / Yarım saat bekledim.',
    leftExampleAr: 'نصف كيلو طماطم / انتظرت نصف ساعة.',
    rightLabel: 'buçuk (ونصف بعد رقم)',
    rightRuleAr: 'تأتي دائماً بعد رقم صحيح (واحد ونصف، ساعتان ونصف، الساعة الخامسة والنصف).',
    rightExampleTr: 'Bir buçuk kilo / Saat beş buçukta.',
    rightExampleAr: 'كيلو ونصف / في الساعة الخامسة والنصف.',
    quickQuiz: {
      promptAr: 'أكمل الجملة: "Marketten üç ______ kilo elma aldım."',
      options: ['yarım', 'buçuk', 'çeyrek', 'ikinci'],
      answer: 'buçuk',
      explanationAr: 'لوجود رقم صحيح (üç) قبل النصف، نستخدم buçuk دائماً.',
    },
  },
  {
    id: 'trap-cunku-buyuzden',
    lessonId: 'u5-postpositions',
    titleAr: 'الفرق بين çünkü (لأن) و bu yüzden (لذلك)',
    leftLabel: 'çünkü (يأتي بعدها السبب)',
    leftRuleAr: 'تبدأ بالنتيجة ثم çünkü ثم تذكر السبب.',
    leftExampleTr: 'Dışarı çıkmadım çünkü hava yağmurluydu.',
    leftExampleAr: 'لم أخرج لأن الطقس كان ممطراً.',
    rightLabel: 'bu yüzden (يأتي بعدها النتيجة)',
    rightRuleAr: 'تبدأ بالسبب ثم bu yüzden ثم تذكر النتيجة.',
    rightExampleTr: 'Hava yağmurluydu, bu yüzden dışarı çıkmadım.',
    rightExampleAr: 'كان الطقس ممطراً، لذلك لم أخرج.',
    quickQuiz: {
      promptAr: 'أكمل الجملة: "Çok çalıştım, ______ sınavdan yüz aldım."',
      options: ['çünkü', 'bu yüzden', 'ama', 'gibi'],
      answer: 'bu yüzden',
      explanationAr: 'الجملة الثانية (النجاح بدرجة 100) هي النتيجة، فنستخدم bu yüzden.',
    },
  },
  {
    id: 'trap-past-y',
    lessonId: 'u6-past-nominal',
    titleAr: 'حرف الحماية (y) في الماضي: ممنوع مع الأفعال وإجباري مع الأسماء!',
    leftLabel: 'الماضي الفعلي (بدون y)',
    leftRuleAr: 'إذا انتهى جذر الفعل بحرف صوتي (oku, uyu, bekle)، نضيف -dı/-di/-du/-dü مباشرة بدون y.',
    leftExampleTr: 'Okudum / Uyudun / Bekledik.',
    leftExampleAr: 'قرأت / نمت / انتظرنا (بدون y!).',
    rightLabel: 'الماضي للجملة الاسمية (بحرف y إجباري!)',
    rightRuleAr: 'إذا انتهى الاسم أو الصفة أو المكان بحرف صوتي (hasta, mutlu, evde)، نضع y قبل -dı/-di.',
    rightExampleTr: 'Hastaydım / Mutluydun / Evdeydik.',
    rightExampleAr: 'كنت مريضاً / كنت سعيداً / كنا في البيت.',
    quickQuiz: {
      promptAr: 'اختر الجملة الصحيحة في الزمن الماضي:',
      options: ['Dün kitap okuydum ve mutludum.', 'Dün kitap okudum ve mutluydum.', 'Dün kitap okudum ve mutludum.', 'Dün kitap okuydum ve mutluydum.'],
      answer: 'Dün kitap okudum ve mutluydum.',
      explanationAr: 'okudum فعل فيأخذ -du مباشرة بدون y، أما mutlu فصفة فتأخذ حرف الحماية y: mutluydum.',
    },
  },
];
