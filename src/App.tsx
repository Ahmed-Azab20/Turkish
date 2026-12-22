import { useState, useEffect } from 'react';
import type { AppTab, Lesson } from './types';
import { ALL_LESSONS } from './data/allLessons';
import { useProgress } from './hooks/useProgress';
import { useCloudSync } from './hooks/useCloudSync';
import { isSoundEnabled, setSoundEnabled } from './utils/sounds';
import { Header } from './components/Header';
import { CurriculumView } from './components/CurriculumView';
import { SkillsStudioView } from './components/SkillsStudioView';
import { ExamsView } from './components/ExamsView';
import { GrammarLabView } from './components/GrammarLabView';
import { TutorPanel } from './components/TutorPanel';
import { GlobalSearchModal } from './components/GlobalSearchModal';
import { ProgressDashboardModal } from './components/ProgressDashboardModal';
import { CertificateModal } from './components/CertificateModal';
import { AuthModal } from './components/AuthModal';

const THEME_STORAGE_KEY = 'turkish_a1_theme_v1';
const FONT_SCALE_KEY = 'turkish_a1_font_scale_v1';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
}

function getInitialTheme(): 'light' | 'dark' {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-color-scheme: dark)').matches
    ) {
      return 'dark';
    }
  } catch {
    // Ignore
  }
  return 'light';
}

function getInitialFontScale(): 'sm' | 'md' | 'lg' {
  try {
    const saved = localStorage.getItem(FONT_SCALE_KEY);
    if (saved === 'sm' || saved === 'md' || saved === 'lg') return saved;
  } catch {
    // Ignore
  }
  return 'md';
}

