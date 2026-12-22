import React, { useState, useEffect, useMemo, useCallback } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Clock,
  RotateCcw,
  Shuffle,
  Volume2,
  XCircle,
} from 'lucide-react';
import { UNITS } from '../data/units';
import { ALL_QUESTIONS, SENTENCE_EXERCISES } from '../data/examsAndVocab';
import { getLessonById } from '../data/allLessons';
import type { QuizQuestion, UserProgress } from '../types';
import { toTrLower } from '../engine/turkishMorphology';
import { speakTurkish } from '../utils/speech';
import {
  playCelebrationChord,
  playCorrectChime,
  playWrongTone,
} from '../utils/sounds';
import { TurkishKeyboardBar } from './TurkishKeyboardBar';

interface ExamsViewProps {
  progress: UserProgress;
  onAddExamRecord: (title: string, score: number, total: number) => void;
  onRecordMistake: (questionId: string) => void;
  onClearMistake: (questionId: string) => void;
  onJumpToLesson: (lessonId: string) => void;
}

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function isAnswerCorrect(q: QuizQuestion, userVal: string): boolean {
  const cleanUser = toTrLower(userVal || '');
  const valid = [q.answer, ...(q.acceptedAnswers || [])].map(toTrLower);
  return valid.includes(cleanUser);
}

