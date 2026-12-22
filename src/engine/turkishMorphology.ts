export const BACK_VOWELS = ['a', 'ı', 'o', 'u'];
export const FRONT_VOWELS = ['e', 'i', 'ö', 'ü'];
export const ALL_VOWELS = [...BACK_VOWELS, ...FRONT_VOWELS];
export const HARD_CONSONANTS = ['f', 's', 't', 'k', 'ç', 'ş', 'h', 'p']; // Fıstıkçı Şahap

// Common Turkish loanwords whose final syllable takes FRONT harmony despite a back vowel
const FRONT_HARMONY_EXCEPTIONS = new Set([
  'saat',
  'kalp',
  'hayal',
  'harf',
  'gol',
  'rol',
  'alkol',
  'seyahat',
  'sembol',
  'dikkat',
  'hakikat',
  'misal',
  'hal',
  'usul',
  'meşgul',
  'festival',
  'ideal',
  'normal',
  'final',
  'petrol',
  'terminal',
  'santral',
  'saadet',
  'kabul',
  'mahsul',
]);

// Words where the second syllable's narrow vowel drops before a vowel-initial suffix
const VOWEL_DROP_MAP: Record<string, string> = {
  burun: 'burn',
  ağız: 'ağz',
  oğul: 'oğl',
  şehir: 'şehr',
  isim: 'ism',
  resim: 'resm',
  akıl: 'akl',
  vakit: 'vakt',
  karın: 'karn',
  omuz: 'omz',
  beyin: 'beyn',
  boyun: 'boyn',
  göğüs: 'göğs',
  alın: 'aln',
  fikir: 'fikr',
  ömür: 'ömr',
  nehir: 'nehr',
  sabır: 'sabr',
  şükür: 'şükr',
  zihin: 'zihn',
  keyif: 'keyf',
  izin: 'izn',
  hüküm: 'hükm',
  kısım: 'kısm',
  nesil: 'nesl',
  asıl: 'asl',
};

// Monosyllabic words that DO soften (most monosyllables do not soften)
const SOFTENING_MONOSYLLABLES = new Set([
  'çok',
  'dip',
  'kap',
  'uç',
  'gök',
  'kurt',
  'yurt',
  'kalp',
  'renk',
  'denk',
  'tat',
  'dört',
  'git',
  'et',
  'güt',
  'but',
  'taç',
  'harç',
  'borç',
  'genç',
  'tunç',
  'güç',
  'ilaç',
]);

// Polysyllabic loanwords/exceptions that do NOT soften before vowels
const NO_SOFTENING_EXCEPTIONS = new Set([
  'saat',
  'hukuk',
  'devlet',
  'sanat',
  'millet',
  'hayat',
  'sepet',
  'bilet',
  'paket',
  'ceket',
  'market',
  'internet',
  'bisiklet',
  'raket',
  'kaset',
  'fırsat',
  'dikkat',
  'seyahat',
  'evrak',
  'merak',
  'ittifak',
  'ahlak',
  'cumhuriyet',
  'hürriyet',
  'medeniyet',
  'şirket',
  'hareket',
  'ziyaret',
  'ticaret',
  'inşaat',
  'şefkat',
  'bulut',
  'anıt',
  'kanıt',
  'yanıt',
  'konut',
  'taşıt',
  'yapıt',
  'çöp',
  'tüp',
  'küp',
  'top',
  'ip',
  'saç',
  'maç',
  'koç',
  'ok',
  'kök',
  'yük',
  'tek',
  'ilk',
  'türk',
  'park',
  'kart',
  'sert',
  'at',
  'et',
  'süt',
  'kat',
  'ot',
  'alt',
  'üst',
  'iç',
]);

export function toTrLower(text: string): string {
  return text.trim().toLocaleLowerCase('tr-TR');
}

export function getVowels(word: string): string[] {
  const lower = toTrLower(word);
  return [...lower].filter((ch) => ALL_VOWELS.includes(ch));
}

export function getLastVowel(word: string): string {
  const vowels = getVowels(word);
  return vowels.length > 0 ? vowels[vowels.length - 1] : 'e';
}

export function endsWithVowel(word: string): boolean {
  const lower = toTrLower(word);
  if (!lower) return false;
  return ALL_VOWELS.includes(lower[lower.length - 1]);
}

