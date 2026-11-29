import React, { useState } from 'react';
import { GraduationCap, BookOpen, Compass, CheckCircle2, Globe2 } from 'lucide-react';
import {
  TOP_UNIVERSITIES,
  CORE_TEXTBOOKS,
  SYLLABUS_MODULES,
  ROADMAP_30_60_90,
} from '../data/syllabusData';
import DepthBlock from '../components/ui/DepthBlock';
import MasterySignOff from '../components/ui/MasterySignOff';
import KkpBadge from '../components/ui/KkpBadge';

export default function SyllabusPage() {
  const [regionFilter, setRegionFilter] = useState('Semua');

  const filteredUniv =
    regionFilter === 'Semua'
      ? TOP_UNIVERSITIES
      : TOP_UNIVERSITIES.filter((u) => u.region === regionFilter);

  return (
    <div style={{ display: 'grid', gap: 24 }}>
      <div className="page-header">
        <span className="eyebrow" style={{ color: 'var(--accent-cobalt)' }}>
          Academic Rigor · Top-10 World Universities + CPA Indonesia (IAPI) & US CPA (AUD)
        </span>
        <h1 className="page-title">Silabus Audit Komprehensif & Peta Sertifikasi CPA</h1>
        <p className="page-lead">
          Disintesis dari kurikulum Wharton, UT Austin (#1 US Accounting), NYU Stern, MIT Sloan, Chicago Booth, LSE, Oxford, Stanford, FEB UI, dan FEB UGM — dipetakan langsung ke 8 Modul CPA dan Indeks KKP harian kamu!
        </p>
      </div>

      {/* 8 Unified Curriculum Modules */}
      <section style={{ display: 'grid', gap: 14 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Compass size={19} style={{ color: 'var(--accent-cobalt)' }} />
          <h2 style={{ fontSize: 19, fontWeight: 800 }}>8 Modul Inti Kurikulum Audit & CPA Blueprint</h2>
        </div>

        <div style={{ display: 'grid', gap: 14 }}>
          {SYLLABUS_MODULES.map((mod) => (
            <div key={mod.id} className="card" style={{ padding: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, flexWrap: 'wrap', marginBottom: 8 }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                    <span className="badge badge-cobalt" style={{ fontFamily: 'var(--font-mono)' }}>MODUL {mod.number}</span>
                    <h3 style={{ fontSize: 16.5, fontWeight: 800 }}>{mod.title}</h3>
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>
                    {mod.phase} · <strong>US CPA:</strong> {mod.usCpa} · <strong>CPA ID:</strong> {mod.idCpa}
                  </div>
                </div>
                <MasterySignOff itemId={mod.id} label={`Kuasai Modul ${mod.number}`} />
              </div>

              <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.65, marginBottom: 12 }}>
                {mod.quickSummary}
              </p>

              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 10 }}>
                {mod.standards.map((s) => (
                  <span key={s} className="badge badge-neutral" style={{ fontFamily: 'var(--font-mono)' }}>{s}</span>
                ))}
                {mod.kkp.map((k) => (
                  <KkpBadge key={k} code={k} />
                ))}
              </div>

              <DepthBlock label="Silabus Detail & Topik Ujian CPA (Mode Mendalam)">
                <div style={{ display: 'grid', gap: 6 }}>
                  {mod.deepTopics.map((t, i) => (
                    <div key={i} style={{ display: 'flex', gap: 8, fontSize: 13, color: 'var(--text-primary)', lineHeight: 1.55 }}>
                      <CheckCircle2 size={14} style={{ color: 'var(--accent-cobalt)', flexShrink: 0, marginTop: 3 }} />
                      <span>{t}</span>
                    </div>
                  ))}
                </div>
              </DepthBlock>
            </div>
          ))}
        </div>
      </section>

      {/* Top-10 World Universities Comparison Matrix */}
      <section className="card" style={{ padding: 22 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 14 }}>
          <div>
            <span className="eyebrow" style={{ color: 'var(--accent-emerald-text)' }}>
              Benchmark Akademik Global
            </span>
            <h2 style={{ fontSize: 18, fontWeight: 800, display: 'flex', alignItems: 'center', gap: 8, marginTop: 2 }}>
              <Globe2 size={18} /> Perbandingan Silabus Audit Top-10 Universitas Dunia + Indonesia
            </h2>
          </div>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {['Semua', 'US', 'UK', 'ID'].map((r) => (
              <button
                key={r}
                type="button"
                className={`chip ${regionFilter === r ? 'active' : ''}`}
                onClick={() => setRegionFilter(r)}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        <div className="table-scroll-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Universitas</th>
                <th>Mata Kuliah Audit</th>
                <th>Fokus Inti Kurikulum</th>
                <th>Buku / Bahan Utama</th>
              </tr>
            </thead>
            <tbody>
              {filteredUniv.map((u) => (
                <tr key={u.rank}>
                  <td className="num" style={{ fontWeight: 800 }}>{u.rank}</td>
                  <td>
                    <strong>{u.name}</strong>
                    <div><span className="badge badge-neutral" style={{ marginTop: 3 }}>{u.region}</span></div>
                  </td>
                  <td style={{ fontSize: 12.5, fontWeight: 600 }}>{u.course}</td>
                  <td style={{ fontSize: 12.5, color: 'var(--text-secondary)' }}>{u.focus}</td>
                  <td style={{ fontSize: 12, color: 'var(--text-muted)' }}>{u.textbook}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 6 Definitive Textbooks */}
      <section style={{ display: 'grid', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <BookOpen size={18} style={{ color: 'var(--accent-gold)' }} />
          <h2 style={{ fontSize: 18, fontWeight: 800 }}>6 Buku Teks & Referensi Utama Auditor Dunia</h2>
        </div>
        <div className="grid-2">
          {CORE_TEXTBOOKS.map((b) => (
            <div key={b.title} className="card" style={{ padding: 18 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 8, marginBottom: 6 }}>
                <h3 style={{ fontSize: 15, fontWeight: 800, lineHeight: 1.4 }}>{b.title}</h3>
                <span className="badge badge-gold" style={{ flexShrink: 0 }}>{b.bestFor}</span>
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 8 }}>
                {b.authors} · <em>{b.publisher}</em>
              </div>
              <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{b.strength}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 30-60-90 Day CPA & Field Roadmap */}
      <section style={{ display: 'grid', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <GraduationCap size={19} style={{ color: 'var(--accent-emerald)' }} />
          <h2 style={{ fontSize: 18, fontWeight: 800 }}>Peta Belajar 30–60–90 Hari (TA Tahun 1 → CPA Ready)</h2>
        </div>
        <div className="grid-3">
          {ROADMAP_30_60_90.map((r) => (
            <div key={r.phase} className="card" style={{ padding: 18 }}>
              <span className={`badge badge-${r.color}`} style={{ marginBottom: 8 }}>{r.phase}</span>
              <h3 style={{ fontSize: 15.5, fontWeight: 800, marginBottom: 10 }}>{r.title}</h3>
              <div style={{ display: 'grid', gap: 7 }}>
                {r.goals.map((g, i) => (
                  <div key={i} style={{ display: 'flex', gap: 7, fontSize: 12.5, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    <CheckCircle2 size={14} style={{ color: 'var(--accent-emerald)', flexShrink: 0, marginTop: 2 }} />
                    <span>{g}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
