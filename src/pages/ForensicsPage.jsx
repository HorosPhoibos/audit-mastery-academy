import React, { useState } from 'react';
import {
  ShieldAlert,
  Flame,
  Gavel,
  MessageCircle,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  SearchCode,
} from 'lucide-react';
import {
  FINANCIAL_SHENANIGANS,
  AUDIT_SCANDALS_LESSAMBO,
  LEGAL_LIABILITY_LESSAMBO,
  FORENSIC_INVESTIGATION_KIT,
  CRUCIAL_CONVERSATIONS_AUDIT,
} from '../data/forensicsData';
import MasterySignOff from '../components/ui/MasterySignOff';
import CrucialRoleplayLab from '../components/labs/CrucialRoleplayLab';

const TABS = [
  { id: 'roleplay', label: '★ Roleplay: Hadapi CFO Marah!', icon: MessageCircle, masteryId: 'forensic-crucial' },
  { id: 'shenanigans', label: '1. Financial Shenanigans (Schilit)', icon: Flame, masteryId: 'forensic-shenanigans' },
  { id: 'scandals', label: '2. Skandal & Forensic Kit (Lessambo)', icon: SearchCode, masteryId: 'forensic-scandals' },
  { id: 'legal', label: '3. Legal Liability & Defense', icon: Gavel, masteryId: 'forensic-legal' },
  { id: 'crucial', label: '4. 5 Skrip Crucial Conversations', icon: MessageCircle, masteryId: 'forensic-crucial' },
];

