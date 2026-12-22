import type { Lesson } from '../types';

export const LESSONS_UNIT_3_TO_4: Lesson[] = [
  // =========================================================
  // LESSON 10: Infinitive & Imperative
  // =========================================================
  {
    id: 'u3-imperative',
    unitId: 3,
    order: 10,
    titleAr: 'المصدر والأفعال الأساسية وفعل الأمر',
    titleTr: 'Mastar (-mAk) & Emir Kipi',
    summaryAr: 'استخراج جذر الفعل من المصدر، وتكوين فعل الأمر والنهي مع الضمائر Sen و Siz و O و Onlar بأسلوب عادي ورسمي.',
    keywords: ['مصدر', 'فعل أمر', 'mastar', 'emir kipi', 'mak', 'mek', 'gel', 'gelin', 'geliniz', 'gelsin', 'yapma'],
    conceptAr: [
      'جميع الأفعال في القاموس التركي تنتهي بلاحقة المصدر -mak (بعد الحروف الثقيلة) أو -mek (بعد الحروف الخفيفة) مثل: gelmek (المجيء)، okumak (القراءة)، yazmak (الكتابة). عند تصريف أي فعل في أي زمن، نحذف أولاً -mak/-mek لنحصل على "جذر الفعل" (Fiil Kökü) مثل: gel, oku, yaz.',
      'صيغة الأمر (Emir Kipi) مع المخاطب المفرد (Sen) هي أسهل قاعدة في اللغة: جذر الفعل نفسه بدون أي إضافات! (Gel! = تعال، Otur! = اجلس). وللنهي نضيف -ma / -me إلى الجذر (Gelme! = لا تأتِ، Yapma! = لا تفعل).',
      'مع الجمع أو صيغة الاحترام (Siz) نضيف -(y)In بالتوافق الرباعي (Gelin = تعالوا، Bekleyin = انتظروا، Okuyun = اقرؤوا). وفي اللافتات واللغة الرسمية جداً نضيف -(y)InIz (Giriniz = تفضلوا بالدخول، Sigara içmeyiniz = ممنوع التدخين).',
      'مع الغائب (O / Onlar) نستخدم -sIn / -sInlAr بمعنى "دعه يفعل / ليفعل" (Gelsin = فليأتِ، İçeri girsinler = فليدخلوا). ويمكن تكوين سؤال أمر للغائب: Ahmet de gelsin mi? (هل يأتي أحمد أيضاً؟). لا يوجد أمر للضميرين Ben و Biz.'
    ],
    formulas: [
      {
        labelAr: 'استخراج جذر الفعل وصيغة النهي',
        parts: [
          { text: 'المصدر (gelmek / bakmak)', role: 'stem' },
          { text: ' - mak/mek → ', role: 'operator' },
          { text: 'الجذر (gel / bak)', role: 'harmony' },
          { text: ' + ', role: 'operator' },
          { text: 'ma / me (للنهي)', role: 'change' }
        ],
        exampleTr: 'Gel! / Gelme! | Bak! / Bakma!',
        exampleAr: 'تعال! / لا تأتِ! | انظر! / لا تنظر!'
      }
    ],
    tables: [
      {
        title: 'الجدول الكامل لصيغة الأمر والنهي (Emir Kipi)',
        headers: ['الضمير', 'لاحقة الأمر', 'مثال مثبت (gel / bekle)', 'مثال نهي (منفي)', 'سؤال (للغائب فقط)'],
        rows: [
          ['Sen (أنت)', '∅ (الجذر فقط)', 'Gel! / Bekle!', 'Gelme! / Bekleme!', 'غير مستخدم'],
          ['Siz (أنتم/احترام)', '-(y)In', 'Gelin / Bekleyin', 'Gelmeyin / Beklemeyin', 'غير مستخدم'],
          ['Siz (رسمي جداً)', '-(y)InIz', 'Geliniz / Bekleyiniz', 'Gelmeyiniz / Beklemeyiniz', 'غير مستخدم'],
          ['O (هو/هي)', '-sIn', 'Gelsin / Beklesin', 'Gelmesin / Beklemesin', 'Gelsin mi? / Gelmesin mi?'],
          ['Onlar (هم)', '-sInlAr', 'Gelsinler / Beklesinler', 'Gelmesinler / Beklemesinler', 'Gelsinler mi?']
        ]
      }
    ],
    examples: [
      { tr: 'Lütfen tahtaya bakın ve defterinize yazın.', ar: 'من فضلكم انظروا إلى السبورة واكتبوا في دفاتركم.', breakdown: 'bak + ın | yaz + ın' },
      { tr: 'Buraya park etmeyiniz!', ar: 'ممنوع الوقوف (ركن السيارات) هنا!', breakdown: 'et + me + y + iniz (لافتة رسمية)' },
      { tr: 'Kapıyı kapat, hava çok soğuk.', ar: 'أغلق الباب، الجو بارد جداً.', breakdown: 'kapat (أمر مباشر لـ Sen)' },
      { tr: 'Ali şimdi gelsin mi? Hayır, yarın gelsin.', ar: 'هل يأتي علي الآن؟ لا، ليأتِ غداً.', breakdown: 'gel + sin + mi?' },
      { tr: 'Afiyet olsun! Geçmiş olsun!', ar: 'بالهناء والشفاء! ألف سلامة!', breakdown: 'ol + sun = فليكن (أمر للغائب للدعاء والتمني)' }
    ],
    exceptions: [
      {
        title: 'تليين الفعل gitmek و etmek في صيغة الأمر لـ Siz',
        detail: 'لأن لاحقة Siz تبدأ بحرف صوتي (-(y)In)، يتلين الحرف t إلى d في أفعال gitmek و etmek و tatmak.',
        examples: ['git + in → gidin / gidiniz (اذهبوا)', 'yardım et + in → yardım edin (ساعدوا)', 'dikkat et + in → dikkat edin (انتبهوا)']
      }
    ],
    examTipsAr: [
      'أغلب عبارات التحية والدعاء في التركية هي أصلاً أمر للغائب بـ -sIn: Kolay gelsin (يعطيك العافية)، Afiyet olsun (بالهناء)، Geçmiş olsun (ألف سلامة).',
      'انتبه لتكوين النهي لـ Siz: الجذر + ma/me + y (حرف حماية!) + ın/in → Gelmeyin, Yapmayın.'
    ],
    quiz: [
      {
        id: 'q-u3-10-1',
        lessonId: 'u3-imperative',
        unitId: 3,
        type: 'mcq',
        promptAr: 'ما الصيغة الصحيحة لـ "لا تنتظروا" (Siz + beklemek)؟',
        options: ['Bekleyin', 'Beklemeyin', 'Beklemayın', 'Beklemin'],
        answer: 'Beklemeyin',
        explanationAr: 'الجذر bekle + نفي me + حرف حماية y + لاحقة Siz وهي in → Beklemeyin.'
      },
      {
        id: 'q-u3-10-2',
        lessonId: 'u3-imperative',
        unitId: 3,
        type: 'mcq',
        promptAr: 'ما الصيغة الصحيحة لـ "انتبهوا من فضلكم" (Siz + dikkat etmek)؟',
        options: ['Dikkat etin', 'Dikkat edin', 'Dikkat edın', 'Dikkat etsin'],
        answer: 'Dikkat edin',
        explanationAr: 'الفعل etmek يلين حرفه t إلى d قبل اللاحقة الصوتية -in فيصبح edin.'
      },
      {
        id: 'q-u3-10-3',
        lessonId: 'u3-imperative',
        unitId: 3,
        type: 'mcq',
        promptAr: 'أكمل السؤال: "Mehmet de bizimle ______ mi?" (هل يأتي محمد معنا أيضاً؟)',
        options: ['gel', 'gelin', 'gelsin', 'geliyor'],
        answer: 'gelsin',
        explanationAr: 'للطلب أو السؤال عن الغائب (O) في صيغة الأمر نستخدم -sIn → gelsin mi?.'
      },
      {
        id: 'q-u3-10-4',
        lessonId: 'u3-imperative',
        unitId: 3,
        type: 'fill',
        promptAr: 'اكتب صيغة الأمر لـ Siz من الفعل okumak (اقرؤوا):',
        promptTr: 'Siz: ____!',
        answer: 'okuyun',
        explanationAr: 'الجذر oku ينتهي بصوتي u، فنضع حرف الحماية y ثم -un → okuyun.'
      }
    ]
  },

  // =========================================================
  // LESSON 11: Present Continuous (Şimdiki Zaman)
  // =========================================================
  {
    id: 'u3-present',
    unitId: 3,
    order: 11,
    titleAr: 'الزمن الحاضر المستمر (Şimdiki Zaman)',
    titleTr: 'Şimdiki Zaman (-(I)yor)',
    summaryAr: 'أهم زمن في مستوى A1: الاستخدامات، قواعد التضييق الصوتي، الأفعال الأربعة التي تلين، والتصريف الكامل في الإثبات والنفي والسؤال.',
    keywords: ['حاضر', 'مضارع', 'مستمر', 'şimdiki zaman', 'yor', 'gidiyor', 'yiyor', 'diyor', 'daralma', 'تضييق'],
    conceptAr: [
      'يُستخدم الزمن الحاضر المستمر (-(I)yor) لثلاثة أغراض في التركية: 1) حدث يقع الآن في هذه اللحظة (Şimdi kahve içiyorum)، 2) عادات وروتين يومي متكرر (Her gün erken kalkıyorum)، 3) خطط قريبة مؤكدة في المستقبل القريب (Yarın İzmir\'e gidiyorum).',
      'اللاحقة -yor نفسها لا تتغير أبداً (ثابتة بحرف o)! ولكن الحرف الصوتي الذي يسبقها مباشرة يتبع التوافق الرباعي (ı, i, u, ü). ولأن آخر حرف صوتي في -yor هو دائماً o، فإن لواحق الضمائر بعدها ثابتة دائماً: -um, -sun, ∅, -uz, -sunuz, -lar.',
      'هناك 3 قواعد مهمة عند وصل الجذر بـ -yor: أولاً، إذا انتهى الجذر بحرف ساكن نضيف حرفاً صوتياً رباعياً ثم yor (gel → geliyor). ثانياً، إذا انتهى الجذر بـ ı/i/u/ü نضيف yor مباشرة (oku → okuyor, uyu → uyuyor). ثالثاً، إذا انتهى الجذر بـ a أو e يحدث "تضييق صوتي" (Ünlü Daralması): نحذف a/e ونختار الحرف الرباعي المناسب للحرف الصوتي الذي قبله! (bekle → bekliyor, anla → anlıyor, oyna → oynuyor, özle → özlüyor).',
      'في النفي تتحول أداة النفي -mA دائماً بالتضييق الصوتي إلى -mı/-mi/-mu/-mü قبل -yor: gelmiyorum (لا آتي), okumuyorsun (لا تقرأ), görmüyor (لا يرى).'
    ],
    formulas: [
      {
        labelAr: 'الإثبات في الزمن الحاضر',
        parts: [
          { text: 'جذر الفعل', role: 'stem' },
          { text: ' + ', role: 'operator' },
          { text: 'ı / i / u / ü', role: 'harmony' },
          { text: ' + ', role: 'operator' },
          { text: 'yor', role: 'change' },
          { text: ' + ', role: 'operator' },
          { text: 'um / sun / ∅ / uz / sunuz / lar', role: 'buffer' }
        ],
        exampleTr: 'gel + i + yor + um → geliyorum | bekle → bekliyor | oyna → oynuyor',
        exampleAr: 'أنا قادم | هو ينتظر | هو يلعب'
      },
      {
        labelAr: 'النفي في الزمن الحاضر (تضييق إجباري للاحقة النفي)',
        parts: [
          { text: 'جذر الفعل', role: 'stem' },
          { text: ' + ', role: 'operator' },
          { text: 'mı / mi / mu / mü', role: 'change' },
          { text: ' + ', role: 'operator' },
          { text: 'yor + ضمير', role: 'harmony' }
        ],
        exampleTr: 'gelmiyorum | yapmıyorsun | okumuyor | görmüyoruz',
        exampleAr: 'لا آتي | لا تفعل | لا يقرأ | لا نرى'
      }
    ],
    tables: [
      {
        title: 'جدول التصريف الكامل لـ Şimdiki Zaman (مثال: çalışmak)',
        headers: ['الضمير', 'الإثبات', 'النفي', 'السؤال المثبت', 'السؤال المنفي'],
        rows: [
          ['Ben', 'çalışıyorum', 'çalışmıyorum', 'çalışıyor muyum?', 'çalışmıyor muyum?'],
          ['Sen', 'çalışıyorsun', 'çalışmıyorsun', 'çalışıyor musun?', 'çalışmıyor musun?'],
          ['O', 'çalışıyor', 'çalışmıyor', 'çalışıyor mu?', 'çalışmıyor mu?'],
          ['Biz', 'çalışıyoruz', 'çalışmıyoruz', 'çalışıyor muyuz?', 'çalışmıyor muyuz?'],
          ['Siz', 'çalışıyorsunuz', 'çalışmıyorsunuz', 'çalışıyor musunuz?', 'çalışmıyor musunuz?'],
          ['Onlar', 'çalışıyorlar', 'çalışmıyorlar', 'çalışıyorlar mı?', 'çalışmıyorlar mı?']
        ]
      },
      {
        title: 'أهم أمثلة التضييق الصوتي (Ünlü Daralması) في مستوى A1',
        headers: ['الفعل', 'الجذر', 'المضارع الصحيح', 'السبب'],
        rows: [
          ['beklemek (ينتظر)', 'bekle', 'bekliyor', 'حذف e + الحرف السابق e → i'],
          ['anlamak (يفهم)', 'anla', 'anlıyor', 'حذف a + الحرف السابق a → ı'],
          ['oynamak (يلعب)', 'oyna', 'oynuyor', 'حذف a + الحرف السابق o → u'],
          ['söylemek (يقول)', 'söyle', 'söylüyor', 'حذف e + الحرف السابق ö → ü'],
          ['özlemek (يشتاق)', 'özle', 'özlüyor', 'حذف e + الحرف السابق ö → ü'],
          ['başlamak (يبدأ)', 'başla', 'başlıyor', 'حذف a + الحرف السابق a → ı'],
          ['istemek (يريد)', 'iste', 'istiyor', 'حذف e + الحرف السابق i → i'],
          ['yemek (يأكل)', 'ye', 'yiyor', 'حالة خاصة (تضييق e → i)'],
          ['demek (يقول)', 'de', 'diyor', 'حالة خاصة (تضييق e → i)']
        ]
      }
    ],
    examples: [
      { tr: 'Her sabah saat yedide kalkıyorum.', ar: 'أستيقظ كل صباح في الساعة السابعة.', breakdown: 'kalk + ı + yor + um (روتين يومي)' },
      { tr: 'Şimdi ne yapıyorsun? Kitap okuyorum.', ar: 'ماذا تفعل الآن؟ أقرأ كتاباً.', breakdown: 'oku تنتهي بـ u → نضيف yor مباشرة' },
      { tr: 'Seni çok iyi anlıyorum.', ar: 'أفهمك جيداً جداً.', breakdown: 'anla → anlıyor + um (تضييق صوتي)' },
      { tr: 'Yarın akşam sinemaya gidiyoruz.', ar: 'غداً مساءً نذهب إلى السينما.', breakdown: 'git → gidiyor + uz (تليين t→d)' },
      { tr: 'Türkçe biliyor musun? Evet, biraz biliyorum.', ar: 'هل تعرف التركية؟ نعم، أعرف قليلاً.', breakdown: 'bil + i + yor + mu + sun?' }
    ],
    exceptions: [
      {
        title: 'الأفعال الأربعة فقط التي تلين فيها t إلى d في الزمن الحاضر',
        detail: 'ليست كل الأفعال المنتهية بـ t تلين! فقط هذه الأفعال الأربعة (ومركبات etmek):',
        examples: [
          'gitmek → gidiyor (يذهب)',
          'etmek → ediyor (يفعل: yardım ediyor, teşekkür ediyor)',
          'tatmak → tadıyor (يتذوق)',
          'gütmek → güdüyor (يرعى)',
          'انتبه! yatmak → yatıyor (لا يلين!) | satmak → satıyor (لا يلين!) | atmak → atıyor (لا يلين!)'
        ]
      },
      {
        title: 'السؤال مع Onlar ينتهي دائماً بـ mı (وليس mu!)',
        detail: 'لأن -lar تأتي قبل أداة السؤال وآخر حرف صوتي فيها a، نقول geliyorlar mı? ولا نقول geliyor mular?.',
        examples: ['Onlar Türkçe öğreniyorlar mı?', 'Çocuklar uyuyorlar mı?']
      }
    ],
    examTipsAr: [
      'إذا طلب الامتحان تصريف فعل ينتهي بـ a أو e مثل oynuyor أو söylüyor، انتبه للحرف الصوتي قبل الأخير لأنه يحدد هل تختار u أم ü أم ı أم i!',
      'تذكر أن yemek و demek في النفي لا يتضيقان في الجذر نفسه: yemiyorum (لا آكل)، demiyorum (لا أقول) لأن النفي mi أتى بعد الجذر مباشرة.'
    ],
    quiz: [
      {
        id: 'q-u3-11-1',
        lessonId: 'u3-present',
        unitId: 3,
        type: 'mcq',
        promptAr: 'ما التصريف الصحيح للفعل (oynamak) مع الضمير O في الزمن الحاضر؟',
        options: ['oynayor', 'oynıyor', 'oynuyor', 'oynüyor'],
        answer: 'oynuyor',
        explanationAr: 'نحذف a الأخيرة، والحرف الصوتي السابق هو o، وفي التوافق الرباعي o يأخذ u → oynuyor.'
      },
      {
        id: 'q-u3-11-2',
        lessonId: 'u3-present',
        unitId: 3,
        type: 'mcq',
        promptAr: 'ما التصريف الصحيح للنفي من الفعل (görmek) مع الضمير Ben؟',
        options: ['görmeyorum', 'görmiyorum', 'görmüyorum', 'görmuyorum'],
        answer: 'görmüyorum',
        explanationAr: 'الحرف الصوتي في gör هو ö، والتوافق الرباعي لـ ö هو ü، فتصبح أداة النفي mü → görmüyorum.'
      },
      {
        id: 'q-u3-11-3',
        lessonId: 'u3-present',
        unitId: 3,
        type: 'mcq',
        promptAr: 'أي فعل من الأفعال التالية لا يلين حرفه (t) عند إضافة -iyor؟',
        options: ['gitmek', 'yardım etmek', 'yatmak', 'tatmak'],
        answer: 'yatmak',
        explanationAr: 'الأفعال الأربعة التي تلين فقط هي gitmek, etmek, tatmak, gütmek. أما yatmak فيبقى yatıyor.'
      },
      {
        id: 'q-u3-11-4',
        lessonId: 'u3-present',
        unitId: 3,
        type: 'fill',
        promptAr: 'صرف الفعل (yemek) مع الضمير Sen في الزمن الحاضر المثبت:',
        promptTr: 'Sen elma ____.',
        answer: 'yiyorsun',
        explanationAr: 'فعل yemek يصبح yiyor في الحاضر + لاحقة Sen وهي sun → yiyorsun.'
      }
    ]
  },

  // =========================================================
  // LESSON 12: Dative -(y)A & Ablative -dAn
  // =========================================================
  {
    id: 'u3-dative-ablative',
    unitId: 3,
    order: 12,
    titleAr: 'حروف الجر: إلى -(y)A ومن -dAn (التوجه والابتعاد)',
    titleTr: 'Yönelme (-(y)A) & Ayrılma (-dAn) Durumları',
    summaryAr: 'التعبير عن الحركة والاتجاه بـ -(y)A والمصدر والابتعاد والسبب بـ -dAn، وتغيرات الضمائر الشاذة (bana / sana)، وصيغة من ... إلى ...',
    keywords: ['إلى', 'من', 'yönelme', 'ayrılma', 'dative', 'ablative', 'bana', 'sana', 'nereye', 'nereden', 'kadar'],
    conceptAr: [
      'حالة التوجه (Yönelme: -(y)A): تعني "إلى / نحو / لـ" وتأخذ شكلين بالتوافق الثنائي (-a / -e)، وإذا انتهت الكلمة بحرف صوتي نضع حرف الحماية y (-ya / -ye). كما يطبق التليين (KeTÇaP) لأن اللاحقة تبدأ بصوتي: kitap → kitaba، ağaç → ağaca، park → parka (مقطع واحد لا يلين).',
      'حالة الابتعاد (Ayrılma: -dAn): تعني "من / عن / بسبب" وتجمع بين التوافق الثنائي و Fıstıkçı Şahap فتعطي 4 أشكال: -dan, -den, -tan, -ten (evden = من البيت، sınıftan = من الفصل، işten = من العمل).',
      'شذوذ مهم جداً في الضمائر مع -(y)A: الضمير Ben يصبح Bana (لي / إليّ) وليس bene! والضمير Sen يصبح Sana (لك / إليك) وليس sene! أما باقي الضمائر فتسير بانتظام: ona, bize, size, onlara.',
      'كل فعل في اللغة التركية له حرف جر محدد يلازمه (حفظ الفعل مع حرف جره يضاعف مستواك في اللغة!). مثلاً: gitmek و bakmak و binmek و başlamak تأخذ -(y)A، بينما çıkmak و inmek و korkmak و hoşlanmak تأخذ -dAn.'
    ],
    formulas: [
      {
        labelAr: 'صيغة (من ... إلى / حتى ...)',
        parts: [
          { text: 'البداية + -dAn / -tAn', role: 'change' },
          { text: ' ... ', role: 'operator' },
          { text: 'النهاية + -(y)A', role: 'harmony' },
          { text: ' + ', role: 'operator' },
          { text: 'kadar', role: 'buffer' }
        ],
        exampleTr: 'Saat dokuzdan beşe kadar çalışıyorum. / Evden okula kadar yürüyorum.',
        exampleAr: 'أعمل من الساعة التاسعة حتى الخامسة. / أمشي من البيت حتى المدرسة.'
      }
    ],
    tables: [
      {
        title: 'تصريف الضمائر وأسماء الإشارة مع حروف الجر الثلاثة',
        headers: ['الضمير / الإشارة', 'في / عند (-dA)', 'إلى / لـ (-(y)A)', 'من (-dAn)'],
        rows: [
          ['Ben (أنا)', 'bende', 'bana (شاذ!)', 'benden'],
          ['Sen (أنت)', 'sende', 'sana (شاذ!)', 'senden'],
          ['O (هو/هي)', 'onda', 'ona', 'ondan'],
          ['Biz (نحن)', 'bizde', 'bize', 'bizden'],
          ['Siz (أنتم)', 'sizde', 'size', 'sizden'],
          ['Onlar (هم)', 'onlarda', 'onlara', 'onlardan'],
          ['Bu / Şu / O (إشارة)', 'bunda / şunda / onda', 'buna / şuna / ona', 'bundan / şundan / ondan'],
          ['أدوات السؤال', 'Nerede? / Kimde?', 'Nereye? / Kime?', 'Nereden? / Kimden?']
        ]
      },
      {
        title: 'أهم الأفعال في A1 مع حرف الجر الملازم لها',
        headers: ['أفعال تأخذ -(y)A (إلى)', 'مثال', 'أفعال تأخذ -dAn (من)', 'مثال'],
        rows: [
          ['gitmek (يذهب)', 'Okula gidiyorum.', 'çıkmak (يخرج)', 'Evden çıkıyorum.'],
          ['bakmak (ينظر)', 'Bana bak!', 'inmek (ينزل)', 'Otobüsten iniyorum.'],
          ['binmek (يركب)', 'Metroya biniyorum.', 'korkmak (يخاف)', 'Köpekten korkuyorum.'],
          ['başlamak (يبدأ)', 'Derse başlıyoruz.', 'hoşlanmak (يعجب بـ)', 'Müzikten hoşlanıyorum.'],
          ['yardım etmek (يساعد)', 'Anneme yardım ediyorum.', 'nefret etmek (يكره)', 'Yalandan nefret ediyorum.'],
          ['oturmak / geçmek (يجلس/يمر)', 'Sandalyeye otur.', 'sıkılmak (يمل من)', 'Evde oturmaktan sıkıldım.'],
          ['vermek / söylemek (يعطي/يقول)', 'Sana kitap veriyorum.', 'bahsetmek (يتحدث عن)', 'Projeden bahsediyor.']
        ]
      }
    ],
    examples: [
      { tr: 'Nereye gidiyorsun? Kütüphaneye gidiyorum.', ar: 'إلى أين تذهب؟ أذهب إلى المكتبة.', breakdown: 'kütüphane + y + e' },
      { tr: 'Nereden geliyorsun? İşten geliyorum.', ar: 'من أين أنت قادم؟ أنا قادم من العمل.', breakdown: 'iş (ş) + ten (تشديد)' },
      { tr: 'Bana bir bardak su verir misin?', ar: 'هل تعطيني كوب ماء؟', breakdown: 'ben + a → bana' },
      { tr: 'Otobüse biniyorum, sonra durakta iniyorum.', ar: 'أركب الحافلة، ثم أنزل في المحطة.', breakdown: 'binmek يأخذ -(y)A' },
      { tr: 'Pazartesiden cumaya kadar okul var.', ar: 'توجد مدرسة من الاثنين حتى الجمعة.', breakdown: '-den ... -ya kadar' }
    ],
    exceptions: [
      {
        title: 'أفعال تركية يختلف حرف جرها عن العربية!',
        detail: 'في العربية نقول "أساعد أخي" (مفعول به) أو "أركب الحافلة"، لكن في التركية هذه الأفعال تأخذ حرف جر محدد:',
        examples: [
          'Kardeşime yardım ediyorum. (يساعد = يأخذ -(y)A)',
          'Taksiye biniyorum. (يركب = يأخذ -(y)A)',
          'Karanlıktan korkuyorum. (يخاف من = يأخذ -dAn)'
        ]
      }
    ],
    examTipsAr: [
      'لا تكتب أبداً bene أو sene! الصواب دائماً bana و sana.',
      'في أسئلة املأ الفراغ في الامتحان، انظر مباشرة إلى الفعل في آخر الجملة: إذا كان gitmek/binmek/bakmak/başlamak/yardım etmek ضع -(y)A، وإذا كان çıkmak/inmek/korkmak/hoşlanmak ضع -dAn.'
    ],
    quiz: [
      {
        id: 'q-u3-12-1',
        lessonId: 'u3-dative-ablative',
        unitId: 3,
        type: 'mcq',
        promptAr: 'أكمل الجملة: "Her sabah saat sekizde ev______ çıkıyorum."',
        options: ['de', 'e', 'den', 'ten'],
        answer: 'den',
        explanationAr: 'الفعل çıkmak (يخرج) يأخذ دائماً حرف الجر من (-dAn)، وكلمة ev خفيفة بدون حرف حاد → evden.'
      },
      {
        id: 'q-u3-12-2',
        lessonId: 'u3-dative-ablative',
        unitId: 3,
        type: 'mcq',
        promptAr: 'أكمل الجملة: "Lütfen ______ yardım et." (من فضلك ساعدني)',
        options: ['beni', 'bene', 'bana', 'benden'],
        answer: 'bana',
        explanationAr: 'الفعل yardım etmek يأخذ -(y)A، والضمير Ben مع -(y)A يتحول شاذّاً إلى bana.'
      },
      {
        id: 'q-u3-12-3',
        lessonId: 'u3-dative-ablative',
        unitId: 3,
        type: 'mcq',
        promptAr: 'أكمل الجملة: "Çocuklar park______ oynuyor, sonra kütüphane______ gidiyorlar."',
        options: ['da / ye', 'ta / ye', 'ta / e', 'da / ya'],
        answer: 'ta / ye',
        explanationAr: 'park تنتهي بـ k (تشديد) → parkta، و kütüphane تنتهي بصوتي خفيف e (حماية y) → kütüphaneye.'
      },
      {
        id: 'q-u3-12-4',
        lessonId: 'u3-dative-ablative',
        unitId: 3,
        type: 'mcq',
        promptAr: 'أكمل الجملة: "Kardeşim köpek______ çok korkuyor."',
        options: ['i', 'e', 'ten', 'den'],
        answer: 'ten',
        explanationAr: 'الفعل korkmak يأخذ -dAn، وكلمة köpek تنتهي بـ k (Fıstıkçı Şahap) فتتشدد إلى -ten → köpekten.'
      }
    ]
  },

  // =========================================================
  // LESSON 13: Accusative Case -(y)I
  // =========================================================
  {
    id: 'u3-accusative',
    unitId: 3,
    order: 13,
    titleAr: 'حالة المفعول به المحدد (Belirtme Durumu)',
    titleTr: 'Belirtme Durumu (-(y)I: Accusative)',
    summaryAr: 'متى نضيف لاحقة -(y)I ومتى نترك المفعول به بدون لاحقة؟ الحالات الخمس الإجبارية لاستخدام المفعول به المحدد.',
    keywords: ['مفعول به', 'محدد', 'belirtme', 'accusative', 'beni', 'seni', 'onu', 'kimi', 'neyi', 'kitabı'],
    conceptAr: [
      'هذه القاعدة هي الفارق الأكبر بين مستوى المبتدئ البسيط والمتحدث المتقن للتركية! في اللغة التركية لا توجد أداة تعريف مثل "الـ" أو "the". لكي نُظهر أن المفعول به "معروف ومحدد" (The book) وليس نكرة (a book)، نضيف له لاحقة المفعول به -(y)I بالتوافق الرباعي (-ı, -i, -u, -ü، ومع حرف الحماية y بعد الصوتي: -yı, -yi, -yu, -yü).',
      'قارن بين الجملتين: "Kitap okuyorum" (أقرأ كتاباً ما: غير محدد، بدون لاحقة) مقابل "Kitabı okuyorum" (أقرأ الكتاب المعين: محدد، بلاحقة -ı).',
      'أفضل طريقة لإتقان القاعدة بدون حيرة هي حفظ الحالات الخمس الإجبارية التي يجب فيها وضع -(y)I دائماً: 1) مع أسماء العلم (Ahmet\'i, İstanbul\'u)، 2) مع الضمائر (beni, seni, onu, bizi, sizi, onları)، 3) مع أسماء الإشارة (bu kitabı, şu kalemi, bunu)، 4) مع الأسماء المملوكة (kitabımı, anneni, arabasını)، 5) عندما يتحدث الطرفان عن شيء معروف بعينه (Kapıyı kapat = أغلق الباب).',
      'انتبه: بما أن اللاحقة تبدأ بحرف صوتي، تطبق قواعد التليين KeTÇaP (kitap → kitabı، yemek → yemeği) وسقوط الحرف الصوتي (şehir → şehri، resim → resmi).'
    ],
    formulas: [
      {
        labelAr: 'لاحقة المفعول به المحدد (توافق رباعي)',
        parts: [
          { text: 'الاسم المحدد (بعد التليين إن وجد)', role: 'stem' },
          { text: ' + ', role: 'operator' },
          { text: 'y (بعد صوتي) أو n (بعد ملكية الغائب)', role: 'buffer' },
          { text: ' + ', role: 'operator' },
          { text: 'ı / i / u / ü', role: 'harmony' }
        ],
        exampleTr: 'ev → evi | araba → arabayı | kitap → kitabı | arabası → arabasını',
        exampleAr: 'البيت | السيارة | الكتاب | سيارته (مفعول به)'
      }
    ],
    tables: [
      {
        title: 'الضمائر وأدوات السؤال في حالة المفعول به',
        headers: ['الضمير / الإشارة', 'حالة المفعول به', 'مثال'],
        rows: [
          ['Ben → Beni', 'إياي / ني', 'Beni duyuyor musun? (هل تسمعني؟)'],
          ['Sen → Seni', 'إياك / ك', 'Seni çok seviyorum. (أحبك جداً)'],
          ['O → Onu', 'إياه / ه', 'Onu tanımıyorum. (لا أعرفه)'],
          ['Biz → Bizi', 'إيانا / نا', 'Bizi bekliyorlar. (هم ينتظروننا)'],
          ['Siz → Sizi', 'إياكم / كم', 'Sizi arıyorum. (أتصل بحضرتكم)'],
          ['Onlar → Onları', 'إياهم / هم', 'Onları gördüm. (رأيتهم)'],
          ['Kim? → Kimi?', 'مَن؟ (مفعول)', 'Kimi bekliyorsun? (من تنتظر؟)'],
          ['Ne? → Neyi?', 'ماذا المحدد؟', 'Neyi arıyorsun? (عمَّ تبحث تحديداً؟)'],
          ['Nere? → Nereyi?', 'أي مكان؟', 'İstanbul\'da nereyi beğendin?']
        ]
      }
    ],
    examples: [
      { tr: 'Kahve içiyorum. / Kahveyi içiyorum.', ar: 'أشرب قهوة (عام). / أشرب القهوة (كوب القهوة المحدد).', breakdown: 'بدون لاحقة = نكرة | بلاحقة = معرفة' },
      { tr: 'Bu filmi çok seviyorum.', ar: 'أحب هذا الفيلم جداً.', breakdown: 'وجود bu يفرض المفعول به المحدد -i' },
      { tr: 'Pencereyi açar mısın? / Kapıyı kapat.', ar: 'هل تفتح النافذة؟ / أغلق الباب.', breakdown: 'pencere + y + i | kapı + y + ı' },
      { tr: 'İstanbul\'u çok özledim.', ar: 'اشتقت لإسطنبول جداً.', breakdown: 'اسم علم + فاصلة علوية + u' },
      { tr: 'Telefonumu bulamıyorum.', ar: 'لا أجد هاتفي.', breakdown: 'telefon + um (ملكية) + u (مفعول به)' }
    ],
    exceptions: [
      {
        title: 'لا تخلط بين لاحقة المفعول به -(y)I ولاحقة ملكية الغائب -(s)I!',
        detail: 'مع الأسماء المنتهية بحرف ساكن يتشابه الشكل (مثلاً evi قد تعني "البيت" مفعولاً به، وقد تعني "بيته"). السياق وحرف الحماية مع المنتهي بصوتي يفرقان بينهما فوراً:',
        examples: [
          'Arabayı yıkıyorum. (أغسل السيارة: حرف حماية y = مفعول به)',
          'Arabası yeni. (سيارته جديدة: حرف حماية s = ملكية الغائب)',
          'Arabasını yıkıyorum. (أغسل سيارته: s للملكية + n حماية + ı للمفعول به!)'
        ]
      }
    ],
    examTipsAr: [
      'إذا رأيت قبل الاسم كلمة bu/şu/o، أو كان اسماً لشخص/مدينة، أو به لاحقة ملكية (evim, annen)، فلا تتردد لحظة: يجب وضع لاحقة المفعول به -(y)I مع الأفعال المتعدية مثل görmek, sevmek, bilmek, tanımak, beklemek, aramak, özlemek, açmak, kapatmak.',
      'تذكر حرف الحماية n دائماً بين ملكية الغائب -(s)I ولاحقة المفعول به: annesini, evini, kitabını.'
    ],
    quiz: [
      {
        id: 'q-u3-13-1',
        lessonId: 'u3-accusative',
        unitId: 3,
        type: 'mcq',
        promptAr: 'أكمل الجملة: "Lütfen bu kapı______ kapatın."',
        options: ['ı', 'yı', 'sı', 'ya'],
        answer: 'yı',
        explanationAr: 'وجود bu يجعل الاسم محدداً، و kapı تنتهي بصوتي ı فنضيف حرف الحماية y ثم ı → kapıyı.'
      },
      {
        id: 'q-u3-13-2',
        lessonId: 'u3-accusative',
        unitId: 3,
        type: 'mcq',
        promptAr: 'أكمل الجملة: "Ben Ahmet______ çok iyi tanıyorum."',
        options: ['\'e', '\'i', '\'te', '\'ten'],
        answer: '\'i',
        explanationAr: 'الفعل tanımak (يعرف شخصاً) متعدٍ ويأخذ المفعول به المحدد، ومع اسم العلم نضع فاصلة علوية: Ahmet\'i.'
      },
      {
        id: 'q-u3-13-3',
        lessonId: 'u3-accusative',
        unitId: 3,
        type: 'mcq',
        promptAr: 'أكمل الجملة: "Kardeşim her gün ödev______ yapıyor." (أخي يفعل واجبه كل يوم)',
        options: ['i', 'ini', 'yi', 'ine'],
        answer: 'ini',
        explanationAr: 'ödev + i (ملكية الغائب: واجبه) + n (حماية بعد ملكية الغائب) + i (مفعول به) → ödevini.'
      },
      {
        id: 'q-u3-13-4',
        lessonId: 'u3-accusative',
        unitId: 3,
        type: 'mcq',
        promptAr: 'ما السؤال المناسب للإجابة "Annemi bekliyorum."؟',
        options: ['Kim bekliyorsun?', 'Kime bekliyorsun?', 'Kimi bekliyorsun?', 'Kimde bekliyorsun?'],
        answer: 'Kimi bekliyorsun?',
        explanationAr: 'الفعل beklemek يأخذ مفعولاً به محدداً، فنصرف أداة السؤال للعاقل أيضاً: Kimi?.'
      }
    ]
  },

  // =========================================================
  // LESSON 14: Days, Months, Seasons & Telling Time
  // =========================================================
  {
    id: 'u3-time-clock',
    unitId: 3,
    order: 14,
    titleAr: 'الأيام والشهور والفصول والساعة التركية بالكامل',
    titleTr: 'Günler, Aylar, Mevsimler & Saatler',
    summaryAr: 'أيام الأسبوع والشهور والفصول، وإتقان قراءة الساعة التركية في حالتي "كم الساعة الآن؟" (Saat kaç?) و"في أي ساعة؟" (Saat kaçta?).',
    keywords: ['ساعة', 'وقت', 'أيام', 'شهور', 'فصول', 'saat kaç', 'saat kaçta', 'geçiyor', 'geçe', 'var', 'kala', 'buçuk', 'çeyrek'],
    conceptAr: [
      'قراءة الساعة في اللغة التركية لها نظام عبقري ومنظم جداً، لكنها تعتمد على التفريق بين سؤالين مختلفين تماماً: الأول "Saat kaç?" (كم الساعة الآن؟) والثاني "Saat kaçta?" (في أي ساعة يحدث الفعل؟).',
      'الحالة 1 (ساعة تامة :00) والحالة 2 (النصف :30): مع Saat kaç? نقول الرقم مباشرة (Saat üç / Saat üç buçuk). ومع Saat kaçta? نضيف حرف الجر -dA/-tA (Saat üçte / Saat üç buçukta).',
      'الحالة 3 (الدقائق من 1 إلى 29: يعني "و..."): نأخذ الساعة الحالية ونضيف لها لاحقة المفعول به -(y)I! ثم الدقائق (أو çeyrek للربع)، ثم geçiyor (للسؤال Saat kaç?) أو geçe (للسؤال Saat kaçta?). مثال: 03:15 → Saat üçü çeyrek geçiyor / Üçü çeyrek geçe.',
      'الحالة 4 (الدقائق من 31 إلى 59: يعني "إلا..."): نأخذ الساعة القادمة ونضيف لها لاحقة الاتجاه -(y)A! ثم الدقائق المتبقية (أو çeyrek للربع)، ثم var (للسؤال Saat kaç?) أو kala (للسؤال Saat kaçta?). مثال: 03:45 (أربعة إلا ربع) → Saat dörde çeyrek var / Dörde çeyrek kala.'
    ],
    formulas: [
      {
        labelAr: 'دقائق "و..." (01 إلى 29 دقيقة)',
        parts: [
          { text: 'الساعة الحالية + -(y)I', role: 'harmony' },
          { text: ' + ', role: 'operator' },
          { text: 'الدقائق / çeyrek', role: 'stem' },
          { text: ' + ', role: 'operator' },
          { text: 'geçiyor (الآن) / geçe (موعد)', role: 'change' }
        ],
        exampleTr: '04:10 → Saat dördü on geçiyor. | في 04:10 → Saat dördü on geçe.',
        exampleAr: 'الساعة الرابعة وعشر دقائق. | في الساعة الرابعة وعشر دقائق.'
      },
      {
        labelAr: 'دقائق "إلا..." (31 إلى 59 دقيقة)',
        parts: [
          { text: 'الساعة القادمة + -(y)A', role: 'harmony' },
          { text: ' + ', role: 'operator' },
          { text: 'الباقي / çeyrek', role: 'stem' },
          { text: ' + ', role: 'operator' },
          { text: 'var (الآن) / kala (موعد)', role: 'change' }
        ],
        exampleTr: '04:45 → Saat beşe çeyrek var. | في 04:45 → Saat beşe çeyrek kala.',
        exampleAr: 'الساعة الخامسة إلا ربعاً. | في الساعة الخامسة إلا ربعاً.'
      }
    ],
    tables: [
      {
        title: 'ملخص حالات الساعة الأربعة (الآن مقابل الموعد)',
        headers: ['التوقيت', 'Saat kaç? (كم الساعة الآن؟)', 'Saat kaçta? (في أي ساعة؟)'],
        rows: [
          ['07:00', 'Saat yedi.', 'Saat yedide.'],
          ['07:30', 'Saat yedi buçuk.', 'Saat yedi buçukta.'],
          ['07:15', 'Saat yediyi çeyrek geçiyor.', 'Saat yediyi çeyrek geçe.'],
          ['07:20', 'Saat yediyi yirmi geçiyor.', 'Saat yediyi yirmi geçe.'],
          ['07:45', 'Saat sekize çeyrek var.', 'Saat sekize çeyrek kala.'],
          ['07:50', 'Saat sekize on var.', 'Saat sekize on kala.']
        ]
      },
      {
        title: 'أيام الأسبوع، الشهور، والفصول الأربعة',
        headers: ['أيام الأسبوع (Günler)', 'الشهور (Aylar)', 'الفصول (Mevsimler)'],
        rows: [
          ['Pazartesi (الاثنين)', 'Ocak (يناير) / Şubat (فبراير)', 'İlkbahar / Bahar (الربيع)'],
          ['Salı (الثلاثاء)', 'Mart (مارس) / Nisan (أبريل)', 'Yaz (الصيف): yazın (صيفاً)'],
          ['Çarşamba (الأربعاء)', 'Mayıs (مايو) / Haziran (يونيو)', 'Sonbahar (الخريف)'],
          ['Perşembe (الخميس)', 'Temmuz (يوليو) / Ağustos (أغسطس)', 'Kış (الشتاء): kışın (شتاءً)'],
          ['Cuma (الجمعة)', 'Eylül (سبتمبر) / Ekim (أكتوبر)', 'Hafta içi (أيام العمل)'],
          ['Cumartesi (السبت) / Pazar (الأحد)', 'Kasım (نوفمبر) / Aralık (ديسمبر)', 'Hafta sonu (عطلة نهاية الأسبوع)']
        ]
      }
    ],
    examples: [
      { tr: 'Affedersiniz, saat kaç? Saat ikiyi çeyrek geçiyor.', ar: 'عفواً، كم الساعة؟ الساعة الثانية والربع.', breakdown: 'iki + y + i (مفعول) + çeyrek geçiyor' },
      { tr: 'Ders saat kaçta başlıyor? Saat dokuza on kala başlıyor.', ar: 'في أي ساعة يبدأ الدرس؟ يبدأ في التاسعة إلا عشراً.', breakdown: 'dokuz + a (اتجاه) + on kala' },
      { tr: 'Toplantı saat üç buçukta.', ar: 'الاجتماع في الساعة الثالثة والنصف.', breakdown: 'buçuk (k) + ta' },
      { tr: 'Doğum günüm mart ayında.', ar: 'عيد ميلادي في شهر مارس.', breakdown: 'أيام الأسبوع لا تأخذ -da غالباً: Pazartesi gidiyorum' },
      { tr: 'Kışın hava soğuk oluyor, yazın sıcak oluyor.', ar: 'في الشتاء يكون الجو بارداً، وفي الصيف حاراً.', breakdown: 'kışın / yazın' }
    ],
    exceptions: [
      {
        title: 'لا تضع أبداً -da/-ta مع geçe أو kala!',
        detail: 'كلمة geçe وكلمة kala تعنيان بالفعل "في الساعة..."، فمن الخطأ الجسيم إضافة -de أو -da بعدهما.',
        examples: ['Saat üçü on geçe geldim. (صحيح)', 'Saat üçü on geçede (خطأ فادح!)']
      },
      {
        title: 'تليين الرقم dört في الساعة',
        detail: 'الساعة 4 تصبح dördü مع geçiyor/geçe و dörde مع var/kala.',
        examples: ['04:15 → Saat dördü çeyrek geçiyor', '03:45 → Saat dörde çeyrek var']
      }
    ],
    examTipsAr: [
      'جرب "محوّل الساعة التركية التفاعلي" في قسم المختبر لتختبر نفسك على أي دقيقة في اليوم مع النطق الصوتي!',
      'احفظ هذا الترابط الذهبي: (و = مفعول به I + geçiyor / geçe) و (إلا = اتجاه A + var / kala).'
    ],
    quiz: [
      {
        id: 'q-u3-14-1',
        lessonId: 'u3-time-clock',
        unitId: 3,
        type: 'mcq',
        promptAr: 'كيف نقول "الساعة 04:15 الآن" بالتركية؟',
        options: [
          'Saat dörde çeyrek geçiyor.',
          'Saat dördü çeyrek geçiyor.',
          'Saat dördü çeyrek var.',
          'Saat dört çeyrek geçiyor.'
        ],
        answer: 'Saat dördü çeyrek geçiyor.',
        explanationAr: 'مع "و" نضيف المفعول به للساعة الحالية (dört → dördü) ثم çeyrek geçiyor.'
      },
      {
        id: 'q-u3-14-2',
        lessonId: 'u3-time-clock',
        unitId: 3,
        type: 'mcq',
        promptAr: 'أكمل الجملة: "Film saat sekize yirmi ______ başlıyor." (يبدأ الفيلم في الثامنة إلا ثلثاً)',
        options: ['var', 'kala', 'geçe', 'geçiyor'],
        answer: 'kala',
        explanationAr: 'السؤال عن موعد حدث (فعل başlıyor) مع "إلا"، لذلك نستخدم kala وليس var.'
      },
      {
        id: 'q-u3-14-3',
        lessonId: 'u3-time-clock',
        unitId: 3,
        type: 'mcq',
        promptAr: 'كيف نقول "في الساعة 05:30" (Saat kaçta?)؟',
        options: ['Saat beş buçuk', 'Saat beş buçukda', 'Saat beş buçukta', 'Saat beşi buçukta'],
        answer: 'Saat beş buçukta',
        explanationAr: 'كلمة buçuk تنتهي بحرف k (Fıstıkçı Şahap) فتأخذ -ta → beş buçukta.'
      },
      {
        id: 'q-u3-14-4',
        lessonId: 'u3-time-clock',
        unitId: 3,
        type: 'mcq',
        promptAr: 'كيف نقول "الساعة 02:50 الآن"؟',
        options: ['Saat ikiyi on var.', 'Saat üçe on var.', 'Saat üçü on var.', 'Saat üçe on kala.'],
        answer: 'Saat üçe on var.',
        explanationAr: '02:50 هي "الثالثة إلا عشر دقائق": الساعة القادمة (üç) + اتجاه (e) + on var → Saat üçe on var.'
      }
    ]
  },

  // =========================================================
  // LESSON 15: Want, Like, Dislike & Need
  // =========================================================
  {
    id: 'u3-want-like',
    unitId: 3,
    order: 15,
    titleAr: 'التعبير عن الرغبة والإعجاب والحاجة (-mAk istemek / -mAyI sevmek)',
    titleTr: '-mAk İstemek, -mAyI Sevmek & Lazım / Gerek',
    summaryAr: 'كيف تقول "أريد أن..."، "أحب أن..."، "أستمتع بـ / أكره أن..."، و"أحتاج / يجب أن..." بتركيبات A1 الصحيحة.',
    keywords: ['أريد', 'أحب', 'أحتاج', 'istemek', 'sevmek', 'hoşlanmak', 'nefret etmek', 'lazım', 'gerek', 'mak', 'mayı'],
    conceptAr: [
      'للتعبير عن الرغبة في فعل شيء ("أريد أن...") نضع الفعل الأول في صيغة المصدر الكامل (-mak / -mek) ثم نصرف الفعل istemek حسب الزمن والضمير! مثل: Kahve içmek istiyorum (أريد أن أشرب قهوة). وعند النفي ننفي istemek فقط: Gitmek istemiyorum (لا أريد أن أذهب).',
      'للتعبير عن حب أو كره القيام بنشاط ("أحب القراءة / أحب السباحة") نستخدم المصدر الخفيف (-ma / -me) + حرف حماية y + المفعول به (-ı / -i) → فتصبح (-mayı / -meyi) ثم نصرف الفعل sevmek! مثال: Kitap okumayı seviyorum (أحب قراءة الكتب).',
      'مع فعلي hoşlanmak (يستمتع بـ) و nefret etmek (يكره بشدة) نستخدم المصدر الكامل + -tan / -ten → (-maktan / -mekten): Yüzmekten hoşlanıyorum (أستمتع بالسباحة)، Beklemekten nefret ediyorum (أكره الانتظار).',
      'للتعبير عن الحاجة أو اللزوم في مستوى A1 نستخدم كلمتي lazım أو gerek: مع الأشياء (Bana bir kalem lazım = أحتاج قلماً)، ومع الأفعال (Çok çalışmak lazım = يجب الدراسة كثيراً).'
    ],
    formulas: [
      {
        labelAr: 'التراكيب الأربعة الأساسية للرغبة والمشاعر والحاجة',
        parts: [
          { text: 'جذر + -mak/-mek + istemek', role: 'harmony' },
          { text: ' | ', role: 'operator' },
          { text: 'جذر + -mayı/-meyi + sevmek', role: 'change' },
          { text: ' | ', role: 'operator' },
          { text: 'جذر + -maktan/-mekten + hoşlanmak', role: 'buffer' }
        ],
        exampleTr: 'Uyumak istiyorum. | Müzik dinlemeyi seviyorum. | Yürümekten hoşlanıyorum.',
        exampleAr: 'أريد أن أنام. | أحب الاستماع للموسيقى. | أستمتع بالمشي.'
      }
    ],
    tables: [
      {
        title: 'ملخص اللاحقة المطلوبة قبل كل فعل شعوري',
        headers: ['الفعل الأساسي', 'اللاحقة على النشاط', 'مثال مثبت', 'مثال منفي'],
        rows: [
          ['istemek (يريد)', '-mak / -mek', 'Türkçe öğrenmek istiyorum.', 'Bugün çıkmak istemiyorum.'],
          ['sevmek (يحب)', '-mayı / -meyi', 'Film izlemeyi seviyorum.', 'Erken kalkmayı sevmiyorum.'],
          ['hoşlanmak (يستمتع)', '-maktan / -mekten', 'Seyahat etmekten hoşlanıyor.', 'Koşmaktan hoşlanmıyor.'],
          ['nefret etmek (يكره)', '-maktan / -mekten', 'Trafikte beklemekten nefret ediyorum.', 'غير مستخدم'],
          ['lazım / gerek (يلزم)', '-mak / -mek (أو اسم مع bana)', 'Erken yatmak lazım. / Bana para lazım.', 'Acele etmek lazım değil.']
        ]
      }
    ],
    examples: [
      { tr: 'Bir fincan Türk kahvesi içmek istiyorum.', ar: 'أريد أن أشرب فنجان قهوة تركية.', breakdown: 'iç + mek + istiyor + um' },
      { tr: 'Ne yapmak istiyorsun? Denize gitmek istiyorum.', ar: 'ماذا تريد أن تفعل؟ أريد الذهاب إلى البحر.', breakdown: 'git + mek + istiyor + um' },
      { tr: 'Yemek pişirmeyi çok seviyorum.', ar: 'أحب طبخ الطعام كثيراً.', breakdown: 'pişir + me + y + i + seviyorum' },
      { tr: 'Fotoğraf çekmekten hoşlanıyor musun?', ar: 'هل تستمتع بالتقاط الصور؟', breakdown: 'çek + mek + ten + hoşlanıyor musun?' },
      { tr: 'Bana yeni bir bilgisayar lazım.', ar: 'أحتاج إلى حاسوب جديد.', breakdown: 'bana + اسم + lazım' }
    ],
    exceptions: [
      {
        title: 'لا تقل أبداً: okumak seviyorum!',
        detail: 'هذا أكثر خطأ يقع فيه العرب لأنهم يترجمون من الإنجليزية (I like to read). الفعل sevmek يأخذ دائماً مفعولاً به، لذا يجب استخدام -mayı / -meyi (وليس -mak/-mek).',
        examples: ['Yüzmeyi seviyorum. (صحيح)', 'Yüzmek seviyorum. (خطأ!)']
      }
    ],
    examTipsAr: [
      'احفظ الثلاثية: istemek → -mak/-mek | sevmek → -mayı/-meyi | hoşlanmak/nefret etmek → -maktan/-mekten.',
      'تذكر أن الفعل istemek ينتهي بـ e، لذلك في الزمن الحاضر يتعرض للتضييق الصوتي فيصبح istiyor (وليس isteyor!).'
    ],
    quiz: [
      {
        id: 'q-u3-15-1',
        lessonId: 'u3-want-like',
        unitId: 3,
        type: 'mcq',
        promptAr: 'أكمل الجملة: "Ben kitap oku______ çok seviyorum."',
        options: ['mak', 'mayı', 'maktan', 'mek'],
        answer: 'mayı',
        explanationAr: 'الفعل sevmek يأخذ دائماً -mayı / -meyi مع الأنشطة والأفعال.'
      },
      {
        id: 'q-u3-15-2',
        lessonId: 'u3-want-like',
        unitId: 3,
        type: 'mcq',
        promptAr: 'أكمل الجملة: "Bu yaz Türkiye\'ye git______ istiyorum."',
        options: ['mek', 'meyi', 'mekten', 'mak'],
        answer: 'mek',
        explanationAr: 'الفعل istemek يأخذ المصدر الكامل -mak / -mek، وجذر git خفيف → gitmek.'
      },
      {
        id: 'q-u3-15-3',
        lessonId: 'u3-want-like',
        unitId: 3,
        type: 'mcq',
        promptAr: 'أكمل الجملة: "Kardeşim futbol oyna______ hoşlanıyor."',
        options: ['mak', 'mayı', 'maktan', 'mekten'],
        answer: 'maktan',
        explanationAr: 'الفعل hoşlanmak يأخذ حرف الجر -dAn، فمع الأفعال يأخذ -maktan / -mekten → oynamaktan.'
      },
      {
        id: 'q-u3-15-4',
        lessonId: 'u3-want-like',
        unitId: 3,
        type: 'mcq',
        promptAr: 'أكمل الجملة: "______ bir şemsiye lazım, yağmur yağıyor." (أحتاج مظلة)',
        options: ['Ben', 'Beni', 'Bana', 'Bende'],
        answer: 'Bana',
        explanationAr: 'كلمة lazım تأخذ ضمير التوجه -(y)A: Bana ... lazım (يلزمني / أحتاج).'
      }
    ]
  },

  // =========================================================
  // LESSON 16: Possessive Suffixes (İyelik Ekleri)
  // =========================================================
  {
    id: 'u4-possessive',
    unitId: 4,
    order: 16,
    titleAr: 'لواحق الملكية للضمائر الستة (İyelik Ekleri)',
    titleTr: 'İyelik Ekleri (Benim ... Onların)',
    summaryAr: 'إضافة الملكية للأسماء المنتهية بساكن أو صوتي، استثناءات كلمة su و ne، وقاعدة حرف الحماية n الإجبارية بعد ملكية الغائب.',
    keywords: ['ملكية', 'iyelik', 'benim', 'senin', 'onun', 'bizim', 'sizin', 'onların', 'suyu', 'evim', 'arabası', 'arabasında'],
    conceptAr: [
      'للتعبير عن الملكية ("بيتي، سيارتك، كتابه...") نستخدم ضمائر الملكية (Benim, Senin, Onun, Bizim, Sizin, Onların) مع إضافة "لاحقة الملكية" (İyelik Eki) في نهاية الشيء المملوك. وبسبب وجود اللاحقة، يمكننا الاستغناء عن الضمير في الكلام: Evim = بيتي.',
      'تتبع لواحق الملكية التوافق الصوتي الرباعي (ı, i, u, ü). إذا انتهت الكلمة بحرف صوتي، لا نكرر الحرف الصوتي مع Ben/Sen/Biz/Siz (فقط نضيف -m, -n, -mIz, -nIz)، أما مع الغائب Onun فنضع حرف الحماية s فتصبح -(s)I (مثلاً araba → arabası، anne → annesi).',
      'تُطبق قواعد التليين KeTÇaP وسقوط الحرف الصوتي عند إضافة لواحق الملكية لأنها تبدأ بصوتي مع الكلمات المنتهية بساكن: kitap → kitabım، çocuk → çocuğun، isim → ismim، şehir → şehrimiz.',
      'القاعدة الذهبية الأهم على الإطلاق: إذا أردت إضافة أي حرف جر (-dA, -(y)A, -dAn, -(y)I) بعد لاحقة ملكية الغائب (Onun / Onların)، يجب دائماً وضع حرف الحماية (n) قبل حرف الجر! مثال: arabası + da → arabasında (في سيارته)، evi + e → evine (إلى بيته)، annesi + i → annesini (أمه - مفعول به).'
    ],
    formulas: [
      {
        labelAr: 'تركيب الملكية + حرف جر (مع الغائب O / Onlar)',
        parts: [
          { text: 'الاسم', role: 'stem' },
          { text: ' + ', role: 'operator' },
          { text: '-(s)I (ملكية الغائب)', role: 'harmony' },
          { text: ' + ', role: 'operator' },
          { text: 'n (حماية إجبارية!)', role: 'buffer' },
          { text: ' + ', role: 'operator' },
          { text: 'da / a / dan / ı', role: 'change' }
        ],
        exampleTr: 'ev + i + n + de → evinde | oda + sı + n + dan → odasından | anne + si + n + i → annesini',
        exampleAr: 'في بيته | من غرفته | أمه (مفعول به)'
      }
    ],
    tables: [
      {
        title: 'الجدول الكامل للواحق الملكية (منتهي بساكن مقابل منتهي بصوتي)',
        headers: ['ضمير الملكية', 'منتهي بساكن (ev / okul)', 'منتهي بصوتي (araba / anne)', 'مع كلمة شاذة (su)'],
        rows: [
          ['Benim (لي)', '-(I)m → evim / okulum', '-m → arabam / annem', 'suyum'],
          ['Senin (لك)', '-(I)n → evin / okulun', '-n → araban / annen', 'suyun'],
          ['Onun (له/لها)', '-I → evi / okulu', '-sI → arabası / annesi', 'suyu (ليس susu!)'],
          ['Bizim (لنا)', '-(I)mIz → evimiz / okulumuz', '-mIz → arabamız / annemiz', 'suyumuz'],
          ['Sizin (لكم)', '-(I)nIz → eviniz / okulunuz', '-nIz → arabanız / anneniz', 'suyunuz'],
          ['Onların (لهم)', '-lArI → evleri / okulları', '-lArI → arabaları / anneleri', 'suları']
        ]
      }
    ],
    examples: [
      { tr: 'Benim adım Kerim, senin adın ne?', ar: 'اسمي كريم، ما اسمك؟', breakdown: 'ad + ım | ad + ın' },
      { tr: 'Onun arabası çok hızlı.', ar: 'سيارته سريعة جداً.', breakdown: 'araba + sı' },
      { tr: 'Arkadaşım evinde ders çalışıyor.', ar: 'صديقي يدرس في بيته.', breakdown: 'ev + i + n + de (حماية n!)' },
      { tr: 'Çocuk odasından çıkıyor.', ar: 'الطفل يخرج من غرفته.', breakdown: 'oda + sı + n + dan' },
      { tr: 'Bizim şehrimiz çok güzel.', ar: 'مدينتنا جميلة جداً.', breakdown: 'şehir → şehr + imiz (سقوط حرف صوتي)' }
    ],
    exceptions: [
      {
        title: 'الاستثناء الشهير لكلمتي su (ماء) و ne (ماذا)',
        detail: 'كلمة su تأخذ حرف الحماية y بدلاً من s في الملكية، وكلمة ne تأخذ y أيضاً:',
        examples: ['su → suyum, suyun, suyu, suyumuz, suyunuz', 'ne → neyim, neyin, neyi (مثلاً: Neyin var? = ممّ تشكو؟)']
      },
      {
        title: 'تنبيه مع Benim و Bizim',
        detail: 'جميع ضمائر الملكية تنتهي بـ n (senin, onun, sizin, onların) ما عدا Benim و Bizim فتنتهيان بحرف m!',
        examples: ['Benim kitabım (وليس Benin!)', 'Bizim evimiz (وليس Bizin!)']
      }
    ],
    examTipsAr: [
      'إذا طلب الامتحان وضع حرف جر بعد ملكية الغائب (مثل: odası + da)، لا تنسَ أبداً حرف الحماية n: odasında! وبدون حرف n تعتبر الإجابة خاطئة (odasıda خطأ).',
      'مع الجمع + الملكية (كتبي، سياراتنا)، تأتي لاحقة الجمع -lAr أولاً ثم لاحقة الملكية: kitap + lar + ım = kitaplarım، araba + lar + ımız = arabalarımız.'
    ],
    quiz: [
      {
        id: 'q-u4-16-1',
        lessonId: 'u4-possessive',
        unitId: 4,
        type: 'mcq',
        promptAr: 'ما الصيغة الصحيحة لـ "في حقيبته" (Onun çantası + -dA)؟',
        options: ['çantasıda', 'çantasında', 'çantasına', 'çantasından'],
        answer: 'çantasında',
        explanationAr: 'بعد لاحقة ملكية الغائب -sı نضع حرف الحماية n قبل حرف الجر -da → çantasında.'
      },
      {
        id: 'q-u4-16-2',
        lessonId: 'u4-possessive',
        unitId: 4,
        type: 'mcq',
        promptAr: 'ما الصيغة الصحيحة لـ "ماؤه" (Onun + su)؟',
        options: ['susu', 'suyu', 'sunu', 'su'],
        answer: 'suyu',
        explanationAr: 'كلمة su استثناء وتأخذ حرف الحماية y مع الملكية: suyu.'
      },
      {
        id: 'q-u4-16-3',
        lessonId: 'u4-possessive',
        unitId: 4,
        type: 'mcq',
        promptAr: 'أكمل الجملة: "Sizin ______ çok büyük." (بيتكم كبير جداً)',
        options: ['evim', 'evin', 'eviniz', 'evimiz'],
        answer: 'eviniz',
        explanationAr: 'الضمير Sizin يأخذ اللاحقة -(I)nIz، وكلمة ev خفيفة → eviniz.'
      },
      {
        id: 'q-u4-16-4',
        lessonId: 'u4-possessive',
        unitId: 4,
        type: 'fill',
        promptAr: 'اكتب كلمة "كتابي" (Benim + kitap):',
        promptTr: 'Benim ____',
        answer: 'kitabım',
        explanationAr: 'kitap يلين حرفه الأخير p إلى b قبل اللاحقة الصوتية -ım → kitabım.'
      }
    ]
  },

  // =========================================================
  // LESSON 17: Noun Compounds (İsim Tamlamaları) & kendi
  // =========================================================
  {
    id: 'u4-compounds',
    unitId: 4,
    order: 17,
    titleAr: 'المضاف والمضاف إليه (İsim Tamlamaları) وضمير kendi',
    titleTr: 'Belirtili, Belirtisiz & Zincirleme Tamlamalar',
    summaryAr: 'بناء الإضافة المعرفة والنكرة والمتسلسلة في التركية، السؤال بـ Kimin?، واستخدام الضمير المنعكس kendi (نفسي).',
    keywords: ['إضافة', 'مضاف', 'مضاف إليه', 'tamlama', 'belirtili', 'belirtisiz', 'zincirleme', 'kimin', 'kendi', 'تعبير'],
    conceptAr: [
      'تركيب المضاف والمضاف إليه في اللغة التركية معكوس الترتيب مقارنة بالعربية: المالك/المضاف إليه يأتي أولاً، والشيء المملوك/المضاف يأتي ثانياً! وتوجد 3 أنواع أساسية تغطي كل تراكيب اللغة.',
      'أولاً: الإضافة المعرفة (Belirtili İsim Tamlaması) لشيء محدد بعينه ("باب البيت"). نضيف للاسم الأول لاحقة المضاف إليه -(n)In (توافق رباعي، وحرف حماية n بعد الصوتي)، ونضيف للاسم الثاني لاحقة ملكية الغائب -(s)I. مثال: evin kapısı (باب البيت)، arabanın rengi (لون السيارة)، Ahmet\'in telefonu (هاتف أحمد).',
      'ثانياً: الإضافة النكرة / التصنيفية (Belirtisiz İsim Tamlaması) للتعبير عن نوع أو فئة ("قهوة تركية، كتاب درس، محطة أوتوبيس"). الاسم الأول يظل مجرداً بدون أي لاحقة، والاسم الثاني فقط يأخذ -(s)I! مثال: Türk kahvesi، ders kitabı، otobüs durağı، cep telefonu، güneş gözlüğü.',
      'ثالثاً: الإضافة المتسلسلة (Zincirleme İsim Tamlaması) عندما تتكون من 3 أسماء أو أكثر: "مفتاح سيارة أحمد" → Ahmet\'in arabasının anahtarı (لاحظ تداخل -(s)I ثم -nın ثم -(s)I!).',
      'ضمير التأكيد والانعكاس kendi (نفسي/بنفسي) يأخذ لواحق الملكية: kendim (نفسي), kendin (نفسك), kendi/kendisi (نفسه), kendimiz (أنفسنا), kendiniz (أنفسكم), kendileri (أنفسهم).'
    ],
    formulas: [
      {
        labelAr: 'الإضافة المعرفة (Belirtili) مقابل النكرة (Belirtisiz)',
        parts: [
          { text: 'المعرفة: الاسم1 + -(n)In', role: 'change' },
          { text: ' + ', role: 'operator' },
          { text: 'الاسم2 + -(s)I', role: 'harmony' },
          { text: '  |  ', role: 'operator' },
          { text: 'النكرة: الاسم1 (مجرد)', role: 'stem' },
          { text: ' + ', role: 'operator' },
          { text: 'الاسم2 + -(s)I', role: 'harmony' }
        ],
        exampleTr: 'evin kapısı (باب البيت المحدد) | ev kapısı (باب منزل - نوع)',
        exampleAr: 'معرفة (الاثنان يأخذان لاحقة) | نكرة (الثاني فقط يأخذ لاحقة)'
      }
    ],
    tables: [
      {
        title: 'أمثلة شاملة لأنواع الإضافة الثلاثة في الحياة اليومية',
        headers: ['نوع الإضافة', 'مثال تركي', 'التحليل', 'المعنى'],
        rows: [
          ['معرفة (Belirtili)', 'odanın penceresi', 'oda+nın + pencere+si', 'نافذة الغرفة'],
          ['معرفة (Belirtili)', 'öğretmenin masası', 'öğretmen+in + masa+sı', 'طاولة المعلم'],
          ['معرفة (Belirtili)', 'suyun tadı', 'su+yun (استثناء y!) + tat→tadı', 'طعم الماء'],
          ['نكرة (Belirtisiz)', 'Türkçe öğretmeni', 'Türkçe + öğretmen+i', 'معلم لغة تركية'],
          ['نكرة (Belirtisiz)', 'doğum günü', 'doğum + gün+ü', 'عيد ميلاد'],
          ['نكرة (Belirtisiz)', 'otobüs bileti', 'otobüs + bilet+i', 'تذكرة حافلة'],
          ['نكرة (Belirtisiz)', 'yatak odası', 'yatak + oda+sı', 'غرفة نوم'],
          ['متسلسلة (Zincirleme)', 'okul müdürünün odası', 'okul müdür+ü+nün + oda+sı', 'غرفة مدير المدرسة'],
          ['متسلسلة (Zincirleme)', 'annemin çantasının rengi', 'anne+m+in + çanta+sı+nın + renk→rengi', 'لون حقيبة أمي']
        ]
      }
    ],
    examples: [
      { tr: 'Bu kimin arabası? Bu müdürün arabası.', ar: 'سيارة من هذه؟ هذه سيارة المدير.', breakdown: 'kim + in = لمن؟' },
      { tr: 'Otobüs durağında seni bekliyorum.', ar: 'أنتظرك في محطة الحافلة.', breakdown: 'otobüs durağı + n + da (حماية n!)' },
      { tr: 'Ben bu yemeği kendim yaptım.', ar: 'أنا أعددت هذا الطعام بنفسي.', breakdown: 'kendi + m = بنفسي' },
      { tr: 'Kendi evimde oturuyorum.', ar: 'أسكن في بيتي الخاص.', breakdown: 'kendi + اسم مملوك' },
      { tr: 'Bugün kendimi çok iyi hissediyorum.', ar: 'اليوم أشعر أنني بخير جداً.', breakdown: 'kendi + m + i (نفسي - مفعول به)' }
    ],
    exceptions: [
      {
        title: 'إضافة حرف جر إلى الإضافة النكرة (Belirtisiz)',
        detail: 'لأن الاسم الثاني ينتهي بلاحقة الغائب -(s)I، عند إضافة أي حرف جر في نهاية التركيب يجب وضع حرف الحماية n!',
        examples: ['yatak odası + da → yatak odasında (في غرفة النوم)', 'Türk kahvesi + i → Türk kahvesini seviyorum (أحب القهوة التركية)']
      },
      {
        title: 'الصفة تدخل قبل التركيب كله في الإضافة النكرة!',
        detail: 'في الإضافة النكرة (مثل ders kitabı) لا نفصل بين الكلمتين بصفة، بل نضع الصفة قبلهما معاً: yeni ders kitabı (كتاب درس جديد). أما في المعرفة فتدخل الصفة قبل الاسم الموصوف: evin büyük kapısı.',
        examples: ['sıcak Türk kahvesi (صحيح)', 'Türk sıcak kahvesi (خطأ!)']
      }
    ],
    examTipsAr: [
      'أداة السؤال عن المالك هي دائماً Kimin? (لمن؟): Bu kimin kalemi? (قلم من هذا؟).',
      'تذكر أن أسماء الشوارع والمطاعم واللغات والمهن والمحلات في التركية غالباً إضافة نكرة: Taksim Meydanı، İstiklal Caddesi، Türkçe kursu، çiçek bahçesi.'
    ],
    quiz: [
      {
        id: 'q-u4-17-1',
        lessonId: 'u4-compounds',
        unitId: 4,
        type: 'mcq',
        promptAr: 'أكمل الإضافة المعرفة: "Araba______ anahtar______ masada." (مفتاح السيارة على الطاولة)',
        options: ['nın / ı', 'ın / ı', 'nın / sı', 'si / ın'],
        answer: 'nın / ı',
        explanationAr: 'araba تنتهي بصوتي a فتأخذ -nın، و anahtar تنتهي بساكن فتأخذ -ı → arabanın anahtarı.'
      },
      {
        id: 'q-u4-17-2',
        lessonId: 'u4-compounds',
        unitId: 4,
        type: 'mcq',
        promptAr: 'أكمل الجملة: "Annem oturma oda______ televizyon izliyor." (أمي تشاهد التلفاز في غرفة الجلوس)',
        options: ['sıda', 'sında', 'da', 'yında'],
        answer: 'sında',
        explanationAr: 'oturma odası إضافة نكرة تنتهي بـ -sı، وعند إضافة حرف الجر -da نضع حرف الحماية n → oturma odasında.'
      },
      {
        id: 'q-u4-17-3',
        lessonId: 'u4-compounds',
        unitId: 4,
        type: 'mcq',
        promptAr: 'اختر التركيب الصحيح لـ "كوب ماء بارد" (إضافة نكرة مع صفة):',
        options: ['su soğuk bardağı', 'soğuk su bardağı', 'suyun soğuk bardak', 'soğuk su bardak'],
        answer: 'soğuk su bardağı',
        explanationAr: 'في الإضافة النكرة تأتي الصفة قبل التركيب كله، ويأخذ الاسم الثاني -(s)I مع التليين k→ğ → soğuk su bardağı.'
      },
      {
        id: 'q-u4-17-4',
        lessonId: 'u4-compounds',
        unitId: 4,
        type: 'mcq',
        promptAr: 'أكمل الجملة: "Bu fotoğrafı ______ çektim." (التقطت هذه الصورة بنفسي)',
        options: ['kendim', 'kendin', 'kendisi', 'kendimiz'],
        answer: 'kendim',
        explanationAr: 'الفعل çektim للضمير Ben، فنصرف kendi معه → kendim.'
      }
    ]
  },

  // =========================================================
  // LESSON 18: Spatial Prepositions (Yer-Yön İsimleri)
  // =========================================================
  {
    id: 'u4-spatial',
    unitId: 4,
    order: 18,
    titleAr: 'الظروف المكانية والجهات (فوق، تحت، أمام، بجانب، بين...)',
    titleTr: 'Yer-Yön İsimleri (Üstünde, Altında, Yanında...)',
    summaryAr: 'كيفية وصف موقع الأشياء والأماكن والاتجاهات بدقة باستخدام تركيب الإضافة المكانية مع حروف الجر الثلاثة (-da / -a / -dan).',
    keywords: ['جهات', 'مكان', 'فوق', 'تحت', 'أمام', 'خلف', 'بجانب', 'بين', 'üstünde', 'altında', 'içinde', 'önünde', 'arkasında', 'yanında', 'karşısında', 'arasında'],
    conceptAr: [
      'في اللغة التركية لا توجد كلمات منفصلة مثل "under / on / behind" توضع قبل الاسم، بل تُعامل الكلمات المكانية كأسماء (أعلى، أسفل، داخل، أمام، خلف، جانب) وتُبنى بقاعدة الإضافة المعرفة التي درستها للتو!',
      'المعادلة ثابتة لكل الجهات: [الاسم المرجعي + -(n)In] + [كلمة الجهة + -(s)I] + [حرف الحماية n] + [حرف الجر المطلوب: -dA للتواجد، -(y)A للتوجه، -dAn للابتعاد].',
      'مثال تطبيقي واحد يشرح الكل: كلمة üst (أعلى/فوق). "فوق الطاولة" = masanın üstünde (ثابت في المكان)، "إلى فوق الطاولة" = masanın üstüne (حركة نحو الأعلى: ضَع الكتاب فوق الطاولة)، "من فوق الطاولة" = masanın üstünden (حركة أخذ من الأعلى).'
    ],
    formulas: [
      {
        labelAr: 'معادلة الظروف المكانية الذهبية',
        parts: [
          { text: 'المرجع + -(n)In', role: 'stem' },
          { text: ' + ', role: 'operator' },
          { text: 'الجهة + -(s)I', role: 'harmony' },
          { text: ' + ', role: 'operator' },
          { text: 'n', role: 'buffer' },
          { text: ' + ', role: 'operator' },
          { text: 'da / a / dan', role: 'change' }
        ],
        exampleTr: 'Masanın altında (تحت الطاولة) | Masanın altına (إلى تحت) | Masanın altından (من تحت)',
        exampleAr: 'حرف الجر في الآخر يحدده الفعل (تواجد أم حركة)'
      }
    ],
    tables: [
      {
        title: 'القاموس الشامل لجميع الظروف المكانية في مستوى A1',
        headers: ['الجذر', 'المعنى', 'في المكان (-dA)', 'إلى المكان (-A)', 'مثال كامل'],
        rows: [
          ['üst / üzeri', 'فوق / على', 'üstünde / üzerinde', 'üstüne', 'Kitap masanın üstünde.'],
          ['alt', 'تحت / أسفل', 'altında', 'altına', 'Kedi yatağın altında uyuyor.'],
          ['iç', 'داخل', 'içinde', 'içine', 'Kalem çantanın içinde.'],
          ['dış', 'خارج', 'dışında', 'dışına', 'Şehrin dışında yaşıyoruz.'],
          ['ön', 'أمام', 'önünde', 'önüne', 'Okulun önünde buluşalım.'],
          ['arka', 'خلف / وراء', 'arkasında', 'arkasına', 'Evin arkasında bahçe var.'],
          ['yan', 'بجانب / بجوار', 'yanında', 'yanına', 'Bankanın yanında eczane var.'],
          ['karşı', 'مقابل / قصاد', 'karşısında', 'karşısına', 'Hastane parkın karşısında.'],
          ['ara', 'بين (شيئين)', 'arasında', 'arasına', 'Okul, banka ile postane arasında.'],
          ['orta', 'وسط / منتصف', 'ortasında', 'ortasına', 'Odanın ortasında halı var.'],
          ['sağ / sol', 'يمين / يسار', 'sağında / solunda', 'sağına / soluna', 'Kafenin sağında market var.'],
          ['etraf', 'حول', 'etrafında', 'etrafına', 'Masanın etrafında oturuyoruz.'],
          ['köşe', 'زاوية / ناصية', 'köşesinde', 'köşesine', 'Sokağın köşesinde duruyor.']
        ]
      }
    ],
    examples: [
      { tr: 'Anahtarlar masanın üstünde duruyor.', ar: 'المفاتيح موضوعة فوق الطاولة.', breakdown: 'masa+nın + üst+ü+n+de' },
      { tr: 'Lütfen çantanı masanın altına koy.', ar: 'من فضلك ضع حقيبتك تحت الطاولة.', breakdown: 'الفعل koymak (يضع) يأخذ اتجاه -a → altına' },
      { tr: 'Kedi kutunun içinden çıktı.', ar: 'خرجت القطة من داخل الصندوق.', breakdown: 'الفعل çıkmak يأخذ -dan → içinden' },
      { tr: 'Benim yanımda oturabilirsin.', ar: 'يمكنك الجلوس بجانبي.', breakdown: 'مع الضمائر: benim yanımda, senin yanında' },
      { tr: 'Eczane, fırın ile bankanın arasında.', ar: 'الصيدلية بين المخبز والبنك.', breakdown: 'ara + sı + n + da' }
    ],
    exceptions: [
      {
        title: 'استخدام الجهات مع الضمائر (بجانبي، أمامك، خلفي)',
        detail: 'مع ضمائر المتكلم والمخاطب تتغير لاحقة الملكية على كلمة الجهة لتطابق الضمير، وفي هذه الحالة لا نضع حرف حماية n (لأن n تخص الغائب فقط!):',
        examples: [
          'Benim yanımda (بجانبي: لاحظ: yan + ım + da بدون n!)',
          'Senin önünde (أمامك: ön + ün + de)',
          'Bizim arkamızda (خلفنا: arka + mız + da)',
          'Onun yanında (بجانبه: هنا فقط نضع n!)'
        ]
      }
    ],
    examTipsAr: [
      'أهم فخ في الامتحان هو اختيار آخر حرف جر على الجهة: مع var/yok/durmak/oturmak اختر -da (üstünde)، مع koymak/girmek اختر -a (üstüne/içine)، ومع almak/çıkmak اختر -dan (üstünden/içinden).',
      'مع كلمة arasında نستخدم دائماً شيئين مربوطين بـ ile أو ve، أو اسماً جمعاً مثل: ağaçların arasında (بين الأشجار).'
    ],
    quiz: [
      {
        id: 'q-u4-18-1',
        lessonId: 'u4-spatial',
        unitId: 4,
        type: 'mcq',
        promptAr: 'أكمل الجملة: "Kedi sandalyenin ______ uyuyor." (القطة تنام تحت الكرسي)',
        options: ['altına', 'altında', 'altından', 'altı'],
        answer: 'altında',
        explanationAr: 'الفعل uyumak يدل على الثبات في المكان، فنختار -da → altında.'
      },
      {
        id: 'q-u4-18-2',
        lessonId: 'u4-spatial',
        unitId: 4,
        type: 'mcq',
        promptAr: 'أكمل الجملة: "Lütfen süt şişesini dolabın ______ koy." (ضع زجاجة الحليب داخل الثلاجة)',
        options: ['içinde', 'içinden', 'içine', 'içi'],
        answer: 'içine',
        explanationAr: 'الفعل koymak (يضع) يعبر عن حركة إلى مكان، فيأخذ لاحقة الاتجاه -e → içine.'
      },
      {
        id: 'q-u4-18-3',
        lessonId: 'u4-spatial',
        unitId: 4,
        type: 'mcq',
        promptAr: 'أكمل الجملة: "Postane, hastane ile okulun ______." (البريد بين المستشفى والمدرسة)',
        options: ['karşısında', 'üstünde', 'arasında', 'içinde'],
        answer: 'arasında',
        explanationAr: 'للتعبير عن موقع بين مكانين نستخدم arasında.'
      },
      {
        id: 'q-u4-18-4',
        lessonId: 'u4-spatial',
        unitId: 4,
        type: 'mcq',
        promptAr: 'ما الصيغة الصحيحة لـ "أمامي" (Benim + ön + في)؟',
        options: ['Benim önünde', 'Benim önümde', 'Benim önümnde', 'Benim önüme'],
        answer: 'Benim önümde',
        explanationAr: 'مع الضمير Benim نضيف -üm للملكية ثم -de مباشرة بدون حرف n → önümde.'
      }
    ]
  },

  // =========================================================
  // LESSON 19: Derivational Suffixes (-lI, -sIz, -lIk, -CI, -CA)
  // =========================================================
  {
    id: 'u4-suffixes',
    unitId: 4,
    order: 19,
    titleAr: 'لواحق الاشتقاق: الصفات والمهن واللغات (-lI, -sIz, -lIk, -CI, -CA)',
    titleTr: 'Yapım Ekleri (-lI, -sIz, -lIk, -CI, -CA)',
    summaryAr: 'كيف تشتق مئات الكلمات الجديدة بنفسك: الصفات الإيجابية والسلبية، الجنسيات، المهن، الأدوات، وأسماء اللغات.',
    keywords: ['اشتقاق', 'لواحق', 'جنسيات', 'مهن', 'لغات', 'lı', 'sız', 'lık', 'cı', 'ça', 'türkçe', 'şekerli', 'şekersiz', 'kitapçı'],
    conceptAr: [
      'أجمل ما في اللغة التركية هو نظام اشتقاق الكلمات (Yapım Ekleri): بـ 5 لواحق فقط في مستوى A1 يمكنك مضاعفة حصيلتك اللغوية فورياً وفهم عشرات الكلمات الجديدة دون فتح القاموس!',
      '1) اللاحقة -lI (-lı, -li, -lu, -lü: توافق رباعي): تعني "ذو / يحتوي على / من أهل..." وتُستخدم للصفات والمأكولات والجنسيات! مثال: şekerli (بسكر)، sütlü (بحليب)، evli (متزوج)، Mısırlı (مصري)، İstanbullu (إسطنبولي). للسؤال عن الجنسية/الأصل نسأل: Nerelisiniz? (من أين أنت؟).',
      '2) اللاحقة -sIz (-sız, -siz, -suz, -süz: توافق رباعي): عكس -lI تماماً وتعني "بدون / خالٍ من": şekersiz (بدون سكر)، tuzsuz (بدون ملح)، işsiz (عاطل عن العمل)، mutsuz (حزين).',
      '3) اللاحقة -lIk (-lık, -lik, -luk, -lük: توافق رباعي): تصنع أسماء الأدوات والحاويات والأسماء المعنوية والمدة/السعة: gözlük (نظارة)، tuzluk (مملحة)، kitaplık (مكتبة كتب)، mutluluk (سعادة)، öğretmenlik (مهنة التدريس)، iki kişilik oda (غرفة لشخصين).',
      '4) اللاحقة -CI (-cı/-ci/-cu/-cü أو -çı/-çi/-çu/-çü مع Fıstıkçı Şahap): تصنع أسماء المهن والأشخاص المرتبطين بشيء: kitapçı (بائع كتب)، sütçü (بائع حليب)، gazeteci (صحفي)، futbolcu (لاعب كرة)، öğrenci (طالب).',
      '5) اللاحقة -CA (-ca/-ce أو -ça/-çe مع Fıstıkçı Şahap): تصنع أسماء اللغات من أسماء الشعوب: Türk → Türkçe (التركية)، Arap → Arapça (العربية)، İngiliz → İngilizce (الإنجليزية)، Alman → Almanca (الألمانية).'
    ],
    formulas: [
      {
        labelAr: 'خريطة اللواحق الخمس وتوافقها الصوتي',
        parts: [
          { text: '-lI / -sIz / -lIk (رباعي)', role: 'harmony' },
          { text: '  |  ', role: 'operator' },
          { text: '-CI (رباعي + تشديد Fıstıkçı)', role: 'change' },
          { text: '  |  ', role: 'operator' },
          { text: '-CA (ثنائي + تشديد Fıstıkçı)', role: 'buffer' }
        ],
        exampleTr: 'tuzlu / tuzsuz / tuzluk | simitçi | Türkçe / Arapça',
        exampleAr: 'مالح / بدون ملح / مملحة | بائع سميط | التركية / العربية'
      }
    ],
    tables: [
      {
        title: 'جدول الدول والجنسيات واللغات (مهم جداً في A1)',
        headers: ['الدولة (Ülke)', 'الجنسية (-lI / الشعب)', 'اللغة (-CA)'],
        rows: [
          ['Mısır (مصر)', 'Mısırlı / Arap', 'Arapça (العربية)'],
          ['Türkiye (تركيا)', 'Türk / Türkiyeli', 'Türkçe (التركية)'],
          ['İngiltere (إنجلترا)', 'İngiliz', 'İngilizce (الإنجليزية)'],
          ['Almanya (ألمانيا)', 'Alman', 'Almanca (الألمانية)'],
          ['Fransa (فرنسا)', 'Fransız', 'Fransızca (الفرنسية)'],
          ['İspanya (إسبانيا)', 'İspanyol', 'İspanyolca (الإسبانية)'],
          ['Rusya (روسيا)', 'Rus', 'Rusça (الروسية)'],
          ['Japonya (اليابان)', 'Japon', 'Japonca (اليابانية)'],
          ['Çin (الصين)', 'Çinli', 'Çince (الصينية)']
        ]
      }
    ],
    examples: [
      { tr: 'Kahvenizi nasıl içersiniz? Şekersiz ve sütlü lütfen.', ar: 'كيف تشرب قهوتك؟ بدون سكر وبحليب من فضلك.', breakdown: 'şeker + siz | süt + lü' },
      { tr: 'Nerelisiniz? Mısırlıyım, Kahireliyim.', ar: 'من أين أنت؟ أنا مصري، من القاهرة.', breakdown: 'Mısır + lı + y + ım' },
      { tr: 'Hangi dilleri biliyorsun? Arapça, İngilizce ve biraz Türkçe biliyorum.', ar: 'أي لغات تعرف؟ أعرف العربية والإنجليزية وقليلاً من التركية.', breakdown: 'Arap (p) + ça | Türk (k) + çe' },
      { tr: 'İki kişilik bir oda rezerve etmek istiyorum.', ar: 'أريد حجز غرفة لشخصين.', breakdown: 'kişi + lik = بسعة شخصين' },
      { tr: 'Sokakta sıcak simitçi geçiyor.', ar: 'يمر بائع السميط الساخن في الشارع.', breakdown: 'simit (t) + çi (تشديد c→ç)' }
    ],
    exceptions: [
      {
        title: 'أسماء اللغات والجنسيات لا تُفصل بفاصلة علوية!',
        detail: 'هذه قاعدة إملائية مهمة جداً في التركية: لواحق الاشتقاق (Yapım Ekleri) مثل -lI و -CA لا يُوضع قبلها فاصلة علوية أبداً مع أسماء العلم! نقول Mısırlı و Türkçe و İstanbullu بدون فاصلة.',
        examples: ['Mısırlı (صحيح): Mısır\'lı (خطأ إملائي!)', 'Türkçe (صحيح): Türk\'çe (خطأ!)', 'İstanbullu (صحيح)']
      }
    ],
    examTipsAr: [
      'انتبه لتشديد c إلى ç في المهن واللغات بعد Fıstıkçı Şahap: kitapçı, sütçü, balıkçı, Türkçe, Arapça, Rusça, Fransızca (z ليس من Fıstıkçı فتظل c!).',
      'للسؤال عن بلد الشخص نسأل Nerelisiniz? (بإضافة -li)، والإجابة دائماً بإضافة -lI للاسم: Mısırlıyım, Suriyeliyim, Ürdünlüyüm.'
    ],
    quiz: [
      {
        id: 'q-u4-19-1',
        lessonId: 'u4-suffixes',
        unitId: 4,
        type: 'mcq',
        promptAr: 'ما الكلمة الصحيحة لـ "بائع سمك" (balık + -CI)؟',
        options: ['balıkcı', 'balıkçı', 'balığcı', 'balıkçi'],
        answer: 'balıkçı',
        explanationAr: 'balık تنتهي بـ k (Fıstıkçı Şahap) وآخر صوتي ı → -çı → balıkçı.'
      },
      {
        id: 'q-u4-19-2',
        lessonId: 'u4-suffixes',
        unitId: 4,
        type: 'mcq',
        promptAr: 'ما الكتابة الصحيحة لكلمة "اللغة العربية"؟',
        options: ['Arapca', 'Arapça', 'Arap\'ça', 'Arapçe'],
        answer: 'Arapça',
        explanationAr: 'Arap تنتهي بـ p (تشديد c→ç) وآخر صوتي a، ولا نضع فاصلة علوية مع لواحق الاشتقاق → Arapça.'
      },
      {
        id: 'q-u4-19-3',
        lessonId: 'u4-suffixes',
        unitId: 4,
        type: 'mcq',
        promptAr: 'أكمل الجملة: "Ben çayı ______ içiyorum, şeker sevmiyorum."',
        options: ['şekerli', 'şekersiz', 'şekerlik', 'şekerci'],
        answer: 'şekersiz',
        explanationAr: 'بما أنه لا يحب السكر، فهو يشرب الشاي "بدون سكر" = şekersiz.'
      },
      {
        id: 'q-u4-19-4',
        lessonId: 'u4-suffixes',
        unitId: 4,
        type: 'mcq',
        promptAr: 'ما السؤال الصحيح للسؤال عن جنسية أو مدينة الشخص؟',
        options: ['Neredesiniz?', 'Nerelisiniz?', 'Nereyesiniz?', 'Neredensiniz?'],
        answer: 'Nerelisiniz?',
        explanationAr: 'السؤال عن الأصل/الجنسية هو Nerelisiniz? (من أي بلد/مدينة أنت؟).'
      }
    ]
  }
];
