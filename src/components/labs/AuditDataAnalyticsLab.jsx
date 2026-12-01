import React, { useState, useMemo } from 'react';
import {
  Upload,
  Database,
  Download,
  AlertTriangle,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  BarChart3,
} from 'lucide-react';

const BENFORD_EXPECTED = [30.1, 17.6, 12.5, 9.7, 7.9, 6.7, 5.8, 5.1, 4.6];
const FRAUD_KEYWORDS = ['override', 'top-side', 'penyesuaian', 'reklas', 'direksi', 'manual', 'sementara', 'koreksi'];

// Deterministic realistic sample dataset (120 GL entries + 6 planted SA 240 anomalies!)
function generateSampleGL() {
  const rows = [];
  const accounts = [
    '4100-01 Penjualan Lokal',
    '1140-01 Piutang Usaha',
    '5100-01 Beban Pokok Penjualan',
    '6110-01 Beban Gaji & Tunjangan',
    '1120-01 Bank BCA Operasional',
    '2110-01 Utang Usaha',
    '6210-01 Beban Pemasaran',
    '1210-02 Mesin & Peralatan',
  ];
  const users = ['staff_acc1', 'staff_acc2', 'ap_clerk', 'ar_clerk', 'erp_auto'];
  const baseAmounts = [
    11450000, 12800000, 14350000, 16200000, 18900000, 19450000,
    21300000, 23750000, 26400000, 28100000, 31500000, 34200000,
    37800000, 42150000, 46900000, 51800000, 58400000, 63250000,
    74600000, 82900000, 91400000, 13400000, 15750000, 24800000,
  ];

  for (let i = 1; i <= 114; i++) {
    const month = String(((i - 1) % 12) + 1).padStart(2, '0');
    const dayNum = ((i * 7) % 26) + 1;
    const d = new Date(2025, Number(month) - 1, dayNum);
    // Avoid accidental weekends for normal entries
    if (d.getDay() === 0) d.setDate(d.getDate() + 1);
    if (d.getDay() === 6) d.setDate(d.getDate() + 2);
    const dateStr = d.toISOString().slice(0, 10);
    const amt = baseAmounts[i % baseAmounts.length] + ((i * 137000) % 900000);
    rows.push({
      jeId: `JE-2025-${String(i).padStart(4, '0')}`,
      date: dateStr,
      time: `${String(9 + (i % 8)).padStart(2, '0')}:${String((i * 11) % 60).padStart(2, '0')}`,
      user: users[i % users.length],
      account: accounts[i % accounts.length],
      amount: amt,
      desc: `Transaksi rutin operasional #${i}`,
    });
  }

  // 6 Planted High-Risk JET Anomalies (SA 240 — D6!)
  rows.push(
    { jeId: 'JE-2025-9901', date: '2025-12-28', time: '23:47', user: 'cfo_exec', account: '1210-02 Mesin & Peralatan', amount: 450000000, desc: 'Penyesuaian reklas biaya pemeliharaan akhir tahun (top-side)' },
    { jeId: 'JE-2025-9902', date: '2025-12-31', time: '23:55', user: 'cfo_exec', account: '4100-01 Penjualan Lokal', amount: 800000000, desc: 'Manual accrual penjualan akhir tahun arahan direksi' },
    { jeId: 'JE-2025-9903', date: '2025-12-27', time: '22:15', user: 'fin_mgr', account: '1140-01 Piutang Usaha', amount: 800000000, desc: 'Manual accrual penjualan akhir tahun arahan direksi' },
    { jeId: 'JE-2025-9904', date: '2025-12-21', time: '14:20', user: 'fin_mgr', account: '6210-01 Beban Pemasaran', amount: 85000000, desc: 'Koreksi sementara beban promosi Q4' },
    { jeId: 'JE-2025-9905', date: '2025-12-30', time: '02:10', user: 'cfo_exec', account: '5100-01 Beban Pokok Penjualan', amount: 800000000, desc: 'Override adjustment persediaan akhir' },
    { jeId: 'JE-2025-9906', date: '2025-12-29', time: '16:40', user: 'ap_clerk', account: '2110-01 Utang Usaha', amount: 85000000, desc: 'Pembayaran vendor PT Sinar (indikasi duplikat!)' }
  );

  return rows;
}

