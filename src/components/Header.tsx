import React from 'react';
import {
  BarChart3,
  BookOpen,
  ClipboardCheck,
  Cloud,
  Flame,
  FlaskConical,
  Headphones,
  MessageCircleQuestion,
  Moon,
  Search,
  Sun,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { AppTab } from '../types';

interface HeaderProps {
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
  completedCount: number;
  totalLessons: number;
  streakDays: number;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  soundOn: boolean;
  onToggleSound: () => void;
  onOpenSearch: () => void;
  onOpenDashboard: () => void;
  onOpenAuth: () => void;
  isSignedIn: boolean;
  onOpenTutorDrawer: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  onSelectTab,
  completedCount,
  totalLessons,
  streakDays,
  theme,
  onToggleTheme,
  soundOn,
  onToggleSound,
  onOpenSearch,
  onOpenDashboard,
  onOpenAuth,
  isSignedIn,
  onOpenTutorDrawer,
}) => {
  const pct = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;

  return (
    <header className="site-header">
      <div className="header-inner">
        <button
          type="button"
          className="brand-btn"
          onClick={() => onSelectTab('curriculum')}
        >
          <span className="brand-mark" aria-hidden="true">
            TR
          </span>
          <span className="brand-title">Türkçe A1</span>
        </button>

        <nav className="main-nav" aria-label="التنقل الرئيسي">
          <button
            type="button"
            className={`nav-link ${activeTab === 'curriculum' ? 'active' : ''}`}
            onClick={() => onSelectTab('curriculum')}
          >
            <BookOpen size={16} />
            <span>المنهج</span>
          </button>

          <button
            type="button"
            className={`nav-link ${activeTab === 'skills' ? 'active' : ''}`}
            onClick={() => onSelectTab('skills')}
          >
            <Headphones size={16} />
            <span>المهارات والحوار</span>
          </button>

          <button
            type="button"
            className={`nav-link ${activeTab === 'exams' ? 'active' : ''}`}
            onClick={() => onSelectTab('exams')}
          >
            <ClipboardCheck size={16} />
            <span>الامتحانات</span>
          </button>

          <button
            type="button"
            className={`nav-link ${activeTab === 'lab' ? 'active' : ''}`}
            onClick={() => onSelectTab('lab')}
          >
            <FlaskConical size={16} />
            <span>المختبر والمعجم</span>
          </button>

          <button
            type="button"
            className={`nav-link ${activeTab === 'tutor' ? 'active' : ''}`}
            onClick={() => onSelectTab('tutor')}
          >
            <MessageCircleQuestion size={16} />
            <span>اسأل المعلم</span>
          </button>
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="icon-audio-btn"
            onClick={onOpenAuth}
            title={isSignedIn ? 'الحساب السحابي متصل ومتزامن' : 'تسجيل الدخول للمزامنة بين أجهزتك'}
            aria-label={isSignedIn ? 'الحساب السحابي متصل' : 'تسجيل الدخول للمزامنة السحابية'}
            style={
              isSignedIn
                ? {
                    borderColor: 'var(--accent-emerald)',
                    color: 'var(--accent-emerald)',
                    backgroundColor: 'var(--accent-emerald-soft)',
                  }
                : undefined
            }
          >
            <Cloud size={16} />
          </button>

          <button
            type="button"
            className="icon-audio-btn"
            onClick={onOpenSearch}
            title="البحث الشامل الفوري (Ctrl + K)"
            aria-label="البحث الشامل"
          >
            <Search size={16} />
          </button>

          <button
            type="button"
            className="icon-audio-btn"
            onClick={onToggleSound}
            title={soundOn ? 'كتم المؤثرات الصوتية' : 'تفعيل المؤثرات الصوتية'}
            aria-label={soundOn ? 'كتم المؤثرات الصوتية' : 'تفعيل المؤثرات الصوتية'}
          >
            {soundOn ? <Volume2 size={16} /> : <VolumeX size={16} />}
          </button>

          <button
            type="button"
            className="icon-audio-btn"
            onClick={onToggleTheme}
            title={theme === 'dark' ? 'التبديل للوضع النهاري' : 'التبديل للوضع الليلي'}
            aria-label={theme === 'dark' ? 'الوضع النهاري' : 'الوضع الليلي'}
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <button
            type="button"
            className="btn-secondary"
            onClick={onOpenDashboard}
            title="لوحة متابعة التقدم والنسخ الاحتياطي"
            style={{ padding: '0.42rem 0.7rem' }}
          >
            <BarChart3 size={15} style={{ color: 'var(--accent-primary)' }} />
            <span className="num">
              {completedCount}/{totalLessons}
              <span className="header-pct"> ({pct}%)</span>
            </span>
            {streakDays > 0 && (
              <span
                className="num"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 2,
                  color: 'var(--accent-amber)',
                }}
              >
                <Flame size={14} />
                {streakDays}
              </span>
            )}
          </button>

          {activeTab !== 'tutor' && (
            <button
              type="button"
              className="btn-primary"
              onClick={onOpenTutorDrawer}
            >
              <MessageCircleQuestion size={16} />
              <span>اسأل الآن</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
