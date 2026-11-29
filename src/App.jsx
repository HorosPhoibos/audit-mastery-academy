import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import Sidebar from './components/layout/Sidebar';
import TopBar from './components/layout/TopBar';
import CommandPalette from './components/layout/CommandPalette';
import ProgressDrawer from './components/ui/ProgressDrawer';
import GlobalStandardHovercard from './components/ui/GlobalStandardHovercard';

import DashboardPage from './pages/DashboardPage';
import BeginnerWalkthroughPage from './pages/BeginnerWalkthroughPage';
import LifecyclePage from './pages/LifecyclePage';
import SyllabusPage from './pages/SyllabusPage';
import AccountProceduresPage from './pages/AccountProceduresPage';
import IndustryPlaybooksPage from './pages/IndustryPlaybooksPage';
import OtherServicesBig4Page from './pages/OtherServicesBig4Page';
import WorkpaperVaultPage from './pages/WorkpaperVaultPage';
import TaSurvivalGuidePage from './pages/TaSurvivalGuidePage';
import LabsHubPage from './pages/LabsHubPage';
import ForensicsPage from './pages/ForensicsPage';
import StandardsPage from './pages/StandardsPage';
import CpaDrillsPage from './pages/CpaDrillsPage';
import GlossaryPage from './pages/GlossaryPage';

function AppShell() {
  const { activePage } = useApp();

  const renderPage = () => {
    switch (activePage) {
      case 'dashboard':
        return <DashboardPage />;
      case 'beginner':
        return <BeginnerWalkthroughPage />;
      case 'lifecycle':
        return <LifecyclePage />;
      case 'syllabus':
        return <SyllabusPage />;
      case 'accounts':
        return <AccountProceduresPage />;
      case 'industries':
        return <IndustryPlaybooksPage />;
      case 'other-services':
        return <OtherServicesBig4Page />;
      case 'workpapers':
        return <WorkpaperVaultPage />;
      case 'ta-guide':
        return <TaSurvivalGuidePage />;
      case 'labs':
        return <LabsHubPage />;
      case 'forensics':
        return <ForensicsPage />;
      case 'standards':
        return <StandardsPage />;
      case 'cpa-drills':
        return <CpaDrillsPage />;
      case 'glossary':
        return <GlossaryPage />;
      default:
        return <DashboardPage />;
    }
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
              marginTop: 42,
              paddingTop: 18,
              borderTop: '1px solid var(--border-subtle)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 10,
              fontSize: 12,
              color: 'var(--text-muted)',
            }}
          >
            <span>
              <strong>AuditMastery Academy</strong> · Referensi Harian Technical Assistant → CPA & Partner (SPAP IAPI · SAK Online IAI 2024+)
            </span>
            <span>Tekan ⌘K / Ctrl+K kapan saja untuk pencarian instan</span>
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
