import React, { useState } from 'react';
import {
  SearchCode,
  CheckCircle2,
  XCircle,
  Trophy,
  RotateCcw,
  AlertTriangle,
  Sparkles,
  ShieldCheck,
} from 'lucide-react';
import { fireConfetti } from '../../utils/confetti';

const EVIDENCE_ITEMS = [
  {
    id: 'ev1',
    docRef: 'D1.D40 · Rekonsiliasi Bank BCA',
    headline: 'Deposit in Transit Rp850 juta tertanggal 22 Des 2025 — hingga R/K 15 Jan 2026 BELUM cair!',
    detail: 'Klien mencatat setoran cek Rp850 jt di buku 22 Des. Saat TA cek R/K Januari sampai tanggal 15, dana tidak pernah masuk ke bank.',
    isIssue: true,
    question: 'Apa temuan & standar utamanya?',
    options: [
      'Normal saja, tunggu sampai bulan Februari baru dicek lagi.',
      'Red Flag Window Dressing / Fictitious Cash (D1.D · SA 500) — DIT normal harus cair H+1 s.d. H+3 di Januari! Usulkan AJE balik Kas ke Piutang!',
      'Masuk ke Liabilitas Kontinjensi PSAK 237.',
    ],
    correct: 1,
    explanation: 'Deposit in Transit yang tidak kunjung cair di awal Januari adalah tanda klasik pemalsuan saldo kas akhir tahun (window dressing) atau cek kosong!',
  },
  {
    id: 'ev2',
    docRef: 'D1.W60 · Faktur Penjualan #INV-908',
    headline: 'Faktur Rp1,4 M tgl 30 Des 2025 (FOB Destination) — Surat Jalan ditandatangani penerima 3 Jan 2026.',
    detail: 'Penjualan dicatat 100% di Desember 2025. Gudang mencatat truk baru keluar 31 Des sore dan diterima pelanggan di Surabaya 3 Jan.',
    isIssue: true,
    question: 'Bagaimana perlakuan audit sesuai PSAK 115?',
    options: [
      'Sah di 2025 karena e-Faktur PPN sudah terbit tanggal 30 Desember.',
      'Sales Cutoff Error (EM-1 · PSAK 115)! Karena FOB Destination, kendali baru pindah 3 Jan → Usulkan AJE balik Penjualan + balik COGS/Persediaan!',
      'Cukup ungkapkan di CALK sebagai Subsequent Event Tipe II.',
    ],
    correct: 1,
    explanation: 'Pengakuan pendapatan PSAK 115 mengikuti perpindahan kendali (3 Jan untuk FOB Destination), bukan tanggal cetak faktur atau e-Faktur!',
  },
  {
    id: 'ev3',
    docRef: 'D1.D50 · Konfirmasi Bank Mandiri',
    headline: 'Saldo Giro IDR Rp4.210.000.000 di TB cocok 100% dengan balasan Konfirmasi Bank & R/K Des.',
    detail: 'Konfirmasi dikirim dan diterima langsung oleh auditor dari cabang Bank Mandiri; tidak ada pembatasan penggunaan maupun agunan.',
    isIssue: false,
    explanation: 'BUKTI BERSIH (Clean Decoy)! Saldo sudah terkonfirmasi langsung (SA 505) dan klop Rp0 selisih dengan TB — beri tickmark CF & TB!',
  },
  {
    id: 'ev4',
    docRef: 'D1.Q · Perjanjian Kredit Term Loan Rp20 M',
    headline: 'Rasio DER per 31 Des 2025 = 2,9x (Batas Covenant ≤ 2,5x). Surat Waiver Bank terbit tgl 18 Feb 2026!',
    detail: 'Klien tetap menyajikan Rp16 M sebagai Pinjaman Bank Jangka Panjang dengan alasan Bank sudah memberi Waiver di Februari.',
    isIssue: true,
    question: 'Bagaimana klasifikasi wajib per 31 Des 2025 menurut PSAK 201 Par. 74–75?',
    options: [
      'Tetap Jangka Panjang karena Waiver sudah terbit sebelum tanggal opini LAI.',
      'WAJIB direklasifikasi 100% ke Liabilitas Jangka Pendek (RJE)! Waiver pasca 31 Des hanya Non-Adjusting Event di CALK (PSAK 210)!',
      'Cukup buat provisi bunga denda saja tanpa pindah klasifikasi.',
    ],
    correct: 1,
    explanation: 'Aturan emas PSAK 201 par. 74–75: Waiver hanya menyelamatkan klasifikasi Jangka Panjang jika diterbitkan PADA ATAU SEBELUM tanggal pelaporan (31 Des)!',
  },
  {
    id: 'ev5',
    docRef: 'D1.N50 · Rekening Koran Pengeluaran 11 Jan 2026',
    headline: 'Transfer bayar vendor Rp320 jt tgl 11 Jan — lampiran GRN & Invoice menunjukkan barang diterima 28 Des 2025.',
    detail: 'Setelah dicek ke daftar Utang Usaha (AP Aging) per 31 Des 2025, faktur Rp320 jt tersebut TIDAK TERCATAT sama sekali.',
    isIssue: true,
    question: 'Temuan apakah ini dan dari prosedur apa tertangkapnya?',
    options: [
      'Unrecorded Liability — tertangkap lewat SURL (Completeness D1.N)! Usulkan AJE: Dr. Persediaan/Beban / Cr. Utang Usaha Rp320 jt!',
      'Bukan masalah karena uangnya baru keluar di Januari 2026.',
      'Masuk sebagai Uang Muka Pembelian (Aset Lancar).',
    ],
    correct: 0,
    explanation: 'Akuntansi berbasis akrual: karena barang diterima 28 Des 2025, kewajiban sudah timbul di 2025. SURL adalah prosedur #1 mendeteksi understatement AP!',
  },
  {
    id: 'ev6',
    docRef: 'D6 · Journal Entry Testing (JET Full GL)',
    headline: 'Jurnal Manual #JE-9999 diposting CFO hari Minggu pukul 23:47: Dr. Aset Tetap Mesin Rp450 jt / Cr. Beban Perbaikan Rp450 jt.',
    detail: 'Tidak ada faktur pembelian mesin baru — hanya memo internal bertuliskan "Penyesuaian anggaran pemeliharaan akhir tahun".',
    isIssue: true,
    question: 'Skema manipulasi apakah ini dan wajib dicek di KKP mana?',
    options: [
      'Normal reklasifikasi akhir tahun oleh CFO.',
      'WorldCom Shenanigan (EM-4) & Management Override of Controls (SA 240 · D6 JET + D1.J)! Usulkan AJE balik ke Beban & eskalasi ke Partner!',
      'Diakui sebagai Aset Hak-Guna Sewa PSAK 116.',
    ],
    correct: 1,
    explanation: 'Memindahkan Beban Perbaikan rutin ke Aset Tetap via jurnal manual akhir pekan tanpa dokumen pendukung adalah tanda bahaya #1 Management Override (SA 240)!',
  },
  {
    id: 'ev7',
    docRef: 'D1.J60 · Rekalkulasi Penyusutan Kendaraan',
    headline: 'Beban penyusutan kendaraan dihitung ulang TA = Rp184,2 jt vs buku klien Rp184,0 jt (selisih Rp200 ribu; SUM = Rp50 jt).',
    detail: 'Perbedaan Rp200 ribu semata karena pembulatan hari pada 1 unit mobil baru yang dibeli pertengahan bulan.',
    isIssue: false,
    explanation: 'BUKTI BERSIH / TRIVIAL (Clean Decoy)! Selisih Rp200 ribu jauh di bawah Clearly Trivial Threshold (SUM Rp50 jt) → Passed as clearly trivial (SA 450)!',
  },
  {
    id: 'ev8',
    docRef: 'D1.D · Deposito Berjangka 12 Bulan ARO',
    headline: 'Deposito Rp3 Miliar berjangka 12 bulan (ARO, ditempatkan 10 Feb 2025, jatuh tempo 10 Feb 2026) masuk Kas & Setara Kas.',
    detail: 'Manajemen berargumen karena per 31 Des sisa jatuh temponya tinggal 41 hari (< 3 bulan), maka boleh masuk Setara Kas.',
    isIssue: true,
    question: 'Apakah argumen manajemen benar menurut PSAK 207?',
    options: [
      'Benar, karena sisa hari dari 31 Desember kurang dari 90 hari.',
      'SALAH! Sesuai PSAK 207, syarat Setara Kas adalah jatuh tempo ≤ 3 bulan SEJAK TANGGAL PENEMPATAN (bukan sisa umur)! Reklas ke Investasi Jangka Pendek!',
      'Harus dihapus bukukan karena sudah lewat 6 bulan.',
    ],
    correct: 1,
    explanation: 'Jebakan klasik TA Tahun 1 & ujian CPA! Deposito 6–12 bulan (apalagi ARO) BUKAN Setara Kas menurut PSAK 207 — wajib direklasifikasi via RJE!',
  },
];