export function endsWithHardConsonant(word: string): boolean {
  const lower = toTrLower(word);
  if (!lower) return false;
  return HARD_CONSONANTS.includes(lower[lower.length - 1]);
}

export function isFrontHarmonyException(word: string): boolean {
  const lower = toTrLower(word);
  return FRONT_HARMONY_EXCEPTIONS.has(lower);
}

export function twoWayHarmony(word: string): 'a' | 'e' {
  const lower = toTrLower(word);
  if (FRONT_HARMONY_EXCEPTIONS.has(lower)) {
    return 'e';
  }
  const last = getLastVowel(lower);
  return BACK_VOWELS.includes(last) ? 'a' : 'e';
}

export function fourWayHarmony(word: string): 'ı' | 'i' | 'u' | 'ü' {
  const lower = toTrLower(word);
  if (FRONT_HARMONY_EXCEPTIONS.has(lower)) {
    const last = getLastVowel(lower);
    if (last === 'o' || last === 'u') return 'ü';
    return 'i';
  }
  const last = getLastVowel(lower);
  if (last === 'a' || last === 'ı') return 'ı';
  if (last === 'e' || last === 'i') return 'i';
  if (last === 'o' || last === 'u') return 'u';
  return 'ü';
}

export function applyConsonantSoftening(word: string): {
  stem: string;
  changed: boolean;
  changeNote?: string;
} {
  const lower = toTrLower(word);

  // Check vowel drop first
  if (VOWEL_DROP_MAP[lower]) {
    const dropped = VOWEL_DROP_MAP[lower];
    return {
      stem: dropped,
      changed: true,
      changeNote: `سقوط حرف صوتي (Ünlü Düşmesi): ${lower} ← ${dropped}`,
    };
  }

  if (NO_SOFTENING_EXCEPTIONS.has(lower)) {
    return { stem: lower, changed: false };
  }

  const vowelCount = getVowels(lower).length;
  const lastChar = lower[lower.length - 1];
  const canSoften =
    ['p', 'ç', 't', 'k'].includes(lastChar) &&
    (vowelCount > 1 || SOFTENING_MONOSYLLABLES.has(lower));

  if (!canSoften) {
    return { stem: lower, changed: false };
  }

  if (lower.endsWith('nk')) {
    const softened = lower.slice(0, -1) + 'g';
    return {
      stem: softened,
      changed: true,
      changeNote: `تليين حرف ساكن (nk → ng): ${lower} ← ${softened}`,
    };
  }

  const map: Record<string, string> = { p: 'b', ç: 'c', t: 'd', k: 'ğ' };
  const replacement = map[lastChar];
  const softened = lower.slice(0, -1) + replacement;
  return {
    stem: softened,
    changed: true,
    changeNote: `تليين حرف ساكن (KeTÇaP: ${lastChar} → ${replacement}): ${lower} ← ${softened}`,
  };
}

export interface NounDeclensionResult {
  word: string;
  lastVowel: string;
  vowelTypeAr: string;
  twoWay: 'a' | 'e';
  fourWay: 'ı' | 'i' | 'u' | 'ü';
  endsVowel: boolean;
  hardConsonant: boolean;
  notesAr: string[];
  cases: {
    labelAr: string;
    labelTr: string;
    suffix: string;
    result: string;
    meaningHintAr: string;
  }[];
  possessives: {
    pronoun: string;
    pronounAr: string;
    result: string;
  }[];
  possessive3rdWithCases: {
    labelAr: string;
    result: string;
    note: string;
  }[];
  nominalPresent: {
    pronoun: string;
    affirmative: string;
    negative: string;
    question: string;
  }[];
}

