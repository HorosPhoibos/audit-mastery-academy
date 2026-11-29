import React, { useState } from 'react';
import { FileText, Copy, Check, Sparkles } from 'lucide-react';

const TEMPLATES = [
  { id: 'bank-conf', label: '1. Surat Konfirmasi Bank (SA 505)' },
  { id: 'ar-conf', label: '2. Konfirmasi Piutang Positif (SA 505)' },
  { id: 'wp-conc', label: '3. Kesimpulan KKP Stand-Alone (ID & EN)' },
  { id: 'rn-reply', label: '4. Balasan Review Note 3-Bagian' },
  { id: 'ml-finding', label: '5. Draft Temuan Management Letter (SA 265)' },
];

export default function AuditTemplateGenerator() {
  const [tpl, setTpl] = useState('bank-conf');
  const [client, setClient] = useState('PT Nusantara Manufaktur Tbk');
  const [fye, setFye] = useState('31 Desember 2025');
  const [counterparty, setCounterparty] = useState('PT Bank Mandiri (Persero) Tbk — Cabang Sudirman');
  const [amount, setAmount] = useState('Rp8.950.000.000');
  const [copied, setCopied] = useState(false);

  const generateText = () => {
    if (tpl === 'bank-conf') {
      return `PERIHAL: PERMINTAAN KONFIRMASI BANK STANDAR (SA 505)
Kepada Yth. Pimpinan Cabang ${counterparty}

Dengan hormat,
Sehubungan dengan audit laporan keuangan ${client} untuk tahun yang berakhir pada tanggal ${fye}, mohon kesediaan Bapak/Ibu untuk mengirimkan konfirmasi secara LANGSUNG kepada auditor independen kami (KAP [Nama KAP], alamat email resmi audit@[kap].co.id) atas informasi berikut per tanggal ${fye}:
1. Seluruh saldo rekening Giro, Tabungan, dan Deposito Berjangka (IDR & Valas), termasuk rekening bersaldo Rp0 atau yang ditutup selama tahun berjalan.
2. Seluruh fasilitas Pinjaman/Kredit (KMK, Kredit Investasi, L/C, Bank Garansi), baki debet, tingkat suku bunga, jatuh tempo, dan agunan/deposito yang dijaminkan.
3. Daftar pejabat berwenang (authorized signatories) atas rekening tersebut.

Hormat kami,
Direksi ${client}`;
    }
    if (tpl === 'ar-conf') {
      return `PERIHAL: KONFIRMASI SALDO PIUTANG USAHA POSITIF (SA 505)
Kepada Yth. Bagian Keuangan ${counterparty}

Dengan hormat,
Auditor independen kami sedang mengaudit laporan keuangan ${client} per tanggal ${fye}. Menurut catatan kami, saldo piutang usaha kami kepada perusahaan Bapak/Ibu per ${fye} adalah sebesar:

>>> ${amount} <<<

Mohon konfirmasikan kesesuaian saldo tersebut secara LANGSUNG kepada auditor kami (audit@[kap].co.id). Apabila terdapat perbedaan, mohon lampirkan rincian faktur atau bukti pembayaran yang belum tercatat. Ini bukan surat penagihan, melainkan verifikasi rutin audit.

Terima kasih atas kerja samanya,
Manajemen ${client}`;
    }
    if (tpl === 'wp-conc') {
      return `[VERSI BAHASA INDONESIA — KKP STAND-ALONE SA 230]
Tujuan: Memverifikasi asersi Existence, Completeness, Valuation, dan Presentation atas akun terkait pada ${client} per ${fye}.
Sumber Data (IPE): Trial Balance & Sub-ledger klien telah diuji kelengkapan dan akurasinya dengan selisih Rp0 terhadap TB.
Kesimpulan: Berdasarkan prosedur pengujian detail, rekalkulasi independen, dan konfirmasi eksternal atas saldo ${amount}, kami menyimpulkan bahwa saldo akun telah disajikan secara wajar dalam semua hal yang material sesuai SAK Indonesia setelah pencatatan AJE yang diusulkan di D15.B.

[VERSI BAHASA INGGRIS STANDAR BIG 4]
Objective: To test Existence, Completeness, Valuation, and Presentation of the account balance for ${client} as of ${fye}.
IPE Testing: Completeness and accuracy of client-prepared schedules were verified by reconciling totals to the Working Trial Balance without exception.
Conclusion: Based on substantive procedures performed on the balance of ${amount}, no material unadjusted misstatements were noted. Account balance is fairly stated in accordance with Indonesian Financial Accounting Standards (SAK) post-AJE.`;
    }
    if (tpl === 'rn-reply') {
      return `Status: Noted & Updated.

Tindakan & Lokasi Persis:
Kami telah memperbarui perhitungan pada kertas kerja ${client} (${fye}) untuk saldo ${amount}, menambahkan tickmark rekalkulasi (R) dan cross-reference dua arah ke Lead Schedule serta D15.B (AJE). Seluruh selisih dengan Trial Balance kini Rp0.

Bukti Pendukung:
Dokumen sumber dari ${counterparty} telah diunggah ke folder Data PBC terkait dan ditandai sesuai referensi KKP. Mohon berkenan untuk review kembali. Terima kasih!`;
    }
    return `DRAFT TEMUAN MANAGEMENT LETTER (SA 265) — ${client} (FYE ${fye})

1. KONDISI (Condition):
Berdasarkan pengujian audit atas saldo sebesar ${amount} terkait ${counterparty}, kami menemukan bahwa proses rekonsiliasi dan otorisasi berjenjang belum didokumentasikan secara tepat waktu setiap akhir bulan.

2. KRITERIA (Criteria):
Sesuai praktik pengendalian internal yang baik (COSO) dan kebijakan perusahaan, setiap transaksi material wajib diverifikasi independen dan disetujui oleh pejabat berwenang setiap akhir periode.

3. DAMPAK / RISIKO (Effect):
Meningkatkan risiko kesalahan pencatatan, keterlambatan deteksi selisih cutoff/fraud, dan potensi koreksi audit di akhir tahun.

4. REKOMENDASI (Recommendation):
Kami merekomendasikan manajemen menerapkan checklist tutup buku bulanan bertanda tangan Finance Manager serta memisahkan fungsi pencatatan dan otorisasi (Segregation of Duties).

5. TANGGAPAN MANAJEMEN (Management Response):
[Diisi oleh Manajemen ${client} beserta PIC & Target Tanggal Perbaikan]`;
  };

  const output = generateText();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="card" style={{ padding: 22, display: 'grid', gap: 18 }}>
      <div>
        <span className="eyebrow" style={{ color: 'var(--accent-cobalt)' }}>
          Penghemat Waktu Harian di Kantor · Siap Copy ke Word / Excel / Email!
        </span>
        <h2 style={{ fontSize: 19, fontWeight: 800, display: 'flex', alignItems: 'center', gap: 8, marginTop: 4 }}>
          <FileText size={20} style={{ color: 'var(--accent-cobalt)', flexShrink: 0 }} />
          Generator Draft Surat Konfirmasi, Kesimpulan KKP & Management Letter
        </h2>
        <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginTop: 4 }}>
          Isi 4 kolom di bawah, pilih jenis dokumen yang kamu butuhkan hari ini, lalu klik <strong>Salin Draft</strong>!
        </p>
      </div>

      {/* Template Pills */}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {TEMPLATES.map((t) => (
          <button
            key={t.id}
            type="button"
            className={`chip ${tpl === t.id ? 'active' : ''}`}
            onClick={() => setTpl(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* 4 Simple Inputs */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))',
          gap: 10,
          padding: 14,
          borderRadius: 'var(--radius-md)',
          background: 'var(--bg-surface)',
          border: '1px solid var(--border-subtle)',
        }}
      >
        {[
          { label: 'Nama Klien', val: client, set: setClient },
          { label: 'Tanggal Tahun Buku (FYE)', val: fye, set: setFye },
          { label: 'Nama Bank / Debitur / Pihak', val: counterparty, set: setCounterparty },
          { label: 'Nominal Saldo / Temuan', val: amount, set: setAmount },
        ].map((f) => (
          <div key={f.label}>
            <label style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>
              {f.label}
            </label>
            <input
              type="text"
              value={f.val}
              onChange={(e) => f.set(e.target.value)}
              style={{
                width: '100%',
                padding: '7px 10px',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--border-strong)',
                background: 'var(--bg-elevated)',
                color: 'var(--text-primary)',
                fontSize: 13,
              }}
            />
          </div>
        ))}
      </div>

      {/* Generated Preview */}
      <div style={{ display: 'grid', gap: 10 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
          <span style={{ fontSize: 12.5, fontWeight: 800, color: 'var(--accent-emerald-text)', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
            <Sparkles size={14} /> Hasil Draft Otomatis (Siap Pakai!)
          </span>
          <button type="button" className="btn btn-primary" style={{ fontSize: 12.5, padding: '8px 14px' }} onClick={handleCopy}>
            {copied ? <><Check size={14} /> Draft Tersalin!</> : <><Copy size={14} /> Salin Draft</>}
          </button>
        </div>

        <pre
          style={{
            margin: 0,
            padding: 16,
            borderRadius: 'var(--radius-md)',
            background: 'var(--bg-surface)',
            border: '1px solid var(--border-strong)',
            fontFamily: 'var(--font-sans)',
            fontSize: 13.5,
            lineHeight: 1.7,
            whiteSpace: 'pre-wrap',
            overflowWrap: 'anywhere',
            color: 'var(--text-primary)',
            maxWidth: '100%',
          }}
        >
          {output}
        </pre>
      </div>
    </div>
  );
}
