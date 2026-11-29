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
  const { selectedAccountId, setSelectedAccountId, navigate, isDeep } = useApp();
  const [catFilter, setCatFilter] = useState('Semua');
  const [detailTab, setDetailTab] = useState('steps');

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

            {/* Clean 3-Tab Switcher inside Account Card so it NEVER feels like a dense wall of text */}
            <div className="chapter-tabs" style={{ marginBottom: 18, borderBottom: '1px solid var(--border-subtle)' }}>
              <button
                type="button"
                className={`chapter-tab ${detailTab === 'steps' ? 'active' : ''}`}
                onClick={() => setDetailTab('steps')}
              >
                1. Langkah Kerja ({isDeep ? 'Ringkas + Detail' : 'Ringkas'})
              </button>
              <button
                type="button"
                className={`chapter-tab ${detailTab === 'risks' ? 'active' : ''}`}
                onClick={() => setDetailTab('risks')}
              >
                2. Fraud & Review Notes ({account.redFlags.length + account.reviewNotes.length})
              </button>
              <button
                type="button"
                className={`chapter-tab ${detailTab === 'aje' ? 'active' : ''}`}
                onClick={() => setDetailTab('aje')}
              >
                3. Contoh Jurnal AJE ({account.ajeExamples?.length || 0})
              </button>
            </div>

            {detailTab === 'steps' && (
              <div style={{ display: 'grid', gap: 18 }}>
                <div>
                  <div style={{ fontSize: 13.5, fontWeight: 800, color: 'var(--accent-emerald-text)', marginBottom: 10 }}>
                    ⚡ 5 Langkah Inti di Lapangan (Baca Ini Dulu!)
                  </div>
                  <div style={{ display: 'grid', gap: 10 }}>
                    {account.quickSteps.map((step, idx) => (
                      <div
                        key={idx}
                        style={{
                          display: 'flex',
                          gap: 12,
                          padding: '13px 16px',
                          borderRadius: 'var(--radius-sm)',
                          background: 'var(--bg-surface)',
                          border: '1px solid var(--border-subtle)',
                          fontSize: 14.5,
                          lineHeight: 1.72,
                        }}
                      >
                        <span
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontWeight: 800,
                            fontSize: 12,
                            width: 24,
                            height: 24,
                            borderRadius: '50%',
                            background: 'var(--accent-emerald-soft)',
                            color: 'var(--accent-emerald-text)',
                            display: 'grid',
                            placeItems: 'center',
                            flexShrink: 0,
                            marginTop: 2,
                          }}
                        >
                          {idx + 1}
                        </span>
                        <span>{step}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <DepthBlock label={`Detail Mendalam Prosedur A–${account.deepProcedures[account.deepProcedures.length - 1]?.code || 'F'} (Mode CPA)`}>
                  <div style={{ display: 'grid', gap: 12 }}>
                    {account.deepProcedures.map((proc) => (
                      <div
                        key={proc.code}
                        style={{
                          padding: '15px 17px',
                          borderRadius: 'var(--radius-sm)',
                          background: 'var(--bg-elevated)',
                          border: '1px solid var(--border-subtle)',
                        }}
                      >
                        <div style={{ fontWeight: 800, fontSize: 15, marginBottom: 6, display: 'flex', alignItems: 'center', gap: 8 }}>
                          <span className="badge badge-cobalt" style={{ fontFamily: 'var(--font-mono)' }}>{proc.code}</span>
                          {proc.title}
                        </div>
                        <p style={{ fontSize: 14.2, color: 'var(--text-secondary)', lineHeight: 1.74 }}>
                          {proc.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </DepthBlock>
              </div>
            )}

            {detailTab === 'risks' && (
              <div style={{ display: 'grid', gap: 16 }}>
                <div className="callout callout-crimson">
                  <div style={{ fontWeight: 800, fontSize: 14.5, display: 'flex', alignItems: 'center', gap: 7, marginBottom: 10 }}>
                    <ShieldAlert size={17} /> Fraud Radar & Red Flags (Waspadai Ini di Klien!)
                  </div>
                  <ul style={{ paddingLeft: 20, margin: 0, display: 'grid', gap: 8, fontSize: 14, lineHeight: 1.7 }}>
                    {account.redFlags.map((rf, i) => (
                      <li key={i}>{rf}</li>
                    ))}
                  </ul>
                </div>

                <div className="callout callout-gold">
                  <div style={{ fontWeight: 800, fontSize: 14.5, display: 'flex', alignItems: 'center', gap: 7, marginBottom: 10 }}>
                    <MessageSquareWarning size={17} /> Kesalahan / Review Notes Klasik Junior (Hindari!)
                  </div>
                  <ul style={{ paddingLeft: 20, margin: 0, display: 'grid', gap: 8, fontSize: 14, lineHeight: 1.7 }}>
                    {account.reviewNotes.map((rn, i) => (
                      <li key={i}>{rn}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {detailTab === 'aje' && (
              <div style={{ display: 'grid', gap: 12 }}>
                {account.ajeExamples && account.ajeExamples.length > 0 ? (
                  account.ajeExamples.map((aje, idx) => (
                    <div key={idx} className="journal-box" style={{ padding: '16px 18px' }}>
                      <div style={{ fontSize: 13, fontWeight: 800, color: 'var(--accent-cobalt)', marginBottom: 8 }}>
                        {aje.title}
                      </div>
                      {aje.lines.map((ln, i) => (
                        <div
                          key={i}
                          className="journal-line"
                          style={{ paddingLeft: ln.side === 'Cr' ? 20 : 0, fontSize: 13.5 }}
                        >
                          <span className={ln.side === 'Dr' ? 'journal-dr' : 'journal-cr'}>
                            {ln.side}. {ln.account}
                          </span>
                          <span className="num">Rp{ln.amount}</span>
                        </div>
                      ))}
                    </div>
                  ))
                ) : (
                  <p style={{ color: 'var(--text-muted)' }}>Tidak ada contoh AJE khusus pada akun ini.</p>
                )}
              </div>
            )}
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