export function declineNoun(rawWord: string): NounDeclensionResult {
  const word = toTrLower(rawWord) || 'ev';
  const lastVowel = getLastVowel(word);
  const twoWay = twoWayHarmony(word);
  const fourWay = fourWayHarmony(word);
  const endsVowel = endsWithVowel(word);
  const hardConsonant = endsWithHardConsonant(word);
  const isSu = word === 'su';
  const isNe = word === 'ne';

  const notesAr: string[] = [];
  if (isFrontHarmonyException(word)) {
    notesAr.push(
      `كلمة "${word}" من الاستثناءات الدخيلة: رغم أن آخر حرف صوتي ثقيل، تأخذ لواحق التوافق الخفيف (e / i / ü).`
    );
  }
  if (hardConsonant) {
    notesAr.push(
      `تنتهي الكلمة بأحد حروف Fıstıkçı Şahap (${word[word.length - 1]})، لذلك يتحول الحرف d إلى t في اللواحق -da و -dan.`
    );
  }
  const softCheck = applyConsonantSoftening(word);
  if (softCheck.changed && softCheck.changeNote) {
    notesAr.push(softCheck.changeNote);
  }
  if (isSu) {
    notesAr.push('كلمة "su" استثناء شهير في اللغة التركية: تأخذ حرف الحماية "y" مع الملكية والمضاف إليه (suyu / suyum / suyun).');
  }

  const vowelTypeAr = BACK_VOWELS.includes(lastVowel)
    ? isFrontHarmonyException(word)
      ? 'صوتي ثقيل (استثناء يتبع التوافق الخفيف)'
      : 'صوتي ثقيل (Kalın)'
    : 'صوتي خفيف (İnce)';

  const dChar = hardConsonant ? 't' : 'd';
  const vowelStem = softCheck.stem;

  // Cases
  const plural = `${word}l${twoWay}r`;
  const locative = `${word}${dChar}${twoWay}`;
  const ablative = `${word}${dChar}${twoWay}n`;
  const dative = isSu ? 'suya' : `${vowelStem}${endsVowel ? 'y' : ''}${twoWay}`;
  const accusative = isSu ? 'suyu' : `${vowelStem}${endsVowel ? 'y' : ''}${fourWay}`;
  const genitive = isSu
    ? 'suyun'
    : isNe
      ? 'neyin'
      : `${vowelStem}${endsVowel ? 'n' : ''}${fourWay}n`;
  const instrumental = `${word}${endsVowel ? 'y' : ''}l${twoWay}`;
  const questionForm = `${word} m${fourWay}?`;
  const withLi = `${word}l${fourWay}`;
  const withoutSiz = `${word}s${fourWay}z`;

  const cases = [
    {
      labelAr: 'الجمع',
      labelTr: 'Çoğul (-lAr)',
      suffix: `-l${twoWay}r`,
      result: plural,
      meaningHintAr: 'أكثر من واحد (بدون رقم قبلها)',
    },
    {
      labelAr: 'في / على / عند',
      labelTr: 'Bulunma (-dA)',
      suffix: `-${dChar}${twoWay}`,
      result: locative,
      meaningHintAr: 'المكان أو التواجد',
    },
    {
      labelAr: 'إلى / نحو',
      labelTr: 'Yönelme (-(y)A)',
      suffix: `-${endsVowel ? 'y' : ''}${twoWay}`,
      result: dative,
      meaningHintAr: 'الاتجاه أو المستفيد',
    },
    {
      labelAr: 'من / عن',
      labelTr: 'Ayrılma (-dAn)',
      suffix: `-${dChar}${twoWay}n`,
      result: ablative,
      meaningHintAr: 'المصدر أو الابتعاد',
    },
    {
      labelAr: 'المفعول به المحدد',
      labelTr: 'Belirtme (-(y)I)',
      suffix: `-${endsVowel ? 'y' : ''}${fourWay}`,
      result: accusative,
      meaningHintAr: 'شيء محدد ومعروف',
    },
    {
      labelAr: 'المضاف إليه (الخاص بـ)',
      labelTr: 'İlgi (-(n)In)',
      suffix: isSu ? '-yun' : `-${endsVowel ? 'n' : ''}${fourWay}n`,
      result: genitive,
      meaningHintAr: 'بداية تركيب الإضافة',
    },
    {
      labelAr: 'مع / بواسطة',
      labelTr: 'Vasıta (-(y)lA)',
      suffix: `-${endsVowel ? 'y' : ''}l${twoWay}`,
      result: instrumental,
      meaningHintAr: 'الوسيلة أو المصاحبة',
    },
    {
      labelAr: 'السؤال بهل',
      labelTr: 'Soru (mI)',
      suffix: `m${fourWay}`,
      result: questionForm,
      meaningHintAr: 'تكتب منفصلة عن الكلمة',
    },
    {
      labelAr: 'ذو / بـ (صفة)',
      labelTr: '-lI',
      suffix: `-l${fourWay}`,
      result: withLi,
      meaningHintAr: 'يحتوي على / ينتمي إلى',
    },
    {
      labelAr: 'بدون (صفة)',
      labelTr: '-sIz',
      suffix: `-s${fourWay}z`,
      result: withoutSiz,
      meaningHintAr: 'خالي من / بدون',
    },
  ];

  // Possessives
  const pBen = isSu
    ? 'suyum'
    : `${vowelStem}${endsVowel ? '' : fourWay}m`;
  const pSen = isSu
    ? 'suyun'
    : `${vowelStem}${endsVowel ? '' : fourWay}n`;
  const pO = isSu
    ? 'suyu'
    : isNe
      ? 'neyi'
      : `${vowelStem}${endsVowel ? 's' : ''}${fourWay}`;
  const pBiz = isSu
    ? 'suyumuz'
    : `${vowelStem}${endsVowel ? '' : fourWay}m${fourWay}z`;
  const pSiz = isSu
    ? 'suyunuz'
    : `${vowelStem}${endsVowel ? '' : fourWay}n${fourWay}z`;
  const pOnlar = `${word}l${twoWay}r${twoWay === 'a' ? 'ı' : 'i'}`;

  const possessives = [
    { pronoun: 'Benim', pronounAr: 'ملكي (لي)', result: pBen },
    { pronoun: 'Senin', pronounAr: 'ملكك (لك)', result: pSen },
    { pronoun: 'Onun', pronounAr: 'ملكه / ملكها', result: pO },
    { pronoun: 'Bizim', pronounAr: 'ملكنا', result: pBiz },
    { pronoun: 'Sizin', pronounAr: 'ملككم', result: pSiz },
    { pronoun: 'Onların', pronounAr: 'ملكهم', result: pOnlar },
  ];

  // 3rd person possessive + cases (ALWAYS uses buffer 'n')
  const pOTwoWay = twoWayHarmony(pO);
  const pOFourWay = fourWayHarmony(pO);
  const possessive3rdWithCases = [
    {
      labelAr: 'في (الخاص به)',
      result: `${pO}nd${pOTwoWay}`,
      note: 'لاحقة الملكية + حرف الحماية n + حرف الجر في',
    },
    {
      labelAr: 'إلى (الخاص به)',
      result: `${pO}n${pOTwoWay}`,
      note: 'لاحقة الملكية + حرف الحماية n + إلى',
    },
    {
      labelAr: 'من (الخاص به)',
      result: `${pO}nd${pOTwoWay}n`,
      note: 'لاحقة الملكية + حرف الحماية n + من',
    },
    {
      labelAr: 'المفعول به (الخاص به)',
      result: `${pO}n${pOFourWay}`,
      note: 'لاحقة الملكية + حرف الحماية n + المفعول به',
    },
  ];

  // Nominal sentences (Present "to be")
  const yBuf = endsVowel ? 'y' : '';
  const nominalPresent = [
    {
      pronoun: 'Ben',
      affirmative: `${vowelStem}${yBuf}${fourWay}m`,
      negative: `${word} değilim`,
      question: `${word} m${fourWay}y${fourWay}m?`,
    },
    {
      pronoun: 'Sen',
      affirmative: `${word}s${fourWay}n`,
      negative: `${word} değilsin`,
      question: `${word} m${fourWay}s${fourWay}n?`,
    },
    {
      pronoun: 'O',
      affirmative: word,
      negative: `${word} değil`,
      question: `${word} m${fourWay}?`,
    },
    {
      pronoun: 'Biz',
      affirmative: `${vowelStem}${yBuf}${fourWay}z`,
      negative: `${word} değiliz`,
      question: `${word} m${fourWay}y${fourWay}z?`,
    },
    {
      pronoun: 'Siz',
      affirmative: `${word}s${fourWay}n${fourWay}z`,
      negative: `${word} değilsiniz`,
      question: `${word} m${fourWay}s${fourWay}n${fourWay}z?`,
    },
    {
      pronoun: 'Onlar',
      affirmative: plural,
      negative: `${word} değiller`,
      question: `${plural} m${twoWay === 'a' ? 'ı' : 'i'}?`,
    },
  ];

  return {
    word,
    lastVowel,
    vowelTypeAr,
    twoWay,
    fourWay,
    endsVowel,
    hardConsonant,
    notesAr,
    cases,
    possessives,
    possessive3rdWithCases,
    nominalPresent,
  };
}

