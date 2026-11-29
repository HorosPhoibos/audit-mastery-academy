import React, { useState } from 'react';
import {
  Sparkles,
  Coffee,
  CheckCircle2,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MessageSquareText,
  FolderKanban,
  BookOpenCheck,
  Award,
} from 'lucide-react';
import { ThreeWayMatchScanner, BankReconKitingAnimator } from '../components/labs/AnimatedAuditScanners';
import { useApp } from '../context/AppContext';

const STORY_STEPS = [
  {
    num: 1,
    tag: 'Hari 1 · Terima Data',
    title: 'Analogi Paling Gampang: Apa Sebenarnya Tugas Kamu Sebagai Auditor?',
    summary:
      'Bayangkan temanmu punya usaha kedai kopi sukses bernama PT Kopi Nusantara (5 cabang) dan mau pinjam uang Rp5 Miliar ke Bank. Bank tidak langsung percaya laporan keuangan buatan temanmu — Bank butuh pihak netral (KAP) untuk mengecek: "Benarkah kasnya ada? Benarkah penjualannya asli, bukan ngarang? Benarkah tidak ada utang yang disembunyikan?"',
    bullets: [
      'Manajemen membuat Laporan Keuangan; Auditor MENGUJI kewajarannya (bukan membuatkan laporannya!).',
      'Menit pertama terima Trial Balance (TB) di Excel: cek SUM(Debit) − SUM(Kredit) = Rp0 dan Saldo Awal = Audited Tahun Lalu.',
      'Kamu tidak mungkin cek 100.000 struk kopi satu per satu — itulah kenapa ada konsep Materialitas & Sampling!',
    ],
    exampleBox: {
      title: 'Contoh Angka Nyata PT Kopi Nusantara (FY 2025)',
      rows: [
        ['Total Penjualan 1 Tahun', 'Rp20.000.000.000 (Rp20 Miliar)'],
        ['Laba Sebelum Pajak (PBT)', 'Rp2.000.000.000 (Rp2 Miliar)'],
        ['Total Aset per 31 Des 2025', 'Rp12.000.000.000 (Rp12 Miliar)'],
        ['Status TB Awal', 'Debit = Kredit = Rp0 Selisih (Lolos TB Sanity Check!)'],
      ],
    },
  },
  {
    num: 2,
    tag: 'Hari 2 · Planning',
    title: 'Menentukan Batas Penting: Materialitas (OM, PM, SUM)',
    summary:
      'Sebelum turun mengecek bukti, Partner menentukan "penggaris" seberapa besar salah saji yang dianggap serius. Kalau ada salah catat beli gelas plastik Rp50.000 di perusahaan beromzet Rp20 Miliar, apakah keputusan bank berubah? Tidak! Itulah guna Materialitas (SA 320).',
    bullets: [
      'Overall Materiality (OM) = 5% × Laba Sebelum Pajak (Rp2 M) = Rp100 Juta. Salah saji ≥ Rp100 jt bikin opini terancam!',
      'Performance Materiality (PM) = 75% × OM = Rp75 Juta. Ini "sabuk pengaman" untuk memilih akun & sampel yang diuji.',
      'Clearly Trivial (SUM) = 5% × OM = Rp5 Juta. Selisih di bawah Rp5 jt cukup diabaikan (passed as trivial); ≥ Rp5 jt wajib dicatat di D15.B!',
    ],
    exampleBox: {
      title: 'Cara Pakai Penggaris Materialitas di Meja Kerja',
      rows: [
        ['Temuan selisih kas kecil Rp800.000', '< SUM (Rp5 jt) → Abaikan (Clearly Trivial)'],
        ['Temuan akrual listrik belum dicatat Rp28.000.000', '≥ SUM (Rp5 jt) → Wajib catat di daftar SAD/AJE (D15.B)!'],
        ['Temuan penjualan fiktif Rp200.000.000', '≥ OM (Rp100 jt) → MATERIAL! Klien WAJIB koreksi atau opini WDP!'],
      ],
    },
  },
  {
    num: 3,
    tag: 'Hari 3–5 · Uji Kas & Penjualan',
    title: 'Eksekusi Lapangan: Konfirmasi Bank (D1.D) & 3-Way Match (D1.W)',
    summary:
      'Di lapangan, kamu tidak boleh percaya begitu saja pada PDF dari klien. Untuk Kas & Bank, kirim Surat Konfirmasi langsung ke Bank (SA 505) & cek Rekonsiliasi Bank. Untuk Penjualan, lakukan 3-Way Match: cocokkan PO → Surat Jalan (DO) → Faktur → Buku Besar!',
    bullets: [
      'Lihat animasi 3-Way Match & Bank Recon di bawah halaman ini untuk melihat persis cara auditor menangkap Cutoff Error & Kiting!',
      'Di PT Kopi Nusantara, kamu menemukan 1 Faktur tanggal 30 Des sebesar Rp200 juta yang barangnya baru diterima pembeli 3 Januari (FOB Destination).',
      'Karena Rp200 juta > OM (Rp100 juta), kamu wajib mengusulkan Jurnal Koreksi (AJE-01) untuk membalik penjualan & HPP-nya!',
    ],
    exampleBox: {
      title: 'Contoh Jurnal Koreksi Pertama Kamu (AJE-01 · D15.B)',
      rows: [
        ['Dr. Pendapatan Penjualan (Menurunkan Laba)', 'Rp200.000.000'],
        ['Dr. PPN Keluaran 11%', 'Rp22.000.000'],
        ['   Cr. Piutang Usaha', 'Rp222.000.000'],
        ['Dr. Persediaan / Cr. HPP (Pasangan COGS Wajib!)', 'Rp130.000.000'],
      ],
    },
  },
  {
    num: 4,
    tag: 'Hari 6–8 · Uji Utang & Pinjaman',
    title: 'Berburu Utang Tersembunyi (SURL D1.N) & Cek Syarat Bank (D1.Q)',
    summary:
      'Kalau Aset & Pendapatan rawan dibesar-besarkan (Overstatement), Utang & Beban justru rawan disembunyikan (Understatement)! Cara paling jitu mengetahuinya adalah melihat pembayaran kas di bulan Januari–Februari (SURL).',
    bullets: [
      'SURL (D1.N): Di Rekening Koran 12 Januari 2026, PT Kopi Nusantara bayar Rp45 juta ke supplier susu. Saat dicek fakturnya, susu sudah dikirim 26 Desember 2025 — tapi lupa dicatat di Utang 2025! → Usulkan AJE-02!',
      'Pinjaman Bank (D1.Q): Cek Perjanjian Kredit! Jika kontrak mensyaratkan rasio DER ≤ 2,0x tapi aktual per 31 Des = 2,4x tanpa Surat Waiver tertanggal ≤ 31 Des → SELURUH pinjaman jangka panjang wajib pindah ke Liabilitas Jangka Pendek (PSAK 201 par. 74–75)!',
    ],
    exampleBox: {
      title: 'Contoh AJE-02 Hasil SURL (Utang Belum Dicatat)',
      rows: [
        ['Bukti Ditemukan', 'Transfer Bank 12 Jan 2026 untuk GRN/Faktur tgl 26 Des 2025'],
        ['Dr. Beban Bahan Baku / Persediaan', 'Rp45.000.000'],
        ['   Cr. Utang Usaha / Beban Masih Harus Dibayar', 'Rp45.000.000'],
        ['Hasil', 'Utang 2025 sekarang lengkap (Asersi Completeness terpenuhi!)'],
      ],
    },
  },
  {
    num: 5,
    tag: 'Hari 9–10 · Final & Opini',
    title: 'Clear Review Notes, MRL & Terbit Laporan Auditor Independen (LAI)!',
    summary:
      'Semua temuan AJE disepakati & dibukukan oleh manajemen PT Kopi Nusantara. Senior & Manager me-review KKP kamu (pastikan setiap tab punya Tickmarks & Kesimpulan Stand-Alone SA 230). Direksi menandatangani Surat Representasi (MRL) tepat di tanggal LAI.',
    bullets: [
      'Karena seluruh salah saji material (AJE-01 & AJE-02) sudah dikoreksi klien dan tidak ada pembatasan bukti → Partner menerbitkan Opini Wajar Tanpa Modifikasian (WTP / SA 700)!',
      'Dalam maksimal 60 hari setelah tanggal LAI, seluruh folder KKP (A–F) dikunci sebagai Arsip Final (SA 230).',
      'Selamat! Kamu baru saja menamatkan 1 siklus audit penuh dari awal sampai akhir!',
    ],
    exampleBox: {
      title: 'Ringkasan Transformasi PT Kopi Nusantara (Before vs After Audit)',
      rows: [
        ['Pendapatan Unadjusted → Audited', 'Rp20,00 M → Rp19,80 M (koreksi cutoff −Rp200 jt)'],
        ['Laba Sebelum Pajak Unadjusted → Audited', 'Rp2,00 M → Rp1,885 M (−Rp70 jt margin − Rp45 jt SURL)'],
        ['Opini Audit Final (LAI)', 'Wajar Tanpa Modifikasian (WTP · SA 700)'],
        ['Waktu Arsip Final KKP', '≤ 60 Hari Pasca Tanggal LAI (SA 230)'],
      ],
    },
  },
];