export default function ForensicsPage() {
  const [tab, setTab] = useState('roleplay');
  const [scriptIdx, setScriptIdx] = useState(0);

  const activeTabObj = TABS.find((t) => t.id === tab) || TABS[0];
  const activeScript = CRUCIAL_CONVERSATIONS_AUDIT.scripts[scriptIdx];

  return (
    <div style={{ display: 'grid', gap: 20 }}>
      <div className="page-header">
        <span className="eyebrow" style={{ color: 'var(--accent-crimson-text)' }}>
          Power Vault · Howard Schilit + Felix I. Lessambo + Patterson et al. (Crucial Conversations)
        </span>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, flexWrap: 'wrap' }}>
          <div>
            <h1 className="page-title">Forensik, Financial Shenanigans, Hukum Auditor & Negosiasi Klien</h1>
            <p className="page-lead">
              Senjata rahasia auditor kelas dunia: kenali 15 trik manipulasi laporan keuangan (4th Ed. lengkap: EM 1–7, CF 1–3, KM 1–2, AA 1–3), pelajari mengapa auditor jatuh di skandal Enron/WorldCom/Taylor Bean, lindungi dirimu secara hukum, dan kuasai skrip komunikasi saat klien marah menolak AJE!
            </p>
          </div>
          <MasterySignOff itemId={activeTabObj.masteryId} label="Kuasai Pilar Ini" />
        </div>
      </div>

      {/* 4 Tab Selector */}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {TABS.map((t) => {
          const Icon = t.icon;
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              className={`btn ${active ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setTab(t.id)}
            >
              <Icon size={15} /> {t.label}
            </button>
          );
        })}
      </div>

      {/* TAB 0: INTERACTIVE ROLEPLAY GAME */}
      {tab === 'roleplay' && <CrucialRoleplayLab />}

      {/* TAB 1: FINANCIAL SHENANIGANS */}
      {tab === 'shenanigans' && (
        <div style={{ display: 'grid', gap: 18 }}>
          <div className="card" style={{ padding: 22 }}>
            <span className="eyebrow" style={{ color: 'var(--accent-crimson-text)' }}>
              Howard Schilit · 7 Earnings Manipulation Shenanigans (EM-1 s.d. EM-7)
            </span>
            <h2 style={{ fontSize: 18, fontWeight: 800, marginTop: 4, marginBottom: 14 }}>
              7 Trik Klasik Memoles Laba & Indeks KKP Penangkapnya
            </h2>
            <div style={{ display: 'grid', gap: 12 }}>
              {FINANCIAL_SHENANIGANS.earnings.map((s) => (
                <div
                  key={s.code}
                  style={{
                    padding: 15,
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--border-subtle)',
                    background: 'var(--bg-surface)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 6 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span className="badge badge-crimson" style={{ fontFamily: 'var(--font-mono)' }}>{s.code}</span>
                      <strong style={{ fontSize: 14.5 }}>{s.title}</strong>
                    </div>
                    <span className="badge badge-neutral">{s.classicCase}</span>
                  </div>
                  <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{s.gimmick}</p>
                  <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--accent-emerald-text)' }}>
                    🎯 Ditangkap oleh KKP: {s.caughtBy}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card" style={{ padding: 22 }}>
            <span className="eyebrow" style={{ color: 'var(--accent-gold-text)' }}>
              Howard Schilit (4th Ed.) · 3 Cash Flow Shenanigans (CF-1 s.d. CF-3)
            </span>
            <h2 style={{ fontSize: 18, fontWeight: 800, marginTop: 4, marginBottom: 14 }}>
              3 Trik Mempercantik Arus Kas Operasi (OCF)
            </h2>
            <div className="grid-3" style={{ gap: 12 }}>
              {FINANCIAL_SHENANIGANS.cashFlow.map((cf) => (
                <div
                  key={cf.code}
                  style={{
                    padding: 15,
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--border-subtle)',
                    background: 'var(--bg-surface)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                    <span className="badge badge-gold" style={{ fontFamily: 'var(--font-mono)' }}>{cf.code}</span>
                    <strong style={{ fontSize: 14 }}>{cf.title}</strong>
                  </div>
                  <p style={{ fontSize: 12.5, color: 'var(--text-secondary)', lineHeight: 1.55, marginBottom: 8 }}>{cf.gimmick}</p>
                  <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--accent-cobalt)' }}>
                    🎯 Deteksi KKP: {cf.caughtBy}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid-2" style={{ gap: 16 }}>
            <div className="card" style={{ padding: 20 }}>
              <span className="eyebrow" style={{ color: 'var(--accent-cobalt)' }}>
                Part Four (4th Ed.) · Key Metric Shenanigans (KM-1 & KM-2)
              </span>
              <h3 style={{ fontSize: 16.5, fontWeight: 800, marginTop: 4, marginBottom: 12 }}>
                2 Trik Memanipulasi Metrik Kinerja & Neraca
              </h3>
              <div style={{ display: 'grid', gap: 10 }}>
                {FINANCIAL_SHENANIGANS.keyMetrics.map((km) => (
                  <div key={km.code} style={{ padding: 13, borderRadius: 'var(--radius-sm)', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 5 }}>
                      <span className="badge badge-cobalt" style={{ fontFamily: 'var(--font-mono)' }}>{km.code}</span>
                      <strong style={{ fontSize: 13.5 }}>{km.title}</strong>
                    </div>
                    <p style={{ fontSize: 12.5, color: 'var(--text-secondary)', lineHeight: 1.55, marginBottom: 6 }}>{km.gimmick}</p>
                    <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--accent-emerald-text)' }}>🎯 {km.caughtBy}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card" style={{ padding: 20 }}>
              <span className="eyebrow" style={{ color: 'var(--accent-emerald-text)' }}>
                Part Five (4th Ed.) · Acquisition Accounting Shenanigans (AA-1 s.d. AA-3)
              </span>
              <h3 style={{ fontSize: 16.5, fontWeight: 800, marginTop: 4, marginBottom: 12 }}>
                3 Trik Akuntansi Akuisisi & Konsolidasi (PSAK 103)
              </h3>
              <div style={{ display: 'grid', gap: 10 }}>
                {FINANCIAL_SHENANIGANS.acquisition.map((aa) => (
                  <div key={aa.code} style={{ padding: 13, borderRadius: 'var(--radius-sm)', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 5 }}>
                      <span className="badge badge-emerald" style={{ fontFamily: 'var(--font-mono)' }}>{aa.code}</span>
                      <strong style={{ fontSize: 13.5 }}>{aa.title}</strong>
                    </div>
                    <p style={{ fontSize: 12.5, color: 'var(--text-secondary)', lineHeight: 1.55, marginBottom: 6 }}>{aa.gimmick}</p>
                    <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--accent-cobalt)' }}>🎯 {aa.caughtBy}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: SCANDALS & FORENSIC KIT (LESSAMBO CH 23 & 25) */}
      {tab === 'scandals' && (
        <div style={{ display: 'grid', gap: 18 }}>
          <div className="card" style={{ padding: 22 }}>
            <span className="eyebrow" style={{ color: 'var(--accent-crimson-text)' }}>
              Felix I. Lessambo (Ch. 23) · Post-Mortem 6 Skandal Audit Besar Dunia
            </span>
            <h2 style={{ fontSize: 18, fontWeight: 800, marginTop: 4, marginBottom: 14 }}>
              Pelajaran Mahal dari Kegagalan Audit Global (Agar Kamu Tidak Mengulanginya!)
            </h2>
            <div className="grid-2" style={{ gap: 14 }}>
              {AUDIT_SCANDALS_LESSAMBO.map((sc) => (
                <div
                  key={sc.company}
                  style={{
                    padding: 16,
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--border-subtle)',
                    background: 'var(--bg-surface)',
                    display: 'grid',
                    gap: 8,
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 8 }}>
                    <strong style={{ fontSize: 15 }}>{sc.company}</strong>
                    <span className="badge badge-crimson" style={{ flexShrink: 0 }}>{sc.impact}</span>
                  </div>
                  <div style={{ fontSize: 12.5, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    <strong>Skema Fraud:</strong> {sc.scheme}
                  </div>
                  <div style={{ fontSize: 12.5, color: 'var(--accent-crimson-text)', lineHeight: 1.55 }}>
                    <strong>Kegagalan Auditor:</strong> {sc.auditFailure}
                  </div>
                  <div className="callout callout-emerald" style={{ padding: '9px 11px', fontSize: 12 }}>
                    <strong>Pelajaran Wajib untuk TA:</strong> {sc.lessonForTA}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid-3" style={{ gap: 14 }}>
            {FORENSIC_INVESTIGATION_KIT.map((kit) => (
              <div key={kit.title} className="card" style={{ padding: 18 }}>
                <h3 style={{ fontSize: 15, fontWeight: 800, marginBottom: 10, color: 'var(--accent-cobalt)' }}>
                  {kit.title}
                </h3>
                <ul style={{ paddingLeft: 18, margin: 0, display: 'grid', gap: 8, fontSize: 12.5, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                  {kit.points.map((pt, i) => (
                    <li key={i}>{pt}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: LEGAL LIABILITY (LESSAMBO CH 24) */}
      {tab === 'legal' && (
        <div className="card" style={{ padding: 22 }}>
          <span className="eyebrow" style={{ color: 'var(--accent-cobalt)' }}>
            Felix I. Lessambo (Ch. 24) & UU Akuntan Publik No. 5 Tahun 2011
          </span>
          <h2 style={{ fontSize: 18, fontWeight: 800, marginTop: 4, marginBottom: 14 }}>
            Matriks Tanggung Jawab Hukum Auditor & Garis Pertahanan KKP
          </h2>
          <div className="table-scroll-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Rezim Hukum / Doktrin</th>
                  <th>Dasar Gugatan & Cakupan Pihak</th>
                  <th>Preseden / Standar Kunci</th>
                  <th>Pertahanan Utama Auditor</th>
                </tr>
              </thead>
              <tbody>
                {LEGAL_LIABILITY_LESSAMBO.map((l) => (
                  <tr key={l.regime}>
                    <td style={{ fontWeight: 800 }}>{l.regime}</td>
                    <td style={{ fontSize: 12.5, color: 'var(--text-secondary)' }}>{l.basis}</td>
                    <td style={{ fontSize: 12.5 }}>{l.standard}</td>
                    <td style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--accent-emerald-text)' }}>{l.defense}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 4: CRUCIAL CONVERSATIONS FOR AUDITORS */}
      {tab === 'crucial' && (
        <div style={{ display: 'grid', gap: 18 }}>
          <div className="card" style={{ padding: 22 }}>
            <span className="eyebrow" style={{ color: 'var(--accent-emerald-text)' }}>
              Patterson, Grenny, McMillan & Switzler · Diadaptasi Khusus untuk Auditor KAP
            </span>
            <h2 style={{ fontSize: 18, fontWeight: 800, marginTop: 4, marginBottom: 14 }}>
              5 Pilar Crucial Conversations saat Stakes Tinggi & Klien Emosi
            </h2>
            <div className="grid-2" style={{ gap: 12 }}>
              {CRUCIAL_CONVERSATIONS_AUDIT.framework.map((f) => (
                <div
                  key={f.tool}
                  style={{
                    padding: 14,
                    borderRadius: 'var(--radius-sm)',
                    background: 'var(--bg-surface)',
                    borderLeft: '3px solid var(--accent-cobalt)',
                  }}
                >
                  <div style={{ fontWeight: 800, fontSize: 14, marginBottom: 5 }}>{f.tool}</div>
                  <p style={{ fontSize: 12.5, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{f.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive 5 Client Pushback Scripts */}
          <div className="card" style={{ padding: 22 }}>
            <h3 style={{ fontSize: 17, fontWeight: 800, marginBottom: 12 }}>
              Simulator 5 Skrip Percakapan Kritis di Lapangan (Wrong Way vs Crucial Way)
            </h3>

            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 16 }}>
              {CRUCIAL_CONVERSATIONS_AUDIT.scripts.map((s, idx) => (
                <button
                  key={s.scenario}
                  type="button"
                  className={`chip ${scriptIdx === idx ? 'active' : ''}`}
                  onClick={() => setScriptIdx(idx)}
                >
                  Skenario {idx + 1}
                </button>
              ))}
            </div>

            {activeScript && (
              <div style={{ display: 'grid', gap: 12 }}>
                <div style={{ fontSize: 16, fontWeight: 800 }}>{activeScript.scenario}</div>

                <div className="callout callout-gold" style={{ fontSize: 13 }}>
                  <strong style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                    <AlertTriangle size={15} /> Situasi Tekanan / Ucapan Klien:
                  </strong>{' '}
                  {activeScript.danger}
                </div>

                <div className="grid-2" style={{ gap: 14 }}>
                  <div className="callout callout-crimson" style={{ fontSize: 13, lineHeight: 1.6 }}>
                    <div style={{ fontWeight: 800, display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
                      <XCircle size={16} /> Cara Salah (Memicu Konflik / Bahaya!)
                    </div>
                    {activeScript.wrongWay}
                  </div>

                  <div className="callout callout-emerald" style={{ fontSize: 13, lineHeight: 1.65 }}>
                    <div style={{ fontWeight: 800, display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
                      <CheckCircle2 size={16} /> Crucial Way (Tenang, Profesional & Menang!)
                    </div>
                    {activeScript.crucialWay}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
