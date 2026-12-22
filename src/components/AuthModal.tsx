import React, { useState } from 'react';
import type { User } from '@supabase/supabase-js';
import { Cloud, CloudOff, LogOut, RefreshCw, X } from 'lucide-react';
import type { SyncStatus } from '../hooks/useCloudSync';

interface AuthModalProps {
  open: boolean;
  onClose: () => void;
  isCloudConfigured: boolean;
  user: User | null;
  syncStatus: SyncStatus;
  lastSyncedAt: string | null;
  syncError: string | null;
  onSignIn: (email: string, password: string) => Promise<{ ok: boolean; message: string }>;
  onSignUp: (
    email: string,
    password: string,
    displayName?: string
  ) => Promise<{ ok: boolean; message: string; needsEmailConfirm?: boolean }>;
  onSignOut: () => Promise<void>;
  onSyncNow: () => Promise<void>;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  open,
  onClose,
  isCloudConfigured,
  user,
  syncStatus,
  lastSyncedAt,
  syncError,
  onSignIn,
  onSignUp,
  onSignOut,
  onSyncNow,
}) => {
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; message: string } | null>(null);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || password.length < 6) {
      setFeedback({
        ok: false,
        message: 'يرجى إدخال بريد إلكتروني صحيح وكلمة مرور من 6 أحرف على الأقل.',
      });
      return;
    }

    setSubmitting(true);
    setFeedback(null);
    const res =
      mode === 'login'
        ? await onSignIn(email, password)
        : await onSignUp(email, password, displayName);
    setFeedback(res);
    setSubmitting(false);

    if (res.ok && !('needsEmailConfirm' in res && res.needsEmailConfirm)) {
      setPassword('');
    }
  };

  const statusLabel: Record<SyncStatus, string> = {
    idle: 'جاهز للمزامنة',
    syncing: 'جارٍ المزامنة السحابية...',
    synced: 'متزامن تلقائياً بين جميع أجهزتك',
    offline: 'وضع عدم الاتصال (الحفظ محلياً)',
    error: 'تعذر التزامن مؤقتاً',
  };

  return (
    <div
      className="modal-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel" style={{ width: 'min(480px, 100%)' }} role="dialog" aria-label="الحساب والمزامنة السحابية">
        <div className="modal-header">
          <h2 style={{ marginBottom: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            {isCloudConfigured ? (
              <Cloud size={20} style={{ color: 'var(--accent-primary)' }} />
            ) : (
              <CloudOff size={20} style={{ color: 'var(--text-muted)' }} />
            )}
            <span>الحساب والمزامنة التلقائية</span>
          </h2>
          <button type="button" className="btn-ghost" onClick={onClose} aria-label="إغلاق">
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          {!isCloudConfigured ? (
            <p className="muted" style={{ marginBottom: 0 }}>
              المزامنة السحابية غير مفعلة في إعدادات البيئة الحالية. تقدمك ما زال محفوظاً تلقائياً على هذا الجهاز.
            </p>
          ) : user ? (
            <div>
              <div className="formula-block" style={{ borderRightColor: 'var(--accent-emerald)' }}>
                <div className="text-sm muted">البريد الإلكتروني المسجل</div>
                <div className="tr" style={{ fontWeight: 700, marginBottom: '0.45rem' }}>
                  {user.email}
                </div>
                <div className="text-sm" style={{ color: 'var(--accent-emerald)', fontWeight: 600 }}>
                  الحالة: {statusLabel[syncStatus]}
                  {lastSyncedAt ? ` (آخر تحديث: ${lastSyncedAt})` : ''}
                </div>
              </div>

              {syncError && (
                <div className="feedback-strip wrong" style={{ marginBottom: '1rem' }}>
                  {syncError}
                </div>
              )}

              <p className="text-sm muted" style={{ marginBottom: '1rem' }}>
                كل درس تنهيه أو امتحان أو ملاحظة شخصية أو بطاقة كلمات يتم حفظها ومزامنتها تلقائياً عند فتح نفس الحساب على التليفون أو الآي ماك.
              </p>

              <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="btn-primary"
                  disabled={syncStatus === 'syncing'}
                  onClick={onSyncNow}
                >
                  <RefreshCw size={16} />
                  <span>مزامنة الآن</span>
                </button>

                <button
                  type="button"
                  className="btn-secondary"
                  onClick={async () => {
                    await onSignOut();
                    setFeedback(null);
                  }}
                >
                  <LogOut size={16} />
                  <span>تسجيل الخروج</span>
                </button>
              </div>
            </div>
          ) : (
            <div>
              <p className="text-sm muted" style={{ marginBottom: '1rem' }}>
                سجل الدخول ببريدك الإلكتروني عشان تقدمك ودرجاتك وملاحظاتك يتزامنوا تلقائياً بين التليفون والآي ماك في كل وقت.
              </p>

              <div className="segmented-control" style={{ width: '100%', marginBottom: '1.1rem' }}>
                <button
                  type="button"
                  className={`segmented-item ${mode === 'login' ? 'active' : ''}`}
                  style={{ flex: 1 }}
                  onClick={() => {
                    setMode('login');
                    setFeedback(null);
                  }}
                >
                  تسجيل الدخول
                </button>
                <button
                  type="button"
                  className={`segmented-item ${mode === 'signup' ? 'active' : ''}`}
                  style={{ flex: 1 }}
                  onClick={() => {
                    setMode('signup');
                    setFeedback(null);
                  }}
                >
                  إنشاء حساب جديد
                </button>
              </div>

              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                {mode === 'signup' && (
                  <div>
                    <label className="text-sm" style={{ display: 'block', fontWeight: 700, marginBottom: '0.3rem' }}>
                      الاسم (يظهر على الشهادة)
                    </label>
                    <input
                      type="text"
                      className="tutor-input"
                      style={{ width: '100%' }}
                      placeholder="مثال: سارة"
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                    />
                  </div>
                )}

                <div>
                  <label className="text-sm" style={{ display: 'block', fontWeight: 700, marginBottom: '0.3rem' }}>
                    البريد الإلكتروني
                  </label>
                  <input
                    type="email"
                    required
                    className="tr-input"
                    style={{ width: '100%' }}
                    placeholder="name@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                <div>
                  <label className="text-sm" style={{ display: 'block', fontWeight: 700, marginBottom: '0.3rem' }}>
                    كلمة المرور (6 أحرف على الأقل)
                  </label>
                  <input
                    type="password"
                    required
                    minLength={6}
                    className="tr-input"
                    style={{ width: '100%' }}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>

                <button type="submit" className="btn-primary" disabled={submitting}>
                  {submitting
                    ? 'جارٍ الاتصال...'
                    : mode === 'login'
                      ? 'دخول ومزامنة تقدمي'
                      : 'إنشاء الحساب وتفعيل المزامنة'}
                </button>
              </form>

              {feedback && (
                <div className={`feedback-strip ${feedback.ok ? 'correct' : 'wrong'}`}>
                  {feedback.message}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
