import type { Lesson } from '../types';

export const LESSONS_UNIT_1_TO_2: Lesson[] = [
  // =========================================================
  // LESSON 1: Alphabet & Pronunciation
  // =========================================================
  {
    id: 'u1-alphabet',
    unitId: 1,
    order: 1,
    titleAr: 'الأبجدية التركية والنطق الصحيح',
    titleTr: 'Türk Alfabesi (29 Harf)',
    summaryAr: 'التعرف على الـ 29 حرفاً، تقسيم الحروف الصوتية والساكنة، والحروف التركية الخاصة ونطقها الدقيق.',
    keywords: ['أبجدية', 'حروف', 'نطق', 'alfabe', 'harf', 'yumuşak g', 'ğ', 'ı', 'İ', 'ö', 'ü', 'ç', 'ş'],
    conceptAr: [
      'الأبجدية التركية تتكون من 29 حرفاً بالضبط: 8 حروف صوتية (Ünlüler) و 21 حرفاً ساكناً (Ünsüzler). الميزة الكبرى في اللغة التركية أنها لغة صوتية تماماً، يعني كل حرف يُنطق كما يُكتب ولا توجد حروف صامتة مثل الإنجليزية.',
      'الحروف الإنجليزية Q و W و X غير موجودة في الأبجدية التركية. في المقابل توجد 7 حروف لها صوت أو شكل خاص جداً لازم تتقنها من أول يوم وهي: Ç, Ğ, I, İ, Ö, Ş, Ü.',
      'أهم فخ للمبتدئين هو الفرق بين حرف I/ı (بدون نقطة، صوت ثقيل مفخم) وحرف İ/i (بنقطة، صوت خفيف مرقق). في التركية لا نكتب حرف كبير I كبديل عن i أبداً، فكلمة İstanbul تبدأ بحرف İ بنقطة.'
    ],
    formulas: [
      {
        labelAr: 'تصنيف الـ 8 حروف الصوتية (أساس كل قواعد اللغة التركية)',
        parts: [
          { text: 'Kalın: a, ı, o, u', role: 'change' },
          { text: ' | ', role: 'operator' },
          { text: 'İnce: e, i, ö, ü', role: 'harmony' }
        ],
        exampleTr: 'Kapı (ثقيلة: a, ı) | Evler (خفيفة: e, e)',
        exampleAr: 'باب / بيوت'
      },
      {
        labelAr: 'قاعدة حرف الـ Ğ (Yumuşak G)',
        parts: [
          { text: 'حرف صوتي', role: 'stem' },
          { text: ' + ', role: 'operator' },
          { text: 'ğ', role: 'buffer' },
          { text: ' = ', role: 'operator' },
          { text: 'مدّ الحرف الصوتي قبله', role: 'harmony' }
        ],
        exampleTr: 'Dağ (دااا) / Öğrenci (أووورنجي)',
        exampleAr: 'جبل / طالب'
      }
    ],
    tables: [
      {
        title: 'الحروف التركية الخاصة والفرق بينها وبين الإنجليزية',
        headers: ['الحرف', 'النطق بالعربي', 'ملاحظة مهمة', 'مثال'],
        rows: [
          ['C / c', 'ج معطشة (مثل جمل)', 'لا يُنطق أبداً مثل S أو K', 'Cam (زجاج)'],
          ['Ç / ç', 'تش (مثل chair)', 'نفس نطق ch بالإنجليزية', 'Çay (شاي)'],
          ['G / g', 'ج مصرية (مثل go)', 'واضح دائماً', 'Göz (عين)'],
          ['Ğ / ğ', 'مدّ للحرف السابق أو ي خفيفة جداً', 'لا تبدأ به أي كلمة تركية أبداً', 'Yağmur (مطر)'],
          ['I / ı', 'كسرة ثقيلة من الحلق (بدون نقطة)', 'الكبير I والصغير ı كلاهما بدون نقطة', 'Işık (ضوء)'],
          ['İ / i', 'كسرة خفيفة مرققة (بنقطة)', 'الكبير İ والصغير i كلاهما بنقطة', 'İsim (اسم)'],
          ['Ö / ö', 'e مع ضم الشفتين', 'نسخة خفيفة من حرف o', 'Öğretmen (معلم)'],
          ['Ş / ş', 'شين (مثل شمس)', 'نفس نطق sh بالإنجليزية', 'Şehir (مدينة)'],
          ['Ü / ü', 'i مع ضم الشفتين', 'نسخة خفيفة من حرف u', 'Üniversite (جامعة)']
        ]
      }
    ],
    examples: [
      { tr: 'Merhaba, benim adım Ahmet.', ar: 'مرحباً، اسمي أحمد.', breakdown: 'نطق الـ h واضح في كل الكلمات' },
      { tr: 'Öğretmen tahtaya yazıyor.', ar: 'المعلم يكتب على السبورة.', breakdown: 'öğ → مدّ خفيف لحرف ö' },
      { tr: 'Çocuk bahçede oynuyor.', ar: 'الطفل يلعب في الحديقة.', breakdown: 'ç = تش، c = ج' },
      { tr: 'İstanbul çok büyük bir şehir.', ar: 'إسطنبول مدينة كبيرة جداً.', breakdown: 'İ بنقطة، ş = ش، ü مضمومة خفيفة' },
      { tr: 'Sıcak çay içiyorum.', ar: 'أشرب شاياً ساخناً.', breakdown: 'ı بدون نقطة (ثقيلة)، i بنقطة (خفيفة)' }
    ],
    exceptions: [
      {
        title: 'حرف الـ ı وحرف الـ i ليسا نفس الحرف!',
        detail: 'تغيير النقطة يغير المعنى تماماً في اللغة التركية.',
        examples: ['sık (متكرر/ضيق) مقابل sik (لفظ غير لائق)', 'ılık (دافئ) مقابل ilik (نخاع/زر)', 'kız (بنت) مقابل çiz (ارسم)']
      },
      {
        title: 'الحروف الممدودة بالقبعة (Â, Î, Û)',
        detail: 'تظهر أحياناً في كلمات عربية أو فارسية الأصل لتمييز المعنى أو ترقيق الحرف قبلها.',
        examples: ['kar (ثلج) مقابل kâr (ربح)', 'hala (عمة) مقابل hâlâ (ما زال)', 'rüzgâr (رياح)']
      }
    ],
    examTipsAr: [
      'استخدم لوحة الحروف الصوتية في قسم المختبر لسماع نطق كل حرف ومثاله.',
      'عند كتابة إجابة في الامتحان، تأكد دائماً من وضع النقطة أو حذفها في حرفي i و ı لأن المعنى والقاعدة يعتمدان عليهما.',
      'تذكر أن حرف H ينطق دائماً في التركية (حتى في كلمة hastane أو sabah).'
    ],
    quiz: [
      {
        id: 'q-u1-1-1',
        lessonId: 'u1-alphabet',
        unitId: 1,
        type: 'mcq',
        promptAr: 'كم عدد الحروف الصوتية (Ünlüler) في اللغة التركية؟',
        options: ['5 حروف', '6 حروف', '8 حروف', '10 حروف'],
        answer: '8 حروف',
        explanationAr: 'اللغة التركية بها 29 حرفاً: 8 حروف صوتية (a, e, ı, i, o, ö, u, ü) و 21 حرفاً ساكناً.'
      },
      {
        id: 'q-u1-1-2',
        lessonId: 'u1-alphabet',
        unitId: 1,
        type: 'mcq',
        promptAr: 'أي مجموعة تحتوي فقط على الحروف الصوتية الخفيفة (İnce Ünlüler)؟',
        options: ['a, ı, o, u', 'e, i, ö, ü', 'a, e, i, o', 'ı, i, u, ü'],
        answer: 'e, i, ö, ü',
        explanationAr: 'الحروف الصوتية الخفيفة هي التي تحمل نقاطاً (i, ö, ü) بالإضافة إلى حرف e.'
      },
      {
        id: 'q-u1-1-3',
        lessonId: 'u1-alphabet',
        unitId: 1,
        type: 'mcq',
        promptAr: 'ما هي الكتابة الصحيحة لحرف (i) الكبير في بداية كلمة إسطنبول؟',
        options: ['Istanbul', 'İstanbul', 'İstabul', 'Istânbul'],
        answer: 'İstanbul',
        explanationAr: 'حرف i الصغير بنقطة، وحرفه الكبير İ بنقطة أيضاً. أما I بدون نقطة فهو الحرف الكبير لـ ı.'
      },
      {
        id: 'q-u1-1-4',
        lessonId: 'u1-alphabet',
        unitId: 1,
        type: 'mcq',
        promptAr: 'ما وظيفة حرف Ğ (yumuşak g) في الكلمة التركية؟',
        options: ['ينطق مثل حرف الغين دائماً', 'يأتي فقط في بداية الكلمة', 'يمدّ الحرف الصوتي الذي قبله ولا تبدأ به كلمة', 'ينطق مثل حرف J'],
        answer: 'يمدّ الحرف الصوتي الذي قبله ولا تبدأ به كلمة',
        explanationAr: 'حرف ğ لا تبدأ به أي كلمة في اللغة التركية، وعمله الأساسي مدّ وتليين الحرف الصوتي السابق له.'
      }
    ]
  },

  // =========================================================
  // LESSON 2: Vowel Harmony (2-way & 4-way)
  // =========================================================
  {
    id: 'u1-harmony',
    unitId: 1,
    order: 2,
    titleAr: 'قواعد التوافق الصوتي الثنائي والرباعي',
    titleTr: 'Ünlü Uyumu (2-li ve 4-lü)',
    summaryAr: 'المحرك الأساسي لكل اللواحق في اللغة التركية: كيف تختار الحرف الصوتي الصحيح داخل أي لاحقة بدون حفظ أعمى.',
    keywords: ['توافق صوتي', 'ثنائي', 'رباعي', 'ünlü uyumu', 'harmony', 'a', 'e', 'ı', 'i', 'u', 'ü', 'saatler', 'kalpler'],
    conceptAr: [
      'اللغة التركية لغة التصاقية (Agglutinative)، يعني نضيف لواحق (Suffixes) لنهاية الكلمة للتعبير عن الجمع والملكية وحروف الجر والأزمنة. لكي يكون النطق سلساً ومريحاً على اللسان، يتغير الحرف الصوتي في اللاحقة ليتوافق مع "آخر حرف صوتي" في الكلمة الأصلية.',
      'توجد قاعدتان فقط تحكمان كل لواحق اللغة التركية بالكامل: قاعدة التوافق الثنائي (ويرمز لها بحرف A كبير: يعني إما a أو e)، وقاعدة التوافق الرباعي (ويرمز لها بحرف I كبير: يعني إما ı أو i أو u أو ü).',
      'قاعدة ذهبية: لا تنظر أبداً لبداية الكلمة! دائماً انظر إلى "آخر حرف صوتي" في الكلمة قبل إضافة اللاحقة مباشرة. مثلاً كلمة kitap آخر حرف صوتي فيها هو a (ثقيل)، وكلمة televizyon آخر حرف صوتي فيها هو o (ثقيل ومضموم).'
    ],
    formulas: [
      {
        labelAr: 'التوافق الصوتي الثنائي (2-Way Harmony: رمزها A)',
        parts: [
          { text: 'a, ı, o, u', role: 'change' },
          { text: ' → ', role: 'operator' },
          { text: 'a', role: 'harmony' },
          { text: '  |  ', role: 'operator' },
          { text: 'e, i, ö, ü', role: 'stem' },
          { text: ' → ', role: 'operator' },
          { text: 'e', role: 'harmony' }
        ],
        exampleTr: 'masa → masalar / ev → evler',
        exampleAr: 'تُستخدم مع: -lAr (الجمع)، -dA (في)، -dAn (من)، -(y)A (إلى)، -mAk (المصدر)'
      },
      {
        labelAr: 'التوافق الصوتي الرباعي (4-Way Harmony: رمزها I)',
        parts: [
          { text: 'a, ı → ı', role: 'harmony' },
          { text: ' | ', role: 'operator' },
          { text: 'e, i → i', role: 'harmony' },
          { text: ' | ', role: 'operator' },
          { text: 'o, u → u', role: 'harmony' },
          { text: ' | ', role: 'operator' },
          { text: 'ö, ü → ü', role: 'harmony' }
        ],
        exampleTr: 'kapı → kapıyı / ev → evi / okul → okulu / göz → gözü',
        exampleAr: 'تُستخدم مع: mI (هل)، -(I)yor (الحاضر)، -dI (الماضي)، -(y)I (المفعول)، -lI، -sIz، الملكية'
      }
    ],
    tables: [
      {
        title: 'خريطة الـ 8 حروف الصوتية (ثقيل/خفيف، مسطح/مضموم)',
        headers: ['الصفة', 'ثقيل (Kalın)', 'خفيف (İnce)', 'التوافق الثنائي (A)', 'التوافق الرباعي (I)'],
        rows: [
          ['مسطح واسع (Düz-Geniş)', 'a', 'e', 'a → a / e → e', 'a → ı / e → i'],
          ['مسطح ضيق (Düz-Dar)', 'ı', 'i', 'ı → a / i → e', 'ı → ı / i → i'],
          ['مضموم واسع (Yuvarlak-Geniş)', 'o', 'ö', 'o → a / ö → e', 'o → u / ö → ü'],
          ['مضموم ضيق (Yuvarlak-Dar)', 'u', 'ü', 'u → a / ü → e', 'u → u / ü → ü']
        ]
      },
      {
        title: 'استثناءات التوافق الصوتي (كلمات دخيلة تأخذ توافقاً خفيفاً دائماً)',
        headers: ['الكلمة', 'المعنى', 'الجمع الصحيح', 'في / عند', 'المفعول به'],
        rows: [
          ['saat', 'ساعة', 'saatler', 'saatte', 'saati'],
          ['kalp', 'قلب', 'kalpler', 'kalpte', 'kalbi'],
          ['hayal', 'خيال / حلم', 'hayaller', 'hayalde', 'hayali'],
          ['harf', 'حرف', 'harfler', 'harfte', 'harfi'],
          ['gol', 'هدف (كرة)', 'goller', 'golde', 'golü'],
          ['rol', 'دور', 'roller', 'rolde', 'rolü'],
          ['alkol', 'كحول', 'alkoller', 'alkolde', 'alkolü'],
          ['seyahat', 'سفر / رحلة', 'seyahatler', 'seyahatte', 'seyahati'],
          ['sembol', 'رمز', 'semboller', 'sembolde', 'sembolü'],
          ['hal', 'حال / وضع', 'haller', 'halde', 'hali']
        ],
        caption: 'تُحفظ هذه الكلمات لأنها تأتي بكثرة في امتحانات A1 كفخ للتوافق الصوتي!'
      }
    ],
    examples: [
      { tr: 'Okulda yeni öğrenciler var.', ar: 'يوجد طلاب جدد في المدرسة.', breakdown: 'okul (u) + da (ثنائي) | öğrenci (i) + ler (ثنائي)' },
      { tr: 'Bu gözlüğü çok beğendim.', ar: 'أعجبتني هذه النظارة جداً.', breakdown: 'göz (ö) + lük (رباعي ü) + ü (رباعي ü)' },
      { tr: 'Saatler çok hızlı geçiyor.', ar: 'الساعات تمر بسرعة كبيرة.', breakdown: 'saat + ler (استثناء خفيف!)' },
      { tr: 'Kalbim çok hızlı atıyor.', ar: 'قلبي ينبض بسرعة كبيرة.', breakdown: 'kalp → kalb + im (استثناء خفيف + تليين)' }
    ],
    exceptions: [
      {
        title: 'لواحق لا تخضع للتوافق الصوتي إطلاقاً',
        detail: 'بعض اللواحق لها شكل ثابت لا يتغير مهما كان آخر حرف صوتي في الكلمة.',
        examples: ['-yor (الحاضر ثابت بـ o: geliyor, gidiyor)', '-ki (إلا في كلمتين: dünkü, bugünkü)', '-ken (بينما)', '-leyin (في وقت: sabahleyin)']
      }
    ],
    examTipsAr: [
      'احفظ هذا الاختصار السريع للرباعي: (a, ı → ı) | (e, i → i) | (o, u → u) | (ö, ü → ü).',
      'كلمة saat (ساعة) هي أشهر سؤال فخ في امتحان A1: دائماً saatler و saatte و saati.',
      'لو الكلمة طويلة مثل bilgisayar (كمبيوتر)، ركز فقط على آخر حرف صوتي (a) فتأخذ التوافق الثقيل.'
    ],
    quiz: [
      {
        id: 'q-u1-2-1',
        lessonId: 'u1-harmony',
        unitId: 1,
        type: 'mcq',
        promptAr: 'ما هو الحرف الصوتي المناسب في التوافق الرباعي لكلمة (göz)؟',
        options: ['ı', 'i', 'u', 'ü'],
        answer: 'ü',
        explanationAr: 'آخر حرف صوتي في göz هو ö، وفي التوافق الرباعي: ö و ü يأخذان ü.'
      },
      {
        id: 'q-u1-2-2',
        lessonId: 'u1-harmony',
        unitId: 1,
        type: 'mcq',
        promptAr: 'أي جمع هو الصحيح لكلمة (saat)؟',
        options: ['saatlar', 'saatler', 'saatlerler', 'saatları'],
        answer: 'saatler',
        explanationAr: 'كلمة saat من الاستثناءات الدخيلة وتأخذ التوافق الخفيف دائماً: saatler.'
      },
      {
        id: 'q-u1-2-3',
        lessonId: 'u1-harmony',
        unitId: 1,
        type: 'mcq',
        promptAr: 'في التوافق الثنائي (-lar / -ler)، ماذا تأخذ كلمة (televizyon)؟',
        options: ['televizyonler', 'televizyonlar', 'televizyonlur', 'televizyonlür'],
        answer: 'televizyonlar',
        explanationAr: 'ننظر لآخر حرف صوتي فقط وهو o (ثقيل)، لذلك نختار -lar.'
      },
      {
        id: 'q-u1-2-4',
        lessonId: 'u1-harmony',
        unitId: 1,
        type: 'mcq',
        promptAr: 'ما هو الحرف الصوتي المناسب في التوافق الرباعي لكلمة (okul)؟',
        options: ['ı', 'i', 'u', 'ü'],
        answer: 'u',
        explanationAr: 'آخر حرف صوتي في okul هو u، وفي التوافق الرباعي: o و u يأخذان u.'
      }
    ]
  },

  // =========================================================
  // LESSON 3: Consonant Mutations & Buffer Letters
  // =========================================================
  {
    id: 'u1-consonants',
    unitId: 1,
    order: 3,
    titleAr: 'تغيرات الحروف الساكنة وحروف الحماية وسقوط الصوتي',
    titleTr: 'Ünsüz Uyumu, Yumuşama, Düşme & Kaynaştırma',
    summaryAr: 'قواعد Fıstıkçı Şahap للتشديد، و KeTÇaP للتليين، وسقوط الحرف الصوتي، وحروف الحماية YaŞaSıN التي تمنع التقاء حرفين صوتيين.',
    keywords: ['fıstıkçı şahap', 'ketçap', 'yumuşama', 'benzeşme', 'kaynaştırma', 'yaşasın', 'ünlü düşmesi', 'حماية', 'تليين', 'تشديد'],
    conceptAr: [
      'إلى جانب التوافق الصوتي، توجد 4 ظواهر صوتية أساسية تحدث عند ربط اللواحق بالكلمات التركية. إتقانها من البداية سيجعلك تكتب أي كلمة تركية بدون أخطاء إملائية.',
      'أولاً: تشديد الحروف الساكنة (Ünsüz Benzeşmesi: Fıstıkçı Şahap). إذا انتهت الكلمة بأحد الحروف الـ 8 الحادة المجموعة في جملة (FıSTıKÇı ŞaHaP: f, s, t, k, ç, ş, h, p) وجاء بعدها لاحقة تبدأ بـ d أو c أو g، تتحول هذه الحروف تلقائياً إلى t أو ç أو k.',
      'ثانياً: تليين الحروف الساكنة (Ünsüz Yumuşaması: KeTÇaP). إذا انتهت الكلمة بـ (p, ç, t, k) وجاء بعدها لاحقة تبدأ بحرف صوتي، تلين هذه الحروف: p → b، ç → c، t → d، k → ğ (و nk → ng).',
      'ثالثاً: حروف الحماية (Kaynaştırma: YaŞaSıN: y, ş, s, n). في اللغة التركية يُمنع التقاء حرفين صوتيين متتاليين داخل الكلمة الواحدة. لذلك نضع حرف حماية بين الكلمة واللاحقة: الحرف y هو الأشهر، و s للملكية الغائب، و n للإضافة وبعد ملكية الغائب، و ş لأعداد التوزيع.',
      'رابعاً: سقوط الحرف الصوتي (Ünlü Düşmesi). بعض الكلمات ذات المقطعين (أغلبها أعضاء جسم وكلمات عربية الأصل) يسقط الحرف الصوتي الضيق في مقطعها الثاني عند إضافة لاحقة تبدأ بصوتي، مثل: burun → burnu، şehir → şehri، isim → ismi.'
    ],
    formulas: [
      {
        labelAr: 'قاعدة التشديد (Fıstıkçı Şahap)',
        parts: [
          { text: 'نهاية: f, s, t, k, ç, ş, h, p', role: 'stem' },
          { text: ' + ', role: 'operator' },
          { text: 'd / c / g', role: 'change' },
          { text: ' → ', role: 'operator' },
          { text: 't / ç / k', role: 'harmony' }
        ],
        exampleTr: 'mutfak + da → mutfakta | sınıf + dan → sınıftan | kitap + cı → kitapçı',
        exampleAr: 'في المطبخ | من الفصل | بائع كتب'
      },
      {
        labelAr: 'قاعدة التليين (KeTÇaP)',
        parts: [
          { text: 'p→b | ç→c | t→d | k→ğ', role: 'change' },
          { text: '  عند إضافة  ', role: 'operator' },
          { text: 'لاحقة تبدأ بحرف صوتي', role: 'harmony' }
        ],
        exampleTr: 'kitap + ı → kitabı | ağaç + a → ağaca | çocuk + um → çocuğum | renk + i → rengi',
        exampleAr: 'كتابه | إلى الشجرة | طفلي | لونه'
      },
      {
        labelAr: 'حروف الحماية (YaŞaSıN: y, ş, s, n)',
        parts: [
          { text: 'كلمة تنتهي بصوتي', role: 'stem' },
          { text: ' + ', role: 'operator' },
          { text: 'y / s / n / ş', role: 'buffer' },
          { text: ' + ', role: 'operator' },
          { text: 'لاحقة تبدأ بصوتي', role: 'harmony' }
        ],
        exampleTr: 'araba + y + a → arabaya | araba + s + ı → arabası | araba + n + ın → arabanın',
        exampleAr: 'إلى السيارة | سيارته | الخاص بالسيارة'
      }
    ],
    tables: [
      {
        title: 'أشهر كلمات سقوط الحرف الصوتي (Ünlü Düşmesi) في مستوى A1',
        headers: ['الكلمة الأصلية', 'المعنى', 'بعد إضافة لاحقة صوتية', 'المعنى'],
        rows: [
          ['isim', 'اسم', 'ismim / ismi', 'اسمي / اسمه'],
          ['resim', 'صورة / رسم', 'resmi / resimim (خطأ! الصواب resmim)', 'صورته / صورتي'],
          ['şehir', 'مدينة', 'şehri / şehre', 'مدينته / إلى المدينة'],
          ['burun', 'أنف', 'burnum / burnu', 'أنفي / أنفه'],
          ['ağız', 'فم', 'ağzım / ağzı', 'فمي / فمه'],
          ['karın', 'بطن', 'karnım / karnı', 'بطني / بطنه'],
          ['omuz', 'كتف', 'omzum / omzu', 'كتفي / كتفه'],
          ['oğul', 'ابن', 'oğlum / oğlu', 'ابني / ابنه'],
          ['akıl', 'عقل', 'aklım / aklı', 'عقلي / عقله'],
          ['vakit', 'وقت', 'vaktim / vakti', 'وقتي / وقته'],
          ['fikir', 'فكرة', 'fikrim / fikri', 'فكرتي / فكرته'],
          ['beyin', 'مخ / دماغ', 'beynim / beyni', 'دماغي / دماغه']
        ]
      }
    ],
    examples: [
      { tr: 'Mutfakta kahve yapıyorum.', ar: 'أعدّ القهوة في المطبخ.', breakdown: 'mutfak (k) + da → mutfakta (تشديد)' },
      { tr: 'Kitabımı masada unuttum.', ar: 'نسيت كتابي على الطاولة.', breakdown: 'kitap → kitab + ım + ı (تليين p→b)' },
      { tr: 'İsmim Ömer, İstanbul şehrinde yaşıyorum.', ar: 'اسمي عمر، أعيش في مدينة إسطنبول.', breakdown: 'isim → ismim | şehir → şehri + n + de' },
      { tr: 'Annesi odaya giriyor.', ar: 'والدته تدخل إلى الغرفة.', breakdown: 'anne + s + i | oda + y + a' },
      { tr: 'Ahmet\'i parkta gördüm.', ar: 'رأيت أحمد في الحديقة.', breakdown: 'أسماء العلم لا يتغير إملاؤها بالتليين: Ahmet\'i' }
    ],
    exceptions: [
      {
        title: 'متى لا يحدث التليين (KeTÇaP)؟',
        detail: 'هناك 3 حالات مشهورة جداً لا تلين فيها الحروف p, ç, t, k:',
        examples: [
          'أسماء العلم في الكتابة (ينطق ليناً أحياناً لكن يُكتب ثابتاً): Ahmet\'i، Zonguldak\'a، Mehmet\'in',
          'معظم الكلمات ذات المقطع الواحد: top → topu، süt → sütü، saç → saçı، at → atı، et → eti (استثناء: çok → çoğu، dört → dördü، kalp → kalbi)',
          'الكلمات الدخيلة (عربية/أجنبية): saat → saati، hukuk → hukuku، devlet → devleti، sanat → sanatı، bilet → bileti، market → markete، ceket → ceketi'
        ]
      }
    ],
    examTipsAr: [
      'قاعدة Fıstıkçı Şahap هي أكثر سبب للأخطاء الإملائية في امتحانات A1: راقب آخر حرف في الكلمة قبل إضافة -da أو -dan أو -dı.',
      'تذكر أن أسماء الأعضاء (burun, ağız, karın, omuz, boyun, alın) وكلمات (isim, resim, şehir, oğul) تسقط حرفها الصوتي عند إضافة لاحقة صوتية.',
      'حرف الحماية s يأتي فقط مع لاحقة ملكية الغائب (Onun: arabası)، أما حرف y فهو العام.'
    ],
    quiz: [
      {
        id: 'q-u1-3-1',
        lessonId: 'u1-consonants',
        unitId: 1,
        type: 'mcq',
        promptAr: 'ما الصيغة الصحيحة لـ "في المطبخ" (mutfak + -dA)؟',
        options: ['mutfakda', 'mutfakta', 'mutfağda', 'mutfakte'],
        answer: 'mutfakta',
        explanationAr: 'كلمة mutfak تنتهي بحرف k (من حروف Fıstıkçı Şahap) وآخر صوتي a، لذلك تصبح mutfakta.'
      },
      {
        id: 'q-u1-3-2',
        lessonId: 'u1-consonants',
        unitId: 1,
        type: 'mcq',
        promptAr: 'ما الصيغة الصحيحة لـ "طفلي" (çocuk + -um)؟',
        options: ['çocukum', 'çocuğum', 'çocuküm', 'çocuym'],
        answer: 'çocuğum',
        explanationAr: 'حرف k يلين إلى ğ عند إضافة لاحقة تبدأ بحرف صوتي: çocuk + um → çocuğum.'
      },
      {
        id: 'q-u1-3-3',
        lessonId: 'u1-consonants',
        unitId: 1,
        type: 'mcq',
        promptAr: 'أي كلمة منها تتعرض لسقوط حرف صوتي (Ünlü Düşmesi) عند إضافة -im؟',
        options: ['ev', 'isim', 'bilet', 'kalem'],
        answer: 'isim',
        explanationAr: 'كلمة isim يسقط منها حرف i الثاني عند إضافة لاحقة تبدأ بصوتي فتصبح ismim.'
      },
      {
        id: 'q-u1-3-4',
        lessonId: 'u1-consonants',
        unitId: 1,
        type: 'mcq',
        promptAr: 'ما الصيغة الصحيحة لـ "إلى السوق" (market + -(y)A)؟',
        options: ['markede', 'markete', 'marketa', 'marketye'],
        answer: 'markete',
        explanationAr: 'كلمة market دخيلة من الإنجليزية، فلا تخضع للتليين وتبقى t كما هي: markete.'
      }
    ]
  },

  // =========================================================
  // LESSON 4: Greetings, Demonstratives & Indefinite 'bir'
  // =========================================================
  {
    id: 'u1-greetings',
    unitId: 1,
    order: 4,
    titleAr: 'التحيات والتعارف وأسماء الإشارة وأداة النكرة',
    titleTr: 'Selamlaşma, Bu / Şu / O & Bir',
    summaryAr: 'عبارات التحية والوداع والتعارف الرسمية والودية، أسماء الإشارة للقريب والمتوسط والبعيد، وقاعدة موضع أداة النكرة bir.',
    keywords: ['تحيات', 'تعارف', 'merhaba', 'bu', 'şu', 'o', 'burası', 'şurası', 'orası', 'bir', 'نكرة', 'إشارة'],
    conceptAr: [
      'للتعبير عن أسماء الإشارة في التركية نستخدم 3 درجات للمسافة: Bu (هذا/هذه للقريب جداً الذي يمكنك لمسه)، Şu (ذلك للمتوسط القرب الذي تشير إليه)، و O (ذلك للبعيد أو غير المرئي). لا يوجد مذكر ومؤنث في اللغة التركية!',
      'للإشارة إلى الأماكن نستخدم: Burası (هذا المكان / هنا)، Şurası (ذلك المكان القريب)، Orası (ذلك المكان البعيد)، ونسأل عنها بـ Neresi? (أين هذا المكان؟).',
      'للسؤال عن غير العاقل (الأشياء والحيوانات) نستخدم Ne? (ما هذا؟)، وللسؤال عن الإنسان العاقل نستخدم Kim? (من هذا؟).',
      'أداة النكرة هي bir (تُعادل a / an في الإنجليزية). إذا وُجدت صفة قبل الاسم النكرة، تأتي الصفة قبل bir دائماً: güzel bir ev (بيت جميل) وليس bir güzel ev.'
    ],
    formulas: [
      {
        labelAr: 'ترتيب الصفة مع أداة النكرة bir',
        parts: [
          { text: 'الصفة (Sıfat)', role: 'harmony' },
          { text: ' + ', role: 'operator' },
          { text: 'bir', role: 'buffer' },
          { text: ' + ', role: 'operator' },
          { text: 'الاسم (İsim)', role: 'stem' }
        ],
        exampleTr: 'Büyük bir okul / Yeni bir araba',
        exampleAr: 'مدرسة كبيرة / سيارة جديدة'
      }
    ],
    tables: [
      {
        title: 'أسماء الإشارة للمفرد والجمع والمكان',
        headers: ['المسافة', 'مفرد (أشياء/أشخاص)', 'جمع (أشياء/أشخاص)', 'للمكان'],
        rows: [
          ['قريب جداً', 'Bu (هذا / هذه)', 'Bunlar (هؤلاء)', 'Burası (هذا المكان)'],
          ['متوسط البعد', 'Şu (ذلك القريب)', 'Şunlar (أولئك)', 'Şurası (ذلك المكان)'],
          ['بعيد / غائب', 'O (ذلك البعيد)', 'Onlar (أولئك)', 'Orası (ذلك المكان البعيد)']
        ]
      },
      {
        title: 'أهم عبارات التحية والردود اليومية (تأتي في أسئلة الحوار)',
        headers: ['العبارة التركية', 'المعنى', 'الرد الصحيح'],
        rows: [
          ['Merhaba / Selam', 'مرحباً / أهلاً', 'Merhaba / Selam'],
          ['Günaydın', 'صباح الخير', 'Günaydın'],
          ['İyi günler / İyi akşamlar / İyi geceler', 'يوم سعيد / مساء الخير / تصبح على خير', 'نفس العبارة'],
          ['Nasılsınız? / Nasılsın?', 'كيف حال حضرتك؟ / كيف حالك؟', 'İyiyim, teşekkür ederim. Siz nasılsınız?'],
          ['Hoş geldiniz!', 'أهلاً وسهلاً (للضيف)', 'Hoş bulduk! (أهلاً بكم)'],
          ['Hoşça kal! (يقولها المغادر)', 'مع السلامة', 'Güle güle! (يقولها الباقي في المكان)'],
          ['Görüşürüz / Görüşmek üzere', 'أراك لاحقاً', 'Görüşürüz!'],
          ['Memnun oldum', 'تشرفت بمعرفتك', 'Ben de memnun oldum'],
          ['Teşekkür ederim / Sağ ol', 'شكراً لك', 'Rica ederim / Bir şey değil'],
          ['Afiyet olsun', 'بالهناء والشفاء', 'Teşekkür ederim / Elinize sağlık'],
          ['Geçmiş olsun', 'ألف سلامة (للمريض أو بعد حادث)', 'Teşekkür ederim / Sağ olun']
        ]
      }
    ],
    examples: [
      { tr: 'Bu ne?: Bu bir kalem.', ar: 'ما هذا؟ هذا قلم.', breakdown: 'ne لغير العاقل' },
      { tr: 'Şu kim?: Şu benim arkadaşım Ali.', ar: 'من ذلك؟ ذلك صديقي علي.', breakdown: 'kim للعاقل' },
      { tr: 'Burası neresi?: Burası Taksim Meydanı.', ar: 'ما هذا المكان؟ هذا ميدان تقسيم.', breakdown: 'burası / neresi للأماكن' },
      { tr: 'Onlar kim?: Onlar öğrenciler.', ar: 'من أولئك؟ أولئك طلاب.', breakdown: 'مع العاقل يمكن جمع الخبر' },
      { tr: 'Bu çok güzel bir kitap.', ar: 'هذا كتاب جميل جداً.', breakdown: 'الصفة قبل bir دائماً' }
    ],
    exceptions: [
      {
        title: 'لا تخلط بين Hoşça kal و Güle güle!',
        detail: 'الشخص الذي يغادر المكان يقول Hoşça kal (أو Hoşça kalın للاحترام)، والشخص الذي يبقى في المكان يرد عليه بـ Güle güle.',
        examples: ['المغادر: Hoşça kal!', 'المقيم في البيت: Güle güle!']
      },
      {
        title: 'Bunlar / Şunlar / Onlar مع غير العاقل',
        detail: 'عندما يكون الفاعل bunlar أو şunlar لغير العاقل، لا نضيف -lar/-ler للاسم الثاني عادةً.',
        examples: ['Bunlar ne?: Bunlar kitap. (أصح وأكثر طبيعية من Bunlar kitaplar)']
      }
    ],
    examTipsAr: [
      'في أسئلة الحوار (Diyalog) يكثر سؤال الرد على Hoş geldiniz (الرد دائماً: Hoş bulduk) والرد على Teşekkür ederim (الرد: Rica ederim).',
      'انتبه للفرق بين Ne? (ما هذا لغير العاقل) و Kim? (من للعاقل) و Neresi? (أين/ما هذا المكان).'
    ],
    quiz: [
      {
        id: 'q-u1-4-1',
        lessonId: 'u1-greetings',
        unitId: 1,
        type: 'mcq',
        promptAr: 'عندما يقول لك صاحب المحل "Hoş geldiniz"، ما الرد الصحيح؟',
        options: ['Rica ederim', 'Hoş bulduk', 'Güle güle', 'Afiyet olsun'],
        answer: 'Hoş bulduk',
        explanationAr: 'الرد الثابت على Hoş geldiniz (أهلاً بكم) هو دائماً Hoş bulduk.'
      },
      {
        id: 'q-u1-4-2',
        lessonId: 'u1-greetings',
        unitId: 1,
        type: 'mcq',
        promptAr: 'ما الترتيب الصحيح لجملة "هذا بيت كبير"؟',
        options: ['Bu bir büyük ev.', 'Bu büyük bir ev.', 'Bu ev bir büyük.', 'Bir büyük ev bu.'],
        answer: 'Bu büyük bir ev.',
        explanationAr: 'أداة النكرة bir تأتي بين الصفة والاسم: الصفة + bir + الاسم.'
      },
      {
        id: 'q-u1-4-3',
        lessonId: 'u1-greetings',
        unitId: 1,
        type: 'mcq',
        promptAr: 'أكمل السؤال: "______ neresi?: Orası İstanbul."',
        options: ['O', 'Orası', 'Onlar', 'Kim'],
        answer: 'Orası',
        explanationAr: 'للسؤال عن المكان نستخدم Burası / Şurası / Orası مع أداة السؤال Neresi?.'
      },
      {
        id: 'q-u1-4-4',
        lessonId: 'u1-greetings',
        unitId: 1,
        type: 'mcq',
        promptAr: 'أكمل السؤال: "Şu ______?: Şu doktor Mehmet."',
        options: ['ne', 'neresi', 'kim', 'kaç'],
        answer: 'kim',
        explanationAr: 'لأن الإجابة شخص عاقل (الدكتور محمد)، نستخدم أداة السؤال Kim?.'
      }
    ]
  },

  // =========================================================
  // LESSON 5: Plural -lAr & Question Particle mI & değil
  // =========================================================
  {
    id: 'u1-plural-question',
    unitId: 1,
    order: 5,
    titleAr: 'الجمع وأداة الاستفهام "هل" والنفي بـ değil',
    titleTr: 'Çoğul Eki (-lAr), Soru Eki (mI) & Değil',
    summaryAr: 'كيفية جمع الأسماء، قاعدة عدم الجمع بعد الأرقام وكلمات الكمية، أداة السؤال هل (mı/mi/mu/mü)، والإجابة بالإيجاب والنفي.',
    keywords: ['جمع', 'çoğul', 'lar', 'ler', 'هل', 'soru', 'mı', 'mi', 'mu', 'mü', 'değil', 'evet', 'hayır'],
    conceptAr: [
      'لجمع أي اسم في التركية نضيف لاحقة الجمع -lar (بعد الحروف الثقيلة a, ı, o, u) أو -ler (بعد الحروف الخفيفة e, i, ö, ü) حسب قاعدة التوافق الثنائي.',
      'قاعدة ذهبية لا تُنسى أبداً: في اللغة التركية يُمنع إضافة لاحقة الجمع (-lar / -ler) إذا سبق الاسم رقم أو كلمة دالة على الكمية (مثل çok, az, kaç, birkaç, biraz). نقول beş kitap (خمسة كتب) ولا نقول beş kitaplar أبداً!',
      'لتكوين سؤال "هل...؟" نستخدم أداة الاستفهام mI والتي تأخذ 4 أشكال حسب التوافق الرباعي (mı, mi, mu, mü). تُكتب دائماً منفصلة بمسافة عن الكلمة التي تسبقها، لكنها تتبع توافقها الصوتي!',
      'للإجابة بـ "نعم" نستخدم Evet، وللإجابة بـ "لا" في الجمل الاسمية نستخدم Hayır + الاسم + değil (ليس).'
    ],
    formulas: [
      {
        labelAr: 'لاحقة الجمع (توافق ثنائي)',
        parts: [
          { text: 'الاسم', role: 'stem' },
          { text: ' + ', role: 'operator' },
          { text: '-lar / -ler', role: 'harmony' }
        ],
        exampleTr: 'araba → arabalar | defter → defterler | saat → saatler (استثناء)',
        exampleAr: 'سيارات | دفاتر | ساعات'
      },
      {
        labelAr: 'أداة الاستفهام "هل" (توافق رباعي + مسافة منفصلة)',
        parts: [
          { text: 'الكلمة', role: 'stem' },
          { text: ' [مسافة] ', role: 'operator' },
          { text: 'mı / mi / mu / mü', role: 'harmony' },
          { text: ' ?', role: 'operator' }
        ],
        exampleTr: 'Bu kitap mı? / Bu ev mi? / Bu okul mu? / Bu göz mü?',
        exampleAr: 'هل هذا كتاب؟ / هل هذا بيت؟ / هل هذه مدرسة؟ / هل هذه عين؟'
      }
    ],
    tables: [
      {
        title: 'حالات أداة السؤال mI حسب آخر حرف صوتي',
        headers: ['آخر حرف صوتي', 'أداة السؤال', 'السؤال', 'الإجابة بالإثبات', 'الإجابة بالنفي'],
        rows: [
          ['a, ı', 'mı', 'Bu masa mı?', 'Evet, bu masa.', 'Hayır, bu masa değil.'],
          ['e, i', 'mi', 'Bu kalem mi?', 'Evet, bu kalem.', 'Hayır, bu kalem değil.'],
          ['o, u', 'mu', 'Bu doktor mu?', 'Evet, bu doktor.', 'Hayır, bu doktor değil.'],
          ['ö, ü', 'mü', 'Bu yüzük mü?', 'Evet, bu yüzük.', 'Hayır, bu yüzük değil.']
        ]
      }
    ],
    examples: [
      { tr: 'Sınıfta on beş öğrenci var.', ar: 'يوجد خمسة عشر طالباً في الفصل.', breakdown: 'لا نجمع öğrenci لوجود رقم on beş!' },
      { tr: 'Sokakta çok insan var.', ar: 'يوجد الكثير من الناس في الشارع.', breakdown: 'لا نجمع insan بعد كلمة çok!' },
      { tr: 'Bu çanta pahalı mı?: Hayır, pahalı değil, ucuz.', ar: 'هل هذه الحقيبة غالية؟ لا، ليست غالية، إنها رخيصة.', breakdown: 'pahalı (ı) → mı | نفي الصفة بـ değil' },
      { tr: 'Onlar öğrenci mi?: Evet, onlar öğrenci.', ar: 'هل هم طلاب؟ نعم، هم طلاب.', breakdown: 'öğrenci (i) → mi' },
      { tr: 'Bu gözlük mü?', ar: 'هل هذه نظارة؟', breakdown: 'gözlük (ü) → mü' }
    ],
    exceptions: [
      {
        title: 'استثناء وحيد لجمع الأسماء بعد الأرقام',
        detail: 'في العناوين والأسماء الشهيرة فقط (أسماء كتب أو أفلام أو معالم) يمكن وجود الجمع بعد الرقم.',
        examples: ['Üç Silahşörler (الفرسان الثلاثة)', 'Yedi Cüceler (الأقزام السبعة)', 'Kırk Haramiler (الأربعون حرامي)']
      },
      {
        title: 'أداة mI مع كلمات الاستثناء الدخيلة',
        detail: 'كلمة saat تأخذ mi (وليس mı!) لأنها تخضع للتوافق الخفيف.',
        examples: ['Bu saat mi? (صحيح)', 'Bu kalp mi? (صحيح)', 'Bu gol mü? (صحيح)']
      }
    ],
    examTipsAr: [
      'أشهر فخ في امتحان A1: يجيب لك جملة فيها رقم أو كلمة çok أو kaç ويحط لك اختيارين واحد فيه -lar والتاني بدون -lar. اختار دائماً المفرد بدون -lar!',
      'انتبه أن mI تكتب دائماً منفصلة عن الكلمة قبلها (Bu ev mi? وليس Bu evmi?).'
    ],
    quiz: [
      {
        id: 'q-u1-5-1',
        lessonId: 'u1-plural-question',
        unitId: 1,
        type: 'mcq',
        promptAr: 'أي جملة صحيحة نحوياً لـ "يوجد ثلاثة قطط"؟',
        options: ['Üç kediler var.', 'Üç kedi var.', 'Üç kedilar var.', 'Üçler kedi var.'],
        answer: 'Üç kedi var.',
        explanationAr: 'يُمنع إضافة لاحقة الجمع -lar/-ler بعد الأرقام في اللغة التركية.'
      },
      {
        id: 'q-u1-5-2',
        lessonId: 'u1-plural-question',
        unitId: 1,
        type: 'mcq',
        promptAr: 'أكمل السؤال: "Bu otobüs ______?"',
        options: ['mı', 'mi', 'mu', 'mü'],
        answer: 'mü',
        explanationAr: 'آخر حرف صوتي في otobüs هو ü، لذلك أداة السؤال المناسبة هي mü.'
      },
      {
        id: 'q-u1-5-3',
        lessonId: 'u1-plural-question',
        unitId: 1,
        type: 'mcq',
        promptAr: 'أكمل النفي: "Bu domates mi?: Hayır, bu domates ______."',
        options: ['yok', 'değil', 'mi', 'var'],
        answer: 'değil',
        explanationAr: 'لنفي هوية شيء أو صفة نستخدم değil (ليس).'
      },
      {
        id: 'q-u1-5-4',
        lessonId: 'u1-plural-question',
        unitId: 1,
        type: 'fill',
        promptAr: 'أكمل أداة السؤال الصحيحة: "Bu saat ______?"',
        promptTr: 'Bu saat ____?',
        answer: 'mi',
        explanationAr: 'كلمة saat من الاستثناءات التي تأخذ التوافق الخفيف، لذلك نستخدم mi وليس mı.'
      }
    ]
  },

  // =========================================================
  // LESSON 6: Locative Case -dA / -tA
  // =========================================================
  {
    id: 'u2-locative',
    unitId: 2,
    order: 6,
    titleAr: 'حرف الجر "في / على / عند" (حالة التواجد)',
    titleTr: 'Bulunma Durumu (-dA / -tA)',
    summaryAr: 'التعبير عن المكان والزمان والملكية المؤقتة باستخدام اللواحق الأربع (-da, -de, -ta, -te) وقاعدة الفاصلة العلوية مع أسماء العلم.',
    keywords: ['في', 'على', 'عند', 'bulunma', 'locative', 'da', 'de', 'ta', 'te', 'nerede', 'kimde', 'burada', 'orada'],
    conceptAr: [
      'للتعبير عن "في" أو "على" أو "عند" نضيف لاحقة التواجد (-dA) إلى نهاية الاسم. تجمع هذه اللاحقة بين قاعدتين درستهما: التوافق الصوتي الثنائي (a / e) وقاعدة Fıstıkçı Şahap للتشديد (d / t)، مما يعطينا 4 أشكال: -da, -de, -ta, -te.',
      'عند استخدامها مع أسماء العلم (الأشخاص، المدن، الدول) يجب وضع فاصلة علوية (Kesme İşareti \') قبل اللاحقة، مثل: İstanbul\'da، Mısır\'da، Ahmet\'te.',
      'للسؤال عن المكان نستخدم Nerede? (أين؟)، وعند الأشخاص نستخدم Kimde? (عند من؟)، وللأشياء Neyde? (في ماذا؟).',
      'مع أسماء الإشارة bu / şu / o نضيف حرف الحماية n فتصبح: bunda, şunda, onda. ومع الأماكن: burada (هنا), şurada (هناك القريب), orada (هناك البعيد).'
    ],
    formulas: [
      {
        labelAr: 'المعادلة الكاملة لحالة التواجد (-dA / -tA)',
        parts: [
          { text: 'الاسم', role: 'stem' },
          { text: ' + ', role: 'operator' },
          { text: 't (بعد f,s,t,k,ç,ş,h,p) أو d', role: 'change' },
          { text: ' + ', role: 'operator' },
          { text: 'a (ثقيل) أو e (خفيف)', role: 'harmony' }
        ],
        exampleTr: 'evde | okulda | işte | sınıfta',
        exampleAr: 'في البيت | في المدرسة | في العمل | في الفصل'
      }
    ],
    tables: [
      {
        title: 'الأشكال الأربعة للاحقة التواجد مع أمثلة شاملة',
        headers: ['نهاية الكلمة', 'آخر صوتي', 'اللاحقة', 'أمثلة'],
        rows: [
          ['حرف عادي أو صوتي', 'a, ı, o, u', '-da', 'masada (على الطاولة), okulda (في المدرسة), arabada (في السيارة)'],
          ['حرف عادي أو صوتي', 'e, i, ö, ü', '-de', 'evde (في البيت), bahçede (في الحديقة), Türkiye\'de (في تركيا)'],
          ['Fıstıkçı Şahap', 'a, ı, o, u', '-ta', 'sınıfta (في الفصل), parkta (في الحديقة), sokakta (في الشارع), mutfakta (في المطبخ)'],
          ['Fıstıkçı Şahap', 'e, i, ö, ü', '-te', 'işte (في العمل), otobüste (في الحافلة), markette (في السوق), ofiste (في المكتب)']
        ]
      }
    ],
    examples: [
      { tr: 'Kitap masada.', ar: 'الكتاب على الطاولة.', breakdown: 'masa (a) + da' },
      { tr: 'Öğrenciler sınıfta.', ar: 'الطلاب في الفصل.', breakdown: 'sınıf (f + ı) + ta' },
      { tr: 'Anahtar kimde?: Anahtar bende.', ar: 'المفتاح عند من؟ المفتاح عندي.', breakdown: 'ben + de = عندي حالياً' },
      { tr: 'Kahire\'de hava çok sıcak.', ar: 'الطقس حار جداً في القاهرة.', breakdown: 'اسم علم + فاصلة علوية + de' },
      { tr: 'Saat üçte buluşuyoruz.', ar: 'نلتقي في الساعة الثالثة.', breakdown: 'üç (ç + ü) + te (للموعد)' }
    ],
    exceptions: [
      {
        title: 'الفرق الحاسم بين اللاحقة المتصلة (-da/-de) والرابط المنفصل (da / de)',
        detail: 'إذا كانت متصلة بالكلمة فهي حرف الجر "في / على"، وتتأثر بـ Fıstıkçı Şahap (تتحول لـ ta/te). أما إذا كُتبت منفصلة بمسافة فهي تعني "أيضاً" ولا تتحول أبداً إلى ta/te!',
        examples: ['Ali evde. (علي في البيت)', 'Ali de evde. (وعلي أيضاً في البيت)', 'Ahmet de işte. (أحمد أيضاً في العمل: لا نقول Ahmet te!)']
      }
    ],
    examTipsAr: [
      'تذكر دائماً تطبيق قاعدة Fıstıkçı Şahap مع parkta, sokakta, ofiste, otobüste, sınıfta, ağaçta, mutfakta.',
      'مع ساعات اليوم نستخدم -dA/-tA لتحديد الموعد: Saat beşte (في الساعة الخامسة).'
    ],
    quiz: [
      {
        id: 'q-u2-6-1',
        lessonId: 'u2-locative',
        unitId: 2,
        type: 'mcq',
        promptAr: 'أكمل الجملة: "Ben şu an otobüs______."',
        options: ['de', 'da', 'te', 'ta'],
        answer: 'te',
        explanationAr: 'كلمة otobüs تنتهي بـ s (من Fıstıkçı Şahap) وآخر صوتي ü (خفيف)، لذلك نضيف -te.'
      },
      {
        id: 'q-u2-6-2',
        lessonId: 'u2-locative',
        unitId: 2,
        type: 'mcq',
        promptAr: 'أكمل الجملة: "Kardeşim Ankara______ yaşıyor."',
        options: ['\'de', '\'da', '\'ta', '\'te'],
        answer: '\'da',
        explanationAr: 'Ankara اسم علم ينتهي بحرف صوتي ثقيل a، لذلك نضع فاصلة علوية و -da.'
      },
      {
        id: 'q-u2-6-3',
        lessonId: 'u2-locative',
        unitId: 2,
        type: 'mcq',
        promptAr: 'ما السؤال المناسب للإجابة "Kalem Ayşe\'de."؟',
        options: ['Kalem nerede?', 'Kalem kimde?', 'Kalem ne?', 'Kalem kaçta?'],
        answer: 'Kalem kimde?',
        explanationAr: 'عندما يكون الشيء بحوزة شخص عاقل (عائشة) نسأل بـ Kimde? (عند من؟).'
      },
      {
        id: 'q-u2-6-4',
        lessonId: 'u2-locative',
        unitId: 2,
        type: 'fill',
        promptAr: 'اكتب كلمة "في المكتب" بالتركية (ofis + -dA):',
        promptTr: 'ofis + -dA = ____',
        answer: 'ofiste',
        explanationAr: 'ofis تنتهي بـ s (تشديد d→t) وآخر صوتي i (خفيف) → ofiste.'
      }
    ]
  },

  // =========================================================
  // LESSON 7: Existence (Var / Yok)
  // =========================================================
  {
    id: 'u2-var-yok',
    unitId: 2,
    order: 7,
    titleAr: 'التعبير عن الوجود والعدم (Var / Yok)',
    titleTr: 'Var / Yok (Existence)',
    summaryAr: 'استخدام var (يوجد) و yok (لا يوجد)، تكوين السؤال، والفرق الجوهري بين yok و değil، والتعبير عن الملكية المؤقتة مقابل الدائمة.',
    keywords: ['var', 'yok', 'يوجد', 'لا يوجد', 'değil', 'var mı', 'yok mu', 'وجود'],
    conceptAr: [
      'كلمتا var (يوجد) و yok (لا يوجد) من أكثر الكلمات استخداماً في اللغة التركية، وتأتيان دائماً في نهاية الجملة. التركيب القياسي هو: المكان (-dA) + الشيء + var / yok.',
      'للسؤال بهل نضيف أداة الاستفهام حسب التوافق الرباعي: Var mı? (هل يوجد؟) و Yok mu? (ألا يوجد؟). لاحظ أن var آخرها a فتأخذ mı، و yok آخرها o فتأخذ mu.',
      'لا تخلط أبداً بين değil و yok! كلمة değil تنفي الصفة أو الهوية ("ليس": Bu elma değil = هذه ليست تفاحة، Ben hasta değilim = أنا لست مريضاً). أما yok فتنفي الوجود أو الامتلاك ("لا يوجد": Evde elma yok = لا يوجد تفاح في البيت، Param yok = ليس معي نقود).'
    ],
    formulas: [
      {
        labelAr: 'ترتيب جملة الوجود في المكان',
        parts: [
          { text: 'المكان + -dA / -tA', role: 'harmony' },
          { text: ' + ', role: 'operator' },
          { text: 'الشيء / الشخص', role: 'stem' },
          { text: ' + ', role: 'operator' },
          { text: 'var / yok', role: 'change' }
        ],
        exampleTr: 'Mutfakta ekmek var. / Dolapta süt yok.',
        exampleAr: 'يوجد خبز في المطبخ. / لا يوجد حليب في الثلاجة.'
      }
    ],
    tables: [
      {
        title: 'مقارنة حاسمة بين Değil و Yok',
        headers: ['الأداة', 'الوظيفة', 'مثال تركي', 'المعنى بالعربي'],
        rows: [
          ['değil', 'نفي الاسم أو الصفة أو المكان (ليس)', 'Bu kahve sıcak değil.', 'هذه القهوة ليست ساخنة.'],
          ['değil', 'نفي التواجد لشخص محدد', 'Ahmet evde değil.', 'أحمد ليس في البيت.'],
          ['yok', 'نفي وجود شيء في مكان (لا يوجد)', 'Evde kahve yok.', 'لا يوجد قهوة في البيت.'],
          ['yok', 'نفي الامتلاك (ليس عندي)', 'Benim arabam yok.', 'ليس لديّ سيارة.']
        ]
      }
    ],
    examples: [
      { tr: 'Sınıfta yirmi öğrenci var.', ar: 'يوجد عشرون طالباً في الفصل.', breakdown: 'sınıf + ta + رقم + اسم مفرد + var' },
      { tr: 'Çantada kitap var mı?: Evet, var.', ar: 'هل يوجد كتاب في الحقيبة؟ نعم يوجد.', breakdown: 'var + mı?' },
      { tr: 'Buzdolabında yumurta yok mu?', ar: 'ألا يوجد بيض في الثلاجة؟', breakdown: 'yok + mu?' },
      { tr: 'Bende bozuk para yok.', ar: 'ليس معي نقود فكّة الآن.', breakdown: 'bende = معي حالياً في جيبي' },
      { tr: 'Benim iki kardeşim var.', ar: 'لديّ أخوان.', breakdown: 'Benim + ملكية + var = امتلاك دائم' }
    ],
    exceptions: [
      {
        title: 'الفرق بين (Bende ... var) و (Benim ... var)',
        detail: 'كلاهما يعني "عندي"، لكن هناك فرق دقيق ومهم:',
        examples: [
          'Bende kalem var. (معي قلم الآن في جيبي أو يدي: حتى لو لم يكن ملكي)',
          'Benim arabam var. (أمتلك سيارة: ملكية حقيقية دائمة)'
        ]
      }
    ],
    examTipsAr: [
      'أكثر خطأ شائع في الامتحان هو وضع değil مكان yok: تذكر دائماً إذا كان السؤال بـ var mı؟ فالنفي يكون بـ Hayır, yok!',
      'انتبه لتوافق أداة السؤال: Var mı? (بحرف ı) ولكن Yok mu? (بحرف u).'
    ],
    quiz: [
      {
        id: 'q-u2-7-1',
        lessonId: 'u2-var-yok',
        unitId: 2,
        type: 'mcq',
        promptAr: 'أكمل السؤال: "Evde şeker yok ______?"',
        options: ['mı', 'mi', 'mu', 'mü'],
        answer: 'mu',
        explanationAr: 'كلمة yok تحتوي على حرف o، وفي التوافق الرباعي تأخذ mu.'
      },
      {
        id: 'q-u2-7-2',
        lessonId: 'u2-var-yok',
        unitId: 2,
        type: 'mcq',
        promptAr: 'اختر النفي الصحيح: "Bugün okulda ders ______."',
        options: ['değil', 'yok', 'değilim', 'mı'],
        answer: 'yok',
        explanationAr: 'نحن ننفي وجود درس في المدرسة اليوم، لذلك نستخدم yok.'
      },
      {
        id: 'q-u2-7-3',
        lessonId: 'u2-var-yok',
        unitId: 2,
        type: 'mcq',
        promptAr: 'اختر النفي الصحيح: "Bu yemek lezzetli ______."',
        options: ['yok', 'değil', 'var', 'yoktur'],
        answer: 'değil',
        explanationAr: 'ننفي صفة (لذيذ) عن الطعام، ونفي الصفة يكون دائماً بـ değil.'
      },
      {
        id: 'q-u2-7-4',
        lessonId: 'u2-var-yok',
        unitId: 2,
        type: 'mcq',
        promptAr: 'ما المعنى الدقيق لجملة "Masada hiç kalem yok"؟',
        options: ['القلم ليس على الطاولة', 'لا يوجد أي قلم على الطاولة', 'على الطاولة قلم واحد', 'هذا ليس قلماً'],
        answer: 'لا يوجد أي قلم على الطاولة',
        explanationAr: 'كلمة hiç مع yok تعني "لا يوجد إطلاقاً / أي..."'
      }
    ]
  },

  // =========================================================
  // LESSON 8: Personal Pronouns & Nominal Sentences ("To Be")
  // =========================================================
  {
    id: 'u2-nominal',
    unitId: 2,
    order: 8,
    titleAr: 'الضمائر الشخصية والجملة الاسمية (فعل الكينونة)',
    titleTr: 'Kişi Zamirleri & İsim Cümleleri (Ek Fiil)',
    summaryAr: 'تصريف الأسماء والصفات والمكان مع الضمائر الستة في الحالات الأربع: الإثبات، النفي، السؤال المثبت، والسؤال المنفي.',
    keywords: ['ضمائر', 'ben', 'sen', 'o', 'biz', 'siz', 'onlar', 'جملة اسمية', 'isim cümlesi', 'ek fiil', 'değilim', 'muyum'],
    conceptAr: [
      'في اللغة التركية لا يوجد فعل منفصل بمعنى am / is / are مثل الإنجليزية؛ بدلاً من ذلك نضيف "لاحقة ضمير شخصي" مباشرة إلى نهاية الاسم أو الصفة أو المكان! وبسبب وجود اللاحقة يمكن حذف الضمير نفسه في الكلام (مثلاً Doktorum = أنا طبيب).',
      'مع الضميرين Ben (-(y)Im) و Biz (-(y)Iz)، إذا انتهت الكلمة بحرف صوتي نضع حرف الحماية y (مثلاً: öğrenci + y + im = öğrenciyim، hasta + y + ız = hastayız). ومع الكلمات التي تنتهي بـ p, ç, t, k قد يحدث تليين (genç → gencim).',
      'في النفي (Olumsuz) تلتصق لاحقة الضمير بكلمة değil وتظل ثابتة بالتوافق الخفيف: değilim, değilsin, değil, değiliz, değilsiniz, değiller.',
      'في السؤال (Soru) تلتصق لاحقة الضمير بأداة الاستفهام mI (ما عدا مع Onlar فتأتي -lar على الكلمة ثم mı/mi بعدها!): Doktor muyum?، Öğrenci misin?، Evde misiniz?، Öğrenciler mi?'
    ],
    formulas: [
      {
        labelAr: 'الإثبات في الجملة الاسمية',
        parts: [
          { text: 'اسم / صفة / مكان', role: 'stem' },
          { text: ' + ', role: 'operator' },
          { text: '-(y)Im / -sIn / ∅ / -(y)Iz / -sInIz / (-lAr)', role: 'harmony' }
        ],
        exampleTr: 'Ben öğretmenim. / Biz evde-y-iz. / Siz mutlu-sunuz.',
        exampleAr: 'أنا معلم. / نحن في البيت. / أنتم سعداء.'
      },
      {
        labelAr: 'السؤال المثبت والمنفي',
        parts: [
          { text: 'الكلمة (+ değil)', role: 'stem' },
          { text: ' ', role: 'operator' },
          { text: 'mI', role: 'harmony' },
          { text: ' + ', role: 'operator' },
          { text: 'لاحقة الضمير', role: 'change' }
        ],
        exampleTr: 'Hasta mısın? / Yorgun değil misiniz?',
        exampleAr: 'هل أنت مريض؟ / ألسـتم متعبين؟'
      }
    ],
    tables: [
      {
        title: 'الجدول الكامل للجملة الاسمية (4 حالات مع مثال: mutlu / öğrenci)',
        headers: ['الضمير', 'اللاحقة', 'الإثبات (Olumlu)', 'النفي (Olumsuz)', 'السؤال المثبت', 'السؤال المنفي'],
        rows: [
          ['Ben (أنا)', '-(y)Im', 'mutluyum / öğrenciyim', 'mutlu değilim', 'mutlu muyum?', 'mutlu değil miyim?'],
          ['Sen (أنت)', '-sIn', 'mutlusun / öğrencisin', 'mutlu değilsin', 'mutlu musun?', 'mutlu değil misin?'],
          ['O (هو/هي)', '∅ (-dIr)', 'mutlu / öğrenci', 'mutlu değil', 'mutlu mu?', 'mutlu değil mi?'],
          ['Biz (نحن)', '-(y)Iz', 'mutluyuz / öğrenciyiz', 'mutlu değiliz', 'mutlu muyuz?', 'mutlu değil miyiz?'],
          ['Siz (أنتم/حضرتك)', '-sInIz', 'mutlusunuz / öğrencisiniz', 'mutlu değilsiniz', 'mutlu musunuz?', 'mutlu değil misiniz?'],
          ['Onlar (هم)', '(-lAr)', 'mutlu(lar) / öğrenci(ler)', 'mutlu değil(ler)', 'mutlular mı?', 'mutlu değiller mi?']
        ]
      }
    ],
    examples: [
      { tr: 'Ben Mısırlıyım, mühendisim.', ar: 'أنا مصري، أنا مهندس.', breakdown: 'Mısırlı + y + ım | mühendis + im' },
      { tr: 'Bugün çok yorgun değiliz.', ar: 'نحن لسنا متعبين جداً اليوم.', breakdown: 'değil + iz' },
      { tr: 'Siz şimdi işte misiniz?', ar: 'هل أنتم الآن في العمل؟', breakdown: 'iş + te + mi + siniz?' },
      { tr: 'Sen aç değil misin?', ar: 'ألست جائعاً؟', breakdown: 'aç + değil + mi + sin?' },
      { tr: 'Ben iyiyim, ya sen nasılsın?', ar: 'أنا بخير، وأنت كيف حالك؟', breakdown: 'iyi + y + im | nasıl + sın' }
    ],
    exceptions: [
      {
        title: 'لاحقة -lAr مع Onlar في السؤال',
        detail: 'مع جميع الضمائر تتصل لاحقة الضمير بـ mI، ما عدا Onlar! لاحقة -lar/-ler تلتصق بالكلمة أولاً ثم تأتي mı/mi منفصلة في الآخر.',
        examples: ['Onlar doktorlar mı? (صحيح: وليس Onlar doktor mular?)', 'Onlar evde değiller mi? (صحيح)']
      },
      {
        title: 'تليين الحرف الأخير مع Ben و Biz',
        detail: 'بما أن -(y)Im و -(y)Iz تبدآن بحرف صوتي، قد تلين بعض الصفات المنتهية بـ ç أو k.',
        examples: ['genç → gencim / genciz (أنا شاب / نحن شباب)', 'aç → açım (مقطع واحد لا يلين!)']
      }
    ],
    examTipsAr: [
      'أشهر خطأين في الامتحان: نسيان حرف الحماية y بعد الصوتي (öğrenciyim وليس öğrenciim)، ووضع -lar بعد mI مع Onlar.',
      'الضمير Siz يُستخدم لمخاطبة شخص واحد بصيغة الاحترام (حضرتك) وللجمع (أنتم).'
    ],
    quiz: [
      {
        id: 'q-u2-8-1',
        lessonId: 'u2-nominal',
        unitId: 2,
        type: 'mcq',
        promptAr: 'أكمل الجملة: "Ben üniversitede öğrenci______."',
        options: ['im', 'yim', 'sim', 'yım'],
        answer: 'yim',
        explanationAr: 'كلمة öğrenci تنتهي بحرف صوتي i، فنضع حرف الحماية y ثم لاحقة Ben وهي -im → öğrenciyim.'
      },
      {
        id: 'q-u2-8-2',
        lessonId: 'u2-nominal',
        unitId: 2,
        type: 'mcq',
        promptAr: 'أكمل السؤال: "Siz bu akşam evde ______?"',
        options: ['misiniz', 'mısınız', 'musunuz', 'müsünüz'],
        answer: 'misiniz',
        explanationAr: 'كلمة evde آخر حرف صوتي فيها e، فالأداة mi + لاحقة Siz هي siniz → misiniz.'
      },
      {
        id: 'q-u2-8-3',
        lessonId: 'u2-nominal',
        unitId: 2,
        type: 'mcq',
        promptAr: 'أي سؤال صحيح للضمير (Onlar)؟',
        options: ['Onlar hasta mılar?', 'Onlar hastalar mı?', 'Onlar hasta mular?', 'Onlar hastalar mi?'],
        answer: 'Onlar hastalar mı?',
        explanationAr: 'مع Onlar تأتي -lar مع الكلمة أولاً ثم أداة السؤال mı بعدها.'
      },
      {
        id: 'q-u2-8-4',
        lessonId: 'u2-nominal',
        unitId: 2,
        type: 'fill',
        promptAr: 'اكتب "نحن سعداء" (Biz + mutlu):',
        promptTr: 'Biz ____.',
        answer: 'mutluyuz',
        explanationAr: 'mutlu تنتهي بصوتي u → حرف الحماية y + لاحقة Biz وهي -uz → mutluyuz.'
      }
    ]
  },

  // =========================================================
  // LESSON 9: Numbers, Ordinals, Prices & Age
  // =========================================================
  {
    id: 'u2-numbers',
    unitId: 2,
    order: 9,
    titleAr: 'الأرقام الأساسية والترتيبية والأسعار والعمر',
    titleTr: 'Sayılar, Sıra Sayıları (-(I)ncI) & Kaç?',
    summaryAr: 'قراءة وكتابة أي رقم تركي حتى المليار، الأعداد الترتيبية (الأول، الثاني...)، الكسور، الأسعار، السؤال عن العمر ورقم الهاتف.',
    keywords: ['أرقام', 'sayılar', 'sıra sayıları', 'birinci', 'ikinci', 'dördüncü', 'kaç', 'kaçıncı', 'ne kadar', 'عمر', 'سعر'],
    conceptAr: [
      'الأرقام في التركية منطقية جداً وتُكتب وتُقرأ من اليسار لليمين بالترتيب العادي (المئات ثم العشرات ثم الآحاد) مع مسافة بين كل كلمة. ملاحظة مهمة: لا نقول أبداً bir yüz ولا bir bin! نقول yüz (100) و bin (1000) مباشرة.',
      'لتكوين الأعداد الترتيبية (الأول، الثاني، الثالث...) نضيف اللاحقة -(I)ncI (بالتوافق الرباعي). إذا انتهى الرقم بحرف صوتي (مثل iki, altı, yedi) نضيف -ncI مباشرة بدون حرف صوتي أولاً. وإذا انتهى الرقم بحرف ساكن نضيف -IncI. في الكتابة بالرموز، النقطة بعد الرقم تعني ترتيباً: 1. = birinci، 5. = beşinci.',
      'انتبه لتليين الرقم dört (4): عند إضافة لاحقة الترتيب يلين حرف t إلى d فيصبح dördüncü (الرابع).',
      'أدوات السؤال الكمية: Kaç? (كم للعدد؟)، Kaçıncı? (أي ترتيب؟)، Ne kadar? (بكم السعر / كم الكمية؟)، Kaç yaşındasın? (كم عمرك؟).'
    ],
    formulas: [
      {
        labelAr: 'قاعدة الأعداد الترتيبية (-(I)ncI)',
        parts: [
          { text: 'الرقم', role: 'stem' },
          { text: ' + ', role: 'operator' },
          { text: '-(I)ncI', role: 'harmony' },
          { text: '  (أو نقطة بعد الرقم: 3.)', role: 'buffer' }
        ],
        exampleTr: 'bir → birinci (1.) | iki → ikinci (2.) | dört → dördüncü (4.) | altı → altıncı (6.)',
        exampleAr: 'الأول | الثاني | الرابع (تليين t→d!) | السادس'
      }
    ],
    tables: [
      {
        title: 'الأرقام الأساسية في اللغة التركية',
        headers: ['0 إلى 9', 'العشرات (10 إلى 90)', 'الأرقام الكبيرة'],
        rows: [
          ['0 sıfır / 1 bir', '10 on', '100 yüz (بدون bir!)'],
          ['2 iki / 3 üç', '20 yirmi', '200 iki yüz'],
          ['4 dört / 5 beş', '30 otuz', '1.000 bin (بدون bir!)'],
          ['6 altı / 7 yedi', '40 kırk', '2.000 iki bin'],
          ['8 sekiz / 9 dokuz', '50 elli / 60 altmış', '1.000.000 bir milyon'],
          ['غير مستخدم', '70 yetmiş / 80 seksen / 90 doksan', '1.000.000.000 bir milyar']
        ]
      },
      {
        title: 'الأعداد الترتيبية (1 إلى 10) وأهم التعبيرات الحسابية',
        headers: ['الرقم', 'الترتيبي', 'المعنى', 'ملاحظة'],
        rows: [
          ['1.', 'birinci', 'الأول', 'bir + inci'],
          ['2.', 'ikinci', 'الثاني', 'iki + nci (ينتهي بصوتي)'],
          ['3.', 'üçüncü', 'الثالث', 'üç + üncü'],
          ['4.', 'dördüncü', 'الرابع', 'تليين t → d'],
          ['5.', 'beşinci', 'الخامس', 'beş + inci'],
          ['6.', 'altıncı', 'السادس', 'altı + ncı (ينتهي بصوتي)'],
          ['7.', 'yedinci', 'السابع', 'yedi + nci (ينتهي بصوتي)'],
          ['8. / 9. / 10.', 'sekizinci / dokuzuncu / onuncu', 'الثامن / التاسع / العاشر', 'توافق رباعي قياسي']
        ]
      }
    ],
    examples: [
      { tr: 'Bu gömlek ne kadar?: Yüz elli lira.', ar: 'بكم هذا القميص؟ بمئة وخمسين ليرة.', breakdown: '150 = yüz elli (بدون bir)' },
      { tr: 'Kaçıncı katta oturuyorsun?: Dördüncü katta.', ar: 'في أي طابق تسكن؟ في الطابق الرابع.', breakdown: 'dört → dördüncü' },
      { tr: 'Kaç yaşındasın?: Yirmi iki yaşındayım.', ar: 'كم عمرك؟ عمري اثنان وعشرون عاماً.', breakdown: 'yaş + ın + da + sın' },
      { tr: 'Yarım kilo elma ve iki buçuk litre süt.', ar: 'نصف كيلو تفاح ولتران ونصف حليب.', breakdown: 'yarım (نصف لوحده) | buçuk (ونصف بعد رقم)' },
      { tr: 'İki bin yirmi altı yılı.', ar: 'سنة ألفين وستة وعشرين.', breakdown: '2026 = iki bin yirmi altı' }
    ],
    exceptions: [
      {
        title: 'الفرق بين yarım و buçuk (كلاهما يعني نصف!)',
        detail: 'كلمة yarım تعني "نصف" بمفردها (بدون رقم قبلها: yarım ekmek = نصف رغيف، yarım saat = نصف ساعة). أما كلمة buçuk فتأتي دائماً بعد رقم صحيح (bir buçuk = واحد ونصف، iki buçuk = اثنان ونصف).',
        examples: ['yarım kilo (نصف كيلو: صحيح)', 'bir buçuk kilo (كيلو ونصف: صحيح)', 'bir yarım (خطأ!)']
      },
      {
        title: 'لا تضع علامة النقطة مع لاحقة الترتيب معاً',
        detail: 'إما تكتب 5. (النقطة تغني عن اللاحقة) أو تكتب 5\'inci، ولكن خطأ كتابة 5.\'inci.',
        examples: ['5. kat (صحيح)', '5\'inci kat (صحيح)', '5.\'inci kat (خطأ إملائي)']
      }
    ],
    examTipsAr: [
      'تذكر جيداً: 60 تُكتب altmış (بحرف t وليس d) و 70 تُكتب yetmiş.',
      'احفظ أن الترتيب الرابع هو dördüncü بتحويل t إلى d.',
      'لا تضع أبداً bir قبل yüz (100) أو bin (1000)، لكن نضعها قبل milyon (bir milyon).'
    ],
    quiz: [
      {
        id: 'q-u2-9-1',
        lessonId: 'u2-numbers',
        unitId: 2,
        type: 'mcq',
        promptAr: 'ما هي الكتابة الصحيحة للرقم الترتيبي "الرابع"؟',
        options: ['dörtüncü', 'dördüncü', 'dörtincü', 'dördüncu'],
        answer: 'dördüncü',
        explanationAr: 'الرقم dört يلين حرفه الأخير t إلى d عند إضافة لاحقة صوتية فيصبح dördüncü.'
      },
      {
        id: 'q-u2-9-2',
        lessonId: 'u2-numbers',
        unitId: 2,
        type: 'mcq',
        promptAr: 'كيف نكتب الرقم 145 بالتركية؟',
        options: ['bir yüz kırk beş', 'yüz kırk beş', 'yüz elli beş', 'yüz altmış beş'],
        answer: 'yüz kırk beş',
        explanationAr: 'لا نستخدم bir قبل yüz، والرقم 40 هو kırk، فتصبح yüz kırk beş.'
      },
      {
        id: 'q-u2-9-3',
        lessonId: 'u2-numbers',
        unitId: 2,
        type: 'mcq',
        promptAr: 'اختر الكلمة الصحيحة: "İki ______ saat bekledim." (انتظرت ساعتين ونصف)',
        options: ['yarım', 'buçuk', 'çeyrek', 'ikinci'],
        answer: 'buçuk',
        explanationAr: 'عند وجود رقم صحيح قبل النصف نستخدم buçuk دائماً، أما yarım فتستخدم لنصف واحد فقط بدون رقم.'
      },
      {
        id: 'q-u2-9-4',
        lessonId: 'u2-numbers',
        unitId: 2,
        type: 'mcq',
        promptAr: 'ما السؤال المناسب للإجابة "Altıncı katta oturuyorum."؟',
        options: ['Kaç katta oturuyorsun?', 'Kaçıncı katta oturuyorsun?', 'Ne kadar katta oturuyorsun?', 'Kim katta oturuyor?'],
        answer: 'Kaçıncı katta oturuyorsun?',
        explanationAr: 'للسؤال عن الترتيب (أي طابق / أي صف) نستخدم Kaçıncı?.'
      }
    ]
  }
];
