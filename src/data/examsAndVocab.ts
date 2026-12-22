import type { QuizQuestion, SentenceExercise, VocabItem } from '../types';
import { ALL_LESSONS } from './allLessons';

// Extra exam-grade questions (MCQ, Fill-in-the-blank, Error spotting) across all 6 units
export const EXTRA_EXAM_QUESTIONS: QuizQuestion[] = [
  // UNIT 1 EXTRA
  {
    id: 'ex-u1-1',
    lessonId: 'u1-harmony',
    unitId: 1,
    type: 'mcq',
    promptAr: 'أي جمع من التالية صحيح وفقاً لقواعد الاستثناءات في اللغة التركية؟',
    options: ['kalplar', 'hayallar', 'harfler', 'saatlar'],
    answer: 'harfler',
    explanationAr: 'كلمات kalp, hayal, harf, saat كلها استثناءات دخيلة تأخذ -ler الخفيفة: kalpler, hayaller, harfler, saatler.'
  },
  {
    id: 'ex-u1-2',
    lessonId: 'u1-consonants',
    unitId: 1,
    type: 'mcq',
    promptAr: 'ما الصيغة الصحيحة لـ "أنفي" (burun + -um)؟',
    options: ['burunum', 'burnum', 'burunim', 'burnım'],
    answer: 'burnum',
    explanationAr: 'كلمة burun تتعرض لسقوط الحرف الصوتي الثاني (Ünlü Düşmesi) عند إضافة لاحقة صوتية → burnum.'
  },
  {
    id: 'ex-u1-3',
    lessonId: 'u1-consonants',
    unitId: 1,
    type: 'error',
    promptAr: 'اكتشف الجملة التي تحتوي على خطأ إملائي في قاعدة التليين أو التشديد:',
    options: [
      'Ağaçta iki kuş var.',
      'Kitabım çantada.',
      'Saatlar çok yavaş geçiyor.',
      'Sınıfta on öğrenci var.'
    ],
    answer: 'Saatlar çok yavaş geçiyor.',
    explanationAr: 'الخطأ في كلمة Saatlar، والصواب Saatler لأن saat استثناء يأخذ التوافق الخفيف.'
  },
  {
    id: 'ex-u1-4',
    lessonId: 'u1-plural-question',
    unitId: 1,
    type: 'fill',
    promptAr: 'أكمل السؤال بأداة الاستفهام الصحيحة: "Bu senin gözlüğün ______?"',
    promptTr: 'Bu senin gözlüğün ____?',
    answer: 'mü',
    explanationAr: 'آخر حرف صوتي في gözlüğün هو ü، فالتوافق الرباعي يختار mü.'
  },
  {
    id: 'ex-u1-5',
    lessonId: 'u1-greetings',
    unitId: 1,
    type: 'mcq',
    promptAr: 'صديقك غادر منزلك وقال لك "Hoşça kal!". ماذا ترد عليه؟',
    options: ['Hoş bulduk!', 'Güle güle!', 'Rica ederim!', 'Afiyet olsun!'],
    answer: 'Güle güle!',
    explanationAr: 'المغادر يقول Hoşça kal، والشخص الذي يبقى في المكان يرد Güle güle.'
  },
  {
    id: 'ex-u1-6',
    lessonId: 'u1-consonants',
    unitId: 1,
    type: 'mcq',
    promptAr: 'ما الصيغة الصحيحة لـ "لونه" (renk + -i)؟',
    options: ['renki', 'renği', 'rengi', 'rengı'],
    answer: 'rengi',
    explanationAr: 'عندما تنتهي الكلمة بـ nk يلين حرف k إلى g (وليس ğ!) → rengi.'
  },

  // UNIT 2 EXTRA
  {
    id: 'ex-u2-1',
    lessonId: 'u2-locative',
    unitId: 2,
    type: 'mcq',
    promptAr: 'أكمل الجملة: "Kuşlar ağaç______ şarkı söylüyor." (العصافير تغني على الشجرة)',
    options: ['da', 'ta', 'de', 'te'],
    answer: 'ta',
    explanationAr: 'كلمة ağaç تنتهي بـ ç (من حروف Fıstıkçı Şahap) وآخر صوتي a → ağaçta.'
  },
  {
    id: 'ex-u2-2',
    lessonId: 'u2-nominal',
    unitId: 2,
    type: 'mcq',
    promptAr: 'أكمل الجملة: "Ben çok genç______, henüz yirmi yaşındayım."',
    options: ['çim', 'cim', 'im', 'yim'],
    answer: 'cim',
    explanationAr: 'كلمة genç يلين حرفها الأخير ç إلى c عند إضافة -im → gencim (هنا الخيار الكامل للجزء المتغير هو cim، أو نتذكر gencim).'
  },
  {
    id: 'ex-u2-3',
    lessonId: 'u2-nominal',
    unitId: 2,
    type: 'error',
    promptAr: 'أي جملة من الجمل التالية غير صحيحة نحوياً؟',
    options: [
      'Ben hasta değilim.',
      'Siz Türk müsünüz?',
      'Onlar doktor mular?',
      'Biz bugün evde değiliz.'
    ],
    answer: 'Onlar doktor mular?',
    explanationAr: 'مع الضمير Onlar تأتي -lar/-ler على الاسم أولاً ثم أداة السؤال منفصلة: Onlar doktorlar mı?.'
  },
  {
    id: 'ex-u2-4',
    lessonId: 'u2-var-yok',
    unitId: 2,
    type: 'mcq',
    promptAr: 'أكمل الحوار: "Evde kahve var mı? Hayır, hiç ______."',
    options: ['değil', 'yok', 'değilim', 'var'],
    answer: 'yok',
    explanationAr: 'السؤال بـ var mı يُنفى دائماً بكلمة yok.'
  },
  {
    id: 'ex-u2-5',
    lessonId: 'u2-numbers',
    unitId: 2,
    type: 'fill',
    promptAr: 'اكتب الرقم الترتيبي "السادس" بالتركية (altı + -(I)ncI):',
    promptTr: '6. = ____',
    answer: 'altıncı',
    explanationAr: 'كلمة altı تنتهي بحرف صوتي ı فنضيف -ncı مباشرة → altıncı.'
  },
  {
    id: 'ex-u2-6',
    lessonId: 'u2-nominal',
    unitId: 2,
    type: 'fill',
    promptAr: 'أكمل السؤال: "Sen bugün yorgun ______?" (هل أنت متعب اليوم؟)',
    promptTr: 'Sen bugün yorgun ____?',
    answer: 'musun',
    explanationAr: 'yorgun آخر صوتي فيها u، فتأخذ mu + لاحقة Sen وهي sun → musun.'
  },

  // UNIT 3 EXTRA
  {
    id: 'ex-u3-1',
    lessonId: 'u3-present',
    unitId: 3,
    type: 'mcq',
    promptAr: 'ما التصريف الصحيح للفعل (özlemek) مع الضمير Ben في الزمن الحاضر؟',
    options: ['özleyorum', 'özliyorum', 'özlüyorum', 'özluyorum'],
    answer: 'özlüyorum',
    explanationAr: 'نحذف e الأخيرة، والحرف الصوتي قبلها ö (مضموم خفيف) فيأخذ ü → özlüyorum.'
  },
  {
    id: 'ex-u3-2',
    lessonId: 'u3-present',
    unitId: 3,
    type: 'mcq',
    promptAr: 'أكمل الجملة: "Kardeşim hiçbir zaman kahvaltı ______."',
    options: ['yapıyor', 'yapmıyor', 'yapmayıyor', 'yapmıyorlar'],
    answer: 'yapmıyor',
    explanationAr: 'بوجود hiçbir zaman (أبداً) نستخدم النفي في الحاضر: yap + mı + yor → yapmıyor.'
  },
  {
    id: 'ex-u3-3',
    lessonId: 'u3-dative-ablative',
    unitId: 3,
    type: 'mcq',
    promptAr: 'أكمل الجملة: "Sabah saat sekiz______ akşam beş______ kadar çalışıyorum."',
    options: ['de / e', 'den / e', 'ten / e', 'den / te'],
    answer: 'den / e',
    explanationAr: 'sekiz تنتهي بـ z (حرف عادي) → sekizden، و beş خفيفة → beşe kadar.'
  },
  {
    id: 'ex-u3-4',
    lessonId: 'u3-accusative',
    unitId: 3,
    type: 'mcq',
    promptAr: 'أكمل الجملة: "Her sabah gazete okuyorum ama bugün bu gazete______ okumadım."',
    options: ['yi', 'i', 'ye', 'de'],
    answer: 'yi',
    explanationAr: 'الأولى نكرة (بدون لاحقة)، أما الثانية فمحددة بكلمة bu و gazete تنتهي بصوتي e → gazeteyi.'
  },
  {
    id: 'ex-u3-5',
    lessonId: 'u3-time-clock',
    unitId: 3,
    type: 'mcq',
    promptAr: 'الساعة الآن 09:20. كيف نقرأها بالتركية (Saat kaç?)؟',
    options: [
      'Saat dokuzu yirmi geçiyor.',
      'Saat dokuza yirmi geçiyor.',
      'Saat dokuzu yirmi geçe.',
      'Saat ona yirmi var.'
    ],
    answer: 'Saat dokuzu yirmi geçiyor.',
    explanationAr: 'الدقائق 20 (أقل من 30) تستخدم المفعول به على الساعة الحالية (dokuz → dokuzu) + yirmi geçiyor.'
  },
  {
    id: 'ex-u3-6',
    lessonId: 'u3-time-clock',
    unitId: 3,
    type: 'mcq',
    promptAr: 'أكمل الجملة: "Uçak saat on bire on ______ kalkıyor." (تقلع الطائرة في الحادية عشرة إلا عشراً)',
    options: ['var', 'kala', 'geçe', 'geçiyor'],
    answer: 'kala',
    explanationAr: 'لأننا نحدد موعد إقلاع الطائرة (Saat kaçta?) مع "إلا"، نستخدم kala.'
  },
  {
    id: 'ex-u3-7',
    lessonId: 'u3-want-like',
    unitId: 3,
    type: 'error',
    promptAr: 'أي جملة من الجمل التالية تحتوي على خطأ نحوي؟',
    options: [
      'Türkçe öğrenmek istiyorum.',
      'Yüzmeyi çok seviyorum.',
      'Müzik dinlemek seviyorum.',
      'Koşmaktan hoşlanıyorum.'
    ],
    answer: 'Müzik dinlemek seviyorum.',
    explanationAr: 'الفعل sevmek يأخذ دائماً -mayı / -meyi وليس -mak/-mek. الصواب: Müzik dinlemeyi seviyorum.'
  },
  {
    id: 'ex-u3-8',
    lessonId: 'u3-imperative',
    unitId: 3,
    type: 'fill',
    promptAr: 'اكتب صيغة النهي لـ Siz من الفعل (konuşmak) بمعنى "لا تتحدثوا":',
    promptTr: 'Lütfen derste ____!',
    answer: 'konuşmayın',
    explanationAr: 'konuş + ma + y (حماية) + ın → konuşmayın.'
  },

  // UNIT 4 EXTRA
  {
    id: 'ex-u4-1',
    lessonId: 'u4-possessive',
    unitId: 4,
    type: 'mcq',
    promptAr: 'أكمل الجملة: "Onun göz______ çok güzel." (عيناه جميلتان جداً)',
    options: ['leri', 'ları', 'ü', 'in'],
    answer: 'leri',
    explanationAr: 'لجمع "عيناه" نضيف الجمع -ler ثم لاحقة ملكية الغائب -i → gözleri.'
  },
  {
    id: 'ex-u4-2',
    lessonId: 'u4-possessive',
    unitId: 4,
    type: 'mcq',
    promptAr: 'أكمل الجملة: "Ayşe anne______ her akşam telefon ediyor." (عائشة تتصل بأمها كل مساء)',
    options: ['siye', 'sine', 'sinde', 'sini'],
    answer: 'sine',
    explanationAr: 'الفعل telefon etmek يأخذ -(y)A، وبعد ملكية الغائب -si نضع حرف الحماية n → annesine.'
  },
  {
    id: 'ex-u4-3',
    lessonId: 'u4-compounds',
    unitId: 4,
    type: 'mcq',
    promptAr: 'اختر التركيب الصحيح لـ "حاسوب أخي الجديد":',
    options: [
      'kardeşim bilgisayar',
      'kardeşimin yeni bilgisayarı',
      'yeni kardeşimin bilgisayarı',
      'kardeşimin bilgisayarı yeni bir'
    ],
    answer: 'kardeşimin yeni bilgisayarı',
    explanationAr: 'إضافة معرفة: kardeşimin + الصفة (yeni) + bilgisayarı.'
  },
  {
    id: 'ex-u4-4',
    lessonId: 'u4-spatial',
    unitId: 4,
    type: 'mcq',
    promptAr: 'أكمل الجملة: "Okulun ______ büyük bir park var." (أمام المدرسة توجد حديقة كبيرة)',
    options: ['önüne', 'önünde', 'önünden', 'önü'],
    answer: 'önünde',
    explanationAr: 'مع كلمة var نستخدم حالة التواجد (-de) بعد حرف الحماية n → önünde.'
  },
  {
    id: 'ex-u4-5',
    lessonId: 'u4-suffixes',
    unitId: 4,
    type: 'mcq',
    promptAr: 'ما الكلمة الصحيحة لـ "اللغة الألمانية"؟',
    options: ['Almança', 'Almanca', 'Alman\'ca', 'Almance'],
    answer: 'Almanca',
    explanationAr: 'كلمة Alman تنتهي بـ n (ليس من Fıstıkçı Şahap) وآخر صوتي a، ولا نضع فاصلة علوية → Almanca.'
  },
  {
    id: 'ex-u4-6',
    lessonId: 'u4-spatial',
    unitId: 4,
    type: 'fill',
    promptAr: 'أكمل الظرف المكاني: "Çocuklar bahçenin ______ çıktı." (خرج الأطفال من داخل الحديقة)',
    promptTr: 'bahçenin ____ çıktı',
    answer: 'içinden',
    explanationAr: 'iç + i (ملكية) + n (حماية) + den (لأن الفعل çıkmak يأخذ من) → içinden.'
  },
  {
    id: 'ex-u4-7',
    lessonId: 'u4-compounds',
    unitId: 4,
    type: 'error',
    promptAr: 'اكتشف الجملة الخاطئة في قواعد الملكية والإضافة:',
    options: [
      'Otobüs durağında bekliyorum.',
      'Benim suyum bitti.',
      'Onun evide iki kedi var.',
      'Türk kahvesini çok seviyorum.'
    ],
    answer: 'Onun evide iki kedi var.',
    explanationAr: 'بعد لاحقة ملكية الغائب (-i في evi) يجب وضع حرف الحماية n قبل -de! الصواب: Onun evinde.'
  },

  // UNIT 5 EXTRA
  {
    id: 'ex-u5-1',
    lessonId: 'u5-ki',
    unitId: 5,
    type: 'mcq',
    promptAr: 'أكمل الجملة: "______ film çok sıkıcıydı, uyudum." (فيلم الأمس كان مملاً جداً)',
    options: ['Dünki', 'Dünkü', 'Dünde', 'Dünkı'],
    answer: 'Dünkü',
    explanationAr: 'كلمتا dünkü و bugünkü هما الاستثناءان الوحيدان لللاحقة -ki.'
  },
  {
    id: 'ex-u5-2',
    lessonId: 'u5-postpositions',
    unitId: 5,
    type: 'mcq',
    promptAr: 'أكمل الجملة: "Üç yıl ______ bu şehre taşındık." (انتقلنا إلى هذه المدينة قبل ثلاث سنوات)',
    options: ['dan önce', 'önce', 'den önce', 'a önce'],
    answer: 'önce',
    explanationAr: 'مع المدد الزمنية المعدودة (üç yıl, iki gün) نستخدم önce مباشرة بدون -dAn!'
  },
  {
    id: 'ex-u5-3',
    lessonId: 'u5-postpositions',
    unitId: 5,
    type: 'mcq',
    promptAr: 'أكمل الجملة: "Ben okula her gün arkadaş______ gidiyorum." (مع صديقي)',
    options: ['ımla', 'imle', 'ımdan', 'ıma'],
    answer: 'ımla',
    explanationAr: 'arkadaş + ım (صديقي) + la (دمج ile بالتوافق الثقيل) → arkadaşımla.'
  },
  {
    id: 'ex-u5-4',
    lessonId: 'u5-comparisons',
    unitId: 5,
    type: 'mcq',
    promptAr: 'أكمل الجملة: "Bu restoran diğerinden ______ pahalı ama yemekleri ______ lezzetli."',
    options: ['en / daha', 'daha / daha', 'en / en', 'kadar / en'],
    answer: 'daha / daha',
    explanationAr: 'وجود -den (diğerinden) يدل على مقارنة بين مطعمين، فنستخدم daha في الموضعين.'
  },
  {
    id: 'ex-u5-5',
    lessonId: 'u5-questions-indefinites',
    unitId: 5,
    type: 'error',
    promptAr: 'أي جملة من الجمل التالية تحتوي على خطأ نحوي؟',
    options: [
      'Herkes sınavı geçti.',
      'Bazı öğrenciler geç kaldı.',
      'Evde hiç kimse var.',
      'Birkaç soru sordum.'
    ],
    answer: 'Evde hiç kimse var.',
    explanationAr: 'تعبير hiç kimse (لا أحد) لا يأتي أبداً مع var المثبتة! الصواب: Evde hiç kimse yok.'
  },
  {
    id: 'ex-u5-6',
    lessonId: 'u5-postpositions',
    unitId: 5,
    type: 'fill',
    promptAr: 'أكمل الجملة بأداة الربط المناسبة (لأن): "Dışarı çıkmadım ______ yağmur yağıyor."',
    promptTr: 'Dışarı çıkmadım ____ yağmur yağıyor.',
    answer: 'çünkü',
    explanationAr: 'الجملة الثانية تشرح السبب، والرابط المناسب هو çünkü (لأن).'
  },

  // UNIT 6 EXTRA
  {
    id: 'ex-u6-1',
    lessonId: 'u6-past-verb',
    unitId: 6,
    type: 'mcq',
    promptAr: 'أكمل الجملة: "Geçen yaz ailemle tatil______ ve çok eğlen______." (قضينا عطلة واستمتعنا كثيراً)',
    options: ['yaptık / dik', 'yapdık / dik', 'yaptız / diz', 'yapıyoruz / iyoruz'],
    answer: 'yaptık / dik',
    explanationAr: 'yap تنتهي بـ p (تشديد) + tı + k (Biz) → yaptık | eğlen عادي + di + k → eğlendik.'
  },
  {
    id: 'ex-u6-2',
    lessonId: 'u6-past-verb',
    unitId: 6,
    type: 'mcq',
    promptAr: 'أكمل الجملة: "Dün gece hiç uyu______, çok başım ağrıdı." (لم أنم أبداً الليلة الماضية)',
    options: ['madım', 'mudum', 'medim', 'matım'],
    answer: 'madım',
    explanationAr: 'في نفي الماضي نضيف -ma أولاً، فتصبح اللاحقة التالية -dı (يتبع a) → uyumadım.'
  },
  {
    id: 'ex-u6-3',
    lessonId: 'u6-past-nominal',
    unitId: 6,
    type: 'mcq',
    promptAr: 'أكمل الجملة: "Geçen yıl bu kurs çok kalabalık______ ama bu yıl sakin."',
    options: ['dı', 'tı', 'ydı', 'ti'],
    answer: 'tı',
    explanationAr: 'كلمة kalabalık تنتهي بـ k (Fıstıkçı Şahap) وآخر صوتي ı → kalabalıktı.'
  },
  {
    id: 'ex-u6-4',
    lessonId: 'u6-past-nominal',
    unitId: 6,
    type: 'mcq',
    promptAr: 'أكمل السؤال: "Dün hava soğuk ______?" (هل كان الطقس بارداً أمس؟)',
    options: ['mıydı', 'muydu', 'müydü', 'mudu'],
    answer: 'muydu',
    explanationAr: 'soğuk آخر صوتي u فتأخذ mu + حرف حماية y + du → muydu.'
  },
  {
    id: 'ex-u6-5',
    lessonId: 'u6-optative-future-life',
    unitId: 6,
    type: 'mcq',
    promptAr: 'أكمل الاقتراح: "Yarın sabah sahilde yürüyüş ______ mı?" (هل نمشي على الساحل غداً صباحاً؟)',
    options: ['yapayım', 'yapalım', 'yapıyoruz', 'yaptık'],
    answer: 'yapalım',
    explanationAr: 'الاقتراح الجماعي ("هل نفعل؟") يستخدم صيغة İstek مع Biz → yapalım mı?.'
  },
  {
    id: 'ex-u6-6',
    lessonId: 'u6-optative-future-life',
    unitId: 6,
    type: 'mcq',
    promptAr: 'أكمل الجملة في المستقبل: "Yarın bütün gün evde ders çalış______." (سأدرس غداً طوال اليوم)',
    options: ['acağım', 'acakım', 'eceğim', 'acayım'],
    answer: 'acağım',
    explanationAr: 'çalış ثقيل فيأخذ -acak، ومع ضمير Ben (-ım) يلين حرف k إلى ğ → çalışacağım.'
  },
  {
    id: 'ex-u6-7',
    lessonId: 'u6-past-verb',
    unitId: 6,
    type: 'error',
    promptAr: 'اكتشف الجملة الخاطئة في الزمن الماضي:',
    options: [
      'Dün yeni bir telefon aldım.',
      'Arkadaşlarım partiye geldi mi?',
      'Sen dün okula gitti misin?',
      'Biz dün akşam evde değildik.'
    ],
    answer: 'Sen dün okula gitti misin?',
    explanationAr: 'في سؤال الماضي للأفعال تبقى لاحقة الضمير على الفعل نفسه قبل mi! الصواب: Sen dün okula gittin mi?.'
  },
  {
    id: 'ex-u6-8',
    lessonId: 'u6-past-nominal',
    unitId: 6,
    type: 'fill',
    promptAr: 'اكتب كلمة "كنا سعداء" (Biz + mutlu في الماضي):',
    promptTr: 'Geçen hafta çok ____.',
    answer: 'mutluyduk',
    explanationAr: 'mutlu تنتهي بصوتي u → حرف حماية y + du + k (Biz في الماضي) → mutluyduk.'
  },
  {
    id: 'ex-u6-9',
    lessonId: 'u6-optative-future-life',
    unitId: 6,
    type: 'mcq',
    promptAr: 'أنت في مطعم وتريد طلب الحساب بأدب. ماذا تقول؟',
    options: ['Geçmiş olsun.', 'Hesap lütfen.', 'Hoş bulduk.', 'Kaçıncı kat?'],
    answer: 'Hesap lütfen.',
    explanationAr: 'لطلب الفاتورة/الحساب في المطعم نقول: Hesap lütfen أو Hesabı alabilir miyim?.'
  },
  {
    id: 'ex-u6-10',
    lessonId: 'u6-past-verb',
    unitId: 6,
    type: 'fill',
    promptAr: 'صرف الفعل (geçmek) مع الضمير O في الماضي (مرّ/انقضى):',
    promptTr: 'Zaman çok çabuk ____.',
    answer: 'geçti',
    explanationAr: 'geç تنتهي بـ ç (Fıstıkçı Şahap) وآخر صوتي e → geçti.'
  },
  {
    id: 'ex-u6-11',
    lessonId: 'u3-present',
    unitId: 3,
    type: 'mcq',
    promptAr: 'أكمل الجملة: "Kardeşim Türkçe şarkılar ______." (يستمع لأغاني تركية)',
    options: ['dinleyor', 'dinliyor', 'dinlıyor', 'dinluyor'],
    answer: 'dinliyor',
    explanationAr: 'جذر dinle ينتهي بـ e، فيتضيق بحذف e ووضع i → dinliyor.'
  },
  {
    id: 'ex-u6-12',
    lessonId: 'u5-postpositions',
    unitId: 5,
    type: 'mcq',
    promptAr: 'أكمل الجملة: "Benimle sinemaya gelmek ister misin? Evet, ______ gelmek istiyorum."',
    options: ['senle', 'seninle', 'sana', 'senden'],
    answer: 'seninle',
    explanationAr: 'الصيغة القياسية الفصيحة لـ "معك" هي seninle.'
  }
];

