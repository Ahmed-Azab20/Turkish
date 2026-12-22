import React, { useState, useEffect, useRef } from 'react';
import {
  BookOpen,
  KeyRound,
  Send,
  Trash2,
  Volume2,
  X,
} from 'lucide-react';
import type { ChatMessage } from '../types';
import { askTurkishTutor } from '../engine/tutorEngine';
import { getLessonById } from '../data/allLessons';
import { speakTurkish } from '../utils/speech';
import { TurkishKeyboardBar } from './TurkishKeyboardBar';

const CHAT_STORAGE_KEY = 'turkish_a1_tutor_chat_v1';
const API_KEY_STORAGE_KEY = 'turkish_a1_gemini_key_v1';

interface TutorPanelProps {
  currentLessonId?: string;
  initialPrompt?: string | null;
  onConsumeInitialPrompt?: () => void;
  onJumpToLesson: (lessonId: string) => void;
  onCloseDrawer?: () => void;
  isDrawer?: boolean;
}

const DEFAULT_WELCOME: ChatMessage = {
  id: 'welcome',
  role: 'assistant',
  content:
    'أهلاً بك يا بطل! أنا معلمك الذكي لقواعد اللغة التركية A1.\nتقدر تسألني عن أي قاعدة، أو تكتب أي فعل أصرفه لك (مثل: صرف فعل gitmek)، أو أي اسم أحلل توافقه الصوتي والملكية له (مثل: حلل كلمة kitap)، أو أي توقيت أقرأه لك بالتركي (مثل: الساعة 04:45).',
  turkishSnippets: [
    { tr: 'Merhaba! Türkçe öğrenmeye hazır mısın?', ar: 'مرحباً! هل أنت مستعد لتعلم التركية؟' },
  ],
  relatedLessonIds: ['u1-harmony', 'u3-present'],
  source: 'local',
  timestamp: Date.now(),
};

const QUICK_PROMPTS = [
  'الفرق بين değil و yok',
  'صرف فعل gitmek',
  'حلل كلمة kitap',
  'الساعة 04:45 بالتركي',
  'اشرح قاعدة Fıstıkçı Şahap',
  'امتى أستخدم المفعول به -(y)I؟',
  'الفرق بين bazı و birkaç',
];

function loadChat(): ChatMessage[] {
  try {
    const raw = localStorage.getItem(CHAT_STORAGE_KEY);
    if (!raw) return [DEFAULT_WELCOME];
    const parsed = JSON.parse(raw) as ChatMessage[];
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : [DEFAULT_WELCOME];
  } catch {
    return [DEFAULT_WELCOME];
  }
}

