import React, { useState, useMemo } from 'react';
import { Calculator, Download, Sparkles, Table2 } from 'lucide-react';

const fmt = (n) => `Rp${Math.round(n).toLocaleString('id-ID')}`;

function exportCsv(filename, headers, rows) {
  const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const csv = [headers.map(esc).join(','), ...rows.map((r) => r.map(esc).join(','))].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

const DEFAULT_ECL_BUCKETS = [
  { id: 'curr', bucket: 'Belum Jatuh Tempo (Current)', grossAr: 18500, histRate: 0.5 },
  { id: 'b30', bucket: 'Lewat 1–30 Hari', grossAr: 5400, histRate: 1.5 },
  { id: 'b60', bucket: 'Lewat 31–60 Hari', grossAr: 2100, histRate: 5.0 },
  { id: 'b90', bucket: 'Lewat 61–90 Hari', grossAr: 950, histRate: 18.0 },
  { id: 'b90p', bucket: 'Lewat > 90 Hari (Macet)', grossAr: 820, histRate: 65.0 },
];

export default function PsakScheduleBuilderLab() {
  const [mode, setMode] = useState('psak116'); // 'psak116' | 'psak109'

  // PSAK 116 State (in Rp Juta)
  const [annualRent, setAnnualRent] = useState(500);
  const [years, setYears] = useState(4);
  const [ibr, setIbr] = useState(8.5);
  const [timing, setTiming] = useState('end'); // 'end' (ordinary annuity) | 'start' (annuity due)

  // PSAK 109 ECL State (in Rp Juta)
  const [buckets, setBuckets] = useState(DEFAULT_ECL_BUCKETS);
  const [macroFactor, setMacroFactor] = useState(1.1); // Forward-looking adjustment (e.g. +10%)
  const [existingCkpn, setExistingCkpn] = useState(540);

  // PSAK 116 Amortization Schedule
  const leaseCalc = useMemo(() => {
    const r = Math.max(0.001, ibr / 100);
    const n = Math.min(10, Math.max(1, Math.round(years)));
    const pmt = Math.max(0, annualRent);

    // PV of Lease Payments
    let pv = 0;
    for (let t = 1; t <= n; t++) {
      const exp = timing === 'start' ? t - 1 : t;
      pv += pmt / Math.pow(1 + r, exp);
    }

    const depPerYear = pv / n;
    let openLiab = pv;
    let rouNet = pv;
    const schedule = [];

    for (let yr = 1; yr <= n; yr++) {
      let interest = 0;
      let principal = 0;
      let closeLiab = 0;

      if (timing === 'start') {
        const afterPmt = Math.max(0, openLiab - pmt);
        interest = yr < n ? afterPmt * r : 0;
        principal = pmt;
        closeLiab = Math.max(0, afterPmt + interest);
      } else {
        interest = openLiab * r;
        principal = pmt - interest;
        closeLiab = Math.max(0, openLiab - principal);
      }
      if (yr === n) closeLiab = 0;
      rouNet = Math.max(0, rouNet - depPerYear);

      schedule.push({
        year: yr,
        openLiab,
        interest,
        payment: pmt,
        principal: timing === 'start' ? pmt - (yr > 1 ? schedule[yr - 2].interest : 0) : principal,
        closeLiab,
        rouDep: depPerYear,
        rouNet: yr === n ? 0 : rouNet,
      });
      openLiab = closeLiab;
    }

    // Current portion at initial recognition (Principal paid in Year 1)
    const y1Current = schedule[0] ? Math.min(pv, pv - schedule[0].closeLiab) : pv;
    const y1NonCurrent = Math.max(0, pv - y1Current);

    return { pv, depPerYear, schedule, y1Current, y1NonCurrent };
  }, [annualRent, years, ibr, timing]);

  // PSAK 109 ECL Calculation
  const eclCalc = useMemo(() => {
    const rows = buckets.map((b) => {
      const adjRate = Math.min(100, b.histRate * macroFactor);
      const ecl = (b.grossAr * adjRate) / 100;
      return { ...b, adjRate, ecl };
    });
    const totalAr = rows.reduce((s, x) => s + x.grossAr, 0);
    const totalEcl = rows.reduce((s, x) => s + x.ecl, 0);
    const ajeDiff = totalEcl - existingCkpn;
    return { rows, totalAr, totalEcl, ajeDiff };
  }, [buckets, macroFactor, existingCkpn]);

  const updateBucket = (id, field, val) => {
    setBuckets((prev) =>
      prev.map((b) => (b.id === id ? { ...b, [field]: Math.max(0, Number(val) || 0) } : b))
    );
  };

  const downloadLeaseCsv = () => {
    exportCsv(
      'D1_J90_Schedule_PSAK116_Sewa_ROU.csv',
      ['Tahun', 'Liabilitas_Awal_Jt', 'Beban_Bunga_Jt', 'Pembayaran_Sewa_Jt', 'Liabilitas_Akhir_Jt', 'Penyusutan_ROU_Jt', 'NBV_ROU_Akhir_Jt'],
      leaseCalc.schedule.map((s) => [
        `Tahun ${s.year}`,
        s.openLiab.toFixed(2),
        s.interest.toFixed(2),
        s.payment.toFixed(2),
        s.closeLiab.toFixed(2),
        s.rouDep.toFixed(2),
        s.rouNet.toFixed(2),
      ])
    );
  };

  const downloadEclCsv = () => {
    exportCsv(
      'D1_E40F_Provision_Matrix_PSAK109_ECL.csv',
      ['Bucket_Umur_Piutang', 'Saldo_Piutang_Bruto_Jt', 'Historical_Loss_Pct', 'Adjusted_ECL_Rate_Pct', 'Required_CKPN_Jt'],
      eclCalc.rows.map((r) => [r.bucket, r.grossAr, r.histRate, r.adjRate.toFixed(2), r.ecl.toFixed(2)])
    );
  };

  return (
    <div className="card" style={{ padding: 22, display: 'grid', gap: 18 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, flexWrap: 'wrap' }}>
        <div>
          <span className="eyebrow" style={{ color: 'var(--accent-emerald-text)' }}>
            Boss Tool · Schedule Builder + 1-Klik Export Excel (.CSV) untuk KKP D1.J90 & D1.E40.F
          </span>
          <h2 style={{ fontSize: 19, fontWeight: 800, display: 'flex', alignItems: 'center', gap: 8, marginTop: 4 }}>
            <Table2 size={20} style={{ color: 'var(--accent-cobalt)', flexShrink: 0 }} />
            Kalkulator Schedule PSAK 116 (Sewa ROU) & PSAK 109 (ECL Piutang)
          </h2>
          <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', marginTop: 4 }}>
            Dua schedule paling bikin begadang saat busy season! Masukkan parameter kontrak/aging → langsung muncul tabel lengkap, jurnal otomatis, dan tombol <strong>Download .CSV (Buka di Excel)</strong>!
          </p>
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`btn ${mode === 'psak116' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setMode('psak116')}
          >
            <Calculator size={15} /> PSAK 116 · Sewa ROU (D1.J90)
          </button>
          <button
            type="button"
            className={`btn ${mode === 'psak109' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setMode('psak109')}
          >
            <Sparkles size={15} /> PSAK 109 · ECL Piutang (D1.E40.F)
          </button>
        </div>
      </div>

      {/* MODE 1: PSAK 116 LEASE SCHEDULE */}
      {mode === 'psak116' && (
        <div style={{ display: 'grid', gap: 16 }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 170px), 1fr))',
              gap: 10,
              padding: 14,
              borderRadius: 'var(--radius-md)',
              background: 'var(--bg-surface)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <div>
              <label style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>
                Sewa per Tahun (Rp Juta)
              </label>
              <input
                type="number"
                min={1}
                value={annualRent}
                onChange={(e) => setAnnualRent(Math.max(0, Number(e.target.value) || 0))}
                style={{ width: '100%', padding: '7px 9px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-strong)', background: 'var(--bg-elevated)', color: 'var(--text-primary)', fontFamily: 'var(--font-mono)' }}
              />
            </div>
            <div>
              <label style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>
                Tenor Sewa (1–10 Tahun)
              </label>
              <input
                type="number"
                min={1}
                max={10}
                value={years}
                onChange={(e) => setYears(Math.min(10, Math.max(1, Number(e.target.value) || 1)))}
                style={{ width: '100%', padding: '7px 9px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-strong)', background: 'var(--bg-elevated)', color: 'var(--text-primary)', fontFamily: 'var(--font-mono)' }}
              />
            </div>
            <div>
              <label style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>
                Diskonto IBR (% per Tahun)
              </label>
              <input
                type="number"
                step={0.5}
                min={0.5}
                max={30}
                value={ibr}
                onChange={(e) => setIbr(Math.max(0.5, Number(e.target.value) || 0.5))}
                style={{ width: '100%', padding: '7px 9px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-strong)', background: 'var(--bg-elevated)', color: 'var(--text-primary)', fontFamily: 'var(--font-mono)' }}
              />
            </div>
            <div>
              <label style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>
                Waktu Pembayaran Sewa
              </label>
              <select
                value={timing}
                onChange={(e) => setTiming(e.target.value)}
                style={{ width: '100%', padding: '7px 9px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-strong)', background: 'var(--bg-elevated)', color: 'var(--text-primary)', fontSize: 13 }}
              >
                <option value="end">Akhir Tahun (In Arrears)</option>
                <option value="start">Awal Tahun (In Advance)</option>
              </select>
            </div>
          </div>

          {/* Summary KPIs */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 165px), 1fr))', gap: 10 }}>
            <div className="card" style={{ padding: 13 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)' }}>Nilai Awal ROU & Lease Liability</div>
              <div className="num" style={{ fontSize: 18, fontWeight: 800, color: 'var(--accent-cobalt)' }}>{fmt(leaseCalc.pv)} jt</div>
            </div>
            <div className="card" style={{ padding: 13 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)' }}>Penyusutan ROU / Tahun</div>
              <div className="num" style={{ fontSize: 18, fontWeight: 800 }}>{fmt(leaseCalc.depPerYear)} jt</div>
            </div>
            <div className="card" style={{ padding: 13 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)' }}>Bagian Lancar Awal (JP)</div>
              <div className="num" style={{ fontSize: 18, fontWeight: 800, color: 'var(--accent-gold-text)' }}>{fmt(leaseCalc.y1Current)} jt</div>
            </div>
            <div className="card" style={{ padding: 13 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)' }}>Bagian Jangka Panjang</div>
              <div className="num" style={{ fontSize: 18, fontWeight: 800, color: 'var(--accent-emerald-text)' }}>{fmt(leaseCalc.y1NonCurrent)} jt</div>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
            <strong style={{ fontSize: 14 }}>Tabel Amortisasi Liabilitas Sewa & ROU (Satuan: Rp Juta)</strong>
            <button type="button" className="btn btn-primary" style={{ fontSize: 12.5, padding: '7px 13px' }} onClick={downloadLeaseCsv}>
              <Download size={14} /> Download Schedule ke Excel (.CSV)
            </button>
          </div>

          <div className="table-scroll-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Tahun</th>
                  <th style={{ textAlign: 'right' }}>Liabilitas Awal</th>
                  <th style={{ textAlign: 'right' }}>Beban Bunga ({ibr}%)</th>
                  <th style={{ textAlign: 'right' }}>Bayar Sewa</th>
                  <th style={{ textAlign: 'right' }}>Liabilitas Akhir</th>
                  <th style={{ textAlign: 'right' }}>Penyusutan ROU</th>
                  <th style={{ textAlign: 'right' }}>NBV ROU Akhir</th>
                </tr>
              </thead>
              <tbody>
                {leaseCalc.schedule.map((s) => (
                  <tr key={s.year}>
                    <td style={{ fontWeight: 800 }}>Tahun {s.year}</td>
                    <td className="num" style={{ textAlign: 'right' }}>{s.openLiab.toFixed(1)}</td>
                    <td className="num" style={{ textAlign: 'right', color: 'var(--accent-crimson-text)' }}>{s.interest.toFixed(1)}</td>
                    <td className="num" style={{ textAlign: 'right' }}>{s.payment.toFixed(1)}</td>
                    <td className="num" style={{ textAlign: 'right', fontWeight: 800 }}>{s.closeLiab.toFixed(1)}</td>
                    <td className="num" style={{ textAlign: 'right' }}>{s.rouDep.toFixed(1)}</td>
                    <td className="num" style={{ textAlign: 'right', color: 'var(--accent-cobalt)' }}>{s.rouNet.toFixed(1)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="journal-box">
            <div style={{ fontSize: 11.5, fontWeight: 800, color: 'var(--accent-cobalt)', marginBottom: 6 }}>
              JURNAL AWAL KONTRAK SEWA (PSAK 116 — D1.J90):
            </div>
            <div className="journal-line">
              <span className="journal-dr">Dr. Aset Hak-Guna (ROU Asset)</span>
              <span className="num">{fmt(leaseCalc.pv)} jt</span>
            </div>
            <div className="journal-line" style={{ paddingLeft: 18 }}>
              <span className="journal-cr">Cr. Liabilitas Sewa — Jangka Pendek</span>
              <span className="num">{fmt(leaseCalc.y1Current)} jt</span>
            </div>
            <div className="journal-line" style={{ paddingLeft: 18 }}>
              <span className="journal-cr">Cr. Liabilitas Sewa — Jangka Panjang</span>
              <span className="num">{fmt(leaseCalc.y1NonCurrent)} jt</span>
            </div>
          </div>
        </div>
      )}

      {/* MODE 2: PSAK 109 ECL PROVISION MATRIX */}
      {mode === 'psak109' && (
        <div style={{ display: 'grid', gap: 16 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))', gap: 10, padding: 14, borderRadius: 'var(--radius-md)', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)' }}>
            <div>
              <label style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>
                Forward-Looking Macro Multiplier (e.g. 1.10 = +10% risiko ekonomi)
              </label>
              <input
                type="number"
                step={0.05}
                min={0.5}
                max={2.5}
                value={macroFactor}
                onChange={(e) => setMacroFactor(Math.max(0.5, Number(e.target.value) || 1))}
                style={{ width: '100%', padding: '7px 9px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-strong)', background: 'var(--bg-elevated)', color: 'var(--text-primary)', fontFamily: 'var(--font-mono)' }}
              />
            </div>
            <div>
              <label style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>
                Saldo CKPN Klien Saat Ini di TB (Rp Juta)
              </label>
              <input
                type="number"
                min={0}
                value={existingCkpn}
                onChange={(e) => setExistingCkpn(Math.max(0, Number(e.target.value) || 0))}
                style={{ width: '100%', padding: '7px 9px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-strong)', background: 'var(--bg-elevated)', color: 'var(--text-primary)', fontFamily: 'var(--font-mono)' }}
              />
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
            <strong style={{ fontSize: 14 }}>Editable Provision Matrix PSAK 109 (Ubah Angka Piutang & Historical Loss %)</strong>
            <button type="button" className="btn btn-primary" style={{ fontSize: 12.5, padding: '7px 13px' }} onClick={downloadEclCsv}>
              <Download size={14} /> Download ECL Matrix ke Excel (.CSV)
            </button>
          </div>

          <div className="table-scroll-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Bucket Umur Piutang</th>
                  <th style={{ textAlign: 'right' }}>Piutang Bruto (Rp Jt)</th>
                  <th style={{ textAlign: 'right' }}>Historical Loss (%)</th>
                  <th style={{ textAlign: 'right' }}>Adjusted Rate (×{macroFactor.toFixed(2)})</th>
                  <th style={{ textAlign: 'right' }}>Required CKPN (Rp Jt)</th>
                </tr>
              </thead>
              <tbody>
                {eclCalc.rows.map((r) => (
                  <tr key={r.id}>
                    <td style={{ fontWeight: 700 }}>{r.bucket}</td>
                    <td style={{ textAlign: 'right' }}>
                      <input
                        type="number"
                        min={0}
                        value={r.grossAr}
                        onChange={(e) => updateBucket(r.id, 'grossAr', e.target.value)}
                        style={{ width: 95, textAlign: 'right', padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border-strong)', background: 'var(--bg-elevated)', color: 'var(--text-primary)', fontFamily: 'var(--font-mono)' }}
                      />
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <input
                        type="number"
                        step={0.5}
                        min={0}
                        max={100}
                        value={r.histRate}
                        onChange={(e) => updateBucket(r.id, 'histRate', e.target.value)}
                        style={{ width: 72, textAlign: 'right', padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border-strong)', background: 'var(--bg-elevated)', color: 'var(--text-primary)', fontFamily: 'var(--font-mono)' }}
                      />
                    </td>
                    <td className="num" style={{ textAlign: 'right', color: 'var(--accent-cobalt)' }}>{r.adjRate.toFixed(2)}%</td>
                    <td className="num" style={{ textAlign: 'right', fontWeight: 800 }}>{r.ecl.toFixed(1)}</td>
                  </tr>
                ))}
                <tr style={{ background: 'var(--bg-surface)', fontWeight: 800 }}>
                  <td>TOTAL PIUTANG & REQUIRED CKPN</td>
                  <td className="num" style={{ textAlign: 'right' }}>{eclCalc.totalAr.toLocaleString('id-ID')}</td>
                  <td />
                  <td className="num" style={{ textAlign: 'right' }}>
                    {eclCalc.totalAr > 0 ? `${((eclCalc.totalEcl / eclCalc.totalAr) * 100).toFixed(2)}%` : '0%'}
                  </td>
                  <td className="num" style={{ textAlign: 'right', color: 'var(--accent-crimson-text)' }}>{eclCalc.totalEcl.toFixed(1)}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="journal-box">
            <div style={{ fontSize: 11.5, fontWeight: 800, color: 'var(--accent-cobalt)', marginBottom: 6 }}>
              USULAN AJE-04 OTOMATIS (Required {eclCalc.totalEcl.toFixed(1)} jt vs Buku Klien {existingCkpn} jt):
            </div>
            {Math.abs(eclCalc.ajeDiff) < 0.5 ? (
              <div style={{ fontSize: 13, color: 'var(--accent-emerald-text)', fontWeight: 700 }}>
                ✓ Saldo CKPN klien sudah mencukupi — tidak diperlukan AJE tambahan!
              </div>
            ) : eclCalc.ajeDiff > 0 ? (
              <>
                <div className="journal-line">
                  <span className="journal-dr">Dr. Beban Kerugian Penurunan Nilai Piutang (ECL)</span>
                  <span className="num">Rp{eclCalc.ajeDiff.toFixed(1)} jt</span>
                </div>
                <div className="journal-line" style={{ paddingLeft: 18 }}>
                  <span className="journal-cr">Cr. Cadangan Kerugian Penurunan Nilai — Piutang Usaha</span>
                  <span className="num">Rp{eclCalc.ajeDiff.toFixed(1)} jt</span>
                </div>
              </>
            ) : (
              <>
                <div className="journal-line">
                  <span className="journal-dr">Dr. Cadangan Kerugian Penurunan Nilai — Piutang Usaha</span>
                  <span className="num">Rp{Math.abs(eclCalc.ajeDiff).toFixed(1)} jt</span>
                </div>
                <div className="journal-line" style={{ paddingLeft: 18 }}>
                  <span className="journal-cr">Cr. Pemulihan Kerugian Penurunan Nilai Piutang (P&L)</span>
                  <span className="num">Rp{Math.abs(eclCalc.ajeDiff).toFixed(1)} jt</span>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
