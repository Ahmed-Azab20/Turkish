import React, { useRef, useState, useMemo } from 'react';
import {
  Award,
  Cloud,
  Download,
  Flame,
  Target,
  Upload,
  X,
} from 'lucide-react';
import type { UserProgress } from '../types';
import { UNITS } from '../data/units';
import { ALL_LESSONS } from '../data/allLessons';
import { A1_VOCABULARY } from '../data/examsAndVocab';

interface ProgressDashboardModalProps {
  open: boolean;
  onClose: () => void;
  progress: UserProgress;
  onSetDailyGoal: (goal: number) => void;
  onExportBackup: () => string;
  onImportBackup: (rawJson: string) => { ok: boolean; message: string };
  onJumpToLesson: (lessonId: string) => void;
  onOpenCertificate: () => void;
  onOpenAuth: () => void;
  signedInEmail: string | null;
  installPromptAvailable: boolean;
  onTriggerInstall: () => void;
}

export const ProgressDashboardModal: React.FC<ProgressDashboardModalProps> = ({
  open,
  onClose,
  progress,
  onSetDailyGoal,
  onExportBackup,
  onImportBackup,
  onJumpToLesson,
  onOpenCertificate,
  onOpenAuth,
  signedInEmail,
  installPromptAvailable,
  onTriggerInstall,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [backupStatus, setBackupStatus] = useState<{ ok: boolean; message: string } | null>(null);

  const unitBreakdown = useMemo(() => {
    return UNITS.map((u) => {
      const lessons = ALL_LESSONS.filter((l) => l.unitId === u.id);
      const done = lessons.filter((l) => progress.completedLessons.includes(l.id)).length;
      const pct = lessons.length > 0 ? Math.round((done / lessons.length) * 100) : 0;
      const nextTodo = lessons.find((l) => !progress.completedLessons.includes(l.id));
      return { unit: u, done, total: lessons.length, pct, nextTodo };
    });
  }, [progress.completedLessons]);

  const recommendedLesson = useMemo(() => {
    const incompleteUnits = unitBreakdown
      .filter((ub) => ub.nextTodo)
      .sort((a, b) => a.pct - b.pct);
    return incompleteUnits[0]?.nextTodo || ALL_LESSONS[0];
  }, [unitBreakdown]);

  const srsStats = useMemo(() => {
    const entries = Object.values(progress.srsCards);
    const mastered = entries.filter((c) => c.box >= 4).length;
    const learning = entries.filter((c) => c.box > 0 && c.box < 4).length;
    return { mastered, learning, total: A1_VOCABULARY.length };
  }, [progress.srsCards]);

  if (!open) return null;

  const handleDownloadJson = () => {
    const json = onExportBackup();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `turkish-a1-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setBackupStatus({ ok: true, message: 'تم تحميل ملف التقدم بنجاح! احتفظ به لنقله لأي جهاز آخر.' });
  };

  const handleUploadFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const content = typeof reader.result === 'string' ? reader.result : '';
      const res = onImportBackup(content);
      setBackupStatus(res);
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const dailyPct = Math.min(
    100,
    Math.round((progress.todayCount / Math.max(1, progress.dailyGoal)) * 100)
  );

  return (
    <div
      className="modal-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel" role="dialog" aria-label="لوحة التقدم والنسخ الاحتياطي">
        <div className="modal-header">
          <h2 style={{ marginBottom: 0 }}>لوحة متابعة مستواك والنسخ الاحتياطي</h2>
          <button type="button" className="btn-ghost" onClick={onClose} aria-label="إغلاق">
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          {/* Top Metrics Row */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
              gap: '0.85rem',
              marginBottom: '1.25rem',
            }}
          >
            <div className="formula-block" style={{ marginBottom: 0 }}>
              <div className="text-sm muted" style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                <Flame size={15} style={{ color: 'var(--accent-amber)' }} />
                <span>أيام الالتزام المتتالية</span>
              </div>
              <div className="num" style={{ fontSize: '1.45rem', fontWeight: 800 }}>
                {progress.streakDays} يوم
              </div>
            </div>

            <div className="formula-block" style={{ marginBottom: 0 }}>
              <div className="text-sm muted" style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                <Target size={15} style={{ color: 'var(--accent-emerald)' }} />
                <span>هدف المذاكرة اليومي</span>
              </div>
              <div className="num" style={{ fontSize: '1.45rem', fontWeight: 800 }}>
                {progress.todayCount} / {progress.dailyGoal} ({dailyPct}%)
              </div>
            </div>

            <div className="formula-block" style={{ marginBottom: 0 }}>
              <div className="text-sm muted">إتقان الكلمات (SRS)</div>
              <div className="num" style={{ fontSize: '1.45rem', fontWeight: 800 }}>
                {srsStats.mastered} متقنة / {srsStats.learning} قيد الحفظ
              </div>
            </div>
          </div>

          {/* Smart Daily Recommendation */}
          <div
            className="clock-readout-row"
            style={{ marginBottom: '1.25rem', borderRightColor: 'var(--accent-emerald)' }}
          >
            <div>
              <div className="text-sm muted">اقتراح الخطة الذكية لليوم</div>
              <div style={{ fontWeight: 700 }}>
                أكمل درس: {recommendedLesson.titleAr}
              </div>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              <select
                aria-label="تعديل الهدف اليومي"
                value={progress.dailyGoal}
                onChange={(e) => onSetDailyGoal(Number(e.target.value))}
                style={{
                  padding: '0.4rem 0.65rem',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--border-strong)',
                  backgroundColor: 'var(--bg-surface)',
                  fontSize: 'var(--text-sm)',
                }}
              >
                <option value={5}>هدف خفيف (5 أنشطة)</option>
                <option value={10}>هدف معتدل (10 أنشطة)</option>
                <option value={20}>هدف مكثف (20 نشاطاً)</option>
              </select>
              <button
                type="button"
                className="btn-primary"
                onClick={() => {
                  onJumpToLesson(recommendedLesson.id);
                  onClose();
                }}
              >
                ابدأ الدرس الآن
              </button>
            </div>
          </div>

          {/* Unit-by-Unit Mastery Progress */}
          <h3>نسبة إتقان الوحدات الست</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', marginBottom: '1.5rem' }}>
            {unitBreakdown.map((ub) => (
              <div key={ub.unit.id}>
                <div
                  className="text-sm"
                  style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.2rem' }}
                >
                  <span style={{ fontWeight: 600 }}>{ub.unit.titleAr}</span>
                  <span className="num muted">
                    {ub.done}/{ub.total} ({ub.pct}%)
                  </span>
                </div>
                <div
                  style={{
                    height: 7,
                    backgroundColor: 'var(--bg-subtle)',
                    borderRadius: 99,
                    overflow: 'hidden',
                  }}
                >
                  <div className="progress-fill" style={{ width: `${ub.pct}%` }} />
                </div>
              </div>
            ))}
          </div>

          {/* Export / Import JSON & Install PWA */}
          <h3>نقل التقدم بين الأجهزة وتثبيت التطبيق</h3>
          <p className="text-sm muted" style={{ marginBottom: '0.75rem' }}>
            احفظ نسخة احتياطية من كل دروسك ودرجاتك وبنك أخطائك وذاكرة البطاقات في ملف صغير، وارفعها على أي جهاز أو متصفح آخر بضغطة واحدة.
          </p>
          <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
            <button
              type="button"
              className="btn-primary"
              onClick={() => {
                onClose();
                onOpenAuth();
              }}
            >
              <Cloud size={16} />
              <span>
                {signedInEmail
                  ? `متزامن سحابياً (${signedInEmail})`
                  : 'تسجيل الدخول للمزامنة التلقائية'}
              </span>
            </button>

            <button type="button" className="btn-secondary" onClick={handleDownloadJson}>
              <Download size={16} />
              <span>تصدير التقدم (ملف JSON)</span>
            </button>

            <button
              type="button"
              className="btn-secondary"
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload size={16} />
              <span>استيراد ملف تقدم</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json,application/json"
              style={{ display: 'none' }}
              onChange={handleUploadFile}
            />

            <button
              type="button"
              className="btn-secondary"
              onClick={() => {
                onClose();
                onOpenCertificate();
              }}
            >
              <Award size={16} />
              <span>شهادة إتمام A1 (طباعة PDF)</span>
            </button>

            {installPromptAvailable && (
              <button type="button" className="btn-secondary" onClick={onTriggerInstall}>
                تثبيت الموقع كتطبيق على جهازك
              </button>
            )}
          </div>

          {backupStatus && (
            <div
              className={`feedback-strip ${backupStatus.ok ? 'correct' : 'wrong'}`}
              style={{ marginBottom: '1.25rem' }}
            >
              {backupStatus.message}
            </div>
          )}

          {/* Keyboard Shortcuts Reference */}
          <h3>اختصارات لوحة المفاتيح السريعة</h3>
          <div className="table-wrap" style={{ marginBottom: 0 }}>
            <table className="grammar-table">
              <thead>
                <tr>
                  <th>الاختصار</th>
                  <th>الوظيفة</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="tr">Ctrl + K / /</td>
                  <td>فتح البحث الشامل الفوري من أي مكان في الموقع</td>
                </tr>
                <tr>
                  <td className="tr">1 / 2 / 3 / 4</td>
                  <td>اختيار الإجابة مباشرة أثناء الامتحانات الشاملة</td>
                </tr>
                <tr>
                  <td className="tr">Space</td>
                  <td>قلب بطاقة الكلمات في قسم المراجعة الذكية</td>
                </tr>
                <tr>
                  <td className="tr">S</td>
                  <td>سماع النطق التركي للبطاقة الحالية</td>
                </tr>
                <tr>
                  <td className="tr">← / →</td>
                  <td>التنقل بين أسئلة الامتحان أو بطاقات الكلمات</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
