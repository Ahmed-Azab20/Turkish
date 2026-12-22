import React, { useState, useMemo, useEffect } from 'react';
import { ChevronLeft, ChevronRight, RotateCw, Volume2 } from 'lucide-react';
import type { SrsCardState } from '../types';
import {
  conjugateVerb,
  declineNoun,
  formatTurkishTime,
  toTrLower,
} from '../engine/turkishMorphology';
import { TURKISH_ALPHABET } from '../data/alphabet';
import { A1_VOCABULARY } from '../data/examsAndVocab';
import { speakTurkish } from '../utils/speech';
import { TurkishKeyboardBar } from './TurkishKeyboardBar';

type LabTool = 'noun' | 'verb' | 'clock' | 'alphabet' | 'vocab';

const NOUN_PRESETS = ['kitap', 'ev', 'araba', 'mutfak', 'saat', 'su', 'şehir', 'çocuk', 'göz', 'otobüs'];
const VERB_PRESETS = ['gelmek', 'gitmek', 'beklemek', 'oynamak', 'okumak', 'yemek', 'demek', 'çalışmak', 'görmek', 'konuşmak'];
const CLOCK_PRESETS = [
  { label: '07:00', h: 7, m: 0 },
  { label: '03:15', h: 3, m: 15 },
  { label: '04:30', h: 4, m: 30 },
  { label: '05:45', h: 5, m: 45 },
  { label: '09:20', h: 9, m: 20 },
  { label: '11:50', h: 11, m: 50 },
];

interface GrammarLabViewProps {
  srsCards: Record<string, SrsCardState>;
  onReviewSrsCard: (cardKey: string, rating: 'again' | 'hard' | 'easy') => void;
}

