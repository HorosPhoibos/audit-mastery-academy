import React, { useMemo } from 'react';
import { Scale, Search, BookOpen, Sparkles, GraduationCap } from 'lucide-react';
import {
  SA_GROUPS,
  SAK_PORTAL_PILLARS,
  PSAK_KEY_AUDIT,
  SAK_UPCOMING_AND_ISAK,
  KIESO_ACCOUNTING_BRIDGE,
} from '../data/standardsData';
import { useApp } from '../context/AppContext';

export default function StandardsPage() {
  const { standardsTab: tab, setStandardsTab: setTab, standardsQuery: query, setStandardsQuery: setQuery } = useApp();

  const q = query.trim().toLowerCase();

  const filteredPsak = useMemo(() => {
    if (!q) return PSAK_KEY_AUDIT;
    return PSAK_KEY_AUDIT.filter((p) =>
      `${p.psak} ${p.old} ${p.ifrs} ${p.title} ${p.auditFocus}`.toLowerCase().includes(q)
    );
  }, [q]);

  const filteredSaGroups = useMemo(() => {
    if (!q) return SA_GROUPS;
    return SA_GROUPS.map((g) => ({
      ...g,
      items: g.items.filter((i) => `${i.code} ${i.title} ${i.focus}`.toLowerCase().includes(q)),
    })).filter((g) => g.items.length > 0);
  }, [q]);

  const filteredKieso = useMemo(() => {
    if (!q) return KIESO_ACCOUNTING_BRIDGE;
    return KIESO_ACCOUNTING_BRIDGE.filter((k) =>
      `${k.topic} ${k.kiesoIfrs} ${k.weygandt} ${k.psak} ${k.kkp} ${k.formula}`.toLowerCase().includes(q)
    );
  }, [q]);

  return (
    <div style={{ display: 'grid', gap: 20 }}>
      <div className="page-header">
        <span className="eyebrow" style={{ color: 'var(--accent-cobalt)' }}>
          Disinkronkan Langsung dengan Portal Resmi SAK Online IAI & SPAP IAPI
        </span>
        <h1 className="page-title">Direktori Standar Audit (SA 200–720) & SAK Indonesia (Penomoran 2024+)</h1>
        <p className="page-lead">
          Cari cepat nomor PSAK lama vs penomoran baru 3-digit 2024+ (misal ketik <code>71</code>, <code>72</code>, <code>73</code>, atau <code>PSAK 201</code>), cek 6 Pilar SAK Online IAI, PSAK Belum Efektif (PSAK 118–120), ISAK kunci, serta seluruh Standar Audit IAPI!
        </p>
      </div>

      {/* Tabs + Instant Search Bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`btn ${tab === 'sak' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setTab('sak')}
          >
            <BookOpen size={15} /> SAK Online IAI & Konverter PSAK 2024+
          </button>
          <button
            type="button"
            className={`btn ${tab === 'sa' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setTab('sa')}
          >
            <Scale size={15} /> Standar Audit IAPI / ISA (SA 200–720)
          </button>
          <button
            type="button"
            className={`btn ${tab === 'kieso' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setTab('kieso')}
          >
            <GraduationCap size={15} /> Kieso IFRS 4th & Weygandt Bridge
          </button>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            padding: '8px 12px',
            borderRadius: 'var(--radius-sm)',
            border: '1px solid var(--border-strong)',
            background: 'var(--bg-elevated)',
            minWidth: 0,
            width: '100%',
            maxWidth: 360,
            flex: '1 1 220px',
          }}
        >
          <Search size={15} style={{ color: 'var(--text-muted)' }} />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={tab === 'sak' ? 'Cari PSAK 115, 72, Sewa, Pajak, ECL...' : 'Cari SA 315, 505, Fraud, Opini...'}
            style={{
              border: 'none',
              outline: 'none',
              background: 'transparent',
              color: 'var(--text-primary)',
              fontSize: 13,
              width: '100%',
            }}
          />
        </div>
      </div>

      {/* TAB 1: SAK ONLINE IAI */}
      {tab === 'sak' && (
        <div style={{ display: 'grid', gap: 18 }}>
          {/* 6 Pillars Overview */}
          <div className="grid-3" style={{ gap: 12 }}>
            {SAK_PORTAL_PILLARS.map((p) => (
              <div key={p.code} className="card" style={{ padding: 15 }}>
                <span className="badge badge-cobalt" style={{ marginBottom: 6 }}>{p.code}</span>
                <div style={{ fontWeight: 800, fontSize: 13.5, marginBottom: 4 }}>{p.name}</div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.5 }}>{p.desc}</div>
              </div>
            ))}
          </div>

          {/* 25 Audit-Critical PSAKs Table (Old -> New 2024+) */}
          <div className="card" style={{ padding: 20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, flexWrap: 'wrap', gap: 8 }}>
              <h2 style={{ fontSize: 17, fontWeight: 800 }}>
                25 PSAK Kritis Audit + Konverter Penomoran Baru 2024+ ({filteredPsak.length})
              </h2>
              <span className="badge badge-emerald">1xx = Adopsi IFRS · 2xx = Adopsi IAS · 3xx = Lokal</span>
            </div>

            <div className="table-scroll-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>PSAK Baru (2024+)</th>
                    <th>Nomor Lama</th>
                    <th>Padanan IFRS/IAS</th>
                    <th>Judul Resmi SAK Online</th>
                    <th>Fokus Pengujian Audit di Lapangan</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredPsak.map((p) => (
                    <tr key={p.psak}>
                      <td className="num" style={{ fontWeight: 800, color: 'var(--accent-cobalt)' }}>{p.psak}</td>
                      <td className="num" style={{ color: 'var(--text-muted)' }}>{p.old}</td>
                      <td className="num"><span className="badge badge-neutral">{p.ifrs}</span></td>
                      <td style={{ fontWeight: 700 }}>{p.title}</td>
                      <td style={{ fontSize: 12.5, color: 'var(--text-secondary)' }}>{p.auditFocus}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Upcoming SAK (PSAK 118-120) & Key ISAKs */}
          <div className="grid-2" style={{ gap: 16 }}>
            <div className="card" style={{ padding: 18 }}>
              <h3 style={{ fontSize: 15.5, fontWeight: 800, marginBottom: 10, display: 'flex', alignItems: 'center', gap: 6 }}>
                <Sparkles size={15} style={{ color: 'var(--accent-gold)' }} /> SAK Belum Efektif (Radar Masa Depan IAI)
              </h3>
              <div style={{ display: 'grid', gap: 8 }}>
                {SAK_UPCOMING_AND_ISAK.upcoming.map((u) => (
                  <div key={u.code} style={{ padding: '9px 11px', borderRadius: 'var(--radius-sm)', background: 'var(--bg-surface)', fontSize: 12.5 }}>
                    <strong style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent-gold-text)' }}>{u.code}</strong> — {u.title}
                  </div>
                ))}
              </div>
            </div>

            <div className="card" style={{ padding: 18 }}>
              <h3 style={{ fontSize: 15.5, fontWeight: 800, marginBottom: 10 }}>
                5 ISAK Paling Sering Muncul di Audit KAP Indonesia
              </h3>
              <div style={{ display: 'grid', gap: 8 }}>
                {SAK_UPCOMING_AND_ISAK.keyIsak.map((k) => (
                  <div key={k.code} style={{ padding: '9px 11px', borderRadius: 'var(--radius-sm)', background: 'var(--bg-surface)', fontSize: 12.5 }}>
                    <strong style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent-emerald-text)' }}>{k.code}</strong> — {k.title}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: STANDAR AUDIT (IAPI / ISA) */}
      {tab === 'sa' && (
        <div style={{ display: 'grid', gap: 16 }}>
          {filteredSaGroups.map((grp) => (
            <div key={grp.group} className="card" style={{ padding: 20 }}>
              <h2 style={{ fontSize: 16.5, fontWeight: 800, marginBottom: 12, color: 'var(--accent-cobalt)' }}>
                {grp.group}
              </h2>
              <div className="table-scroll-wrap">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th style={{ width: 150 }}>Kode Standar</th>
                      <th style={{ width: 280 }}>Judul Standar</th>
                      <th>Penerapan Kunci di KKP & Ujian CPA</th>
                    </tr>
                  </thead>
                  <tbody>
                    {grp.items.map((item) => (
                      <tr key={item.code}>
                        <td className="num" style={{ fontWeight: 800, color: 'var(--accent-cobalt)' }}>{item.code}</td>
                        <td style={{ fontWeight: 700 }}>{item.title}</td>
                        <td style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{item.focus}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      )}
      {/* TAB 3: KIESO INTERMEDIATE IFRS 4TH ED & WEYGANDT 10TH ED BRIDGE */}
      {tab === 'kieso' && (
        <div className="card" style={{ padding: 22 }}>
          <span className="eyebrow" style={{ color: 'var(--accent-emerald-text)' }}>
            Integrasi Langsung Kitab Akuntansi Kamu · Kieso IFRS 4th Ed. (2020) & Weygandt 10th Ed. (2017)
          </span>
          <h2 style={{ fontSize: 18, fontWeight: 800, marginTop: 4, marginBottom: 8 }}>
            Jembatan Mekanisme Akuntansi Kieso → PSAK 2024+ → KKP Audit KAP
          </h2>
          <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 14 }}>
            Auditor yang hebat WAJIB lebih jago akuntansi daripada klien! Gunakan tabel ini untuk langsung melihat bab rujukan di PDF <strong>Kieso Intermediate Accounting IFRS 4th Ed.</strong> & <strong>Weygandt Financial Accounting 10th Ed.</strong> beserta rumus emas & aturan jurnalnya.
          </p>
          <div className="table-scroll-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Topik Akuntansi Kritis</th>
                  <th>Kieso IFRS 4th Ed. & Weygandt 10th Ed.</th>
                  <th>PSAK & KKP</th>
                  <th>Rumus Emas & Aturan Jurnal Wajib Hafal</th>
                </tr>
              </thead>
              <tbody>
                {filteredKieso.map((k) => (
                  <tr key={k.topic}>
                    <td style={{ fontWeight: 800 }}>{k.topic}</td>
                    <td style={{ fontSize: 12 }}>
                      <div><strong>Kieso IFRS:</strong> {k.kiesoIfrs}</div>
                      <div style={{ color: 'var(--text-muted)', marginTop: 3 }}><strong>Weygandt:</strong> {k.weygandt}</div>
                    </td>
                    <td>
                      <div className="badge badge-cobalt" style={{ fontFamily: 'var(--font-mono)', marginBottom: 4 }}>{k.psak}</div>
                      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, fontWeight: 700, color: 'var(--accent-crimson-text)' }}>{k.kkp}</div>
                    </td>
                    <td style={{ fontSize: 12.5, color: 'var(--text-secondary)', lineHeight: 1.55 }}>{k.formula}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