// =========================================================
// TURKISH VERB CONJUGATION ENGINE
// =========================================================

export interface VerbConjugationRow {
  pronoun: string;
  pronounAr: string;
  affirmative: string;
  negative: string;
  question: string;
}

export interface VerbConjugationResult {
  infinitive: string;
  root: string;
  notesAr: string[];
  presentContinuous: VerbConjugationRow[];
  definitePast: VerbConjugationRow[];
  future: VerbConjugationRow[];
  imperative: { person: string; positive: string; negative: string }[];
  optative: { person: string; positive: string; question: string }[];
}

function getVerbRoot(rawInput: string): { infinitive: string; root: string } {
  const cleaned = toTrLower(rawInput);
  if (!cleaned) return { infinitive: 'gelmek', root: 'gel' };
  if ((cleaned.endsWith('mak') || cleaned.endsWith('mek')) && cleaned.length > 3) {
    const root = cleaned.slice(0, -3);
    return { infinitive: cleaned, root };
  }
  const suffix = twoWayHarmony(cleaned) === 'a' ? 'mak' : 'mek';
  return { infinitive: `${cleaned}${suffix}`, root: cleaned };
}

function softenVerbRootIfNeeded(root: string): { stem: string; softened: boolean } {
  // The 4 verbs (and compounds ending in 'et') that soften t -> d before a vowel
  if (
    root === 'git' ||
    root === 'et' ||
    root === 'tat' ||
    root === 'güt' ||
    root.endsWith(' et') ||
    root === 'seyret' ||
    root === 'hisset' ||
    root === 'affet' ||
    root === 'kaybet' ||
    root === 'bahset' ||
    root === 'sabret' ||
    root === 'keşfet'
  ) {
    return { stem: root.slice(0, -1) + 'd', softened: true };
  }
  return { stem: root, softened: false };
}

