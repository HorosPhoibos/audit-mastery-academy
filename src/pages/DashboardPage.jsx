import React from 'react';
import {
  Zap,
  GraduationCap,
  Search,
  ArrowRight,
  BookOpenCheck,
  FolderKanban,
  ShieldAlert,
  Award,
  FileCheck2,
  FlaskConical,
  Scale,
  CheckCircle2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ACCOUNTS_PLAYBOOK } from '../data/accountsData';
import { ROADMAP_30_60_90 } from '../data/syllabusData';
import AuditLifecycleFlow from '../components/labs/AuditLifecycleFlow';
import GlossaryTerm from '../components/ui/GlossaryTerm';
import { TOTAL_TRACKABLE } from '../components/layout/Sidebar';

export default function DashboardPage() {
  const { depth, setDepth, navigate, setSearchOpen, masteredCount, quizBest } = useApp();

  const shortcuts = [
    {
      title: 'Baru Terima Trial Balance?',
      sub: '5 TB Sanity Checks + Copyable Email PBC + Kode Warna Excel',
      badge: 'Day-1 TA',
      icon: FileCheck2,
      color: 'emerald',
      onClick: () => navigate('ta-guide'),
    },
    {
      title: 'Mau Audit Pinjaman Bank (D1.Q)?',
      sub: 'Konfirmasi Bank, Covenant Breach PSAK 201 Par. 74–75, EIR & Accrued Interest',
      badge: 'D1.Q Playbook',
      icon: BookOpenCheck,
      color: 'cobalt',
      onClick: () => navigate('accounts', { accountId: 'pinjaman-bank' }),
    },
    {
      title: 'Buka KAP Workpaper Vault',
      sub: 'Format Folder Nyata A–F + 5 Lead Schedules dengan Toggle AJE & Tickmark',
      badge: 'KKP Live',
      icon: FolderKanban,
      color: 'gold',
      onClick: () => navigate('workpapers', { workpaperId: 'D1.Q' }),
    },
    {
      title: 'Radar Fraud & Skrip Klien Marah',
      sub: 'Financial Shenanigans, Skandal Lessambo & Crucial Conversations',
      badge: 'Forensik+CC',
      icon: ShieldAlert,
      color: 'crimson',
      onClick: () => navigate('forensics'),
    },
  ];

  const pct = Math.min(100, Math.round((masteredCount / TOTAL_TRACKABLE) * 100));

  return (
    <div style={{ display: 'grid', gap: 22 }}>
      {/* Hero Command Header */}
      <div
        className="card"
        style={{
          padding: '28px 28px 24px',
          background:
            'linear-gradient(135deg, var(--bg-elevated) 0%, var(--bg-surface) 100%)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 20, flexWrap: 'wrap' }}>
          <div style={{ maxWidth: 680 }}>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 10 }}>
              <span className="badge badge-cobalt">SPAP / SA IAPI & ISA</span>
              <span className="badge badge-emerald">SAK Online IAI (PSAK 2024+)</span>
              <span className="badge badge-gold">Top-10 Univ + CPA Ready</span>
            </div>
            <h1 className="page-title" style={{ marginBottom: 8 }}>
              AuditMastery Academy — Buku Pegangan Harian Technical Assistant hingga Signing Partner
            </h1>
            <p style={{ fontSize: 14.5, color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: 16 }}>
              Semua yang kamu butuhkan di meja kerja KAP setiap hari: dari panduan langkah-demi-langkah 18 akun KKP (
              <code>D1.D</code> s.d. <code>D7.TP</code>), cara menguji <GlossaryTerm id="vouching">Vouching</GlossaryTerm> vs{' '}
              <GlossaryTerm id="tracing">Tracing</GlossaryTerm>, menghitung <GlossaryTerm id="overall-materiality">Materialitas</GlossaryTerm>,
              mendeteksi <em>Financial Shenanigans</em>, hingga latihan CPA Indonesia & US CPA!
            </p>

            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn btn-primary"
                style={{ background: 'var(--accent-emerald)' }}
                onClick={() => navigate('beginner')}
              >
                <Zap size={16} /> Mulai dari Nol · Kasus Nyata + Animasi
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => navigate('accounts', { accountId: 'kas-bank' })}
              >
                <BookOpenCheck size={16} /> Prosedur 18 Akun (D1.D–D7.TP)
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => navigate('industries')}
              >
                <Award size={16} /> 12 Industri (Logistik, F&B, Bank...)
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => navigate('labs')}
              >
                <FlaskConical size={16} /> 5 Simulator Interaktif
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setSearchOpen(true)}
              >
                <Search size={15} /> Cari Cepat (⌘K)
              </button>
            </div>
          </div>

          {/* Live Telemetry Box */}
          <div
            style={{
              minWidth: 230,
              flex: '0 0 auto',
              padding: 16,
              borderRadius: 'var(--radius-md)',
              background: 'var(--bg-elevated)',
              border: '1px solid var(--border-subtle)',
              display: 'grid',
              gap: 10,
            }}
          >
            <div style={{ fontSize: 11.5, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-muted)' }}>
              Mode Belajar Aktif
            </div>
            <div style={{ display: 'flex', gap: 6 }}>
              <button
                type="button"
                className={`chip ${depth === 'quick' ? 'active' : ''}`}
                style={{ flex: 1, fontSize: 12 }}
                onClick={() => setDepth('quick')}
              >
                <Zap size={12} style={{ marginRight: 4, verticalAlign: -1 }} /> Ringkas
              </button>
              <button
                type="button"
                className={`chip ${depth === 'deep' ? 'active' : ''}`}
                style={{ flex: 1, fontSize: 12 }}
                onClick={() => setDepth('deep')}
              >
                <GraduationCap size={12} style={{ marginRight: 4, verticalAlign: -1 }} /> Mendalam
              </button>
            </div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
              {depth === 'quick'
                ? 'Ringkas (Field Mode): Fokus langkah cepat untuk eksekusi KKP harian di lapangan.'
                : 'Mendalam (CPA Mode): Buka penuh teori SA/PSAK, Red Flags, Review Notes, AJE & jebakan ujian!'}
            </div>
            <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: 10, display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
              <span>Sign-Off: <strong className="num">{masteredCount}/{TOTAL_TRACKABLE} ({pct}%)</strong></span>
              <span>CPA Quiz: <strong className="num">{quizBest}/12</strong></span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Field Shortcuts */}
      <div className="grid-4">
        {shortcuts.map((s) => {
          const Icon = s.icon;
          return (
            <button
              key={s.title}
              type="button"
              onClick={s.onClick}
              className="card"
              style={{
                padding: 18,
                textAlign: 'left',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
                transition: 'transform 160ms ease, border-color 160ms ease',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: 9,
                    background: `var(--accent-${s.color}-soft)`,
                    color: s.color === 'cobalt' ? 'var(--accent-cobalt)' : `var(--accent-${s.color}-text)`,
                    display: 'grid',
                    placeItems: 'center',
                  }}
                >
                  <Icon size={18} />
                </div>
                <span className={`badge badge-${s.color}`}>{s.badge}</span>
              </div>
              <div style={{ fontSize: 14.5, fontWeight: 800, color: 'var(--text-primary)' }}>{s.title}</div>
              <div style={{ fontSize: 12.5, color: 'var(--text-secondary)', lineHeight: 1.5, flex: 1 }}>{s.sub}</div>
              <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--accent-cobalt)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                Buka Sekarang <ArrowRight size={13} />
              </div>
            </button>
          );
        })}
      </div>

      {/* Embedded Animated 5-Phase Audit Lifecycle */}
      <AuditLifecycleFlow compact />

      {/* Quick Account Index Matrix */}
      <div className="card" style={{ padding: 22 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 14 }}>
          <div>
            <span className="eyebrow" style={{ color: 'var(--accent-emerald-text)' }}>
              Akses Instan 18 Area KKP (Termasuk Investasi, Goodwill, Konsolidasi & Transfer Pricing)
            </span>
            <h3 style={{ fontSize: 18, fontWeight: 800, marginTop: 2 }}>
              Mau Audit Akun Apa Hari Ini? Klik Langsung Indeks KKP-nya!
            </h3>
          </div>
          <button type="button" className="btn btn-secondary" onClick={() => navigate('accounts')}>
            Lihat Semua 18 Playbook <ArrowRight size={14} />
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(210px, 1fr))', gap: 10 }}>
          {ACCOUNTS_PLAYBOOK.map((acc) => (
            <button
              key={acc.id}
              type="button"
              onClick={() => navigate('accounts', { accountId: acc.id })}
              style={{
                textAlign: 'left',
                padding: '11px 13px',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--border-subtle)',
                background: 'var(--bg-surface)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                color: 'var(--text-primary)',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 11.5,
                  fontWeight: 800,
                  padding: '3px 7px',
                  borderRadius: 6,
                  background: 'var(--accent-cobalt-soft)',
                  color: 'var(--accent-cobalt)',
                  flexShrink: 0,
                }}
              >
                {acc.kkpIndex}
              </span>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 700, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {acc.name}
                </div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{acc.standards[0]} · {acc.standards[1] || acc.category}</div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* 30-60-90 Day Roadmap Preview */}
      <div className="grid-3">
        {ROADMAP_30_60_90.map((r) => (
          <div key={r.phase} className="card" style={{ padding: 18 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <span className={`badge badge-${r.color}`}>{r.phase}</span>
              <Scale size={14} style={{ color: 'var(--text-muted)' }} />
            </div>
            <h4 style={{ fontSize: 15.5, fontWeight: 800, marginBottom: 10 }}>{r.title}</h4>
            <div style={{ display: 'grid', gap: 7 }}>
              {r.goals.map((g, i) => (
                <div key={i} style={{ display: 'flex', gap: 7, fontSize: 12.5, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  <CheckCircle2 size={14} style={{ color: 'var(--accent-emerald)', flexShrink: 0, marginTop: 2 }} />
                  <span>{g}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
