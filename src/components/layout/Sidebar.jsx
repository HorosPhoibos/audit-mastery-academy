import React from 'react';
import {
  LayoutDashboard,
  Sparkles,
  GitBranch,
  BookOpenCheck,
  Building2,
  Briefcase,
  FolderKanban,
  FlaskConical,
  Scale,
  Award,
  BookMarked,
  Compass,
  FileCheck2,
  ShieldAlert,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const TOTAL_TRACKABLE = 48;

export function getAuditorRank(count) {
  if (count >= 40) return 'Signing Partner CPA';
  if (count >= 28) return 'Audit Manager';
  if (count >= 16) return 'Senior In-Charge';
  if (count >= 6) return 'Experienced Associate';
  return 'TA Year-1';
}

export const NAV_GROUPS = [
  {
    label: 'Command',
    items: [
      { id: 'dashboard', label: 'Command Hub', icon: LayoutDashboard },
      { id: 'beginner', label: 'Mulai dari Nol (Pemula)', icon: Sparkles, badge: 'Kasus' },
      { id: 'lifecycle', label: 'Siklus Audit (A–F)', icon: GitBranch, badge: '5 Fase' },
      { id: 'syllabus', label: 'Silabus Top-10 & CPA', icon: Compass, badge: '8 Modul' },
    ],
  },
  {
    label: 'Field Playbook (KAP)',
    items: [
      { id: 'accounts', label: 'Prosedur per Akun', icon: BookOpenCheck, badge: '18 Area' },
      { id: 'industries', label: 'Audit per Industri', icon: Building2, badge: '12 Ind.' },
      { id: 'other-services', label: 'Jasa Lain, Big 4 & OCI', icon: Briefcase, badge: 'FDD/AUP' },
      { id: 'workpapers', label: 'KAP Workpaper Vault', icon: FolderKanban, badge: 'KKP' },
      { id: 'ta-guide', label: 'Survival Guide TA Yr-1', icon: FileCheck2, badge: 'Field' },
    ],
  },
  {
    label: 'Interactive Labs & Forensik',
    items: [
      { id: 'labs', label: 'Simulasi & Kalkulator', icon: FlaskConical, badge: '5 Labs' },
      { id: 'forensics', label: 'Forensik & Negosiasi', icon: ShieldAlert, badge: '15+CC' },
      { id: 'standards', label: 'Indeks SA & SAK 2024+', icon: Scale, badge: 'IAI/Kieso' },
    ],
  },
  {
    label: 'CPA & Glosarium',
    items: [
      { id: 'cpa-drills', label: 'Latihan CPA & Flashcards', icon: Award, badge: 'Quiz' },
      { id: 'glossary', label: 'Glosarium & Sumber', icon: BookMarked, badge: '48+' },
    ],
  },
];

export default function Sidebar() {
  const {
    activePage,
    navigate,
    masteredCount,
    setProgressOpen,
    mobileMenuOpen,
    setMobileMenuOpen,
  } = useApp();

  const pct = Math.min(100, Math.round((masteredCount / TOTAL_TRACKABLE) * 100));

  return (
    <>
      {mobileMenuOpen && (
        <div
          className="sidebar-backdrop"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      <aside className={`sidebar ${mobileMenuOpen ? 'mobile-open' : ''}`}>
        <div className="sidebar-brand">
          <div className="brand-mark">AM</div>
          <div style={{ minWidth: 0, flex: 1 }}>
            <div className="brand-title">AuditMastery</div>
            <div className="brand-sub">TA Year-1 → CPA & Partner</div>
          </div>
          {mobileMenuOpen && (
            <button
              type="button"
              className="icon-btn"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Tutup menu"
            >
              <X size={16} />
            </button>
          )}
        </div>

        <nav className="sidebar-nav" aria-label="Navigasi Utama">
          {NAV_GROUPS.map((group) => (
            <div key={group.label} className="nav-group">
              <div className="nav-group-label">{group.label}</div>
              {group.items.map((item) => {
                const Icon = item.icon;
                const active = activePage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`nav-item ${active ? 'active' : ''}`}
                    onClick={() => navigate(item.id)}
                  >
                    <Icon size={17} />
                    <span>{item.label}</span>
                    {item.badge && <span className="nav-badge">{item.badge}</span>}
                  </button>
                );
              })}
            </div>
          ))}
        </nav>

        <div className="sidebar-footer">
          <button
            type="button"
            className="progress-mini-card"
            onClick={() => setProgressOpen(true)}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 12, fontWeight: 700 }}>Audit Mastery Progress</span>
              <span className="num" style={{ fontSize: 12, fontWeight: 700, color: 'var(--accent-emerald-text)' }}>
                {masteredCount}/{TOTAL_TRACKABLE}
              </span>
            </div>
            <div className="progress-bar-track">
              <div className="progress-bar-fill" style={{ width: `${pct}%` }} />
            </div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 6, display: 'flex', justifyContent: 'space-between' }}>
              <span>Rank: <strong>{getAuditorRank(masteredCount)}</strong></span>
              <span>{pct}%</span>
            </div>
          </button>
        </div>
      </aside>
    </>
  );
}
