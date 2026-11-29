import React from 'react';
import {
  ArrowRight,
  Search,
  Compass,
  BookOpenCheck,
  Building2,
  FlaskConical,
  Award,
  Zap,
  GraduationCap,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { TOTAL_TRACKABLE, getAuditorRank } from '../components/layout/Sidebar';

const LEARNING_STEPS = [
  {
    id: 'ch1',
    num: '01',
    title: 'Bab 1 · Dasar Audit, Kasus Nyata & Hari Pertama di KAP',
    desc: 'Paling cocok buat mulai! Pelajari audit dari nol pakai 1 cerita nyata (PT Kopi Nusantara), animasi 3-Way Match & Rekonsiliasi Bank, alur A–F, plus 5 hal yang wajib dicek saat terima Trial Balance.',
    tags: 'Pemula · ~15 menit',
    icon: Compass,
  },
  {
    id: 'ch2',
    num: '02',
    title: 'Bab 2 · Prosedur 18 Akun, KKP, Rumus Excel & Generator Surat',
    desc: 'Panduan langkah demi langkah 18 akun (Kas, Piutang, Stok, Utang/SURL, Pinjaman Bank, Pajak, Konsolidasi, Transfer Pricing), contoh Excel KKP, 6 rumus Excel audit siap copy, & generator surat konfirmasi!',
    tags: 'Referensi Harian Klien · 18 Akun + Excel',
    icon: BookOpenCheck,
  },
  {
    id: 'ch3',
    num: '03',
    title: 'Bab 3 · Audit 12 Industri, Jasa Lain KAP & Standar Big 4',
    desc: 'Lihat beda tiap industri (Logistik tidak punya stok, Restoran pakai PB1, Konstruksi PPh Final), jasa lain (AUP, FDD, KPPK, Reviu, Kompilasi), kesetaraan dengan Big 4, dan panduan OCI.',
    tags: '12 Industri · FDD/AUP · Big 4',
    icon: Building2,
  },
  {
    id: 'ch4',
    num: '04',
    title: 'Bab 4 · Game Audit Detective, 5 Simulator & Hadapi Klien',
    desc: 'Mainkan mini-game Audit Detective (tangkap 6 fraud di KKP asli!), praktikkan 5 simulator (Vouching/Tracing, Materialitas, Rasio, Opini, Pajak), 15 Shenanigans, dan skrip bicara saat CFO menolak AJE.',
    tags: 'Game + 5 Lab · Forensik',
    icon: FlaskConical,
  },
  {
    id: 'ch5',
    num: '05',
    title: 'Bab 5 · Siap Ujian CPA, Indeks SA/PSAK 2024+ & Glosarium',
    desc: 'Latihan 12 soal gaya CPA & 20 kartu 3D Flashcards, konverter PSAK lama→2024+, jembatan Kieso IFRS, silabus Top-10 Universitas, dan kamus 48+ istilah audit + YouTube/PDF.',
    tags: 'CPA Ready · Kamus Lengkap',
    icon: Award,
  },
];

const QUICK_ACCOUNTS = [
  { id: 'kas-bank', code: 'D1.D', label: 'Kas & Bank' },
  { id: 'piutang', code: 'D1.E', label: 'Piutang & ECL' },
  { id: 'aset-tetap', code: 'D1.J', label: 'Aset Tetap & Sewa' },
  { id: 'utang-usaha', code: 'D1.N', label: 'Utang & SURL' },
  { id: 'pinjaman-bank', code: 'D1.Q', label: 'Pinjaman Bank' },
  { id: 'perpajakan', code: 'D1.U', label: 'Pajak & DTA/DTL' },
  { id: 'pendapatan', code: 'D1.W', label: 'Pendapatan' },
  { id: 'konsolidasi-grup', code: 'D2', label: 'Konsolidasi' },
  { id: 'transfer-pricing', code: 'D7.TP', label: 'Transfer Pricing' },
];

export default function DashboardPage() {
  const { depth, setDepth, navigate, setSearchOpen, masteredCount } = useApp();
  const pct = Math.min(100, Math.round((masteredCount / TOTAL_TRACKABLE) * 100));

  return (
    <div style={{ display: 'grid', gap: 32, maxWidth: 900, margin: '0 auto' }}>
      {/* 1. CALM, CLEAN HERO — ZERO CLUTTER */}
      <section style={{ paddingTop: 6 }}>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            fontSize: 12.5,
            fontWeight: 700,
            color: 'var(--accent-emerald-text)',
            background: 'var(--accent-emerald-soft)',
            padding: '5px 12px',
            borderRadius: 99,
            marginBottom: 14,
          }}
        >
          Peta Belajar Terarah · {getAuditorRank(masteredCount)} ({pct}% Selesai)
        </div>

        <h1
          style={{
            fontSize: 'clamp(1.7rem, 1.35rem + 1.5vw, 2.35rem)',
            fontWeight: 800,
            lineHeight: 1.22,
            letterSpacing: '-0.025em',
            marginBottom: 12,
          }}
        >
          Belajar Audit dari Nol sampai Siap Kerja & CPA — Cukup Ikuti 5 Bab Berurutan.
        </h1>

        <p
          style={{
            fontSize: 16,
            color: 'var(--text-secondary)',
            lineHeight: 1.75,
            maxWidth: '64ch',
            marginBottom: 22,
          }}
        >
          Tidak perlu bingung mau mulai dari mana. Ikuti <strong>Bab 1 → Bab 5</strong> secara urut, atau langsung lompat ke akun yang sedang kamu kerjakan hari ini. Arahkan kursor ke kode seperti <code>SA 210</code> atau <code>PSAK 201</code> kapan saja untuk melihat artinya secara instan.
        </p>

        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
          <button
            type="button"
            className="btn btn-primary"
            style={{ padding: '12px 20px', fontSize: 14.5 }}
            onClick={() => navigate('ch1', { subTab: 'story' })}
          >
            Mulai dari Bab 1 (Paling Gampang) <ArrowRight size={16} />
          </button>

          <button
            type="button"
            className="btn btn-secondary"
            style={{ padding: '12px 18px', fontSize: 14 }}
            onClick={() => setSearchOpen(true)}
          >
            <Search size={15} /> Cari Cepat Apa Saja (⌘K)
          </button>
        </div>
      </section>

      {/* 2. SIMPLE MODE EXPLAINER BAR */}
      <section
        className="card"
        style={{
          padding: '16px 20px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 16,
          flexWrap: 'wrap',
          background: 'var(--bg-surface)',
        }}
      >
        <div style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.55, flex: '1 1 240px', minWidth: 0 }}>
          <strong style={{ color: 'var(--text-primary)' }}>Pilih Gaya Bacaan:</strong>{' '}
          {depth === 'quick'
            ? 'Mode Ringkas aktif — menampilkan langkah inti paling gampang dibaca dulu (cocok saat pemula atau buru-buru di klien).'
            : 'Mode Mendalam aktif — membuka seluruh detail teori SA/PSAK, Fraud Radar, Review Notes, dan contoh Jurnal AJE.'}
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`chip ${depth === 'quick' ? 'active' : ''}`}
            onClick={() => setDepth('quick')}
          >
            <Zap size={13} style={{ marginRight: 5, verticalAlign: -2 }} /> Ringkas (Santai)
          </button>
          <button
            type="button"
            className={`chip ${depth === 'deep' ? 'active' : ''}`}
            onClick={() => setDepth('deep')}
          >
            <GraduationCap size={13} style={{ marginRight: 5, verticalAlign: -2 }} /> Mendalam (Detail CPA)
          </button>
        </div>
      </section>

      {/* 3. LINEAR 5-CHAPTER LEARNING PATH */}
      <section style={{ display: 'grid', gap: 14 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: 8 }}>
          <h2 style={{ fontSize: 19, fontWeight: 800 }}>Jalur Belajar Berurutan (Bab 1 → Bab 5)</h2>
          <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>Klik bab mana saja untuk mulai membaca</span>
        </div>

        <div style={{ display: 'grid', gap: 12 }}>
          {LEARNING_STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => navigate(step.id)}
                className="card journey-step-card"
              >
                <div className="journey-step-num">
                  <Icon size={20} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 4 }}>
                    <span style={{ fontSize: 16, fontWeight: 800, color: 'var(--text-primary)' }}>
                      {step.title}
                    </span>
                    <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)' }}>
                      {step.tags}
                    </span>
                  </div>
                  <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.65, margin: 0 }}>
                    {step.desc}
                  </p>
                </div>
                <ArrowRight size={18} style={{ color: 'var(--accent-cobalt)', flexShrink: 0 }} />
              </button>
            );
          })}
        </div>
      </section>

      {/* 4. QUICK FIELD SHORTCUTS (CALM & COMPACT) */}
      <section className="card" style={{ padding: '20px 22px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 12 }}>
          <div>
            <h2 style={{ fontSize: 16.5, fontWeight: 800 }}>Lagi Kerja di Klien? Lompat Langsung ke Akunnya:</h2>
            <p style={{ fontSize: 13.5, color: 'var(--text-muted)', marginTop: 2 }}>
              Pilih akun di bawah untuk langsung melihat langkah prosedur & jurnal AJE-nya.
            </p>
          </div>
          <button
            type="button"
            className="btn btn-ghost"
            style={{ fontSize: 13 }}
            onClick={() => navigate('ch2', { subTab: 'accounts' })}
          >
            Semua 18 Akun <ArrowRight size={14} />
          </button>
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {QUICK_ACCOUNTS.map((a) => (
            <button
              key={a.id}
              type="button"
              className="chip"
              style={{ padding: '8px 13px', fontSize: 13 }}
              onClick={() => navigate('accounts', { accountId: a.id })}
            >
              <strong style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent-cobalt)', marginRight: 6 }}>
                {a.code}
              </strong>
              {a.label}
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