export const GrammarLabView: React.FC<GrammarLabViewProps> = ({
  srsCards,
  onReviewSrsCard,
}) => {
  const [tool, setTool] = useState<LabTool>('noun');

  // Noun tool state
  const [nounInput, setNounInput] = useState('kitap');
  const nounResult = useMemo(() => declineNoun(nounInput), [nounInput]);

  // Verb tool state
  const [verbInput, setVerbInput] = useState('gitmek');
  const verbResult = useMemo(() => conjugateVerb(verbInput), [verbInput]);

  // Clock tool state
  const [hour, setHour] = useState(4);
  const [minute, setMinute] = useState(45);
  const timeResult = useMemo(() => formatTurkishTime(hour, minute), [hour, minute]);

  // Vocab tool state
  const categories = useMemo(
    () => Array.from(new Set(A1_VOCABULARY.map((v) => v.category))),
    []
  );
  const [vocabCategory, setVocabCategory] = useState<string>('الكل');
  const [vocabSearch, setVocabSearch] = useState('');
  const [vocabDisplay, setVocabDisplay] = useState<'cards' | 'table'>('cards');
  const [srsOnlyDue, setSrsOnlyDue] = useState(false);
  const [nowMs, setNowMs] = useState(() => Date.now());
  const [cardIdx, setCardIdx] = useState(0);
  const [cardFlipped, setCardFlipped] = useState(false);

  const dueCount = useMemo(() => {
    return A1_VOCABULARY.filter((item) => {
      const st = srsCards[item.tr];
      return !st || st.dueAt <= nowMs;
    }).length;
  }, [srsCards, nowMs]);

  const filteredVocab = useMemo(() => {
    const q = toTrLower(vocabSearch);
    return A1_VOCABULARY.filter((item) => {
      if (vocabCategory !== 'الكل' && item.category !== vocabCategory) return false;
      if (srsOnlyDue) {
        const st = srsCards[item.tr];
        if (st && st.dueAt > nowMs) return false;
      }
      if (!q) return true;
      return toTrLower(`${item.tr} ${item.ar} ${item.exampleTr}`).includes(q);
    });
  }, [vocabCategory, vocabSearch, srsOnlyDue, srsCards, nowMs]);

  const activeCard =
    filteredVocab[cardIdx % Math.max(1, filteredVocab.length)] || A1_VOCABULARY[0];

  // Keyboard shortcuts for Flashcards
  useEffect(() => {
    if (tool !== 'vocab' || vocabDisplay !== 'cards' || filteredVocab.length === 0) return;
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.code === 'Space') {
        e.preventDefault();
        setCardFlipped((f) => !f);
      } else if (e.key === 's' || e.key === 'S' || e.key === 'س') {
        e.preventDefault();
        speakTurkish(activeCard.tr, 0.88);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setCardIdx((i) => (i + 1) % filteredVocab.length);
        setCardFlipped(false);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setCardIdx((i) => (i - 1 + filteredVocab.length) % filteredVocab.length);
        setCardFlipped(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [tool, vocabDisplay, filteredVocab.length, activeCard.tr]);

  // Clock hand angles
  const minuteAngle = minute * 6;
  const hourAngle = ((hour % 12) + minute / 60) * 30;

  return (
    <div className="workspace-surface">
      <div className="lab-toolbar">
        <div>
          <h1>المختبر التفاعلي للقواعد ومعجم A1</h1>
          <p className="muted" style={{ marginBottom: 0 }}>
            جرب أي كلمة أو فعل أو توقيت تركي لترى التوافق الصوتي والتليين والتصريف الكامل خطوة بخطوة مع النطق الصوتي.
          </p>
        </div>

        <div className="segmented-control" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={tool === 'noun'}
            className={`segmented-item ${tool === 'noun' ? 'active' : ''}`}
            onClick={() => setTool('noun')}
          >
            مصرف الأسماء
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tool === 'verb'}
            className={`segmented-item ${tool === 'verb' ? 'active' : ''}`}
            onClick={() => setTool('verb')}
          >
            مصرف الأفعال
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tool === 'clock'}
            className={`segmented-item ${tool === 'clock' ? 'active' : ''}`}
            onClick={() => setTool('clock')}
          >
            الساعة التركية
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tool === 'alphabet'}
            className={`segmented-item ${tool === 'alphabet' ? 'active' : ''}`}
            onClick={() => setTool('alphabet')}
          >
            الأبجدية الصوتية
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tool === 'vocab'}
            className={`segmented-item ${tool === 'vocab' ? 'active' : ''}`}
            onClick={() => setTool('vocab')}
          >
            معجم وبطاقات A1
          </button>
        </div>
      </div>

      {/* ================= 1. NOUN DECLINER ================= */}
      {tool === 'noun' && (
        <div>
          <h2>محرك تصريف الأسماء والتوافق الصوتي</h2>
          <p className="text-sm muted">
            اكتب أي اسم تركي مفرد (مثل kitap, mutfak, saat, su, şehir) لتحليل آخر حرف صوتي واستخراج كل حروف الجر والملكية.
          </p>

          <div className="fill-input-row" style={{ marginBottom: '0.5rem' }}>
            <input
              type="text"
              className="tr-input"
              value={nounInput}
              onChange={(e) => setNounInput(e.target.value)}
              placeholder="مثال: kitap"
            />
            <button
              type="button"
              className="icon-audio-btn"
              onClick={() => speakTurkish(nounResult.word)}
              title="استمع للكلمة"
            >
              <Volume2 size={17} />
            </button>
          </div>

          <TurkishKeyboardBar onInsert={(ch) => setNounInput((v) => v + ch)} />

          <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', margin: '0.9rem 0 1.4rem' }}>
            <span className="text-sm muted" style={{ alignSelf: 'center' }}>أمثلة سريعة:</span>
            {NOUN_PRESETS.map((preset) => (
              <button
                key={preset}
                type="button"
                className="quick-prompt-btn tr"
                onClick={() => setNounInput(preset)}
              >
                {preset}
              </button>
            ))}
          </div>

          {/* Phonetic analysis strip */}
          <div className="formula-block">
            <div className="formula-label">
              التحليل الصوتي للكلمة: <span className="tr">{nounResult.word}</span>
            </div>
            <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }} className="text-sm">
              <span>
                آخر حرف صوتي: <strong className="tr">{nounResult.lastVowel}</strong> ({nounResult.vowelTypeAr})
              </span>
              <span>
                التوافق الثنائي: <strong className="tr">-{nounResult.twoWay}</strong>
              </span>
              <span>
                التوافق الرباعي: <strong className="tr">-{nounResult.fourWay}</strong>
              </span>
            </div>
            {nounResult.notesAr.length > 0 && (
              <ul className="exception-examples" style={{ color: 'var(--accent-crimson)' }}>
                {nounResult.notesAr.map((n, i) => (
                  <li key={i}>{n}</li>
                ))}
              </ul>
            )}
          </div>

          {/* Cases table */}
          <h3>الجمع وحروف الجر والاشتقاقات</h3>
          <div className="table-wrap">
            <table className="grammar-table">
              <thead>
                <tr>
                  <th>الحالة</th>
                  <th>اللاحقة المطبقة</th>
                  <th>النتيجة التركية</th>
                  <th>المعنى / الاستخدام</th>
                  <th>نطق</th>
                </tr>
              </thead>
              <tbody>
                {nounResult.cases.map((c) => (
                  <tr key={c.labelTr}>
                    <td style={{ fontWeight: 600 }}>
                      {c.labelAr} <span className="muted">({c.labelTr})</span>
                    </td>
                    <td className="tr" style={{ color: 'var(--accent-primary)' }}>
                      {c.suffix}
                    </td>
                    <td className="tr" style={{ fontWeight: 700 }}>
                      {c.result}
                    </td>
                    <td className="muted">{c.meaningHintAr}</td>
                    <td>
                      <button
                        type="button"
                        className="icon-audio-btn"
                        onClick={() => speakTurkish(c.result)}
                        aria-label={`استمع إلى ${c.result}`}
                      >
                        <Volume2 size={15} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Possessives + 3rd person with cases */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '1.25rem',
            }}
          >
            <div>
              <h3>لواحق الملكية (İyelik Ekleri)</h3>
              <div className="table-wrap">
                <table className="grammar-table">
                  <thead>
                    <tr>
                      <th>الضمير</th>
                      <th>النتيجة</th>
                      <th>نطق</th>
                    </tr>
                  </thead>
                  <tbody>
                    {nounResult.possessives.map((p) => (
                      <tr key={p.pronoun}>
                        <td>
                          <span className="tr">{p.pronoun}</span>{' '}
                          <span className="muted">({p.pronounAr})</span>
                        </td>
                        <td className="tr" style={{ fontWeight: 700 }}>
                          {p.result}
                        </td>
                        <td>
                          <button
                            type="button"
                            className="icon-audio-btn"
                            onClick={() => speakTurkish(`${p.pronoun} ${p.result}`)}
                          >
                            <Volume2 size={15} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <h3>ملكية الغائب مع حروف الجر (حماية n الإجبارية)</h3>
              <div className="table-wrap">
                <table className="grammar-table">
                  <thead>
                    <tr>
                      <th>المعنى</th>
                      <th>النتيجة</th>
                      <th>نطق</th>
                    </tr>
                  </thead>
                  <tbody>
                    {nounResult.possessive3rdWithCases.map((pc) => (
                      <tr key={pc.labelAr}>
                        <td>{pc.labelAr}</td>
                        <td className="tr" style={{ fontWeight: 700, color: 'var(--accent-primary)' }}>
                          {pc.result}
                        </td>
                        <td>
                          <button
                            type="button"
                            className="icon-audio-btn"
                            onClick={() => speakTurkish(pc.result)}
                          >
                            <Volume2 size={15} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================= 2. VERB CONJUGATOR ================= */}
      {tool === 'verb' && (
        <div>
          <h2>محرك تصريف الأفعال التركية في أزمنة A1</h2>
          <p className="text-sm muted">
            اكتب أي فعل تركي بالمصدر أو الجذر (مثل gitmek, beklemek, oynamak, yemek) لتصريفه في الحاضر والماضي والمستقبل والأمر والاقتراح.
          </p>

          <div className="fill-input-row" style={{ marginBottom: '0.5rem' }}>
            <input
              type="text"
              className="tr-input"
              value={verbInput}
              onChange={(e) => setVerbInput(e.target.value)}
              placeholder="مثال: gitmek"
            />
            <button
              type="button"
              className="icon-audio-btn"
              onClick={() => speakTurkish(verbResult.infinitive)}
              title="استمع للفعل"
            >
              <Volume2 size={17} />
            </button>
          </div>

          <TurkishKeyboardBar onInsert={(ch) => setVerbInput((v) => v + ch)} />

          <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', margin: '0.9rem 0 1.4rem' }}>
            <span className="text-sm muted" style={{ alignSelf: 'center' }}>أفعال شائعة:</span>
            {VERB_PRESETS.map((preset) => (
              <button
                key={preset}
                type="button"
                className="quick-prompt-btn tr"
                onClick={() => setVerbInput(preset)}
              >
                {preset}
              </button>
            ))}
          </div>

          <div className="formula-block">
            <div className="formula-label">
              المصدر: <span className="tr">{verbResult.infinitive}</span> | الجذر:{' '}
              <span className="tr" style={{ color: 'var(--accent-primary)' }}>
                {verbResult.root}
              </span>
            </div>
            {verbResult.notesAr.length > 0 ? (
              <ul className="exception-examples" style={{ color: 'var(--accent-crimson)' }}>
                {verbResult.notesAr.map((n, i) => (
                  <li key={i}>{n}</li>
                ))}
              </ul>
            ) : (
              <div className="text-sm muted">فعل قياسي تماماً بدون تغيرات شاذة في الجذر.</div>
            )}
          </div>

          <h3>1. الزمن الحاضر المستمر (Şimdiki Zaman)</h3>
          <div className="table-wrap">
            <table className="grammar-table">
              <thead>
                <tr>
                  <th>الضمير</th>
                  <th>الإثبات</th>
                  <th>النفي</th>
                  <th>السؤال</th>
                  <th>نطق</th>
                </tr>
              </thead>
              <tbody>
                {verbResult.presentContinuous.map((r) => (
                  <tr key={r.pronoun}>
                    <td>
                      <span className="tr">{r.pronoun}</span>{' '}
                      <span className="muted">({r.pronounAr})</span>
                    </td>
                    <td className="tr" style={{ fontWeight: 700 }}>{r.affirmative}</td>
                    <td className="tr">{r.negative}</td>
                    <td className="tr" style={{ color: 'var(--accent-primary)' }}>{r.question}</td>
                    <td>
                      <button
                        type="button"
                        className="icon-audio-btn"
                        onClick={() => speakTurkish(`${r.pronoun} ${r.affirmative}`)}
                      >
                        <Volume2 size={15} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3>2. الزمن الماضي المحدد (Belirli Geçmiş Zaman)</h3>
          <div className="table-wrap">
            <table className="grammar-table">
              <thead>
                <tr>
                  <th>الضمير</th>
                  <th>الإثبات</th>
                  <th>النفي</th>
                  <th>السؤال</th>
                  <th>نطق</th>
                </tr>
              </thead>
              <tbody>
                {verbResult.definitePast.map((r) => (
                  <tr key={r.pronoun}>
                    <td>
                      <span className="tr">{r.pronoun}</span>{' '}
                      <span className="muted">({r.pronounAr})</span>
                    </td>
                    <td className="tr" style={{ fontWeight: 700 }}>{r.affirmative}</td>
                    <td className="tr">{r.negative}</td>
                    <td className="tr" style={{ color: 'var(--accent-primary)' }}>{r.question}</td>
                    <td>
                      <button
                        type="button"
                        className="icon-audio-btn"
                        onClick={() => speakTurkish(`${r.pronoun} ${r.affirmative}`)}
                      >
                        <Volume2 size={15} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '1.25rem',
            }}
          >
            <div>
              <h3>3. صيغة الأمر والنهي (Emir Kipi)</h3>
              <div className="table-wrap">
                <table className="grammar-table">
                  <thead>
                    <tr>
                      <th>المخاطب</th>
                      <th>الأمر</th>
                      <th>النهي</th>
                    </tr>
                  </thead>
                  <tbody>
                    {verbResult.imperative.map((im) => (
                      <tr key={im.person}>
                        <td>{im.person}</td>
                        <td className="tr" style={{ fontWeight: 700 }}>{im.positive}</td>
                        <td className="tr">{im.negative}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <h3>4. صيغة الاقتراح (İstek) والمستقبل (Gelecek)</h3>
              <div className="table-wrap">
                <table className="grammar-table">
                  <thead>
                    <tr>
                      <th>الصيغة</th>
                      <th>المثبت</th>
                      <th>السؤال</th>
                    </tr>
                  </thead>
                  <tbody>
                    {verbResult.optative.map((op) => (
                      <tr key={op.person}>
                        <td>{op.person}</td>
                        <td className="tr" style={{ fontWeight: 700 }}>{op.positive}</td>
                        <td className="tr" style={{ color: 'var(--accent-primary)' }}>{op.question}</td>
                      </tr>
                    ))}
                    <tr>
                      <td>المستقبل (Ben)</td>
                      <td className="tr" style={{ fontWeight: 700 }}>{verbResult.future[0].affirmative}</td>
                      <td className="tr">{verbResult.future[0].question}</td>
                    </tr>
                    <tr>
                      <td>المستقبل (Biz)</td>
                      <td className="tr" style={{ fontWeight: 700 }}>{verbResult.future[3].affirmative}</td>
                      <td className="tr">{verbResult.future[3].question}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================= 3. INTERACTIVE TURKISH CLOCK ================= */}
      {tool === 'clock' && (
        <div>
          <h2>
            محوّل الساعة التركية التفاعلي (
            <span className="tr">Saat kaç?</span> /{' '}
            <span className="tr">Saat kaçta?</span>)
          </h2>
          <p className="text-sm muted">
            حرك المؤشرين لأي ساعة ودقيقة في اليوم لتتعلم فوراً كيف تقول الوقت الآن وكيف تحدد موعداً بالتركية مع النطق.
          </p>

          <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
            {CLOCK_PRESETS.map((p) => (
              <button
                key={p.label}
                type="button"
                className="quick-prompt-btn num"
                onClick={() => {
                  setHour(p.h);
                  setMinute(p.m);
                }}
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="clock-stage">
            {/* Crisp SVG Analog Clock */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.85rem' }}>
              <svg width="230" height="230" viewBox="0 0 220 220" role="img" aria-label={`الساعة ${timeResult.digital}`}>
                <circle cx="110" cy="110" r="102" fill="var(--bg-surface)" stroke="var(--accent-primary)" strokeWidth="4" />
                {[...Array(12)].map((_, i) => {
                  const angle = ((i + 1) * 30 - 90) * (Math.PI / 180);
                  const tx = 110 + Math.cos(angle) * 80;
                  const ty = 110 + Math.sin(angle) * 80 + 5;
                  return (
                    <text
                      key={i}
                      x={tx}
                      y={ty}
                      textAnchor="middle"
                      fontSize="14"
                      fontWeight="700"
                      fill="var(--text-primary)"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                    >
                      {i + 1}
                    </text>
                  );
                })}
                {/* Hour Hand */}
                <line
                  x1="110"
                  y1="110"
                  x2={110 + Math.sin((hourAngle * Math.PI) / 180) * 52}
                  y2={110 - Math.cos((hourAngle * Math.PI) / 180) * 52}
                  stroke="var(--text-primary)"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
                {/* Minute Hand */}
                <line
                  x1="110"
                  y1="110"
                  x2={110 + Math.sin((minuteAngle * Math.PI) / 180) * 76}
                  y2={110 - Math.cos((minuteAngle * Math.PI) / 180) * 76}
                  stroke="var(--accent-crimson)"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <circle cx="110" cy="110" r="5" fill="var(--accent-primary)" />
              </svg>

              <div className="num" style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--accent-primary)' }}>
                {timeResult.digital} <span className="text-sm muted">({timeResult.periodAr})</span>
              </div>
            </div>

            <div>
              {/* Controls */}
              <div style={{ marginBottom: '1.25rem' }}>
                <label className="text-sm" style={{ display: 'block', fontWeight: 700, marginBottom: '0.35rem' }}>
                  الساعة (0 إلى 23): <span className="num">{hour}</span>
                </label>
                <input
                  type="range"
                  min={0}
                  max={23}
                  value={hour}
                  onChange={(e) => setHour(Number(e.target.value))}
                  style={{ width: '100%', accentColor: 'var(--accent-primary)' }}
                />

                <label className="text-sm" style={{ display: 'block', fontWeight: 700, margin: '0.85rem 0 0.35rem' }}>
                  الدقائق (0 إلى 59): <span className="num">{minute}</span>
                </label>
                <input
                  type="range"
                  min={0}
                  max={59}
                  value={minute}
                  onChange={(e) => setMinute(Number(e.target.value))}
                  style={{ width: '100%', accentColor: 'var(--accent-crimson)' }}
                />
              </div>

              <div className="clock-readout-row">
                <div>
                  <div className="text-sm muted">
                    كم الساعة الآن؟ (<span className="tr">Saat kaç?</span>)
                  </div>
                  <div className="tr" style={{ fontSize: 'var(--text-heading)', fontWeight: 700 }}>
                    {timeResult.saatKac}
                  </div>
                </div>
                <button
                  type="button"
                  className="icon-audio-btn"
                  onClick={() => speakTurkish(timeResult.saatKac)}
                >
                  <Volume2 size={17} />
                </button>
              </div>

              <div className="clock-readout-row" style={{ borderRightColor: 'var(--accent-crimson)' }}>
                <div>
                  <div className="text-sm muted">
                    في أي ساعة الموعد؟ (<span className="tr">Saat kaçta?</span>)
                  </div>
                  <div className="tr" style={{ fontSize: 'var(--text-heading)', fontWeight: 700 }}>
                    {timeResult.saatKacta}
                  </div>
                </div>
                <button
                  type="button"
                  className="icon-audio-btn"
                  onClick={() => speakTurkish(timeResult.saatKacta)}
                >
                  <Volume2 size={17} />
                </button>
              </div>

              <p className="text-sm muted" style={{ marginBottom: 0 }}>
                <strong>القاعدة:</strong> {timeResult.ruleAr}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ================= 4. ALPHABET SOUNDBOARD ================= */}
      {tool === 'alphabet' && (
        <div>
          <h2>لوحة الأبجدية التركية التفاعلية (29 حرفاً)</h2>
          <p className="text-sm muted" style={{ marginBottom: '1.25rem' }}>
            اضغط على أي حرف لسماع مثاله بالتركية. الحروف ذات الشريط الأحمر هي الصوتية الثقيلة (Kalın)، والزرقاء هي الصوتية الخفيفة (İnce).
          </p>

          <div className="alphabet-grid">
            {TURKISH_ALPHABET.map((item) => (
              <button
                key={item.upper}
                type="button"
                className={`letter-tile ${item.type !== 'consonant' ? item.type : ''}`}
                onClick={() => speakTurkish(item.exampleTr, 0.8)}
              >
                <div
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '0.35rem',
                  }}
                >
                  <span className="letter-big">
                    {item.upper} {item.lower}
                  </span>
                  <Volume2 size={15} style={{ color: 'var(--accent-primary)' }} />
                </div>
                <div className="tr text-sm" style={{ color: 'var(--accent-primary)', marginBottom: '0.2rem' }}>
                  {item.exampleTr} ({item.exampleAr})
                </div>
                <div className="text-sm muted" style={{ lineHeight: 1.45 }}>
                  {item.soundAr}
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ================= 5. A1 VOCABULARY & FLASHCARDS ================= */}
      {tool === 'vocab' && (
        <div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.85rem',
              flexWrap: 'wrap',
              marginBottom: '1.25rem',
            }}
          >
            <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap', alignItems: 'center' }}>
              <select
                value={vocabCategory}
                onChange={(e) => {
                  setVocabCategory(e.target.value);
                  setCardIdx(0);
                  setCardFlipped(false);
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
                <option value="الكل">كل التصنيفات ({A1_VOCABULARY.length} كلمة)</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>

              <input
                type="search"
                className="sidebar-search-input"
                style={{ width: 200, paddingRight: '0.75rem' }}
                placeholder="ابحث في الكلمات..."
                value={vocabSearch}
                onChange={(e) => {
                  setVocabSearch(e.target.value);
                  setCardIdx(0);
                  setCardFlipped(false);
                }}
              />

              <label
                className="text-sm"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', cursor: 'pointer', fontWeight: 600 }}
              >
                <input
                  type="checkbox"
                  checked={srsOnlyDue}
                  onChange={(e) => {
                    setNowMs(Date.now());
                    setSrsOnlyDue(e.target.checked);
                    setCardIdx(0);
                    setCardFlipped(false);
                  }}
                />
                <span>المستحقة للمراجعة الآن ({dueCount})</span>
              </label>
            </div>

            <div className="segmented-control">
              <button
                type="button"
                className={`segmented-item ${vocabDisplay === 'cards' ? 'active' : ''}`}
                onClick={() => setVocabDisplay('cards')}
              >
                بطاقات مراجعة
              </button>
              <button
                type="button"
                className={`segmented-item ${vocabDisplay === 'table' ? 'active' : ''}`}
                onClick={() => setVocabDisplay('table')}
              >
                جدول المعجم
              </button>
            </div>
          </div>

          {filteredVocab.length === 0 ? (
            <p className="muted">لا توجد كلمات مطابقة لبحثك.</p>
          ) : vocabDisplay === 'cards' ? (
            <div className="flashcard-stage">
              <div className="text-sm muted num" style={{ marginBottom: '0.6rem' }}>
                بطاقة {(cardIdx % filteredVocab.length) + 1} من {filteredVocab.length} ({activeCard.category})
                {srsCards[activeCard.tr]
                  ? ` | مستوى التثبيت: ${srsCards[activeCard.tr].box}/5`
                  : ' | بطاقة جديدة'}
              </div>

              <div
                className="flashcard-box"
                role="button"
                tabIndex={0}
                onClick={() => setCardFlipped((f) => !f)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setCardFlipped((f) => !f);
                  }
                }}
              >
                {!cardFlipped ? (
                  <>
                    <div
                      className="tr"
                      style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--accent-primary)', marginBottom: '0.75rem' }}
                    >
                      {activeCard.tr}
                    </div>
                    <div className="text-sm muted">اضغط على البطاقة أو مفتاح المسافة لإظهار المعنى وتقييم حفظك</div>
                  </>
                ) : (
                  <>
                    <div style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.75rem' }}>
                      {activeCard.ar}
                    </div>
                    <div className="tr" style={{ color: 'var(--accent-primary)', marginBottom: '0.25rem' }}>
                      {activeCard.exampleTr}
                    </div>
                    <div className="text-sm muted">{activeCard.exampleAr}</div>
                  </>
                )}
              </div>

              {cardFlipped && (
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'center',
                    gap: '0.55rem',
                    flexWrap: 'wrap',
                    marginBottom: '0.85rem',
                  }}
                >
                  <button
                    type="button"
                    className="btn-secondary"
                    style={{ borderColor: 'var(--accent-crimson)', color: 'var(--accent-crimson)' }}
                    onClick={() => {
                      onReviewSrsCard(activeCard.tr, 'again');
                      setNowMs(Date.now());
                      setCardFlipped(false);
                      setCardIdx((i) => (i + 1) % Math.max(1, filteredVocab.length));
                    }}
                  >
                    نسيتها (كررها قريباً)
                  </button>
                  <button
                    type="button"
                    className="btn-secondary"
                    style={{ borderColor: 'var(--accent-amber)', color: 'var(--accent-amber)' }}
                    onClick={() => {
                      onReviewSrsCard(activeCard.tr, 'hard');
                      setNowMs(Date.now());
                      setCardFlipped(false);
                      setCardIdx((i) => (i + 1) % Math.max(1, filteredVocab.length));
                    }}
                  >
                    تذكرتها بصعوبة
                  </button>
                  <button
                    type="button"
                    className="btn-secondary"
                    style={{ borderColor: 'var(--accent-emerald)', color: 'var(--accent-emerald)' }}
                    onClick={() => {
                      onReviewSrsCard(activeCard.tr, 'easy');
                      setNowMs(Date.now());
                      setCardFlipped(false);
                      setCardIdx((i) => (i + 1) % Math.max(1, filteredVocab.length));
                    }}
                  >
                    أتقنتها بسهولة
                  </button>
                </div>
              )}

              <div style={{ display: 'flex', justifyContent: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => {
                    setCardIdx((i) => (i - 1 + filteredVocab.length) % filteredVocab.length);
                    setCardFlipped(false);
                  }}
                >
                  <ChevronRight size={17} />
                  <span>السابق</span>
                </button>

                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => speakTurkish(activeCard.tr, 0.88)}
                >
                  <Volume2 size={16} />
                  <span>استمع للكلمة</span>
                </button>

                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => setCardFlipped((f) => !f)}
                >
                  <RotateCw size={15} />
                  <span>اقلب البطاقة</span>
                </button>

                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => {
                    setCardIdx((i) => (i + 1) % filteredVocab.length);
                    setCardFlipped(false);
                  }}
                >
                  <span>التالي</span>
                  <ChevronLeft size={17} />
                </button>
              </div>
            </div>
          ) : (
            <div className="table-wrap">
              <table className="grammar-table">
                <thead>
                  <tr>
                    <th>الكلمة التركية</th>
                    <th>المعنى بالعربي</th>
                    <th>التصنيف</th>
                    <th>مثال في جملة</th>
                    <th>نطق</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredVocab.map((v, i) => (
                    <tr key={`${v.tr}-${i}`}>
                      <td className="tr" style={{ fontWeight: 700 }}>{v.tr}</td>
                      <td>{v.ar}</td>
                      <td className="muted">{v.category}</td>
                      <td>
                        <div className="tr">{v.exampleTr}</div>
                        <div className="muted">{v.exampleAr}</div>
                      </td>
                      <td>
                        <button
                          type="button"
                          className="icon-audio-btn"
                          onClick={() => speakTurkish(v.exampleTr)}
                        >
                          <Volume2 size={15} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
