import React from 'react';
import { FolderKanban, ShieldCheck, ArrowRight } from 'lucide-react';
import AuditLifecycleFlow from '../components/labs/AuditLifecycleFlow';
import { AUDIT_LIFECYCLE_PHASES } from '../data/workpaperData';
import DepthBlock from '../components/ui/DepthBlock';
import MasterySignOff from '../components/ui/MasterySignOff';
import { useApp } from '../context/AppContext';

export default function LifecyclePage() {
  const { navigate } = useApp();

  return (
    <div style={{ display: 'grid', gap: 22 }}>
      <div className="page-header">
        <span className="eyebrow" style={{ color: 'var(--accent-cobalt)' }}>
          End-to-End Methodology · Selaras Folder KAP (A–F)
        </span>
        <h1 className="page-title">Siklus Audit Lengkap dari Pra-Perikatan (B) hingga Arsip Final (F)</h1>
        <p className="page-lead">
          Pahami peta besar audit sebelum membuka satu pun tab Excel. Klik fase pada diagram interaktif di bawah, lalu pelajari setiap gate persetujuan Partner dan dokumen KKP wajibnya.
        </p>
      </div>

      <AuditLifecycleFlow />

      <div style={{ display: 'grid', gap: 16 }}>
        {AUDIT_LIFECYCLE_PHASES.map((phase) => (
          <div key={phase.id} className="card" style={{ padding: 22 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, flexWrap: 'wrap', marginBottom: 10 }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                  <span className="badge badge-cobalt" style={{ fontFamily: 'var(--font-mono)' }}>FASE {phase.code}</span>
                  <h3 style={{ fontSize: 17.5, fontWeight: 800 }}>{phase.title}</h3>
                </div>
                <div style={{ fontSize: 12, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', marginTop: 4 }}>
                  📁 {phase.folder}
                </div>
              </div>
              <MasterySignOff itemId={phase.id} label={`Kuasai Fase ${phase.code}`} />
            </div>

            <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.65, marginBottom: 12 }}>
              {phase.quickGoal}
            </p>

            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 12 }}>
              {phase.standards.map((s) => (
                <span key={s} className="badge badge-neutral" style={{ fontFamily: 'var(--font-mono)' }}>{s}</span>
              ))}
            </div>

            <div className="callout callout-emerald" style={{ marginBottom: 12, fontSize: 13 }}>
              <strong style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <ShieldCheck size={15} /> Gate Sign-Off:
              </strong>{' '}
              {phase.gate}
            </div>

            <DepthBlock label="Detail KKP & Catatan Inspeksi Mutu (Deep Mode)">
              <ul style={{ paddingLeft: 18, margin: '0 0 10px', display: 'grid', gap: 5, fontSize: 13, color: 'var(--text-primary)' }}>
                {phase.deliverables.map((d, i) => (
                  <li key={i}>{d}</li>
                ))}
              </ul>
              <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{phase.deepNote}</p>
            </DepthBlock>

            <div style={{ marginTop: 12 }}>
              <button
                type="button"
                className="btn btn-secondary"
                style={{ fontSize: 12.5, padding: '7px 12px' }}
                onClick={() => navigate('workpapers', { workpaperId: phase.targetWp })}
              >
                <FolderKanban size={14} /> Lihat Contoh KKP ({phase.targetWp}) <ArrowRight size={13} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