export const ALL_QUESTIONS: QuizQuestion[] = [
  ...ALL_LESSONS.flatMap((lesson) => lesson.quiz),
  ...EXTRA_EXAM_QUESTIONS,
];

// =========================================================
// SENTENCE BUILDER EXERCISES (SOV Turkish Word Order Practice)
// =========================================================

export const SENTENCE_EXERCISES: SentenceExercise[] = [
  {
    id: 'sb-1',
    unitId: 1,
    lessonId: 'u1-greetings',
    meaningAr: 'هذا كتاب جميل جداً.',
    correctTokens: ['Bu', 'çok', 'güzel', 'bir', 'kitap.'],
    hintAr: 'تذكر أن الصفة تأتي قبل أداة النكرة bir.'
  },
  {
    id: 'sb-2',
    unitId: 1,
    lessonId: 'u1-plural-question',
    meaningAr: 'لا، هذه ليست حقيبتي.',
    correctTokens: ['Hayır,', 'bu', 'benim', 'çantam', 'değil.'],
    hintAr: 'كلمة değil تأتي دائماً في نهاية الجملة الاسمية المنفية.'
  },
  {
    id: 'sb-3',
    unitId: 2,
    lessonId: 'u2-var-yok',
    meaningAr: 'يوجد عشرون طالباً في الفصل.',
    correctTokens: ['Sınıfta', 'yirmi', 'öğrenci', 'var.'],
    hintAr: 'المكان أولاً، ثم العدد والاسم المفرد، ثم var في النهاية.'
  },
  {
    id: 'sb-4',
    unitId: 2,
    lessonId: 'u2-nominal',
    meaningAr: 'هل أنتم متعبون جداً اليوم؟',
    correctTokens: ['Siz', 'bugün', 'çok', 'yorgun', 'musunuz?'],
    hintAr: 'الضمير + الزمن + الصفة + أداة السؤال بلاحقة الضمير.'
  },
  {
    id: 'sb-5',
    unitId: 3,
    lessonId: 'u3-present',
    meaningAr: 'أستيقظ كل صباح في الساعة السابعة.',
    correctTokens: ['Her', 'sabah', 'saat', 'yedide', 'kalkıyorum.'],
    hintAr: 'في التركية يأتي الفعل المصرف دائماً في آخر الجملة (SOV).'
  },
  {
    id: 'sb-6',
    unitId: 3,
    lessonId: 'u3-dative-ablative',
    meaningAr: 'أعمل من التاسعة صباحاً حتى الخامسة.',
    correctTokens: ['Saat', 'dokuzdan', 'beşe', 'kadar', 'çalışıyorum.'],
    hintAr: 'استخدم التركيب: -dan ... -e kadar + الفعل في النهاية.'
  },
  {
    id: 'sb-7',
    unitId: 3,
    lessonId: 'u3-accusative',
    meaningAr: 'أحب مدينة إسطنبول كثيراً.',
    correctTokens: ['İstanbul\'u', 'çok', 'seviyorum.'],
    hintAr: 'المفعول به المحدد يأتي قبل الظرف والفعل.'
  },
  {
    id: 'sb-8',
    unitId: 3,
    lessonId: 'u3-time-clock',
    meaningAr: 'يبدأ الدرس في الساعة التاسعة والربع.',
    correctTokens: ['Ders', 'saat', 'dokuzu', 'çeyrek', 'geçe', 'başlıyor.'],
    hintAr: 'الفاعل + التوقيت (dokuzu çeyrek geçe) + الفعل.'
  },
  {
    id: 'sb-9',
    unitId: 3,
    lessonId: 'u3-want-like',
    meaningAr: 'أريد أن أشرب كوب شاي ساخن.',
    correctTokens: ['Sıcak', 'bir', 'çay', 'içmek', 'istiyorum.'],
    hintAr: 'الصفة + bir + الاسم + المصدر -mek + istiyorum.'
  },
  {
    id: 'sb-10',
    unitId: 3,
    lessonId: 'u3-want-like',
    meaningAr: 'أحب قراءة الكتب في المساء.',
    correctTokens: ['Akşamları', 'kitap', 'okumayı', 'seviyorum.'],
    hintAr: 'مع sevmek نستخدم -mayı قبل الفعل مباشرة.'
  },
  {
    id: 'sb-11',
    unitId: 4,
    lessonId: 'u4-compounds',
    meaningAr: 'مفتاح سيارة أحمد على الطاولة.',
    correctTokens: ['Ahmet\'in', 'arabasının', 'anahtarı', 'masada.'],
    hintAr: 'إضافة متسلسلة من المالك الأكبر للأصغر ثم المكان.'
  },
  {
    id: 'sb-12',
    unitId: 4,
    lessonId: 'u4-spatial',
    meaningAr: 'القطة تنام تحت الطاولة.',
    correctTokens: ['Kedi', 'masanın', 'altında', 'uyuyor.'],
    hintAr: 'الفاعل + تركيب الجهة (masanın altında) + الفعل.'
  },
  {
    id: 'sb-13',
    unitId: 4,
    lessonId: 'u4-suffixes',
    meaningAr: 'أشرب القهوة التركية بدون سكر.',
    correctTokens: ['Türk', 'kahvesini', 'şekersiz', 'içiyorum.'],
    hintAr: 'الإضافة النكرة مع المفعول به + الصفة + الفعل.'
  },
  {
    id: 'sb-14',
    unitId: 5,
    lessonId: 'u5-ki',
    meaningAr: 'امتحان اليوم كان سهلاً جداً.',
    correctTokens: ['Bugünkü', 'sınav', 'çok', 'kolaydı.'],
    hintAr: 'تذكر الاستثناء bugünkü قبل الاسم الموصوف.'
  },
  {
    id: 'sb-15',
    unitId: 5,
    lessonId: 'u5-postpositions',
    meaningAr: 'أذهب إلى المدرسة بالمترو مع صديقي.',
    correctTokens: ['Arkadaşımla', 'metroyla', 'okula', 'gidiyorum.'],
    hintAr: 'الرفيق + الوسيلة + الوجهة + الفعل.'
  },
  {
    id: 'sb-16',
    unitId: 5,
    lessonId: 'u5-comparisons',
    meaningAr: 'إسطنبول أكبر من أنقرة.',
    correctTokens: ['İstanbul,', 'Ankara\'dan', 'daha', 'büyük.'],
    hintAr: 'الطرف الأول + الطرف الثاني مع -dan + daha + الصفة.'
  },
  {
    id: 'sb-17',
    unitId: 5,
    lessonId: 'u5-comparisons',
    meaningAr: 'أنا لا أشرب القهوة أبداً في الليل.',
    correctTokens: ['Gece', 'asla', 'kahve', 'içmiyorum.'],
    hintAr: 'asla تتطلب فعلاً منفياً في النهاية.'
  },
  {
    id: 'sb-18',
    unitId: 6,
    lessonId: 'u6-past-verb',
    meaningAr: 'التقينا بأصدقائنا في المقهى أمس.',
    correctTokens: ['Dün', 'kafede', 'arkadaşlarımızla', 'buluştuk.'],
    hintAr: 'الزمن الماضي مع Biz ينتهي بحرف k.'
  },
  {
    id: 'sb-19',
    unitId: 6,
    lessonId: 'u6-past-nominal',
    meaningAr: 'أمس كنتُ مريضاً جداً ولم أكن في العمل.',
    correctTokens: ['Dün', 'çok', 'hastaydım', 've', 'işte', 'değildim.'],
    hintAr: 'الماضي للجملة الاسمية مع حرف الحماية y.'
  },
  {
    id: 'sb-20',
    unitId: 6,
    lessonId: 'u6-optative-future-life',
    meaningAr: 'الجو جميل، هيا نذهب إلى البحر!',
    correctTokens: ['Hava', 'güzel,', 'denize', 'gidelim!'],
    hintAr: 'الاقتراح مع Biz يستخدم -(y)elim وتليين git إلى gid.'
  }
];