function parseCsvText(raw) {
  const lines = raw
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  if (lines.length < 2) return [];
  const delim = lines[0].includes(';') && !lines[0].includes(',') ? ';' : ',';
  const headers = lines[0].split(delim).map((h) => h.replace(/^"|"$/g, '').trim().toLowerCase());

  const findCol = (keys) => headers.findIndex((h) => keys.some((k) => h.includes(k)));
  const idxId = findCol(['je', 'id', 'no', 'ref', 'doc']);
  const idxDate = findCol(['date', 'tgl', 'tanggal']);
  const idxTime = findCol(['time', 'jam', 'waktu']);
  const idxUser = findCol(['user', 'creator', 'by', 'nama', 'pic']);
  const idxAcc = findCol(['account', 'akun', 'coa']);
  const idxAmt = findCol(['amount', 'nilai', 'nominal', 'debit', 'saldo', 'total']);
  const idxDesc = findCol(['desc', 'ket', 'uraian', 'memo', 'narasi']);

  const parsed = [];
  for (let i = 1; i < lines.length; i++) {
    const cols = lines[i].split(delim).map((c) => c.replace(/^"|"$/g, '').trim());
    const amtRaw = idxAmt >= 0 ? cols[idxAmt] : cols[cols.length - 1];
    const cleanNum = Number(String(amtRaw || '0').replace(/[^0-9.-]/g, ''));
    if (!Number.isFinite(cleanNum) || cleanNum === 0) continue;
    parsed.push({
      jeId: idxId >= 0 ? cols[idxId] : `ROW-${i}`,
      date: idxDate >= 0 ? cols[idxDate] : '2025-12-31',
      time: idxTime >= 0 ? cols[idxTime] : '10:00',
      user: idxUser >= 0 ? cols[idxUser] : 'unknown',
      account: idxAcc >= 0 ? cols[idxAcc] : 'Unmapped Account',
      amount: Math.abs(cleanNum),
      desc: idxDesc >= 0 ? cols[idxDesc] : '',
    });
  }
  return parsed;
}

