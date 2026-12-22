import React, { useState, useMemo } from 'react';
import {
  Bookmark,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ListFilter,
  Maximize2,
  MessageCircleQuestion,
  Minimize2,
  Printer,
  Search,
  StickyNote,
  Volume2,
} from 'lucide-react';
import { UNITS } from '../data/units';
import { ALL_LESSONS } from '../data/allLessons';
import { UNIT_CHEAT_SHEETS } from '../data/skillsAndCheatSheets';
import type { Lesson, UserProgress } from '../types';
import { speakTurkish } from '../utils/speech';
import { toTrLower } from '../engine/turkishMorphology';
import { LessonQuiz } from './LessonQuiz';
import { ConfusablesGuideView } from './ConfusablesGuideView';

interface CurriculumViewProps {
  activeLessonId: string;
  onSelectLesson: (lessonId: string) => void;
  progress: UserProgress;
  onToggleComplete: (lessonId: string) => void;
  onToggleBookmark: (lessonId: string) => void;
  onRecordLessonScore: (lessonId: string, score: number, total: number) => void;
  onRecordMistake: (questionId: string) => void;
  onClearMistake: (questionId: string) => void;
  onAskAboutLesson: (lesson: Lesson) => void;
  onSaveLessonNote: (lessonId: string, note: string) => void;
  subMode: 'lessons' | 'confusables' | 'cheatsheets';
  onChangeSubMode: (mode: 'lessons' | 'confusables' | 'cheatsheets') => void;
  cheatSheetUnitFilter: number;
  onChangeCheatSheetUnitFilter: (unitId: number) => void;
  focusMode: boolean;
  onToggleFocusMode: () => void;
  fontScale: 'sm' | 'md' | 'lg';
  onChangeFontScale: (scale: 'sm' | 'md' | 'lg') => void;
}

