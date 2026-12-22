import type { Lesson } from '../types';

export const LESSONS_UNIT_5_TO_6: Lesson[] = [
  // =========================================================
  // LESSON 20: Suffix -ki
  // =========================================================
  {
    id: 'u5-ki',
    unitId: 5,
    order: 20,
    titleAr: 'اللاحقة -ki (الصفة والملكية المستقلة: الذي في... / الخاص بـ...)',
    titleTr: 'Sıfat ve İlgi Zamiri (-ki)',
    summaryAr: 'استخدام اللاحقة المتصلة -ki لتحويل المكان والزمان إلى صفات، والتعبير عن "الخاص بي / بك" (benimki, seninki)، واستثناء dünkü و bugünkü.',
    keywords: ['ki', 'الذي في', 'masadaki', 'benimki', 'seninki', 'dünkü', 'bugünkü', 'ilgi zamiri', 'sıfat yapan ki'],
    conceptAr: [
      'اللاحقة -ki (المتصلة بالكلمة بدون مسافة!) لها وظيفتان رائعتان في اللغة التركية وتجعل جملك مختصرة وطبيعية جداً مثل الأتراك.',
      'الوظيفة الأولى: الصفة المكانية أو الزمانية (Sıfat Yapan -ki) بمعنى "الذي في... / الخاص بوقت...". نضيفها بعد حرف الجر -dA/-tA أو بعد كلمات الوقت مباشرة: masadaki kitap (الكتاب الذي على الطاولة)، sınıftaki öğrenciler (الطلاب الذين في الفصل)، yarınki toplantı (اجتماع الغد)، akşamki film (فيلم المساء).',
      'الوظيفة الثانية: ضمير الملكية المستقل (İlgi Zamiri -ki) بمعنى "الخاص بي / الخاص بك / الذي هناك" بدلاً من تكرار الاسم: Benim arabam kırmızı, seninki siyah (سيارتي حمراء، أما سيارتك فسوداء). لاحظ أننا نضيف -ki على ضمير الملكية: benimki, seninki, onunki, bizimki, sizinki, onlarınki.',
      'قاعدة ذهبية عن التوافق الصوتي: اللاحقة -ki ثابتة ولا تخضع للتوافق الصوتي إطلاقاً (masadaki وليس masadakı!) ما عدا في كلمتين اثنتين فقط في كل اللغة: dünkü (الخاص بأمس) و bugünkü (الخاص باليوم)!'
    ],
    formulas: [
      {
        labelAr: 'الوظيفتان الأساسيتان لللاحقة -ki',
        parts: [
          { text: 'المكان (-dA/-tA) أو الزمن', role: 'stem' },
          { text: ' + ', role: 'operator' },
          { text: '-ki (ثابتة)', role: 'harmony' },
          { text: ' + ', role: 'operator' },
          { text: 'الاسم الموصوف', role: 'buffer' }
        ],
        exampleTr: 'evdeki yemek (الطعام الذي في البيت) | benimki (الخاص بي) | bugünkü ders (درس اليوم)',
        exampleAr: 'عند إضافة حرف جر بعد -ki نضع حرف الحماية n دائماً: evdekini, seninkine'
      }
    ],
    tables: [
      {
        title: 'ضمائر الملكية المستقلة (-ki) وتصريفها مع حروف الجر',
        headers: ['الضمير', 'مع -ki (الخاص بـ)', 'في الجمع', 'مع حرف جر (حماية n!)'],
        rows: [
          ['Benim', 'benimki (الخاص بي)', 'benimkiler', 'benimkini / benimkinde'],
          ['Senin', 'seninki (الخاص بك)', 'seninkiler', 'seninkini / seninkine'],
          ['Onun', 'onunki (الخاص به)', 'onunkiler', 'onunkini / onunkinden'],
          ['Bizim', 'bizimki (الخاص بنا)', 'bizimkiler', 'bizimkini / bizimkinde'],
          ['Sizin', 'sizinki (الخاص بكم)', 'sizinkiler', 'sizinkini / sizinkine'],
          ['Onların', 'onlarınki (الخاص بهم)', 'onlarınkiler', 'onlarınkini / onlarınkinde']
        ]
      }
    ],
    examples: [
      { tr: 'Bahçedeki çocuklar çok mutlu.', ar: 'الأطفال الذين في الحديقة سعداء جداً.', breakdown: 'bahçe + de + ki + çocuklar' },
      { tr: 'Bugünkü sınav çok kolaydı.', ar: 'امتحان اليوم كان سهلاً جداً.', breakdown: 'bugün + kü (استثناء التوافق الصوتي!)' },
      { tr: 'Dünkü maçı izledin mi?', ar: 'هل شاهدت مباراة الأمس؟', breakdown: 'dün + kü (الاستثناء الثاني!)' },
      { tr: 'Benim telefonum bozuk, seninkini kullanabilir miyim?', ar: 'هاتفي معطل، هل يمكنني استخدام هاتفك؟', breakdown: 'senin + ki + n (حماية) + i (مفعول به)' },
      { tr: 'Masanın üstündeki kalem benim.', ar: 'القلم الذي فوق الطاولة ملكي.', breakdown: 'üst + ü + n + de + ki' }
    ],
    exceptions: [
      {
        title: 'الاستثناءان الوحيدان في اللغة التركية لتحول -ki إلى -kü',
        detail: 'دائماً تُكتب -ki بدون تغيير حتى بعد الحروف الثقيلة أو المضمومة (okuldaki, kutudaki, koltuktaki)، ما عدا في كلمتين فقط:',
        examples: ['dün → dünkü (الخاص بأمس)', 'bugün → bugünkü (الخاص باليوم)', 'انتبه: yarın → yarınki (تظل ki!) | akşam → akşamki (تظل ki!)']
      },
      {
        title: 'حرف الحماية (n) بعد اللاحقة -ki',
        detail: 'إذا لحق باللاحقة -ki أي حرف جر (-dA, -A, -dAn, -I)، يجب وضع حرف الحماية n بينهما:',
        examples: ['Masadaki + i → Masadakini ver (أعطني الذي على الطاولة)', 'Evdeki + den → Evdekinden daha güzel (أجمل من الذي في البيت)']
      }
    ],
    examTipsAr: [
      'إذا رأيت في خيارات الامتحان كلمة bugünkı أو bugunki فاستبعدها فوراً، الصواب دائماً bugünkü و dünkü.',
      'انتبه للفرق بين -ki المتصلة (الصفة/الملكية: evdeki) وكلمة ki المنفصلة (أداة ربط بمعنى "لدرجة أن / إنّ").'
    ],
    quiz: [
      {
        id: 'q-u5-20-1',
        lessonId: 'u5-ki',
        unitId: 5,
        type: 'mcq',
        promptAr: 'أكمل الجملة: "______ hava dün kadar soğuk değil." (طقس اليوم ليس بارداً مثل أمس)',
        options: ['Bugünki', 'Bugünkü', 'Bugünde', 'Bugünku'],
        answer: 'Bugünkü',
        explanationAr: 'كلمتا bugünkü و dünkü هما الاستثناءان الوحيدان اللذان تتحول فيهما -ki إلى -kü.'
      },
      {
        id: 'q-u5-20-2',
        lessonId: 'u5-ki',
        unitId: 5,
        type: 'mcq',
        promptAr: 'أكمل الجملة: "Kutu______ oyuncaklar kardeşimin." (الألعاب التي في الصندوق لأخي)',
        options: ['dakı', 'daku', 'daki', 'dakü'],
        answer: 'daki',
        explanationAr: 'اللاحقة -ki ثابتة ولا تتغير حسب التوافق الصوتي مع الأماكن: kutudaki.'
      },
      {
        id: 'q-u5-20-3',
        lessonId: 'u5-ki',
        unitId: 5,
        type: 'mcq',
        promptAr: 'أكمل الجملة: "Benim çantam siyah, ______ mavi." (حقيبتي سوداء، وحقيبتك زرقاء)',
        options: ['senin', 'seninki', 'sendeki', 'seni'],
        answer: 'seninki',
        explanationAr: 'نستخدم ضمير الملكية المستقل seninki (الخاصة بك) بدلاً من تكرار كلمة çanta.'
      },
      {
        id: 'q-u5-20-4',
        lessonId: 'u5-ki',
        unitId: 5,
        type: 'mcq',
        promptAr: 'أكمل الجملة: "Bu kalem yazmıyor, lütfen masa______ ver." (أعطني الذي على الطاولة)',
        options: ['dakiyi', 'dakini', 'dakı', 'dakisi'],
        answer: 'dakini',
        explanationAr: 'بعد اللاحقة -ki نضع حرف الحماية n قبل لاحقة المفعول به -i → masadakini.'
      }
    ]
  },

  // =========================================================
  // LESSON 21: Postpositions & Conjunctions
  // =========================================================
  {
    id: 'u5-postpositions',
    unitId: 5,
    order: 21,
    titleAr: 'حروف الجر والروابط (ile / -(y)lA, için, gibi, kadar, önce/sonra, göre, beri)',
    titleTr: 'Edatlar & Bağlaçlar (Postpositions & Conjunctions)',
    summaryAr: 'كل أدوات الربط والجر في مستوى A1: مع/بواسطة، من أجل، مثل، بقدر/حتى، قبل وبعد، حسب، منذ، وأدوات العطف والربط الأساسية.',
    keywords: ['ile', 'la', 'le', 'için', 'gibi', 'kadar', 'önce', 'sonra', 'göre', 'beri', 'çünkü', 'ama', 'fakat', 've', 'de', 'da', 'روابط'],
    conceptAr: [
      'أدوات الجر (Edatlar) في التركية تأتي دائماً "بعد" الكلمة وليس قبلها (لذلك تسمى Postpositions). أهمها في مستوى A1 هي: ile (مع / بواسطة)، için (من أجل / لـ)، gibi (مثل)، kadar (بقدر / حتى / حوالي).',
      'كلمة ile لها شكلان: يمكن كتابتها منفصلة (araba ile = بالسيارة، Ali ile = مع علي) أو دمجها كلاحقة في نهاية الكلمة بالتوافق الثنائي -(y)lA فتصبح: arabayla، trenle، uçakla، arkadaşımla، kalemle. ولا تخضع أبداً لقاعدة Fıstıkçı Şahap! ومع الضمائر المفردة و biz/siz نستخدم صيغة المضاف إليه قبل ile: benimle (معي), seninle (معك), onunla (معه), bizimle (معنا), sizinle (معكم), ولكن onlarla (معهم)!',
      'مجموعة أدوات تأخذ حرف جر معيناً على الاسم الذي قبلها: -dAn önce (قبل...) و -dAn sonra (بعد...) و -dAn beri (منذ...) تأخذ دائماً -dAn/-tAn (مثلاً: dersten önce = قبل الدرس، yemekten sonra = بعد الطعام، sabahtan beri = منذ الصباح). أما -(y)A göre (بالنسبة لـ / حسب) و -(y)A kadar (حتى) فتأخذان -(y)A (مثلاً: bana göre = برأيي، akşama kadar = حتى المساء).',
      'أما أدوات الربط (Bağlaçlar) فتربط الجمل والأفكار: ve (و)، veya / ya da (أو)، ama / fakat / ancak (لكن)، çünkü (لأن)، bu yüzden / o yüzden (لذلك)، hem...hem (كلا...و)، ne...ne (لا...ولا)، وكلمة de / da المنفصلة بمعنى "أيضاً".'
    ],
    formulas: [
      {
        labelAr: 'خريطة حروف الجر المطلوبة قبل كل أداة',
        parts: [
          { text: 'اسم + -dAn + önce / sonra / beri', role: 'change' },
          { text: '  |  ', role: 'operator' },
          { text: 'اسم + -(y)A + göre / kadar / doğru', role: 'harmony' }
        ],
        exampleTr: 'işten sonra (بعد العمل) | bana göre (برأيي) | sabaha kadar (حتى الصباح)',
        exampleAr: 'حفظ كل أداة مع حرف الجر الذي يسبقها يضمن الدرجة النهائية'
      }
    ],
    tables: [
      {
        title: 'الضمائر الشخصية مع الأدوات (ile / için / gibi / kadar / göre)',
        headers: ['الضمير', 'مع (ile / -lA)', 'من أجل (için)', 'مثل (gibi)', 'حسب (göre)'],
        rows: [
          ['Ben', 'benimle', 'benim için', 'benim gibi', 'bana göre'],
          ['Sen', 'seninle', 'senin için', 'senin gibi', 'sana göre'],
          ['O', 'onunla', 'onun için', 'onun gibi', 'ona göre'],
          ['Biz', 'bizimle', 'bizim için', 'bizim gibi', 'bize göre'],
          ['Siz', 'sizinle', 'sizin için', 'sizin gibi', 'size göre'],
          ['Onlar', 'onlarla (بدون ın!)', 'onlar için', 'onlar gibi', 'onlara göre']
        ]
      },
      {
        title: 'أهم أدوات الربط (Bağlaçlar) ومعانيها وأمثلتها',
        headers: ['الرابط', 'المعنى', 'مثال تركي'],
        rows: [
          ['ve / ile', 'و', 'Elma ve muz aldım. / Çay ile simit.'],
          ['veya / ya da', 'أو', 'Çay mı yoksa kahve mi istersin? / Yarın ya da cuma.'],
          ['ama / fakat / ancak', 'لكن', 'Hava güzel ama biraz soğuk.'],
          ['çünkü', 'لأن (يأتي بعدها السبب)', 'Okula gitmedim çünkü hastaydım.'],
          ['bu yüzden / o yüzden', 'لذلك (يأتي بعدها النتيجة)', 'Hastaydım, bu yüzden okula gitmedim.'],
          ['de / da (منفصلة!)', 'أيضاً', 'Ben de Türkçe öğreniyorum. (لا تتحول لـ te/ta أبداً!)'],
          ['hem ... hem (de)', 'كلا ... و', 'Hem çalışıyor hem okuyor.'],
          ['ne ... ne (de)', 'لا ... ولا (مع فعل مثبت غالباً)', 'Ne çay ne kahve içiyorum.']
        ]
      }
    ],
    examples: [
      { tr: 'İşe her gün metroyla gidiyorum.', ar: 'أذهب إلى العمل كل يوم بالمترو.', breakdown: 'metro + y + la (الوسيلة)' },
      { tr: 'Bu hediyeyi senin için aldım.', ar: 'اشتريت هذه الهدية من أجلك.', breakdown: 'senin + için' },
      { tr: 'Türkçe öğrenmek için çok pratik yapıyorum.', ar: 'أتدرب كثيراً من أجل تعلم التركية.', breakdown: 'مصدر -mak/-mek + için = لكي' },
      { tr: 'Kahvaltıdan sonra dişlerimi fırçalıyorum.', ar: 'أفرش أسناني بعد الفطور.', breakdown: 'kahvaltı + dan + sonra' },
      { tr: 'Bana göre bu film çok ilginç.', ar: 'برأيي هذا الفيلم ممتع جداً.', breakdown: 'bana + göre' },
      { tr: 'Sabahtan beri seni arıyorum.', ar: 'أبحث عنك / أتصل بك منذ الصباح.', breakdown: 'sabah (h) + tan + beri' }
    ],
    exceptions: [
      {
        title: 'لاحظ الفرق: iki gün önce (بدون -den!) مقابل dersten önce (بـ -ten!)',
        detail: 'مع الفترات الزمنية المعدودة (يومين، ثلاث ساعات، أسبوعاً) لا نضع -dAn قبل önce/sonra! نضع -dAn فقط مع الأحداث والأسماء.',
        examples: [
          'İki gün önce geldim. (جئت قبل يومين: بدون -den!)',
          'Üç saat sonra görüşürüz. (نلتقي بعد ثلاث ساعات: بدون -ten!)',
          'Dersten önce / Yemekten sonra (حدث → نضع -dAn!)'
        ]
      },
      {
        title: 'أداة الربط (de / da) لا تتصل بالكلمة ولا تتشدد أبداً',
        detail: 'حتى بعد كلمة تنتهي بـ Fıstıkçı Şahap (مثل Ahmet أو kitap)، تكتب de/da منفصلة ولا تتحول إلى te/ta!',
        examples: ['Ahmet de geliyor. (صحيح)', 'Ahmet te geliyor. (خطأ فادح!)']
      }
    ],
    examTipsAr: [
      'لا تخلط بين çünkü (لأن = بعدها السبب) و bu yüzden (لذلك = بعدها النتيجة)!',
      'احفظ أن الضمير Onlar لا يأخذ -ın قبل ile / için / gibi: نقول onlarla, onlar için, onlar gibi (وليس onlarınla).'
    ],
    quiz: [
      {
        id: 'q-u5-21-1',
        lessonId: 'u5-postpositions',
        unitId: 5,
        type: 'mcq',
        promptAr: 'أكمل الجملة: "Akşam yemeğin______ sonra yürüyüş yapıyoruz."',
        options: ['de', 'den', 'e', 'le'],
        answer: 'den',
        explanationAr: 'أداة sonra (بعد) مع الأحداث تأخذ دائماً حرف الجر -dAn → yemeğinden sonra.'
      },
      {
        id: 'q-u5-21-2',
        lessonId: 'u5-postpositions',
        unitId: 5,
        type: 'mcq',
        promptAr: 'أكمل الجملة: "______ göre İstanbul dünyanın en güzel şehri." (برأيي)',
        options: ['Benim', 'Bana', 'Bende', 'Benden'],
        answer: 'Bana',
        explanationAr: 'أداة göre (حسب / بالنسبة لـ) تأخذ دائماً -(y)A → Bana göre.'
      },
      {
        id: 'q-u5-21-3',
        lessonId: 'u5-postpositions',
        unitId: 5,
        type: 'mcq',
        promptAr: 'أكمل الجملة: "Çok yorgundum, ______ erken uyudum." (كنت متعباً جداً، لذلك نمت مبكراً)',
        options: ['çünkü', 'bu yüzden', 'ama', 'gibi'],
        answer: 'bu yüzden',
        explanationAr: 'الجملة الثانية هي النتيجة (النوم مبكراً)، لذلك نستخدم bu yüzden (لذلك).'
      },
      {
        id: 'q-u5-21-4',
        lessonId: 'u5-postpositions',
        unitId: 5,
        type: 'mcq',
        promptAr: 'اختر الجملة الصحيحة لمعنى "ويوسف أيضاً قادم معنا":',
        options: ['Yusuf te bizimle geliyor.', 'Yusuf de bizimle geliyor.', 'Yusuf da bizimle geliyor.', 'Yusufta bizimle geliyor.'],
        answer: 'Yusuf da bizimle geliyor.',
        explanationAr: 'كلمة da بمعنى "أيضاً" تكتب منفصلة ولا تتشدد إلى ta أبداً، وآخر صوتي في Yusuf هو u (ثقيل) → da.'
      }
    ]
  },

  // =========================================================
  // LESSON 22: Adjectives, Comparisons, Superlatives & Frequency
  // =========================================================
  {
    id: 'u5-comparisons',
    unitId: 5,
    order: 22,
    titleAr: 'الصفات والمقارنة والتفضيل وظروف التكرار والألوان',
    titleTr: 'Sıfatlar, Karşılaştırma (daha), Üstünlük (en) & Sıklık Zarfları',
    summaryAr: 'قواعد الصفات، المقارنة بين شيئين (-dAn daha)، صيغة التفضيل الأعلى (en)، ظروف التكرار من 100% إلى 0%، والألوان والصفات المؤكدة.',
    keywords: ['صفات', 'مقارنة', 'تفضيل', 'daha', 'en', 'تكرار', 'her zaman', 'bazen', 'asla', 'hiç', 'ألوان', 'أضداد', 'sıfat'],
    conceptAr: [
      'الصفات (Sıfatlar) في التركية تأتي دائماً قبل الاسم ولا تتغير أبداً بالجمع ولا بالتذكير والتأنيث: büyük ev (بيت كبير)، büyük evler (بيوت كبيرة: لا نجمع الصفة!).',
      'المقارنة (Karşılaştırma): لمقارنة (أ) بـ (ب) نضع لاحقة -dAn/-tAn (بمعنى "من") على الشيء المُقارَن به، ثم نضع كلمة daha (أكثر) قبل الصفة! المعادلة: [أ] + [ب + -dAn] + daha + [الصفة]. مثال: İstanbul, Ankara\'dan daha kalabalık (إسطنبول أكثر ازدحاماً من أنقرة).',
      'التفضيل المطلق (Üstünlük): نضع كلمة en (الأكثر / الأ...) قبل الصفة مباشرة! مثال: en güzel şehir (أجمل مدينة)، sınıftaki en çalışkan öğrenci (أكثر طالب مجتهد في الفصل).',
      'ظروف التكرار (Sıklık Zarfları) تعبر عن مدى تكرار الفعل في روتينك اليومي. قاعدة ذهبية للامتحان: ظرفا النفي المطلق (asla / hiçbir zaman / hiç) بمعنى "أبداً" يفرضان أن يكون الفعل في نهاية الجملة منفياً دائماً! مثل: Ben asla sigara içmiyorum (أنا لا أدخن أبداً).'
    ],
    formulas: [
      {
        labelAr: 'معادلة المقارنة (Comparative) والتفضيل (Superlative)',
        parts: [
          { text: 'المقارنة: A, B + -dAn', role: 'change' },
          { text: ' + ', role: 'operator' },
          { text: 'daha', role: 'harmony' },
          { text: ' + ', role: 'operator' },
          { text: 'الصفة', role: 'stem' },
          { text: '  |  ', role: 'operator' },
          { text: 'التفضيل: en + الصفة', role: 'buffer' }
        ],
        exampleTr: 'Uçak trenden daha hızlı. | Uçak en hızlı ulaşım aracı.',
        exampleAr: 'الطائرة أسرع من القطار. | الطائرة أسرع وسيلة مواصلات.'
      }
    ],
    tables: [
      {
        title: 'سلم ظروف التكرار (Sıklık Zarfları) من 100% إلى 0%',
        headers: ['النسبة', 'الظرف التركي', 'المعنى', 'نوع الفعل المطلوب', 'مثال'],
        rows: [
          ['100%', 'her zaman / daima', 'دائماً', 'مثبت', 'Her zaman erken kalkarım / kalkıyorum.'],
          ['80%', 'genellikle / çoğunlukla', 'عادةً / غالباً', 'مثبت', 'Genellikle evde kahvaltı yapıyorum.'],
          ['65%', 'sık sık', 'كثيراً / بشكل متكرر', 'مثبت', 'Sık sık spor yapıyorum.'],
          ['40%', 'bazen / ara sıra', 'أحياناً', 'مثبت', 'Bazen sinemaya gidiyoruz.'],
          ['15%', 'nadiren', 'نادراً', 'مثبت', 'Nadiren fast food yiyorum.'],
          ['0%', 'asla / hiçbir zaman / hiç', 'أبداً / إطلاقاً', 'منفي إجبارياً!', 'Asla yalan söylemiyorum. / Hiç kahve içmiyorum.']
        ]
      },
      {
        title: 'أهم الصفات المتضادة والألوان والتوكيد الصوتي (Pekiştirme)',
        headers: ['الصفة وعكسها', 'المعنى', 'الألوان (Renkler)', 'التوكيد (جداً/ناصع)'],
        rows: [
          ['büyük × küçük', 'كبير × صغير', 'beyaz (أبيض)', 'bembeyaz (ناصع البياض)'],
          ['uzun × kısa', 'طويل × قصير', 'siyah (أسود)', 'simsiyah (حالك السواد)'],
          ['pahalı × ucuz', 'غالٍ × رخيص', 'kırmızı (أحمر)', 'kıpkırmızı (شديد الاحمرار)'],
          ['kolay × zor', 'سهل × صعب', 'mavi (أزرق)', 'masmavi (شديد الزرقة)'],
          ['yeni × eski', 'جديد × قديم', 'sarı (أصفر)', 'sapsarı (شديد الصفرة)'],
          ['sıcak × soğuk', 'حار × بارد', 'yeşil (أخضر)', 'yemyeşil (شديد الخضرة)'],
          ['hızlı × yavaş', 'سريع × بطيء', 'turuncu / mor / pembe', 'برتقالي / بنفسجي / وردي'],
          ['temiz × kirli', 'نظيف × متسخ', 'kahverengi / gri', 'بني / رمادي']
        ]
      }
    ],
    examples: [
      { tr: 'Ben senden daha uzunum.', ar: 'أنا أطول منك.', breakdown: 'sen + den + daha + uzun + um' },
      { tr: 'Bu telefon eskisinden daha pahalı.', ar: 'هذا الهاتف أغلى من القديم.', breakdown: 'eskisi + n + den + daha + pahalı' },
      { tr: 'Türkiye\'nin en büyük şehri İstanbul\'dur.', ar: 'أكبر مدينة في تركيا هي إسطنبول.', breakdown: 'en + büyük' },
      { tr: 'Ben asla geç kalmıyorum.', ar: 'أنا لا أتأخر أبداً.', breakdown: 'asla + فعل منفي (kalmıyorum)' },
      { tr: 'Gökyüzü bugün masmavi.', ar: 'السماء اليوم زرقاء صافية جداً.', breakdown: 'توكيد اللون mavi → masmavi' }
    ],
    exceptions: [
      {
        title: 'لا تستخدم asla أو hiç مع فعل مثبت أبداً!',
        detail: 'عكس الإنجليزية (I never drink coffee = فعل مثبت)، اللغة التركية تستخدم النفي المزدوج الإجباري مع asla و hiç و hiçbir zaman.',
        examples: ['Ben hiç çay içmiyorum. (صحيح)', 'Ben hiç çay içiyorum. (خطأ فادح!)']
      }
    ],
    examTipsAr: [
      'أكثر سؤال يتكرر في امتحانات A1: جملة بها asla أو hiç ويعطيك خيارين للفعل (مثبت ومنفي). اختر المنفي فوراً!',
      'لا تخلط بين أكثر (daha: للمقارنة بين طرفين بوجود -dAn) والأكثر (en: للتفضيل المطلق على مجموعة).'
    ],
    quiz: [
      {
        id: 'q-u5-22-1',
        lessonId: 'u5-comparisons',
        unitId: 5,
        type: 'mcq',
        promptAr: 'أكمل الجملة: "Kış, yaz______ daha soğuk." (الشتاء أبرد من الصيف)',
        options: ['da', 'dan', 'a', 'ı'],
        answer: 'dan',
        explanationAr: 'في المقارنة نضيف -dAn للطرف المقارَن به قبل daha → yazdan daha soğuk.'
      },
      {
        id: 'q-u5-22-2',
        lessonId: 'u5-comparisons',
        unitId: 5,
        type: 'mcq',
        promptAr: 'أكمل الجملة: "Ben asla şekerli kahve ______."',
        options: ['içiyorum', 'içmiyorum', 'içtim', 'iç'],
        answer: 'içmiyorum',
        explanationAr: 'كلمة asla (أبداً) تتطلب دائماً فعلاً منفياً في اللغة التركية.'
      },
      {
        id: 'q-u5-22-3',
        lessonId: 'u5-comparisons',
        unitId: 5,
        type: 'mcq',
        promptAr: 'أكمل الجملة: "Sınıfımızdaki ______ çalışkan öğrenci Zeynep."',
        options: ['daha', 'çok', 'en', 'kadar'],
        answer: 'en',
        explanationAr: 'عند تفضيل شخص واحد على المجموعة كلها (في فصلنا) نستخدم أداة التفضيل en.'
      },
      {
        id: 'q-u5-22-4',
        lessonId: 'u5-comparisons',
        unitId: 5,
        type: 'mcq',
        promptAr: 'ما الكلمة المؤكدة بمعنى "أبيض ناصع جداً"؟',
        options: ['çok beyaz', 'bembeyaz', 'masbeyaz', 'sımbeyaz'],
        answer: 'bembeyaz',
        explanationAr: 'التوكيد الصوتي لكلمة beyaz هو bembeyaz.'
      }
    ]
  },

  // =========================================================
  // LESSON 23: Complete Question Words & Indefinite Pronouns
  // =========================================================
  {
    id: 'u5-questions-indefinites',
    unitId: 5,
    order: 23,
    titleAr: 'الدليل الشامل لأدوات الاستفهام والضمائر غير المحددة',
    titleTr: 'Tüm Soru Kelimeleri & Belgisiz Zamirler',
    summaryAr: 'مرجع شامل لكل أداة سؤال في التركية وموضعها في الجملة، مع الضمائر غير المحددة (الجميع، كل شيء، لا أحد، لا شيء، بعض...).',
    keywords: ['استفهام', 'أسئلة', 'ne', 'kim', 'nasıl', 'neden', 'niçin', 'hangi', 'ne zaman', 'herkes', 'kimse', 'hiçbir şey', 'bazı', 'birkaç'],
    conceptAr: [
      'في اللغة التركية لا يوجد نظام واحد ثابت يجبر أداة السؤال على أن تكون في بداية الجملة مثل الإنجليزية؛ في الغالب تأتي أداة السؤال قبل الفعل مباشرة (موضع التركيز في التركية)، مثل: Sen yarın nereye gidiyorsun? أو Bu kitabı kim yazdı?.',
      'قاعدة ذهبية مهمة جداً: إذا احتوت الجملة على أداة استفهام (مثل Ne, Kim, Nerede, Neden, Kaç, Nasıl, Hangi)، فلا نضيف أداة الاستفهام (mı/mi/mu/mü) أبداً! لأن السؤال أصبح استفهاماً عن معلومة وليس سؤال "هل".',
      'كلمة Hangi (أيّ؟) يأتي بعدها اسم مفرد نكرة، أو يمكن تصريفها كضمير hangisi (أيهما؟). وكلمات السبب الثلاث: Neden? / Niçin? / Niye? تعني جميعها "لماذا؟" وتُجاب بـ Çünkü (لأن).',
      'الضمائر غير المحددة (Belgisiz Zamirler): herkese/herkes (الجميع: دائماً يعامل معاملة المفرد الغائب O!)، her şey (كل شيء)، kimse / hiç kimse (لا أحد: دائماً مع فعل منفي أو yok!)، hiçbir şey (لا شيء: دائماً مع فعل منفي أو yok!).'
    ],
    formulas: [
      {
        labelAr: 'قاعدة عدم الجمع بين أداة السؤال و mI',
        parts: [
          { text: 'أداة استفهام (Ne/Kim/Nerede...)', role: 'harmony' },
          { text: ' + ', role: 'operator' },
          { text: 'فعل / خبر عادي (بدون mI!)', role: 'change' }
        ],
        exampleTr: 'Nereye gidiyorsun? (صحيح) | Nereye gidiyor musun? (خطأ!)',
        exampleAr: 'لا نجمع أبداً بين أداة سؤال و mı/mi/mu/mü في نفس الجملة'
      }
    ],
    tables: [
      {
        title: 'الجدول الكامل لجميع أدوات الاستفهام في مستوى A1',
        headers: ['الأداة', 'المعنى', 'مثال تركي', 'إجابة نموذجية'],
        rows: [
          ['Ne?', 'ماذا / ما؟', 'Bu ne? / Ne yapıyorsun?', 'Kitap okuyorum.'],
          ['Kim? / Kimin?', 'من؟ / لمن؟', 'Kim geldi? / Bu kimin evi?', 'Ali geldi. / Benim evim.'],
          ['Nerede / Nereye / Nereden?', 'أين / إلى أين / من أين؟', 'Nereden geliyorsun?', 'Okuldan geliyorum.'],
          ['Ne zaman?', 'متى؟', 'Ders ne zaman başlıyor?', 'Saat dokuzda.'],
          ['Nasıl?', 'كيف؟', 'Hava nasıl? / Nasılsın?', 'Hava güneşli. / İyiyim.'],
          ['Neden / Niçin / Niye?', 'لماذا؟', 'Neden geç kaldın?', 'Çünkü trafik çoktu.'],
          ['Hangi / Hangisi?', 'أيّ / أيهما؟', 'Hangi rengi seviyorsun?', 'Maviyi seviyorum.'],
          ['Kaç / Kaçıncı / Ne kadar?', 'كم / أي ترتيب / بكم؟', 'Kaç kardeşin var? / Bu ne kadar?', 'İki kardeşim var. / 50 TL.'],
          ['Ne renk / Ne iş?', 'ما لون / ما مهنة؟', 'Baban ne iş yapıyor?', 'O doktor.']
        ]
      },
      {
        title: 'الضمائر والكلمات غير المحددة (Belgisiz Zamirler)',
        headers: ['الكلمة التركية', 'المعنى', 'قواعد استخدامها', 'مثال'],
        rows: [
          ['herkes', 'الجميع / كل الناس', 'تُصرف مع المفرد الغائب O دائماً!', 'Herkes burada. (وليس buradalar!)'],
          ['her şey / her yer', 'كل شيء / كل مكان', 'تكتب منفصلة بكلمتين!', 'Her şey çok güzel.'],
          ['hiç kimse / kimse', 'لا أحد', 'تتطلب نفياً (yok / değil / -mA) دائماً!', 'Evde kimse yok.'],
          ['hiçbir şey', 'لا شيء', 'تتطلب نفياً دائماً!', 'Hiçbir şey anlamadım.'],
          ['biri / birisi / bir şey', 'شخص ما / شيء ما', 'للإثبات والسؤال', 'Kapıda biri var. / Bir şey sorabilir miyim?'],
          ['bazı + اسم جمع', 'بعض...', 'الاسم بعدها يكون جمعاً (-lAr)', 'Bazı insanlar kahve sevmez.'],
          ['birkaç + اسم مفرد', 'بضعة / عدة...', 'الاسم بعدها يكون مفرداً دائماً!', 'Birkaç gün sonra gidiyorum.'],
          ['bütün / tüm', 'كل / جميع', 'تأتي قبل الاسم المفرد أو الجمع', 'Bütün gün çalıştım.']
        ]
      }
    ],
    examples: [
      { tr: 'Herkes sınıfta mı? Hayır, kimse yok.', ar: 'هل الجميع في الفصل؟ لا، لا يوجد أحد.', breakdown: 'herkes (مثبت مفرد) | kimse + yok' },
      { tr: 'Birkaç arkadaşımla kafeye gidiyoruz.', ar: 'نذهب إلى المقهى مع بضعة أصدقاء.', breakdown: 'بعد birkaç يأتي الاسم مفرداً!' },
      { tr: 'Bazı günler çok yoğun oluyorum.', ar: 'في بعض الأيام أكون مشغولاً جداً.', breakdown: 'بعد bazı يأتي الاسم جمعاً!' },
      { tr: 'Bugün hiçbir şey yemedim.', ar: 'لم آكل أي شيء اليوم.', breakdown: 'hiçbir şey + فعل منفي (yemedim)' },
      { tr: 'Hangi otobüs Taksim\'e gidiyor?', ar: 'أي حافلة تذهب إلى تقسيم؟', breakdown: 'hangi + اسم مفرد' }
    ],
    exceptions: [
      {
        title: 'الفرق الدقيق في الامتحان: bazı (مع جمع) مقابل birkaç (مع مفرد)!',
        detail: 'كلمة bazı يتبعها اسم جمع (-lar/-ler)، أما كلمة birkaç (بضعة) فتعامل معاملة الأرقام ويتبعها اسم مفرد بدون -lar/-ler!',
        examples: ['bazı öğrenciler (بعض الطلاب: جمع)', 'birkaç öğrenci (بضعة طلاب: مفرد!)']
      },
      {
        title: 'كتابة şey دائماً منفصلة!',
        detail: 'كلمة şey (شيء) في اللغة التركية تُكتب دائماً منفصلة بمسافة: her şey, bir şey, hiçbir şey (خطأ إملائي كتابة herşey!).',
        examples: ['Her şey yolunda. (صحيح)', 'Bir şey değil. (صحيح)']
      }
    ],
    examTipsAr: [
      'احفظ الإملاء الصحيح: herkes (بحرف s في النهاية وليس z!) و her şey (منفصلتان).',
      'مع kimse و hiçbir şey اختر دائماً الفعل المنفي أو yok.'
    ],
    quiz: [
      {
        id: 'q-u5-23-1',
        lessonId: 'u5-questions-indefinites',
        unitId: 5,
        type: 'mcq',
        promptAr: 'أكمل الجملة: "Masada ______ yok, her yer boş."',
        options: ['her şey', 'hiçbir şey', 'birkaç', 'bazı'],
        answer: 'hiçbir şey',
        explanationAr: 'بوجود النفي yok ومعنى "المكان فارغ"، نستخدم hiçbir şey (لا شيء).'
      },
      {
        id: 'q-u5-23-2',
        lessonId: 'u5-questions-indefinites',
        unitId: 5,
        type: 'mcq',
        promptAr: 'أي جملة صحيحة نحوياً وإملائياً؟',
        options: ['Birkaç kitaplar okudum.', 'Birkaç kitap okudum.', 'Herkez burada.', 'Nereye gidiyor musun?'],
        answer: 'Birkaç kitap okudum.',
        explanationAr: 'بعد birkaç يأتي الاسم مفرداً بدون -lar، وكلمة herkes تنتهي بـ s، ولا نجمع nereye مع musun.'
      },
      {
        id: 'q-u5-23-3',
        lessonId: 'u5-questions-indefinites',
        unitId: 5,
        type: 'mcq',
        promptAr: 'أكمل السؤال: "______ okula gelmedin?: Çünkü hastaydım."',
        options: ['Nasıl', 'Neden', 'Ne zaman', 'Hangi'],
        answer: 'Neden',
        explanationAr: 'لأن الإجابة تبدأ بـ Çünkü (لأن)، فالسؤال عن السبب بـ Neden? (لماذا؟).'
      },
      {
        id: 'q-u5-23-4',
        lessonId: 'u5-questions-indefinites',
        unitId: 5,
        type: 'mcq',
        promptAr: 'أكمل الجملة: "Odada ______ var mı? Hayır, ______ yok."',
        options: ['kimse / herkes', 'biri / kimse', 'herkes / biri', 'hiçbir şey / biri'],
        answer: 'biri / kimse',
        explanationAr: 'في السؤال نستخدم biri (شخص ما)، وفي النفي مع yok نستخدم kimse (لا أحد).'
      }
    ]
  },

  // =========================================================
  // LESSON 24: Definite Past Tense (-dI / -tI)
  // =========================================================
  {
    id: 'u6-past-verb',
    unitId: 6,
    order: 24,
    titleAr: 'الزمن الماضي المحدد للأفعال (Belirli Geçmiş Zaman)',
    titleTr: 'Belirli Geçmiş Zaman (-dI / -tI)',
    summaryAr: 'التحدث عن أحداث وقعت وشهدتها في الماضي: الثمانية أشكال للاحقة الماضي، لواحق الضمائر الخاصة بالماضي (انتبه لـ Biz = -k!)، والنفي والسؤال.',
    keywords: ['ماضي', 'geçmiş zaman', 'dı', 'di', 'du', 'dü', 'tı', 'ti', 'tu', 'tü', 'dün', 'geçen', 'geldik', 'yaptım'],
    conceptAr: [
      'يُستخدم الزمن الماضي المحدد أو الشهودي (Belirli / Görülen Geçmiş Zaman) للتحدث عن أحداث انتهت في الماضي وعشتها أو شاهدتها بنفسك أو متأكد تماماً من وقوعها (مثل: ذهبت، أكلت، درست أمس).',
      'لاحقة الماضي تجمع بين التوافق الرباعي وقاعدة Fıstıkçı Şahap فتنتج 8 أشكال: -dı, -di, -du, -dü (مع النهايات العادية أو الصوتية)، و -tı, -ti, -tu, -tü (بعد حروف f, s, t, k, ç, ş, h, p مثل: yaptı, gitti, baktı, içti, konuştu).',
      'انتبه جداً للواحق الضمائر في الماضي فهي مختلفة وأقصر من الزمن الحاضر! وهي: Ben (-m)، Sen (-n)، O (∅)، Biz (-k: انتبه لحرف k المميز!)، Siz (-nIz)، Onlar (-lAr).',
      'في النفي نضع -ma/-me بعد الجذر ثم -dı/-di (ولا يوجد تشديد في النفي أبداً لأن a/e حروف صوتية!): gelmedim, yapmadın, gitmedi, okumadık. وفي السؤال تظل لاحقة الضمير ملتصقة بالفعل ثم تأتي mI منفصلة في النهاية: Geldin mi? Yaptık mı? Gittiler mi?.'
    ],
    formulas: [
      {
        labelAr: 'الإثبات والنفي في الزمن الماضي المحدد',
        parts: [
          { text: 'الجذر (+ ma/me للنفي)', role: 'stem' },
          { text: ' + ', role: 'operator' },
          { text: 'd / t (Fıstıkçı Şahap)', role: 'change' },
          { text: ' + ', role: 'operator' },
          { text: 'ı / i / u / ü', role: 'harmony' },
          { text: ' + ', role: 'operator' },
          { text: 'm / n / ∅ / k / nIz / lAr', role: 'buffer' }
        ],
        exampleTr: 'gel + di + k → geldik | yap + tı + m → yaptım | git + me + di + n → gitmedin',
        exampleAr: 'جئنا | فعلتُ | لم تذهب'
      }
    ],
    tables: [
      {
        title: 'جدول التصريف الكامل في الماضي المحدد (مثال: gitmek: تشديد t)',
        headers: ['الضمير', 'اللاحقة', 'الإثبات', 'النفي', 'السؤال المثبت', 'السؤال المنفي'],
        rows: [
          ['Ben', '-m', 'gittim', 'gitmedim', 'gittim mi?', 'gitmedim mi?'],
          ['Sen', '-n', 'gittin', 'gitmedin', 'gittin mi?', 'gitmedin mi?'],
          ['O', '∅', 'gitti', 'gitmedi', 'gitti mi?', 'gitmedi mi?'],
          ['Biz', '-k', 'gittik', 'gitmedik', 'gittik mi?', 'gitmedik mi?'],
          ['Siz', '-nIz', 'gittiniz', 'gitmediniz', 'gittiniz mi?', 'gitmediniz mi?'],
          ['Onlar', '-lAr', 'gittiler', 'gitmediler', 'gittiler mi?', 'gitmediler mi?']
        ]
      },
      {
        title: 'أشهر دلالات الزمن الماضي (Zaman Zarfları)',
        headers: ['التعبير التركي', 'المعنى بالعربي', 'مثال'],
        rows: [
          ['dün / dün akşam', 'أمس / مساء أمس', 'Dün akşam çok güzel bir film izledim.'],
          ['geçen hafta / geçen ay / geçen yıl', 'الأسبوع الماضي / الشهر الماضي / العام الماضي', 'Geçen yıl Antalya\'ya gittik.'],
          ['... önce (iki gün önce, az önce)', 'قبل ... (قبل يومين، قبل قليل)', 'Az önce kahve içtim.'],
          ['eskiden', 'قديماً / سابقاً', 'Eskiden İzmir\'de yaşadık.']
        ]
      }
    ],
    examples: [
      { tr: 'Dün bütün gün Türkçe çalıştım.', ar: 'درست اللغة التركية طوال اليوم أمس.', breakdown: 'çalış (ş) + tı + m' },
      { tr: 'Geçen hafta sonu arkadaşlarımla buluştuk.', ar: 'التقينا بأصدقائي في عطلة نهاية الأسبوع الماضي.', breakdown: 'buluş (ş) + tu + k (Biz = k!)' },
      { tr: 'Kahvaltı yaptın mı? Hayır, henüz yapmadım.', ar: 'هل تناولت الفطور؟ لا، لم أتناوله بعد.', breakdown: 'yap + tı + n + mı? | yap + ma + dı + m' },
      { tr: 'Onu hiç görmedim.', ar: 'لم أره أبداً.', breakdown: 'gör + me + di + m (لاحظ: بعد me تأخذ di وليس dü!)' },
      { tr: 'Çocuklar ödevlerini bitirdiler mi?', ar: 'هل أنهى الأطفال واجباتهم؟', breakdown: 'bitir + di + ler + mi?' }
    ],
    exceptions: [
      {
        title: 'انتبه للتوافق في نفي الأفعال المضمومة (görmek, okumak, uyumak)!',
        detail: 'لأن لاحقة النفي -ma/-me تأتي قبل لاحقة الماضي، فإن آخر حرف صوتي قبل الماضي يصبح a أو e! لذلك يتحول الصوت إلى -dı أو -di (وليس -du أو -dü أبداً في النفي!).',
        examples: [
          'okudum (قرأت) → okumadım (لم أقرأ: وليس okumudum!)',
          'gördük (رأينا) → görmedik (لم نرَ: وليس görmedük!)',
          'konuştu (تحدث) → konuşmadı (لم يتحدث)'
        ]
      },
      {
        title: 'موضع الضمير في سؤال الماضي يختلف عن الحاضر!',
        detail: 'في الحاضر نقول geliyor musun? (الضمير على mu)، أما في الماضي فيبقى الضمير على الفعل نفسه: geldin mi? (وليس geldi misin?!).',
        examples: ['Anladın mı? (صحيح)', 'Anladı mısın? (خطأ فادح!)']
      }
    ],
    examTipsAr: [
      'إذا وجدت في الجملة dün أو geçen أو önce فاختر الزمن الماضي فوراً.',
      'تذكر جيداً: Biz في الماضي تأخذ -k (geldik, yaptık, gördük) وليس -iz!',
      'لا تنسَ تشديد d→t بعد حروف Fıstıkçı Şahap (yaptı, baktı, içti, gitti, geçti, konuştu, unuttu).'
    ],
    quiz: [
      {
        id: 'q-u6-24-1',
        lessonId: 'u6-past-verb',
        unitId: 6,
        type: 'mcq',
        promptAr: 'أكمل الجملة: "Dün akşam biz sinemaya ______." (ذهبنا إلى السينما)',
        options: ['gittiz', 'gittik', 'gitdik', 'gidiyoruz'],
        answer: 'gittik',
        explanationAr: 'git تنتهي بـ t (تشديد d→t) والضمير Biz في الماضي يأخذ -k → gittik.'
      },
      {
        id: 'q-u6-24-2',
        lessonId: 'u6-past-verb',
        unitId: 6,
        type: 'mcq',
        promptAr: 'ما الصيغة الصحيحة للنفي من (okumak) مع الضمير Ben في الماضي؟',
        options: ['okumudum', 'okumadım', 'okumedim', 'okumatım'],
        answer: 'okumadım',
        explanationAr: 'الجذر oku + نفي -ma (ثقيل) + ماضي -dı (يتبع a!) + م → okumadım.'
      },
      {
        id: 'q-u6-24-3',
        lessonId: 'u6-past-verb',
        unitId: 6,
        type: 'mcq',
        promptAr: 'أي سؤال صحيح في الزمن الماضي؟',
        options: ['Dün ders çalıştı mısın?', 'Dün ders çalıştın mı?', 'Dün ders çalışdın mı?', 'Dün ders çalıştın mu?'],
        answer: 'Dün ders çalıştın mı?',
        explanationAr: 'çalış تنتهي بـ ş فتتشدد إلى tı، ولاحقة Sen (-n) تلتصق بالفعل قبل أداة السؤال mı → çalıştın mı?.'
      },
      {
        id: 'q-u6-24-4',
        lessonId: 'u6-past-verb',
        unitId: 6,
        type: 'fill',
        promptAr: 'صرف الفعل (konuşmak) مع الضمير O في الماضي المثبت:',
        promptTr: 'O dün benimle ____.',
        answer: 'konuştu',
        explanationAr: 'konuş تنتهي بـ ş (Fıstıkçı Şahap) وآخر صوتي u → -tu → konuştu.'
      }
    ]
  },

  // =========================================================
  // LESSON 25: Nominal Past Tense (-(y)dI) & Vardı / Yoktu
  // =========================================================
  {
    id: 'u6-past-nominal',
    unitId: 6,
    order: 25,
    titleAr: 'الماضي للجملة الاسمية (كان / لم يكن) و"كان يوجد" (Vardı / Yoktu)',
    titleTr: 'İsim Cümlelerinde Geçmiş Zaman (-(y)dI) & Vardı / Yoktu',
    summaryAr: 'التعبير عن "كنتُ، كان، لم نكن، هل كنتَ، كان يوجد، لم يكن يوجد" مع الأسماء والصفات وحروف الجر.',
    keywords: ['كان', 'كنت', 'vardı', 'yoktu', 'değildi', 'hastaydım', 'evdeydim', 'geçmiş isim', 'ek fiil geçmiş'],
    conceptAr: [
      'بنفس سهولة الزمن الماضي للأفعال، نحول الجملة الاسمية (الأسماء والصفات والمكان) إلى الماضي ("كنتُ مريضاً، كنا في البيت، كان الطقس جميلاً") بإضافة لاحقة -(y)dI / -tI ثم لواحق الماضي (-m, -n, ∅, -k, -nIz, -lAr).',
      'انتبه لفرق مهم واحد عن الأفعال: إذا انتهى الاسم أو الصفة بحرف صوتي (مثل hasta, öğrenci, evde, mutlu)، نضع حرف الحماية (y) قبل -dı/-di/-du/-dü! مثال: hastaydım (كنتُ مريضاً)، evdeydik (كنا في البيت)، mutluydun (كنتَ سعيداً). أما إذا انتهت الكلمة بحرف من Fıstıkçı Şahap فتتشدد d إلى t: gençtim (كنتُ شاباً)، açtık (كنا جائعين)، işteydim (تنتهي بـ e فتأخذ y).',
      'في النفي تتصل اللاحقة بكلمة değil: değildim (لم أكن), değildin, değildi, değildik, değildiniz, değillerdi.',
      'في السؤال تتصل لاحقة الماضي بـ mI مع حرف الحماية y دائماً: Hasta mıydın? (هل كنتَ مريضاً؟)، Evde miydiniz? (هل كنتم في البيت؟)، Mutlu muyduk? (هل كنا سعداء؟).',
      'للتعبير عن "كان يوجد" و "لم يكن يوجد" نستخدم: Vardı (كان يوجد) و Yoktu (لم يكن يوجد: لاحظ التشديد k+tu!) وفي السؤال: Var mıydı? / Yok muydu?.'
    ],
    formulas: [
      {
        labelAr: 'الماضي في الجملة الاسمية والسؤال',
        parts: [
          { text: 'اسم / صفة / مكان', role: 'stem' },
          { text: ' + ', role: 'operator' },
          { text: 'y (بعد صوتي) / t (بعد Fıstıkçı)', role: 'buffer' },
          { text: ' + ', role: 'operator' },
          { text: 'dI + (m/n/∅/k/nIz/lAr)', role: 'harmony' }
        ],
        exampleTr: 'evde-y-dim | yorgun-duk | aç-tım | hasta mı-y-dın? | vardı / yoktu',
        exampleAr: 'كنت في البيت | كنا متعبين | كنت جائعاً | هل كنت مريضاً؟ | كان يوجد / لم يكن يوجد'
      }
    ],
    tables: [
      {
        title: 'جدول الماضي للجملة الاسمية (مثال: hasta / evde)',
        headers: ['الضمير', 'الإثبات', 'النفي', 'السؤال المثبت', 'السؤال المنفي'],
        rows: [
          ['Ben', 'hastaydım / evdeydim', 'hasta değildim', 'hasta mıydım?', 'hasta değil miydim?'],
          ['Sen', 'hastaydın / evdeydin', 'hasta değildin', 'hasta mıydın?', 'hasta değil miydin?'],
          ['O', 'hastaydı / evdeydi', 'hasta değildi', 'hasta mıydı?', 'hasta değil miydi?'],
          ['Biz', 'hastaydık / evdeydik', 'hasta değildik', 'hasta mıydık?', 'hasta değil miydik?'],
          ['Siz', 'hastaydınız / evdeydiniz', 'hasta değildiniz', 'hasta mıydınız?', 'hasta değil miydiniz?'],
          ['Onlar', 'hastalardı / evdeydiler', 'hasta değillerdi', 'hastalar mıydı?', 'hasta değiller miydi?']
        ]
      }
    ],
    examples: [
      { tr: 'Dün çok yorgundum, bu yüzden dışarı çıkmadım.', ar: 'كنتُ متعباً جداً أمس، لذلك لم أخرج.', breakdown: 'yorgun + du + m' },
      { tr: 'Geçen hafta tatildeydik, hava harikaydı.', ar: 'كنا في عطلة الأسبوع الماضي، وكان الطقس رائعاً.', breakdown: 'tatilde + y + di + k | harika + y + dı' },
      { tr: 'Dün okulda sınav var mıydı? Hayır, sınav yoktu.', ar: 'هل كان يوجد امتحان في المدرسة أمس؟ لا، لم يكن يوجد امتحان.', breakdown: 'var mıydı? | yok + tu (تشديد k→t!)' },
      { tr: 'Beş yıl önce ben de öğrenciydim.', ar: 'قبل خمس سنوات كنتُ أنا أيضاً طالباً.', breakdown: 'öğrenci + y + di + m' },
      { tr: 'Dün akşam evde değil miydin?', ar: 'ألم تكن في البيت مساء أمس؟', breakdown: 'değil + mi + y + di + n?' }
    ],
    exceptions: [
      {
        title: 'انتبه لعدم وجود حرف y في الماضي للأفعال، ووجوده في الأسماء!',
        detail: 'مع الأفعال المنتهية بصوتي (مثل oku → okudum, uyu → uyudu) لا نضع y أبداً! أما مع الأسماء والصفات المنتهية بصوتي (مثل mutlu → mutluydum, evde → evdeydim) فحرف الحماية y إجباري!',
        examples: ['okudum (فعل = بدون y)', 'mutluydum (صفة = بحرف y إجباري!)']
      }
    ],
    examTipsAr: [
      'قارن جيداً بين: yok (لا يوجد الآن) و yoktu (لم يكن يوجد في الماضي: بحرف t بسبب k).',
      'مع الجملة الاسمية في السؤال الماضي لا تنسَ حرف الحماية y بعد mI: Evde miydin? (وليس Evde midin!).'
    ],
    quiz: [
      {
        id: 'q-u6-25-1',
        lessonId: 'u6-past-nominal',
        unitId: 6,
        type: 'mcq',
        promptAr: 'أكمل الجملة: "Dün akşam siz evde ______?" (هل كنتم في البيت مساء أمس؟)',
        options: ['misiniz', 'miydiniz', 'midiniz', 'mıydınız'],
        answer: 'miydiniz',
        explanationAr: 'السؤال في الماضي للجملة الاسمية يأخذ mi + حرف الحماية y + di + niz → miydiniz.'
      },
      {
        id: 'q-u6-25-2',
        lessonId: 'u6-past-nominal',
        unitId: 6,
        type: 'mcq',
        promptAr: 'أكمل الجملة: "Dün toplantıda hiç kimse ______." (لم يكن يوجد أحد في الاجتماع أمس)',
        options: ['yokdu', 'yoktu', 'yok', 'değildi'],
        answer: 'yoktu',
        explanationAr: 'كلمة yok تنتهي بـ k (Fıstıkçı Şahap) وفي الماضي تصبح yoktu.'
      },
      {
        id: 'q-u6-25-3',
        lessonId: 'u6-past-nominal',
        unitId: 6,
        type: 'mcq',
        promptAr: 'أكمل الجملة: "On yıl önce ben küçük bir çocuk______."',
        options: ['dum', 'tum', 'ydum', 'tim'],
        answer: 'tum',
        explanationAr: 'كلمة çocuk تنتهي بـ k (تشديد) وآخر صوتي u → -tum → çocuktum.'
      },
      {
        id: 'q-u6-25-4',
        lessonId: 'u6-past-nominal',
        unitId: 6,
        type: 'fill',
        promptAr: 'اكتب "كنتُ في المكتب" (ofiste + Ben في الماضي):',
        promptTr: 'Dün sabah ben ____.',
        answer: 'ofisteydim',
        explanationAr: 'ofiste تنتهي بحرف صوتي e، فنضيف حرف الحماية y + di + m → ofisteydim.'
      }
    ]
  },

  // =========================================================
  // LESSON 26: Optative, Future Preview & Real-Life Survival A1
  // =========================================================
  {
    id: 'u6-optative-future-life',
    unitId: 6,
    order: 26,
    titleAr: 'صيغة الطلب والاقتراح، مقدمة المستقبل، ومواقف الحياة اليومية A1',
    titleTr: 'İstek Kipi (-(y)AyIm / -(y)AlIm), Gelecek Zaman & Günlük Hayat',
    summaryAr: 'الاقتراح والطلب المهذب ("هيا بنا / دعني")، مقدمة الزمن المستقبل -(y)AcAk، وأهم قوالب المحادثة في المستشفى والمطعم والسوق.',
    keywords: ['طلب', 'اقتراح', 'istek kipi', 'gidelim', 'yapayım', 'مستقبل', 'gelecek zaman', 'acak', 'ecek', 'صحة', 'مستشفى', 'مطعم', 'تسوق'],
    conceptAr: [
      'أولاً: صيغة الطلب والاقتراح (İstek Kipi) تُستخدم يومياً في كل محادثة تركية مع الضميرين Ben و Biz (وتسد الفراغ لأن صيغة الأمر لا توجد لـ Ben و Biz):',
      'مع Ben نضيف -(y)AyIm (-ayım / -eyim) بمعنى "دعني أفعل / هل أ...؟": Yardım edeyim mi? (هل أساعدك؟)، Pencereyi açayım mı? (هل أفتح النافذة؟)، Bir çay alayım (سآخذ كوب شاي).',
      'مع Biz نضيف -(y)AlIm (-alım / -elim) بمعنى "هيا بنا / لنفعل / هل ن...؟": Gidelim! (هيا نذهب!)، Kahve içelim mi? (هل نشرب قهوة؟)، Yarın buluşalım (لنلتقِ غداً)، Geç kalmayalım (دعنا لا نتأخر). لاحظ تليين t→d مع gitmek و etmek (gidelim, edeyim)!',
      'ثانياً: مقدمة الزمن المستقبل (Gelecek Zaman: -(y)AcAk) كجسر يجهزك للانتقال إلى A2: نضيف -(y)acak / -(y)ecek لجذر الفعل. أهم ملحوظة فيه أن حرف k في نهاية -acak/-ecek يلين إلى ğ مع الضميرين Ben و Biz لأن لاحقتهما تبدأ بحرف صوتي! مثال: gideceğim (سأذهب)، yapacağım (سأفعل)، geleceğiz (سنأتي).',
      'ثالثاً: مواقف الحياة الأساسية في اختبار التحدث والاستماع لـ A1 تشمل: وصف الألم عند الطبيب (Başım ağrıyor = رأسي يؤلمني)، الطلب في المطعم (Hesap lütfen / Bir porsiyon kebap alabilir miyim?)، والتسوق (Bunun fiyatı ne kadar? / Başka rengi var mı?).'
    ],
    formulas: [
      {
        labelAr: 'صيغة الاقتراح (İstek) والزمن المستقبل (Gelecek)',
        parts: [
          { text: 'Ben: جذر + -(y)ayım / -(y)eyim', role: 'harmony' },
          { text: '  |  ', role: 'operator' },
          { text: 'Biz: جذر + -(y)alım / -(y)elim', role: 'change' },
          { text: '  |  ', role: 'operator' },
          { text: 'المستقبل: جذر + -(y)acak / -(y)ecek (+ k→ğ مع Ben/Biz)', role: 'buffer' }
        ],
        exampleTr: 'Gidelim mi? | Yardım edeyim. | Yarın geleceğim. / Yapacağız.',
        exampleAr: 'هل نذهب؟ | دعني أساعدك. | سآتي غداً. / سنفعل.'
      }
    ],
    tables: [
      {
        title: 'مقارنة سريعة لصيغة الاقتراح (İstek) والمستقبل (Gelecek)',
        headers: ['الصيغة', 'المثبت', 'المنفي', 'السؤال'],
        rows: [
          ['İstek (Ben: دعني)', 'yapayım / gideyim / okuyayım', 'yapmayayım / gitmeyeyim', 'Yapayım mı? / Yardım edeyim mi?'],
          ['İstek (Biz: هيا بنا)', 'yapalım / gidelim / okuyalım', 'yapmayalım / gitmeyelim', 'Yapalım mı? / Gidelim mi?'],
          ['Gelecek (Ben: سأ...)', 'yapacağım / gideceğim', 'yapmayacağım / gitmeyeceğim', 'Yapacak mıyım?'],
          ['Gelecek (Sen: ست...)', 'yapacaksın / gideceksin', 'yapmayacaksın', 'Gidecek misin?'],
          ['Gelecek (O: سـ...)', 'yapacak / gidecek', 'yapmayacak', 'Gelecek mi?'],
          ['Gelecek (Biz: سن...)', 'yapacağız / gideceğiz', 'yapmayacağız', 'Gidecek miyiz?']
        ]
      },
      {
        title: 'أهم جمل الحياة اليومية في A1 (الصحة، المطعم، التسوق)',
        headers: ['الموقف', 'الجملة التركية', 'المعنى بالعربي'],
        rows: [
          ['عند الطبيب (Sağlık)', 'Başım / Boğazım / Karnım ağrıyor.', 'رأسي / حلقي / بطني يؤلمني.'],
          ['عند الطبيب (Sağlık)', 'Ateşim var ve öksürüyorum.', 'عندي حمى (سخونة) وأسعل.'],
          ['عند الطبيب (Sağlık)', 'Kendimi iyi hissetmiyorum. / Üşüttüm.', 'لا أشعر أنني بخير. / أخذت برداً.'],
          ['في المطعم (Restoran)', 'Menüye bakabilir miyim? / Hesap lütfen.', 'هل يمكنني النظر إلى القائمة؟ / الحساب من فضلك.'],
          ['في المطعم (Restoran)', 'Bir mercimek çorbası ve bir ayran alayım.', 'سآخذ شوربة عدس وعيران من فضلك.'],
          ['في السوق (Alışveriş)', 'Bu pantolonun fiyatı ne kadar? İndirim var mı?', 'كم سعر هذا البنطال؟ هل يوجد خصم؟'],
          ['في السوق (Alışveriş)', 'Bunu deneyebilir miyim? Daha büyük bedeni var mı?', 'هل يمكنني قياس هذا؟ هل يوجد مقاس أكبر؟']
        ]
      }
    ],
    examples: [
      { tr: 'Hava çok güzel, dışarı çıkalım mı?', ar: 'الجو جميل جداً، هل نخرج؟', breakdown: 'çık + alım + mı?' },
      { tr: 'Çantan çok ağır görünüyor, sana yardım edeyim.', ar: 'حقيبتك تبدو ثقيلة جداً، دعني أساعدك.', breakdown: 'et → ed + eyim (تليين t→d!)' },
      { tr: 'Gelecek ay Türkiye\'ye tatile gideceğim.', ar: 'الشهر القادم سأذهب إلى تركيا في عطلة.', breakdown: 'git → gid + ecek → eceğ + im (تليين مزدوج!)' },
      { tr: 'Doktor Bey, dünden beri midem ağrıyor.', ar: 'يا دكتور، معدتي تؤلمني منذ الأمس.', breakdown: 'mide + m + ağrıyor' },
      { tr: 'İki kilo domates ve bir kilo salatalık alayım lütfen.', ar: 'أريد كيلوَي طماطم وكيلو خيار من فضلك.', breakdown: 'al + ayım (طلب مهذب شائع في السوق)' }
    ],
    exceptions: [
      {
        title: 'التليين المزدوج في الفعل gitmek في المستقبل!',
        detail: 'مع Ben و Biz يتعرض الفعل gitmek لتليينين في نفس الكلمة: t→d في الجذر، و k→ğ في لاحقة المستقبل:',
        examples: ['git + ecek + im → gideceğim (سأذهب)', 'et + ecek + iz → edeceğiz (سنفعل)']
      }
    ],
    examTipsAr: [
      'احفظ أن اقتراح "هيا نذهب" هو Gidelim (تليين t→d) وليس Gitelim!',
      'عند الطبيب، للتعبير عن ألم أي عضو نقول: [العضو + لاحقة الملكية -m] + ağrıyor (مثلاً: dişim ağrıyor = ضرسي يؤلمني، belim ağrıyor = ظهري يؤلمني).'
    ],
    quiz: [
      {
        id: 'q-u6-26-1',
        lessonId: 'u6-optative-future-life',
        unitId: 6,
        type: 'mcq',
        promptAr: 'أكمل الاقتراح: "Akşam beraber yemek ______ mi?" (هل نأكل معاً في المساء؟)',
        options: ['yeelim', 'yiyelim', 'yelim', 'yiyalım'],
        answer: 'yiyelim',
        explanationAr: 'الفعل yemek مع -elim يصبح yiyelim (بتضييق e→i وحرف حماية y).'
      },
      {
        id: 'q-u6-26-2',
        lessonId: 'u6-optative-future-life',
        unitId: 6,
        type: 'mcq',
        promptAr: 'ما الصيغة الصحيحة لـ "سأذهب غداً" (Ben + gitmek في المستقبل)؟',
        options: ['giteceğim', 'gidecekim', 'gideceğim', 'gidacağım'],
        answer: 'gideceğim',
        explanationAr: 'تليين مزدوج: t→d في git و k→ğ في -ecek قبل -im → gideceğim.'
      },
      {
        id: 'q-u6-26-3',
        lessonId: 'u6-optative-future-life',
        unitId: 6,
        type: 'mcq',
        promptAr: 'أكمل العرض المهذب: "Pencereyi ______ mı?" (هل أفتح النافذة؟)',
        options: ['açalım', 'açayım', 'açeyim', 'açıyorum'],
        answer: 'açayım',
        explanationAr: 'العرض عن النفس (Ben) يستخدم -(y)AyIm، وجذر aç ثقيل → açayım mı?.'
      },
      {
        id: 'q-u6-26-4',
        lessonId: 'u6-optative-future-life',
        unitId: 6,
        type: 'mcq',
        promptAr: 'كيف تقول للطبيب "حلقي يؤلمني" بالتركية؟',
        options: ['Boğazım ağrıyor.', 'Boğaz ağrıyor.', 'Başım ağrıyor.', 'Ateşim ağrıyor.'],
        answer: 'Boğazım ağrıyor.',
        explanationAr: 'كلمة boğaz تعني حلق، ونضيف ملكية المتكلم -ım ثم ağrıyor → Boğazım ağrıyor.'
      }
    ]
  }
];
