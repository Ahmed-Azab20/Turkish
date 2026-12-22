export type AppTab = 'curriculum' | 'skills' | 'exams' | 'lab' | 'tutor';

export interface FormulaPart {
  text: string;
  role: 'stem' | 'harmony' | 'buffer' | 'change' | 'operator';
  note?: string;
}

export interface GrammarTable {
  title: string;
  headers: string[];
  rows: string[][];
  caption?: string;
}

export interface ExampleSentence {
  tr: string;
  ar: string;
  breakdown?: string;
}

export interface LessonException {
  title: string;
  detail: string;
  examples: string[];
}

export interface QuizQuestion {
  id: string;
  lessonId: string;
  unitId: number;
  type: 'mcq' | 'fill' | 'error';
  promptAr: string;
  promptTr?: string;
  options?: string[];
  answer: string;
  acceptedAnswers?: string[];
  explanationAr: string;
}

export interface SentenceExercise {
  id: string;
  unitId: number;
  lessonId: string;
  meaningAr: string;
  correctTokens: string[];
  hintAr: string;
}

export interface Lesson {
  id: string;
  unitId: number;
  order: number;
  titleAr: string;
  titleTr: string;
  summaryAr: string;
  keywords: string[];
  conceptAr: string[];
  formulas: {
    labelAr: string;
    parts: FormulaPart[];
    exampleTr: string;
    exampleAr: string;
  }[];
  tables: GrammarTable[];
  examples: ExampleSentence[];
  exceptions: LessonException[];
  examTipsAr: string[];
  quiz: QuizQuestion[];
}

export interface Unit {
  id: number;
  titleAr: string;
  titleTr: string;
  descriptionAr: string;
}

export interface VocabItem {
  tr: string;
  ar: string;
  category:
    | 'التحيات والتعارف'
    | 'الأفعال الأساسية'
    | 'العائلة والأشخاص'
    | 'الأماكن والمنزل'
    | 'الطعام والشراب'
    | 'الصفات والأضداد'
    | 'الوقت والأرقام'
    | 'الجسم والصحة';
  exampleTr: string;
  exampleAr: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  turkishSnippets?: { tr: string; ar?: string }[];
  relatedLessonIds?: string[];
  source: 'local' | 'gemini';
  timestamp: number;
}

export interface SrsCardState {
  box: number; // 1 (again) .. 5 (mastered)
  dueAt: number; // epoch ms
  reviews: number;
}

export interface ListeningExercise {
  id: string;
  unitId: number;
  lessonId: string;
  tr: string;
  ar: string;
  distractors: string[];
  grammarNoteAr: string;
}

export interface DialogueOption {
  tr: string;
  ar: string;
  isCorrect: boolean;
  feedbackAr: string;
}

export interface DialogueTurn {
  speakerAr: string;
  speakerTr: string;
  lineTr: string;
  lineAr: string;
  promptAr: string;
  options: DialogueOption[];
}

export interface RoleplayDialogue {
  id: string;
  unitId: number;
  titleAr: string;
  titleTr: string;
  settingAr: string;
  turns: DialogueTurn[];
}

export interface UnitCheatSheet {
  unitId: number;
  titleAr: string;
  titleTr: string;
  goldenRules: { ruleAr: string; formulaTr: string; exampleTr: string }[];
  quickTable: {
    headers: string[];
    rows: string[][];
  };
  examTrapsAr: string[];
}

export interface StoryWordGloss {
  ar: string;
  breakdown?: string;
}

export interface StoryQuestion {
  id: string;
  promptAr: string;
  options: string[];
  answer: string;
  explanationAr: string;
}

export interface GradedStory {
  id: string;
  unitId: number;
  titleTr: string;
  titleAr: string;
  levelNoteAr: string;
  paragraphsTr: string[];
  translationAr: string[];
  glossary: Record<string, StoryWordGloss>;
  questions: StoryQuestion[];
}

export interface WritingPrompt {
  id: string;
  unitId: number;
  titleAr: string;
  titleTr: string;
  instructionsAr: string;
  minWords: number;
  maxWords: number;
  helperPhrases: { tr: string; ar: string }[];
  sampleTr: string;
}

export interface ConfusableTrap {
  id: string;
  lessonId: string;
  titleAr: string;
  leftLabel: string;
  leftRuleAr: string;
  leftExampleTr: string;
  leftExampleAr: string;
  rightLabel: string;
  rightRuleAr: string;
  rightExampleTr: string;
  rightExampleAr: string;
  quickQuiz: {
    promptAr: string;
    options: string[];
    answer: string;
    explanationAr: string;
  };
}

export interface UserProgress {
  completedLessons: string[];
  bookmarkedLessons: string[];
  lessonScores: Record<string, { score: number; total: number }>;
  lessonNotes: Record<string, string>;
  examHistory: {
    id: string;
    examTitle: string;
    score: number;
    total: number;
    date: string;
  }[];
  mistakeIds: string[];
  srsCards: Record<string, SrsCardState>;
  completedDialogues: string[];
  completedStories: string[];
  listeningSolved: number;
  speakingSolved: number;
  streakDays: number;
  lastStudyDate: string;
  todayCount: number;
  dailyGoal: number;
  studentName: string;
}
