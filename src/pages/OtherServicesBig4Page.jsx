import React, { useState } from 'react';
import {
  Briefcase,
  Building,
  Layers,
  Calculator,
  CheckCircle2,
  AlertTriangle,
  Globe2,
  Sparkles,
} from 'lucide-react';
import {
  KAP_SERVICES_MATRIX,
  BIG4_BENCHMARK,
  OCI_MASTER_MATRIX,
} from '../data/otherServicesData';
import MasterySignOff from '../components/ui/MasterySignOff';

const fmtM = (val) => {
  const abs = Math.abs(Math.round(val)).toLocaleString('id-ID');
  return val < 0 ? `(Rp${abs} M)` : `Rp${abs} M`;
};

export default function OtherServicesBig4Page() {
  const [tab, setTab] = useState('services'); // 'services' | 'big4' | 'oci'

  // Mini Interactive FDD Deal Bridge Simulator (Rp Miliar)
  const [reportedEbitda, setReportedEbitda] = useState(50);
  const [oneOffGain, setOneOffGain] = useState(12); // Laba jual tanah (kurangi!)
  const [oneOffPenalty, setOneOffPenalty] = useState(4); // Denda pajak non-berulang (tambah balik!)
  const [multiple, setMultiple] = useState(8); // EV / EBITDA multiple
  const [cash, setCash] = useState(15);
  const [bankDebt, setBankDebt] = useState(60);
  const [debtLikeItems, setDebtLikeItems] = useState(18); // Unfunded PSAK 219 + Overdue Tax + Capex Backlog
  const [nwcDiff, setNwcDiff] = useState(-6); // Actual NWC minus Target Peg NWC

  const normalizedEbitda = Math.max(0, reportedEbitda - oneOffGain + oneOffPenalty);
  const enterpriseValue = normalizedEbitda * multiple;
  const totalNetDebt = bankDebt + debtLikeItems - cash;
  const equityValue = enterpriseValue - totalNetDebt + nwcDiff;
  const naiveEquityValue = reportedEbitda * multiple - (bankDebt - cash);
  const buyerSavings = naiveEquityValue - equityValue;

  return (
    <div style={{ display: 'grid', gap: 22 }}>
      <div className="page-header">
        <span className="eyebrow" style={{ color: 'var(--accent-cobalt)' }}>
          Beyond General Audit · Advisory, Assurance, Big 4 Alignment & OCI Master Guide
        </span>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, flexWrap: 'wrap' }}>
          <div>
            <h1 className="page-title">Jasa Lain KAP (AUP, FDD, KPPK, Reviu, Kompilasi), Benchmark Big 4 & Panduan OCI</h1>
            <p className="page-lead">
              Pahami seluruh lini jasa KAP modern (bukan cuma General Audit!), lihat bagaimana struktur belajar di website ini <strong>setara 1-to-1 dengan standar Top-4 Big KAP (PwC, Deloitte, EY, KPMG)</strong>, plus matriks lengkap OCI (<em>Recyclable vs Non-Recyclable</em>)!
            </p>
          </div>
          <MasterySignOff itemId="services-big4-oci" label="Kuasai Jasa Lain & Big 4" />
        </div>
      </div>

      {/* 3 Tabs */}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <button
          type="button"
          className={`btn ${tab === 'services' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setTab('services')}
        >
          <Briefcase size={15} /> 1. Jasa Lain KAP (AUP, FDD, KPPK, Reviu, Kompilasi)
        </button>
        <button
          type="button"
          className={`btn ${tab === 'big4' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setTab('big4')}
        >
          <Building size={15} /> 2. Penyelarasan ke Top-4 Big KAP (PwC · Deloitte · EY · KPMG)
        </button>
        <button
          type="button"
          className={`btn ${tab === 'oci' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setTab('oci')}
        >
          <Layers size={15} /> 3. Panduan Lengkap OCI (Recyclable vs Non-Recyclable)
        </button>
      </div>

      {/* TAB 1: NON-AUDIT & SPECIAL ENGAGEMENTS + FDD SIMULATOR */}
      {tab === 'services' && (
        <div style={{ display: 'grid', gap: 20 }}>
          {/* Comparison Matrix Table */}
          <div className="card" style={{ padding: 22 }}>
            <span className="eyebrow" style={{ color: 'var(--accent-cobalt)' }}>
              7 Lini Jasa Utama KAP · SPAP IAPI / IAASB / Deal Advisory
            </span>
            <h2 style={{ fontSize: 18, fontWeight: 800, marginTop: 4, marginBottom: 14 }}>
              Matriks Perbandingan Lengkap Jasa Audit vs Non-Audit & Perikatan Khusus
            </h2>

            <div style={{ display: 'grid', gap: 14 }}>
              {KAP_SERVICES_MATRIX.map((srv) => (
                <div
                  key={srv.id}
                  style={{
                    padding: 18,
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--border-subtle)',
                    background: 'var(--bg-surface)',
                    display: 'grid',
                    gap: 10,
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10, flexWrap: 'wrap' }}>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 4 }}>
                        <span className="badge badge-cobalt" style={{ fontFamily: 'var(--font-mono)' }}>{srv.code}</span>
                        <span className={`badge badge-${srv.assuranceTone}`}>{srv.assurance}</span>
                      </div>
                      <h3 style={{ fontSize: 16, fontWeight: 800 }}>{srv.name}</h3>
                    </div>
                    <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)' }}>
                      Independensi: {srv.independence}
                    </span>
                  </div>

                  <div className="grid-2" style={{ gap: 12, fontSize: 13, lineHeight: 1.6 }}>
                    <div>
                      <div><strong>Output Laporan:</strong> {srv.output}</div>
                      <div style={{ marginTop: 4 }}><strong>Prosedur Utama:</strong> {srv.procedures}</div>
                    </div>
                    <div>
                      <div><strong>Kapan Dipakai Klien:</strong> {srv.bestFor}</div>
                      <div style={{ marginTop: 6, color: 'var(--accent-crimson-text)', fontWeight: 600 }}>
                        ⚠ Jebakan Wajib Tahu: {srv.trap}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive FDD Simulator: QoE Normalized EBITDA & EV -> Equity Value Bridge */}
          <div className="card" style={{ padding: 22 }}>
            <span className="eyebrow" style={{ color: 'var(--accent-crimson-text)' }}>
              Mini Simulator Deal Advisory · Financial Due Diligence (FDD Buy-Side)
            </span>
            <h3 style={{ fontSize: 18, fontWeight: 800, display: 'flex', alignItems: 'center', gap: 8, marginTop: 4, marginBottom: 6 }}>
              <Calculator size={18} style={{ color: 'var(--accent-cobalt)' }} />
              Simulasi QoE (Normalized EBITDA) & Enterprise Value → Equity Value Bridge
            </h3>
            <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 16 }}>
              Lihat sendiri kenapa tim <strong>FDD Big 4</strong> bisa menyelamatkan investor puluhan miliar rupiah dibanding cuma membaca laporan audit standar! Ubah angka di kiri (Rp Miliar):
            </p>

            <div className="grid-2" style={{ gap: 18, alignItems: 'start' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 165px), 1fr))', gap: 10, padding: 14, borderRadius: 'var(--radius-md)', background: 'var(--bg-subtle)', border: '1px solid var(--border-subtle)' }}>
                {[
                  { label: 'Reported EBITDA Target (M)', val: reportedEbitda, set: setReportedEbitda, min: 0 },
                  { label: '− One-Off Gain (Jual Tanah, M)', val: oneOffGain, set: setOneOffGain, min: 0 },
                  { label: '+ One-Off Expense (Denda, M)', val: oneOffPenalty, set: setOneOffPenalty, min: 0 },
                  { label: 'Valuasi Multiple (× EBITDA)', val: multiple, set: setMultiple, min: 1 },
                  { label: '+ Kas Bebas Target (M)', val: cash, set: setCash, min: 0 },
                  { label: '− Pinjaman Bank Target (M)', val: bankDebt, set: setBankDebt, min: 0 },
                  { label: '− Debt-Like Items (PSAK 219/Tax)', val: debtLikeItems, set: setDebtLikeItems, min: 0 },
                  { label: '± Selisih NWC vs Peg (M)', val: nwcDiff, set: setNwcDiff, min: -500 },
                ].map((f) => (
                  <div key={f.label}>
                    <label style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', display: 'block', marginBottom: 3 }}>
                      {f.label}
                    </label>
                    <input
                      type="number"
                      min={f.min}
                      value={f.val}
                      onChange={(e) => {
                        const raw = Number(e.target.value) || 0;
                        f.set(f.min >= 0 ? Math.max(f.min, raw) : raw);
                      }}
                      style={{
                        width: '100%',
                        padding: '6px 8px',
                        borderRadius: 'var(--radius-sm)',
                        border: '1px solid var(--border-strong)',
                        background: 'var(--bg-elevated)',
                        color: 'var(--text-primary)',
                        fontFamily: 'var(--font-mono)',
                        fontSize: 13,
                      }}
                    />
                  </div>
                ))}
              </div>

              <div style={{ display: 'grid', gap: 10 }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 155px), 1fr))', gap: 10 }}>
                  <div className="card" style={{ padding: 12 }}>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 700 }}>Normalized EBITDA (QoE)</div>
                    <div className="num" style={{ fontSize: 20, fontWeight: 800, color: 'var(--accent-cobalt)' }}>{fmtM(normalizedEbitda)}</div>
                  </div>
                  <div className="card" style={{ padding: 12 }}>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 700 }}>Enterprise Value ({multiple}×)</div>
                    <div className="num" style={{ fontSize: 20, fontWeight: 800 }}>{fmtM(enterpriseValue)}</div>
                  </div>
                  <div className="card" style={{ padding: 12 }}>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 700 }}>Adjusted Net Debt (+Debt-Like)</div>
                    <div className="num" style={{ fontSize: 20, fontWeight: 800, color: 'var(--accent-crimson-text)' }}>{fmtM(totalNetDebt)}</div>
                  </div>
                  <div className="card" style={{ padding: 12 }}>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 700 }}>Final Equity Value (Harga Beli)</div>
                    <div className="num" style={{ fontSize: 20, fontWeight: 800, color: 'var(--accent-emerald-text)' }}>{fmtM(equityValue)}</div>
                  </div>
                </div>

                <div className={`callout ${buyerSavings > 0 ? 'callout-emerald' : 'callout-gold'}`} style={{ fontSize: 13 }}>
                  <strong>Dampak Nyata Temuan FDD pada Negosiasi Harga Akuisisi:</strong> Tanpa FDD (pakai Reported EBITDA & Utang Bank saja), pembeli membayar <strong className="num">{fmtM(naiveEquityValue)}</strong>. Setelah QoE + Debt-Like Items + NWC Peg, harga wajar menjadi <strong className="num">{fmtM(equityValue)}</strong> — {buyerSavings >= 0 ? <>pembeli <strong>berhemat {fmtM(buyerSavings)}</strong>!</> : <>valuasi naik {fmtM(Math.abs(buyerSavings))}!</>}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: BIG 4 ALIGNMENT & BENCHMARK */}
      {tab === 'big4' && (
        <div style={{ display: 'grid', gap: 18 }}>
          <div className="callout callout-emerald" style={{ fontSize: 13.5 }}>
            <strong>Jawaban Tegas untuk Kamu: YES, 100% BISA DISAMAKAN DENGAN BIG 4!</strong> Baik kamu bekerja di KAP nasional/menengah maupun di <strong>PwC, Deloitte, EY, atau KPMG</strong>, standar induknya <strong>SAMA PERSIS</strong> (SA IAPI = ISA IAASB & PSAK 2024+ = IFRS). Yang membedakan Big 4 hanyalah <em>platform software</em>, penggunaan <em>Audit Data Analytics (ADA) 100% populasi</em>, <em>SOX 404 ICFR</em>, dan <em>bahasa KKP Inggris</em> — dan semuanya kami petakan di bawah!
          </div>

          {/* 5 Platforms Comparison */}
          <div className="card" style={{ padding: 22 }}>
            <h2 style={{ fontSize: 18, fontWeight: 800, display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
              <Globe2 size={18} style={{ color: 'var(--accent-cobalt)' }} /> Peta Platform Audit Big 4 Dunia vs KAP Nasional Indonesia
            </h2>
            <div className="table-scroll-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Firma Audit</th>
                    <th>Platform KKP Utama</th>
                    <th>Data Analytics & Portal PBC</th>
                    <th>Karakteristik Metodologi</th>
                  </tr>
                </thead>
                <tbody>
                  {BIG4_BENCHMARK.platforms.map((p) => (
                    <tr key={p.firm}>
                      <td style={{ fontWeight: 800 }}>{p.firm}</td>
                      <td><span className="badge badge-cobalt">{p.platform}</span></td>
                      <td style={{ fontSize: 12.5 }}>{p.analytics}</td>
                      <td style={{ fontSize: 12.5, color: 'var(--text-secondary)' }}>{p.focus}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 1-to-1 Phase Mapping */}
          <div className="card" style={{ padding: 22 }}>
            <h3 style={{ fontSize: 17, fontWeight: 800, marginBottom: 12 }}>
              Pemetaan 1-to-1: Folder KAP Indonesia (A–F) ↔ Metodologi Global Big 4
            </h3>
            <div className="table-scroll-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Struktur Folder KAP (A–F di Website Ini)</th>
                    <th>Padanan di Big 4 (Aura / Omnia / Canvas / Clara)</th>
                    <th>Tingkat Kesamaan Standar</th>
                  </tr>
                </thead>
                <tbody>
                  {BIG4_BENCHMARK.phaseMapping.map((m) => (
                    <tr key={m.kapLocal}>
                      <td style={{ fontWeight: 700 }}>{m.kapLocal}</td>
                      <td style={{ fontWeight: 600, color: 'var(--accent-cobalt)' }}>{m.big4}</td>
                      <td style={{ fontSize: 12.5 }}>{m.sameCore}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 4 Big 4 Upgrade Skills */}
          <div className="grid-2" style={{ gap: 14 }}>
            {BIG4_BENCHMARK.fourBig4Upgrades.map((u) => (
              <div key={u.title} className="card" style={{ padding: 18 }}>
                <div style={{ fontWeight: 800, fontSize: 15, color: 'var(--accent-cobalt)', marginBottom: 6 }}>{u.title}</div>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.65 }}>{u.desc}</p>
              </div>
            ))}
          </div>

          {/* Big 4 English WP Phrasebook */}
          <div className="card" style={{ padding: 22 }}>
            <h3 style={{ fontSize: 17, fontWeight: 800, display: 'flex', alignItems: 'center', gap: 7, marginBottom: 12 }}>
              <Sparkles size={17} style={{ color: 'var(--accent-gold)' }} /> Mini Kamus Frasa Kertas Kerja Bahasa Inggris Standar Big 4 (Siap Pakai!)
            </h3>
            <div className="grid-2" style={{ gap: 10 }}>
              {BIG4_BENCHMARK.englishPhrasebook.map((ph) => (
                <div key={ph.indo} style={{ padding: 13, borderRadius: 'var(--radius-sm)', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)' }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', marginBottom: 4 }}>{ph.indo}</div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)', fontStyle: 'italic' }}>{ph.big4}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: COMPLETE OCI MATRIX */}
      {tab === 'oci' && (
        <div className="card" style={{ padding: 22, display: 'grid', gap: 16 }}>
          <div>
            <span className="eyebrow" style={{ color: 'var(--accent-emerald-text)' }}>
              PSAK 201 (IAS 1) · PSAK 212 Par. 61A · Jebakan Favorit Ujian CPA & Audit Laporan Laba Rugi Komprehensif
            </span>
            <h2 style={{ fontSize: 18, fontWeight: 800, marginTop: 4 }}>
              Panduan Lengkap OCI (Penghasilan Komprehensif Lain): Mana yang Di-Recycle vs TIDAK Pernah Di-Recycle ke P&L?
            </h2>
            <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', marginTop: 4 }}>
              OCI adalah perubahan ekuitas di luar transaksi dengan pemilik yang <strong>tidak lewat Laba Rugi (P&L)</strong>. Sesuai PSAK 201 par. 82A, penyajian OCI WAJIB dikelompokkan tegas menjadi 2 grup: <strong>Tidak Akan Direklasifikasi ke Laba Rugi</strong> vs <strong>Akan Direklasifikasi ke Laba Rugi</strong>!
            </p>
          </div>

          <div className="table-scroll-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Komponen OCI</th>
                  <th>Standar PSAK</th>
                  <th>Aturan Reklasifikasi (Recycling ke P&L)</th>
                  <th>KKP</th>
                  <th>Aturan Pajak Tangguhan & Audit</th>
                </tr>
              </thead>
              <tbody>
                {OCI_MASTER_MATRIX.map((row) => (
                  <tr key={row.item}>
                    <td style={{ fontWeight: 800 }}>{row.item}</td>
                    <td className="num"><span className="badge badge-cobalt">{row.psak}</span></td>
                    <td>
                      <span className={`badge badge-${row.recycleTone}`} style={{ whiteSpace: 'normal', lineHeight: 1.4 }}>
                        {row.recycle}
                      </span>
                    </td>
                    <td className="num" style={{ fontWeight: 700, color: 'var(--accent-crimson-text)' }}>{row.kkp}</td>
                    <td style={{ fontSize: 12.5, color: 'var(--text-secondary)' }}>{row.taxRule}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="callout callout-cobalt" style={{ fontSize: 13 }}>
            <strong>Cara Hafal Super Cepat untuk Junior & Ujian CPA:</strong> Hanya <strong>3 item</strong> yang TIDAK PERNAH masuk Laba Rugi (<em>Non-Recyclable</em>): <strong>(1) Actuarial Gain/Loss PSAK 219</strong>, <strong>(2) Surplus Revaluasi Aset Tetap PSAK 216</strong>, dan <strong>(3) Saham FVOCI PSAK 109</strong>! Sisanya (Obligasi FVOCI, Translasi Anak Valas, & Cash Flow Hedge) akan di-recycle ke Laba Rugi saat dilepas/direalisasikan!
          </div>
        </div>
      )}
    </div>
  );
}