function buildYorStem(root: string): { stem: string; note?: string } {
  if (root === 'ye') {
    return { stem: 'yiyor', note: 'فعل yemek يتعرض لتضييق صوتي (ye → yiyor).' };
  }
  if (root === 'de') {
    return { stem: 'diyor', note: 'فعل demek يتعرض لتضييق صوتي (de → diyor).' };
  }

  const lastChar = root[root.length - 1];
  // Vowel narrowing when root ends in a or e
  if (lastChar === 'a' || lastChar === 'e') {
    const trimmed = root.slice(0, -1);
    const narrowedVowel = fourWayHarmony(trimmed);
    return {
      stem: `${trimmed}${narrowedVowel}yor`,
      note: `تضييق صوتي (Ünlü Daralması): حذف حرف (${lastChar}) ووضع (${narrowedVowel}) قبل -yor.`,
    };
  }

  // Already ends in ı, i, u, ü
  if (['ı', 'i', 'u', 'ü'].includes(lastChar)) {
    return { stem: `${root}yor` };
  }

  // Consonant ending
  const { stem: softRoot, softened } = softenVerbRootIfNeeded(root);
  const v = fourWayHarmony(root);
  return {
    stem: `${softRoot}${v}yor`,
    note: softened
      ? `تليين استثنائي للزمن الحاضر (t → d): ${root} → ${softRoot}${v}yor.`
      : undefined,
  };
}

