import React, { useMemo, useState } from 'react';
import { Award, Printer, X } from 'lucide-react';
import type { UserProgress } from '../types';
import { ALL_LESSONS } from '../data/allLessons';

interface CertificateModalProps {
  open: boolean;
  onClose: () => void;
  progress: UserProgress;
  onChangeStudentName: (name: string) => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({
  open,
  onClose,
  progress,
  onChangeStudentName,
}) => {
  const stats = useMemo(() => {
    const completed = progress.completedLessons.length;
    const total = ALL_LESSONS.length;
    const bestExam = progress.examHistory.reduce((best, rec) => {
      const pct = Math.round((rec.score / Math.max(1, rec.total)) * 100);
      return Math.max(best, pct);
    }, 0);
    const unlocked = completed >= 18 || bestExam >= 60;
    return { completed, total, bestExam, unlocked };
  }, [progress.completedLessons.length, progress.examHistory]);

  const [todayStr] = useState(() =>
    new Date().toLocaleDateString('ar-EG', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  );

  if (!open) return null;

  return (
    <div
      className="modal-backdrop certificate-print-root"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel" style={{ width: 'min(820px, 100%)' }} role="dialog" aria-label="شهادة إتمام مستوى A1">
        <div className="modal-header no-print">
          <h2 style={{ marginBottom: 0 }}>شهادة إتمام منهج اللغة التركية A1</h2>
          <button type="button" className="btn-ghost" onClick={onClose} aria-label="إغلاق">
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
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
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', flexWrap: 'wrap' }}>
              <label className="text-sm" style={{ fontWeight: 700 }}>
                الاسم على الشهادة:
              </label>
              <input
                type="text"
                className="tr-input"
                style={{ minWidth: 180 }}
                value={progress.studentName}
                onChange={(e) => onChangeStudentName(e.target.value)}
                placeholder="اكتب اسمك هنا"
              />
            </div>

            <button
              type="button"
              className="btn-primary"
              onClick={() => window.print()}
            >
              <Printer size={16} />
              <span>طباعة / حفظ الشهادة PDF</span>
            </button>
          </div>

          {!stats.unlocked && (
            <div className="feedback-strip wrong no-print" style={{ marginBottom: '1rem' }}>
              معاينة تحفيزية: لفتح الاعتماد الكامل للشهادة، أكمل 18 درساً على الأقل أو اجتز أي امتحان بنسبة 60% فأكثر (أنجزت حالياً {stats.completed} من {stats.total} درساً).
            </div>
          )}

          {/* Printable Certificate Canvas */}
          <div
            style={{
              border: '4px double var(--accent-primary)',
              borderRadius: 'var(--radius-md)',
              padding: '2.25rem 1.75rem',
              textAlign: 'center',
              backgroundColor: 'var(--bg-canvas)',
            }}
          >
            <div
              style={{
                width: 54,
                height: 54,
                borderRadius: '50%',
                backgroundColor: 'var(--accent-primary-soft)',
                color: 'var(--accent-primary)',
                display: 'inline-grid',
                placeItems: 'center',
                marginBottom: '0.75rem',
              }}
            >
              <Award size={28} />
            </div>

            <div className="tr" style={{ color: 'var(--accent-primary)', fontWeight: 800, fontSize: '1.1rem', marginBottom: '0.3rem' }}>
              TÜRKÇE A1 MASTERY ACADEMY
            </div>

            <h1 style={{ marginBottom: '0.4rem' }}>شهادة إتمام المستوى التأسيسي الأول (A1)</h1>
            <p className="muted" style={{ margin: '0 auto 1.25rem' }}>
              تشهد منصة تعليم اللغة التركية الشاملة بأن الطالب
            </p>

            <div
              style={{
                fontSize: '1.85rem',
                fontWeight: 800,
                color: 'var(--accent-primary)',
                marginBottom: '1rem',
                paddingBottom: '0.5rem',
                borderBottom: '1px solid var(--border-strong)',
                display: 'inline-block',
                minWidth: 260,
              }}
            >
              {progress.studentName || 'Caesar'}
            </div>

            <p style={{ margin: '0 auto 1.5rem' }}>
              قد أتم دراسة قواعد اللغة التركية للمستوى الأول وفق منهج TÖMER الشامل (ست وحدات، ستة وعشرون درساً، وتدريبات القراءة والكتابة والاستماع والمحادثة).
            </p>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                gap: '0.75rem',
                marginBottom: '1.5rem',
              }}
            >
              <div className="formula-block" style={{ marginBottom: 0, textAlign: 'center', borderRight: 'none', borderTop: '3px solid var(--accent-primary)' }}>
                <div className="text-sm muted">الدروس المكتملة</div>
                <div className="num" style={{ fontWeight: 800, fontSize: '1.15rem' }}>
                  {stats.completed} / {stats.total}
                </div>
              </div>
              <div className="formula-block" style={{ marginBottom: 0, textAlign: 'center', borderRight: 'none', borderTop: '3px solid var(--accent-emerald)' }}>
                <div className="text-sm muted">أعلى نسبة امتحان</div>
                <div className="num" style={{ fontWeight: 800, fontSize: '1.15rem' }}>
                  {stats.bestExam}%
                </div>
              </div>
              <div className="formula-block" style={{ marginBottom: 0, textAlign: 'center', borderRight: 'none', borderTop: '3px solid var(--accent-amber)' }}>
                <div className="text-sm muted">تاريخ الإصدار</div>
                <div className="num" style={{ fontWeight: 700 }}>
                  {todayStr}
                </div>
              </div>
            </div>

            <div className="text-sm muted">
              الحالة: <strong>{stats.unlocked ? 'معتمدة ومنجزة بنجاح' : 'نسخة معاينة قيد الإنجاز'}</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
