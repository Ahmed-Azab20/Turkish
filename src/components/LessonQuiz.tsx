import React, { useState } from 'react';
import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import type { QuizQuestion } from '../types';
import { toTrLower } from '../engine/turkishMorphology';
import {
  playCelebrationChord,
  playCorrectChime,
  playWrongTone,
} from '../utils/sounds';
import { TurkishKeyboardBar } from './TurkishKeyboardBar';

interface LessonQuizProps {
  lessonId: string;
  questions: QuizQuestion[];
  onComplete: (score: number, total: number) => void;
  onMistake: (questionId: string) => void;
  onClearMistake: (questionId: string) => void;
}

export const LessonQuiz: React.FC<LessonQuizProps> = ({
  questions,
  onComplete,
  onMistake,
  onClearMistake,
}) => {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [reported, setReported] = useState(false);

  const isCorrect = (q: QuizQuestion, userVal: string): boolean => {
    const cleanUser = toTrLower(userVal);
    const validSet = [q.answer, ...(q.acceptedAnswers || [])].map(toTrLower);
    return validSet.includes(cleanUser);
  };

  const handleSelectOption = (q: QuizQuestion, option: string) => {
    if (checked[q.id]) return;
    const nextAnswers = { ...answers, [q.id]: option };
    const nextChecked = { ...checked, [q.id]: true };
    setAnswers(nextAnswers);
    setChecked(nextChecked);

    if (isCorrect(q, option)) {
      playCorrectChime();
      onClearMistake(q.id);
    } else {
      playWrongTone();
      onMistake(q.id);
    }

    if (Object.keys(nextChecked).length === questions.length && !reported) {
      const score = questions.filter((item) =>
        isCorrect(item, nextAnswers[item.id] || '')
      ).length;
      setReported(true);
      if (score / questions.length >= 0.75) playCelebrationChord();
      onComplete(score, questions.length);
    }
  };

  const handleSubmitFill = (q: QuizQuestion) => {
    const val = (answers[q.id] || '').trim();
    if (!val || checked[q.id]) return;
    const nextChecked = { ...checked, [q.id]: true };
    setChecked(nextChecked);

    if (isCorrect(q, val)) {
      playCorrectChime();
      onClearMistake(q.id);
    } else {
      playWrongTone();
      onMistake(q.id);
    }

    if (Object.keys(nextChecked).length === questions.length && !reported) {
      const score = questions.filter((item) =>
        isCorrect(item, answers[item.id] || '')
      ).length;
      setReported(true);
      onComplete(score, questions.length);
    }
  };

  const handleReset = () => {
    setAnswers({});
    setChecked({});
    setReported(false);
  };

  const answeredCount = Object.keys(checked).length;
  const correctCount = questions.filter(
    (q) => checked[q.id] && isCorrect(q, answers[q.id] || '')
  ).length;

  return (
    <div className="quiz-box">
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
          flexWrap: 'wrap',
          marginBottom: '1rem',
        }}
      >
        <div>
          <h2 style={{ marginBottom: '0.2rem' }}>اختبر فهمك للدرس الآن</h2>
          <p className="text-sm muted" style={{ marginBottom: 0 }}>
            أجب على الأسئلة الأربعة لتثبيت القاعدة وتسجيل إتمام الدرس تلقائياً.
          </p>
        </div>

        {answeredCount > 0 && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <span className="text-sm num" style={{ fontWeight: 700 }}>
              النتيجة: {correctCount} / {questions.length}
            </span>
            <button type="button" className="btn-ghost" onClick={handleReset}>
              <RotateCcw size={15} />
              <span>إعادة</span>
            </button>
          </div>
        )}
      </div>

      {questions.map((q, idx) => {
        const isChecked = !!checked[q.id];
        const userVal = answers[q.id] || '';
        const right = isChecked && isCorrect(q, userVal);

        return (
          <div key={q.id} className="quiz-question-card">
            <div style={{ fontWeight: 600, marginBottom: '0.35rem' }}>
              <span className="num" style={{ color: 'var(--accent-primary)', marginLeft: '0.35rem' }}>
                س{idx + 1}:
              </span>
              {q.promptAr}
            </div>

            {q.promptTr && (
              <div
                className="tr-block"
                style={{
                  fontWeight: 700,
                  color: 'var(--accent-primary)',
                  marginBottom: '0.5rem',
                }}
              >
                {q.promptTr}
              </div>
            )}

            {q.type !== 'fill' && q.options ? (
              <div className="quiz-options-grid">
                {q.options.map((opt) => {
                  const chosen = userVal === opt;
                  const optIsAnswer = isCorrect(q, opt);
                  let cls = 'option-btn';
                  if (isChecked) {
                    if (optIsAnswer) cls += ' correct';
                    else if (chosen) cls += ' wrong';
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      className={cls}
                      disabled={isChecked}
                      onClick={() => handleSelectOption(q, opt)}
                    >
                      <span className={/^[a-zA-ZçÇğĞıİöÖşŞüÜ0-9'".,!?/\s-]+$/.test(opt) ? 'tr' : ''}>
                        {opt}
                      </span>
                      {isChecked && optIsAnswer && <CheckCircle2 size={17} />}
                      {isChecked && chosen && !optIsAnswer && <XCircle size={17} />}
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
                    value={userVal}
                    disabled={isChecked}
                    onChange={(e) =>
                      setAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))
                    }
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleSubmitFill(q);
                    }}
                  />
                  {!isChecked && (
                    <button
                      type="button"
                      className="btn-primary"
                      onClick={() => handleSubmitFill(q)}
                    >
                      تحقق
                    </button>
                  )}
                </div>
                {!isChecked && (
                  <TurkishKeyboardBar
                    onInsert={(ch) =>
                      setAnswers((prev) => ({
                        ...prev,
                        [q.id]: (prev[q.id] || '') + ch,
                      }))
                    }
                  />
                )}
              </div>
            )}

            {isChecked && (
              <div className={`feedback-strip ${right ? 'correct' : 'wrong'}`}>
                <strong>
                  {right
                    ? 'إجابة صحيحة! '
                    : `إجابة غير دقيقة. الصواب هو: ${q.answer}: `}
                </strong>
                <span>{q.explanationAr}</span>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