function downloadCsv(filename, headers, rows) {
  const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const content = [headers.map(esc).join(','), ...rows.map((r) => r.map(esc).join(','))].join('\n');
  const blob = new Blob([content], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export default function AuditDataAnalyticsLab() {
  const [rows, setRows] = useState(() => generateSampleGL());
  const [sourceName, setSourceName] = useState('Sample Full GL — PT Nusantara Manufaktur (120 Baris)');
  const [uploadError, setUploadError] = useState('');
  const [filterFlag, setFilterFlag] = useState('ALL');

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError('');
    const reader = new FileReader();
    reader.onload = () => {
      const parsed = parseCsvText(String(reader.result || ''));
      if (parsed.length === 0) {
        setUploadError('CSV tidak terbaca — pastikan ada header kolom (misal: Date, Account, Amount, User, Description).');
        return;
      }
      setRows(parsed);
      setSourceName(`${file.name} (${parsed.length} baris — diproses 100% lokal!)`);
    };
    reader.readAsText(file);
  };

  const analysis = useMemo(() => {
    const digitCounts = Array(9).fill(0);
    const amountFreq = {};
    rows.forEach((r) => {
      const absStr = String(Math.abs(Math.round(r.amount))).replace(/^0+/, '');
      const d = Number(absStr[0]);
      if (d >= 1 && d <= 9) digitCounts[d - 1] += 1;
      const key = Math.round(r.amount);
      amountFreq[key] = (amountFreq[key] || 0) + 1;
    });

    const totalDigits = digitCounts.reduce((a, b) => a + b, 0) || 1;
    const benford = digitCounts.map((cnt, idx) => {
      const actual = (cnt / totalDigits) * 100;
      const expected = BENFORD_EXPECTED[idx];
      const diff = actual - expected;
      return { digit: idx + 1, count: cnt, actual, expected, diff, spike: Math.abs(diff) >= 4.5 };
    });

    const flagged = [];
    rows.forEach((r) => {
      const flags = [];
      const dt = new Date(r.date);
      if (!Number.isNaN(dt.getTime()) && (dt.getDay() === 0 || dt.getDay() === 6)) {
        flags.push('Weekend Posting');
      }
      const hr = Number(String(r.time || '').split(':')[0]);
      if (Number.isFinite(hr) && (hr >= 22 || hr <= 5)) {
        flags.push('Late-Night Posting');
      }
      if (r.amount >= 50000000 && r.amount % 5000000 === 0) {
        flags.push('Round Number ≥50jt');
      }
      const descLow = `${r.desc} ${r.user}`.toLowerCase();
      if (FRAUD_KEYWORDS.some((kw) => descLow.includes(kw)) || descLow.includes('cfo')) {
        flags.push('Keyword/Exec Override');
      }
      if (amountFreq[Math.round(r.amount)] >= 2 && r.amount >= 50000000) {
        flags.push('Duplicate High Amount');
      }
      if (flags.length > 0) {
        flagged.push({ ...r, flags, riskScore: flags.length });
      }
    });

    flagged.sort((a, b) => b.riskScore - a.riskScore || b.amount - a.amount);
    return { benford, flagged };
  }, [rows]);

  const visibleFlagged = useMemo(() => {
    if (filterFlag === 'ALL') return analysis.flagged;
    return analysis.flagged.filter((f) => f.flags.includes(filterFlag));
  }, [analysis.flagged, filterFlag]);

  const exportFlaggedCsv = () => {
    downloadCsv(
      'D6_JET_Anomalies_AuditMastery.csv',
      ['JE_ID', 'Date', 'Time', 'User', 'Account', 'Amount_IDR', 'Risk_Flags', 'Description'],
      visibleFlagged.map((r) => [r.jeId, r.date, r.time, r.user, r.account, r.amount, r.flags.join(' | '), r.desc])
    );
  };

  return (
    <div className="card" style={{ padding: 22, display: 'grid', gap: 18 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, flexWrap: 'wrap' }}>
        <div>
          <span className="eyebrow" style={{ color: 'var(--accent-cobalt)' }}>
            Boss Lab · Big-4 Audit Data Analytics (Ala EY Helix / PwC Halo · SA 240 D6 JET)
          </span>
          <h3 style={{ fontSize: 20, fontWeight: 800, marginTop: 4, display: 'flex', alignItems: 'center', gap: 8 }}>
            <BarChart3 size={21} style={{ color: 'var(--accent-cobalt)', flexShrink: 0 }} />
            Local CSV Full-GL JET Anomaly Scanner & Benford&apos;s Law Fraud Chart
          </h3>
          <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', marginTop: 4 }}>
            Unggah file <code>.csv</code> General Ledger klien (atau pakai sample 120 baris di bawah) — diproses <strong>100% OFFLINE di browser laptopmu</strong> (data klien TIDAK pernah dikirim ke server mana pun!).
          </p>
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <label className="btn btn-primary" style={{ cursor: 'pointer', fontSize: 12.5, padding: '8px 13px' }}>
            <Upload size={14} /> Upload CSV GL/TB
            <input type="file" accept=".csv,text/csv" onChange={handleFile} style={{ display: 'none' }} />
          </label>
          <button
            type="button"
            className="btn btn-secondary"
            style={{ fontSize: 12.5, padding: '8px 13px' }}
            onClick={() => {
              setRows(generateSampleGL());
              setSourceName('Sample Full GL — PT Nusantara Manufaktur (120 Baris)');
              setUploadError('');
            }}
          >
            <Database size={14} /> Muat Sample PT Nusantara
          </button>
        </div>
      </div>

      {/* Privacy & Dataset Banner */}
      <div className="callout callout-emerald" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap', fontSize: 12.5 }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <ShieldCheck size={16} /> <strong>100% Client-Side Private:</strong> Dataset aktif: <code>{sourceName}</code>
        </span>
        <span className="num" style={{ fontWeight: 800 }}>
          Total Baris: {rows.length} · Terdeteksi Anomali JET: {analysis.flagged.length}
        </span>
      </div>

      {uploadError && <div className="callout callout-crimson" style={{ fontSize: 13 }}>{uploadError}</div>}

      {/* BENFORD'S LAW FIRST-DIGIT CHART */}
      <div style={{ padding: 16, borderRadius: 'var(--radius-md)', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
          <div>
            <div style={{ fontWeight: 800, fontSize: 15 }}>Benford&apos;s Law First-Digit Distribution (Digit 1–9)</div>
            <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>
              Data keuangan alami mengikuti kurva Benford (digit 1 ≈ 30,1%, digit 8 ≈ 5,1%). Lonjakan tajam di <strong>Digit 8</strong> (merah) adalah sinyal klasik angka buatan manusia / round-number fraud!
            </div>
          </div>
          <div style={{ display: 'flex', gap: 10, fontSize: 11.5, fontWeight: 700 }}>
            <span style={{ color: 'var(--text-muted)' }}>■ Harapan Benford</span>
            <span style={{ color: 'var(--accent-cobalt)' }}>■ Aktual Normal</span>
            <span style={{ color: 'var(--accent-crimson-text)' }}>■ Anomali (&ge;4.5%)</span>
          </div>
        </div>

        <div className="svg-scroll-wrap">
          <svg viewBox="0 0 760 215" style={{ width: '100%', minWidth: 520, height: 'auto', display: 'block' }} role="img" aria-label="Grafik Benford Law digit 1 sampai 9">
            {[0, 10, 20, 30, 35].map((pct) => {
              const y = 175 - (pct / 38) * 145;
              return (
                <g key={pct}>
                  <line x1="42" y1={y} x2="740" y2={y} stroke="var(--border-subtle)" strokeWidth="1" />
                  <text x="34" y={y + 4} textAnchor="end" fontSize="10" fill="var(--text-muted)" fontFamily="var(--font-mono)">{pct}%</text>
                </g>
              );
            })}

            {analysis.benford.map((b, i) => {
              const xBase = 58 + i * 76;
              const expH = Math.min(145, (b.expected / 38) * 145);
              const actH = Math.min(145, (b.actual / 38) * 145);
              return (
                <g key={b.digit}>
                  {/* Expected Bar */}
                  <rect x={xBase} y={175 - expH} width="22" height={expH} rx="4" fill="var(--border-strong)" opacity="0.7" />
                  {/* Actual Bar */}
                  <rect
                    x={xBase + 25}
                    y={175 - actH}
                    width="24"
                    height={actH}
                    rx="4"
                    fill={b.spike ? 'var(--accent-crimson)' : 'var(--accent-cobalt)'}
                  />
                  <text x={xBase + 37} y={175 - actH - 5} textAnchor="middle" fontSize="10" fontWeight="800" fontFamily="var(--font-mono)" fill={b.spike ? 'var(--accent-crimson-text)' : 'var(--text-primary)'}>
                    {b.actual.toFixed(1)}%
                  </text>
                  <text x={xBase + 24} y="196" textAnchor="middle" fontSize="12" fontWeight="800" fontFamily="var(--font-mono)" fill="var(--text-primary)">
                    {b.digit}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      {/* FLAGGED JET ANOMALIES TABLE */}
      <div style={{ display: 'grid', gap: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {['ALL', 'Weekend Posting', 'Late-Night Posting', 'Round Number ≥50jt', 'Keyword/Exec Override', 'Duplicate High Amount'].map((fl) => (
              <button
                key={fl}
                type="button"
                className={`chip ${filterFlag === fl ? 'active' : ''}`}
                style={{ fontSize: 11.5 }}
                onClick={() => setFilterFlag(fl)}
              >
                {fl === 'ALL' ? `Semua Anomali (${analysis.flagged.length})` : fl}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="btn btn-primary"
            style={{ fontSize: 12, padding: '7px 12px' }}
            onClick={exportFlaggedCsv}
            disabled={visibleFlagged.length === 0}
          >
            <Download size={14} /> Export Temuan JET ke Excel (.CSV)
          </button>
        </div>

        {visibleFlagged.length === 0 ? (
          <div className="callout callout-emerald" style={{ fontSize: 13 }}>
            <CheckCircle2 size={15} style={{ verticalAlign: -2, marginRight: 6 }} />
            Tidak ada anomali untuk filter ini.
          </div>
        ) : (
          <div className="table-scroll-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>JE ID</th>
                  <th>Tanggal & Jam</th>
                  <th>User</th>
                  <th>Akun</th>
                  <th style={{ textAlign: 'right' }}>Nominal (Rp)</th>
                  <th>Bendera Risiko (SA 240 JET)</th>
                  <th>Deskripsi Jurnal</th>
                </tr>
              </thead>
              <tbody>
                {visibleFlagged.slice(0, 30).map((r) => (
                  <tr key={`${r.jeId}-${r.account}-${r.amount}`}>
                    <td className="num" style={{ fontWeight: 800, color: 'var(--accent-crimson-text)' }}>{r.jeId}</td>
                    <td className="num" style={{ fontSize: 12 }}>{r.date} · {r.time}</td>
                    <td style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>{r.user}</td>
                    <td style={{ fontSize: 12.5, fontWeight: 600 }}>{r.account}</td>
                    <td className="num" style={{ textAlign: 'right', fontWeight: 800 }}>{Math.round(r.amount).toLocaleString('id-ID')}</td>
                    <td>
                      <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                        {r.flags.map((fl) => (
                          <span key={fl} className="badge badge-crimson" style={{ fontSize: 10.5 }}>{fl}</span>
                        ))}
                      </div>
                    </td>
                    <td style={{ fontSize: 12.5, color: 'var(--text-secondary)' }}>{r.desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
