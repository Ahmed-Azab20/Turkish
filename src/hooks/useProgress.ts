import { useState, useEffect, useCallback } from 'react';
import type { SrsCardState, UserProgress } from '../types';

const STORAGE_KEY = 'turkish_a1_mastery_progress_v1';
const CHAT_STORAGE_KEY = 'turkish_a1_tutor_chat_v1';

function getLocalDayKey(d = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function getYesterdayDayKey(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return getLocalDayKey(d);
}

const DEFAULT_PROGRESS: UserProgress = {
  completedLessons: [],
  bookmarkedLessons: [],
  lessonScores: {},
  lessonNotes: {},
  examHistory: [],
  mistakeIds: [],
  srsCards: {},
  completedDialogues: [],
  completedStories: [],
  listeningSolved: 0,
  speakingSolved: 0,
  streakDays: 0,
  lastStudyDate: '',
  todayCount: 0,
  dailyGoal: 10,
  studentName: 'Caesar',
};

const MAX_BACKUP_CHARS = 512_000;
const FORBIDDEN_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

function sanitizeMap<T>(obj: unknown): Record<string, T> {
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return {};
  const result: Record<string, T> = {};
  for (const [key, value] of Object.entries(obj as Record<string, unknown>)) {
    if (FORBIDDEN_KEYS.has(key)) continue;
    result[key] = value as T;
  }
  return result;
}

function normalizeProgress(parsed: Partial<UserProgress>): UserProgress {
  const today = getLocalDayKey();
  const yesterday = getYesterdayDayKey();
  const savedLastDate = typeof parsed.lastStudyDate === 'string' ? parsed.lastStudyDate : '';
  let streakDays = typeof parsed.streakDays === 'number' ? parsed.streakDays : 0;
  let todayCount = typeof parsed.todayCount === 'number' ? parsed.todayCount : 0;

  if (savedLastDate !== today) {
    todayCount = 0;
    if (savedLastDate && savedLastDate !== yesterday) {
      streakDays = 0;
    }
  }

  return {
    completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
    bookmarkedLessons: Array.isArray(parsed.bookmarkedLessons) ? parsed.bookmarkedLessons : [],
    lessonScores: sanitizeMap<{ score: number; total: number }>(parsed.lessonScores),
    lessonNotes: sanitizeMap<string>(parsed.lessonNotes),
    examHistory: Array.isArray(parsed.examHistory) ? parsed.examHistory : [],
    mistakeIds: Array.isArray(parsed.mistakeIds) ? parsed.mistakeIds : [],
    srsCards: sanitizeMap<SrsCardState>(parsed.srsCards),
    completedDialogues: Array.isArray(parsed.completedDialogues) ? parsed.completedDialogues : [],
    completedStories: Array.isArray(parsed.completedStories) ? parsed.completedStories : [],
    listeningSolved: typeof parsed.listeningSolved === 'number' ? parsed.listeningSolved : 0,
    speakingSolved: typeof parsed.speakingSolved === 'number' ? parsed.speakingSolved : 0,
    streakDays,
    lastStudyDate: savedLastDate,
    todayCount,
    dailyGoal: typeof parsed.dailyGoal === 'number' && parsed.dailyGoal >= 3 ? parsed.dailyGoal : 10,
    studentName: typeof parsed.studentName === 'string' && parsed.studentName.trim() ? parsed.studentName : 'Caesar',
  };
}

export function mergeProgress(
  local: UserProgress,
  remoteRaw: Partial<UserProgress>
): UserProgress {
  const remote = normalizeProgress(remoteRaw);
  const union = (a: string[], b: string[]) => Array.from(new Set([...a, ...b]));

  const mergedScores: Record<string, { score: number; total: number }> = {
    ...local.lessonScores,
  };
  for (const [k, v] of Object.entries(remote.lessonScores)) {
    const existing = mergedScores[k];
    if (!existing || v.score >= existing.score) {
      mergedScores[k] = v;
    }
  }

  const mergedNotes: Record<string, string> = { ...remote.lessonNotes };
  for (const [k, v] of Object.entries(local.lessonNotes)) {
    if (v && (!mergedNotes[k] || v.length >= mergedNotes[k].length)) {
      mergedNotes[k] = v;
    }
  }

  const mergedSrs: Record<string, SrsCardState> = { ...local.srsCards };
  for (const [k, v] of Object.entries(remote.srsCards)) {
    const existing = mergedSrs[k];
    if (!existing || v.reviews > existing.reviews || v.dueAt > existing.dueAt) {
      mergedSrs[k] = v;
    }
  }

  const examMap = new Map<
    string,
    { id: string; examTitle: string; score: number; total: number; date: string }
  >();
  for (const rec of [...remote.examHistory, ...local.examHistory]) {
    if (rec?.id && !examMap.has(rec.id)) {
      examMap.set(rec.id, rec);
    }
  }

  const latestStudyDate =
    remote.lastStudyDate > local.lastStudyDate
      ? remote.lastStudyDate
      : local.lastStudyDate;

  const studentName =
    remote.studentName && remote.studentName !== 'Caesar'
      ? remote.studentName
      : local.studentName || remote.studentName || 'Caesar';

  return {
    completedLessons: union(local.completedLessons, remote.completedLessons),
    bookmarkedLessons: union(local.bookmarkedLessons, remote.bookmarkedLessons),
    lessonScores: mergedScores,
    lessonNotes: mergedNotes,
    examHistory: Array.from(examMap.values()).slice(0, 20),
    mistakeIds: union(local.mistakeIds, remote.mistakeIds),
    srsCards: mergedSrs,
    completedDialogues: union(local.completedDialogues, remote.completedDialogues),
    completedStories: union(local.completedStories, remote.completedStories),
    listeningSolved: Math.max(local.listeningSolved, remote.listeningSolved),
    speakingSolved: Math.max(local.speakingSolved, remote.speakingSolved),
    streakDays: Math.max(local.streakDays, remote.streakDays),
    lastStudyDate: latestStudyDate,
    todayCount: Math.max(local.todayCount, remote.todayCount),
    dailyGoal: remote.dailyGoal || local.dailyGoal,
    studentName,
  };
}

function loadProgress(): UserProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    return normalizeProgress(parsed);
  } catch {
    return DEFAULT_PROGRESS;
  }
}

