export interface AlphabetLetter {
  upper: string;
  lower: string;
  nameTr: string;
  soundAr: string;
  type: 'vowel-back' | 'vowel-front' | 'consonant';
  special?: boolean;
  exampleTr: string;
  exampleAr: string;
}

export const TURKISH_ALPHABET: AlphabetLetter[] = [
  { upper: 'A', lower: 'a', nameTr: 'a', soundAr: 'ألف مفخمة مفتوحة (مثل: قال)', type: 'vowel-back', exampleTr: 'Araba', exampleAr: 'سيارة' },
  { upper: 'B', lower: 'b', nameTr: 'be', soundAr: 'باء (مثل: باب)', type: 'consonant', exampleTr: 'Baba', exampleAr: 'أب' },
  { upper: 'C', lower: 'c', nameTr: 'ce', soundAr: 'جيم معطشة (مثل: جمل)', type: 'consonant', special: true, exampleTr: 'Cam', exampleAr: 'زجاج' },
  { upper: 'Ç', lower: 'ç', nameTr: 'çe', soundAr: 'تش (مثل: chair)', type: 'consonant', special: true, exampleTr: 'Çay', exampleAr: 'شاي' },
  { upper: 'D', lower: 'd', nameTr: 'de', soundAr: 'دال (مثل: دار)', type: 'consonant', exampleTr: 'Defter', exampleAr: 'دفتر' },
  { upper: 'E', lower: 'e', nameTr: 'e', soundAr: 'فتحة خفيفة مرققة (مثل: bed)', type: 'vowel-front', exampleTr: 'Ev', exampleAr: 'بيت' },
  { upper: 'F', lower: 'f', nameTr: 'fe', soundAr: 'فاء (مثل: فم)', type: 'consonant', exampleTr: 'Fincan', exampleAr: 'فنجان' },
  { upper: 'G', lower: 'g', nameTr: 'ge', soundAr: 'جيم مصرية (مثل: go)', type: 'consonant', exampleTr: 'Güneş', exampleAr: 'شمس' },
  { upper: 'Ğ', lower: 'ğ', nameTr: 'yumuşak ge', soundAr: 'لا ينطق لوحده، يمد الحرف الصوتي قبله ولا يأتي أبداً أول الكلمة', type: 'consonant', special: true, exampleTr: 'Dağ', exampleAr: 'جبل' },
  { upper: 'H', lower: 'h', nameTr: 'he', soundAr: 'هاء واضحة دائماً حتى آخر الكلمة', type: 'consonant', exampleTr: 'Hava', exampleAr: 'هواء / طقس' },
  { upper: 'I', lower: 'ı', nameTr: 'ı', soundAr: 'كسرة مفخمة من الحلق بدون نقطة (تذكر: الكبير I بدون نقطة)', type: 'vowel-back', special: true, exampleTr: 'Işık', exampleAr: 'ضوء' },
  { upper: 'İ', lower: 'i', nameTr: 'i', soundAr: 'كسرة خفيفة مرققة بنقطة (تذكر: الكبير İ بنقطة)', type: 'vowel-front', special: true, exampleTr: 'İstanbul', exampleAr: 'إسطنبول' },
  { upper: 'J', lower: 'j', nameTr: 'je', soundAr: 'جيم فرنسية ناعمة (مثل: measure)', type: 'consonant', exampleTr: 'Japonya', exampleAr: 'اليابان' },
  { upper: 'K', lower: 'k', nameTr: 'ke', soundAr: 'كاف (مفخمة قليلاً مع الحروف الثقيلة ومرققة مع الخفيفة)', type: 'consonant', exampleTr: 'Kitap', exampleAr: 'كتاب' },
  { upper: 'L', lower: 'l', nameTr: 'le', soundAr: 'لام', type: 'consonant', exampleTr: 'Limon', exampleAr: 'ليمون' },
  { upper: 'M', lower: 'm', nameTr: 'me', soundAr: 'ميم', type: 'consonant', exampleTr: 'Masa', exampleAr: 'طاولة' },
  { upper: 'N', lower: 'n', nameTr: 'ne', soundAr: 'نون', type: 'consonant', exampleTr: 'Nar', exampleAr: 'رمان' },
  { upper: 'O', lower: 'o', nameTr: 'o', soundAr: 'ضمة مفخمة مفتوحة (مثل: more)', type: 'vowel-back', exampleTr: 'Okul', exampleAr: 'مدرسة' },
  { upper: 'Ö', lower: 'ö', nameTr: 'ö', soundAr: 'صوت e مع ضم الشفتين كأنك تنطق o', type: 'vowel-front', special: true, exampleTr: 'Öğrenci', exampleAr: 'طالب' },
  { upper: 'P', lower: 'p', nameTr: 'pe', soundAr: 'باء ثقيلة بهواء (مثل: pen)', type: 'consonant', exampleTr: 'Para', exampleAr: 'نقود' },
  { upper: 'R', lower: 'r', nameTr: 're', soundAr: 'راء واضحة', type: 'consonant', exampleTr: 'Resim', exampleAr: 'صورة' },
  { upper: 'S', lower: 's', nameTr: 'se', soundAr: 'سين', type: 'consonant', exampleTr: 'Su', exampleAr: 'ماء' },
  { upper: 'Ş', lower: 'ş', nameTr: 'şe', soundAr: 'شين (مثل: شمس)', type: 'consonant', special: true, exampleTr: 'Şehir', exampleAr: 'مدينة' },
  { upper: 'T', lower: 't', nameTr: 'te', soundAr: 'تاء', type: 'consonant', exampleTr: 'Telefon', exampleAr: 'هاتف' },
  { upper: 'U', lower: 'u', nameTr: 'u', soundAr: 'ضمة ثقيلة مضمومة (مثل: moon)', type: 'vowel-back', exampleTr: 'Uçak', exampleAr: 'طائرة' },
  { upper: 'Ü', lower: 'ü', nameTr: 'ü', soundAr: 'صوت i مع ضم الشفتين (مثل u الفرنسية)', type: 'vowel-front', special: true, exampleTr: 'Üzüm', exampleAr: 'عنب' },
  { upper: 'V', lower: 'v', nameTr: 've', soundAr: 'فاء منقوطة (مثل: very)', type: 'consonant', exampleTr: 'Vazo', exampleAr: 'مزهرية' },
  { upper: 'Y', lower: 'y', nameTr: 'ye', soundAr: 'ياء (مثل: yes)', type: 'consonant', exampleTr: 'Yemek', exampleAr: 'طعام' },
  { upper: 'Z', lower: 'z', nameTr: 'ze', soundAr: 'زاي (مثل: زهرة)', type: 'consonant', exampleTr: 'Zaman', exampleAr: 'وقت' },
];