const SENIOR_TRANSLATOR = [
  {
    seniorSays: '"Tolong tie-out TB dan footing Lead Schedule D1.D ya!"',
    meaning: 'Cocokkan angka di tabel Lead Schedule Kas kamu dengan Trial Balance (TB) sampai selisih Rp0, lalu cek ulang rumus SUM vertikal (^) dan horizontal (<->).',
    action: 'Beri tickmark merah TB, ^, dan <-> pada kolom total begitu klop.',
  },
  {
    seniorSays: '"Cek cutoff penjualan H-5 dan H+5 dong!"',
    meaning: 'Ambil sampel transaksi penjualan 5 hari sebelum 31 Des (27–31 Des) dan 5 hari sesudah 31 Des (1–5 Jan), lalu cocokkan tanggal Surat Jalan (DO) dengan syarat FOB.',
    action: 'Pastikan barang yang dikirim Januari tidak nyelip masuk omzet Desember (D1.W60).',
  },
  {
    seniorSays: '"Jalanin SURL sampai tanggal fieldwork terakhir!"',
    meaning: 'Buka Rekening Koran Januari–Februari, filter seluruh pembayaran keluar yang nilainya material, lalu minta fakturnya: apakah jasanya/barangnya sebenarnya milik Desember tahun lalu?',
    action: 'Jika iya tapi belum ada di daftar Utang 31 Des → masukkan ke tabel SURL (D1.N) & usulkan AJE!',
  },
  {
    seniorSays: '"Non-response konfirmasi piutang jangan dibiarkan kosong!"',
    meaning: 'Pelanggan yang tidak membalas Surat Konfirmasi Piutang tidak boleh dibiarkan tanpa bukti (SA 505).',
    action: 'Lakukan Prosedur Alternatif: cek uang pelunasan masuk di R/K Bank Jan–Feb (Subsequent Cash Receipts)!',
  },
  {
    seniorSays: '"KKP kamu belum stand-alone, tolong clear Review Notes!"',
    meaning: 'Kalau orang lain membaca file Excel kamu 2 tahun lagi tanpa bertanya ke kamu, mereka masih bingung sumber data, scope sampel, atau kesimpulannya.',
    action: 'Lengkapi 5 Pilar KKP (Objective, Source/IPE, Scope, Procedures+Tickmarks, Conclusion) lalu balas RN dengan format 3-bagian.',
  },
  {
    seniorSays: '"Cek apakah ada saldo minus aneh di TB!"',
    meaning: 'Cari akun Aset yang bersaldo kredit (misal Bank overdraft / Piutang minus karena pelanggan bayar lebih) atau Utang yang bersaldo debit.',
    action: 'Usulkan Jurnal Reklasifikasi (RJE): misal Piutang minus → pindah ke Uang Muka Pelanggan!',
  },
];