export function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('curriculum');
  const [activeLessonId, setActiveLessonId] = useState<string>(ALL_LESSONS[0].id);
  const [curriculumSubMode, setCurriculumSubMode] = useState<
    'lessons' | 'confusables' | 'cheatsheets'
  >('lessons');
  const [cheatSheetUnitFilter, setCheatSheetUnitFilter] = useState<number>(0);

  const [theme, setTheme] = useState<'light' | 'dark'>(getInitialTheme);
  const [fontScale, setFontScale] = useState<'sm' | 'md' | 'lg'>(getInitialFontScale);
  const [soundOn, setSoundOn] = useState<boolean>(isSoundEnabled);
  const [focusMode, setFocusMode] = useState<boolean>(false);

  const [searchOpen, setSearchOpen] = useState(false);
  const [dashboardOpen, setDashboardOpen] = useState(false);
  const [certificateOpen, setCertificateOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [tutorDrawerOpen, setTutorDrawerOpen] = useState(false);
  const [tutorInitialPrompt, setTutorInitialPrompt] = useState<string | null>(null);
  const [deferredInstallPrompt, setDeferredInstallPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);

  const {
    progress,
    toggleLessonComplete,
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
  } = useProgress();

  const {
    isCloudConfigured,
    user,
    syncStatus,
    lastSyncedAt,
    syncError,
    signIn,
    signUp,
    signOut,
    syncNow,
  } = useCloudSync({
    progress,
    applyRemoteProgress,
    setStudentName,
  });

  // Sync theme attribute on <html>
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore
    }
  }, [theme]);

  // Sync font scale attribute on <html>
  useEffect(() => {
    document.documentElement.setAttribute('data-font-scale', fontScale);
    try {
      localStorage.setItem(FONT_SCALE_KEY, fontScale);
    } catch {
      // Ignore
    }
  }, [fontScale]);

  // Global keyboard shortcuts (Ctrl+K or '/' for instant search, Escape to close modals)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
        return;
      }

      if (e.key === 'Escape') {
        setSearchOpen(false);
        setDashboardOpen(false);
        setCertificateOpen(false);
        setAuthOpen(false);
        setTutorDrawerOpen(false);
        return;
      }

      const tag = (e.target as HTMLElement | null)?.tagName;
      if (
        e.key === '/' &&
        tag !== 'INPUT' &&
        tag !== 'TEXTAREA' &&
        tag !== 'SELECT'
      ) {
        e.preventDefault();
        setSearchOpen(true);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Capture PWA install prompt if offered by browser
  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredInstallPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const handleJumpToLesson = (lessonId: string) => {
    setActiveLessonId(lessonId);
    setCurriculumSubMode('lessons');
    setActiveTab('curriculum');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJumpToCheatSheet = (unitId: number) => {
    setCheatSheetUnitFilter(unitId);
    setCurriculumSubMode('cheatsheets');
    setActiveTab('curriculum');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAskAboutLesson = (lesson: Lesson) => {
    setTutorInitialPrompt(`اشرح لي أهم نقطة وأشهر فخ امتحان في درس: ${lesson.titleAr}`);
    setTutorDrawerOpen(true);
  };

  const handleToggleSound = () => {
    setSoundOn((prev) => {
      const next = !prev;
      setSoundEnabled(next);
      return next;
    });
  };

  const handleTriggerInstall = async () => {
    if (!deferredInstallPrompt) return;
    await deferredInstallPrompt.prompt();
    setDeferredInstallPrompt(null);
  };

  return (
    <div className="app-shell">
      <Header
        activeTab={activeTab}
        onSelectTab={(tab) => {
          setActiveTab(tab);
          if (tab === 'tutor') setTutorDrawerOpen(false);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        completedCount={progress.completedLessons.length}
        totalLessons={ALL_LESSONS.length}
        streakDays={progress.streakDays}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
        soundOn={soundOn}
        onToggleSound={handleToggleSound}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenDashboard={() => setDashboardOpen(true)}
        onOpenAuth={() => setAuthOpen(true)}
        isSignedIn={Boolean(user)}
        onOpenTutorDrawer={() => setTutorDrawerOpen(true)}
      />

      <main className="main-workspace">
        {activeTab === 'curriculum' && (
          <CurriculumView
            activeLessonId={activeLessonId}
            onSelectLesson={setActiveLessonId}
            progress={progress}
            onToggleComplete={toggleLessonComplete}
            onToggleBookmark={toggleBookmark}
            onRecordLessonScore={recordLessonScore}
            onRecordMistake={recordMistake}
            onClearMistake={clearMistake}
            onAskAboutLesson={handleAskAboutLesson}
            onSaveLessonNote={saveLessonNote}
            subMode={curriculumSubMode}
            onChangeSubMode={setCurriculumSubMode}
            cheatSheetUnitFilter={cheatSheetUnitFilter}
            onChangeCheatSheetUnitFilter={setCheatSheetUnitFilter}
            focusMode={focusMode}
            onToggleFocusMode={() => setFocusMode((v) => !v)}
            fontScale={fontScale}
            onChangeFontScale={setFontScale}
          />
        )}

        {activeTab === 'skills' && (
          <SkillsStudioView
            completedDialogues={progress.completedDialogues}
            completedStories={progress.completedStories}
            listeningSolved={progress.listeningSolved}
            speakingSolved={progress.speakingSolved}
            onListeningSolved={recordListeningSolved}
            onSpeakingSolved={recordSpeakingSolved}
            onDialogueCompleted={recordDialogueCompleted}
            onStoryCompleted={recordStoryCompleted}
            onJumpToLesson={handleJumpToLesson}
          />
        )}

        {activeTab === 'exams' && (
          <ExamsView
            progress={progress}
            onAddExamRecord={addExamRecord}
            onRecordMistake={recordMistake}
            onClearMistake={clearMistake}
            onJumpToLesson={handleJumpToLesson}
          />
        )}

        {activeTab === 'lab' && (
          <GrammarLabView
            srsCards={progress.srsCards}
            onReviewSrsCard={reviewSrsCard}
          />
        )}

        {activeTab === 'tutor' && (
          <div style={{ height: 'calc(100vh - 130px)', minHeight: 580 }}>
            <TutorPanel
              currentLessonId={activeLessonId}
              initialPrompt={tutorInitialPrompt}
              onConsumeInitialPrompt={() => setTutorInitialPrompt(null)}
              onJumpToLesson={handleJumpToLesson}
            />
          </div>
        )}
      </main>

      {/* Global Search Modal (Ctrl + K) */}
      <GlobalSearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onJumpToLesson={handleJumpToLesson}
        onJumpToCheatSheet={handleJumpToCheatSheet}
      />

      {/* Daily Study Dashboard & JSON Backup Modal */}
      <ProgressDashboardModal
        open={dashboardOpen}
        onClose={() => setDashboardOpen(false)}
        progress={progress}
        onSetDailyGoal={setDailyGoal}
        onExportBackup={exportBackupJson}
        onImportBackup={importBackupJson}
        onJumpToLesson={handleJumpToLesson}
        onOpenCertificate={() => setCertificateOpen(true)}
        onOpenAuth={() => setAuthOpen(true)}
        signedInEmail={user?.email ?? null}
        installPromptAvailable={deferredInstallPrompt !== null}
        onTriggerInstall={handleTriggerInstall}
      />

      {/* Cloud Account & Auto-Sync Modal */}
      <AuthModal
        open={authOpen}
        onClose={() => setAuthOpen(false)}
        isCloudConfigured={isCloudConfigured}
        user={user}
        syncStatus={syncStatus}
        lastSyncedAt={lastSyncedAt}
        syncError={syncError}
        onSignIn={signIn}
        onSignUp={signUp}
        onSignOut={signOut}
        onSyncNow={syncNow}
      />

      {/* Printable A1 Certificate Modal */}
      <CertificateModal
        open={certificateOpen}
        onClose={() => setCertificateOpen(false)}
        progress={progress}
        onChangeStudentName={setStudentName}
      />

      {/* Slide-over Global Ask-Anything Tutor Drawer */}
      {tutorDrawerOpen && activeTab !== 'tutor' && (
        <div
          className="tutor-drawer-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget) setTutorDrawerOpen(false);
          }}
        >
          <div className="tutor-drawer" role="dialog" aria-label="المعلم الذكي للتركية A1">
            <TutorPanel
              isDrawer
              currentLessonId={activeLessonId}
              initialPrompt={tutorInitialPrompt}
              onConsumeInitialPrompt={() => setTutorInitialPrompt(null)}
              onJumpToLesson={handleJumpToLesson}
              onCloseDrawer={() => setTutorDrawerOpen(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
