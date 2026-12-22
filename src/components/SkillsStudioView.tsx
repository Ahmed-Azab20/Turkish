import React, { useState, useMemo, useRef } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Headphones,
  MessageSquare,
  Mic,
  MicOff,
  PenTool,
  RotateCcw,
  Volume2,
  XCircle,
} from 'lucide-react';
import {
  LISTENING_EXERCISES,
  ROLEPLAY_DIALOGUES,
} from '../data/skillsAndCheatSheets';
import { speakTurkish } from '../utils/speech';
import {
  playCelebrationChord,
  playCorrectChime,
  playWrongTone,
} from '../utils/sounds';
import { toTrLower } from '../engine/turkishMorphology';
import { TurkishKeyboardBar } from './TurkishKeyboardBar';
import { ReadingStoriesTab } from './ReadingStoriesTab';
import { WritingLabTab } from './WritingLabTab';

interface SkillsStudioViewProps {
  completedDialogues: string[];
  completedStories: string[];
  listeningSolved: number;
  speakingSolved: number;
  onListeningSolved: () => void;
  onSpeakingSolved: () => void;
  onDialogueCompleted: (dialogueId: string) => void;
  onStoryCompleted: (storyId: string) => void;
  onJumpToLesson: (lessonId: string) => void;
}

type StudioTab = 'listening' | 'speaking' | 'dialogues' | 'reading' | 'writing';

// Minimal Web Speech Recognition browser interface
interface BrowserSpeechRecognition {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

function getSpeechRecognitionCtor(): (new () => BrowserSpeechRecognition) | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as {
    SpeechRecognition?: new () => BrowserSpeechRecognition;
    webkitSpeechRecognition?: new () => BrowserSpeechRecognition;
  };
  return w.SpeechRecognition || w.webkitSpeechRecognition || null;
}

