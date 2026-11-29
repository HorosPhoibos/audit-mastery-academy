import React, { useState } from 'react';
import { FileSpreadsheet, Copy, Check, Keyboard, Zap } from 'lucide-react';

const EXCEL_FORMULAS = [
  {
    kkp: 'Lead Schedule (D1.D–D1.X)',
    title: '1. XLOOKUP Anti-#N/A: Tarik Angka Trial Balance ke Lead Schedule',
    formula: '=XLOOKUP(A6, TB!$A:$A, TB!$E:$E, 0)',
    why: 'Jauh lebih aman daripada VLOOKUP karena tidak rusak kalau kolom disisipkan, dan otomatis memberi angka 0 jika akun tidak ada di TB!',
    proTip: 'Selalu bungkus kolom link TB ke warna font HIJAU dan cek selisih SUM(Lead) − SUM(TB) = 0.',
  },
  {
    kkp: 'D6 (JET) & Tie-Out GL',
    title: '2. SUMIFS: Buktikan Kelengkapan Full GL (Opening + Mutasi = Closing TB)',
    formula: '=SUMIFS(GL!$F:$F, GL!$B:$B, A6) - SUMIFS(GL!$G:$G, GL!$B:$B, A6)',
    why: 'Wajib sebelum menjalankan Journal Entry Testing (SA 240)! Kolom F = Debit GL, Kolom G = Kredit GL, Kolom B = Nomor CoA.',
    proTip: 'Jika Opening TB + Net Mutasi GL − Closing TB ≠ Rp0, STOP! Full GL klien tidak lengkap — minta ekspor ulang!',
  },
  {
    kkp: 'D1.E (Piutang) & D1.N (Utang)',
    title: '3. Aging Bucket Otomatis (0–30 / 31–60 / 61–90 / >90 Hari)',
    formula: '=IFS(($B$2-D6)<=0,"Belum Jatuh Tempo", ($B$2-D6)<=30,"1-30 Hari", ($B$2-D6)<=60,"31-60 Hari", ($B$2-D6)<=90,"61-90 Hari", TRUE,">90 Hari")',
    why: 'Sel $B$2 = 31/12/2025, D6 = Tanggal Jatuh Tempo. Jangan pernah percaya buta tabel aging klien (IPE SA 500) — hitung ulang pakai rumus ini!',
    proTip: 'Cocokkan hasil PivotTable aging rekalkulasimu dengan aging klien untuk memvalidasi dasar perhitungan CKPN PSAK 109!',
  },
  {
    kkp: 'D1.B / E2 Analytical Review',
    title: '4. Auto-Flag Materiality & Threshold Investigasi (OM / PM / SUM)',
    formula: '=IF(ABS(G6)>=$C$3,"WAJIB INVESTIGASI (>PM)", IF(ABS(G6)>=$C$4,"Catat ke SAD (>SUM)","Trivial"))',
    why: 'Otomatis menandai akun/varians yang melampaui Performance Materiality ($C$3) atau Clearly Trivial ($C$4) tanpa cek manual satu per satu.',
    proTip: 'Gabungkan dengan Conditional Formatting (merah untuk >PM) agar Manager langsung senang melihat KKP kamu!',
  },
  {
    kkp: 'D1.J (Aset Tetap) & D1.Q (Bunga)',
    title: '5. Rekalkulasi Penyusutan Bulanan Pro-Rata & Accrued Interest Harian',
    formula: '=ROUND((Cost - Salvage) / (UsefulLife_Yrs * 12) * Months_In_Year, 0)',
    why: 'Untuk rekalkulasi penyusutan garis lurus (PSAK 216). Untuk Accrued Interest Pinjaman Bank (D1.Q70): =Principal * Rate * (EndDate - LastPayDate) / 365.',
    proTip: 'Cek apakah bank memakai basis Actual/360 (lazim di perbankan Indonesia!) atau Actual/365 di Perjanjian Kredit!',
  },
  {
    kkp: 'D1.N / D1.W Deteksi Fraud',
    title: '6. COUNTIF: Tangkap Double Payment & Nomor Faktur Duplikat!',
    formula: '=IF(COUNTIF($C$2:$C$5000, C2)>1, "DUPLIKAT — CEK FRAUD!", "OK")',
    why: 'Dalam 3 detik langsung mendeteksi pembayaran ganda ke vendor yang sama atau nomor invoice fiktif yang diinput dua kali di Desember!',
    proTip: 'Buat juga kunci gabungan `=VendorID & "_" & Amount & "_" & Date` lalu cek COUNTIF-nya!',
  },
];

