import { ALL_LESSONS, getLessonById } from '../data/allLessons';
import {
  conjugateVerb,
  declineNoun,
  formatTurkishTime,
  toTrLower,
} from './turkishMorphology';

export interface TutorResponse {
  content: string;
  turkishSnippets: { tr: string; ar?: string }[];
  relatedLessonIds: string[];
  source: 'local' | 'gemini';
}

const SPECIAL_FAQ_MATCHERS: {
  patterns: RegExp[];
  lessonId: string;
  answer: string;
  snippets: { tr: string; ar: string }[];
}[] = [
  {
    patterns: [/değil.*yok|yok.*değil|الفرق.*değil|الفرق.*ليس.*لا يوجد/i],
    lessonId: 'u2-var-yok',
    answer:
      'الفرق الجوهري بين değil و yok بسيط جداً:\n\n1) değil معناها "ليس" وتنفي الاسم أو الصفة أو الهوية أو تواجد شخص محدد.\n2) yok معناها "لا يوجد" وتنفي وجود شيء في مكان أو امتلاكك له (تأتي دائماً عكس var).',
    snippets: [
      { tr: 'Bu kahve sıcak değil.', ar: 'هذه القهوة ليست ساخنة (نفي صفة).' },
      { tr: 'Ahmet evde değil.', ar: 'أحمد ليس في البيت (نفي تواجد شخص محدد).' },
      { tr: 'Evde kahve yok.', ar: 'لا يوجد قهوة في البيت (نفي وجود).' },
      { tr: 'Benim arabam yok.', ar: 'ليس عندي سيارة (نفي امتلاك).' },
    ],
  },
  {
    patterns: [/yarım.*buçuk|buçuk.*yarım|الفرق.*نصف|نصف ساعة/i],
    lessonId: 'u2-numbers',
    answer:
      'كلمتا yarım و buçuk تعنيان "نصف"، لكن الاستخدام مختلف تماماً:\n\n1) yarım: تُستخدم للنصف لوحده بدون رقم قبله (نصف كيلو، نصف ساعة).\n2) buçuk: تُستخدم فقط بعد رقم صحيح (واحد ونصف، الساعة الثالثة والنصف).',
    snippets: [
      { tr: 'Yarım kilo elma', ar: 'نصف كيلو تفاح' },
      { tr: 'İki buçuk kilo elma', ar: 'كيلوان ونصف تفاح' },
      { tr: 'Saat üç buçukta', ar: 'في الساعة الثالثة والنصف' },
    ],
  },
  {
    patterns: [/bazı.*birkaç|birkaç.*bazı|الفرق.*بعض/i],
    lessonId: 'u5-questions-indefinites',
    answer:
      'الفرق الدقيق بين bazı و birkaç مهم جداً في الامتحانات:\n\n1) bazı (بعض): يأتي بعدها اسم جمع (-lar / -ler).\n2) birkaç (بضعة / عدة): تُعامل معاملة الأرقام ويأتي بعدها اسم مفرد دائماً بدون -lar/-ler!',
    snippets: [
      { tr: 'Bazı öğrenciler geldi.', ar: 'بعض الطلاب جاؤوا (مع جمع).' },
      { tr: 'Birkaç öğrenci geldi.', ar: 'جاء بضعة طلاب (مفرد إجبارياً!).' },
    ],
  },
  {
    patterns: [/hoşça kal|güle güle|الوداع|مع السلامة/i],
    lessonId: 'u1-greetings',
    answer:
      'الفرق بين عبارتي الوداع في التركية يعتمد على من الذي يغادر المكان:\n\n1) الشخص الذي يغادر المكان يقول: Hoşça kal (أو Hoşça kalın للاحترام).\n2) الشخص الذي يبقى في المكان يرد عليه: Güle güle.',
    snippets: [
      { tr: 'Hoşça kal!', ar: 'مع السلامة (يقولها المغادر).' },
      { tr: 'Güle güle!', ar: 'رافقتك السلامة (يقولها الباقي في المكان).' },
    ],
  },
  {
    patterns: [/çünkü.*bu yüzden|bu yüzden.*çünkü|الفرق.*لأن.*لذلك/i],
    lessonId: 'u5-postpositions',
    answer:
      'الفرق بين çünkü و bu yüzden يعتمد على ترتيب السبب والنتيجة:\n\n1) çünkü (لأن): يأتي بعدها "السبب".\n2) bu yüzden / o yüzden (لذلك): يأتي بعدها "النتيجة".',
    snippets: [
      { tr: 'Okula gitmedim çünkü hastaydım.', ar: 'لم أذهب للمدرسة لأنني كنت مريضاً (السبب ثانياً).' },
      { tr: 'Hastaydım, bu yüzden okula gitmedim.', ar: 'كنت مريضاً، لذلك لم أذهب للمدرسة (النتيجة ثانياً).' },
    ],
  },
  {
    patterns: [/fıstıkçı|فستق|تشديد|benzeşme|mutfakta|sınıfta/i],
    lessonId: 'u1-consonants',
    answer:
      'قاعدة Fıstıkçı Şahap (تشديد الحروف الساكنة): إذا انتهت الكلمة بأحد الحروف الحادة الـ 8 وهي (f, s, t, k, ç, ş, h, p) وجاءت بعدها لاحقة تبدأ بحرف (d أو c أو g)، يتشدد الحرف الأول من اللاحقة تلقائياً إلى (t أو ç أو k).\n\nتُطبق هذه القاعدة على: -dA (في)، -dAn (من)، -dI (الماضي)، -CI (المهن)، -CA (اللغات).',
    snippets: [
      { tr: 'mutfak + da → mutfakta', ar: 'في المطبخ (k + d → t)' },
      { tr: 'sınıf + dan → sınıftan', ar: 'من الفصل (f + d → t)' },
      { tr: 'yap + dı → yaptı', ar: 'فعل (p + d → t)' },
      { tr: 'kitap + cı → kitapçı', ar: 'بائع كتب (p + c → ç)' },
    ],
  },
  {
    patterns: [/ketçap|كتشاب|تليين|yumuşama|kitabı|çocuğum/i],
    lessonId: 'u1-consonants',
    answer:
      'قاعدة KeTÇaP (تليين الحروف الساكنة): إذا انتهت الكلمة بحرف (p, ç, t, k) وجاء بعدها لاحقة تبدأ بحرف صوتي، يلين الحرف الأخير:\np → b | ç → c | t → d | k → ğ (و nk → ng).\n\nاستثناءات لا تلين: أسماء العلم في الكتابة (Ahmet\'i)، أغلب الكلمات ذات المقطع الواحد (top → topu, süt → sütü)، والكلمات الدخيلة (saat → saati, market → markete, bilet → bileti).',
    snippets: [
      { tr: 'kitap + ım → kitabım', ar: 'كتابي (p → b)' },
      { tr: 'ağaç + a → ağaca', ar: 'إلى الشجرة (ç → c)' },
      { tr: 'çocuk + um → çocuğum', ar: 'طفلي (k → ğ)' },
      { tr: 'renk + i → rengi', ar: 'لونه (nk → ng)' },
    ],
  },
  {
    patterns: [/yaşasın|حماية|kaynaştırma|حرف حماية/i],
    lessonId: 'u1-consonants',
    answer:
      'حروف الحماية (YaŞaSıN: y, ş, s, n) تمنع التقاء حرفين صوتيين في الكلمة التركية:\n\n1) y: الأشهر والأعم (araba-y-a، öğrenci-y-im، kapı-y-ı).\n2) s: فقط لملكية الغائب Onun (araba-s-ı، anne-s-i) ما عدا كلمة su تصبح suyu.\n3) n: في المضاف إليه (araba-n-ın) وإجبارياً بعد ملكية الغائب واللاحقة -ki قبل أي حرف جر (arabası-n-da، evdeki-n-i).\n4) ş: مع أعداد التوزيع (iki-ş-er).',
    snippets: [
      { tr: 'araba + y + a → arabaya', ar: 'حماية y للاتجاه' },
      { tr: 'anne + s + i → annesi', ar: 'حماية s لملكية الغائب' },
      { tr: 'annesi + n + de → annesinde', ar: 'حماية n بعد ملكية الغائب' },
    ],
  },
];