function cleanTokens(sentence: string): string[] {
  return toTrLower(sentence)
    .replace(/[.,!?;:'"()،؟]/g, '')
    .split(/\s+/)
    .filter(Boolean);
}

export const SkillsStudioView: React.FC<SkillsStudioViewProps> = ({
  completedDialogues,
  completedStories,
  listeningSolved,
  speakingSolved,
  onListeningSolved,
  onSpeakingSolved,
  onDialogueCompleted,
  onStoryCompleted,
  onJumpToLesson,
}) => {
  const [tab, setTab] = useState<StudioTab>('listening');

  // ================= 1. LISTENING & DICTATION STATE =================
  const [listenIdx, setListenIdx] = useState(0);
  const [listenMode, setListenMode] = useState<'words' | 'type'>('words');
  const [typedDictation, setTypedDictation] = useState('');
  const [pickedWordIndices, setPickedWordIndices] = useState<number[]>([]);
  const [listenStatus, setListenStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [showArabicClue, setShowArabicClue] = useState(false);

  const activeListen = LISTENING_EXERCISES[listenIdx % LISTENING_EXERCISES.length];
  const targetListenWords = useMemo(
    () => activeListen.tr.split(/\s+/),
    [activeListen]
  );

  const wordCatchPool = useMemo(() => {
    const combined = [...targetListenWords, ...activeListen.distractors];
    const seed = activeListen.id.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);
    return combined
      .map((text, idx) => ({ text, idx }))
      .sort((a, b) => {
        const ha = ((a.idx + 1) * 31 + seed) % 23;
        const hb = ((b.idx + 1) * 31 + seed) % 23;
        return ha - hb;
      });
  }, [activeListen, targetListenWords]);

  const resetListenCard = (nextIndex: number) => {
    setListenIdx(nextIndex);
    setTypedDictation('');
    setPickedWordIndices([]);
    setListenStatus('idle');
    setShowArabicClue(false);
  };

  const checkListening = () => {
    if (listenMode === 'words') {
      const built = pickedWordIndices.map((i) => wordCatchPool[i].text).join(' ');
      const ok = cleanTokens(built).join(' ') === cleanTokens(activeListen.tr).join(' ');
      setListenStatus(ok ? 'correct' : 'wrong');
      if (ok) {
        playCorrectChime();
        onListeningSolved();
      } else {
        playWrongTone();
      }
    } else {
      const ok =
        cleanTokens(typedDictation).join(' ') ===
        cleanTokens(activeListen.tr).join(' ');
      setListenStatus(ok ? 'correct' : 'wrong');
      if (ok) {
        playCorrectChime();
        onListeningSolved();
      } else {
        playWrongTone();
      }
    }
  };

  // ================= 2. SPEAKING & PRONUNCIATION STATE =================
  const [speakIdx, setSpeakIdx] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [spokenTranscript, setSpokenTranscript] = useState('');
  const [speechError, setSpeechError] = useState<string | null>(null);
  const recognitionRef = useRef<BrowserSpeechRecognition | null>(null);

  const activeSpeak = LISTENING_EXERCISES[speakIdx % LISTENING_EXERCISES.length];
  const speechSupported = useMemo(() => getSpeechRecognitionCtor() !== null, []);

  const startSpeakingRecognition = () => {
    const Ctor = getSpeechRecognitionCtor();
    if (!Ctor) {
      setSpeechError(
        'هذا المتصفح المدمج لا يفعل محرك التعرف الصوتي للمايكروفون. افتح الرابط في متصفح Chrome أو Edge الخارجي لتشغيل المايك المباشر، أو قارن صوتك بالنطق القياسي أدناه.'
      );
      return;
    }

    if (isRecording && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsRecording(false);
      return;
    }

    try {
      setSpeechError(null);
      setSpokenTranscript('');
      const rec = new Ctor();
      rec.lang = 'tr-TR';
      rec.interimResults = false;
      rec.maxAlternatives = 1;

      rec.onresult = (event) => {
        const transcript = event.results[0]?.[0]?.transcript || '';
        setSpokenTranscript(transcript);
        const expected = cleanTokens(activeSpeak.tr);
        const actual = cleanTokens(transcript);
        const matched = expected.filter((w) => actual.includes(w)).length;
        if (expected.length > 0 && matched / expected.length >= 0.75) {
          onSpeakingSolved();
        }
      };

      rec.onerror = (ev) => {
        setSpeechError(
          ev.error === 'not-allowed'
            ? 'يرجى السماح بصلاحية المايكروفون في المتصفح ثم المحاولة مرة أخرى.'
            : 'لم نتمكن من التقاط الصوت بوضوح، حاول مرة أخرى في مكان هادئ.'
        );
        setIsRecording(false);
      };

      rec.onend = () => {
        setIsRecording(false);
      };

      recognitionRef.current = rec;
      setIsRecording(true);
      rec.start();
    } catch {
      setSpeechError('تعذر تشغيل المايكروفون في هذه النافذة. جرب فتح الموقع في Chrome خارجي.');
      setIsRecording(false);
    }
  };

  const speakingDiff = useMemo(() => {
    if (!spokenTranscript.trim()) return null;
    const expectedRaw = activeSpeak.tr.split(/\s+/);
    const actualClean = new Set(cleanTokens(spokenTranscript));
    let hitCount = 0;
    const items = expectedRaw.map((rawWord) => {
      const clean = cleanTokens(rawWord)[0] || '';
      const hit = actualClean.has(clean);
      if (hit) hitCount += 1;
      return { rawWord, hit };
    });
    const accuracy = Math.round((hitCount / Math.max(1, expectedRaw.length)) * 100);
    return { items, accuracy };
  }, [activeSpeak.tr, spokenTranscript]);

  // ================= 3. INTERACTIVE DIALOGUES STATE =================
  const [selectedDialogueId, setSelectedDialogueId] = useState(ROLEPLAY_DIALOGUES[0].id);
  const [turnIndex, setTurnIndex] = useState(0);
  const [chosenOptionIdx, setChosenOptionIdx] = useState<number | null>(null);
  const [dialogueHistory, setDialogueHistory] = useState<
    { npcTr: string; npcAr: string; speakerAr: string; userTr: string; userAr: string }[]
  >([]);

  const activeDialogue = useMemo(
    () =>
      ROLEPLAY_DIALOGUES.find((d) => d.id === selectedDialogueId) ||
      ROLEPLAY_DIALOGUES[0],
    [selectedDialogueId]
  );

  const isDialogueFinished = turnIndex >= activeDialogue.turns.length;
  const currentTurn = !isDialogueFinished ? activeDialogue.turns[turnIndex] : null;

  const selectDialogue = (id: string) => {
    setSelectedDialogueId(id);
    setTurnIndex(0);
    setChosenOptionIdx(null);
    setDialogueHistory([]);
  };

  return (
    <div className="workspace-surface">
      <div className="lab-toolbar">
        <div>
          <h1>مختبر المهارات العملية والمحادثات</h1>
          <p className="muted" style={{ marginBottom: 0 }}>
            درب أذنك على الإملاء التركي، اختبر نطقك بالمايكروفون، ومارس الحوارات اليومية في مواقف حقيقية.
          </p>
        </div>

        <div className="segmented-control" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'listening'}
            className={`segmented-item ${tab === 'listening' ? 'active' : ''}`}
            onClick={() => setTab('listening')}
          >
            <Headphones size={15} style={{ verticalAlign: 'middle', marginLeft: 5 }} />
            الاستماع والإملاء ({listeningSolved})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'speaking'}
            className={`segmented-item ${tab === 'speaking' ? 'active' : ''}`}
            onClick={() => setTab('speaking')}
          >
            <Mic size={15} style={{ verticalAlign: 'middle', marginLeft: 5 }} />
            مدرب النطق ({speakingSolved})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'dialogues'}
            className={`segmented-item ${tab === 'dialogues' ? 'active' : ''}`}
            onClick={() => setTab('dialogues')}
          >
            <MessageSquare size={15} style={{ verticalAlign: 'middle', marginLeft: 5 }} />
            حوارات المواقف ({completedDialogues.length}/{ROLEPLAY_DIALOGUES.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'reading'}
            className={`segmented-item ${tab === 'reading' ? 'active' : ''}`}
            onClick={() => setTab('reading')}
          >
            <BookOpen size={15} style={{ verticalAlign: 'middle', marginLeft: 5 }} />
            قصص القراءة ({completedStories.length}/4)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'writing'}
            className={`segmented-item ${tab === 'writing' ? 'active' : ''}`}
            onClick={() => setTab('writing')}
          >
            <PenTool size={15} style={{ verticalAlign: 'middle', marginLeft: 5 }} />
            مدرب الكتابة
          </button>
        </div>
      </div>

      {/* =======================================================
          1. LISTENING & DICTATION STUDIO
         ======================================================= */}
      {tab === 'listening' && (
        <div>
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
              <h2 style={{ marginBottom: '0.2rem' }}>استمع للجملة واكتب أو التقط ما سمعته</h2>
              <span className="text-sm muted num">
                تمرين {(listenIdx % LISTENING_EXERCISES.length) + 1} من {LISTENING_EXERCISES.length}
              </span>
            </div>

            <div className="segmented-control">
              <button
                type="button"
                className={`segmented-item ${listenMode === 'words' ? 'active' : ''}`}
                onClick={() => {
                  setListenMode('words');
                  setListenStatus('idle');
                }}
              >
                التقاط الكلمات المسموعة
              </button>
              <button
                type="button"
                className={`segmented-item ${listenMode === 'type' ? 'active' : ''}`}
                onClick={() => {
                  setListenMode('type');
                  setListenStatus('idle');
                }}
              >
                إملاء كتابي كامل
              </button>
            </div>
          </div>

          <div className="audio-stage-box">
            <p className="muted" style={{ marginBottom: '0.9rem' }}>
              اضغط لسماع الجملة التركية (النص مخفي حتى تختبر أذنك على التوافق الصوتي والتشديد)
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', justifyContent: 'center' }}>
              <button
                type="button"
                className="btn-primary"
                onClick={() => speakTurkish(activeListen.tr, 0.92)}
              >
                <Volume2 size={18} />
                <span>تشغيل الصوت الطبيعي</span>
              </button>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => speakTurkish(activeListen.tr, 0.58)}
              >
                <Volume2 size={17} />
                <span>تشغيل بطيء للتدقيق (0.6x)</span>
              </button>
              <button
                type="button"
                className="btn-ghost"
                onClick={() => setShowArabicClue((v) => !v)}
              >
                {showArabicClue ? 'إخفاء الترجمة المساعدة' : 'إظهار المعنى بالعربي'}
              </button>
            </div>

            {showArabicClue && (
              <div style={{ marginTop: '0.85rem', fontWeight: 600, color: 'var(--accent-primary)' }}>
                المعنى: {activeListen.ar}
              </div>
            )}
          </div>

          {listenMode === 'words' ? (
            <div className="quiz-box">
              <div className="text-sm muted" style={{ marginBottom: '0.4rem' }}>
                انتبه: توجد كلمات مخادعة بأخطاء شائعة، اختر فقط الكلمات الصحيحة التي سمعتها بالترتيب:
              </div>

              <div className="sentence-dropzone">
                {pickedWordIndices.length === 0 ? (
                  <span className="text-sm muted" style={{ direction: 'rtl', width: '100%' }}>
                    اضغط على الكلمات التي سمعتها بالأسفل...
                  </span>
                ) : (
                  pickedWordIndices.map((poolIdx, pos) => (
                    <button
                      key={`${poolIdx}-${pos}`}
                      type="button"
                      className="token-btn placed"
                      onClick={() => {
                        setPickedWordIndices((prev) => prev.filter((_, i) => i !== pos));
                        setListenStatus('idle');
                      }}
                    >
                      {wordCatchPool[poolIdx].text}
                    </button>
                  ))
                )}
              </div>

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '0.5rem',
                  direction: 'ltr',
                  marginBottom: '1.1rem',
                }}
              >
                {wordCatchPool.map((item, idx) => {
                  const used = pickedWordIndices.includes(idx);
                  return (
                    <button
                      key={idx}
                      type="button"
                      className="token-btn"
                      disabled={used}
                      style={used ? { opacity: 0.35 } : undefined}
                      onClick={() => {
                        setPickedWordIndices((prev) => [...prev, idx]);
                        setListenStatus('idle');
                      }}
                    >
                      {item.text}
                    </button>
                  );
                })}
              </div>

              <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="btn-primary"
                  disabled={pickedWordIndices.length === 0}
                  onClick={checkListening}
                >
                  تحقق مما سمعت
                </button>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => {
                    setPickedWordIndices([]);
                    setListenStatus('idle');
                  }}
                >
                  مسح
                </button>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => resetListenCard((listenIdx + 1) % LISTENING_EXERCISES.length)}
                >
                  الجملة التالية
                </button>
              </div>
            </div>
          ) : (
            <div className="quiz-box">
              <label className="text-sm" style={{ display: 'block', fontWeight: 700, marginBottom: '0.45rem' }}>
                اكتب الجملة التركية التي سمعتها:
              </label>
              <input
                type="text"
                className="tr-input"
                style={{ width: '100%', marginBottom: '0.5rem' }}
                placeholder="اكتب هنا ما سمعته بالتركية..."
                value={typedDictation}
                onChange={(e) => {
                  setTypedDictation(e.target.value);
                  setListenStatus('idle');
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && typedDictation.trim()) checkListening();
                }}
              />
              <TurkishKeyboardBar
                onInsert={(ch) => setTypedDictation((prev) => prev + ch)}
              />

              <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap', marginTop: '1rem' }}>
                <button
                  type="button"
                  className="btn-primary"
                  disabled={!typedDictation.trim()}
                  onClick={checkListening}
                >
                  تصحيح الإملاء
                </button>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => resetListenCard((listenIdx + 1) % LISTENING_EXERCISES.length)}
                >
                  الجملة التالية
                </button>
              </div>
            </div>
          )}

          {listenStatus !== 'idle' && (
            <div className={`feedback-strip ${listenStatus}`}>
              <div style={{ marginBottom: '0.3rem' }}>
                <strong>
                  {listenStatus === 'correct'
                    ? 'سمع ممتاز! الجملة صحيحة تماماً: '
                    : 'النص الدقيق للجملة هو: '}
                </strong>
                <span className="tr">{activeListen.tr}</span>
              </div>
              <div>المعنى: {activeListen.ar}</div>
              <div style={{ color: 'var(--accent-primary)', marginTop: '0.25rem' }}>
                ملاحظة القاعدة: {activeListen.grammarNoteAr}
              </div>
              <button
                type="button"
                className="btn-ghost"
                style={{ marginTop: '0.4rem', padding: '0.25rem 0.6rem' }}
                onClick={() => onJumpToLesson(activeListen.lessonId)}
              >
                راجع درس هذه القاعدة
              </button>
            </div>
          )}
        </div>
      )}

      {/* =======================================================
          2. MICROPHONE PRONUNCIATION COACH
         ======================================================= */}
      {tab === 'speaking' && (
        <div>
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
              <h2 style={{ marginBottom: '0.2rem' }}>انطق الجملة التركية بصوتك وقيم دقة مخارج الحروف</h2>
              <span className="text-sm muted num">
                جملة {(speakIdx % LISTENING_EXERCISES.length) + 1} من {LISTENING_EXERCISES.length}
              </span>
            </div>

            <button
              type="button"
              className="btn-secondary"
              onClick={() => {
                setSpeakIdx((i) => (i + 1) % LISTENING_EXERCISES.length);
                setSpokenTranscript('');
                setSpeechError(null);
              }}
            >
              جملة جديدة للتدريب
            </button>
          </div>

          <div className="audio-stage-box">
            <div
              className="tr"
              style={{
                fontSize: '1.4rem',
                fontWeight: 800,
                color: 'var(--accent-primary)',
                marginBottom: '0.4rem',
              }}
            >
              {activeSpeak.tr}
            </div>
            <div className="muted" style={{ marginBottom: '1.1rem' }}>
              {activeSpeak.ar}
            </div>

            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', justifyContent: 'center' }}>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => speakTurkish(activeSpeak.tr, 0.88)}
              >
                <Volume2 size={17} />
                <span>اسمع النطق القياسي أولاً</span>
              </button>

              <button
                type="button"
                className={`mic-btn ${isRecording ? 'recording' : ''}`}
                onClick={startSpeakingRecognition}
              >
                {isRecording ? <MicOff size={18} /> : <Mic size={18} />}
                <span>{isRecording ? 'جارٍ الاستماع... اضغط للإيقاف' : 'ابدأ النطق بالمايكروفون'}</span>
              </button>
            </div>

            {!speechSupported && !speechError && (
              <p className="text-sm muted" style={{ marginTop: '0.9rem', marginBottom: 0 }}>
                ملاحظة: لتشغيل التعرف التلقائي على الصوت عبر المايكروفون، افتح رابط الموقع في متصفح Chrome أو Edge الخارجي.
              </p>
            )}
          </div>

          {speechError && (
            <div className="feedback-strip wrong" style={{ marginBottom: '1rem' }}>
              {speechError}
            </div>
          )}

          {speakingDiff && (
            <div
              className={`feedback-strip ${speakingDiff.accuracy >= 75 ? 'correct' : 'wrong'}`}
            >
              <div style={{ fontWeight: 700, marginBottom: '0.4rem' }}>
                نسبة تطابق النطق: <span className="num">{speakingDiff.accuracy}%</span>
                {speakingDiff.accuracy >= 75 ? ' (نطق ممتاز وواضح!)' : ' (حاول مرة أخرى بوضوح أكبر على الحروف الملونة بالأحمر)'}
              </div>
              <div className="text-sm muted" style={{ marginBottom: '0.35rem' }}>
                ما التقطه المايكروفون: <span className="tr">{spokenTranscript}</span>
              </div>
              <div
                style={{
                  display: 'flex',
                  gap: '0.4rem',
                  flexWrap: 'wrap',
                  direction: 'ltr',
                  justifyContent: 'flex-end',
                  marginTop: '0.5rem',
                }}
              >
                {speakingDiff.items.map((w, idx) => (
                  <span
                    key={idx}
                    className={`tr ${w.hit ? 'diff-word-ok' : 'diff-word-miss'}`}
                  >
                    {w.rawWord}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* =======================================================
          3. INTERACTIVE REAL-LIFE ROLEPLAY DIALOGUES
         ======================================================= */}
      {tab === 'dialogues' && (
        <div className="curriculum-grid">
          {/* Scenario Picker Sidebar */}
          <aside className="curriculum-sidebar" style={{ position: 'static', maxHeight: 'none' }}>
            <h3>اختر موقف المحادثة</h3>
            <ul className="lesson-list">
              {ROLEPLAY_DIALOGUES.map((dlg) => {
                const done = completedDialogues.includes(dlg.id);
                const active = dlg.id === activeDialogue.id;
                return (
                  <li key={dlg.id}>
                    <button
                      type="button"
                      className={`lesson-nav-btn ${active ? 'active' : ''}`}
                      onClick={() => selectDialogue(dlg.id)}
                    >
                      <div>
                        <div style={{ fontWeight: 600 }}>{dlg.titleAr}</div>
                        <div className="tr text-sm muted">{dlg.titleTr}</div>
                      </div>
                      {done && <CheckCircle2 size={16} className="lesson-done-icon" />}
                    </button>
                  </li>
                );
              })}
            </ul>
          </aside>

          {/* Active Dialogue Stage */}
          <div className="quiz-box">
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.75rem',
                flexWrap: 'wrap',
                marginBottom: '1rem',
                paddingBottom: '0.85rem',
                borderBottom: '1px solid var(--border-hairline)',
              }}
            >
              <div>
                <h2 style={{ marginBottom: '0.2rem' }}>
                  {activeDialogue.titleAr} (<span className="tr">{activeDialogue.titleTr}</span>)
                </h2>
                <p className="text-sm muted" style={{ marginBottom: 0 }}>
                  {activeDialogue.settingAr}
                </p>
              </div>

              <button
                type="button"
                className="btn-ghost"
                onClick={() => selectDialogue(activeDialogue.id)}
              >
                <RotateCcw size={15} />
                <span>إعادة الحوار</span>
              </button>
            </div>

            {/* Completed Turns History */}
            {dialogueHistory.length > 0 && (
              <div className="dialogue-stream">
                {dialogueHistory.map((h, idx) => (
                  <React.Fragment key={idx}>
                    <div className="dialogue-turn-npc">
                      <div className="text-sm muted">{h.speakerAr}:</div>
                      <div className="tr" style={{ fontWeight: 700 }}>{h.npcTr}</div>
                      <div className="text-sm muted">{h.npcAr}</div>
                    </div>
                    <div className="dialogue-turn-user">
                      <div className="text-sm" style={{ color: 'var(--accent-emerald)', fontWeight: 700 }}>
                        ردك الصحيح:
                      </div>
                      <div className="tr" style={{ fontWeight: 700 }}>{h.userTr}</div>
                      <div className="text-sm muted">{h.userAr}</div>
                    </div>
                  </React.Fragment>
                ))}
              </div>
            )}

            {/* Current Active Turn */}
            {currentTurn ? (
              <div>
                <div
                  className="dialogue-turn-npc"
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    justifyContent: 'space-between',
                    gap: '1rem',
                    marginBottom: '1rem',
                  }}
                >
                  <div>
                    <div className="text-sm muted" style={{ fontWeight: 700 }}>
                      {currentTurn.speakerAr} (<span className="tr">{currentTurn.speakerTr}</span>):
                    </div>
                    <div className="tr" style={{ fontSize: '1.1rem', fontWeight: 700, margin: '0.2rem 0' }}>
                      {currentTurn.lineTr}
                    </div>
                    <div className="text-sm muted">{currentTurn.lineAr}</div>
                  </div>

                  <button
                    type="button"
                    className="icon-audio-btn"
                    onClick={() => speakTurkish(currentTurn.lineTr, 0.9)}
                    title="استمع للجملة"
                  >
                    <Volume2 size={16} />
                  </button>
                </div>

                <div style={{ fontWeight: 700, marginBottom: '0.65rem' }}>
                  {currentTurn.promptAr}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  {currentTurn.options.map((opt, oIdx) => {
                    const picked = chosenOptionIdx === oIdx;
                    const pickedCurrent =
                      chosenOptionIdx !== null
                        ? currentTurn.options[chosenOptionIdx]
                        : null;
                    let cls = 'option-btn';
                    if (picked) {
                      cls += opt.isCorrect ? ' correct' : ' wrong';
                    } else if (pickedCurrent?.isCorrect && opt.isCorrect) {
                      cls += ' correct';
                    }

                    return (
                      <button
                        key={oIdx}
                        type="button"
                        className={cls}
                        onClick={() => {
                          setChosenOptionIdx(oIdx);
                          if (opt.isCorrect) {
                            playCorrectChime();
                            speakTurkish(opt.tr, 0.9);
                          } else {
                            playWrongTone();
                          }
                        }}
                      >
                        <div>
                          <div className="tr" style={{ fontWeight: 700 }}>{opt.tr}</div>
                          <div className="text-sm muted">{opt.ar}</div>
                        </div>
                        {picked && opt.isCorrect && <CheckCircle2 size={18} />}
                        {picked && !opt.isCorrect && <XCircle size={18} />}
                      </button>
                    );
                  })}
                </div>

                {chosenOptionIdx !== null && (
                  <div
                    className={`feedback-strip ${
                      currentTurn.options[chosenOptionIdx].isCorrect ? 'correct' : 'wrong'
                    }`}
                  >
                    <div>{currentTurn.options[chosenOptionIdx].feedbackAr}</div>

                    {currentTurn.options[chosenOptionIdx].isCorrect && (
                      <button
                        type="button"
                        className="btn-primary"
                        style={{ marginTop: '0.75rem' }}
                        onClick={() => {
                          const rightOpt = currentTurn.options[chosenOptionIdx];
                          setDialogueHistory((prev) => [
                            ...prev,
                            {
                              npcTr: currentTurn.lineTr,
                              npcAr: currentTurn.lineAr,
                              speakerAr: currentTurn.speakerAr,
                              userTr: rightOpt.tr,
                              userAr: rightOpt.ar,
                            },
                          ]);
                          const nextT = turnIndex + 1;
                          setTurnIndex(nextT);
                          setChosenOptionIdx(null);
                          if (nextT >= activeDialogue.turns.length) {
                            playCelebrationChord();
                            onDialogueCompleted(activeDialogue.id);
                          } else {
                            speakTurkish(activeDialogue.turns[nextT].lineTr, 0.9);
                          }
                        }}
                      >
                        {turnIndex + 1 < activeDialogue.turns.length
                          ? 'متابعة الحوار'
                          : 'إنهاء المحادثة بنجاح'}
                      </button>
                    )}
                  </div>
                )}
              </div>
            ) : (
              <div className="feedback-strip correct">
                <h3 style={{ marginBottom: '0.35rem' }}>
                  أحسنت! أتممت هذه المحادثة بنجاح كامل.
                </h3>
                <p className="text-sm" style={{ marginBottom: '0.75rem' }}>
                  يمكنك إعادة المحادثة لممارسة النطق، أو اختيار موقف جديد من القائمة الجانبية.
                </p>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => {
                    const idx = ROLEPLAY_DIALOGUES.findIndex(
                      (d) => d.id === activeDialogue.id
                    );
                    const nextDlg =
                      ROLEPLAY_DIALOGUES[(idx + 1) % ROLEPLAY_DIALOGUES.length];
                    selectDialogue(nextDlg.id);
                  }}
                >
                  انتقل للموقف التالي
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {tab === 'reading' && (
        <ReadingStoriesTab
          completedStories={completedStories}
          onStoryCompleted={onStoryCompleted}
        />
      )}

      {tab === 'writing' && <WritingLabTab />}
    </div>
  );
};