export function conjugateVerb(rawInput: string): VerbConjugationResult {
  const { infinitive, root } = getVerbRoot(rawInput);
  const notesAr: string[] = [];

  const two = twoWayHarmony(root);
  const four = fourWayHarmony(root);
  const hard = endsWithHardConsonant(root);
  const yorInfo = buildYorStem(root);
  if (yorInfo.note) notesAr.push(yorInfo.note);
  if (hard) {
    notesAr.push(
      `جذر الفعل "${root}" ينتهي بحرف من حروف Fıstıkçı Şahap، لذلك نستخدم -tı / -ti / -tu / -tü في الماضي المحدد.`
    );
  }

  // 1. Şimdiki Zaman (Present Continuous)
  const yorStem = yorInfo.stem;
  const negYorStem = `${root}m${four}yor`;
  const presentContinuous: VerbConjugationRow[] = [
    {
      pronoun: 'Ben',
      pronounAr: 'أنا',
      affirmative: `${yorStem}um`,
      negative: `${negYorStem}um`,
      question: `${yorStem} muyum?`,
    },
    {
      pronoun: 'Sen',
      pronounAr: 'أنت',
      affirmative: `${yorStem}sun`,
      negative: `${negYorStem}sun`,
      question: `${yorStem} musun?`,
    },
    {
      pronoun: 'O',
      pronounAr: 'هو / هي',
      affirmative: yorStem,
      negative: negYorStem,
      question: `${yorStem} mu?`,
    },
    {
      pronoun: 'Biz',
      pronounAr: 'نحن',
      affirmative: `${yorStem}uz`,
      negative: `${negYorStem}uz`,
      question: `${yorStem} muyuz?`,
    },
    {
      pronoun: 'Siz',
      pronounAr: 'أنتم / حضرتك',
      affirmative: `${yorStem}sunuz`,
      negative: `${negYorStem}sunuz`,
      question: `${yorStem} musunuz?`,
    },
    {
      pronoun: 'Onlar',
      pronounAr: 'هم',
      affirmative: `${yorStem}lar`,
      negative: `${negYorStem}lar`,
      question: `${yorStem}lar mı?`,
    },
  ];

  // 2. Belirli Geçmiş Zaman (Definite Past)
  const pastD = hard ? 't' : 'd';
  const pastStem = `${root}${pastD}${four}`;
  const negPastV = two === 'a' ? 'ı' : 'i';
  const negPastStem = `${root}m${two}d${negPastV}`;
  const definitePast: VerbConjugationRow[] = [
    {
      pronoun: 'Ben',
      pronounAr: 'أنا',
      affirmative: `${pastStem}m`,
      negative: `${negPastStem}m`,
      question: `${pastStem}m m${four}?`,
    },
    {
      pronoun: 'Sen',
      pronounAr: 'أنت',
      affirmative: `${pastStem}n`,
      negative: `${negPastStem}n`,
      question: `${pastStem}n m${four}?`,
    },
    {
      pronoun: 'O',
      pronounAr: 'هو / هي',
      affirmative: pastStem,
      negative: negPastStem,
      question: `${pastStem} m${four}?`,
    },
    {
      pronoun: 'Biz',
      pronounAr: 'نحن',
      affirmative: `${pastStem}k`,
      negative: `${negPastStem}k`,
      question: `${pastStem}k m${four}?`,
    },
    {
      pronoun: 'Siz',
      pronounAr: 'أنتم / حضرتك',
      affirmative: `${pastStem}n${four}z`,
      negative: `${negPastStem}n${negPastV}z`,
      question: `${pastStem}n${four}z m${four}?`,
    },
    {
      pronoun: 'Onlar',
      pronounAr: 'هم',
      affirmative: `${pastStem}l${two}r`,
      negative: `${negPastStem}l${two}r`,
      question: `${pastStem}l${two}r m${two === 'a' ? 'ı' : 'i'}?`,
    },
  ];

  // 3. Gelecek Zaman (Future Preview)
  const { stem: futRoot } = softenVerbRootIfNeeded(root);
  const futBuf = endsWithVowel(root) ? 'y' : '';
  const futSuffix = two === 'a' ? 'acak' : 'ecek';
  const futSoftSuffix = two === 'a' ? 'acağ' : 'eceğ';
  const futV = two === 'a' ? 'ı' : 'i';
  const futStem = `${futRoot}${futBuf}${futSuffix}`;
  const futSoftStem = `${futRoot}${futBuf}${futSoftSuffix}`;
  const negFutStem = `${root}m${two}y${futSuffix}`;
  const negFutSoftStem = `${root}m${two}y${futSoftSuffix}`;

  const future: VerbConjugationRow[] = [
    {
      pronoun: 'Ben',
      pronounAr: 'أنا',
      affirmative: `${futSoftStem}${futV}m`,
      negative: `${negFutSoftStem}${futV}m`,
      question: `${futStem} m${futV}y${futV}m?`,
    },
    {
      pronoun: 'Sen',
      pronounAr: 'أنت',
      affirmative: `${futStem}s${futV}n`,
      negative: `${negFutStem}s${futV}n`,
      question: `${futStem} m${futV}s${futV}n?`,
    },
    {
      pronoun: 'O',
      pronounAr: 'هو / هي',
      affirmative: futStem,
      negative: negFutStem,
      question: `${futStem} m${futV}?`,
    },
    {
      pronoun: 'Biz',
      pronounAr: 'نحن',
      affirmative: `${futSoftStem}${futV}z`,
      negative: `${negFutSoftStem}${futV}z`,
      question: `${futStem} m${futV}y${futV}z?`,
    },
    {
      pronoun: 'Siz',
      pronounAr: 'أنتم / حضرتك',
      affirmative: `${futStem}s${futV}n${futV}z`,
      negative: `${negFutStem}s${futV}n${futV}z`,
      question: `${futStem} m${futV}s${futV}n${futV}z?`,
    },
    {
      pronoun: 'Onlar',
      pronounAr: 'هم',
      affirmative: `${futStem}l${two}r`,
      negative: `${negFutStem}l${two}r`,
      question: `${futStem}l${two}r m${futV}?`,
    },
  ];

  // 4. Emir Kipi (Imperative)
  const { stem: impRoot } = softenVerbRootIfNeeded(root);
  const impBuf = endsWithVowel(root) ? 'y' : '';
  const negImpV = two === 'a' ? 'ı' : 'i';
  const imperative = [
    {
      person: 'Sen (أنت)',
      positive: `${root}!`,
      negative: `${root}m${two}!`,
    },
    {
      person: 'Siz (أنتم / احترام)',
      positive: `${impRoot}${impBuf}${four}n`,
      negative: `${root}m${two}y${negImpV}n`,
    },
    {
      person: 'Siz (رسمي جداً)',
      positive: `${impRoot}${impBuf}${four}n${four}z`,
      negative: `${root}m${two}y${negImpV}n${negImpV}z`,
    },
    {
      person: 'O (دعه يفعل)',
      positive: `${root}s${four}n`,
      negative: `${root}m${two}s${negImpV}n`,
    },
    {
      person: 'Onlar (دعهم يفعلون)',
      positive: `${root}s${four}nl${two}r`,
      negative: `${root}m${two}s${negImpV}nl${two}r`,
    },
  ];

  // 5. İstek Kipi (Optative: A1 Ben/Biz)
  const optBuf = endsWithVowel(root) ? 'y' : '';
  const optStemBen = `${impRoot}${optBuf}${two}y${two === 'a' ? 'ı' : 'i'}m`;
  const optStemBiz = `${impRoot}${optBuf}${two}l${two === 'a' ? 'ı' : 'i'}m`;
  const optative = [
    {
      person: 'Ben (دعني / هل أ...؟)',
      positive: optStemBen,
      question: `${optStemBen} m${two === 'a' ? 'ı' : 'i'}?`,
    },
    {
      person: 'Biz (هيا بنا / هل ن...؟)',
      positive: optStemBiz,
      question: `${optStemBiz} m${two === 'a' ? 'ı' : 'i'}?`,
    },
  ];

  return {
    infinitive,
    root,
    notesAr,
    presentContinuous,
    definitePast,
    future,
    imperative,
    optative,
  };
}

