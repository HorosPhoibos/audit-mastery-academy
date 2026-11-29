import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { flushSync } from 'react-dom';

const AppContext = createContext(null);

const STORAGE_KEYS = {
  theme: 'auditmastery_v1_theme',
  depth: 'auditmastery_v1_depth',
  mastery: 'auditmastery_v1_mastery',
  flashcardStatus: 'auditmastery_v1_flashcards',
  quizBest: 'auditmastery_v1_quiz_best',
};

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore quota errors
  }
}

export function AppProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.theme);
      if (saved === 'dark' || saved === 'light') return saved;
    } catch {}
    return document.documentElement.getAttribute('data-theme') || 'light';
  });

  // 'quick' (Ringkas / Field Mode) or 'deep' (Mendalam / CPA Deep Dive)
  const [depth, setDepth] = useState(() => readStorage(STORAGE_KEYS.depth, 'quick'));
  const [activePage, setActivePage] = useState('dashboard');
  const [chapterSubTab, setChapterSubTab] = useState({});
  const [selectedAccountId, setSelectedAccountId] = useState('kas-bank');
  const [selectedWorkpaperId, setSelectedWorkpaperId] = useState('D1.Q');
  const [selectedGlossaryId, setSelectedGlossaryId] = useState(null);
  const [standardsQuery, setStandardsQuery] = useState('');
  const [standardsTab, setStandardsTab] = useState('sak');
  const [searchOpen, setSearchOpen] = useState(false);
  const [progressOpen, setProgressOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [masteryMap, setMasteryMap] = useState(() => readStorage(STORAGE_KEYS.mastery, {}));
  const [flashcardStatus, setFlashcardStatus] = useState(() =>
    readStorage(STORAGE_KEYS.flashcardStatus, {})
  );
  const [quizBest, setQuizBest] = useState(() => readStorage(STORAGE_KEYS.quizBest, 0));

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(STORAGE_KEYS.theme, theme);
    } catch {}
  }, [theme]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.depth, depth);
  }, [depth]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.mastery, masteryMap);
  }, [masteryMap]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.flashcardStatus, flashcardStatus);
  }, [flashcardStatus]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.quizBest, quizBest);
  }, [quizBest]);

  // Global keyboard shortcuts: Cmd/Ctrl+K or '/' opens search, Escape closes modals
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (
        e.key === '/' &&
        !searchOpen &&
        !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)
      ) {
        e.preventDefault();
        setSearchOpen(true);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
        setProgressOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [searchOpen]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const toggleMastery = useCallback((itemId) => {
    setMasteryMap((prev) => ({
      ...prev,
      [itemId]: !prev[itemId],
    }));
  }, []);

  const rateFlashcard = useCallback((cardId, rating) => {
    setFlashcardStatus((prev) => ({
      ...prev,
      [cardId]: rating,
    }));
  }, []);

  // Map legacy page IDs smoothly into the 5-Chapter Guided Journey
  const resolveRoute = (rawPage, options = {}) => {
    const legacyMap = {
      beginner: { page: 'ch1', tab: 'story' },
      lifecycle: { page: 'ch1', tab: 'lifecycle' },
      'ta-guide': { page: 'ch1', tab: 'survival' },
      accounts: { page: 'ch2', tab: 'accounts' },
      workpapers: { page: 'ch2', tab: 'workpapers' },
      industries: { page: 'ch3', tab: 'industries' },
      'other-services': { page: 'ch3', tab: 'services' },
      labs: { page: 'ch4', tab: 'labs' },
      forensics: { page: 'ch4', tab: 'forensics' },
      'cpa-drills': { page: 'ch5', tab: 'drills' },
      standards: { page: 'ch5', tab: 'standards' },
      syllabus: { page: 'ch5', tab: 'syllabus' },
      glossary: { page: 'ch5', tab: 'glossary' },
    };
    const mapped = legacyMap[rawPage];
    if (mapped) {
      return { page: mapped.page, subTab: options.subTab || mapped.tab };
    }
    return { page: rawPage, subTab: options.subTab };
  };

  const navigate = useCallback((rawPage, options = {}) => {
    const { page, subTab } = resolveRoute(rawPage, options);
    const applyUpdate = () => {
      setActivePage(page);
      if (subTab) {
        setChapterSubTab((prev) => ({ ...prev, [page]: subTab }));
      }
      if (options.accountId) setSelectedAccountId(options.accountId);
      if (options.workpaperId) setSelectedWorkpaperId(options.workpaperId);
      if (options.glossaryId !== undefined) setSelectedGlossaryId(options.glossaryId);
      if (options.standardsQuery !== undefined) setStandardsQuery(options.standardsQuery);
      if (options.standardsTab) setStandardsTab(options.standardsTab);
      setMobileMenuOpen(false);
      setSearchOpen(false);
    };

    const routeFocus = () => {
      window.scrollTo({ top: 0, behavior: 'auto' });
      document.getElementById('main-content')?.focus({ preventScroll: true });
    };

    if (!document.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      applyUpdate();
      setTimeout(routeFocus, 0);
      return;
    }

    const transition = document.startViewTransition(() => {
      flushSync(applyUpdate);
    });
    transition.finished.finally(routeFocus);
  }, []);

  const masteredCount = Object.values(masteryMap).filter(Boolean).length;

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        depth,
        setDepth,
        isDeep: depth === 'deep',
        activePage,
        chapterSubTab,
        setChapterSubTab,
        navigate,
        selectedAccountId,
        setSelectedAccountId,
        selectedWorkpaperId,
        setSelectedWorkpaperId,
        selectedGlossaryId,
        setSelectedGlossaryId,
        standardsQuery,
        setStandardsQuery,
        standardsTab,
        setStandardsTab,
        searchOpen,
        setSearchOpen,
        progressOpen,
        setProgressOpen,
        mobileMenuOpen,
        setMobileMenuOpen,
        masteryMap,
        toggleMastery,
        masteredCount,
        flashcardStatus,
        rateFlashcard,
        quizBest,
        setQuizBest,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
