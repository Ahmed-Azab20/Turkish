import React, { useState, useMemo, useEffect, useRef } from 'react';
import { BookOpen, FileText, Search, Volume2, X } from 'lucide-react';
import { ALL_LESSONS } from '../data/allLessons';
import { A1_VOCABULARY } from '../data/examsAndVocab';
import { UNIT_CHEAT_SHEETS } from '../data/skillsAndCheatSheets';
import { toTrLower } from '../engine/turkishMorphology';
import { speakTurkish } from '../utils/speech';

interface GlobalSearchModalProps {
  open: boolean;
  onClose: () => void;
  onJumpToLesson: (lessonId: string) => void;
  onJumpToCheatSheet: (unitId: number) => void;
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({
  open,
  onClose,
  onJumpToLesson,
  onJumpToCheatSheet,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      window.setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [open]);

  const handleClose = () => {
    setQuery('');
    onClose();
  };

  const results = useMemo(() => {
    const q = toTrLower(query);
    if (!q || q.length < 2) {
      return { lessons: ALL_LESSONS.slice(0, 5), vocab: [], sheets: [] };
    }

    const lessons = ALL_LESSONS.filter((l) =>
      toTrLower(
        `${l.titleAr} ${l.titleTr} ${l.summaryAr} ${l.keywords.join(' ')} ${l.conceptAr.join(' ')}`
      ).includes(q)
    ).slice(0, 8);

    const vocab = A1_VOCABULARY.filter((v) =>
      toTrLower(`${v.tr} ${v.ar} ${v.exampleTr} ${v.exampleAr}`).includes(q)
    ).slice(0, 8);

    const sheets = UNIT_CHEAT_SHEETS.filter((s) =>
      toTrLower(
        `${s.titleAr} ${s.titleTr} ${s.goldenRules.map((g) => `${g.ruleAr} ${g.exampleTr}`).join(' ')}`
      ).includes(q)
    ).slice(0, 4);

    return { lessons, vocab, sheets };
  }, [query]);

  if (!open) return null;

  return (
    <div
      className="modal-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div className="modal-panel" role="dialog" aria-label="البحث الشامل في الموقع">
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flex: 1 }}>
            <Search size={18} style={{ color: 'var(--accent-primary)', flexShrink: 0 }} />
            <input
              ref={inputRef}
              type="search"
              placeholder="ابحث في كل الدروس، الجداول، المعجم، والأمثلة (عربي أو تركي)..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              style={{
                width: '100%',
                border: 'none',
                background: 'transparent',
                outline: 'none',
                fontSize: 'var(--text-body)',
              }}
            />
          </div>
          <button type="button" className="btn-ghost" onClick={handleClose} aria-label="إغلاق البحث">
            <X size={18} />
          </button>
        </div>

        <div className="modal-body" style={{ padding: '0.5rem 0' }}>
          {results.lessons.length === 0 &&
            results.vocab.length === 0 &&
            results.sheets.length === 0 && (
              <p className="muted" style={{ padding: '1.25rem', textAlign: 'center', marginBottom: 0 }}>
                لا توجد نتائج مطابقة لبحثك. جرب كتابة اسم القاعدة أو اللاحقة مثل yor أو ملكية أو ساعة.
              </p>
            )}

          {results.lessons.length > 0 && (
            <div>
              <div
                className="text-sm muted"
                style={{ padding: '0.5rem 1.1rem 0.25rem', fontWeight: 700 }}
              >
                {query.trim().length < 2 ? 'دروس مقترحة للبداية' : `الدروس والقواعد (${results.lessons.length})`}
              </div>
              {results.lessons.map((l) => (
                <button
                  key={l.id}
                  type="button"
                  className="search-result-item"
                  onClick={() => {
                    onJumpToLesson(l.id);
                    handleClose();
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 700 }}>
                      <span className="num" style={{ color: 'var(--accent-primary)', marginLeft: 5 }}>
                        {l.order}.
                      </span>
                      {l.titleAr}
                    </div>
                    <div className="text-sm muted">{l.summaryAr}</div>
                  </div>
                  <BookOpen size={17} style={{ color: 'var(--accent-primary)', flexShrink: 0 }} />
                </button>
              ))}
            </div>
          )}

          {results.sheets.length > 0 && (
            <div>
              <div
                className="text-sm muted"
                style={{ padding: '0.65rem 1.1rem 0.25rem', fontWeight: 700 }}
              >
                ملخصات المراجعة للطباعة ({results.sheets.length})
              </div>
              {results.sheets.map((s) => (
                <button
                  key={s.unitId}
                  type="button"
                  className="search-result-item"
                  onClick={() => {
                    onJumpToCheatSheet(s.unitId);
                    handleClose();
                  }}
                >
                  <div style={{ fontWeight: 600 }}>{s.titleAr}</div>
                  <FileText size={17} style={{ color: 'var(--accent-primary)', flexShrink: 0 }} />
                </button>
              ))}
            </div>
          )}

          {results.vocab.length > 0 && (
            <div>
              <div
                className="text-sm muted"
                style={{ padding: '0.65rem 1.1rem 0.25rem', fontWeight: 700 }}
              >
                كلمات وأمثلة من معجم A1 ({results.vocab.length})
              </div>
              {results.vocab.map((v, idx) => (
                <div key={`${v.tr}-${idx}`} className="search-result-item" style={{ cursor: 'default' }}>
                  <div>
                    <div>
                      <span className="tr" style={{ color: 'var(--accent-primary)', fontWeight: 700 }}>
                        {v.tr}
                      </span>{' '}
                      <span>({v.ar})</span>
                    </div>
                    <div className="text-sm muted">
                      <span className="tr">{v.exampleTr}</span> | {v.exampleAr}
                    </div>
                  </div>
                  <button
                    type="button"
                    className="icon-audio-btn"
                    onClick={() => speakTurkish(v.exampleTr, 0.9)}
                    title="استمع للمثال"
                  >
                    <Volume2 size={15} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