// =========================================================
// TURKISH CLOCK / TIME ENGINE
// =========================================================

const HOUR_WORDS: Record<number, string> = {
  1: 'bir',
  2: 'iki',
  3: 'üç',
  4: 'dört',
  5: 'beş',
  6: 'altı',
  7: 'yedi',
  8: 'sekiz',
  9: 'dokuz',
  10: 'on',
  11: 'on bir',
  12: 'on iki',
};

const HOUR_LOCATIVE: Record<number, string> = {
  1: 'birde',
  2: 'ikide',
  3: 'üçte',
  4: 'dörtte',
  5: 'beşte',
  6: 'altıda',
  7: 'yedide',
  8: 'sekizde',
  9: 'dokuzda',
  10: 'onda',
  11: 'on birde',
  12: 'on ikide',
};

const HOUR_ACCUSATIVE: Record<number, string> = {
  1: 'biri',
  2: 'ikiyi',
  3: 'üçü',
  4: 'dördü',
  5: 'beşi',
  6: 'altıyı',
  7: 'yediyi',
  8: 'sekizi',
  9: 'dokuzu',
  10: 'onu',
  11: 'on biri',
  12: 'on ikiyi',
};

const HOUR_DATIVE: Record<number, string> = {
  1: 'bire',
  2: 'ikiye',
  3: 'üçe',
  4: 'dörde',
  5: 'beşe',
  6: 'altıya',
  7: 'yediye',
  8: 'sekize',
  9: 'dokuza',
  10: 'ona',
  11: 'on bire',
  12: 'on ikiye',
};