export const CurriculumView: React.FC<CurriculumViewProps> = ({
  activeLessonId,
  onSelectLesson,
  progress,
  onToggleComplete,
  onToggleBookmark,
  onRecordLessonScore,
  onRecordMistake,
  onClearMistake,
  onAskAboutLesson,
  onSaveLessonNote,
  subMode,
  onChangeSubMode,
  cheatSheetUnitFilter,
  onChangeCheatSheetUnitFilter,
  focusMode,
  onToggleFocusMode,
  fontScale,
  onChangeFontScale,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterMode, setFilterMode] = useState<'all' | 'todo' | 'bookmarked'>('all');
  const [openUnits, setOpenUnits] = useState<number[]>([1, 2, 3, 4, 5, 6]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const activeLesson = useMemo(
    () => ALL_LESSONS.find((l) => l.id === activeLessonId) || ALL_LESSONS[0],
    [activeLessonId]
  );

  const activeIndex = ALL_LESSONS.findIndex((l) => l.id === activeLesson.id);
  const prevLesson = activeIndex > 0 ? ALL_LESSONS[activeIndex - 1] : null;
  const nextLesson =
    activeIndex < ALL_LESSONS.length - 1 ? ALL_LESSONS[activeIndex + 1] : null;

  const filteredLessons = useMemo(() => {
    const q = toTrLower(searchQuery);
    return ALL_LESSONS.filter((lesson) => {
      if (filterMode === 'todo' && progress.completedLessons.includes(lesson.id)) {
        return false;
      }
      if (
        filterMode === 'bookmarked' &&
        !progress.bookmarkedLessons.includes(lesson.id)
      ) {
        return false;
      }
      if (!q) return true;
      const haystack = toTrLower(
        `${lesson.titleAr} ${lesson.titleTr} ${lesson.summaryAr} ${lesson.keywords.join(' ')}`
      );
      return haystack.includes(q);
    });
  }, [searchQuery, filterMode, progress.completedLessons, progress.bookmarkedLessons]);

  const toggleUnit = (unitId: number) => {
    setOpenUnits((prev) =>
      prev.includes(unitId) ? prev.filter((id) => id !== unitId) : [...prev, unitId]
    );
  };

  const isCompleted = progress.completedLessons.includes(activeLesson.id);
  const isBookmarked = progress.bookmarkedLessons.includes(activeLesson.id);
  const savedScore = progress.lessonScores[activeLesson.id];

  const displayedSheets = useMemo(() => {
    if (cheatSheetUnitFilter === 0) return UNIT_CHEAT_SHEETS;
    return UNIT_CHEAT_SHEETS.filter((s) => s.unitId === cheatSheetUnitFilter);
  }, [cheatSheetUnitFilter]);

  return (
    <div>
      {/* Top Mode Switch: Full Lessons vs Printable Cheat Sheets */}
      <div
        className="no-print"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.75rem',
          flexWrap: 'wrap',
          marginBottom: '1rem',
        }}
      >
        <div className="segmented-control" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={subMode === 'lessons'}
            className={`segmented-item ${subMode === 'lessons' ? 'active' : ''}`}
            onClick={() => onChangeSubMode('lessons')}
          >
            شرح الدروس التفصيلي (26)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={subMode === 'confusables'}
            className={`segmented-item ${subMode === 'confusables' ? 'active' : ''}`}
            onClick={() => onChangeSubMode('confusables')}
          >
            دليل الفروق والفخاخ (8)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={subMode === 'cheatsheets'}
            className={`segmented-item ${subMode === 'cheatsheets' ? 'active' : ''}`}
            onClick={() => onChangeSubMode('cheatsheets')}
          >
            ملخصات ليلة الامتحان للطباعة (6)
          </button>
        </div>

        {subMode === 'lessons' && (
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <div className="segmented-control" aria-label="حجم الخط">
              <button
                type="button"
                className={`segmented-item ${fontScale === 'sm' ? 'active' : ''}`}
                style={{ padding: '0.35rem 0.6rem' }}
                onClick={() => onChangeFontScale('sm')}
                title="خط صغير"
              >
                أ-
              </button>
              <button
                type="button"
                className={`segmented-item ${fontScale === 'md' ? 'active' : ''}`}
                style={{ padding: '0.35rem 0.6rem' }}
                onClick={() => onChangeFontScale('md')}
                title="خط متوسط"
              >
                أ
              </button>
              <button
                type="button"
                className={`segmented-item ${fontScale === 'lg' ? 'active' : ''}`}
                style={{ padding: '0.35rem 0.6rem' }}
                onClick={() => onChangeFontScale('lg')}
                title="خط كبير"
              >
                أ+
              </button>
            </div>

            <button
              type="button"
              className="btn-secondary"
              onClick={onToggleFocusMode}
              title="إخفاء القائمة الجانبية للقراءة بتركيز كامل"
            >
              {focusMode ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
              <span>{focusMode ? 'إظهار الفهرس' : 'وضع التركيز'}</span>
            </button>
          </div>
        )}

        {subMode === 'cheatsheets' && (
          <div style={{ display: 'flex', gap: '0.55rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <select
              value={cheatSheetUnitFilter}
              onChange={(e) => onChangeCheatSheetUnitFilter(Number(e.target.value))}
              style={{
                padding: '0.45rem 0.75rem',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--border-strong)',
                backgroundColor: 'var(--bg-surface)',
                fontSize: 'var(--text-sm)',
                fontWeight: 600,
              }}
            >
              <option value={0}>جميع الوحدات الست (ملخص كامل)</option>
              {UNITS.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.titleAr}
                </option>
              ))}
            </select>

            <button
              type="button"
              className="btn-primary"
              onClick={() => window.print()}
            >
              <Printer size={16} />
              <span>طباعة / حفظ كملف PDF</span>
            </button>
          </div>
        )}
      </div>

      {subMode === 'confusables' ? (
        <ConfusablesGuideView
          onJumpToLesson={(id) => {
            onSelectLesson(id);
            onChangeSubMode('lessons');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      ) : subMode === 'cheatsheets' ? (
        <div>
          {displayedSheets.map((sheet) => (
            <section key={sheet.unitId} className="cheatsheet-card">
              <div style={{ marginBottom: '1rem', borderBottom: '1px solid var(--border-hairline)', paddingBottom: '0.75rem' }}>
                <h2 style={{ marginBottom: '0.2rem' }}>{sheet.titleAr}</h2>
                <div className="tr" style={{ color: 'var(--accent-primary)' }}>
                  {sheet.titleTr}
                </div>
              </div>

              <h3>القواعد والمعادلات الذهبية</h3>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                  gap: '0.75rem',
                  marginBottom: '1.15rem',
                }}
              >
                {sheet.goldenRules.map((gr, idx) => (
                  <div key={idx} className="formula-block" style={{ marginBottom: 0 }}>
                    <div style={{ fontWeight: 700, marginBottom: '0.3rem' }}>{gr.ruleAr}</div>
                    <div className="tr" style={{ color: 'var(--accent-primary)', marginBottom: '0.2rem' }}>
                      {gr.formulaTr}
                    </div>
                    <div className="text-sm muted">
                      أمثلة: <span className="tr">{gr.exampleTr}</span>
                    </div>
                  </div>
                ))}
              </div>

              <h3>الجدول المرجعي السريع</h3>
              <div className="table-wrap">
                <table className="grammar-table">
                  <thead>
                    <tr>
                      {sheet.quickTable.headers.map((h, i) => (
                        <th key={i}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {sheet.quickTable.rows.map((r, rIdx) => (
                      <tr key={rIdx}>
                        {r.map((cell, cIdx) => (
                          <td key={cIdx}>{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <h3>انتبه لأشهر أفخاخ الامتحان في هذه الوحدة</h3>
              <ul className="tips-list">
                {sheet.examTrapsAr.map((t, i) => (
                  <li key={i}>{t}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      ) : (
        <>
          <button
            type="button"
            className="btn-secondary mobile-sidebar-btn"
            onClick={() => setMobileMenuOpen((v) => !v)}
          >
            <ListFilter size={16} />
            <span>
              {mobileMenuOpen ? 'إخفاء فهرس الدروس' : 'تصفح كل دروس المنهج (26 درساً)'}
            </span>
          </button>

      <div className={`curriculum-grid ${focusMode ? 'focus-mode' : ''}`}>
        {/* Sidebar: Complete 6-Unit / 26-Lesson Navigation */}
        <aside
          className={`curriculum-sidebar ${mobileMenuOpen ? '' : 'collapsed-mobile'}`}
          aria-label="فهرس وحدات ودروس المنهج"
        >
          <div className="sidebar-search-wrap">
            <Search size={16} className="sidebar-search-icon" />
            <input
              type="search"
              className="sidebar-search-input"
              placeholder="ابحث عن قاعدة (عربي أو تركي)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div
            className="segmented-control"
            style={{ width: '100%', marginBottom: '0.85rem' }}
            role="tablist"
          >
            <button
              type="button"
              role="tab"
              aria-selected={filterMode === 'all'}
              className={`segmented-item ${filterMode === 'all' ? 'active' : ''}`}
              style={{ flex: 1 }}
              onClick={() => setFilterMode('all')}
            >
              الكل (26)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filterMode === 'todo'}
              className={`segmented-item ${filterMode === 'todo' ? 'active' : ''}`}
              style={{ flex: 1 }}
              onClick={() => setFilterMode('todo')}
            >
              المتبقي
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filterMode === 'bookmarked'}
              className={`segmented-item ${filterMode === 'bookmarked' ? 'active' : ''}`}
              style={{ flex: 1 }}
              onClick={() => setFilterMode('bookmarked')}
            >
              المحفوظة
            </button>
          </div>

          {UNITS.map((unit) => {
            const unitLessons = filteredLessons.filter((l) => l.unitId === unit.id);
            if (unitLessons.length === 0) return null;
            const expanded = openUnits.includes(unit.id) || searchQuery.trim().length > 0;
            const doneInUnit = ALL_LESSONS.filter(
              (l) => l.unitId === unit.id && progress.completedLessons.includes(l.id)
            ).length;
            const totalInUnit = ALL_LESSONS.filter((l) => l.unitId === unit.id).length;

            return (
              <div key={unit.id} className="unit-accordion">
                <button
                  type="button"
                  className="unit-toggle"
                  onClick={() => toggleUnit(unit.id)}
                  aria-expanded={expanded}
                >
                  <span>
                    {unit.titleAr}
                    <span
                      className="num muted"
                      style={{ fontWeight: 500, marginRight: '0.35rem' }}
                    >
                      ({doneInUnit}/{totalInUnit})
                    </span>
                  </span>
                  {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </button>

                {expanded && (
                  <ul className="lesson-list">
                    {unitLessons.map((lesson) => {
                      const active = lesson.id === activeLesson.id;
                      const done = progress.completedLessons.includes(lesson.id);
                      return (
                        <li key={lesson.id}>
                          <button
                            type="button"
                            className={`lesson-nav-btn ${active ? 'active' : ''}`}
                            onClick={() => {
                              onSelectLesson(lesson.id);
                              setMobileMenuOpen(false);
                              window.scrollTo({ top: 0, behavior: 'smooth' });
                            }}
                          >
                            <span>
                              <span className="num" style={{ marginLeft: '0.3rem' }}>
                                {lesson.order}.
                              </span>
                              {lesson.titleAr}
                            </span>
                            {done && (
                              <CheckCircle2
                                size={15}
                                className="lesson-done-icon"
                                aria-label="مكتمل"
                              />
                            )}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            );
          })}

          {filteredLessons.length === 0 && (
            <p className="text-sm muted" style={{ textAlign: 'center', padding: '1rem 0' }}>
              لا توجد دروس مطابقة لبحثك.
            </p>
          )}
        </aside>

        {/* Main Lesson Document Sheet */}
        <article className="lesson-sheet">
          <header className="lesson-header">
            <div className="lesson-header-top">
              <div>
                <h1 style={{ marginBottom: '0.35rem' }}>{activeLesson.titleAr}</h1>
                <div className="lesson-tr-subtitle">{activeLesson.titleTr}</div>
                <p className="muted" style={{ marginBottom: 0 }}>
                  {activeLesson.summaryAr}
                </p>
              </div>

              <div className="lesson-header-controls">
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => onAskAboutLesson(activeLesson)}
                >
                  <MessageCircleQuestion size={16} />
                  <span>اسأل عن هذه القاعدة</span>
                </button>

                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => onToggleComplete(activeLesson.id)}
                  style={
                    isCompleted
                      ? {
                          borderColor: 'var(--accent-emerald)',
                          color: 'var(--accent-emerald)',
                          backgroundColor: 'var(--accent-emerald-soft)',
                        }
                      : undefined
                  }
                >
                  <CheckCircle2 size={16} />
                  <span>{isCompleted ? 'مكتمل' : 'تحديد كمكتمل'}</span>
                </button>

                <button
                  type="button"
                  className="btn-ghost"
                  onClick={() => onToggleBookmark(activeLesson.id)}
                  title="حفظ الدرس للمراجعة"
                  style={
                    isBookmarked ? { color: 'var(--accent-amber)' } : undefined
                  }
                >
                  <Bookmark size={17} fill={isBookmarked ? 'currentColor' : 'none'} />
                  <span>{isBookmarked ? 'محفوظ' : 'حفظ'}</span>
                </button>
              </div>
            </div>

            {savedScore && (
              <p
                className="text-sm num"
                style={{
                  color: 'var(--accent-emerald)',
                  fontWeight: 600,
                  marginTop: '0.75rem',
                  marginBottom: 0,
                }}
              >
                أفضل نتيجة في اختبار هذا الدرس: {savedScore.score} من {savedScore.total}
              </p>
            )}
          </header>

          {/* 1. Core Explanation */}
          <section className="lesson-section">
            <h2>الشرح المفصل للقاعدة</h2>
            {activeLesson.conceptAr.map((para, i) => (
              <p key={i} style={{ marginBottom: i === activeLesson.conceptAr.length - 1 ? 0 : '0.85rem' }}>
                {para}
              </p>
            ))}
          </section>

          {/* 2. Formulas */}
          {activeLesson.formulas.length > 0 && (
            <section className="lesson-section">
              <h2>المعادلات الذهبية</h2>
              {activeLesson.formulas.map((f, idx) => (
                <div key={idx} className="formula-block">
                  <div className="formula-label">{f.labelAr}</div>
                  <div className="formula-parts">
                    {f.parts.map((part, pIdx) => (
                      <span key={pIdx} className={`fp-${part.role}`}>
                        {part.text}
                      </span>
                    ))}
                  </div>
                  <div className="formula-example">
                    <span className="tr" style={{ color: 'var(--text-primary)' }}>
                      {f.exampleTr}
                    </span>
                    <div style={{ marginTop: '0.2rem' }}>{f.exampleAr}</div>
                  </div>
                </div>
              ))}
            </section>
          )}

          {/* 3. Complete Grammar Tables */}
          {activeLesson.tables.length > 0 && (
            <section className="lesson-section">
              <h2>جداول القاعدة الكاملة</h2>
              {activeLesson.tables.map((tbl, tIdx) => (
                <div key={tIdx} style={{ marginBottom: tIdx < activeLesson.tables.length - 1 ? '1.5rem' : 0 }}>
                  <h3>{tbl.title}</h3>
                  <div className="table-wrap">
                    <table className="grammar-table">
                      <thead>
                        <tr>
                          {tbl.headers.map((h, hIdx) => (
                            <th key={hIdx}>{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {tbl.rows.map((row, rIdx) => (
                          <tr key={rIdx}>
                            {row.map((cell, cIdx) => (
                              <td key={cIdx}>{cell}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  {tbl.caption && (
                    <p className="text-sm muted" style={{ marginTop: '-0.65rem', marginBottom: 0 }}>
                      {tbl.caption}
                    </p>
                  )}
                </div>
              ))}
            </section>
          )}

          {/* 4. Audio Examples */}
          <section className="lesson-section">
            <h2>أمثلة عملية مع النطق الصوتي</h2>
            <div className="examples-list">
              {activeLesson.examples.map((ex, eIdx) => (
                <div key={eIdx} className="example-row">
                  <div style={{ flex: 1 }}>
                    <div className="example-tr-line">{ex.tr}</div>
                    <div className="example-ar-line">{ex.ar}</div>
                    {ex.breakdown && (
                      <div className="example-breakdown">{ex.breakdown}</div>
                    )}
                  </div>
                  <div className="audio-controls">
                    <button
                      type="button"
                      className="icon-audio-btn"
                      onClick={() => speakTurkish(ex.tr, 0.92)}
                      title="استمع بالنطق الطبيعي"
                      aria-label={`استمع إلى ${ex.tr}`}
                    >
                      <Volume2 size={16} />
                    </button>
                    <button
                      type="button"
                      className="btn-ghost text-sm num"
                      style={{ padding: '0.3rem 0.55rem' }}
                      onClick={() => speakTurkish(ex.tr, 0.62)}
                      title="استمع ببطء"
                    >
                      0.6x
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 5. Exceptions & Exam Traps */}
          {activeLesson.exceptions.length > 0 && (
            <section className="lesson-section">
              <h2>الاستثناءات وأفخاخ الامتحان</h2>
              {activeLesson.exceptions.map((exc, xIdx) => (
                <div key={xIdx} className="exception-item">
                  <div className="exception-title">{exc.title}</div>
                  <p style={{ marginBottom: '0.4rem' }}>{exc.detail}</p>
                  <ul className="exception-examples">
                    {exc.examples.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>
          )}

          {/* 6. Exam Tips */}
          {activeLesson.examTipsAr.length > 0 && (
            <section className="lesson-section">
              <h2>خلاصة الامتحان</h2>
              <ul className="tips-list">
                {activeLesson.examTipsAr.map((tip, idx) => (
                  <li key={idx}>{tip}</li>
                ))}
              </ul>
            </section>
          )}

          {/* 6.5 Personal Notes Notebook */}
          <section className="lesson-section no-print">
            <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
              <StickyNote size={19} style={{ color: 'var(--accent-amber)' }} />
              <span>ملاحظاتي الشخصية على هذا الدرس</span>
            </h2>
            <p className="text-sm muted" style={{ marginBottom: '0.6rem' }}>
              اكتب هنا أي تركاية أو مثال خاص بيك يفكرك بالقاعدة (تتحفظ تلقائياً وتنتقل معك في ملف النسخة الاحتياطية).
            </p>
            <textarea
              rows={3}
              className="tutor-input"
              style={{ width: '100%', resize: 'vertical', lineHeight: 1.65 }}
              placeholder="اكتب ملاحظتك الخاصة هنا..."
              value={progress.lessonNotes[activeLesson.id] || ''}
              onChange={(e) => onSaveLessonNote(activeLesson.id, e.target.value)}
            />
          </section>

          {/* 7. Embedded Interactive Mini Quiz */}
          <section className="lesson-section">
            <LessonQuiz
              key={activeLesson.id}
              lessonId={activeLesson.id}
              questions={activeLesson.quiz}
              onComplete={(score, total) =>
                onRecordLessonScore(activeLesson.id, score, total)
              }
              onMistake={onRecordMistake}
              onClearMistake={onClearMistake}
            />
          </section>

          {/* Previous / Next Navigation */}
          <footer className="lesson-footer-nav">
            {prevLesson ? (
              <button
                type="button"
                className="btn-secondary"
                onClick={() => {
                  onSelectLesson(prevLesson.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              >
                <ChevronRight size={17} />
                <span>الدرس السابق: {prevLesson.titleAr}</span>
              </button>
            ) : (
              <span />
            )}

            {nextLesson && (
              <button
                type="button"
                className="btn-primary"
                onClick={() => {
                  onSelectLesson(nextLesson.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              >
                <span>الدرس التالي: {nextLesson.titleAr}</span>
                <ChevronLeft size={17} />
              </button>
            )}
          </footer>
        </article>
      </div>
        </>
      )}
    </div>
  );
};