export default function BeginnerWalkthroughPage() {
  const { navigate } = useApp();
  const [stepIdx, setStepIdx] = useState(0);
  const step = STORY_STEPS[stepIdx];

  return (
    <div style={{ display: 'grid', gap: 24 }}>
      {/* Hero Banner */}
      <div className="page-header">
        <span className="eyebrow" style={{ color: 'var(--accent-emerald-text)' }}>
          Start Here · Jalur Paling Ramah Pemula (TA Year-1 · Bahasa Sederhana + Contoh Nyata)
        </span>
        <h1 className="page-title">Belajar Audit dari Nol dengan 1 Studi Kasus Nyata + Animasi Interaktif</h1>
        <p className="page-lead">
          Baru mulai di dunia audit dan masih bingung istilah teknis seperti <em>Vouching, Cutoff, SURL, AJE,</em> atau <em>Kiting</em>? Ikuti 5 langkah cerita nyata mengaudit <strong>PT Kopi Nusantara</strong> di bawah ini — lengkap dengan angka beneran, animasi scanner dokumen, dan kamus terjemahan instruksi Senior!
        </p>
      </div>

      {/* 5-Step Interactive Storyboard: PT Kopi Nusantara */}
      <div className="card" style={{ padding: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div
              style={{
                width: 38,
                height: 38,
                borderRadius: 10,
                background: 'var(--accent-gold-soft)',
                color: 'var(--accent-gold-text)',
                display: 'grid',
                placeItems: 'center',
                flexShrink: 0,
              }}
            >
              <Coffee size={20} />
            </div>
            <div>
              <div style={{ fontSize: 12, fontWeight: 800, color: 'var(--accent-cobalt)' }}>STUDI KASUS END-TO-END PEMULA</div>
              <h2 style={{ fontSize: 18, fontWeight: 800 }}>Mengaudit PT Kopi Nusantara dari Hari 1 sampai Opini WTP</h2>
            </div>
          </div>
          <span className="badge badge-emerald num">Langkah {step.num} / {STORY_STEPS.length}</span>
        </div>

        {/* Stepper Pills */}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 20 }}>
          {STORY_STEPS.map((s, idx) => (
            <button
              key={s.num}
              type="button"
              className={`chip ${idx === stepIdx ? 'active' : ''}`}
              onClick={() => setStepIdx(idx)}
            >
              <strong style={{ fontFamily: 'var(--font-mono)', marginRight: 5 }}>0{s.num}</strong>
              {s.tag}
            </button>
          ))}
        </div>

        {/* Active Step Content */}
        <div className="grid-2" style={{ gap: 20, alignItems: 'start' }}>
          <div style={{ display: 'grid', gap: 12 }}>
            <span className="badge badge-cobalt" style={{ width: 'fit-content' }}>{step.tag}</span>
            <h3 style={{ fontSize: 19, fontWeight: 800, lineHeight: 1.35 }}>{step.title}</h3>
            <p style={{ fontSize: 14.5, color: 'var(--text-secondary)', lineHeight: 1.75 }}>
              {step.summary}
            </p>
            <div style={{ display: 'grid', gap: 9, marginTop: 4 }}>
              {step.bullets.map((b, i) => (
                <div key={i} style={{ display: 'flex', gap: 9, fontSize: 13.5, lineHeight: 1.6 }}>
                  <CheckCircle2 size={16} style={{ color: 'var(--accent-emerald)', flexShrink: 0, marginTop: 3 }} />
                  <span>{b}</span>
                </div>
              ))}
            </div>
          </div>

          <div
            style={{
              padding: 18,
              borderRadius: 'var(--radius-md)',
              background: 'var(--bg-surface)',
              border: '1px solid var(--border-strong)',
            }}
          >
            <div style={{ fontSize: 12.5, fontWeight: 800, color: 'var(--accent-cobalt)', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 6 }}>
              <Sparkles size={15} /> {step.exampleBox.title}
            </div>
            <div style={{ display: 'grid', gap: 8 }}>
              {step.exampleBox.rows.map(([label, val], idx) => (
                <div
                  key={idx}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: 12,
                    padding: '9px 11px',
                    borderRadius: 'var(--radius-sm)',
                    background: 'var(--bg-elevated)',
                    border: '1px solid var(--border-subtle)',
                    fontSize: 12.5,
                    flexWrap: 'wrap',
                  }}
                >
                  <span style={{ fontWeight: 600, color: 'var(--text-secondary)' }}>{label}</span>
                  <strong className="num" style={{ color: 'var(--text-primary)' }}>{val}</strong>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Step Navigation */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 20, paddingTop: 14, borderTop: '1px solid var(--border-subtle)' }}>
          <button
            type="button"
            className="btn btn-secondary"
            disabled={stepIdx === 0}
            onClick={() => setStepIdx((p) => Math.max(0, p - 1))}
          >
            <ChevronLeft size={15} /> Langkah Sebelumnya
          </button>
          {stepIdx < STORY_STEPS.length - 1 ? (
            <button type="button" className="btn btn-primary" onClick={() => setStepIdx((p) => p + 1)}>
              Lanjut ke Langkah {stepIdx + 2} <ChevronRight size={15} />
            </button>
          ) : (
            <button type="button" className="btn btn-primary" onClick={() => navigate('accounts', { accountId: 'kas-bank' })}>
              Siap! Buka 18 Prosedur Akun Lengkap <ArrowRight size={15} />
            </button>
          )}
        </div>
      </div>

      {/* LIVE ANIMATED SHOWCASE 1: 3-WAY MATCH SCANNER */}
      <div className="reveal-card">
        <ThreeWayMatchScanner />
      </div>

      {/* LIVE ANIMATED SHOWCASE 2: BANK RECON & KITING DETECTOR */}
      <div className="reveal-card">
        <BankReconKitingAnimator />
      </div>

      {/* SENIOR-TO-BEGINNER TRANSLATOR */}
      <div className="card reveal-card" style={{ padding: 24 }}>
        <span className="eyebrow" style={{ color: 'var(--accent-gold-text)' }}>
          Kamus Bahasa Lapangan KAP · Anti-Bingung Saat Disuruh Senior
        </span>
        <h2 style={{ fontSize: 19, fontWeight: 800, display: 'flex', alignItems: 'center', gap: 8, marginTop: 4, marginBottom: 14 }}>
          <MessageSquareText size={19} style={{ color: 'var(--accent-cobalt)' }} />
          Kalau Senior Bilang Begini, Artinya Apa & Kamu Harus Ngapain?
        </h2>
        <div className="grid-2" style={{ gap: 14 }}>
          {SENIOR_TRANSLATOR.map((item, idx) => (
            <div
              key={idx}
              style={{
                padding: 16,
                borderRadius: 'var(--radius-md)',
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-subtle)',
                display: 'grid',
                gap: 7,
              }}
            >
              <div style={{ fontWeight: 800, fontSize: 14, color: 'var(--accent-cobalt)' }}>{item.seniorSays}</div>
              <div style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                <strong>Artinya:</strong> {item.meaning}
              </div>
              <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--accent-emerald-text)' }}>
                👉 Aksi Cepat Kamu: {item.action}
              </div>
            </div>
          ))}
        </div>

        {/* Next Destination Buttons */}
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 20 }}>
          <button type="button" className="btn btn-primary" onClick={() => navigate('accounts', { accountId: 'pinjaman-bank' })}>
            <BookOpenCheck size={15} /> Pelajari Prosedur Akun (D1.D–D15.B)
          </button>
          <button type="button" className="btn btn-secondary" onClick={() => navigate('workpapers', { workpaperId: 'D1.Q' })}>
            <FolderKanban size={15} /> Coba Lead Schedule Live
          </button>
          <button type="button" className="btn btn-secondary" onClick={() => navigate('cpa-drills')}>
            <Award size={15} /> Uji Pemahaman di Kuis CPA
          </button>
        </div>
      </div>
    </div>
  );
}