export const TutorPanel: React.FC<TutorPanelProps> = ({
  currentLessonId,
  initialPrompt,
  onConsumeInitialPrompt,
  onJumpToLesson,
  onCloseDrawer,
  isDrawer = false,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>(loadChat);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [showKeyBox, setShowKeyBox] = useState(false);
  const [showTrKeys, setShowTrKeys] = useState(false);
  const [apiKey, setApiKey] = useState<string>(() => {
    try {
      return localStorage.getItem(API_KEY_STORAGE_KEY) || '';
    } catch {
      return '';
    }
  });
  const [draftKey, setDraftKey] = useState(apiKey);
  const endRef = useRef<HTMLDivElement | null>(null);
  const lastInitialPromptRef = useRef<string | null>(null);
  const msgSeqRef = useRef(0);

  const nextId = (prefix: string) => {
    msgSeqRef.current += 1;
    return `${prefix}-${Date.now()}-${msgSeqRef.current}`;
  };

  useEffect(() => {
    try {
      localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(messages.slice(-40)));
    } catch {
      // Ignore
    }
  }, [messages]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const sendQuestion = async (rawText: string) => {
    const text = rawText.trim();
    if (!text || loading) return;

    const userMsg: ChatMessage = {
      id: nextId('u'),
      role: 'user',
      content: text,
      source: 'local',
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    const historySummary = messages
      .slice(-4)
      .map((m) => `${m.role === 'user' ? 'الطالب' : 'المعلم'}: ${m.content.slice(0, 180)}`)
      .join('\n');

    const res = await askTurkishTutor(text, {
      apiKey,
      currentLessonId,
      historySummary,
    });

    const botMsg: ChatMessage = {
      id: nextId('a'),
      role: 'assistant',
      content: res.content,
      turkishSnippets: res.turkishSnippets,
      relatedLessonIds: res.relatedLessonIds,
      source: res.source,
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, botMsg]);
    setLoading(false);
  };

  useEffect(() => {
    if (
      initialPrompt &&
      initialPrompt.trim().length > 0 &&
      lastInitialPromptRef.current !== initialPrompt
    ) {
      lastInitialPromptRef.current = initialPrompt;
      sendQuestion(initialPrompt);
      onConsumeInitialPrompt?.();
    } else if (!initialPrompt) {
      lastInitialPromptRef.current = null;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialPrompt]);

  const saveKey = () => {
    const cleaned = draftKey.trim();
    setApiKey(cleaned);
    try {
      if (cleaned) localStorage.setItem(API_KEY_STORAGE_KEY, cleaned);
      else localStorage.removeItem(API_KEY_STORAGE_KEY);
    } catch {
      // Ignore
    }
    setShowKeyBox(false);
  };

  const activeLesson = currentLessonId ? getLessonById(currentLessonId) : undefined;

  return (
    <div className="tutor-container">
      <div className="tutor-header">
        <div>
          <h2 style={{ marginBottom: '0.1rem' }}>المعلم الذكي للتركية A1</h2>
          <div className="text-sm muted">
            {apiKey
              ? 'وضع Gemini AI المتقدم مفعل (مع المحرك المحلي)'
              : 'المحرك الذكي المدمج جاهز للرد الفوري بدون إنترنت'}
            {activeLesson && isDrawer ? ` | الدرس الحالي: ${activeLesson.titleAr}` : ''}
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
          <button
            type="button"
            className="btn-ghost"
            onClick={() => setShowKeyBox((v) => !v)}
            title="ربط مفتاح Gemini API اختياري"
          >
            <KeyRound size={16} />
            <span>{apiKey ? 'Gemini مفعل' : 'تفعيل Gemini AI'}</span>
          </button>

          <button
            type="button"
            className="btn-ghost"
            onClick={() => setMessages([DEFAULT_WELCOME])}
            title="مسح المحادثة"
          >
            <Trash2 size={16} />
          </button>

          {isDrawer && onCloseDrawer && (
            <button
              type="button"
              className="btn-ghost"
              onClick={onCloseDrawer}
              aria-label="إغلاق نافذة المعلم"
            >
              <X size={18} />
            </button>
          )}
        </div>
      </div>

      {/* Optional Gemini API Settings */}
      {showKeyBox && (
        <div
          style={{
            padding: '0.9rem 1.25rem',
            backgroundColor: 'var(--accent-primary-soft)',
            borderBottom: '1px solid var(--border-hairline)',
          }}
        >
          <div className="text-sm" style={{ fontWeight: 700, marginBottom: '0.35rem' }}>
            ربط مفتاح Gemini API (اختياري تماماً)
          </div>
          <p className="text-sm muted" style={{ marginBottom: '0.6rem' }}>
            البرنامج يجاوبك فوراً بالمحرك المحلي المدمج بدون أي مفتاح. لو أردت محادثة AI مفتوحة لأي سؤال حر أو تصحيح فقرات كاملة، أدخل مفتاح Gemini API هنا (يُحفظ داخل متصفحك فقط).
          </p>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <input
              type="password"
              className="tr-input"
              style={{ flex: 1, minWidth: 200 }}
              placeholder="AIza..."
              value={draftKey}
              onChange={(e) => setDraftKey(e.target.value)}
            />
            <button type="button" className="btn-primary" onClick={saveKey}>
              حفظ المفتاح
            </button>
            {apiKey && (
              <button
                type="button"
                className="btn-secondary"
                onClick={() => {
                  setDraftKey('');
                  setApiKey('');
                  localStorage.removeItem(API_KEY_STORAGE_KEY);
                  setShowKeyBox(false);
                }}
              >
                إلغاء الربط
              </button>
            )}
          </div>
        </div>
      )}

      {/* Messages Stream */}
      <div className="tutor-messages">
        {messages.map((msg) => (
          <div key={msg.id} className={`chat-bubble ${msg.role}`}>
            <div>{msg.content}</div>

            {msg.role === 'assistant' &&
              msg.turkishSnippets &&
              msg.turkishSnippets.length > 0 && (
                <div className="snippet-list">
                  {msg.turkishSnippets.map((sn, i) => (
                    <div key={i} className="snippet-row">
                      <div>
                        <div className="tr" style={{ color: 'var(--text-primary)' }}>
                          {sn.tr}
                        </div>
                        {sn.ar && <div className="text-sm muted">{sn.ar}</div>}
                      </div>
                      <button
                        type="button"
                        className="icon-audio-btn"
                        onClick={() => speakTurkish(sn.tr, 0.9)}
                        aria-label={`استمع إلى ${sn.tr}`}
                      >
                        <Volume2 size={15} />
                      </button>
                    </div>
                  ))}
                </div>
              )}

            {msg.role === 'assistant' &&
              msg.relatedLessonIds &&
              msg.relatedLessonIds.length > 0 && (
                <div className="related-lessons-row">
                  <span className="text-sm muted">دروس مرتبطة:</span>
                  {msg.relatedLessonIds.map((id) => {
                    const l = getLessonById(id);
                    if (!l) return null;
                    return (
                      <button
                        key={id}
                        type="button"
                        className="btn-secondary"
                        style={{ padding: '0.3rem 0.65rem' }}
                        onClick={() => {
                          onJumpToLesson(l.id);
                          onCloseDrawer?.();
                        }}
                      >
                        <BookOpen size={14} />
                        <span>{l.titleAr}</span>
                      </button>
                    );
                  })}
                </div>
              )}
          </div>
        ))}

        {loading && (
          <div className="chat-bubble assistant muted">جارٍ تجهيز الإجابة...</div>
        )}
        <div ref={endRef} />
      </div>

      {/* Composer */}
      <div className="tutor-composer">
        <div className="quick-prompts-row">
          {QUICK_PROMPTS.map((q) => (
            <button
              key={q}
              type="button"
              className="quick-prompt-btn"
              onClick={() => sendQuestion(q)}
            >
              {q}
            </button>
          ))}
        </div>

        <form
          className="tutor-input-row"
          onSubmit={(e) => {
            e.preventDefault();
            sendQuestion(input);
          }}
        >
          <input
            type="text"
            className="tutor-input"
            placeholder="اسأل عن أي قاعدة أو كلمة أو فعل أو توقيت..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button
            type="button"
            className="btn-secondary"
            onClick={() => setShowTrKeys((v) => !v)}
            title="إظهار الحروف التركية الخاصة"
          >
            ğ ş
          </button>
          <button
            type="submit"
            className="btn-primary"
            disabled={!input.trim() || loading}
          >
            <Send size={16} />
            <span>إرسال</span>
          </button>
        </form>

        {showTrKeys && (
          <TurkishKeyboardBar onInsert={(ch) => setInput((prev) => prev + ch)} />
        )}
      </div>
    </div>
  );
};