// =========================================================
// ESSENTIAL A1 VOCABULARY & PHRASES BANK (Categorized)
// =========================================================

export const A1_VOCABULARY: VocabItem[] = [
  // التحيات والتعارف
  { tr: 'Merhaba', ar: 'مرحباً', category: 'التحيات والتعارف', exampleTr: 'Merhaba, benim adım Kerim.', exampleAr: 'مرحباً، اسمي كريم.' },
  { tr: 'Günaydın', ar: 'صباح الخير', category: 'التحيات والتعارف', exampleTr: 'Günaydın arkadaşlar!', exampleAr: 'صباح الخير يا أصدقاء!' },
  { tr: 'İyi akşamlar', ar: 'مساء الخير', category: 'التحيات والتعارف', exampleTr: 'İyi akşamlar, nasılsınız?', exampleAr: 'مساء الخير، كيف حالكم؟' },
  { tr: 'Hoş geldiniz', ar: 'أهلاً وسهلاً', category: 'التحيات والتعارف', exampleTr: 'Evimize hoş geldiniz!', exampleAr: 'أهلاً وسهلاً بكم في بيتنا!' },
  { tr: 'Hoş bulduk', ar: 'أهلاً بكم (الرد)', category: 'التحيات والتعارف', exampleTr: 'Hoş bulduk, teşekkür ederim.', exampleAr: 'أهلاً بكم، شكراً لكم.' },
  { tr: 'Teşekkür ederim', ar: 'شكراً لك', category: 'التحيات والتعارف', exampleTr: 'Yardımınız için teşekkür ederim.', exampleAr: 'شكراً لمساعدتكم.' },
  { tr: 'Rica ederim', ar: 'عفواً / على الرحب والسعة', category: 'التحيات والتعارف', exampleTr: 'Rica ederim, önemli değil.', exampleAr: 'عفواً، لا داعي للشكر.' },
  { tr: 'Affedersiniz', ar: 'عفواً / لو سمحت', category: 'التحيات والتعارف', exampleTr: 'Affedersiniz, metro nerede?', exampleAr: 'لو سمحت، أين المترو؟' },
  { tr: 'Lütfen', ar: 'من فضلك', category: 'التحيات والتعارف', exampleTr: 'Bir bardak su lütfen.', exampleAr: 'كوب ماء من فضلك.' },
  { tr: 'Görüşürüz', ar: 'أراك لاحقاً', category: 'التحيات والتعارف', exampleTr: 'Yarın okulda görüşürüz!', exampleAr: 'أراك غداً في المدرسة!' },
  { tr: 'Memnun oldum', ar: 'تشرفت بمعرفتك', category: 'التحيات والتعارف', exampleTr: 'Tanıştığımıza memnun oldum.', exampleAr: 'سعدت بالتعرف إليك.' },
  { tr: 'Kolay gelsin', ar: 'يعطيك العافية (للعامل)', category: 'التحيات والتعارف', exampleTr: 'Merhaba usta, kolay gelsin!', exampleAr: 'مرحباً يا أسطى، يعطيك العافية!' },

  // الأفعال الأساسية
  { tr: 'gelmek', ar: 'المجيء / يأتي', category: 'الأفعال الأساسية', exampleTr: 'Yarın eve geliyorum.', exampleAr: 'غداً آتي إلى البيت.' },
  { tr: 'gitmek', ar: 'الذهاب / يذهب', category: 'الأفعال الأساسية', exampleTr: 'Her gün işe gidiyorum.', exampleAr: 'أذهب للعمل كل يوم.' },
  { tr: 'yapmak', ar: 'الفعل / يعمل شيئاً', category: 'الأفعال الأساسية', exampleTr: 'Şimdi ödevimi yapıyorum.', exampleAr: 'الآن أعمل واجبي.' },
  { tr: 'çalışmak', ar: 'العمل / الدراسة بجد', category: 'الأفعال الأساسية', exampleTr: 'Sınav için çok çalışıyorum.', exampleAr: 'أدرس كثيراً للامتحان.' },
  { tr: 'okumak', ar: 'القراءة / الدراسة', category: 'الأفعال الأساسية', exampleTr: 'Her gece kitap okuyorum.', exampleAr: 'أقرأ كتاباً كل ليلة.' },
  { tr: 'yazmak', ar: 'الكتابة', category: 'الأفعال الأساسية', exampleTr: 'Arkadaşıma mesaj yazıyorum.', exampleAr: 'أكتب رسالة لصديقي.' },
  { tr: 'konuşmak', ar: 'التحدث', category: 'الأفعال الأساسية', exampleTr: 'Türkçe konuşmak istiyorum.', exampleAr: 'أريد أن أتحدث التركية.' },
  { tr: 'dinlemek', ar: 'الاستماع', category: 'الأفعال الأساسية', exampleTr: 'Öğretmeni dikkatle dinliyoruz.', exampleAr: 'نستمع للمعلم بانتباه.' },
  { tr: 'anlamak', ar: 'الفهم', category: 'الأفعال الأساسية', exampleTr: 'Bu kuralı çok iyi anladım.', exampleAr: 'فهمت هذه القاعدة جيداً جداً.' },
  { tr: 'bilmek', ar: 'المعرفة', category: 'الأفعال الأساسية', exampleTr: 'Bu kelimenin anlamını biliyorum.', exampleAr: 'أعرف معنى هذه الكلمة.' },
  { tr: 'öğrenmek', ar: 'التعلم', category: 'الأفعال الأساسية', exampleTr: 'Yeni bir dil öğreniyorum.', exampleAr: 'أتعلم لغة جديدة.' },
  { tr: 'yemek', ar: 'الأكل', category: 'الأفعال الأساسية', exampleTr: 'Öğlen salata yiyorum.', exampleAr: 'أتناول سلطة في الغداء.' },
  { tr: 'içmek', ar: 'الشرب', category: 'الأفعال الأساسية', exampleTr: 'Sabahları kahve içiyorum.', exampleAr: 'أشرب القهوة في الصباح.' },
  { tr: 'uyumak', ar: 'النوم', category: 'الأفعال الأساسية', exampleTr: 'Gece on birde uyuyorum.', exampleAr: 'أنام في الحادية عشرة ليلاً.' },
  { tr: 'kalkmak', ar: 'الاستيقاظ / النهوض', category: 'الأفعال الأساسية', exampleTr: 'Erken kalkmayı seviyorum.', exampleAr: 'أحب الاستيقاظ مبكراً.' },
  { tr: 'almak', ar: 'الأخذ / الشراء', category: 'الأفعال الأساسية', exampleTr: 'Marketten ekmek aldım.', exampleAr: 'اشتريت خبزاً من السوق.' },
  { tr: 'vermek', ar: 'الإعطاء', category: 'الأفعال الأساسية', exampleTr: 'Bana kalemini verir misin?', exampleAr: 'هل تعطيني قلمك؟' },
  { tr: 'bakmak', ar: 'النظر (مع -(y)A)', category: 'الأفعال الأساسية', exampleTr: 'Pencereden dışarı bakıyor.', exampleAr: 'ينظر إلى الخارج من النافذة.' },
  { tr: 'görmek', ar: 'الرؤية (مع -(y)I)', category: 'الأفعال الأساسية', exampleTr: 'Dün seni çarşıda gördüm.', exampleAr: 'رأيتك أمس في السوق.' },
  { tr: 'beklemek', ar: 'الانتظار', category: 'الأفعال الأساسية', exampleTr: 'Durakta otobüsü bekliyorum.', exampleAr: 'أنتظر الحافلة في المحطة.' },
  { tr: 'sevmek', ar: 'الحب', category: 'الأفعال الأساسية', exampleTr: 'Ailemi çok seviyorum.', exampleAr: 'أحب عائلتي كثيراً.' },
  { tr: 'istemek', ar: 'الإرادة / الرغبة', category: 'الأفعال الأساسية', exampleTr: 'Dinlenmek istiyorum.', exampleAr: 'أريد أن أرتاح.' },
  { tr: 'açmak / kapatmak', ar: 'الفتح / الإغلاق', category: 'الأفعال الأساسية', exampleTr: 'Kapıyı aç, ışığı kapat.', exampleAr: 'افتح الباب، أطفئ النور.' },
  { tr: 'binmek / inmek', ar: 'الركوب (-A) / النزول (-dAn)', category: 'الأفعال الأساسية', exampleTr: 'Trene bindim, İzmir\'de indim.', exampleAr: 'ركبت القطار ونزلت في إزمير.' },

  // العائلة والأشخاص
  { tr: 'anne / baba', ar: 'أم / أب', category: 'العائلة والأشخاص', exampleTr: 'Annem ve babam evde.', exampleAr: 'أمي وأبي في البيت.' },
  { tr: 'kardeş', ar: 'أخ أو أخت (أصغر عادةً)', category: 'العائلة والأشخاص', exampleTr: 'Benim iki kardeşim var.', exampleAr: 'لديّ أخوان.' },
  { tr: 'abi (ağabey)', ar: 'أخ أكبر', category: 'العائلة والأشخاص', exampleTr: 'Abim üniversitede okuyor.', exampleAr: 'أخي الأكبر يدرس في الجامعة.' },
  { tr: 'abla', ar: 'أخت كبرى', category: 'العائلة والأشخاص', exampleTr: 'Ablam İstanbul\'da çalışıyor.', exampleAr: 'أختي الكبرى تعمل في إسطنبول.' },
  { tr: 'dede / nine', ar: 'جد / جدة', category: 'العائلة والأشخاص', exampleTr: 'Dedem köyde yaşıyor.', exampleAr: 'جدي يعيش في القرية.' },
  { tr: 'amca / dayı', ar: 'عم / خال', category: 'العائلة والأشخاص', exampleTr: 'Dayım yarın bize geliyor.', exampleAr: 'خالي قادم إلينا غداً.' },
  { tr: 'hala / teyze', ar: 'عمة / خالة', category: 'العائلة والأشخاص', exampleTr: 'Teyzem çok güzel yemek yapar.', exampleAr: 'خالتي تطبخ طعاماً لذيذاً جداً.' },
  { tr: 'eş / koca / karı', ar: 'زوج أو زوجة / زوج / زوجة', category: 'العائلة والأشخاص', exampleTr: 'Eşim mühendis.', exampleAr: 'زوجي/زوجتي مهندس(ة).' },
  { tr: 'oğul / kız', ar: 'ابن / ابنة', category: 'العائلة والأشخاص', exampleTr: 'Oğlum beş yaşında.', exampleAr: 'ابني عمره خمس سنوات.' },
  { tr: 'arkadaş / komşu', ar: 'صديق / جار', category: 'العائلة والأشخاص', exampleTr: 'Komşumuz çok kibar.', exampleAr: 'جارنا لطيف جداً.' },
  { tr: 'öğretmen / öğrenci', ar: 'معلم / طالب', category: 'العائلة والأشخاص', exampleTr: 'Öğretmenimiz çok sabırlı.', exampleAr: 'معلمنا صبور جداً.' },
  { tr: 'doktor / mühendis', ar: 'طبيب / مهندس', category: 'العائلة والأشخاص', exampleTr: 'Ben yazılım mühendisiyim.', exampleAr: 'أنا مهندس برمجيات.' },

  // الأماكن والمنزل
  { tr: 'ev / daire', ar: 'بيت / شقة', category: 'الأماكن والمنزل', exampleTr: 'Evimiz üçüncü katta.', exampleAr: 'بيتنا في الطابق الثالث.' },
  { tr: 'mutfak', ar: 'مطبخ', category: 'الأماكن والمنزل', exampleTr: 'Annem mutfakta çay yapıyor.', exampleAr: 'أمي تعدّ الشاي في المطبخ.' },
  { tr: 'salon / oturma odası', ar: 'صالة / غرفة جلوس', category: 'الأماكن والمنزل', exampleTr: 'Salonda büyük bir koltuk var.', exampleAr: 'في الصالة كنبة كبيرة.' },
  { tr: 'yatak odası', ar: 'غرفة نوم', category: 'الأماكن والمنزل', exampleTr: 'Yatak odası çok aydınlık.', exampleAr: 'غرفة النوم مضيئة جداً.' },
  { tr: 'banyo / tuvalet', ar: 'حمام / مرحاض', category: 'الأماكن والمنزل', exampleTr: 'Banyo koridorun sonunda.', exampleAr: 'الحمام في نهاية الممر.' },
  { tr: 'okul / üniversite', ar: 'مدرسة / جامعة', category: 'الأماكن والمنزل', exampleTr: 'Üniversite eve yakın.', exampleAr: 'الجامعة قريبة من البيت.' },
  { tr: 'hastane / eczane', ar: 'مستشفى / صيدلية', category: 'الأماكن والمنزل', exampleTr: 'Eczane hastanenin karşısında.', exampleAr: 'الصيدلية مقابل المستشفى.' },
  { tr: 'kütüphane', ar: 'مكتبة للمطالعة', category: 'الأماكن والمنزل', exampleTr: 'Kütüphanede sessiz olun.', exampleAr: 'كونوا هادئين في المكتبة.' },
  { tr: 'havaalanı / durak', ar: 'مطار / محطة موقف', category: 'الأماكن والمنزل', exampleTr: 'Havaalanına taksiyle gidiyorum.', exampleAr: 'أذهب للمطار بالتاكسي.' },
  { tr: 'çarşı / pazar / market', ar: 'سوق / بازار / سوبرماركت', category: 'الأماكن والمنزل', exampleTr: 'Pazardan taze meyve aldık.', exampleAr: 'اشترينا فاكهة طازجة من السوق.' },
  { tr: 'masa / sandalye', ar: 'طاولة / كرسي', category: 'الأماكن والمنزل', exampleTr: 'Kitaplar masanın üstünde.', exampleAr: 'الكتب فوق الطاولة.' },
  { tr: 'pencere / kapı', ar: 'نافذة / باب', category: 'الأماكن والمنزل', exampleTr: 'Pencereyi açabilir misin?', exampleAr: 'هل يمكنك فتح النافذة؟' },

  // الطعام والشراب
  { tr: 'su / çay / kahve', ar: 'ماء / شاي / قهوة', category: 'الطعام والشراب', exampleTr: 'Bir bardak soğuk su istiyorum.', exampleAr: 'أريد كوب ماء بارد.' },
  { tr: 'ekmek / peynir / zeytin', ar: 'خبز / جبن / زيتون', category: 'الطعام والشراب', exampleTr: 'Kahvaltıda peynir ve zeytin yiyoruz.', exampleAr: 'نأكل الجبن والزيتون في الفطور.' },
  { tr: 'yumurta / süt / bal', ar: 'بيض / حليب / عسل', category: 'الطعام والشراب', exampleTr: 'Sıcak süt ve bal içiyorum.', exampleAr: 'أشرب حليباً ساخناً بالعسل.' },
  { tr: 'et / tavuk / balık', ar: 'لحم / دجاج / سمك', category: 'الطعام والشراب', exampleTr: 'Akşam ızgara balık yedik.', exampleAr: 'أكلنا سمكاً مشوياً في المساء.' },
  { tr: 'çorba / pilav / salata', ar: 'شوربة / أرز / سلطة', category: 'الطعام والشراب', exampleTr: 'Mercimek çorbası çok sıcak.', exampleAr: 'شوربة العدس ساخنة جداً.' },
  { tr: 'meyve / sebze', ar: 'فاكهة / خضار', category: 'الطعام والشراب', exampleTr: 'Her gün taze meyve yiyorum.', exampleAr: 'آكل فاكهة طازجة كل يوم.' },
  { tr: 'elma / portakal / muz', ar: 'تفاح / برتقال / موز', category: 'الطعام والشراب', exampleTr: 'Bir kilo kırmızı elma lütfen.', exampleAr: 'كيلو تفاح أحمر من فضلك.' },
  { tr: 'domates / salatalık / patates', ar: 'طماطم / خيار / بطاطس', category: 'الطعام والشراب', exampleTr: 'Salata için domates aldım.', exampleAr: 'اشتريت طماطم للسلطة.' },
  { tr: 'şeker / tuz', ar: 'سكر / ملح', category: 'الطعام والشراب', exampleTr: 'Çayımı şekersiz içiyorum.', exampleAr: 'أشرب شايي بدون سكر.' },
  { tr: 'kahvaltı / öğle yemeği / akşam yemeği', ar: 'فطور / غداء / عشاء', category: 'الطعام والشراب', exampleTr: 'Kahvaltı saat sekizde hazır.', exampleAr: 'الفطور جاهز في الثامنة.' },

  // الصفات والأضداد
  { tr: 'büyük × küçük', ar: 'كبير × صغير', category: 'الصفات والأضداد', exampleTr: 'İstanbul büyük bir şehir.', exampleAr: 'إسطنبول مدينة كبيرة.' },
  { tr: 'yeni × eski', ar: 'جديد × قديم', category: 'الصفات والأضداد', exampleTr: 'Yeni bir telefon aldım.', exampleAr: 'اشتريت هاتفاً جديداً.' },
  { tr: 'güzel × çirkin', ar: 'جميل × قبيح', category: 'الصفات والأضداد', exampleTr: 'Bugün hava çok güzel.', exampleAr: 'اليوم الطقس جميل جداً.' },
  { tr: 'kolay × zor', ar: 'سهل × صعب', category: 'الصفات والأضداد', exampleTr: 'Türkçe kuralları çok mantıklı ve kolay.', exampleAr: 'قواعد التركية منطقية جداً وسهلة.' },
  { tr: 'pahalı × ucuz', ar: 'غالٍ × رخيص', category: 'الصفات والأضداد', exampleTr: 'Bu mağaza diğerinden daha ucuz.', exampleAr: 'هذا المتجر أرخص من الآخر.' },
  { tr: 'sıcak × soğuk', ar: 'ساخن/حار × بارد', category: 'الصفات والأضداد', exampleTr: 'Kışın hava çok soğuk oluyor.', exampleAr: 'في الشتاء يكون الطقس بارداً جداً.' },
  { tr: 'uzun × kısa', ar: 'طويل × قصير', category: 'الصفات والأضداد', exampleTr: 'Yol çok uzun değil.', exampleAr: 'الطريق ليس طويلاً جداً.' },
  { tr: 'hızlı × yavaş', ar: 'سريع × بطيء', category: 'الصفات والأضداد', exampleTr: 'Lütfen biraz yavaş konuşun.', exampleAr: 'من فضلك تحدث ببطء قليلاً.' },
  { tr: 'aç × tok', ar: 'جائع × شبعان', category: 'الصفات والأضداد', exampleTr: 'Çok açım, yemek yiyelim.', exampleAr: 'أنا جائع جداً، هيا نأكل.' },
  { tr: 'mutlu × üzgün', ar: 'سعيد × حزين', category: 'الصفات والأضداد', exampleTr: 'Seni gördüğüme çok mutluyum.', exampleAr: 'أنا سعيد جداً برؤيتك.' },
  { tr: 'yakın × uzak', ar: 'قريب × بعيد', category: 'الصفات والأضداد', exampleTr: 'İşim evime çok yakın.', exampleAr: 'عملي قريب جداً من بيتي.' },
  { tr: 'dolu × boş', ar: 'ممتلئ × فارغ', category: 'الصفات والأضداد', exampleTr: 'Otobüs bugün çok dolu.', exampleAr: 'الحافلة ممتلئة جداً اليوم.' },

  // الوقت والأرقام
  { tr: 'bugün / dün / yarın', ar: 'اليوم / أمس / غداً', category: 'الوقت والأرقام', exampleTr: 'Dün çalıştım, yarın dinleneceğim.', exampleAr: 'أمس عملت، وغداً سأرتاح.' },
  { tr: 'şimdi / hemen', ar: 'الآن / حالاً', category: 'الوقت والأرقام', exampleTr: 'Şimdi derse başlıyoruz.', exampleAr: 'الآن نبدأ الدرس.' },
  { tr: 'erken × geç', ar: 'مبكراً × متأخراً', category: 'الوقت والأرقام', exampleTr: 'Bugün işe geç kalmadım.', exampleAr: 'لم أتأخر عن العمل اليوم.' },
  { tr: 'sabah / öğle / akşam / gece', ar: 'صباح / ظهر / مساء / ليل', category: 'الوقت والأرقام', exampleTr: 'Akşam saat sekizde buluşalım.', exampleAr: 'لنلتقِ في الثامنة مساءً.' },
  { tr: 'hafta / ay / yıl', ar: 'أسبوع / شهر / سنة', category: 'الوقت والأرقام', exampleTr: 'Gelecek hafta sınavımız var.', exampleAr: 'الأسبوع القادم عندنا امتحان.' },
  { tr: 'saat / dakika / saniye', ar: 'ساعة / دقيقة / ثانية', category: 'الوقت والأرقام', exampleTr: 'On dakika sonra geliyorum.', exampleAr: 'سآتي بعد عشر دقائق.' },
  { tr: 'her gün / bazen / asla', ar: 'كل يوم / أحياناً / أبداً', category: 'الوقت والأرقام', exampleTr: 'Her gün Türkçe pratik yapıyorum.', exampleAr: 'أتدرب على التركية كل يوم.' },
  { tr: 'önce × sonra', ar: 'قبل × بعد', category: 'الوقت والأرقام', exampleTr: 'Yemekten önce ellerini yıka.', exampleAr: 'اغسل يديك قبل الطعام.' },

  // الجسم والصحة
  { tr: 'baş / göz / kulak', ar: 'رأس / عين / أذن', category: 'الجسم والصحة', exampleTr: 'Bugün başım çok ağrıyor.', exampleAr: 'اليوم رأسي يؤلمني جداً.' },
  { tr: 'burun / ağız / diş', ar: 'أنف / فم / سن', category: 'الجسم والصحة', exampleTr: 'Dişim ağrıyor, doktora gidiyorum.', exampleAr: 'سني يؤلمني، أذهب للطبيب.' },
  { tr: 'boğaz / mide / karın', ar: 'حلق / معدة / بطن', category: 'الجسم والصحة', exampleTr: 'Boğazım ağrıyor ve öksürüyorum.', exampleAr: 'حلقي يؤلمني وأسعل.' },
  { tr: 'el / kol / ayak / bacak', ar: 'يد / ذراع / قدم / ساق', category: 'الجسم والصحة', exampleTr: 'Çok yürüdüm, ayaklarım ağrıyor.', exampleAr: 'مشيت كثيراً، قدماي تؤلمانني.' },
  { tr: 'kalp / sırt / bel', ar: 'قلب / ظهر / أسفل الظهر', category: 'الجسم والصحة', exampleTr: 'Ağır çanta taşıdım, belim ağrıyor.', exampleAr: 'حملت حقيبة ثقيلة، ظهري يؤلمني.' },
  { tr: 'ateş / öksürük / grip', ar: 'حمى / سعال / إنفلونزا', category: 'الجسم والصحة', exampleTr: 'Çocuğun ateşi var.', exampleAr: 'الطفل عنده حرارة (حمى).' },
  { tr: 'ilaç / reçete / muayene', ar: 'دواء / وصفة طبية / كشف طبي', category: 'الجسم والصحة', exampleTr: 'Eczaneden ilaç aldım.', exampleAr: 'اشتريت الدواء من الصيدلية.' },
  { tr: 'hasta × sağlıklı', ar: 'مريض × بصحة جيدة', category: 'الجسم والصحة', exampleTr: 'Geçmiş olsun, çabuk iyileş!', exampleAr: 'ألف سلامة، أتمنى لك الشفاء العاجل!' }
];
