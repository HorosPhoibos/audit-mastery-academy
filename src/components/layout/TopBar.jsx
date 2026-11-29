import React from 'react';
import { Menu, Search, Zap, GraduationCap, Sun, Moon, CheckCircle2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const PAGE_LABELS = {
  dashboard: 'Command Hub',
  beginner: 'Mulai dari Nol · Kasus Nyata & Animasi Live',
  lifecycle: 'Siklus Audit (A–F)',
  syllabus: 'Silabus Top-10 Universitas & CPA',
  accounts: 'Prosedur Audit per Akun (18 Area)',
  industries: 'Panduan Audit 12 Industri Utama',
  'other-services': 'Jasa Lain KAP (AUP, FDD, KPPK), Benchmark Big 4 & OCI',
  workpapers: 'KAP Workpaper Vault',
  'ta-guide': 'Technical Assistant Survival Guide',
  labs: 'Interactive Audit Labs (5 Simulator)',
  forensics: 'Forensik, Financial Shenanigans & Crucial Conversations',
  standards: 'Indeks SA (IAPI) & SAK Online (IAI)',
  'cpa-drills': 'CPA Drills & 3D Flashcards',
  glossary: 'Glosarium Audit & Sumber Belajar',
};

export default function TopBar() {
  const {
    activePage,
    depth,
    setDepth,
    theme,
    toggleTheme,
    setSearchOpen,
    setMobileMenuOpen,
    masteredCount,
    setProgressOpen,
  } = useApp();

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button
          type="button"
          className="mobile-menu-btn"
          onClick={() => setMobileMenuOpen(true)}
          aria-label="Buka navigasi"
        >
          <Menu size={18} />
        </button>
        <div className="breadcrumb">
          <span>AuditMastery</span>
          <span>/</span>
          <span className="breadcrumb-current">{PAGE_LABELS[activePage] || 'Academy'}</span>
        </div>
      </div>

      <div className="topbar-controls">
        <button
          type="button"
          className="search-trigger"
          onClick={() => setSearchOpen(true)}
          title="Cari akun, indeks KKP, SA, PSAK, atau istilah glosarium (⌘K)"
        >
          <Search size={15} />
          <span className="search-trigger-text">Cari D1.Q, SA 315, Kiting...</span>
          <span className="kbd-hint">⌘K</span>
        </button>

        <div className="depth-toggle" role="group" aria-label="Pilih kedalaman materi">
          <button
            type="button"
            className={`depth-btn ${depth === 'quick' ? 'active-quick' : ''}`}
            onClick={() => setDepth('quick')}
            title="Mode Ringkas: Cheat-sheet cepat untuk eksekusi harian di lapangan"
          >
            <Zap size={13} />
            <span>Ringkas</span>
            <span className="depth-sub">· Field</span>
          </button>
          <button
            type="button"
            className={`depth-btn ${depth === 'deep' ? 'active-deep' : ''}`}
            onClick={() => setDepth('deep')}
            title="Mode Mendalam: Detail teori, standar SA/PSAK, AJE, & CPA Exam"
          >
            <GraduationCap size={13} />
            <span>Mendalam</span>
            <span className="depth-sub">· CPA</span>
          </button>
        </div>

        <button
          type="button"
          className="icon-btn"
          onClick={() => setProgressOpen(true)}
          title="Lihat Audit Mastery Progress"
          style={{ width: 'auto', padding: '0 10px', gap: 5, fontSize: 12, fontWeight: 700 }}
        >
          <CheckCircle2 size={15} style={{ color: 'var(--accent-emerald)' }} />
          <span className="num">{masteredCount}</span>
        </button>

        <button
          type="button"
          className="icon-btn"
          onClick={toggleTheme}
          title={theme === 'light' ? 'Aktifkan Dark Mode' : 'Aktifkan Light Mode'}
          aria-label="Ganti tema terang/gelap"
        >
          {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
        </button>
      </div>
    </header>
  );
}