function applyStudyActivity(prev: UserProgress, points = 1): UserProgress {
  const today = getLocalDayKey();
  const yesterday = getYesterdayDayKey();
  let nextStreak = prev.streakDays;
  let nextTodayCount = prev.todayCount;

  if (prev.lastStudyDate === today) {
    nextTodayCount += points;
    if (nextStreak === 0) nextStreak = 1;
  } else if (prev.lastStudyDate === yesterday) {
    nextStreak = prev.streakDays + 1;
    nextTodayCount = points;
  } else {
    nextStreak = 1;
    nextTodayCount = points;
  }

  return {
    ...prev,
    streakDays: nextStreak,
    lastStudyDate: today,
    todayCount: nextTodayCount,
  };
}

export function useProgress() {
  const [progress, setProgress] = useState<UserProgress>(loadProgress);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  const toggleLessonComplete = useCallback((lessonId: string) => {
    setProgress((prev) => {
      const exists = prev.completedLessons.includes(lessonId);
      const updated = {
        ...prev,
        completedLessons: exists
          ? prev.completedLessons.filter((id) => id !== lessonId)
          : [...prev.completedLessons, lessonId],
      };
      return exists ? updated : applyStudyActivity(updated, 2);
    });
  }, []);

  const markLessonComplete = useCallback((lessonId: string) => {
    setProgress((prev) => {
      if (prev.completedLessons.includes(lessonId)) return prev;
      return applyStudyActivity(
        {
          ...prev,
          completedLessons: [...prev.completedLessons, lessonId],
        },
        2
      );
    });
  }, []);

  const toggleBookmark = useCallback((lessonId: string) => {
    setProgress((prev) => {
      const exists = prev.bookmarkedLessons.includes(lessonId);
      return {
        ...prev,
        bookmarkedLessons: exists
          ? prev.bookmarkedLessons.filter((id) => id !== lessonId)
          : [...prev.bookmarkedLessons, lessonId],
      };
    });
  }, []);

  const recordLessonScore = useCallback(
    (lessonId: string, score: number, total: number) => {
      setProgress((prev) => {
        const existing = prev.lessonScores[lessonId];
        const bestScore = existing ? Math.max(existing.score, score) : score;
        const passed = score / total >= 0.75;
        const completed =
          passed && !prev.completedLessons.includes(lessonId)
            ? [...prev.completedLessons, lessonId]
            : prev.completedLessons;
        return applyStudyActivity(
          {
            ...prev,
            completedLessons: completed,
            lessonScores: {
              ...prev.lessonScores,
              [lessonId]: { score: bestScore, total },
            },
          },
          2
        );
      });
    },
    []
  );

  const recordMistake = useCallback((questionId: string) => {
    setProgress((prev) => {
      if (prev.mistakeIds.includes(questionId)) return prev;
      return {
        ...prev,
        mistakeIds: [...prev.mistakeIds, questionId],
      };
    });
  }, []);

  const clearMistake = useCallback((questionId: string) => {
    setProgress((prev) => ({
      ...prev,
      mistakeIds: prev.mistakeIds.filter((id) => id !== questionId),
    }));
  }, []);

  const addExamRecord = useCallback(
    (examTitle: string, score: number, total: number) => {
      setProgress((prev) =>
        applyStudyActivity(
          {
            ...prev,
            examHistory: [
              {
                id: `${Date.now()}`,
                examTitle,
                score,
                total,
                date: new Date().toLocaleDateString('ar-EG'),
              },
              ...prev.examHistory.slice(0, 19),
            ],
          },
          3
        )
      );
    },
    []
  );

  const reviewSrsCard = useCallback(
    (cardKey: string, rating: 'again' | 'hard' | 'easy') => {
      setProgress((prev) => {
        const current: SrsCardState = prev.srsCards[cardKey] || {
          box: 1,
          dueAt: 0,
          reviews: 0,
        };
        const now = Date.now();
        let nextBox = current.box;
        let delayMs = 60 * 1000; // 1 minute

        if (rating === 'again') {
          nextBox = 1;
          delayMs = 60 * 1000; // 1 min
        } else if (rating === 'hard') {
          nextBox = Math.min(5, Math.max(2, current.box));
          delayMs = 12 * 60 * 60 * 1000; // 12 hours
        } else {
          nextBox = Math.min(5, current.box + 1);
          const daysByBox: Record<number, number> = { 2: 1, 3: 3, 4: 7, 5: 14 };
          delayMs = (daysByBox[nextBox] || 3) * 24 * 60 * 60 * 1000;
        }

        return applyStudyActivity(
          {
            ...prev,
            srsCards: {
              ...prev.srsCards,
              [cardKey]: {
                box: nextBox,
                dueAt: now + delayMs,
                reviews: current.reviews + 1,
              },
            },
          },
          1
        );
      });
    },
    []
  );

  const recordListeningSolved = useCallback(() => {
    setProgress((prev) =>
      applyStudyActivity({ ...prev, listeningSolved: prev.listeningSolved + 1 }, 1)
    );
  }, []);

  const recordSpeakingSolved = useCallback(() => {
    setProgress((prev) =>
      applyStudyActivity({ ...prev, speakingSolved: prev.speakingSolved + 1 }, 1)
    );
  }, []);

  const recordDialogueCompleted = useCallback((dialogueId: string) => {
    setProgress((prev) => {
      const exists = prev.completedDialogues.includes(dialogueId);
      return applyStudyActivity(
        {
          ...prev,
          completedDialogues: exists
            ? prev.completedDialogues
            : [...prev.completedDialogues, dialogueId],
        },
        2
      );
    });
  }, []);

  const setDailyGoal = useCallback((goal: number) => {
    setProgress((prev) => ({
      ...prev,
      dailyGoal: Math.max(5, Math.min(50, goal)),
    }));
  }, []);

  const saveLessonNote = useCallback((lessonId: string, note: string) => {
    setProgress((prev) => ({
      ...prev,
      lessonNotes: {
        ...prev.lessonNotes,
        [lessonId]: note,
      },
    }));
  }, []);

  const recordStoryCompleted = useCallback((storyId: string) => {
    setProgress((prev) => {
      const exists = prev.completedStories.includes(storyId);
      return applyStudyActivity(
        {
          ...prev,
          completedStories: exists
            ? prev.completedStories
            : [...prev.completedStories, storyId],
        },
        2
      );
    });
  }, []);

  const setStudentName = useCallback((name: string) => {
    setProgress((prev) => ({
      ...prev,
      studentName: name,
    }));
  }, []);

  const exportBackupJson = useCallback((): string => {
    let chatHistory: unknown = [];
    try {
      const rawChat = localStorage.getItem(CHAT_STORAGE_KEY);
      if (rawChat) chatHistory = JSON.parse(rawChat);
    } catch {
      // Ignore
    }
    return JSON.stringify(
      {
        app: 'turkish-a1-mastery',
        version: 2,
        exportedAt: new Date().toISOString(),
        progress,
        chatHistory,
      },
      null,
      2
    );
  }, [progress]);

  const importBackupJson = useCallback(
    (rawJson: string): { ok: boolean; message: string } => {
      if (rawJson.length > MAX_BACKUP_CHARS) {
        return { ok: false, message: 'حجم الملف كبير جداً (الحد الأقصى 500 كيلوبايت).' };
      }
      try {
        const parsed = JSON.parse(rawJson);
        const candidateProgress = parsed?.progress ? parsed.progress : parsed;
        if (!candidateProgress || typeof candidateProgress !== 'object' || Array.isArray(candidateProgress)) {
          return { ok: false, message: 'ملف النسخة الاحتياطية غير صالح.' };
        }
        const normalized = normalizeProgress(candidateProgress as Partial<UserProgress>);
        setProgress(normalized);
        if (Array.isArray(parsed?.chatHistory)) {
          const sanitizedChat = parsed.chatHistory
            .slice(-40)
            .filter(
              (item: unknown): item is Record<string, unknown> =>
                !!item &&
                typeof item === 'object' &&
                !Array.isArray(item) &&
                typeof (item as Record<string, unknown>).content === 'string' &&
                ((item as Record<string, unknown>).role === 'user' ||
                  (item as Record<string, unknown>).role === 'assistant')
            )
            .map((item: Record<string, unknown>, idx: number) => ({
              id: String(item.id || idx),
              role: item.role as 'user' | 'assistant',
              content: (item.content as string).slice(0, 4000),
              source: item.source === 'gemini' ? 'gemini' : 'local',
              timestamp: Number.isFinite(item.timestamp) ? (item.timestamp as number) : Date.now(),
            }));
          localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(sanitizedChat));
        }
        return { ok: true, message: 'تم استيراد تقدمك ودرجاتك وسجل المراجعة بنجاح!' };
      } catch {
        return { ok: false, message: 'تعذر قراءة الملف. تأكد أنه ملف JSON صحيح.' };
      }
    },
    []
  );

  const applyRemoteProgress = useCallback((remote: Partial<UserProgress>) => {
    setProgress((prev) => mergeProgress(prev, remote));
  }, []);

  const resetProgress = useCallback(() => {
    setProgress(DEFAULT_PROGRESS);
  }, []);

  return {
    progress,
    toggleLessonComplete,
    markLessonComplete,
    toggleBookmark,
    recordLessonScore,
    recordMistake,
    clearMistake,
    addExamRecord,
    reviewSrsCard,
    recordListeningSolved,
    recordSpeakingSolved,
    recordDialogueCompleted,
    recordStoryCompleted,
    saveLessonNote,
    setStudentName,
    setDailyGoal,
    exportBackupJson,
    importBackupJson,
    applyRemoteProgress,
    resetProgress,
  };
}
