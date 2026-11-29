import React, { useState } from 'react';
import {
  AlertTriangle,
  MessageSquareWarning,
  CheckCircle2,
  FolderKanban,
  ShieldAlert,
  BookOpen,
} from 'lucide-react';
import { ACCOUNT_CATEGORIES, ACCOUNTS_PLAYBOOK } from '../data/accountsData';
import { SAMPLE_WORKPAPERS } from '../data/workpaperData';
import { useApp } from '../context/AppContext';
import DepthBlock from '../components/ui/DepthBlock';
import MasterySignOff from '../components/ui/MasterySignOff';

export default function AccountProceduresPage() {
  const { selectedAccountId, setSelectedAccountId, navigate } = useApp();
  const [catFilter, setCatFilter] = useState('Semua');

  const filteredAccounts =
    catFilter === 'Semua'
      ? ACCOUNTS_PLAYBOOK
      : ACCOUNTS_PLAYBOOK.filter((a) => a.category === catFilter);

  const account =
    ACCOUNTS_PLAYBOOK.find((a) => a.id === selectedAccountId) || ACCOUNTS_PLAYBOOK[0];

  const hasLiveWp = Boolean(SAMPLE_WORKPAPERS[account.kkpIndex]);

  return (
    <div style={{ display: 'grid', gap: 20 }}>
      <div className="page-header">
        <span className="eyebrow" style={{ color: 'var(--accent-cobalt)' }}>
          18 Field Playbooks · Disusun Signing Partner · 100% Selaras Indeks KKP KAP
        </span>
        <h1 className="page-title">Prosedur Audit Lengkap per Akun & Area Kritis</h1>
        <p className="page-lead">
          Pilih akun yang sedang kamu kerjakan hari ini. Gunakan <strong>Mode Ringkas (Field)</strong> untuk 5 langkah cepat di klien, atau aktifkan <strong>Mode Mendalam (CPA)</strong> untuk prosedur detail A–F, Red Flags Fraud, Review Notes klasik Partner, & contoh AJE/PAJE!
        </p>
      </div>

      {/* Category Filter Chips */}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {ACCOUNT_CATEGORIES.map((c) => (
          <button
            key={c}
            type="button"
            className={`chip ${catFilter === c ? 'active' : ''}`}
            onClick={() => setCatFilter(c)}
          >
            {c}
          </button>
        ))}
      </div>

      {/* 2-Column Playbook Layout */}
      <div
        style={{ display: 'grid', gridTemplateColumns: 'minmax(240px, 290px) minmax(0, 1fr)', gap: 18, alignItems: 'start' }}
        className="acc-grid-responsive"
      >
        {/* Account Selector List */}
        <div className="card" style={{ padding: 12, display: 'grid', gap: 5 }}>
          {filteredAccounts.map((a) => {
            const active = a.id === account.id;
            return (
              <button
                key={a.id}
                type="button"
                onClick={() => setSelectedAccountId(a.id)}
                style={{
                  textAlign: 'left',
                  padding: '10px 12px',
                  borderRadius: 'var(--radius-sm)',
                  border: `1px solid ${active ? 'var(--accent-cobalt)' : 'transparent'}`,
                  background: active ? 'var(--accent-cobalt-soft)' : 'transparent',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  color: active ? 'var(--accent-cobalt)' : 'var(--text-primary)',
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 11,
                    fontWeight: 800,
                    padding: '2px 6px',
                    borderRadius: 5,
                    background: active ? 'var(--accent-cobalt)' : 'var(--bg-surface)',
                    color: active ? '#FFFFFF' : 'var(--text-secondary)',
                    flexShrink: 0,
                  }}
                >
                  {a.kkpIndex}
                </span>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 700, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {a.name}
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{a.category}</div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Account Deep Playbook */}
        <div style={{ display: 'grid', gap: 16 }}>
          <div className="card" style={{ padding: 24 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 14, flexWrap: 'wrap', marginBottom: 14 }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 6 }}>
                  <span className="badge badge-cobalt" style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>
                    KKP {account.kkpIndex}
                  </span>
                  <span className="badge badge-crimson">{account.riskLevel}</span>
                  <span className="badge badge-neutral">{account.category}</span>
                </div>
                <h2 style={{ fontSize: 22, fontWeight: 800 }}>
                  {account.name}{' '}
                  <span style={{ fontWeight: 500, fontSize: 15, color: 'var(--text-muted)' }}>
                    ({account.english})
                  </span>
                </h2>
                <div style={{ fontSize: 12, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', marginTop: 6, display: 'grid', gap: 2 }}>
                  <span>📂 PBC: {account.pbcFolder}</span>
                  <span>🗂 Auditor: {account.auditorFolder}</span>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'flex-end' }}>
                <MasterySignOff itemId={`acc-${account.id}`} label={`Kuasai ${account.kkpIndex}`} />
                {hasLiveWp && (
                  <button
                    type="button"
                    className="btn btn-primary"
                    style={{ fontSize: 12, padding: '7px 12px' }}
                    onClick={() => navigate('workpapers', { workpaperId: account.kkpIndex })}
                  >
                    <FolderKanban size={14} /> Buka Live Lead Schedule {account.kkpIndex}
                  </button>
                )}
              </div>
            </div>

            {/* Assertions & Standards */}
            <div style={{ display: 'grid', gap: 8, padding: '12px 14px', borderRadius: 'var(--radius-sm)', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', marginBottom: 18 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                <span style={{ fontSize: 11.5, fontWeight: 800, color: 'var(--text-muted)', marginRight: 4 }}>ASERSI UTAMA:</span>
                {account.assertions.map((as) => (
                  <span key={as} className="badge badge-emerald">{as}</span>
                ))}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                <span style={{ fontSize: 11.5, fontWeight: 800, color: 'var(--text-muted)', marginRight: 4 }}>STANDAR:</span>
                {account.standards.map((st) => (
                  <span key={st} className="badge badge-neutral" style={{ fontFamily: 'var(--font-mono)' }}>{st}</span>
                ))}
              </div>
            </div>

            {/* QUICK FIELD MODE STEPS (Always Visible) */}
            <div style={{ marginBottom: 18 }}>
              <div style={{ fontSize: 12.5, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--accent-emerald-text)', marginBottom: 10 }}>
                ⚡ Mode Ringkas (Field Mode) — Langkah Eksekusi Cepat di Meja Klien
              </div>
              <div style={{ display: 'grid', gap: 8 }}>
                {account.quickSteps.map((step, idx) => (
                  <div
                    key={idx}
                    style={{
                      display: 'flex',
                      gap: 10,
                      padding: '10px 13px',
                      borderRadius: 'var(--radius-sm)',
                      background: 'var(--bg-surface)',
                      border: '1px solid var(--border-subtle)',
                      fontSize: 13.5,
                      lineHeight: 1.6,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontWeight: 800,
                        fontSize: 12,
                        width: 22,
                        height: 22,
                        borderRadius: '50%',
                        background: 'var(--accent-emerald-soft)',
                        color: 'var(--accent-emerald-text)',
                        display: 'grid',
                        placeItems: 'center',
                        flexShrink: 0,
                        marginTop: 1,
                      }}
                    >
                      {idx + 1}
                    </span>
                    <span>{step}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* DEEP MODE: PROCEDURES + RED FLAGS + REVIEW NOTES + AJEs */}
            <DepthBlock label={`Mode Mendalam (CPA & Signing Partner Deep Dive — Prosedur A–${account.deepProcedures[account.deepProcedures.length - 1]?.code || 'F'}, Fraud Radar, Review Notes & AJE)`}>
              <div style={{ display: 'grid', gap: 16 }}>
                {/* A-F Procedures */}
                <div>
                  <div style={{ fontSize: 12.5, fontWeight: 800, color: 'var(--accent-cobalt)', marginBottom: 10, display: 'flex', alignItems: 'center', gap: 6 }}>
                    <BookOpen size={15} /> Prosedur Substantif Mendalam (Langkah A–{account.deepProcedures[account.deepProcedures.length - 1]?.code || 'F'})
                  </div>
                  <div style={{ display: 'grid', gap: 10 }}>
                    {account.deepProcedures.map((proc) => (
                      <div
                        key={proc.code}
                        style={{
                          padding: '12px 14px',
                          borderRadius: 'var(--radius-sm)',
                          background: 'var(--bg-elevated)',
                          border: '1px solid var(--border-subtle)',
                        }}
                      >
                        <div style={{ fontWeight: 800, fontSize: 14, marginBottom: 5, display: 'flex', alignItems: 'center', gap: 8 }}>
                          <span className="badge badge-cobalt" style={{ fontFamily: 'var(--font-mono)' }}>{proc.code}</span>
                          {proc.title}
                        </div>
                        <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.65 }}>
                          {proc.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Partner Red Flags & Classic Review Notes */}
                <div className="grid-2" style={{ gap: 14 }}>
                  <div className="callout callout-crimson">
                    <div style={{ fontWeight: 800, fontSize: 13.5, display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
                      <ShieldAlert size={16} /> Fraud Radar & Partner Red Flags
                    </div>
                    <ul style={{ paddingLeft: 18, margin: 0, display: 'grid', gap: 6, fontSize: 12.5, lineHeight: 1.55 }}>
                      {account.redFlags.map((rf, i) => (
                        <li key={i}>{rf}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="callout callout-gold">
                    <div style={{ fontWeight: 800, fontSize: 13.5, display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
                      <MessageSquareWarning size={16} /> Review Notes Klasik Junior (Hindari!)
                    </div>
                    <ul style={{ paddingLeft: 18, margin: 0, display: 'grid', gap: 6, fontSize: 12.5, lineHeight: 1.55 }}>
                      {account.reviewNotes.map((rn, i) => (
                        <li key={i}>{rn}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Concrete AJE Examples */}
                {account.ajeExamples && account.ajeExamples.length > 0 && (
                  <div>
                    <div style={{ fontSize: 12.5, fontWeight: 800, color: 'var(--text-primary)', marginBottom: 8 }}>
                      Contoh Jurnal Penyesuaian (AJE / RJE — Masuk ke D15.B):
                    </div>
                    <div style={{ display: 'grid', gap: 10 }}>
                      {account.ajeExamples.map((aje, idx) => (
                        <div key={idx} className="journal-box">
                          <div style={{ fontSize: 11.5, fontWeight: 800, color: 'var(--accent-cobalt)', marginBottom: 6 }}>
                            {aje.title}
                          </div>
                          {aje.lines.map((ln, i) => (
                            <div
                              key={i}
                              className="journal-line"
                              style={{ paddingLeft: ln.side === 'Cr' ? 18 : 0 }}
                            >
                              <span className={ln.side === 'Dr' ? 'journal-dr' : 'journal-cr'}>
                                {ln.side}. {ln.account}
                              </span>
                              <span className="num">Rp{ln.amount}</span>
                            </div>
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </DepthBlock>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .acc-grid-responsive {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