const TOTAL_ISSUES = EVIDENCE_ITEMS.filter((i) => i.isIssue).length;

export default function AuditDetectiveGame() {
  const [selectedId, setSelectedId] = useState(null);
  const [resolved, setResolved] = useState({}); // { [id]: 'caught' | 'clean-ok' | 'wrong' }
  const [wrongClicks, setWrongClicks] = useState(0);

  const selected = EVIDENCE_ITEMS.find((i) => i.id === selectedId);
  const caughtCount = Object.values(resolved).filter((v) => v === 'caught').length;
  const allCaught = caughtCount === TOTAL_ISSUES;

  const handleSelectCard = (item) => {
    if (resolved[item.id]) {
      setSelectedId(item.id);
      return;
    }
    if (!item.isIssue) {
      setResolved((p) => ({ ...p, [item.id]: 'clean-ok' }));
      setSelectedId(item.id);
      return;
    }
    setSelectedId(item.id);
  };

  const handleAnswer = (optIdx) => {
    if (!selected || !selected.isIssue || resolved[selected.id] === 'caught') return;
    if (optIdx === selected.correct) {
      const nextCaught = caughtCount + 1;
      setResolved((p) => ({ ...p, [selected.id]: 'caught' }));
      if (nextCaught === TOTAL_ISSUES) {
        fireConfetti();
      }
    } else {
      setWrongClicks((w) => w + 1);
      setResolved((p) => ({ ...p, [selected.id]: 'wrong' }));
    }
  };

  const resetGame = () => {
    setSelectedId(null);
    setResolved({});
    setWrongClicks(0);
  };

  return (
    <div className="card" style={{ padding: 22, display: 'grid', gap: 18 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, flexWrap: 'wrap' }}>
        <div>
          <span className="eyebrow" style={{ color: 'var(--accent-crimson-text)' }}>
            Lab 06 · Playable Mini-Game · Meja Kerja Audit PT Megah Distribusi Tbk
          </span>
          <h3 style={{ fontSize: 20, fontWeight: 800, marginTop: 4, display: 'flex', alignItems: 'center', gap: 8 }}>
            <SearchCode size={21} style={{ color: 'var(--accent-cobalt)', flexShrink: 0 }} />
            Audit Detective: Tangkap 6 Temuan Salah Saji & Fraud!
          </h3>
          <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', marginTop: 4 }}>
            Ada <strong>8 dokumen KKP</strong> di bawah ini: <strong>6 mengandung jebakan salah saji/fraud serius</strong> dan <strong>2 dokumen bersih (jebakan decoy)</strong>. Klik dokumen mencurigakan lalu pilih tindakan audit yang tepat!
          </p>
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
          <span className="badge badge-emerald num">Tertangkap: {caughtCount} / {TOTAL_ISSUES}</span>
          {wrongClicks > 0 && <span className="badge badge-crimson num">Salah Pilih: {wrongClicks}</span>}
          <button type="button" className="btn btn-secondary" style={{ fontSize: 12, padding: '6px 11px' }} onClick={resetGame}>
            <RotateCcw size={13} /> Main Ulang
          </button>
        </div>
      </div>

      {allCaught && (
        <div className="callout callout-emerald" style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
          <Trophy size={24} style={{ color: 'var(--accent-emerald)', flexShrink: 0 }} />
          <div style={{ flex: '1 1 220px' }}>
            <div style={{ fontWeight: 800, fontSize: 15 }}>
              MISI SELESAI — PARTNER SIGN-OFF APPROVED! 🎉
            </div>
            <div style={{ fontSize: 13 }}>
              Kamu berhasil menangkap seluruh 6 temuan kritis (Window Dressing Kas, Cutoff PSAK 115, Covenant Breach PSAK 201, SURL AP, WorldCom JET SA 240, & Deposito ARO PSAK 207) dengan {wrongClicks} kesalahan! Insting audit kamu sudah sekelas Senior In-Charge!
            </div>
          </div>
        </div>
      )}

      {/* Evidence Grid */}
      <div className="grid-2" style={{ gap: 12 }}>
        {EVIDENCE_ITEMS.map((item) => {
          const st = resolved[item.id];
          const isPicked = selectedId === item.id;
          let border = isPicked ? 'var(--accent-cobalt)' : 'var(--border-subtle)';
          let bg = isPicked ? 'var(--accent-cobalt-soft)' : 'var(--bg-surface)';
          if (st === 'caught') {
            border = 'var(--accent-emerald)';
            bg = 'var(--accent-emerald-soft)';
          } else if (st === 'clean-ok') {
            border = 'var(--border-strong)';
            bg = 'var(--bg-elevated)';
          } else if (st === 'wrong') {
            border = 'var(--accent-crimson)';
          }

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelectCard(item)}
              style={{
                textAlign: 'left',
                padding: '14px 15px',
                borderRadius: 'var(--radius-md)',
                border: `1.5px solid ${border}`,
                background: bg,
                cursor: 'pointer',
                color: 'var(--text-primary)',
                display: 'grid',
                gap: 6,
                minWidth: 0,
                maxWidth: '100%',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 800, color: 'var(--accent-cobalt)' }}>
                  {item.docRef}
                </span>
                {st === 'caught' && <span className="badge badge-emerald">✓ Temuan Tertangkap</span>}
                {st === 'clean-ok' && <span className="badge badge-neutral">✓ Dokumen Bersih</span>}
                {st === 'wrong' && <span className="badge badge-crimson">Coba Lagi!</span>}
              </div>
              <div style={{ fontSize: 13.5, fontWeight: 700, lineHeight: 1.5 }}>{item.headline}</div>
            </button>
          );
        })}
      </div>

      {/* Inspection Drawer for Selected Evidence */}
      {selected && (
        <div
          style={{
            padding: 18,
            borderRadius: 'var(--radius-md)',
            background: 'var(--bg-surface)',
            border: '1.5px solid var(--accent-cobalt)',
            display: 'grid',
            gap: 12,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <span className="badge badge-cobalt" style={{ fontFamily: 'var(--font-mono)' }}>{selected.docRef}</span>
            <span style={{ fontSize: 12, color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <Sparkles size={13} /> Panel Investigasi Bukti
            </span>
          </div>

          <div style={{ fontSize: 15, fontWeight: 800 }}>{selected.headline}</div>
          <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', margin: 0 }}>{selected.detail}</p>

          {!selected.isIssue ? (
            <div className="callout callout-emerald" style={{ fontSize: 13.5 }}>
              <div style={{ fontWeight: 800, display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                <ShieldCheck size={16} /> Bagus — Ini Dokumen Bersih (Bukan Temuan!)
              </div>
              {selected.explanation}
            </div>
          ) : (
            <div style={{ display: 'grid', gap: 8 }}>
              <div style={{ fontWeight: 800, fontSize: 13.5, color: 'var(--accent-crimson-text)', display: 'flex', alignItems: 'center', gap: 6 }}>
                <AlertTriangle size={15} /> {selected.question}
              </div>

              {selected.options.map((opt, idx) => {
                const caught = resolved[selected.id] === 'caught';
                const isRight = idx === selected.correct;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleAnswer(idx)}
                    style={{
                      textAlign: 'left',
                      padding: '11px 14px',
                      borderRadius: 'var(--radius-sm)',
                      border: `1.5px solid ${caught && isRight ? 'var(--accent-emerald)' : 'var(--border-strong)'}`,
                      background: caught && isRight ? 'var(--accent-emerald-soft)' : 'var(--bg-elevated)',
                      color: 'var(--text-primary)',
                      fontSize: 13.5,
                      lineHeight: 1.55,
                      cursor: caught ? 'default' : 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                    }}
                  >
                    {caught && isRight ? (
                      <CheckCircle2 size={16} style={{ color: 'var(--accent-emerald)', flexShrink: 0 }} />
                    ) : (
                      <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 800, color: 'var(--accent-cobalt)' }}>
                        {String.fromCharCode(65 + idx)}.
                      </span>
                    )}
                    <span>{opt}</span>
                  </button>
                );
              })}

              {resolved[selected.id] === 'caught' && (
                <div className="callout callout-emerald" style={{ fontSize: 13 }}>
                  <strong>✓ Tepat!</strong> {selected.explanation}
                </div>
              )}
              {resolved[selected.id] === 'wrong' && (
                <div className="callout callout-crimson" style={{ fontSize: 13, display: 'flex', alignItems: 'center', gap: 8 }}>
                  <XCircle size={16} style={{ flexShrink: 0 }} />
                  <span>Belum tepat! Coba baca lagi syarat PSAK/SA pada dokumen di atas lalu pilih ulang.</span>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
