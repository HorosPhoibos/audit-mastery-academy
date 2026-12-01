import React from 'react';
import { useApp } from '../context/AppContext';
import ChapterNav from '../components/ui/ChapterNav';

import BeginnerWalkthroughPage from './BeginnerWalkthroughPage';
import LifecyclePage from './LifecyclePage';
import TaSurvivalGuidePage from './TaSurvivalGuidePage';
import AccountProceduresPage from './AccountProceduresPage';
import WorkpaperVaultPage from './WorkpaperVaultPage';
import ExcelAuditLab from '../components/labs/ExcelAuditLab';
import AuditTemplateGenerator from '../components/labs/AuditTemplateGenerator';
import PsakScheduleBuilderLab from '../components/labs/PsakScheduleBuilderLab';
import IndustryPlaybooksPage from './IndustryPlaybooksPage';
import OtherServicesBig4Page from './OtherServicesBig4Page';
import LabsHubPage from './LabsHubPage';
import ForensicsPage from './ForensicsPage';
import CpaDrillsPage from './CpaDrillsPage';
import StandardsPage from './StandardsPage';
import SyllabusPage from './SyllabusPage';
import GlossaryPage from './GlossaryPage';

const CHAPTERS = {
  ch1: {
    num: 'Bab 1 dari 5',
    title: 'Dasar Audit, Kasus Nyata & Hari Pertama di KAP',
    goal: 'Pahami cara kerja audit dari nol lewat 1 contoh nyata (PT Kopi Nusantara), alur besar A–F, dan checklist hari pertama terima Trial Balance.',
    defaultTab: 'story',
    tabs: [
      { id: 'story', label: '1.1 Mulai dari Nol (Kasus Nyata)' },
      { id: 'lifecycle', label: '1.2 Alur Siklus Audit (A–F)' },
      { id: 'survival', label: '1.3 Survival Guide TA & Karir' },
    ],
    render: (t) => {
      if (t === 'lifecycle') return <LifecyclePage />;
      if (t === 'survival') return <TaSurvivalGuidePage />;
      return <BeginnerWalkthroughPage />;
    },
  },
  ch2: {
    num: 'Bab 2 dari 5',
    title: 'Prosedur Audit 18 Akun, KKP, Rumus Excel & Generator Surat',
    goal: 'Pegangan harian di klien: pilih akun yang sedang dikerjakan, buka contoh Lead Schedule Excel, salin rumus Excel wajib auditor, dan buat surat konfirmasi/kesimpulan KKP dalam 1 klik!',
    defaultTab: 'accounts',
    tabs: [
      { id: 'accounts', label: '2.1 Prosedur 18 Akun' },
      { id: 'workpapers', label: '2.2 Contoh Excel KKP' },
      { id: 'excel', label: '2.3 Rumus & Shortcut Excel' },
      { id: 'generator', label: '2.4 Generator Surat & KKP' },
      { id: 'schedules', label: '2.5 Schedule PSAK 116 & 109 (+CSV)' },
    ],
    render: (t) => {
      if (t === 'workpapers') return <WorkpaperVaultPage />;
      if (t === 'excel') return <ExcelAuditLab />;
      if (t === 'generator') return <AuditTemplateGenerator />;
      if (t === 'schedules') return <PsakScheduleBuilderLab />;
      return <AccountProceduresPage />;
    },
  },
  ch3: {
    num: 'Bab 3 dari 5',
    title: 'Audit 12 Industri, Jasa Lain KAP & Standar Big 4',
    goal: 'Kenali beda akun & pajak tiap industri (Logistik tanpa stok, Restoran PB1, Konstruksi PPh Final), jasa non-audit (AUP/FDD/KPPK), standar Big 4, dan panduan OCI.',
    defaultTab: 'industries',
    tabs: [
      { id: 'industries', label: '3.1 Panduan 12 Industri' },
      { id: 'services', label: '3.2 Jasa Lain (FDD/AUP/KPPK), Big 4 & OCI' },
    ],
    render: (t) => {
      if (t === 'services') return <OtherServicesBig4Page />;
      return <IndustryPlaybooksPage />;
    },
  },
  ch4: {
    num: 'Bab 4 dari 5',
    title: 'Laboratorium Simulasi Interaktif, Fraud & Negosiasi Klien',
    goal: 'Praktikkan langsung Vouching/Tracing, Materialitas, Rasio Fraud, Pajak Tangguhan, Pohon Opini, 15 Financial Shenanigans, dan skrip menghadapi klien defensif.',
    defaultTab: 'labs',
    tabs: [
      { id: 'labs', label: '4.1 CSV Benford, Game Detective & 5 Lab' },
      { id: 'forensics', label: '4.2 Fraud, Skandal & Roleplay CFO' },
    ],
    render: (t) => {
      if (t === 'forensics') return <ForensicsPage />;
      return <LabsHubPage />;
    },
  },
  ch5: {
    num: 'Bab 5 dari 5',
    title: 'Persiapan Ujian CPA, Indeks SA/PSAK 2024+ & Glosarium',
    goal: 'Uji kesiapanmu lewat kuis CPA & 3D Flashcards, cek referensi lengkap SA/SAK/Kieso IFRS, silabus Top-10 Universitas, dan glosarium 48+ istilah.',
    defaultTab: 'drills',
    tabs: [
      { id: 'drills', label: '5.1 Ujian CPA (30 Soal), TBS & Flashcards' },
      { id: 'standards', label: '5.2 Indeks SA, PSAK 2024+ & Kieso' },
      { id: 'syllabus', label: '5.3 Silabus Top-10 Univ & Roadmap' },
      { id: 'glossary', label: '5.4 Glosarium 48+ & YouTube/PDF' },
    ],
    render: (t) => {
      if (t === 'standards') return <StandardsPage />;
      if (t === 'syllabus') return <SyllabusPage />;
      if (t === 'glossary') return <GlossaryPage />;
      return <CpaDrillsPage />;
    },
  },
};

export default function ChapterHubPage({ chapterId }) {
  const { chapterSubTab, setChapterSubTab } = useApp();
  const cfg = CHAPTERS[chapterId] || CHAPTERS.ch1;
  const activeTab = chapterSubTab[chapterId] || cfg.defaultTab;

  const selectTab = (tabId) => {
    setChapterSubTab((prev) => ({ ...prev, [chapterId]: tabId }));
  };

  return (
    <div style={{ display: 'grid', gap: 24 }}>
      {/* Clean, Calm Chapter Header Banner */}
      <div className="chapter-banner">
        <div className="chapter-kicker">{cfg.num}</div>
        <h1 className="chapter-heading">{cfg.title}</h1>
        <p className="chapter-goal">{cfg.goal}</p>

        {/* Clean Underline Sub-Tabs */}
        <div className="chapter-tabs" role="tablist" aria-label={`Bagian ${cfg.title}`}>
          {cfg.tabs.map((t) => {
            const isActive = activeTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`chapter-tab ${isActive ? 'active' : ''}`}
                onClick={() => selectTab(t.id)}
              >
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Focused Sub-Page Content */}
      <div className="chapter-body">{cfg.render(activeTab)}</div>

      {/* Clear Guided Next/Prev Chapter Footer */}
      <ChapterNav currentId={chapterId} />
    </div>
  );
}
