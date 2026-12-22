import { useState, useEffect, useCallback, useRef } from 'react';
import type { User } from '@supabase/supabase-js';
import { supabase, isCloudConfigured } from '../lib/supabase';
import type { UserProgress } from '../types';
import { mergeProgress } from './useProgress';

export type SyncStatus = 'idle' | 'syncing' | 'synced' | 'offline' | 'error';

const CHAT_STORAGE_KEY = 'turkish_a1_tutor_chat_v1';

interface UseCloudSyncOptions {
  progress: UserProgress;
  applyRemoteProgress: (remote: Partial<UserProgress>) => void;
  setStudentName: (name: string) => void;
}

function readLocalChatHistory(): unknown[] {
  try {
    const raw = localStorage.getItem(CHAT_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.slice(-40) : [];
  } catch {
    return [];
  }
}

export function useCloudSync({
  progress,
  applyRemoteProgress,
  setStudentName,
}: UseCloudSyncOptions) {
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState<boolean>(isCloudConfigured);
  const [syncStatus, setSyncStatus] = useState<SyncStatus>(
    isCloudConfigured ? 'idle' : 'offline'
  );
  const [lastSyncedAt, setLastSyncedAt] = useState<string | null>(null);
  const [syncError, setSyncError] = useState<string | null>(null);

  const progressRef = useRef<UserProgress>(progress);
  useEffect(() => {
    progressRef.current = progress;
  }, [progress]);

  const isPullingRef = useRef(false);
  const lastPullTsRef = useRef(0);
  const hasHydratedRef = useRef(false);

  const pushToCloud = useCallback(async (targetUser: User, stateToPush: UserProgress) => {
    if (!supabase) return;
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      setSyncStatus('offline');
      return;
    }

    setSyncStatus('syncing');
    setSyncError(null);
    const { error } = await supabase.from('user_learning_state').upsert(
      {
        user_id: targetUser.id,
        progress: stateToPush,
        chat_history: readLocalChatHistory(),
      },
      { onConflict: 'user_id' }
    );

    if (error) {
      setSyncStatus('error');
      setSyncError('تعذر حفظ التقدم سحابياً حالياً (تم الحفظ محلياً على جهازك).');
    } else {
      setSyncStatus('synced');
      setLastSyncedAt(
        new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' })
      );
    }
  }, []);

  const pullAndMerge = useCallback(
    async (targetUser: User, force = false) => {
      if (!supabase) return;
      const now = Date.now();
      if (!force && now - lastPullTsRef.current < 15_000) return;
      lastPullTsRef.current = now;

      if (typeof navigator !== 'undefined' && !navigator.onLine) {
        setSyncStatus('offline');
        return;
      }

      isPullingRef.current = true;
      setSyncStatus('syncing');
      setSyncError(null);

      try {
        const { data, error } = await supabase
          .from('user_learning_state')
          .select('progress, chat_history, updated_at')
          .eq('user_id', targetUser.id)
          .maybeSingle();

        if (error) {
          setSyncStatus('error');
          setSyncError('تعذر جلب البيانات من السحابة.');
          return;
        }

        if (data?.progress && typeof data.progress === 'object') {
          const merged = mergeProgress(
            progressRef.current,
            data.progress as Partial<UserProgress>
          );
          applyRemoteProgress(data.progress as Partial<UserProgress>);

          if (Array.isArray(data.chat_history) && data.chat_history.length > 0) {
            const localChat = readLocalChatHistory();
            if (localChat.length <= 1) {
              try {
                localStorage.setItem(
                  CHAT_STORAGE_KEY,
                  JSON.stringify(data.chat_history.slice(-40))
                );
              } catch {
                // Ignore
              }
            }
          }

          // Push merged result back if local had extra progress
          const remoteStr = JSON.stringify(data.progress);
          const mergedStr = JSON.stringify(merged);
          if (remoteStr !== mergedStr) {
            await pushToCloud(targetUser, merged);
          } else {
            setSyncStatus('synced');
            setLastSyncedAt(
              new Date().toLocaleTimeString('ar-EG', {
                hour: '2-digit',
                minute: '2-digit',
              })
            );
          }
        } else {
          // Brand-new account: seed cloud with current local progress
          await pushToCloud(targetUser, progressRef.current);
        }
        hasHydratedRef.current = true;
      } finally {
        window.setTimeout(() => {
          isPullingRef.current = false;
        }, 250);
      }
    },
    [applyRemoteProgress, pushToCloud]
  );

  // Listen to auth session changes
  useEffect(() => {
    if (!supabase) return;
    let active = true;

    supabase.auth.getSession().then(({ data }) => {
      if (!active) return;
      const currentUser = data.session?.user ?? null;
      setUser(currentUser);
      setAuthLoading(false);
      if (currentUser) {
        pullAndMerge(currentUser, true);
      }
    });

    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      const nextUser = session?.user ?? null;
      setUser(nextUser);
      setAuthLoading(false);
      if (nextUser) {
        pullAndMerge(nextUser, true);
      } else {
        hasHydratedRef.current = false;
        setSyncStatus('idle');
        setLastSyncedAt(null);
      }
    });

    return () => {
      active = false;
      sub.subscription.unsubscribe();
    };
  }, [pullAndMerge]);

  // Debounced auto-push whenever progress changes while signed in
  useEffect(() => {
    if (!user || !supabase || !hasHydratedRef.current || isPullingRef.current) return;
    const timer = window.setTimeout(() => {
      pushToCloud(user, progress);
    }, 900);
    return () => window.clearTimeout(timer);
  }, [user, progress, pushToCloud]);

  // Auto-pull on tab focus so switching between Phone and Mac stays in sync
  useEffect(() => {
    if (!user || !supabase) return;
    const onFocus = () => {
      if (document.visibilityState === 'visible') {
        pullAndMerge(user, false);
      }
    };
    window.addEventListener('focus', onFocus);
    document.addEventListener('visibilitychange', onFocus);
    return () => {
      window.removeEventListener('focus', onFocus);
      document.removeEventListener('visibilitychange', onFocus);
    };
  }, [user, pullAndMerge]);

  const signIn = useCallback(
    async (email: string, password: string): Promise<{ ok: boolean; message: string }> => {
      if (!supabase) {
        return { ok: false, message: 'المزامنة السحابية غير مفعلة حالياً.' };
      }
      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      if (error) {
        return {
          ok: false,
          message:
            error.message.includes('Invalid login credentials')
              ? 'البريد الإلكتروني أو كلمة المرور غير صحيحة.'
              : error.message.includes('Email not confirmed')
                ? 'يرجى تأكيد بريدك الإلكتروني أولاً من الرسالة المرسلة لك.'
                : `تعذر تسجيل الدخول: ${error.message}`,
        };
      }
      return { ok: true, message: 'تم تسجيل الدخول وبدء المزامنة التلقائية بنجاح!' };
    },
    []
  );

  const signUp = useCallback(
    async (
      email: string,
      password: string,
      displayName?: string
    ): Promise<{ ok: boolean; message: string; needsEmailConfirm?: boolean }> => {
      if (!supabase) {
        return { ok: false, message: 'المزامنة السحابية غير مفعلة حالياً.' };
      }
      if (displayName && displayName.trim()) {
        setStudentName(displayName.trim());
      }
      const { data, error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
      });
      if (error) {
        return {
          ok: false,
          message:
            error.message.includes('already registered')
              ? 'هذا البريد الإلكتروني مسجل بالفعل. جرب تسجيل الدخول.'
              : error.message.includes('Password should be')
                ? 'كلمة المرور يجب أن تكون 6 أحرف على الأقل.'
                : `تعذر إنشاء الحساب: ${error.message}`,
        };
      }
      if (!data.session) {
        return {
          ok: true,
          needsEmailConfirm: true,
          message:
            'تم إنشاء الحساب! افتح بريدك الإلكتروني واضغط على رابط التأكيد ثم سجل الدخول.',
        };
      }
      return { ok: true, message: 'تم إنشاء الحساب وتفعيل المزامنة السحابية التلقائية!' };
    },
    [setStudentName]
  );

  const signOut = useCallback(async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
    setUser(null);
    setSyncStatus('idle');
    setLastSyncedAt(null);
  }, []);

  const syncNow = useCallback(async () => {
    if (!user) return;
    await pullAndMerge(user, true);
  }, [user, pullAndMerge]);

  return {
    isCloudConfigured,
    user,
    authLoading,
    syncStatus,
    lastSyncedAt,
    syncError,
    signIn,
    signUp,
    signOut,
    syncNow,
  };
}
