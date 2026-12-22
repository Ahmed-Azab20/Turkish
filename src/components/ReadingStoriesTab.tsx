import React, { useState, useMemo } from 'react';
import { BookOpen, CheckCircle2, Volume2, XCircle } from 'lucide-react';
import { GRADED_STORIES } from '../data/readingWritingConfusables';
import { toTrLower } from '../engine/turkishMorphology';
import { speakTurkish } from '../utils/speech';
import {
  playCelebrationChord,
  playCorrectChime,
  playWrongTone,
} from '../utils/sounds';

interface ReadingStoriesTabProps {
  completedStories: string[];
  onStoryCompleted: (storyId: string) => void;
}

export const ReadingStoriesTab: React.FC<ReadingStoriesTabProps> = ({
  completedStories,
  onStoryCompleted,
}) => {
  const [selectedId, setSelectedId] = useState(GRADED_STORIES[0].id);
  const [showTranslation, setShowTranslation] = useState(false);
  const [selectedWord, setSelectedWord] = useState<{
    surface: string;
    ar: string;
    breakdown?: string;
  } | null>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const story = useMemo(
    () => GRADED_STORIES.find((s) => s.id === selectedId) || GRADED_STORIES[0],
    [selectedId]
  );

  const handleSelectStory = (id: string) => {
    setSelectedId(id);
    setShowTranslation(false);
    setSelectedWord(null);
    setAnswers({});
  };

  const handleWordClick = (rawToken: string) => {
    const cleanKey = toTrLower(rawToken.replace(/^[.,!?;:"'()]+|[.,!?;:"'()]+$/g, ''));
    speakTurkish(cleanKey || rawToken, 0.85);
    const gloss = story.glossary[cleanKey];
    if (gloss) {
      setSelectedWord({
        surface: rawToken.replace(/[.,!?;:"()]/g, ''),
        ar: gloss.ar,
        breakdown: gloss.breakdown,
      });
    } else {
      setSelectedWord({
        surface: rawToken.replace(/[.,!?;:"()]/g, ''),
        ar: 'استمعت لنطق الكلمة (اضغط على الكلمات الملونة لتحليلها النحوي والترجمة).',
      });
    }
  };

  const handleAnswer = (qId: string, option: string, correct: string) => {
    if (answers[qId]) return;
    const next = { ...answers, [qId]: option };
    setAnswers(next);

    if (option === correct) {
      playCorrectChime();
    } else {
      playWrongTone();
    }

    if (Object.keys(next).length === story.questions.length) {
      const score = story.questions.filter((q) => next[q.id] === q.answer).length;
      if (score >= 2) {
        onStoryCompleted(story.id);
        playCelebrationChord();
      }
    }
  };

  return (
    <div className="curriculum-grid">
      <aside className="curriculum-sidebar" style={{ position: 'static', maxHeight: 'none' }}>
        <h3>قصص المستوى الأول ({GRADED_STORIES.length})</h3>
        <ul className="lesson-list">
          {GRADED_STORIES.map((st) => {
            const active = st.id === story.id;
            const done = completedStories.includes(st.id);
            return (
              <li key={st.id}>
                <button
                  type="button"
                  className={`lesson-nav-btn ${active ? 'active' : ''}`}
                  onClick={() => handleSelectStory(st.id)}
                >
                  <div>
                    <div style={{ fontWeight: 600 }}>{st.titleAr}</div>
                    <div className="tr text-sm muted">{st.titleTr}</div>
                  </div>
                  {done && <CheckCircle2 size={16} className="lesson-done-icon" />}
                </button>
              </li>
            );
          })}
        </ul>
      </aside>

      <div className="quiz-box">
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: '1rem',
            flexWrap: 'wrap',
            marginBottom: '1rem',
            paddingBottom: '0.85rem',
            borderBottom: '1px solid var(--border-hairline)',
          }}
        >
          <div>
            <h2 style={{ marginBottom: '0.2rem' }}>{story.titleAr}</h2>
            <div className="tr" style={{ color: 'var(--accent-primary)', marginBottom: '0.25rem' }}>
              {story.titleTr}
            </div>
            <p className="text-sm muted" style={{ marginBottom: 0 }}>
              {story.levelNoteAr} اضغط على أي كلمة داخل القصة لسماعها ومعرفة معناها وتحليلها!
            </p>
          </div>

          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => speakTurkish(story.paragraphsTr.join(' '), 0.85)}
            >
              <Volume2 size={16} />
              <span>استمع للقصة كاملة</span>
            </button>
            <button
              type="button"
              className="btn-ghost"
              onClick={() => setShowTranslation((v) => !v)}
            >
              <BookOpen size={16} />
              <span>{showTranslation ? 'إخفاء الترجمة' : 'عرض الترجمة العربية'}</span>
            </button>
          </div>
        </div>

        {/* Interactive Word Inspector Bar */}
        {selectedWord && (
          <div
            className="formula-block"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1rem',
              marginBottom: '1.1rem',
            }}
          >
            <div>
              <div>
                <span className="tr" style={{ fontSize: '1.15rem', color: 'var(--accent-primary)' }}>
                  {selectedWord.surface}
                </span>{' '}
                <strong>: {selectedWord.ar}</strong>
              </div>
              {selectedWord.breakdown && (
                <div className="text-sm muted">تحليل القاعدة: {selectedWord.breakdown}</div>
              )}
            </div>
            <button
              type="button"
              className="icon-audio-btn"
              onClick={() => speakTurkish(selectedWord.surface, 0.8)}
            >
              <Volume2 size={15} />
            </button>
          </div>
        )}

        {/* Clickable Turkish Paragraphs */}
        <div
          style={{
            backgroundColor: 'var(--bg-surface)',
            border: '1px solid var(--border-hairline)',
            borderRadius: 'var(--radius-sm)',
            padding: '1.25rem',
            marginBottom: '1.25rem',
          }}
        >
          {story.paragraphsTr.map((para, pIdx) => (
            <div key={pIdx} style={{ marginBottom: pIdx < story.paragraphsTr.length - 1 ? '1rem' : 0 }}>
              <p
                className="tr-block"
                style={{
                  maxWidth: '100%',
                  lineHeight: 2,
                  marginBottom: showTranslation ? '0.45rem' : 0,
                  fontSize: '1.05rem',
                }}
              >
                {para.split(' ').map((tok, tIdx) => {
                  const cleanKey = toTrLower(tok.replace(/^[.,!?;:"'()]+|[.,!?;:"'()]+$/g, ''));
                  const hasGloss = !!story.glossary[cleanKey];
                  return (
                    <React.Fragment key={tIdx}>
                      <button
                        type="button"
                        onClick={() => handleWordClick(tok)}
                        style={{
                          background: 'none',
                          border: 'none',
                          padding: '1px 3px',
                          margin: 0,
                          borderRadius: 4,
                          cursor: 'pointer',
                          fontFamily: 'var(--font-tr)',
                          fontSize: 'inherit',
                          fontWeight: hasGloss ? 700 : 500,
                          color: hasGloss ? 'var(--accent-primary)' : 'var(--text-primary)',
                          borderBottom: hasGloss ? '1px dashed var(--accent-primary)' : 'none',
                        }}
                      >
                        {tok}
                      </button>{' '}
                    </React.Fragment>
                  );
                })}
              </p>

              {showTranslation && (
                <p className="text-sm muted" style={{ marginBottom: 0, maxWidth: '100%' }}>
                  {story.translationAr[pIdx]}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* Reading Comprehension Questions */}
        <h3>أسئلة الفهم المقروء (Okuma Anlama)</h3>
        {story.questions.map((q, idx) => {
          const picked = answers[q.id];
          const isChecked = !!picked;
          const isRight = picked === q.answer;
          return (
            <div key={q.id} className="quiz-question-card">
              <div style={{ fontWeight: 600, marginBottom: '0.5rem' }}>
                س{idx + 1}: {q.promptAr}
              </div>
              <div className="quiz-options-grid">
                {q.options.map((opt) => {
                  let cls = 'option-btn';
                  if (isChecked) {
                    if (opt === q.answer) cls += ' correct';
                    else if (opt === picked) cls += ' wrong';
                  }
                  return (
                    <button
                      key={opt}
                      type="button"
                      className={cls}
                      disabled={isChecked}
                      onClick={() => handleAnswer(q.id, opt, q.answer)}
                    >
                      <span>{opt}</span>
                      {isChecked && opt === q.answer && <CheckCircle2 size={16} />}
                      {isChecked && opt === picked && opt !== q.answer && <XCircle size={16} />}
                    </button>
                  );
                })}
              </div>
              {isChecked && (
                <div className={`feedback-strip ${isRight ? 'correct' : 'wrong'}`}>
                  <strong>{isRight ? 'إجابة صحيحة! ' : `الصواب هو: ${q.answer} | `}</strong>
                  <span>{q.explanationAr}</span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
