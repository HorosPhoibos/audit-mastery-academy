import React from 'react';
import {
  Home,
  Compass,
  BookOpenCheck,
  Building2,
  FlaskConical,
  Award,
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
    label: 'Jalur Belajar Urut',
    items: [
      { id: 'dashboard', label: 'Beranda · Peta Belajar', icon: Home },
      { id: 'ch1', label: 'Bab 1 · Dasar & Kasus Nyata', icon: Compass, badge: 'Mulai' },
      { id: 'ch2', label: 'Bab 2 · Prosedur Akun & KKP', icon: BookOpenCheck, badge: '18 Akun' },
      { id: 'ch3', label: 'Bab 3 · Industri & Jasa Lain', icon: Building2, badge: '12 Ind.' },
      { id: 'ch4', label: 'Bab 4 · Lab Animasi & Fraud', icon: FlaskConical, badge: '5 Lab' },
      { id: 'ch5', label: 'Bab 5 · Siap CPA & Pustaka', icon: Award, badge: 'CPA' },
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
            <div className="brand-sub">Belajar Audit Langkah demi Langkah</div>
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
                    style={{ padding: '11px 12px', marginBottom: 4 }}
                  >
                    <Icon size={17} />
                    <span>{item.label}</span>
                    {item.badge && <span className="nav-badge">{item.badge}</span>}
                  </button>
                );
              })}
            </div>
          ))}

          <div
            style={{
              margin: '18px 8px 0',
              padding: '12px 13px',
              borderRadius: 'var(--radius-md)',
              background: 'var(--bg-elevated)',
              border: '1px solid var(--border-subtle)',
              fontSize: 12,
              lineHeight: 1.55,
              color: 'var(--text-secondary)',
            }}
          >
            <strong style={{ color: 'var(--text-primary)', display: 'block', marginBottom: 3 }}>
              Tips Membaca Nyaman:
            </strong>
            Ikuti urutan <strong>Bab 1 → Bab 5</strong>, atau arahkan kursor ke kode standar (misal <code>SA 210</code> / <code>PSAK 201</code>) untuk lihat artinya langsung!
          </div>
        </nav>

        <div className="sidebar-footer">
          <button
            type="button"
            className="progress-mini-card"
            onClick={() => setProgressOpen(true)}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 12, fontWeight: 700 }}>Progres Belajar Kamu</span>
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