export const ExamsView: React.FC<ExamsViewProps> = ({
  progress,
  onAddExamRecord,
  onRecordMistake,
  onClearMistake,
  onJumpToLesson,
}) => {
  const [subMode, setSubMode] = useState<'exams' | 'sentences'>('exams');

  // Active exam runner state
  const [activeExam, setActiveExam] = useState<{
    title: string;
    questions: QuizQuestion[];
    timedSeconds: number | null;
  } | null>(null);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState<number | null>(null);

  // Sentence builder state
  const [sentenceUnitFilter, setSentenceUnitFilter] = useState<number>(0);
  const [sentenceIdx, setSentenceIdx] = useState(0);
  const [placedIndices, setPlacedIndices] = useState<number[]>([]);
  const [sentenceChecked, setSentenceChecked] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [showHint, setShowHint] = useState(false);

  const filteredSentences = useMemo(() => {
    if (sentenceUnitFilter === 0) return SENTENCE_EXERCISES;
    return SENTENCE_EXERCISES.filter((s) => s.unitId === sentenceUnitFilter);
  }, [sentenceUnitFilter]);

  const activeSentence =
    filteredSentences[sentenceIdx % Math.max(1, filteredSentences.length)] ||
    SENTENCE_EXERCISES[0];

  const shuffledTokens = useMemo(() => {
    const indexed = activeSentence.correctTokens.map((text, idx) => ({ text, idx }));
    // Deterministic shuffle per sentence id so order changes cleanly
    const seed = activeSentence.id.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);
    return indexed.sort((a, b) => {
      const ha = ((a.idx + 1) * 37 + seed) % 19;
      const hb = ((b.idx + 1) * 37 + seed) % 19;
      return ha - hb;
    });
  }, [activeSentence]);

  const resetSentenceState = () => {
    setPlacedIndices([]);
    setSentenceChecked('idle');
    setShowHint(false);
  };

  const finishExam = useCallback(() => {
    if (!activeExam || submitted) return;
    let score = 0;
    activeExam.questions.forEach((q) => {
      const ok = isAnswerCorrect(q, answers[q.id] || '');
      if (ok) {
        score += 1;
        onClearMistake(q.id);
      } else {
        onRecordMistake(q.id);
      }
    });
    onAddExamRecord(activeExam.title, score, activeExam.questions.length);
    if (score / Math.max(1, activeExam.questions.length) >= 0.6) {
      playCelebrationChord();
    }
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeExam, submitted, answers, onClearMistake, onRecordMistake, onAddExamRecord]);

  // Countdown timer for timed exams
  useEffect(() => {
    if (!activeExam || submitted || secondsLeft === null) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((s) => {
        if (s === null) return null;
        if (s <= 1) {
          window.clearInterval(timer);
          window.setTimeout(() => finishExam(), 0);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [activeExam, submitted, secondsLeft, finishExam]);

  // Keyboard shortcuts during an active exam (1-4 for options, arrows for navigation)
  useEffect(() => {
    if (!activeExam || submitted) return;
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      const q = activeExam.questions[currentIdx];
      if (!q) return;

      if (['1', '2', '3', '4'].includes(e.key) && q.type !== 'fill' && q.options) {
        const optIdx = Number(e.key) - 1;
        if (q.options[optIdx]) {
          e.preventDefault();
          setAnswers((prev) => ({ ...prev, [q.id]: q.options![optIdx] }));
        }
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setCurrentIdx((i) => Math.min(activeExam.questions.length - 1, i + 1));
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setCurrentIdx((i) => Math.max(0, i - 1));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeExam, submitted, currentIdx]);

  const startExam = (
    title: string,
    pool: QuizQuestion[],
    count: number,
    timedMinutes: number | null = null
  ) => {
    const picked = shuffleArray(pool).slice(0, Math.min(count, pool.length));
    if (picked.length === 0) return;
    setActiveExam({
      title,
      questions: picked,
      timedSeconds: timedMinutes ? timedMinutes * 60 : null,
    });
    setCurrentIdx(0);
    setAnswers({});
    setSubmitted(false);
    setSecondsLeft(timedMinutes ? timedMinutes * 60 : null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const mistakeQuestions = useMemo(
    () => ALL_QUESTIONS.filter((q) => progress.mistakeIds.includes(q.id)),
    [progress.mistakeIds]
  );

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  // =========================================================
  // ACTIVE EXAM RUNNER VIEW
  // =========================================================
  if (activeExam) {
    if (submitted) {
      const score = activeExam.questions.filter((q) =>
        isAnswerCorrect(q, answers[q.id] || '')
      ).length;
      const total = activeExam.questions.length;
      const pct = Math.round((score / total) * 100);
      const passed = pct >= 60;

      // Unit breakdown
      const unitStats = UNITS.map((u) => {
        const qs = activeExam.questions.filter((q) => q.unitId === u.id);
        const right = qs.filter((q) => isAnswerCorrect(q, answers[q.id] || '')).length;
        return { unit: u, total: qs.length, right };
      }).filter((x) => x.total > 0);

      return (
        <div className="workspace-surface">
          <div className="lab-toolbar">
            <div>
              <h1>نتيجة: {activeExam.title}</h1>
              <p className="muted" style={{ marginBottom: 0 }}>
                {passed
                  ? pct >= 85
                    ? 'مستوى ممتاز! أنت جاهز تماماً لاجتياز امتحان A1 بجدارة.'
                    : 'نتيجة جيدة وتخطيت درجة النجاح (60%). راجع الأسئلة الخاطئة بالأسفل لترفع درجتك.'
                  : 'تحتاج لمراجعة الدروس التي أخطأت بها أدناه ثم إعادة الامتحان. كل أخطائك حُفظت تلقائياً في بنك الأخطاء.'}
              </p>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setActiveExam(null)}
              >
                <ArrowRight size={16} />
                <span>العودة لقائمة الامتحانات</span>
              </button>
              <button
                type="button"
                className="btn-primary"
                onClick={() =>
                  startExam(
                    activeExam.title,
                    activeExam.questions,
                    activeExam.questions.length,
                    activeExam.timedSeconds ? activeExam.timedSeconds / 60 : null
                  )
                }
              >
                <RotateCcw size={16} />
                <span>إعادة الامتحان</span>
              </button>
            </div>
          </div>

          {/* Score Summary Strip */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '1rem',
              marginBottom: '1.75rem',
            }}
          >
            <div
              className="formula-block"
              style={{
                borderRightColor: passed
                  ? 'var(--accent-emerald)'
                  : 'var(--accent-crimson)',
                marginBottom: 0,
              }}
            >
              <div className="text-sm muted">الدرجة النهائية</div>
              <div
                className="num"
                style={{
                  fontSize: '1.75rem',
                  fontWeight: 800,
                  color: passed ? 'var(--accent-emerald)' : 'var(--accent-crimson)',
                }}
              >
                {score} / {total} ({pct}%)
              </div>
            </div>

            {unitStats.map((st) => (
              <div key={st.unit.id} className="formula-block" style={{ marginBottom: 0 }}>
                <div className="text-sm muted">الوحدة {st.unit.id}</div>
                <div className="num" style={{ fontSize: 'var(--text-heading)', fontWeight: 700 }}>
                  {st.right} / {st.total}
                </div>
              </div>
            ))}
          </div>

          <h2>مراجعة تفصيلية لجميع الإجابات</h2>
          {activeExam.questions.map((q, idx) => {
            const userVal = answers[q.id] || '(لم تُجب)';
            const ok = isAnswerCorrect(q, answers[q.id] || '');
            const lesson = getLessonById(q.lessonId);

            return (
              <div key={q.id} className="quiz-question-card">
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.75rem',
                    marginBottom: '0.45rem',
                  }}
                >
                  <strong>
                    س{idx + 1}: {q.promptAr}
                  </strong>
                  {ok ? (
                    <CheckCircle2 size={20} style={{ color: 'var(--accent-emerald)', flexShrink: 0 }} />
                  ) : (
                    <XCircle size={20} style={{ color: 'var(--accent-crimson)', flexShrink: 0 }} />
                  )}
                </div>

                {q.promptTr && (
                  <div className="tr-block" style={{ fontWeight: 700, marginBottom: '0.45rem' }}>
                    {q.promptTr}
                  </div>
                )}

                <div className={`feedback-strip ${ok ? 'correct' : 'wrong'}`}>
                  <div>
                    إجابتك: <span className="tr">{userVal}</span>
                    {!ok && (
                      <>
                        {' | '}الإجابة الصحيحة:{' '}
                        <span className="tr" style={{ color: 'var(--accent-emerald)' }}>
                          {q.answer}
                        </span>
                      </>
                    )}
                  </div>
                  <div style={{ marginTop: '0.3rem' }}>{q.explanationAr}</div>
                </div>

                {lesson && !ok && (
                  <div style={{ marginTop: '0.6rem' }}>
                    <button
                      type="button"
                      className="btn-ghost"
                      onClick={() => onJumpToLesson(lesson.id)}
                    >
                      راجع درس: {lesson.titleAr}
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      );
    }

    // Ongoing Exam View
    const q = activeExam.questions[currentIdx];
    const total = activeExam.questions.length;
    const answeredCount = Object.values(answers).filter((v) => v.trim().length > 0).length;

    return (
      <div className="workspace-surface">
        <div className="lab-toolbar">
          <div>
            <h1 style={{ marginBottom: '0.2rem' }}>{activeExam.title}</h1>
            <div className="text-sm muted num">
              السؤال {currentIdx + 1} من {total} (أجبت على {answeredCount} من {total})
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
            {secondsLeft !== null && (
              <div
                className="num"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  fontWeight: 700,
                  color: secondsLeft < 120 ? 'var(--accent-crimson)' : 'var(--accent-primary)',
                }}
              >
                <Clock size={17} />
                <span>{formatTimer(secondsLeft)}</span>
              </div>
            )}

            <button
              type="button"
              className="btn-secondary"
              onClick={() => setActiveExam(null)}
            >
              خروج
            </button>

            <button type="button" className="btn-primary" onClick={finishExam}>
              تسليم الامتحان وتصحيح الإجابات
            </button>
          </div>
        </div>

        {/* Question Progress Bar */}
        <div
          style={{
            height: 6,
            backgroundColor: 'var(--bg-subtle)',
            borderRadius: 99,
            overflow: 'hidden',
            marginBottom: '1.5rem',
          }}
        >
          <div
            className="progress-fill"
            style={{ width: `${((currentIdx + 1) / total) * 100}%` }}
          />
        </div>

        {/* Question Card */}
        <div className="quiz-question-card" style={{ padding: '1.5rem' }}>
          <h2 style={{ marginBottom: '0.6rem' }}>{q.promptAr}</h2>
          {q.promptTr && (
            <div
              className="tr-block"
              style={{
                fontSize: 'var(--text-heading)',
                fontWeight: 700,
                color: 'var(--accent-primary)',
                marginBottom: '1rem',
              }}
            >
              {q.promptTr}
            </div>
          )}

          {q.type !== 'fill' && q.options ? (
            <div className="quiz-options-grid">
              {q.options.map((opt) => {
                const selected = answers[q.id] === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    className={`option-btn ${selected ? 'selected' : ''}`}
                    onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt }))}
                  >
                    <span className={/^[a-zA-ZçÇğĞıİöÖşŞüÜ0-9'".,!?/\s-]+$/.test(opt) ? 'tr' : ''}>
                      {opt}
                    </span>
                  </button>
                );
              })}
            </div>
          ) : (
            <div>
              <div className="fill-input-row">
                <input
                  type="text"
                  className="tr-input"
                  placeholder="اكتب الإجابة بالتركية..."
                  value={answers[q.id] || ''}
                  onChange={(e) =>
                    setAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))
                  }
                />
              </div>
              <TurkishKeyboardBar
                onInsert={(ch) =>
                  setAnswers((prev) => ({
                    ...prev,
                    [q.id]: (prev[q.id] || '') + ch,
                  }))
                }
              />
            </div>
          )}
        </div>

        {/* Navigation Footer */}
        <div className="lesson-footer-nav">
          <button
            type="button"
            className="btn-secondary"
            disabled={currentIdx === 0}
            onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
          >
            السؤال السابق
          </button>

          <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap', justifyContent: 'center' }}>
            {activeExam.questions.map((item, i) => {
              const hasAns = (answers[item.id] || '').trim().length > 0;
              return (
                <button
                  key={item.id}
                  type="button"
                  className="tr-kb-key num"
                  style={{
                    backgroundColor:
                      i === currentIdx
                        ? 'var(--accent-primary)'
                        : hasAns
                          ? 'var(--accent-primary-soft)'
                          : 'var(--bg-surface)',
                    color:
                      i === currentIdx
                        ? '#ffffff'
                        : hasAns
                          ? 'var(--accent-primary)'
                          : 'var(--text-muted)',
                    borderColor:
                      i === currentIdx ? 'var(--accent-primary)' : 'var(--border-hairline)',
                  }}
                  onClick={() => setCurrentIdx(i)}
                >
                  {i + 1}
                </button>
              );
            })}
          </div>

          {currentIdx < total - 1 ? (
            <button
              type="button"
              className="btn-primary"
              onClick={() => setCurrentIdx((i) => Math.min(total - 1, i + 1))}
            >
              السؤال التالي
            </button>
          ) : (
            <button type="button" className="btn-primary" onClick={finishExam}>
              إنهاء وتصحيح
            </button>
          )}
        </div>
      </div>
    );
  }

  // =========================================================
  // MAIN EXAMS CATALOG & SENTENCE BUILDER HUB
  // =========================================================
  return (
    <div className="workspace-surface">
      <div className="lab-toolbar">
        <div>
          <h1>مركز الامتحانات والتدريبات العملية</h1>
          <p className="muted" style={{ marginBottom: 0 }}>
            أكثر من {ALL_QUESTIONS.length} سؤالاً شاملاً لكل قواعد A1، مع امتحان TÖMER النهائي وتدريبات تركيب الجمل وبنك الأخطاء.
          </p>
        </div>

        <div className="segmented-control" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={subMode === 'exams'}
            className={`segmented-item ${subMode === 'exams' ? 'active' : ''}`}
            onClick={() => setSubMode('exams')}
          >
            الامتحانات الشاملة
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={subMode === 'sentences'}
            className={`segmented-item ${subMode === 'sentences' ? 'active' : ''}`}
            onClick={() => setSubMode('sentences')}
          >
            تركيب الجمل التركية (20)
          </button>
        </div>
      </div>

      {subMode === 'exams' ? (
        <div>
          {/* Featured TÖMER Mock Final Exam Banner */}
          <div className="exam-banner">
            <div>
              <h2 style={{ color: '#ffffff', marginBottom: '0.35rem' }}>
                امتحان TÖMER A1 الشامل (محاكاة الاختبار النهائي)
              </h2>
              <p>
                50 سؤالاً عشوائياً تغطي جميع الوحدات الست (التوافق الصوتي، الأزمنة، حروف الجر، الملكية، الإضافة، الساعة، والروابط) مع مؤقت 40 دقيقة وتقرير تفصيلي لكل وحدة.
              </p>
            </div>
            <button
              type="button"
              className="btn-primary"
              onClick={() =>
                startExam('امتحان TÖMER A1 الشامل (50 سؤالاً)', ALL_QUESTIONS, 50, 40)
              }
            >
              ابدأ الامتحان الشامل الآن
            </button>
          </div>

          {/* Mistake Review Bank + Specialized Drills */}
          <div
            className="exam-catalog-grid"
            style={{ marginBottom: '2rem' }}
          >
            <div
              className="exam-row-card"
              style={{
                borderRight: '4px solid var(--accent-crimson)',
              }}
            >
              <div>
                <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                  <AlertCircle size={18} style={{ color: 'var(--accent-crimson)' }} />
                  <span>بنك الأخطاء للمراجعة ({mistakeQuestions.length})</span>
                </h3>
                <p className="text-sm muted" style={{ marginBottom: 0 }}>
                  {mistakeQuestions.length > 0
                    ? 'تدرب فقط على الأسئلة التي أخطأت فيها سابقاً حتى تتقنها وتختفي من القائمة.'
                    : 'رائع! لا توجد لديك أخطاء مسجلة حالياً. أي خطأ في الدروس أو الامتحانات يُحفظ هنا تلقائياً.'}
                </p>
              </div>
              <button
                type="button"
                className="btn-secondary"
                disabled={mistakeQuestions.length === 0}
                onClick={() =>
                  startExam('مراجعة بنك الأخطاء', mistakeQuestions, mistakeQuestions.length, null)
                }
              >
                تدرب على أخطائي
              </button>
            </div>

            <div className="exam-row-card">
              <div>
                <h3>اختبار اكتشف الخطأ وأفخاخ A1</h3>
                <p className="text-sm muted" style={{ marginBottom: 0 }}>
                  يركز على الجمل المخادعة وأكثر الأخطاء الإملائية والنحوية شيوعاً في اختبارات التركية.
                </p>
              </div>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => {
                  const pool = ALL_QUESTIONS.filter((q) => q.type === 'error' || q.type === 'fill');
                  startExam('اختبار الأفخاخ والكتابة الإملائية', pool, pool.length, null);
                }}
              >
                ابدأ الاختبار ({ALL_QUESTIONS.filter((q) => q.type === 'error' || q.type === 'fill').length} سؤالاً)
              </button>
            </div>

            <div className="exam-row-card">
              <div>
                <h3>اختبار سريع منوع (15 سؤالاً)</h3>
                <p className="text-sm muted" style={{ marginBottom: 0 }}>
                  مراجعة يومية سريعة تختار 15 سؤالاً مختلفاً من كامل المنهج في أقل من 10 دقائق.
                </p>
              </div>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => startExam('اختبار يومي سريع (15 سؤالاً)', ALL_QUESTIONS, 15, 10)}
              >
                <Shuffle size={15} />
                <span>ابدأ اختباراً عشوائياً</span>
              </button>
            </div>
          </div>

          {/* 6 Unit Exams */}
          <h2>امتحانات الوحدات الدراسية (6 وحدات)</h2>
          <div className="exam-catalog-grid" style={{ marginBottom: '2rem' }}>
            {UNITS.map((unit) => {
              const unitPool = ALL_QUESTIONS.filter((q) => q.unitId === unit.id);
              return (
                <div key={unit.id} className="exam-row-card">
                  <div>
                    <h3 style={{ marginBottom: '0.25rem' }}>{unit.titleAr}</h3>
                    <div className="text-sm tr" style={{ color: 'var(--accent-primary)', marginBottom: '0.4rem' }}>
                      {unit.titleTr}
                    </div>
                    <p className="text-sm muted" style={{ marginBottom: 0 }}>
                      {unit.descriptionAr}
                    </p>
                  </div>
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() =>
                      startExam(
                        `امتحان ${unit.titleAr}`,
                        unitPool,
                        unitPool.length,
                        15
                      )
                    }
                  >
                    ابدأ امتحان الوحدة ({unitPool.length} سؤالاً)
                  </button>
                </div>
              );
            })}
          </div>

          {/* Past Exam History */}
          {progress.examHistory.length > 0 && (
            <div>
              <h2>سجل امتحاناتك السابقة</h2>
              <div className="table-wrap">
                <table className="grammar-table">
                  <thead>
                    <tr>
                      <th>الامتحان</th>
                      <th>الدرجة</th>
                      <th>النسبة</th>
                      <th>التاريخ</th>
                    </tr>
                  </thead>
                  <tbody>
                    {progress.examHistory.map((rec) => {
                      const p = Math.round((rec.score / rec.total) * 100);
                      return (
                        <tr key={rec.id}>
                          <td style={{ fontWeight: 600 }}>{rec.examTitle}</td>
                          <td className="num">
                            {rec.score} / {rec.total}
                          </td>
                          <td
                            className="num"
                            style={{
                              fontWeight: 700,
                              color: p >= 60 ? 'var(--accent-emerald)' : 'var(--accent-crimson)',
                            }}
                          >
                            {p}%
                          </td>
                          <td className="num muted">{rec.date}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* SENTENCE BUILDER MODE */
        <div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1rem',
              flexWrap: 'wrap',
              marginBottom: '1.25rem',
            }}
          >
            <div>
              <h2 style={{ marginBottom: '0.2rem' }}>
                رتب الكلمات لتكوين جملة تركية صحيحة (ترتيب SOV)
              </h2>
              <p className="text-sm muted" style={{ marginBottom: 0 }}>
                اضغط على الكلمات التركية بالترتيب الصحيح لتدريب عقلك على بناء الجمل التركية بطلاقة.
              </p>
            </div>

            <select
              value={sentenceUnitFilter}
              onChange={(e) => {
                setSentenceUnitFilter(Number(e.target.value));
                setSentenceIdx(0);
                resetSentenceState();
              }}
              style={{
                padding: '0.45rem 0.85rem',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--border-strong)',
                backgroundColor: 'var(--bg-surface)',
                fontSize: 'var(--text-sm)',
                fontWeight: 600,
              }}
            >
              <option value={0}>جميع الوحدات ({SENTENCE_EXERCISES.length} جملة)</option>
              {UNITS.map((u) => (
                <option key={u.id} value={u.id}>
                  الوحدة {u.id}: {u.titleTr}
                </option>
              ))}
            </select>
          </div>

          <div className="quiz-box">
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '0.75rem',
                gap: '1rem',
              }}
            >
              <span className="text-sm muted num">
                جملة {(sentenceIdx % filteredSentences.length) + 1} من {filteredSentences.length}
              </span>
              <button
                type="button"
                className="btn-ghost"
                onClick={() => setShowHint((h) => !h)}
              >
                {showHint ? 'إخفاء التلميح' : 'إظهار تلميح القاعدة'}
              </button>
            </div>

            <div
              style={{
                fontSize: 'var(--text-heading)',
                fontWeight: 700,
                marginBottom: '0.45rem',
              }}
            >
              {activeSentence.meaningAr}
            </div>

            {showHint && (
              <p className="text-sm" style={{ color: 'var(--accent-primary)', marginBottom: '0.5rem' }}>
                تلميح: {activeSentence.hintAr}
              </p>
            )}

            {/* Answer Zone */}
            <div className="sentence-dropzone">
              {placedIndices.length === 0 ? (
                <span className="text-sm muted" style={{ direction: 'rtl', width: '100%' }}>
                  اضغط على الكلمات بالأسفل لتكوين الجملة هنا...
                </span>
              ) : (
                placedIndices.map((shufPos, orderPos) => (
                  <button
                    key={`${shufPos}-${orderPos}`}
                    type="button"
                    className="token-btn placed"
                    onClick={() => {
                      setPlacedIndices((prev) => prev.filter((_, idx) => idx !== orderPos));
                      setSentenceChecked('idle');
                    }}
                  >
                    {shuffledTokens[shufPos].text}
                  </button>
                ))
              )}
            </div>

            {/* Word Bank */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.5rem',
                direction: 'ltr',
                marginBottom: '1.25rem',
              }}
            >
              {shuffledTokens.map((tok, shufPos) => {
                const used = placedIndices.includes(shufPos);
                return (
                  <button
                    key={shufPos}
                    type="button"
                    className="token-btn"
                    disabled={used}
                    style={used ? { opacity: 0.35, cursor: 'default' } : undefined}
                    onClick={() => {
                      setPlacedIndices((prev) => [...prev, shufPos]);
                      setSentenceChecked('idle');
                    }}
                  >
                    {tok.text}
                  </button>
                );
              })}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn-primary"
                disabled={placedIndices.length !== activeSentence.correctTokens.length}
                onClick={() => {
                  const built = placedIndices.map((p) => shuffledTokens[p].text).join(' ');
                  const target = activeSentence.correctTokens.join(' ');
                  setSentenceChecked(built === target ? 'correct' : 'wrong');
                  if (built === target) {
                    playCorrectChime();
                    speakTurkish(target, 0.9);
                  } else {
                    playWrongTone();
                  }
                }}
              >
                تحقق من الترتيب
              </button>

              <button
                type="button"
                className="btn-secondary"
                onClick={() => {
                  setPlacedIndices([]);
                  setSentenceChecked('idle');
                }}
              >
                مسح
              </button>

              <button
                type="button"
                className="btn-secondary"
                onClick={() => {
                  setSentenceIdx((i) => (i + 1) % filteredSentences.length);
                  resetSentenceState();
                }}
              >
                الجملة التالية
              </button>
            </div>

            {sentenceChecked !== 'idle' && (
              <div
                className={`feedback-strip ${sentenceChecked}`}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '1rem',
                }}
              >
                <div>
                  <strong>
                    {sentenceChecked === 'correct'
                      ? 'ممتاز! تركيب الجملة صحيح 100%: '
                      : 'الترتيب غير دقيق. الجملة الصحيحة هي: '}
                  </strong>
                  <span className="tr">{activeSentence.correctTokens.join(' ')}</span>
                </div>
                <button
                  type="button"
                  className="icon-audio-btn"
                  onClick={() => speakTurkish(activeSentence.correctTokens.join(' '), 0.9)}
                  title="استمع للجملة"
                >
                  <Volume2 size={16} />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