const EXCEL_SHORTCUTS = [
  { win: 'Alt + =', mac: 'Cmd + Shift + T', action: 'AutoSum cepat (Footing ^ dalam 0,5 detik!)' },
  { win: 'Ctrl + Shift + L', mac: 'Cmd + Shift + F', action: 'Aktifkan / Matikan Filter tabel' },
  { win: 'F4', mac: 'Cmd + T', action: 'Kunci referensi sel absolut ($A$1)' },
  { win: 'Ctrl + [', mac: 'Ctrl + [', action: 'Lompat langsung ke sel sumber formula (Trace Precedents!)' },
  { win: 'Alt → H → O → I', mac: 'Format → AutoFit', action: 'Rapikan lebar kolom otomatis (anti ####)' },
  { win: 'Ctrl + Shift + 1', mac: 'Ctrl + Shift + 1', action: 'Format angka ribuan rapi (1,250,000.00)' },
  { win: 'Alt → N → V', mac: 'Insert PivotTable', action: 'Buat PivotTable instan (Tie-out GL & Aging)' },
  { win: 'Ctrl + Arrow', mac: 'Cmd + Arrow', action: 'Lompat ke ujung tabel ribuan baris tanpa scroll mouse!' },
];

export default function ExcelAuditLab() {
  const [copiedIdx, setCopiedIdx] = useState(null);

  const handleCopy = async (text, idx) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIdx(idx);
      setTimeout(() => setCopiedIdx(null), 1800);
    } catch {
      setCopiedIdx(null);
    }
  };

  return (
    <div style={{ display: 'grid', gap: 20 }}>
      <div className="card" style={{ padding: 22, display: 'grid', gap: 16 }}>
        <div>
          <span className="eyebrow" style={{ color: 'var(--accent-emerald-text)' }}>
            Senjata Harian Technical Assistant · Kerja 5× Lebih Cepat di Excel!
          </span>
          <h2 style={{ fontSize: 19, fontWeight: 800, display: 'flex', alignItems: 'center', gap: 8, marginTop: 4 }}>
            <FileSpreadsheet size={20} style={{ color: 'var(--accent-emerald)', flexShrink: 0 }} />
            6 Rumus Excel Wajib Auditor KAP (Klik untuk Salin!)
          </h2>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginTop: 4 }}>
            80% waktumu di tahun pertama ada di Excel. Kuasai 6 rumus ini agar rekonsiliasi TB, aging piutang, JET, dan rekalkulasi selesai dalam hitungan menit tanpa kesalahan manual!
          </p>
        </div>

        <div style={{ display: 'grid', gap: 14 }}>
          {EXCEL_FORMULAS.map((f, idx) => (
            <div
              key={f.title}
              style={{
                padding: 16,
                borderRadius: 'var(--radius-md)',
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-subtle)',
                display: 'grid',
                gap: 8,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                  <span className="badge badge-cobalt" style={{ fontFamily: 'var(--font-mono)' }}>{f.kkp}</span>
                  <strong style={{ fontSize: 14.5 }}>{f.title}</strong>
                </div>
                <button
                  type="button"
                  className="btn btn-secondary"
                  style={{ fontSize: 12, padding: '6px 11px' }}
                  onClick={() => handleCopy(f.formula, idx)}
                >
                  {copiedIdx === idx ? <><Check size={13} /> Tersalin!</> : <><Copy size={13} /> Salin Rumus</>}
                </button>
              </div>

              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 13,
                  padding: '10px 13px',
                  borderRadius: 'var(--radius-sm)',
                  background: 'var(--bg-elevated)',
                  border: '1px solid var(--border-strong)',
                  color: 'var(--accent-emerald-text)',
                  fontWeight: 700,
                  overflowWrap: 'anywhere',
                }}
              >
                {f.formula}
              </div>

              <div style={{ fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{f.why}</div>
              <div style={{ fontSize: 12.5, color: 'var(--accent-cobalt)', fontWeight: 600, display: 'flex', gap: 6, alignItems: 'flex-start' }}>
                <Zap size={14} style={{ flexShrink: 0, marginTop: 2 }} />
                <span><strong>Pro Tip:</strong> {f.proTip}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Shortcuts Cheat Sheet */}
      <div className="card" style={{ padding: 22 }}>
        <h3 style={{ fontSize: 17, fontWeight: 800, display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
          <Keyboard size={18} style={{ color: 'var(--accent-cobalt)' }} />
          8 Shortcut Excel Wajib Hafal (Anti-Mouse Ala Senior Big 4!)
        </h3>
        <div className="table-scroll-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Windows</th>
                <th>Mac</th>
                <th>Kegunaan di Kertas Kerja Audit</th>
              </tr>
            </thead>
            <tbody>
              {EXCEL_SHORTCUTS.map((s) => (
                <tr key={s.win}>
                  <td><kbd>{s.win}</kbd></td>
                  <td><kbd>{s.mac}</kbd></td>
                  <td style={{ fontSize: 13.5 }}>{s.action}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
