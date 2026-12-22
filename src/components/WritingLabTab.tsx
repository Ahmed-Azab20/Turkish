import React, { useState, useMemo } from 'react';
import { CheckCircle2, Eye, Sparkles, Volume2 } from 'lucide-react';
import {
  WRITING_PROMPTS,
  analyzeTurkishWriting,
} from '../data/readingWritingConfusables';
import type { WritingCheckReport } from '../data/readingWritingConfusables';
import { speakTurkish } from '../utils/speech';
import { TurkishKeyboardBar } from './TurkishKeyboardBar';

const API_KEY_STORAGE_KEY = 'turkish_a1_gemini_key_v1';

export const WritingLabTab: React.FC = () => {
  const [selectedId, setSelectedId] = useState(WRITING_PROMPTS[0].id);
  const [text, setText] = useState('');
  const [showSample, setShowSample] = useState(false);
  const [report, setReport] = useState<WritingCheckReport | null>(null);
  const [aiFeedback, setAiFeedback] = useState<string | null>(null);
  const [aiLoading, setAiLoading] = useState(false);

  const prompt = useMemo(
    () => WRITING_PROMPTS.find((p) => p.id === selectedId) || WRITING_PROMPTS[0],
    [selectedId]
  );

  const wordCount = useMemo(() => {
    const cleaned = text.trim();
    return cleaned ? cleaned.split(/\s+/).filter(Boolean).length : 0;
  }, [text]);

  const handleSelectPrompt = (id: string) => {
    setSelectedId(id);
    setText('');
    setShowSample(false);
    setReport(null);
    setAiFeedback(null);
  };

  const handleRunLocalCheck = () => {
    const res = analyzeTurkishWriting(text, prompt);
    setReport(res);
  };

  const handleRunAiGrade = async () => {
    let apiKey = '';
    try {
      apiKey = localStorage.getItem(API_KEY_STORAGE_KEY) || '';
    } catch {
      apiKey = '';
    }
    if (!apiKey.trim()) {
      setAiFeedback(
        'لتشغيل التقييم الشامل بالذكاء الاصطناعي، أضف مفتاح Gemini API من إعدادات تبويب "اسأل المعلم". التقييم الفوري المحلي شغال فوق بدون أي مفتاح!'
      );
      return;
    }

    setAiLoading(true);
    setAiFeedback(null);
    try {
      const { GoogleGenAI } = await import('@google/genai');
      const ai = new GoogleGenAI({ apiKey: apiKey.trim() });
      const interaction = await ai.interactions.create({
        model: 'gemini-4-hydrogen',
        system_instruction:
          'أنت مصحح رسمي لامتحان TÖMER A1 للكتابة (Yazma). قيّم فقرة الطالب من 25 درجة، واذكر الأخطاء النحوية أو الصوتية بالتصحيح التركي الصحيح، ثم اكتب نسخة محسنة قصيرة بالعربية المبسطة.',
        input: `الموضوع المطلوب: ${prompt.titleTr} (${prompt.titleAr})\n\nنص الطالب:\n${text}`,
        store: false,
      });
      setAiFeedback(interaction.output_text || 'تعذر استخراج التقييم.');
    } catch (err) {
      setAiFeedback(
        `تعذر الاتصال بـ Gemini API: ${err instanceof Error ? err.message : 'خطأ غير معروف'}`
      );
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="curriculum-grid">
      <aside className="curriculum-sidebar" style={{ position: 'static', maxHeight: 'none' }}>
        <h3>موضوعات التعبير ({WRITING_PROMPTS.length})</h3>
        <ul className="lesson-list">
          {WRITING_PROMPTS.map((wp) => {
            const active = wp.id === prompt.id;
            return (
              <li key={wp.id}>
                <button
                  type="button"
                  className={`lesson-nav-btn ${active ? 'active' : ''}`}
                  onClick={() => handleSelectPrompt(wp.id)}
                >
                  <div>
                    <div style={{ fontWeight: 600 }}>{wp.titleAr}</div>
                    <div className="tr text-sm muted">{wp.titleTr}</div>
                  </div>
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
            <h2 style={{ marginBottom: '0.2rem' }}>{prompt.titleAr}</h2>
            <div className="tr" style={{ color: 'var(--accent-primary)', marginBottom: '0.25rem' }}>
              {prompt.titleTr}
            </div>
            <p className="text-sm muted" style={{ marginBottom: 0 }}>
              {prompt.instructionsAr} (الهدف: {prompt.minWords} إلى {prompt.maxWords} كلمة)
            </p>
          </div>

          <button
            type="button"
            className="btn-ghost"
            onClick={() => setShowSample((v) => !v)}
          >
            <Eye size={16} />
            <span>{showSample ? 'إخفاء النموذج المقترح' : 'عرض نموذج إجابة'}</span>
          </button>
        </div>

        {/* Clickable Helper Starters */}
        <div style={{ marginBottom: '0.85rem' }}>
          <div className="text-sm muted" style={{ marginBottom: '0.35rem', fontWeight: 600 }}>
            جمل مساعدة (اضغط لإضافتها إلى نصك):
          </div>
          <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
            {prompt.helperPhrases.map((hp, idx) => (
              <button
                key={idx}
                type="button"
                className="quick-prompt-btn"
                title={hp.ar}
                onClick={() =>
                  setText((prev) => (prev.trim() ? `${prev.trim()} ${hp.tr}` : hp.tr))
                }
              >
                <span className="tr">{hp.tr}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Writing Editor */}
        <textarea
          rows={6}
          className="tr-input"
          style={{ width: '100%', resize: 'vertical', lineHeight: 1.7 }}
          placeholder="اكتب فقرتك باللغة التركية هنا..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.75rem',
            flexWrap: 'wrap',
            marginTop: '0.5rem',
          }}
        >
          <TurkishKeyboardBar onInsert={(ch) => setText((prev) => prev + ch)} />
          <span
            className="text-sm num"
            style={{
              fontWeight: 700,
              color:
                wordCount >= prompt.minWords
                  ? 'var(--accent-emerald)'
                  : 'var(--text-muted)',
            }}
          >
            عدد الكلمات: {wordCount} / {prompt.minWords}
          </span>
        </div>

        <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap', marginTop: '1rem' }}>
          <button
            type="button"
            className="btn-primary"
            disabled={wordCount < 3}
            onClick={handleRunLocalCheck}
          >
            <CheckCircle2 size={16} />
            <span>فحص القواعد والتقييم الفوري</span>
          </button>

          <button
            type="button"
            className="btn-secondary"
            disabled={wordCount < 5 || aiLoading}
            onClick={handleRunAiGrade}
          >
            <Sparkles size={16} />
            <span>{aiLoading ? 'جارٍ التقييم...' : 'تقييم عميق بـ Gemini AI'}</span>
          </button>

          {text.trim().length > 0 && (
            <button
              type="button"
              className="btn-ghost"
              onClick={() => speakTurkish(text, 0.88)}
            >
              <Volume2 size={16} />
              <span>استمع لنصك</span>
            </button>
          )}
        </div>

        {/* Local Instant Grammar Check Report */}
        {report && (
          <div style={{ marginTop: '1.25rem' }}>
            <div className="formula-block">
              <div className="formula-label num">
                التقييم التقديري الفوري: {report.scoreOutOf25} / 25
              </div>

              {report.positivesAr.length > 0 && (
                <ul className="tips-list" style={{ color: 'var(--accent-emerald)', marginBottom: '0.5rem' }}>
                  {report.positivesAr.map((p, i) => (
                    <li key={i}>{p}</li>
                  ))}
                </ul>
              )}

              {report.issues.length === 0 ? (
                <div className="text-sm" style={{ color: 'var(--accent-emerald)', fontWeight: 600 }}>
                  ممتاز! لم يتم رصد أي من أخطاء المستوى الأول الشائعة في نصك.
                </div>
              ) : (
                <div>
                  <div className="text-sm" style={{ color: 'var(--accent-crimson)', fontWeight: 700, marginBottom: '0.35rem' }}>
                    ملاحظات وأخطاء شائعة تم رصدها ({report.issues.length}):
                  </div>
                  {report.issues.map((iss, idx) => (
                    <div key={idx} className="exception-item" style={{ padding: '0.7rem 0.9rem' }}>
                      <div>
                        كُتبت: <span className="tr" style={{ color: 'var(--accent-crimson)' }}>{iss.found}</span>
                        {' | '}التصحيح المقترح: <span className="tr" style={{ color: 'var(--accent-emerald)' }}>{iss.suggestion}</span>
                      </div>
                      <div className="text-sm muted">{iss.reasonAr}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Optional Gemini AI Deep Grading */}
        {aiFeedback && (
          <div className="feedback-strip correct" style={{ whiteSpace: 'pre-wrap' }}>
            {aiFeedback}
          </div>
        )}

        {/* Model Answer */}
        {showSample && (
          <div className="formula-block" style={{ marginTop: '1rem' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '0.45rem',
              }}
            >
              <strong>نموذج إجابة متكامل بمستوى A1:</strong>
              <button
                type="button"
                className="icon-audio-btn"
                onClick={() => speakTurkish(prompt.sampleTr, 0.85)}
              >
                <Volume2 size={15} />
              </button>
            </div>
            <p className="tr-block" style={{ maxWidth: '100%', marginBottom: 0 }}>
              {prompt.sampleTr}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