function extractTurkishCandidate(question: string): string | null {
  // Look for Turkish Latin words (excluding short English stopwords)
  const stopWords = new Set([
    'a1',
    'tomer',
    'tömer',
    'tr',
    'ai',
    'ok',
    'var',
    'yok',
    'ben',
    'sen',
    'biz',
    'siz',
    'onlar',
    'değil',
    'mi',
    'mı',
    'mu',
    'mü',
    'da',
    'de',
    'ta',
    'te',
    'ki',
    'en',
    'daha',
    've',
    'ama',
  ]);
  const matches = question.match(/[a-zA-ZçÇğĞıİöÖşŞüÜ]+/g);
  if (!matches) return null;

  // Prefer infinitives ending with mak/mek first
  const verbMatch = matches.find(
    (w) => w.length > 3 && /(mak|mek)$/i.test(w)
  );
  if (verbMatch) return verbMatch;

  // Otherwise pick the longest non-stopword Latin token
  const filtered = matches.filter(
    (w) => w.length >= 2 && !stopWords.has(toTrLower(w))
  );
  if (filtered.length === 0) return null;
  return filtered.sort((a, b) => b.length - a.length)[0];
}

export function answerLocally(
  rawQuestion: string,
  currentLessonId?: string
): TutorResponse {
  const question = rawQuestion.trim();

  // 1. Check if the user is asking about a specific clock time (e.g. 03:45, 14:20, الساعة 7:15)
  const timeMatch = question.match(/\b([01]?\d|2[0-3]):([0-5]\d)\b/);
  if (timeMatch) {
    const h = parseInt(timeMatch[1], 10);
    const m = parseInt(timeMatch[2], 10);
    const t = formatTurkishTime(h, m);
    return {
      content: `قراءة الساعة ${t.digital} (${t.periodAr}) باللغة التركية:\n\n1) عند السؤال "كم الساعة الآن؟" (Saat kaç?):\n${t.saatKac}\n\n2) عند تحديد موعد "في أي ساعة؟" (Saat kaçta?):\n${t.saatKacta}\n\nالقاعدة المطبقة:\n${t.ruleAr}`,
      turkishSnippets: [
        { tr: t.saatKac, ar: 'كم الساعة الآن؟ (Saat kaç?)' },
        { tr: t.saatKacta, ar: 'في أي ساعة الموعد؟ (Saat kaçta?)' },
      ],
      relatedLessonIds: ['u3-time-clock'],
      source: 'local',
    };
  }

  // 2. Check Special FAQ Matchers (high-precision comparisons & phonetic rules)
  for (const faq of SPECIAL_FAQ_MATCHERS) {
    if (faq.patterns.some((p) => p.test(question))) {
      return {
        content: faq.answer,
        turkishSnippets: faq.snippets,
        relatedLessonIds: [faq.lessonId],
        source: 'local',
      };
    }
  }

  // 3. Check if the user wants live verb conjugation or noun declension
  const candidateWord = extractTurkishCandidate(question);
  const asksVerb =
    /(صرف|تصريف|مضارع|حاضر|ماضي|مستقبل|أمر|فعل|yor|geçmiş|şimdiki|gelecek|emir)/i.test(
      question
    );
  const asksNoun =
    /(جمع|ملكية|حرف جر|مفعول|إضافة|توافق|تحليل|حلل|لاحقة|صرف كلمة|حول كلمة|كلمة)/i.test(
      question
    );

  if (
    candidateWord &&
    (/(mak|mek)$/i.test(candidateWord) || (asksVerb && !asksNoun))
  ) {
    const res = conjugateVerb(candidateWord);
    const pres = res.presentContinuous;
    const past = res.definitePast;
    const fut = res.future;
    const notesText =
      res.notesAr.length > 0
        ? `\n\nملاحظات صوتية مهمة على هذا الفعل:\n- ${res.notesAr.join('\n- ')}`
        : '';

    return {
      content: `تصريف الفعل التركي "${res.infinitive}" (الجذر: ${res.root}):\n\nالزمن الحاضر المستمر (Şimdiki Zaman):\nBen ${pres[0].affirmative} | Sen ${pres[1].affirmative} | O ${pres[2].affirmative} | Biz ${pres[3].affirmative} | Siz ${pres[4].affirmative} | Onlar ${pres[5].affirmative}\nالنفي (Ben): ${pres[0].negative} | السؤال (Sen): ${pres[1].question}\n\nالزمن الماضي المحدد (Belirli Geçmiş Zaman):\nBen ${past[0].affirmative} | Sen ${past[1].affirmative} | O ${past[2].affirmative} | Biz ${past[3].affirmative} | Siz ${past[4].affirmative} | Onlar ${past[5].affirmative}\nالنفي (Ben): ${past[0].negative} | السؤال (Sen): ${past[1].question}\n\nالمستقبل (Gelecek) والاقتراح (İstek):\nسأفعل (Ben): ${fut[0].affirmative} | هيا بنا (Biz): ${res.optative[1].positive} | الأمر (Siz): ${res.imperative[1].positive}${notesText}`,
      turkishSnippets: [
        { tr: `Ben ${pres[0].affirmative}`, ar: 'الحاضر (أنا)' },
        { tr: `Ben ${past[0].affirmative}`, ar: 'الماضي (أنا)' },
        { tr: `Biz ${past[3].affirmative}`, ar: 'الماضي (نحن)' },
        { tr: `Ben ${fut[0].affirmative}`, ar: 'المستقبل (أنا)' },
        { tr: res.optative[1].positive, ar: 'اقتراح (هيا بنا)' },
      ],
      relatedLessonIds: ['u3-present', 'u6-past-verb', 'u3-imperative'],
      source: 'local',
    };
  }

  if (candidateWord && asksNoun) {
    const res = declineNoun(candidateWord);
    const notesText =
      res.notesAr.length > 0
        ? `\n\nملاحظات صوتية:\n- ${res.notesAr.join('\n- ')}`
        : '';

    return {
      content: `التحليل الصوتي وتصريف الاسم "${res.word}":\n\nالتحليل الصوتي:\nآخر حرف صوتي هو (${res.lastVowel}) وهو ${res.vowelTypeAr}.\nالتوافق الثنائي: (-${res.twoWay}) | التوافق الرباعي: (-${res.fourWay}).\n\nأهم الحالات واللواحق:\n- الجمع: ${res.cases[0].result}\n- في / عند: ${res.cases[1].result}\n- إلى: ${res.cases[2].result}\n- من: ${res.cases[3].result}\n- المفعول به المحدد: ${res.cases[4].result}\n- المضاف إليه: ${res.cases[5].result}\n- مع / بواسطة: ${res.cases[6].result}\n- السؤال بهل: ${res.cases[7].result}\n\nالملكية:\nBenim ${res.possessives[0].result} | Senin ${res.possessives[1].result} | Onun ${res.possessives[2].result} | Bizim ${res.possessives[3].result}\nومع حرف الجر بعد ملكية الغائب (حماية n): ${res.possessive3rdWithCases[0].result} / ${res.possessive3rdWithCases[1].result}${notesText}`,
      turkishSnippets: [
        { tr: res.cases[0].result, ar: 'الجمع' },
        { tr: res.cases[1].result, ar: 'في / عند' },
        { tr: res.cases[2].result, ar: 'إلى' },
        { tr: res.cases[4].result, ar: 'المفعول به المحدد' },
        { tr: `Benim ${res.possessives[0].result}`, ar: 'ملكي' },
        { tr: res.possessive3rdWithCases[0].result, ar: 'في الخاص به' },
      ],
      relatedLessonIds: ['u1-harmony', 'u4-possessive', 'u3-accusative'],
      source: 'local',
    };
  }

  // 4. Full-text weighted search across all 26 lessons
  const tokens = toTrLower(question)
    .replace(/[؟?!.,،"'()]/g, ' ')
    .split(/\s+/)
    .filter((t) => t.length >= 2);

  const scored = ALL_LESSONS.map((lesson) => {
    let score = 0;
    const titleCombined = toTrLower(`${lesson.titleAr} ${lesson.titleTr} ${lesson.summaryAr}`);
    const keywordsJoined = toTrLower(lesson.keywords.join(' '));
    const conceptJoined = toTrLower(lesson.conceptAr.join(' '));
    const exceptionsJoined = toTrLower(
      lesson.exceptions.map((e) => `${e.title} ${e.detail} ${e.examples.join(' ')}`).join(' ')
    );

    for (const token of tokens) {
      if (keywordsJoined.includes(token)) score += 6;
      if (titleCombined.includes(token)) score += 5;
      if (exceptionsJoined.includes(token)) score += 3;
      if (conceptJoined.includes(token)) score += 2;
    }
    if (currentLessonId && lesson.id === currentLessonId && tokens.some((t) => /(الدرس|هذه|دي|القاعدة|اشرح|مثال|امثله|استثناء)/i.test(t))) {
      score += 8;
    }
    return { lesson, score };
  })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score);

  if (scored.length > 0) {
    const top = scored[0].lesson;
    const second = scored[1]?.score >= 4 ? scored[1].lesson : undefined;

    const formulaText = top.formulas
      .map((f) => `- ${f.labelAr}: ${f.exampleTr} (${f.exampleAr})`)
      .join('\n');

    const excText =
      top.exceptions.length > 0
        ? `\n\nانتبه للاستثناء المهم:\n${top.exceptions[0].title}: ${top.exceptions[0].detail}`
        : '';

    const related = second ? [top.id, second.id] : [top.id];

    return {
      content: `الإجابة من درس "${top.titleAr}" (${top.titleTr}):\n\n${top.conceptAr[0]}\n\n${top.conceptAr[1] || ''}\n\nالمعادلة السريعة:\n${formulaText}${excText}`,
      turkishSnippets: top.examples.slice(0, 3).map((e) => ({ tr: e.tr, ar: e.ar })),
      relatedLessonIds: related,
      source: 'local',
    };
  }

  // 5. Helpful fallback with contextual suggestion
  const activeLesson = currentLessonId ? getLessonById(currentLessonId) : undefined;
  return {
    content: `أنا معلمك الذكي لقواعد اللغة التركية A1! أقدر أساعدك فوراً وبشكل تفاعلي في أي حاجة من دول:\n\n- اكتب أي فعل تركي لأصرفه لك بالكامل (مثال: "صرف فعل gitmek" أو "تصريف beklemek").\n- اكتب أي اسم تركي لأحلل التوافق الصوتي والملكية وحروف الجر له (مثال: "حلل كلمة kitap" أو "ملكية araba").\n- اكتب أي توقيت لأقراه لك بالتركي (مثال: "الساعة 04:45").\n- اسأل عن أي قاعدة أو فرق (مثال: "الفرق بين değil و yok" أو "قاعدة Fıstıkçı Şahap" أو "امتى نستخدم المفعول به").\n\nولو عاوز محادثة مفتوحة بالذكاء الاصطناعي الكامل في أي سؤال حر، تقدر تضيف مفتاح Gemini API مجاني من زر الإعدادات بالأعلى!`,
    turkishSnippets: activeLesson
      ? activeLesson.examples.slice(0, 2).map((e) => ({ tr: e.tr, ar: e.ar }))
      : [
          { tr: 'Türkçe öğreniyorum.', ar: 'أنا أتعلم التركية.' },
          { tr: 'Her gün pratik yapıyorum.', ar: 'أتدرب كل يوم.' },
        ],
    relatedLessonIds: activeLesson
      ? [activeLesson.id]
      : ['u1-harmony', 'u3-present', 'u6-past-verb'],
    source: 'local',
  };
}

export async function askTurkishTutor(
  question: string,
  options: {
    apiKey?: string;
    currentLessonId?: string;
    historySummary?: string;
  }
): Promise<TutorResponse> {
  const localMatch = answerLocally(question, options.currentLessonId);

  if (!options.apiKey || options.apiKey.trim().length < 10) {
    return localMatch;
  }

  try {
    const { GoogleGenAI } = await import('@google/genai');
    const ai = new GoogleGenAI({ apiKey: options.apiKey.trim() });
    const activeLesson = options.currentLessonId
      ? getLessonById(options.currentLessonId)
      : undefined;

    const lessonContext = activeLesson
      ? `الطالب يقرأ حالياً درس: ${activeLesson.titleAr} (${activeLesson.titleTr}).`
      : 'الطالب يتصفح منهج التركية A1 الشامل.';

    const systemInstruction = `أنت أستاذ خبير في تعليم اللغة التركية للناطقين بالعربية (منهج TÖMER / İstanbul A1).
أجب بالعربية الواضحة والمبسطة مع الحفاظ على الكلمات واللواحق التركية دقيقة 100% بالتوافق الصوتي الصحيح.
اشرح السبب (لماذا اخترنا هذه اللاحقة أو التوافق) وأعطِ 2 إلى 4 أمثلة عملية قصيرة مع ترجمتها العربية.
${lessonContext}`;

    const promptInput = options.historySummary
      ? `سياق المحادثة السابقة:\n${options.historySummary}\n\nسؤال الطالب الحالي:\n${question}`
      : question;

    const interaction = await ai.interactions.create({
      model: 'gemini-4-hydrogen',
      system_instruction: systemInstruction,
      input: promptInput,
      store: false,
    });

    const text = interaction.output_text?.trim();
    if (!text) {
      return localMatch;
    }

    return {
      content: text,
      turkishSnippets: localMatch.turkishSnippets,
      relatedLessonIds: localMatch.relatedLessonIds,
      source: 'gemini',
    };
  } catch (error) {
    const errMsg = error instanceof Error ? error.message : 'خطأ في الاتصال';
    return {
      ...localMatch,
      content: `${localMatch.content}\n\n(ملاحظة: تعذر الاتصال بـ Gemini API: ${errMsg}، فتم الرد بالمحرك المحلي المدمج.)`,
      source: 'local',
    };
  }
}
