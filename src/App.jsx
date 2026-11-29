import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import Sidebar from './components/layout/Sidebar';
import TopBar from './components/layout/TopBar';
import CommandPalette from './components/layout/CommandPalette';
import ProgressDrawer from './components/ui/ProgressDrawer';
import GlobalStandardHovercard from './components/ui/GlobalStandardHovercard';

import DashboardPage from './pages/DashboardPage';
import ChapterHubPage from './pages/ChapterHubPage';

function AppShell() {
  const { activePage } = useApp();

  const renderPage = () => {
    if (activePage === 'dashboard') return <DashboardPage />;
    if (['ch1', 'ch2', 'ch3', 'ch4', 'ch5'].includes(activePage)) {
      return <ChapterHubPage chapterId={activePage} />;
    }
    return <DashboardPage />;
  };

  return (
    <div className="app-shell">
      <div className="scroll-reading-progress" aria-hidden="true" />
      <Sidebar />
      <div className="main-area">
        <TopBar />
        <main id="main-content" tabIndex={-1} className="page-container">
          {renderPage()}
          <footer
            style={{
              marginTop: 48,
              paddingTop: 18,
              borderTop: '1px solid var(--border-subtle)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 10,
              fontSize: 12.5,
              color: 'var(--text-muted)',
            }}
          >
            <span>
              <strong>AuditMastery Academy</strong> · Belajar Audit Terarah Bab 1 → Bab 5 (SPAP IAPI · SAK Online IAI 2024+)
            </span>
            <span>Tip: Tekan ⌘K / Ctrl+K untuk cari cepat, atau arahkan kursor ke kode SA/PSAK</span>
          </footer>
        </main>
      </div>
      <CommandPalette />
      <ProgressDrawer />
      <GlobalStandardHovercard />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}
