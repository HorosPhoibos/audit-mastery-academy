import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, AlertTriangle, CheckCircle2, FileWarning, Sparkles } from 'lucide-react';
import DepthBlock from '../ui/DepthBlock';

const NODES = [
  { id: 'source', x: 75, title: 'Dokumen Sumber', sub: 'Surat Jalan (DO) / GRN / Kontrak', code: 'Source Doc' },
  { id: 'invoice', x: 295, title: 'Faktur & Jurnal', sub: 'Sales Invoice / Voucher', code: 'Sub-Ledger' },
  { id: 'gl', x: 515, title: 'General Ledger', sub: 'Buku Besar & Trial Balance', code: 'GL / TB' },
  { id: 'fs', x: 735, title: 'Laporan Keuangan', sub: 'Pendapatan / Aset / Utang', code: 'Audited FS' },
];

export default function VouchingTracingLab() {
  const [mode, setMode] = useState('vouching'); // 'vouching' | 'tracing'
  const [scenario, setScenario] = useState('clean'); // 'clean' | 'fraud'

  const isVouching = mode === 'vouching';
  const isFraud = scenario === 'fraud';
  const accent = isFraud ? 'var(--accent-crimson)' : isVouching ? 'var(--accent-cobalt)' : 'var(--accent-emerald)';

  return (
    <div style={{ display: 'grid', gap: 18 }}>
      <div className="card" style={{ padding: 24 }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: 14,
            flexWrap: 'wrap',
            marginBottom: 18,
          }}
        >
          <div>
            <span className="eyebrow" style={{ color: 'var(--accent-cobalt)' }}>
              Lab 01 · Directional Testing Simulator (SA 315 & SA 500)
            </span>
            <h3 style={{ fontSize: 20, fontWeight: 800, marginTop: 4 }}>
              Vouching vs Tracing — Uji Arah Bukti & Asersi Manajemen
            </h3>
            <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', marginTop: 4 }}>
              Kesalahan paling umum TA Tahun 1 (dan jebakan #1 ujian CPA!) adalah terbalik arah uji antara <strong>Overstatement</strong> vs <strong>Understatement</strong>.
            </p>
          </div>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button
              type="button"
              className={`btn ${isVouching ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setMode('vouching')}
            >
              <ArrowLeft size={15} /> Vouching (Occurrence)
            </button>
            <button
              type="button"
              className={`btn ${!isVouching ? 'btn-primary' : 'btn-secondary'}`}
              style={!isVouching ? { background: 'var(--accent-emerald)' } : undefined}
              onClick={() => setMode('tracing')}
            >
              Tracing (Completeness) <ArrowRight size={15} />
            </button>
          </div>
        </div>

        {/* Scenario Toggle */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
            flexWrap: 'wrap',
            padding: '10px 14px',
            borderRadius: 'var(--radius-sm)',
            background: 'var(--bg-surface)',
            border: '1px solid var(--border-subtle)',
            marginBottom: 18,
          }}
        >
          <span style={{ fontSize: 13, fontWeight: 700 }}>
            Simulasikan Hasil Pengujian di Lapangan:
          </span>
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              type="button"
              className={`chip ${!isFraud ? 'active' : ''}`}
              onClick={() => setScenario('clean')}
            >
              <CheckCircle2 size={13} style={{ marginRight: 5, verticalAlign: -2 }} />
              Clean · Bukti Cocok
            </button>
            <button
              type="button"
              className={`chip ${isFraud ? 'active' : ''}`}
              style={isFraud ? { background: 'var(--accent-crimson)', borderColor: 'var(--accent-crimson)' } : undefined}
              onClick={() => setScenario('fraud')}
            >
              <AlertTriangle size={13} style={{ marginRight: 5, verticalAlign: -2 }} />
              Simulasikan Temuan / Fraud!
            </button>
          </div>
        </div>

        {/* Animated Bidirectional SVG */}
        <div
          style={{
            background: 'var(--bg-surface)',
            border: `1px solid ${isFraud ? 'rgba(220,38,38,0.35)' : 'var(--border-subtle)'}`,
            borderRadius: 'var(--radius-md)',
            padding: '18px 12px',
            overflowX: 'auto',
            marginBottom: 18,
          }}
        >
          <svg
            viewBox="0 0 905 185"
            style={{ width: '100%', minWidth: 640, height: 'auto', display: 'block' }}
            role="img"
            aria-label="Animasi arah pengujian Vouching dan Tracing"
          >
            {/* Direction Banner */}
            <rect
              x="210"
              y="8"
              width="460"
              height="30"
              rx="15"
              fill={isFraud ? 'var(--accent-crimson-soft)' : isVouching ? 'var(--accent-cobalt-soft)' : 'var(--accent-emerald-soft)'}
            />
            <text
              x="440"
              y="28"
              textAnchor="middle"
              fontFamily="var(--font-sans)"
              fontWeight="800"
              fontSize="12.5"
              fill={isFraud ? 'var(--accent-crimson-text)' : isVouching ? 'var(--accent-cobalt)' : 'var(--accent-emerald-text)'}
            >
              {isVouching
                ? '◀━━ VOUCHING: Buku Besar → Dokumen Sumber (Mendeteksi OVERSTATEMENT / Fiktif)'
                : 'TRACING: Dokumen Sumber → Buku Besar (Mendeteksi UNDERSTATEMENT / Lupa Dicatat) ━━▶'}
            </text>

            {/* Animated Connecting Arrows */}
            {[0, 1, 2].map((i) => {
              const x1 = NODES[i].x + 146;
              const x2 = NODES[i + 1].x - 14;
              const brokenSegment =
                isFraud && ((isVouching && i === 0) || (!isVouching && i === 2));

              return (
                <g key={i}>
                  <line
                    x1={x1}
                    y1={108}
                    x2={x2}
                    y2={108}
                    stroke={brokenSegment ? 'var(--accent-crimson)' : accent}
                    strokeWidth="3.5"
                    strokeDasharray={brokenSegment ? '4 6' : '9 7'}
                    className={
                      brokenSegment
                        ? ''
                        : isVouching
                          ? 'svg-flow-reverse'
                          : 'svg-flow-forward'
                    }
                  />
                  {brokenSegment ? (
                    <g>
                      <circle cx={(x1 + x2) / 2} cy={108} r="13" fill="var(--accent-crimson)" />
                      <text
                        x={(x1 + x2) / 2}
                        y={113}
                        textAnchor="middle"
                        fill="#FFFFFF"
                        fontWeight="900"
                        fontSize="14"
                      >
                        ✕
                      </text>
                    </g>
                  ) : isVouching ? (
                    <polygon points={`${x1},108 ${x1 + 10},102 ${x1 + 10},114`} fill={accent} />
                  ) : (
                    <polygon points={`${x2},108 ${x2 - 10},102 ${x2 - 10},114`} fill={accent} />
                  )}
                </g>
              );
            })}

            {/* 4 Document/Accounting Nodes */}
            {NODES.map((n, idx) => {
              const isStart = (isVouching && idx === 3) || (!isVouching && idx === 0);
              const isBrokenNode =
                isFraud && ((isVouching && idx === 0) || (!isVouching && idx === 3));

              return (
                <g key={n.id}>
                  <rect
                    x={n.x - 14}
                    y={62}
                    width={160}
                    height={92}
                    rx={12}
                    fill={
                      isBrokenNode
                        ? 'var(--accent-crimson-soft)'
                        : isStart
                          ? isVouching
                            ? 'var(--accent-cobalt-soft)'
                            : 'var(--accent-emerald-soft)'
                          : 'var(--bg-elevated)'
                    }
                    stroke={
                      isBrokenNode
                        ? 'var(--accent-crimson)'
                        : isStart
                          ? accent
                          : 'var(--border-strong)'
                    }
                    strokeWidth={isStart || isBrokenNode ? 2.5 : 1.5}
                  />
                  <text
                    x={n.x + 66}
                    y={84}
                    textAnchor="middle"
                    fontFamily="var(--font-mono)"
                    fontWeight="700"
                    fontSize="10.5"
                    fill={isBrokenNode ? 'var(--accent-crimson-text)' : accent}
                  >
                    {isStart ? '★ TITIK MULAI' : isBrokenNode ? '⚠ TIDAK DITEMUKAN!' : n.code}
                  </text>
                  <text
                    x={n.x + 66}
                    y={108}
                    textAnchor="middle"
                    fontFamily="var(--font-sans)"
                    fontWeight="800"
                    fontSize="13.5"
                    fill="var(--text-primary)"
                  >
                    {n.title}
                  </text>
                  <text
                    x={n.x + 66}
                    y={130}
                    textAnchor="middle"
                    fontFamily="var(--font-sans)"
                    fontSize="10.5"
                    fill="var(--text-muted)"
                  >
                    {n.sub}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Result Box */}
        {isFraud ? (
          <div className="callout callout-crimson" style={{ marginBottom: 14 }}>
            <div style={{ fontWeight: 800, fontSize: 14, display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
              <FileWarning size={17} />
              {isVouching
                ? 'TEMUAN FRAUD / OVERSTATEMENT: Penjualan Fiktif Terdeteksi!'
                : 'TEMUAN UNDERSTATEMENT: Barang Sudah Keluar / Diterima Tapi Lupa Dijurnal!'}
            </div>
            <p style={{ fontSize: 13.5, lineHeight: 1.6, marginBottom: 10 }}>
              {isVouching
                ? 'Auditor mengambil sampel Jurnal Penjualan Rp1,2 M tanggal 30 Desember di GL (D1.W). Saat di-vouching ke gudang, TIDAK ADA Surat Jalan (DO) bertanda tangan penerima maupun bukti kirim kurir (atau barang baru dikirim 3 Januari). Kesimpulan: Asersi Occurrence gagal!'
                : 'Auditor mengambil sampel Surat Jalan (DO) #DO-882 tanggal 29 Desember senilai Rp850 juta dari catatan satpam/gudang. Saat di-tracing maju ke Sales Journal & GL, transaksi TIDAK TERCATAT sama sekali di Desember! Kesimpulan: Asersi Completeness gagal!'}
            </p>
            <div className="journal-box">
              <div style={{ fontSize: 11, fontWeight: 800, color: 'var(--accent-crimson-text)', marginBottom: 6 }}>
                USULAN AJE AUDIT (D15.B):
              </div>
              {isVouching ? (
                <>
                  <div className="journal-line">
                    <span className="journal-dr">Dr. Pendapatan Penjualan (Membalik Penjualan Fiktif)</span>
                    <span className="num">Rp1.200.000.000</span>
                  </div>
                  <div className="journal-line" style={{ paddingLeft: 20 }}>
                    <span className="journal-cr">Cr. Piutang Usaha</span>
                    <span className="num">Rp1.200.000.000</span>
                  </div>
                </>
              ) : (
                <>
                  <div className="journal-line">
                    <span className="journal-dr">Dr. Piutang Usaha (Mengakui Pengiriman Des yang Terlewat)</span>
                    <span className="num">Rp850.000.000</span>
                  </div>
                  <div className="journal-line" style={{ paddingLeft: 20 }}>
                    <span className="journal-cr">Cr. Pendapatan Penjualan</span>
                    <span className="num">Rp850.000.000</span>
                  </div>
                </>
              )}
            </div>
          </div>
        ) : (
          <div className="callout callout-emerald" style={{ marginBottom: 14 }}>
            <div style={{ fontWeight: 800, fontSize: 14, display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
              <CheckCircle2 size={16} />
              {isVouching
                ? 'Vouching Clean: Angka GL Didukung Dokumen Sumber Asli (Tickmark: V)'
                : 'Tracing Clean: Seluruh Dokumen Sumber Tercatat Lengkap di GL (Tickmark: V / GL)'}
            </div>
            <p style={{ fontSize: 13.5, lineHeight: 1.6 }}>
              {isVouching
                ? 'Setiap transaksi yang tercatat di Laporan Keuangan & GL terbukti benar-benar terjadi dan sah secara ekonomis (Asersi Occurrence / Existence terpenuhi).'
                : 'Seluruh pengiriman/penerimaan fisik di gudang telah terbit fakturnya dan masuk ke Buku Besar pada periode yang tepat (Asersi Completeness terpenuhi).'}
            </p>
          </div>
        )}

        <DepthBlock label="Aturan Emas Directional Testing (Ujian CPA & Praktik Big 4)">
          <div className="table-scroll-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Dimensi</th>
                  <th>Vouching (Mundur ◀)</th>
                  <th>Tracing (Maju ▶)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Arah Pengujian</strong></td>
                  <td>Laporan Keuangan / GL → Sub-Ledger → Dokumen Sumber</td>
                  <td>Dokumen Sumber (DO/GRN) → Sub-Ledger → GL / LK</td>
                </tr>
                <tr>
                  <td><strong>Asersi Utama</strong></td>
                  <td><span className="badge badge-cobalt">Existence / Occurrence</span></td>
                  <td><span className="badge badge-emerald">Completeness</span></td>
                </tr>
                <tr>
                  <td><strong>Mencegah Risiko</strong></td>
                  <td><strong>Overstatement</strong> (Aset & Pendapatan digelembungkan)</td>
                  <td><strong>Understatement</strong> (Utang & Beban disembunyikan)</td>
                </tr>
                <tr>
                  <td><strong>Stock Opname</strong></td>
                  <td>Sheet-to-Floor (Daftar Stok → Fisik Gudang)</td>
                  <td>Floor-to-Sheet (Fisik Gudang → Daftar Stok)</td>
                </tr>
                <tr>
                  <td><strong>Contoh KKP KAP</strong></td>
                  <td>D1.W (Vouching Sales GL ke DO), D1.J (Vouching Capex ke Invoice)</td>
                  <td>D1.N (SURL: Pembayaran Jan → AP Des), D1.G (Floor-to-Sheet)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </DepthBlock>
      </div>
    </div>
  );
}
