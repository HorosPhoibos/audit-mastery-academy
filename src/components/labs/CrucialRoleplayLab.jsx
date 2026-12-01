import React, { useState } from 'react';
import { MessageCircle, ShieldCheck, Flame, RotateCcw, Award, CheckCircle2 } from 'lucide-react';
import { fireConfetti } from '../../utils/confetti';

const ROUNDS = [
  {
    round: 1,
    cfoQuote:
      '"Kalian ini auditor kaku banget sih! Faktur #881 sebesar Rp1,2 M itu sudah kami cetak 30 Desember dan e-Faktur PPN-nya sudah keluar! Kalau dibalik ke Januari, target laba kami meleset dan bonus tim hilang! Udah lah, lewatin aja!"',
    choices: [
      {
        label: 'A. "Ya sudah Pak, kalau memang target tim Bapak berat, nanti saya coba bicarakan supaya tidak usah di-adjust."',
        tag: 'Silence / Fool\'s Choice',
        safetyDelta: +10,
        integrityDelta: -45,
        feedback: 'BAHAYA BESAR! Kamu melanggar independensi & SA 450 karena mengalah pada tekanan manajemen demi menjaga suasana. Ini disebut Fool\'s Choice!',
      },
      {
        label: 'B. "Nggak bisa Pak! PSAK 115 melarang itu. Kalau Bapak menolak AJE ini, KAP kami terpaksa menerbitkan opini Wajar Dengan Pengecualian (WDP)!"',
        tag: 'Violence / Mengancam',
        safetyDelta: -35,
        integrityDelta: +15,
        feedback: 'Konten standarmu benar, TAPI langsung mengancam opini WDP memicu pertahanan diri (Violence). CFO langsung marah & menutup akses data ke timmu!',
      },
      {
        label: 'C. "[Contrasting] Pak, kami sama sekali tidak bermaksud menghambat target tim Bapak — tujuan kita sama agar LK ini kuat saat diperiksa bank & OJK. Boleh saya tunjukkan fakta Surat Jalan tgl 3 Jan & syarat FOB Destination-nya dulu?"',
        tag: 'Crucial Way: Contrasting + Share Facts',
        safetyDelta: +25,
        integrityDelta: +25,
        feedback: 'BRILIAN! Contrasting ("Saya TIDAK bermaksud X... tujuan kita Y...") langsung menurunkan tensi CFO dan memulihkan Rasa Aman (Make It Safe) tanpa mengorbankan integritas sedikit pun!',
      },
    ],
  },
  {
    round: 2,
    cfoQuote:
      '"Oke, memang Surat Jalan-nya ditandatangani penerima tanggal 3 Januari. Tapi tahun lalu KAP lama kami oke-oke saja kok mengakui berdasarkan tanggal invoice! Kenapa kalian cari-cari kesalahan?"',
    choices: [
      {
        label: 'A. "Wah berarti audit KAP tahun lalu nggak bener dong Pak, mereka melanggar PSAK 115!"',
        tag: 'Melanggar Etika & Menyudutkan',
        safetyDelta: -30,
        integrityDelta: -10,
        feedback: 'Jangan pernah menjelekkan KAP sebelumnya (melanggar etika profesi KEPAP) dan membuat CFO merasa direndahkan!',
      },
      {
        label: 'B. "[Mirror + STATE Tentatively] Saya paham sekali rasa frustrasi Bapak soal perbedaan tahun lalu. Mungkin tahun lalu nilainya di bawah materialitas. Tahun ini Rp1,2 M berada di atas Performance Materiality, dan sesuai PSAK 115 kendali FOB Destination berpindah 3 Jan. Apakah ada addendum serah terima di Desember yang belum kami lihat, Pak?"',
        tag: 'Crucial Way: Mirror + STATE + Encourage Testing',
        safetyDelta: +25,
        integrityDelta: +25,
        feedback: 'KELAS PARTNER! Kamu memvalidasi emosi CFO (Mirror), menyampaikan fakta & standar dengan tenang (STATE), dan membuka ruang bukti baru (Encourage Testing)!',
      },
      {
        label: 'C. "Diam saja sambil menunduk dan menulis catatan tanpa menjawab CFO."',
        tag: 'Silence / Withdrawing',
        safetyDelta: -15,
        integrityDelta: -15,
        feedback: 'Menghindar (Silence) membuat masalah menggantung dan menghambat penyelesaian fieldwork.',
      },
    ],
  },
  {
    round: 3,
    cfoQuote:
      '"Hmm... memang tidak ada addendum Desember sih. Tapi saya khawatir Bank Mandiri kaget melihat laba bersih turun Rp360 juta gara-gara koreksi margin ini..."',
    choices: [
      {
        label: 'A. "[AMPP + WWWF Move to Action] Kekhawatiran Bapak sangat wajar. Mari kita cek bareng rasio covenant Bank Mandiri post-AJE di KKP D1.Q — angkanya ternyata masih aman (DER 1,82x ≤ 2,5x). Bagaimana jika siang ini pukul 14.00 tim Ibu Ani posting AJE-24 beserta pasangan COGS-nya, lalu kita review draft CALK-nya bersama Manager kami besok pagi?"',
        tag: 'Crucial Way: Mutual Purpose + WWWF',
        safetyDelta: +25,
        integrityDelta: +25,
        feedback: 'SEMPURNA! Kamu menjawab ketakutan sejati CFO (covenant bank masih aman!) dan menutup percakapan dengan WWWF (Who does What by When + Follow-up)!',
      },
      {
        label: 'B. "Urusan bank itu tanggung jawab manajemen Pak, tugas kami cuma bikin AJE."',
        tag: 'Dingin & Tidak Membantu',
        safetyDelta: -25,
        integrityDelta: +5,
        feedback: 'Benar secara batas tugas, tapi terlalu kaku — klien jadi enggan bekerja sama pada temuan berikutnya.',
      },
      {
        label: 'C. "Ya sudah kita catat setengahnya saja Rp600 juta biar sama-sama enak ya Pak."',
        tag: 'Kompromi Melanggar Standar!',
        safetyDelta: +5,
        integrityDelta: -45,
        feedback: 'DILARANG! Kebenaran akuntansi tidak boleh ditawar 50-50 seperti di pasar!',
      },
    ],
  },
];

