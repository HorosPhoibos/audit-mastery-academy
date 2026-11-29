import React, { useState } from 'react';
import { CheckSquare, Square, Copy, Check, Mail, Briefcase, Award, Sparkles } from 'lucide-react';
import { TA_SURVIVAL_GUIDE } from '../data/syllabusData';

export default function TaSurvivalGuidePage() {
  const [checkedTb, setCheckedTb] = useState({});
  const [copied, setCopied] = useState(false);

  const toggleCheck = (step) => setCheckedTb((p) => ({ ...p, [step]: !p[step] }));

  const copyTemplate = async () => {
    try {
      await navigator.clipboard.writeText(TA_SURVIVAL_GUIDE.pbcEmailTemplate);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div style={{ display: 'grid', gap: 22 }}>
      <div className="page-header">
        <span className="eyebrow" style={{ color: 'var(--accent-emerald-text)' }}>
          Partner Mentorship · Field Survival Playbook
        </span>
        <h1 className="page-title">Technical Assistant (Year-1) Survival Guide & Karir KAP</h1>
        <p className="page-lead">
          Panduan praktis yang jarang diajarkan di bangku kuliah: apa yang harus dicek menit pertama menerima Trial Balance, cara menagih PBC secara profesional, format balasan Review Note yang disukai Manager, hingga tangga karir menuju Partner.
        </p>
      </div>

      {/* 5 TB Sanity Checks (Interactive Checklist) */}
      <div className="card" style={{ padding: 22 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, flexWrap: 'wrap', gap: 8 }}>
          <div>
            <span className="eyebrow" style={{ color: 'var(--accent-cobalt)' }}>Langkah Menit Pertama di Klien</span>
            <h2 style={{ fontSize: 18, fontWeight: 800, marginTop: 2 }}>
              5 TB Sanity Checks Wajib Sebelum Membuat Lead Schedule (Klik untuk Centang)
            </h2>
          </div>
          <span className="badge badge-emerald num">
            {Object.values(checkedTb).filter(Boolean).length} / {TA_SURVIVAL_GUIDE.tbSanityChecks.length} Selesai
          </span>
        </div>

        <div style={{ display: 'grid', gap: 10 }}>
          {TA_SURVIVAL_GUIDE.tbSanityChecks.map((item) => {
            const done = !!checkedTb[item.step];
            return (
              <button
                key={item.step}
                type="button"
                onClick={() => toggleCheck(item.step)}
                style={{
                  textAlign: 'left',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 12,
                  padding: '13px 15px',
                  borderRadius: 'var(--radius-sm)',
                  border: `1px solid ${done ? 'var(--accent-emerald)' : 'var(--border-subtle)'}`,
                  background: done ? 'var(--accent-emerald-soft)' : 'var(--bg-surface)',
                  cursor: 'pointer',
                  color: 'var(--text-primary)',
                }}
              >
                {done ? (
                  <CheckSquare size={18} style={{ color: 'var(--accent-emerald)', flexShrink: 0, marginTop: 2 }} />
                ) : (
                  <Square size={18} style={{ color: 'var(--text-muted)', flexShrink: 0, marginTop: 2 }} />
                )}
                <div>
                  <div style={{ fontWeight: 800, fontSize: 14, marginBottom: 3 }}>
                    <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent-cobalt)', marginRight: 6 }}>{item.step}</span>
                    {item.title}
                  </div>
                  <div style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.55 }}>{item.detail}</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* PBC Chase Email Template + Review Note 3-Part Formula */}
      <div className="grid-2" style={{ gap: 18, alignItems: 'start' }}>
        <div className="card" style={{ padding: 20 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', marginBottom: 12, gap: 8 }}>
            <h3 style={{ fontSize: 16, fontWeight: 800, display: 'flex', alignItems: 'center', gap: 7, margin: 0 }}>
              <Mail size={16} style={{ color: 'var(--accent-cobalt)', flexShrink: 0 }} /> Template Email Follow-Up PBC
            </h3>
            <button type="button" className="btn btn-secondary" style={{ fontSize: 12, padding: '6px 11px' }} onClick={copyTemplate}>
              {copied ? <><Check size={14} /> Tersalin!</> : <><Copy size={14} /> Salin Template</>}
            </button>
          </div>
          <pre
            style={{
              margin: 0,
              padding: 14,
              borderRadius: 'var(--radius-sm)',
              background: 'var(--bg-subtle)',
              border: '1px solid var(--border-subtle)',
              fontFamily: 'var(--font-sans)',
              fontSize: 12.5,
              lineHeight: 1.6,
              whiteSpace: 'pre-wrap',
              overflowWrap: 'anywhere',
              maxWidth: '100%',
              color: 'var(--text-secondary)',
            }}
          >
            {TA_SURVIVAL_GUIDE.pbcEmailTemplate}
          </pre>
        </div>

        <div className="card" style={{ padding: 20, display: 'grid', gap: 14 }}>
          <div>
            <h3 style={{ fontSize: 16, fontWeight: 800, marginBottom: 4 }}>
              Formula 3-Bagian Membalas Review Notes (RN) Senior/Manager
            </h3>
            <p style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>
              Jangan pernah hanya membalas <em>"Done, Kak"</em> — selalu gunakan struktur ini agar RN langsung di-clear dalam 1 putaran!
            </p>
          </div>

          <div style={{ display: 'grid', gap: 10 }}>
            {TA_SURVIVAL_GUIDE.reviewNoteFormat.map((rn) => (
              <div
                key={rn.part}
                style={{
                  padding: '11px 13px',
                  borderRadius: 'var(--radius-sm)',
                  background: 'var(--bg-surface)',
                  borderLeft: '3px solid var(--accent-cobalt)',
                }}
              >
                <div style={{ fontWeight: 800, fontSize: 13, marginBottom: 4 }}>{rn.part}</div>
                <div style={{ fontSize: 12.5, color: 'var(--text-secondary)', fontStyle: 'italic', lineHeight: 1.55 }}>
                  {rn.example}
                </div>
              </div>
            ))}
          </div>

          {TA_SURVIVAL_GUIDE.partnerFiveHabits && (
            <div className="callout callout-gold" style={{ fontSize: 12.5 }}>
              <div style={{ fontWeight: 800, marginBottom: 6, display: 'flex', alignItems: 'center', gap: 6 }}>
                <Sparkles size={14} /> 5 Kebiasaan Junior yang Cepat Naik Pangkat Jadi Senior
              </div>
              <ul style={{ paddingLeft: 16, margin: 0, display: 'grid', gap: 4 }}>
                {TA_SURVIVAL_GUIDE.partnerFiveHabits.map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Career Roadmap TA -> Partner */}
      <div className="card" style={{ padding: 22 }}>
        <h2 style={{ fontSize: 18, fontWeight: 800, display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
          <Briefcase size={18} style={{ color: 'var(--accent-cobalt)' }} /> Peta Karir KAP: Technical Assistant → Signing Partner
        </h2>
        <div className="grid-2" style={{ gap: 14 }}>
          {TA_SURVIVAL_GUIDE.careerRoadmap.map((c) => (
            <div
              key={c.level}
              style={{
                padding: 16,
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border-subtle)',
                background: 'var(--bg-surface)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 6, flexWrap: 'wrap' }}>
                <strong style={{ fontSize: 14.5 }}>{c.level}</strong>
                <span className="badge badge-cobalt">{c.years}</span>
              </div>
              <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--accent-emerald-text)', marginBottom: 6 }}>
                Archetype: {c.archetype}
              </div>
              <p style={{ fontSize: 12.5, color: 'var(--text-secondary)', lineHeight: 1.55, marginBottom: 8 }}>
                {c.focus}
              </p>
              <div style={{ fontSize: 12, display: 'flex', alignItems: 'center', gap: 5, color: 'var(--text-primary)' }}>
                <Award size={13} style={{ color: 'var(--accent-gold)', flexShrink: 0 }} />
                <span><strong>Sertifikasi:</strong> {c.cert}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