const TENS_TR = ['', 'on', 'yirmi', 'otuz', 'kırk', 'elli'];
const ONES_TR = ['', 'bir', 'iki', 'üç', 'dört', 'beş', 'altı', 'yedi', 'sekiz', 'dokuz'];

export function numberToTurkish(n: number): string {
  if (n === 0) return 'sıfır';
  if (n < 10) return ONES_TR[n];
  if (n < 60) {
    const t = Math.floor(n / 10);
    const o = n % 10;
    return o === 0 ? TENS_TR[t] : `${TENS_TR[t]} ${ONES_TR[o]}`;
  }
  return String(n);
}

export interface TurkishTimeResult {
  digital: string;
  saatKac: string;
  saatKacta: string;
  periodTr: string;
  periodAr: string;
  ruleAr: string;
}

export function formatTurkishTime(hour24: number, minute: number): TurkishTimeResult {
  const safeH = Number.isFinite(hour24) ? Math.trunc(hour24) : 0;
  const safeM = Number.isFinite(minute) ? Math.trunc(minute) : 0;
  const h = ((safeH % 24) + 24) % 24;
  const m = Math.max(0, Math.min(59, safeM));
  const h12 = h % 12 === 0 ? 12 : h % 12;
  const nextH12 = h12 === 12 ? 1 : h12 + 1;

  const digital = `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;

  let periodTr = 'sabah';
  let periodAr = 'صباحاً';
  if (h >= 12 && h < 14) {
    periodTr = 'öğle';
    periodAr = 'ظهراً';
  } else if (h >= 14 && h < 18) {
    periodTr = 'öğleden sonra';
    periodAr = 'بعد الظهر';
  } else if (h >= 18 && h < 22) {
    periodTr = 'akşam';
    periodAr = 'مساءً';
  } else if (h >= 22 || h < 5) {
    periodTr = 'gece';
    periodAr = 'ليلاً';
  }

  if (m === 0) {
    return {
      digital,
      saatKac: `Saat ${HOUR_WORDS[h12]}.`,
      saatKacta: `Saat ${HOUR_LOCATIVE[h12]}.`,
      periodTr,
      periodAr,
      ruleAr: 'ساعة تامة: نذكر الرقم مباشرة مع "Saat kaç?"، ونضيف لاحقة (-dA / -tA) مع "Saat kaçta?".',
    };
  }

  if (m === 30) {
    return {
      digital,
      saatKac: `Saat ${HOUR_WORDS[h12]} buçuk.`,
      saatKacta: `Saat ${HOUR_WORDS[h12]} buçukta.`,
      periodTr,
      periodAr,
      ruleAr: 'النصف (buçuk): نذكر الساعة ثم كلمة buçuk، وعند تحديد الموعد تصبح buçukta بسبب حرف k.',
    };
  }

  if (m < 30) {
    const minLabel = m === 15 ? 'çeyrek' : numberToTurkish(m);
    return {
      digital,
      saatKac: `Saat ${HOUR_ACCUSATIVE[h12]} ${minLabel} geçiyor.`,
      saatKacta: `Saat ${HOUR_ACCUSATIVE[h12]} ${minLabel} geçe.`,
      periodTr,
      periodAr,
      ruleAr:
        'الدقائق بين 1 و 29 (و...): نضيف لاحقة المفعول به -(y)I إلى الساعة الحالية، ثم الدقائق، ثم geçiyor (للساعة الآن) أو geçe (للموعد).',
    };
  }

  const remaining = 60 - m;
  const remLabel = remaining === 15 ? 'çeyrek' : numberToTurkish(remaining);
  return {
    digital,
    saatKac: `Saat ${HOUR_DATIVE[nextH12]} ${remLabel} var.`,
    saatKacta: `Saat ${HOUR_DATIVE[nextH12]} ${remLabel} kala.`,
    periodTr,
    periodAr,
    ruleAr:
      'الدقائق بين 31 و 59 (إلا...): نأخذ الساعة القادمة ونضيف إليها لاحقة الاتجاه -(y)A، ثم الدقائق المتبقية، ثم var (للساعة الآن) أو kala (للموعد).',
  };
}