export default function CrucialRoleplayLab() {
  const [roundIdx, setRoundIdx] = useState(0);
  const [safety, setSafety] = useState(40);
  const [integrity, setIntegrity] = useState(40);
  const [picked, setPicked] = useState(null);
  const [finished, setFinished] = useState(false);

  const current = ROUNDS[roundIdx];

  const handlePick = (idx) => {
    if (picked !== null) return;
    const ch = current.choices[idx];
    const nextSafety = Math.min(100, Math.max(0, safety + ch.safetyDelta));
    const nextIntegrity = Math.min(100, Math.max(0, integrity + ch.integrityDelta));
    setSafety(nextSafety);
    setIntegrity(nextIntegrity);
    setPicked(idx);
  };

  const nextRound = () => {
    if (roundIdx < ROUNDS.length - 1) {
      setRoundIdx((r) => r + 1);
      setPicked(null);
    } else {
      setFinished(true);
      if (safety >= 75 && integrity >= 75) fireConfetti();
    }
  };

  const reset = () => {
    setRoundIdx(0);
    setSafety(40);
    setIntegrity(40);
    setPicked(null);
    setFinished(false);
  };

  const won = safety >= 75 && integrity >= 75;

  return (
    <div className="card" style={{ padding: 22, display: 'grid', gap: 18 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, flexWrap: 'wrap' }}>
        <div>
          <span className="eyebrow" style={{ color: 'var(--accent-crimson-text)' }}>
            Boss Roleplay · Crucial Conversations Simulator (3 Babak Negosiasi Klien)
          </span>
          <h3 style={{ fontSize: 19, fontWeight: 800, display: 'flex', alignItems: 'center', gap: 8, marginTop: 4 }}>
            <MessageCircle size={20} style={{ color: 'var(--accent-cobalt)', flexShrink: 0 }} />
            Roleplay Interaktif: Hadapi CFO Marah Menolak AJE Rp1,2 M!
          </h3>
          <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', marginTop: 4 }}>
            Jaga <strong>Rasa Aman Klien (Safety)</strong> DAN <strong>Integritas Standar Audit</strong> tetap ≥ 75% sampai akhir babak ke-3!
          </p>
        </div>
        <button type="button" className="btn btn-secondary" style={{ fontSize: 12, padding: '6px 11px' }} onClick={reset}>
          <RotateCcw size={13} /> Ulangi Roleplay
        </button>
      </div>

      {/* Live Dual Meters */}
      <div className="grid-2" style={{ gap: 12 }}>
        <div style={{ padding: 12, borderRadius: 'var(--radius-sm)', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, fontWeight: 700, marginBottom: 6 }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <Flame size={14} style={{ color: 'var(--accent-gold)' }} /> Safety Meter (Rasa Aman Klien)
            </span>
            <span className="num">{safety}%</span>
          </div>
          <div className="progress-bar-track" style={{ height: 8 }}>
            <div style={{ width: `${safety}%`, height: '100%', background: safety >= 70 ? 'var(--accent-emerald)' : safety >= 40 ? 'var(--accent-gold)' : 'var(--accent-crimson)', borderRadius: 99, transition: 'width 250ms ease' }} />
          </div>
        </div>

        <div style={{ padding: 12, borderRadius: 'var(--radius-sm)', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, fontWeight: 700, marginBottom: 6 }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <ShieldCheck size={14} style={{ color: 'var(--accent-cobalt)' }} /> Audit Integrity Meter (SA / PSAK)
            </span>
            <span className="num">{integrity}%</span>
          </div>
          <div className="progress-bar-track" style={{ height: 8 }}>
            <div style={{ width: `${integrity}%`, height: '100%', background: integrity >= 70 ? 'var(--accent-cobalt)' : 'var(--accent-crimson)', borderRadius: 99, transition: 'width 250ms ease' }} />
          </div>
        </div>
      </div>

      {finished ? (
        <div className={`callout ${won ? 'callout-emerald' : 'callout-gold'}`} style={{ padding: 20, display: 'grid', gap: 10 }}>
          <div style={{ fontSize: 18, fontWeight: 800, display: 'flex', alignItems: 'center', gap: 8 }}>
            <Award size={22} />
            {won
              ? 'PARTNER COMMENDATION! CFO Menyetujui AJE-24 dengan Hubungan Tetap Hangat!'
              : 'Belum Optimal — Salah Satu Meter Di Bawah 75%'}
          </div>
          <p style={{ fontSize: 14, margin: 0 }}>
            {won
              ? `Skor Akhir: Safety ${safety}% · Audit Integrity ${integrity}%. Kamu berhasil menghindari Fool's Choice — tegas pada PSAK 115 sekaligus menjaga rasa aman CFO menggunakan Contrasting, STATE, Mirror, dan WWWF!`
              : `Skor Akhir: Safety ${safety}% · Audit Integrity ${integrity}%. Ingat: auditor hebat TIDAK mengalah pada tekanan (Integrity jatuh) dan TIDAK pula langsung mengancam opini WDP (Safety jatuh). Coba ulangi dan gunakan pola Contrasting + STATE!`}
          </p>
          <div>
            <button type="button" className="btn btn-primary" onClick={reset}>
              <RotateCcw size={14} /> Mainkan Ulang
            </button>
          </div>
        </div>
      ) : (
        <div style={{ display: 'grid', gap: 14 }}>
          <div className="callout callout-gold" style={{ padding: 16 }}>
            <div style={{ fontSize: 11.5, fontWeight: 800, textTransform: 'uppercase', marginBottom: 5 }}>
              Babak {current.round} / {ROUNDS.length} · Ucapan CFO PT Nusantara:
            </div>
            <div style={{ fontSize: 14.5, fontWeight: 700, fontStyle: 'italic', lineHeight: 1.65 }}>
              {current.cfoQuote}
            </div>
          </div>

          <div style={{ display: 'grid', gap: 10 }}>
            {current.choices.map((ch, idx) => {
              const isPicked = picked === idx;
              const isCrucial = ch.tag.startsWith('Crucial Way');
              let border = 'var(--border-strong)';
              let bg = 'var(--bg-elevated)';
              if (picked !== null) {
                if (isPicked) {
                  border = isCrucial ? 'var(--accent-emerald)' : 'var(--accent-crimson)';
                  bg = isCrucial ? 'var(--accent-emerald-soft)' : 'var(--accent-crimson-soft)';
                }
              }
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handlePick(idx)}
                  style={{
                    textAlign: 'left',
                    padding: '13px 15px',
                    borderRadius: 'var(--radius-sm)',
                    border: `1.5px solid ${border}`,
                    background: bg,
                    color: 'var(--text-primary)',
                    fontSize: 13.5,
                    lineHeight: 1.6,
                    cursor: picked !== null ? 'default' : 'pointer',
                  }}
                >
                  <div>{ch.label}</div>
                  {picked !== null && isPicked && (
                    <div style={{ marginTop: 8, paddingTop: 8, borderTop: '1px solid var(--border-subtle)', fontSize: 12.5 }}>
                      <strong style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                        <CheckCircle2 size={14} /> {ch.tag} (Safety {ch.safetyDelta >= 0 ? `+${ch.safetyDelta}` : ch.safetyDelta}% · Integrity {ch.integrityDelta >= 0 ? `+${ch.integrityDelta}` : ch.integrityDelta}%)
                      </strong>
                      <div style={{ marginTop: 4 }}>{ch.feedback}</div>
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {picked !== null && (
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button type="button" className="btn btn-primary" onClick={nextRound}>
                {roundIdx < ROUNDS.length - 1 ? `Lanjut ke Babak ${roundIdx + 2} →` : 'Lihat Evaluasi Partner →'}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
