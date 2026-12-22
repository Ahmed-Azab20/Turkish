import React, { useState } from 'react';
import { CheckCircle2, Volume2, XCircle } from 'lucide-react';
import { CONFUSABLE_TRAPS } from '../data/readingWritingConfusables';
import { speakTurkish } from '../utils/speech';
import { playCorrectChime, playWrongTone } from '../utils/sounds';

interface ConfusablesGuideViewProps {
  onJumpToLesson: (lessonId: string) => void;
}

export const ConfusablesGuideView: React.FC<ConfusablesGuideViewProps> = ({
  onJumpToLesson,
}) => {
  const [answers, setAnswers] = useState<Record<string, string>>({});

  return (
    <div className="workspace-surface">
      <div className="lab-toolbar">
        <div>
          <h1>دليل الفروق السريعة وأكثر فخاخ A1 إرباكاً</h1>
          <p className="muted" style={{ marginBottom: 0 }}>
            مقارنة بصرية مباشرة بين اللواحق والكلمات المتشابهة في اللغة التركية مع سؤال تطبيقي سريع لكل فرق.
          </p>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {CONFUSABLE_TRAPS.map((trap) => {
          const picked = answers[trap.id];
          const checked = !!picked;
          const isRight = picked === trap.quickQuiz.answer;

          return (
            <section key={trap.id} className="cheatsheet-card" style={{ marginBottom: 0 }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.75rem',
                  flexWrap: 'wrap',
                  marginBottom: '1rem',
                }}
              >
                <h2 style={{ marginBottom: 0 }}>{trap.titleAr}</h2>
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={() => onJumpToLesson(trap.lessonId)}
                >
                  افتح الدرس الكامل
                </button>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))',
                  gap: '0.9rem',
                  marginBottom: '1rem',
                }}
              >
                <div className="formula-block" style={{ marginBottom: 0 }}>
                  <div className="tr" style={{ color: 'var(--accent-primary)', fontWeight: 800, marginBottom: '0.35rem' }}>
                    {trap.leftLabel}
                  </div>
                  <p className="text-sm" style={{ marginBottom: '0.5rem' }}>
                    {trap.leftRuleAr}
                  </p>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.5rem',
                    }}
                  >
                    <div>
                      <div className="tr">{trap.leftExampleTr}</div>
                      <div className="text-sm muted">{trap.leftExampleAr}</div>
                    </div>
                    <button
                      type="button"
                      className="icon-audio-btn"
                      onClick={() => speakTurkish(trap.leftExampleTr, 0.88)}
                    >
                      <Volume2 size={15} />
                    </button>
                  </div>
                </div>

                <div
                  className="formula-block"
                  style={{ marginBottom: 0, borderRightColor: 'var(--accent-crimson)' }}
                >
                  <div className="tr" style={{ color: 'var(--accent-crimson)', fontWeight: 800, marginBottom: '0.35rem' }}>
                    {trap.rightLabel}
                  </div>
                  <p className="text-sm" style={{ marginBottom: '0.5rem' }}>
                    {trap.rightRuleAr}
                  </p>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.5rem',
                    }}
                  >
                    <div>
                      <div className="tr">{trap.rightExampleTr}</div>
                      <div className="text-sm muted">{trap.rightExampleAr}</div>
                    </div>
                    <button
                      type="button"
                      className="icon-audio-btn"
                      onClick={() => speakTurkish(trap.rightExampleTr, 0.88)}
                    >
                      <Volume2 size={15} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Instant 1-question check */}
              <div className="quiz-question-card" style={{ marginBottom: 0 }}>
                <div style={{ fontWeight: 600, marginBottom: '0.5rem' }}>
                  تثبيت سريع: {trap.quickQuiz.promptAr}
                </div>
                <div className="quiz-options-grid">
                  {trap.quickQuiz.options.map((opt) => {
                    let cls = 'option-btn';
                    if (checked) {
                      if (opt === trap.quickQuiz.answer) cls += ' correct';
                      else if (opt === picked) cls += ' wrong';
                    }
                    return (
                      <button
                        key={opt}
                        type="button"
                        className={cls}
                        disabled={checked}
                        onClick={() => {
                          setAnswers((prev) => ({ ...prev, [trap.id]: opt }));
                          if (opt === trap.quickQuiz.answer) playCorrectChime();
                          else playWrongTone();
                        }}
                      >
                        <span className="tr">{opt}</span>
                        {checked && opt === trap.quickQuiz.answer && <CheckCircle2 size={16} />}
                        {checked && opt === picked && opt !== trap.quickQuiz.answer && (
                          <XCircle size={16} />
                        )}
                      </button>
                    );
                  })}
                </div>
                {checked && (
                  <div className={`feedback-strip ${isRight ? 'correct' : 'wrong'}`}>
                    <strong>
                      {isRight ? 'ممتاز! ' : `الصواب هو: ${trap.quickQuiz.answer} | `}
                    </strong>
                    <span>{trap.quickQuiz.explanationAr}</span>
                  </div>
                )}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};
