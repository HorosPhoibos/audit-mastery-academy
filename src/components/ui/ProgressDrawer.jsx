import React from 'react';
import { X, CheckCircle2, Circle, Award, Sparkles, ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { SYLLABUS_MODULES } from '../../data/syllabusData';
import { ACCOUNTS_PLAYBOOK } from '../../data/accountsData';
import { AUDIT_LIFECYCLE_PHASES } from '../../data/workpaperData';
import { INDUSTRY_PLAYBOOKS } from '../../data/industryData';
import { TOTAL_TRACKABLE, getAuditorRank } from '../layout/Sidebar';

const FORENSIC_PILLARS = [
  { id: 'forensic-shenanigans', label: 'Financial Shenanigans (EM 1–7 & CF 1–4)' },
  { id: 'forensic-scandals', label: '6 Audit Scandals & Forensic Kit (Lessambo)' },
  { id: 'forensic-legal', label: 'Auditor Legal Liability Matrix (Lessambo)' },
  { id: 'forensic-crucial', label: 'Crucial Conversations & 5 Client Scripts' },
];

export default function ProgressDrawer() {
  const {
    progressOpen,
    setProgressOpen,
    masteryMap,
    toggleMastery,
    masteredCount,
    quizBest,
    flashcardStatus,
    navigate,
  } = useApp();

  if (!progressOpen) return null;

  const pct = Math.min(100, Math.round((masteredCount / TOTAL_TRACKABLE) * 100));
  const masteredCards = Object.values(flashcardStatus).filter((v) => v === 'mastered').length;

  const groups = [
    {
      title: 'Siklus Audit (5 Fase)',
      page: 'lifecycle',
      items: AUDIT_LIFECYCLE_PHASES.map((p) => ({
        id: p.id,
        label: `${p.code} · ${p.short}`,
        onGo: () => {
          setProgressOpen(false);
          navigate('lifecycle');
        },
      })),
    },
    {
      title: 'Silabus Top-10 & CPA (8 Modul)',
      page: 'syllabus',
      items: SYLLABUS_MODULES.map((m) => ({
        id: m.id,
        label: `Modul ${m.number} · ${m.title}`,
        onGo: () => {
          setProgressOpen(false);
          navigate('syllabus');
        },
      })),
    },
    {
      title: 'Field Playbook per Akun (18 Area KAP)',
      page: 'accounts',
      items: ACCOUNTS_PLAYBOOK.map((a) => ({
        id: `acc-${a.id}`,
        label: `${a.kkpIndex} · ${a.name}`,
        onGo: () => {
          setProgressOpen(false);
          navigate('accounts', { accountId: a.id });
        },
      })),
    },
    {
      title: 'Panduan Audit per Industri (12 Industri)',
      page: 'industries',
      items: INDUSTRY_PLAYBOOKS.map((ind) => ({
        id: `ind-${ind.id}`,
        label: `${ind.name} (${ind.badge})`,
        onGo: () => {
          setProgressOpen(false);
          navigate('industries');
        },
      })),
    },
    {
      title: 'Forensik, Shenanigans, Jasa Lain & Big 4 (5 Pilar)',
      page: 'forensics',
      items: [
        ...FORENSIC_PILLARS.map((f) => ({
          id: f.id,
          label: f.label,
          onGo: () => {
            setProgressOpen(false);
            navigate('forensics');
          },
        })),
        {
          id: 'services-big4-oci',
          label: 'Jasa Lain KAP (AUP/FDD/KPPK), Benchmark Big 4 & OCI',
          onGo: () => {
            setProgressOpen(false);
            navigate('other-services');
          },
        },
      ],
    },
  ];

  return (
    <div
      className="modal-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) setProgressOpen(false);
      }}
      style={{ alignItems: 'flex-start', paddingTop: '5vh' }}
    >
      <div
        className="command-modal"
        style={{
          width: 'min(660px, 94vw)',
          maxHeight: '86vh',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <div
          style={{
            padding: '18px 22px',
            borderBottom: '1px solid var(--border-subtle)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
          }}
        >
          <div>
            <div style={{ fontSize: 16, fontWeight: 800, display: 'flex', alignItems: 'center', gap: 8 }}>
              <Award size={18} style={{ color: 'var(--accent-emerald)' }} />
              Audit Mastery Sign-Off Tracker
            </div>
            <div style={{ fontSize: 12.5, color: 'var(--text-muted)', marginTop: 2 }}>
              Tandai setiap modul & area KKP saat kamu sudah benar-benar paham di lapangan. Tersimpan lokal di browser.
            </div>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={() => setProgressOpen(false)}
            aria-label="Tutup"
          >
            <X size={16} />
          </button>
        </div>

        <div style={{ padding: '16px 22px', background: 'var(--bg-surface)', borderBottom: '1px solid var(--border-subtle)' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 140px), 1fr))', gap: 10, marginBottom: 12 }}>
            <div className="card" style={{ padding: '10px 12px' }}>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600 }}>Sign-Off KKP</div>
              <div className="num" style={{ fontSize: 20, fontWeight: 800, color: 'var(--accent-emerald-text)' }}>
                {masteredCount} / {TOTAL_TRACKABLE}
              </div>
            </div>
            <div className="card" style={{ padding: '10px 12px' }}>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600 }}>Skor Terbaik CPA Quiz</div>
              <div className="num" style={{ fontSize: 20, fontWeight: 800, color: 'var(--accent-cobalt)' }}>
                {quizBest} / 12
              </div>
            </div>
            <div className="card" style={{ padding: '10px 12px' }}>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600 }}>Flashcards Dikuasai</div>
              <div className="num" style={{ fontSize: 20, fontWeight: 800, color: 'var(--accent-gold)' }}>
                {masteredCards} / 20
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, fontWeight: 700, marginBottom: 6 }}>
            <span>Rank Saat Ini: <strong style={{ color: 'var(--accent-cobalt)' }}>{getAuditorRank(masteredCount)}</strong></span>
            <span className="num" style={{ color: 'var(--accent-emerald-text)' }}>{pct}%</span>
          </div>
          <div className="progress-bar-track" style={{ height: 8 }}>
            <div className="progress-bar-fill" style={{ width: `${pct}%` }} />
          </div>
        </div>

        <div style={{ overflowY: 'auto', padding: '16px 22px', display: 'grid', gap: 18 }}>
          {groups.map((grp) => {
            const done = grp.items.filter((i) => masteryMap[i.id]).length;
            return (
              <div key={grp.title}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: 8,
                  }}
                >
                  <span style={{ fontSize: 12, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-muted)' }}>
                    {grp.title}
                  </span>
                  <span className="badge badge-neutral num">
                    {done}/{grp.items.length}
                  </span>
                </div>
                <div style={{ display: 'grid', gap: 6 }}>
                  {grp.items.map((item) => {
                    const checked = Boolean(masteryMap[item.id]);
                    return (
                      <div
                        key={item.id}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: 8,
                          padding: '8px 12px',
                          borderRadius: 'var(--radius-sm)',
                          border: `1px solid ${checked ? 'rgba(5,150,105,0.3)' : 'var(--border-subtle)'}`,
                          background: checked ? 'var(--accent-emerald-soft)' : 'var(--bg-elevated)',
                        }}
                      >
                        <button
                          type="button"
                          onClick={() => toggleMastery(item.id)}
                          style={{
                            all: 'unset',
                            display: 'flex',
                            alignItems: 'center',
                            gap: 8,
                            cursor: 'pointer',
                            flex: 1,
                            fontSize: 13,
                            fontWeight: 600,
                            color: checked ? 'var(--accent-emerald-text)' : 'var(--text-primary)',
                          }}
                        >
                          {checked ? (
                            <CheckCircle2 size={16} style={{ color: 'var(--accent-emerald)', flexShrink: 0 }} />
                          ) : (
                            <Circle size={16} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
                          )}
                          <span>{item.label}</span>
                        </button>
                        <button
                          type="button"
                          className="btn btn-ghost"
                          style={{ padding: '4px 8px', fontSize: 11.5 }}
                          onClick={item.onGo}
                        >
                          Buka <ArrowRight size={12} />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        <div
          style={{
            padding: '12px 22px',
            borderTop: '1px solid var(--border-subtle)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 10,
            background: 'var(--bg-surface)',
          }}
        >
          <span style={{ fontSize: 12, color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <Sparkles size={13} style={{ color: 'var(--accent-gold)' }} />
            Tip: Klik tombol "Tandai Kuasai" di setiap halaman materi.
          </span>
          <button type="button" className="btn btn-primary" onClick={() => setProgressOpen(false)}>
            Selesai
          </button>
        </div>
      </div>
    </div>
  );
}
