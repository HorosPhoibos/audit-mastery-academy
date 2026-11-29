import React, { useState } from 'react';
import {
  Building2,
  Ban,
  CheckCircle2,
  ShieldAlert,
  Scale,
  Sparkles,
  BookOpenCheck,
} from 'lucide-react';
import { INDUSTRY_CATEGORIES, INDUSTRY_PLAYBOOKS } from '../data/industryData';
import MasterySignOff from '../components/ui/MasterySignOff';
import { useApp } from '../context/AppContext';

export default function IndustryPlaybooksPage() {
  const { navigate } = useApp();
  const [cat, setCat] = useState('Semua');
  const [selectedId, setSelectedId] = useState('logistik');

  const filtered =
    cat === 'Semua'
      ? INDUSTRY_PLAYBOOKS
      : INDUSTRY_PLAYBOOKS.filter((i) => i.category === cat);

  const ind = INDUSTRY_PLAYBOOKS.find((i) => i.id === selectedId) || INDUSTRY_PLAYBOOKS[0];

  return (
    <div style={{ display: 'grid', gap: 20 }}>
      <div className="page-header">
        <span className="eyebrow" style={{ color: 'var(--accent-cobalt)' }}>
          12 Industri Utama Indonesia · Apa yang ADA, Apa yang TIDAK ADA, Pajak Khusus & Fraud Industri
        </span>
        <h1 className="page-title">Panduan Audit Spesifik per Industri (Logistik, Restoran, Konstruksi, SaaS s.d. Bank)</h1>
        <p className="page-lead">
          Setiap industri klien di KAP punya struktur akun, pajak, dan jebakan berbeda! Contoh: <strong>Logistik & Jasa</strong> tidak punya Persediaan Barang Dagang; <strong>Restoran</strong> pakai PB1 10% (bukan PPN); <strong>Konstruksi</strong> pakai PPh Final Pasal 4(2) (bukan PPh Badan 22%). Pilih industri klienmu di bawah sebelum menyusun KKP!
        </p>
      </div>

      {/* Category Filter */}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {INDUSTRY_CATEGORIES.map((c) => (
          <button
            key={c}
            type="button"
            className={`chip ${cat === c ? 'active' : ''}`}
            onClick={() => {
              setCat(c);
              const first =
                c === 'Semua'
                  ? INDUSTRY_PLAYBOOKS[0]
                  : INDUSTRY_PLAYBOOKS.find((x) => x.category === c);
              if (first) setSelectedId(first.id);
            }}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Split Selector + Playbook Detail */}
      <div
        style={{ display: 'grid', gridTemplateColumns: 'minmax(245px, 295px) minmax(0, 1fr)', gap: 18, alignItems: 'start' }}
        className="ind-grid-responsive"
      >
        {/* Left List */}
        <div className="card" style={{ padding: 12, display: 'grid', gap: 6 }}>
          {filtered.map((item) => {
            const active = item.id === ind.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                style={{
                  textAlign: 'left',
                  padding: '10px 12px',
                  borderRadius: 'var(--radius-sm)',
                  border: `1px solid ${active ? 'var(--accent-cobalt)' : 'transparent'}`,
                  background: active ? 'var(--accent-cobalt-soft)' : 'transparent',
                  cursor: 'pointer',
                  color: active ? 'var(--accent-cobalt)' : 'var(--text-primary)',
                  display: 'grid',
                  gap: 3,
                }}
              >
                <div style={{ fontSize: 13, fontWeight: 800, lineHeight: 1.3 }}>{item.name}</div>
                <div style={{ display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap' }}>
                  <span className="badge badge-neutral" style={{ fontSize: 10 }}>{item.badge}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Detail Card */}
        <div className="card" style={{ padding: 24, display: 'grid', gap: 18 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, flexWrap: 'wrap' }}>
            <div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 6 }}>
                <span className="badge badge-cobalt">{ind.category}</span>
                <span className="badge badge-gold">{ind.badge}</span>
              </div>
              <h2 style={{ fontSize: 22, fontWeight: 800, display: 'flex', alignItems: 'center', gap: 8 }}>
                <Building2 size={21} style={{ color: 'var(--accent-cobalt)', flexShrink: 0 }} />
                {ind.name}
              </h2>
            </div>
            <MasterySignOff itemId={`ind-${ind.id}`} label="Kuasai Industri Ini" />
          </div>

          {/* CALLOUT: AKUN YANG TIDAK ADA / TIDAK RELEVAN */}
          <div className="callout callout-gold">
            <div style={{ fontWeight: 800, fontSize: 13.5, display: 'flex', alignItems: 'center', gap: 7, marginBottom: 6 }}>
              <Ban size={16} /> Akun / Perlakuan yang TIDAK ADA atau Berbeda Total di Industri Ini:
            </div>
            <ul style={{ paddingLeft: 18, margin: 0, display: 'grid', gap: 5, fontSize: 13, lineHeight: 1.55 }}>
              {ind.notApplicableAccounts.map((na, i) => (
                <li key={i}>{na}</li>
              ))}
            </ul>
          </div>

          {/* Special Standards & Taxes */}
          <div style={{ display: 'flex', gap: 7, flexWrap: 'wrap', alignItems: 'center' }}>
            <span style={{ fontSize: 11.5, fontWeight: 800, color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              <Scale size={13} /> PSAK & PAJAK KHUSUS:
            </span>
            {ind.specialStandards.map((st) => (
              <span key={st} className="badge badge-cobalt" style={{ fontFamily: 'var(--font-mono)' }}>{st}</span>
            ))}
          </div>

          {/* Critical Accounts + Fraud Radar */}
          <div className="grid-2" style={{ gap: 14 }}>
            <div style={{ padding: 15, borderRadius: 'var(--radius-sm)', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)' }}>
              <div style={{ fontWeight: 800, fontSize: 13.5, color: 'var(--accent-cobalt)', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                <Sparkles size={15} /> Akun & Indeks KKP Paling Kritis
              </div>
              <div style={{ display: 'grid', gap: 7 }}>
                {ind.criticalAccounts.map((ca, i) => (
                  <div key={i} style={{ display: 'flex', gap: 7, fontSize: 12.5, lineHeight: 1.5 }}>
                    <CheckCircle2 size={14} style={{ color: 'var(--accent-emerald)', flexShrink: 0, marginTop: 2 }} />
                    <span>{ca}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="callout callout-crimson">
              <div style={{ fontWeight: 800, fontSize: 13.5, marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                <ShieldAlert size={15} /> Top Fraud & Risiko Khas Industri
              </div>
              <ul style={{ paddingLeft: 18, margin: 0, display: 'grid', gap: 6, fontSize: 12.5, lineHeight: 1.55 }}>
                {ind.topRisks.map((r, i) => (
                  <li key={i}>{r}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Field Procedures */}
          <div>
            <div style={{ fontSize: 13, fontWeight: 800, color: 'var(--accent-emerald-text)', marginBottom: 10 }}>
              ✅ Prosedur Audit Wajib Technical Assistant di Industri {ind.name}
            </div>
            <div style={{ display: 'grid', gap: 8 }}>
              {ind.fieldProcedures.map((fp, i) => (
                <div
                  key={i}
                  style={{
                    display: 'flex',
                    gap: 10,
                    padding: '10px 13px',
                    borderRadius: 'var(--radius-sm)',
                    background: 'var(--bg-surface)',
                    border: '1px solid var(--border-subtle)',
                    fontSize: 13,
                    lineHeight: 1.6,
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontWeight: 800,
                      fontSize: 11.5,
                      width: 22,
                      height: 22,
                      borderRadius: '50%',
                      background: 'var(--accent-emerald-soft)',
                      color: 'var(--accent-emerald-text)',
                      display: 'grid',
                      placeItems: 'center',
                      flexShrink: 0,
                    }}
                  >
                    {i + 1}
                  </span>
                  <span>{fp}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Industry AJE Example */}
          {ind.ajeExample && (
            <div className="journal-box">
              <div style={{ fontSize: 11.5, fontWeight: 800, color: 'var(--accent-cobalt)', marginBottom: 6 }}>
                {ind.ajeExample.title}
              </div>
              {ind.ajeExample.lines.map((ln, idx) => (
                <div key={idx} className="journal-line" style={{ paddingLeft: ln.side === 'Cr' ? 18 : 0 }}>
                  <span className={ln.side === 'Dr' ? 'journal-dr' : 'journal-cr'}>
                    {ln.side}. {ln.account}
                  </span>
                  <span className="num">Rp{ln.amount}</span>
                </div>
              ))}
            </div>
          )}

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-primary" onClick={() => navigate('accounts')}>
              <BookOpenCheck size={15} /> Buka Prosedur Detail per Akun (18 Area)
            </button>
            <button type="button" className="btn btn-secondary" onClick={() => navigate('labs')}>
              Uji Ekualisasi Pajak & Rasio di Labs →
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .ind-grid-responsive {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
