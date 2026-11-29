import React, { useState } from 'react';
import {
  Folder,
  FolderOpen,
  FileSpreadsheet,
  ChevronRight,
  ChevronDown,
  CheckSquare,
  Square,
  Sparkles,
  BookOpenCheck,
} from 'lucide-react';
import { KAP_FOLDER_TREE, SAMPLE_WORKPAPERS, TICKMARK_LEGEND } from '../../data/workpaperData';
import { useApp } from '../../context/AppContext';

const fmtRp = (n) => {
  const abs = Math.abs(Math.round(n)).toLocaleString('id-ID');
  return n < 0 ? `(${abs})` : abs;
};

const WP_TO_ACCOUNT = {
  'D1.Q': 'pinjaman-bank',
  'D1.D': 'kas-bank',
  'D1.E': 'piutang',
  'D1.J': 'aset-tetap',
  'D1.W': 'pendapatan',
};

export default function WorkpaperVault() {
  const { selectedWorkpaperId, setSelectedWorkpaperId, navigate } = useApp();
  const [expandedGroups, setExpandedGroups] = useState({ 'current-file': true, 'data-pbc': false, 'data-auditor': false });
  const [expandedFolders, setExpandedFolders] = useState({ 'folder-d': true });
  const [applyAje, setApplyAje] = useState(true);
  const [activeTick, setActiveTick] = useState(null);

  const wp = SAMPLE_WORKPAPERS[selectedWorkpaperId] || SAMPLE_WORKPAPERS['D1.Q'];
  const isCredit = wp.normalSide === 'credit';

  const calcAudited = (row) => {
    if (!applyAje) return row.unadj;
    // Credit normal side (Liabilities / Revenue): Cr increases, Dr decreases
    // Debit normal side (Assets): Dr increases, Cr decreases
    // Contra-accounts (negative values) automatically move in the exact accounting direction.
    return isCredit ? row.unadj - row.ajeDr + row.ajeCr : row.unadj + row.ajeDr - row.ajeCr;
  };

  const calcVarPct = (py, aud) => {
    if (py === 0) return 'New';
    // Contra-accounts stored as negative (e.g. CKPN -680 -> -960 = +41.2% increase in allowance)
    const pct =
      py < 0 && aud <= 0
        ? ((Math.abs(aud) - Math.abs(py)) / Math.abs(py)) * 100
        : ((aud - py) / Math.abs(py)) * 100;
    const rounded = pct.toFixed(1);
    return Number(rounded) > 0 ? `+${rounded}%` : `${rounded}%`;
  };

  const totals = wp.rows.reduce(
    (acc, r) => {
      const aud = calcAudited(r);
      return {
        py: acc.py + r.py,
        unadj: acc.unadj + r.unadj,
        dr: acc.dr + (applyAje ? r.ajeDr : 0),
        cr: acc.cr + (applyAje ? r.ajeCr : 0),
        aud: acc.aud + aud,
      };
    },
    { py: 0, unadj: 0, dr: 0, cr: 0, aud: 0 }
  );

  const toggleGroup = (id) => setExpandedGroups((p) => ({ ...p, [id]: !p[id] }));
  const toggleFolder = (id) => setExpandedFolders((p) => ({ ...p, [id]: !p[id] }));

  return (
    <div style={{ display: 'grid', gap: 18 }}>
      {/* Selector Pills for 5 Interactive Lead Schedules */}
      <div className="card" style={{ padding: '16px 20px' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 12,
            flexWrap: 'wrap',
            marginBottom: 12,
          }}
        >
          <div>
            <span className="eyebrow" style={{ color: 'var(--accent-cobalt)' }}>
              Interactive KAP Workpaper Simulator · Format Folder Nyata 0. Panduan Format Folder
            </span>
            <div style={{ fontSize: 15, fontWeight: 800, marginTop: 2 }}>
              Pilih Lead Schedule Interaktif + Klik Tickmark untuk Inspeksi Baris!
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button
              type="button"
              className={`btn ${applyAje ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setApplyAje((p) => !p)}
              style={{ fontSize: 12.5, padding: '8px 13px' }}
            >
              {applyAje ? <CheckSquare size={15} /> : <Square size={15} />}
              {applyAje ? 'Usulan AJE Diterapkan (Post-Audit)' : 'Terapkan Usulan AJE'}
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              style={{ fontSize: 12.5, padding: '8px 13px' }}
              onClick={() => navigate('accounts', { accountId: WP_TO_ACCOUNT[wp.index] || 'pinjaman-bank' })}
            >
              <BookOpenCheck size={15} /> Buka Prosedur {wp.index}
            </button>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {Object.values(SAMPLE_WORKPAPERS).map((item) => (
            <button
              key={item.index}
              type="button"
              className={`chip ${wp.index === item.index ? 'active' : ''}`}
              onClick={() => {
                setSelectedWorkpaperId(item.index);
                setActiveTick(null);
              }}
            >
              <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 800, marginRight: 6 }}>{item.index}</span>
              {item.title.replace('Lead Schedule — ', '')}
            </button>
          ))}
        </div>
      </div>

      {/* Main 2-Column Split: Left KAP Folder Tree + Right Live Lead Schedule */}
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(250px, 310px) minmax(0, 1fr)', gap: 18, alignItems: 'start' }} className="wp-grid-responsive">
        {/* LEFT PANE: REAL KAP FOLDER STRUCTURE */}
        <div className="card" style={{ padding: 16 }}>
          <div style={{ fontSize: 12, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-muted)', marginBottom: 10 }}>
            📁 Struktur Folder KAP (A–F · PBC · Auditor)
          </div>
          <div style={{ display: 'grid', gap: 8 }}>
            {KAP_FOLDER_TREE.map((root) => {
              const isOpen = !!expandedGroups[root.id];
              return (
                <div key={root.id} style={{ border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-sm)', overflow: 'hidden' }}>
                  <button
                    type="button"
                    onClick={() => toggleGroup(root.id)}
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 7,
                      padding: '9px 10px',
                      background: 'var(--bg-surface)',
                      border: 'none',
                      cursor: 'pointer',
                      color: 'var(--text-primary)',
                      fontWeight: 700,
                      fontSize: 12.5,
                      textAlign: 'left',
                    }}
                  >
                    {isOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                    <span style={{ flex: 1 }}>{root.label}</span>
                    <span className="badge badge-neutral" style={{ fontSize: 10 }}>{root.badge}</span>
                  </button>

                  {isOpen && (
                    <div style={{ padding: '6px 8px', display: 'grid', gap: 4 }}>
                      {root.children.map((folder) => {
                        const fOpen = !!expandedFolders[folder.id];
                        return (
                          <div key={folder.id}>
                            <button
                              type="button"
                              onClick={() => toggleFolder(folder.id)}
                              style={{
                                width: '100%',
                                display: 'flex',
                                alignItems: 'center',
                                gap: 6,
                                padding: '6px 6px',
                                background: 'transparent',
                                border: 'none',
                                cursor: 'pointer',
                                color: 'var(--text-primary)',
                                fontSize: 12,
                                fontWeight: 600,
                                textAlign: 'left',
                                borderRadius: 6,
                              }}
                            >
                              {fOpen ? (
                                <FolderOpen size={14} style={{ color: 'var(--accent-gold)', flexShrink: 0 }} />
                              ) : (
                                <Folder size={14} style={{ color: 'var(--accent-cobalt)', flexShrink: 0 }} />
                              )}
                              <span>{folder.name}</span>
                            </button>

                            {fOpen && (
                              <div style={{ paddingLeft: 18, display: 'grid', gap: 3, marginTop: 2, marginBottom: 4 }}>
                                {folder.files.map((file, idx) => {
                                  const matchedWp = Object.keys(SAMPLE_WORKPAPERS).find((k) => file.startsWith(k));
                                  const isSelected = matchedWp && matchedWp === wp.index;
                                  return (
                                    <button
                                      key={idx}
                                      type="button"
                                      disabled={!matchedWp}
                                      onClick={() => matchedWp && setSelectedWorkpaperId(matchedWp)}
                                      style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 6,
                                        padding: '4px 6px',
                                        border: 'none',
                                        borderRadius: 5,
                                        textAlign: 'left',
                                        fontSize: 11.5,
                                        background: isSelected ? 'var(--accent-cobalt-soft)' : 'transparent',
                                        color: matchedWp
                                          ? isSelected
                                            ? 'var(--accent-cobalt)'
                                            : 'var(--text-primary)'
                                          : 'var(--text-muted)',
                                        fontWeight: matchedWp ? 700 : 400,
                                        cursor: matchedWp ? 'pointer' : 'default',
                                      }}
                                    >
                                      <FileSpreadsheet size={12} style={{ flexShrink: 0 }} />
                                      <span style={{ lineHeight: 1.35 }}>{file}</span>
                                    </button>
                                  );
                                })}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* RIGHT PANE: REALISTIC INTERACTIVE LEAD SCHEDULE */}
        <div style={{ display: 'grid', gap: 16 }}>
          <div className="card" style={{ padding: 20 }}>
            {/* KKP Stamp Header */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'minmax(0, 1fr) auto',
                gap: 12,
                paddingBottom: 14,
                borderBottom: '2px solid var(--border-strong)',
                marginBottom: 14,
              }}
            >
              <div>
                <div style={{ fontSize: 11.5, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
                  KLIEN: {wp.client} · FYE: {wp.fye}
                </div>
                <h3 style={{ fontSize: 18, fontWeight: 800, marginTop: 2 }}>{wp.title}</h3>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 4 }}>
                  <strong>Prepared:</strong> {wp.preparedBy} &nbsp;|&nbsp; <strong>Reviewed:</strong> {wp.reviewedBy}
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div
                  style={{
                    display: 'inline-block',
                    fontFamily: 'var(--font-mono)',
                    fontWeight: 900,
                    fontSize: 20,
                    color: 'var(--accent-crimson-text)',
                    border: '2px solid var(--accent-crimson)',
                    borderRadius: 8,
                    padding: '4px 12px',
                    background: 'var(--accent-crimson-soft)',
                  }}
                >
                  {wp.index}
                </div>
                <div style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', marginTop: 4 }}>
                  {wp.materiality}
                </div>
              </div>
            </div>

            {/* Lead Schedule Table (in Rp Juta) */}
            <div style={{ fontSize: 11.5, color: 'var(--text-muted)', marginBottom: 8, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 6 }}>
              <span>Satuan: <strong>Rp Juta</strong> · Standar: <code>{wp.saRef}</code></span>
              <span>Klik simbol <strong style={{ color: 'var(--accent-crimson-text)' }}>Tickmark Merah</strong> di bawah untuk menyorot baris terkait!</span>
            </div>

            <div className="table-scroll-wrap" style={{ marginBottom: 14 }}>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>CoA</th>
                    <th>Nama Akun</th>
                    <th style={{ textAlign: 'right' }}>Audited PY</th>
                    <th style={{ textAlign: 'right' }}>Unadjusted CY</th>
                    <th style={{ textAlign: 'right' }}>AJE Dr</th>
                    <th style={{ textAlign: 'right' }}>AJE Cr</th>
                    <th style={{ textAlign: 'right' }}>Audited CY</th>
                    <th style={{ textAlign: 'right' }}>Var YoY %</th>
                    <th>Tickmarks & Ref</th>
                  </tr>
                </thead>
                <tbody>
                  {wp.rows.map((r) => {
                    const aud = calcAudited(r);
                    const varPct = calcVarPct(r.py, aud);
                    const highlighted = activeTick && r.ticks.includes(activeTick);
                    return (
                      <tr
                        key={r.coa}
                        style={{
                          background: highlighted ? 'var(--accent-gold-soft)' : undefined,
                          transition: 'background 180ms ease',
                        }}
                      >
                        <td className="num" style={{ fontSize: 12, color: 'var(--text-muted)' }}>{r.coa}</td>
                        <td style={{ fontWeight: 600 }}>{r.name}</td>
                        <td className="num" style={{ textAlign: 'right', color: 'var(--text-secondary)' }}>{fmtRp(r.py)}</td>
                        <td className="num" style={{ textAlign: 'right', color: 'var(--accent-cobalt)', fontWeight: 600 }}>{fmtRp(r.unadj)}</td>
                        <td className="num" style={{ textAlign: 'right', color: applyAje && r.ajeDr ? 'var(--accent-crimson-text)' : 'var(--text-muted)' }}>
                          {applyAje && r.ajeDr ? fmtRp(r.ajeDr) : '—'}
                        </td>
                        <td className="num" style={{ textAlign: 'right', color: applyAje && r.ajeCr ? 'var(--accent-emerald-text)' : 'var(--text-muted)' }}>
                          {applyAje && r.ajeCr ? fmtRp(r.ajeCr) : '—'}
                        </td>
                        <td className="num" style={{ textAlign: 'right', fontWeight: 800 }}>{fmtRp(aud)}</td>
                        <td className="num" style={{ textAlign: 'right', fontSize: 12 }}>
                          {varPct === 'New' ? <span className="badge badge-cobalt">New</span> : varPct}
                        </td>
                        <td>
                          <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'center' }}>
                            {r.ticks.map((t) => (
                              <button
                                key={t}
                                type="button"
                                onClick={() => setActiveTick((prev) => (prev === t ? null : t))}
                                style={{
                                  fontFamily: 'var(--font-mono)',
                                  fontSize: 10.5,
                                  fontWeight: 800,
                                  padding: '1px 5px',
                                  borderRadius: 4,
                                  border: `1px solid ${activeTick === t ? 'var(--accent-crimson)' : 'rgba(220,38,38,0.35)'}`,
                                  background: activeTick === t ? 'var(--accent-crimson)' : 'var(--accent-crimson-soft)',
                                  color: activeTick === t ? '#FFFFFF' : 'var(--accent-crimson-text)',
                                  cursor: 'pointer',
                                }}
                              >
                                {t}
                              </button>
                            ))}
                            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--accent-emerald-text)', fontWeight: 700 }}>
                              &lt;{r.subRef}&gt;
                            </span>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                  {/* Total Row */}
                  <tr style={{ background: 'var(--bg-surface)', fontWeight: 800 }}>
                    <td colSpan={2}>TOTAL LEAD SCHEDULE {wp.index} <span style={{ color: 'var(--accent-crimson-text)', fontFamily: 'var(--font-mono)' }}>^ &lt;-&gt;</span></td>
                    <td className="num" style={{ textAlign: 'right' }}>{fmtRp(totals.py)}</td>
                    <td className="num" style={{ textAlign: 'right', color: 'var(--accent-cobalt)' }}>{fmtRp(totals.unadj)}</td>
                    <td className="num" style={{ textAlign: 'right' }}>{fmtRp(totals.dr)}</td>
                    <td className="num" style={{ textAlign: 'right' }}>{fmtRp(totals.cr)}</td>
                    <td className="num" style={{ textAlign: 'right', color: 'var(--accent-emerald-text)' }}>{fmtRp(totals.aud)}</td>
                    <td className="num" style={{ textAlign: 'right' }}>
                      {totals.py !== 0 ? calcVarPct(totals.py, totals.aud) : '—'}
                    </td>
                    <td style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--accent-crimson-text)' }}>
                      To D15.A / D15.C
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* AJE Box */}
            <div className="journal-box" style={{ marginBottom: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 6, marginBottom: 6 }}>
                <span style={{ fontSize: 11.5, fontWeight: 800, color: 'var(--accent-cobalt)' }}>
                  {wp.ajeSummary.code}
                </span>
                <span style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>
                  Dampak Laba Bersih: <strong>{wp.ajeSummary.impactNetIncome}</strong>
                </span>
              </div>
              {wp.ajeSummary.entries.map((e, i) => (
                <div key={i} className="journal-line" style={{ paddingLeft: e.side === 'Cr' ? 18 : 0 }}>
                  <span className={e.side === 'Dr' ? 'journal-dr' : 'journal-cr'}>
                    {e.side}. {e.account}
                  </span>
                  <span className="num">{e.amount}</span>
                </div>
              ))}
            </div>

            {/* Stand-Alone Conclusion */}
            <div className="callout callout-emerald" style={{ fontSize: 13 }}>
              <div style={{ fontWeight: 800, marginBottom: 3 }}>Kesimpulan KKP Stand-Alone (SA 230):</div>
              <div>{wp.conclusion}</div>
            </div>
          </div>

          {/* Interactive Tickmark Inspector */}
          <div className="card" style={{ padding: 18 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <div style={{ fontSize: 13, fontWeight: 800, display: 'flex', alignItems: 'center', gap: 6 }}>
                <Sparkles size={15} style={{ color: 'var(--accent-crimson)' }} />
                Interactive Tickmark Legend (Klik untuk sorot baris KKP di atas)
              </div>
              {activeTick && (
                <button type="button" className="btn btn-ghost" style={{ fontSize: 11.5, padding: '3px 8px' }} onClick={() => setActiveTick(null)}>
                  Reset Sorotan
                </button>
              )}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 8 }}>
              {TICKMARK_LEGEND.map((tm) => {
                const isSelected = activeTick === tm.symbol;
                return (
                  <button
                    key={tm.symbol}
                    type="button"
                    onClick={() => setActiveTick((p) => (p === tm.symbol ? null : tm.symbol))}
                    style={{
                      textAlign: 'left',
                      padding: '9px 11px',
                      borderRadius: 'var(--radius-sm)',
                      border: `1px solid ${isSelected ? 'var(--accent-crimson)' : 'var(--border-subtle)'}`,
                      background: isSelected ? 'var(--accent-crimson-soft)' : 'var(--bg-surface)',
                      cursor: 'pointer',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 3 }}>
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontWeight: 900,
                          fontSize: 12,
                          color: 'var(--accent-crimson-text)',
                          background: 'var(--bg-elevated)',
                          border: '1px solid rgba(220,38,38,0.35)',
                          padding: '1px 6px',
                          borderRadius: 4,
                        }}
                      >
                        {tm.symbol}
                      </span>
                      <span style={{ fontSize: 12.5, fontWeight: 700 }}>{tm.name}</span>
                    </div>
                    <div style={{ fontSize: 11.5, color: 'var(--text-secondary)', lineHeight: 1.45 }}>{tm.desc}</div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 980px) {
          .wp-grid-responsive {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
