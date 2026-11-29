import React, { useState } from 'react';
import { FolderKanban, ShieldCheck, ArrowRight, CheckCircle2, Layers } from 'lucide-react';
import { AUDIT_LIFECYCLE_PHASES } from '../../data/workpaperData';
import { useApp } from '../../context/AppContext';
import DepthBlock from '../ui/DepthBlock';
import MasterySignOff from '../ui/MasterySignOff';

export default function AuditLifecycleFlow({ compact = false }) {
  const { navigate } = useApp();
  const [selectedIdx, setSelectedIdx] = useState(2); // Default Fase D (Risk Response - kerja harian TA!)
  const phase = AUDIT_LIFECYCLE_PHASES[selectedIdx];

  return (
    <div className="card" style={{ padding: compact ? '20px' : '24px' }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          gap: 12,
          flexWrap: 'wrap',
          marginBottom: 18,
        }}
      >
        <div>
          <span className="eyebrow" style={{ color: 'var(--accent-cobalt)' }}>
            Interactive Audit Pipeline · Folder KAP B → C → D → E → F
          </span>
          <h3 style={{ fontSize: compact ? 18 : 20, fontWeight: 800, marginTop: 4 }}>
            Siklus Audit End-to-End (Risk-Based Audit SA / ISA)
          </h3>
        </div>
        {!compact && <MasterySignOff itemId={phase.id} label={`Kuasai Fase ${phase.code}`} />}
      </div>

      {/* Animated SVG Pipeline */}
      <div
        style={{
          background: 'var(--bg-surface)',
          border: '1px solid var(--border-subtle)',
          borderRadius: 'var(--radius-md)',
          padding: '16px 12px',
          overflowX: 'auto',
          marginBottom: 18,
        }}
      >
        <svg
          viewBox="0 0 920 138"
          style={{ width: '100%', minWidth: 680, height: 'auto', display: 'block' }}
          role="img"
          aria-label="Diagram interaktif 5 fase siklus audit dari B sampai F"
        >
          {/* Connector lines with animated dashed flow */}
          {[0, 1, 2, 3].map((idx) => {
            const x1 = 96 + idx * 182 + 64;
            const x2 = 96 + (idx + 1) * 182 - 64;
            const isPast = idx < selectedIdx;
            return (
              <g key={idx}>
                <line
                  x1={x1}
                  y1={56}
                  x2={x2}
                  y2={56}
                  stroke={isPast ? 'var(--accent-emerald)' : 'var(--border-strong)'}
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <line
                  x1={x1}
                  y1={56}
                  x2={x2}
                  y2={56}
                  stroke={isPast ? 'var(--accent-emerald)' : 'var(--accent-cobalt)'}
                  strokeWidth="3"
                  strokeDasharray="8 8"
                  className="svg-flow-forward"
                  opacity={idx === selectedIdx || isPast ? 0.95 : 0.45}
                />
                <polygon
                  points={`${x2},56 ${x2 - 8},51 ${x2 - 8},61`}
                  fill={isPast ? 'var(--accent-emerald)' : 'var(--accent-cobalt)'}
                />
              </g>
            );
          })}

          {/* 5 Interactive Phase Nodes */}
          {AUDIT_LIFECYCLE_PHASES.map((p, idx) => {
            const cx = 96 + idx * 182;
            const active = idx === selectedIdx;
            const passed = idx < selectedIdx;
            const fill = active
              ? 'var(--accent-cobalt)'
              : passed
                ? 'var(--accent-emerald-soft)'
                : 'var(--bg-elevated)';
            const stroke = active
              ? 'var(--accent-cobalt)'
              : passed
                ? 'var(--accent-emerald)'
                : 'var(--border-strong)';
            const textColor = active ? '#FFFFFF' : 'var(--text-primary)';

            return (
              <g
                key={p.id}
                onClick={() => setSelectedIdx(idx)}
                style={{ cursor: 'pointer' }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') setSelectedIdx(idx);
                }}
              >
                {active && (
                  <rect
                    x={cx - 66}
                    y={16}
                    width={132}
                    height={80}
                    rx={16}
                    fill="none"
                    stroke="var(--accent-cobalt)"
                    strokeWidth="2"
                    opacity="0.32"
                  />
                )}
                <rect
                  x={cx - 60}
                  y={22}
                  width={120}
                  height={68}
                  rx={12}
                  fill={fill}
                  stroke={stroke}
                  strokeWidth={active ? 2.5 : 1.5}
                />
                <text
                  x={cx}
                  y={47}
                  textAnchor="middle"
                  fontFamily="var(--font-mono)"
                  fontWeight="800"
                  fontSize="17"
                  fill={active ? '#FFFFFF' : passed ? 'var(--accent-emerald-text)' : 'var(--accent-cobalt)'}
                >
                  FASE {p.code}
                </text>
                <text
                  x={cx}
                  y={67}
                  textAnchor="middle"
                  fontFamily="var(--font-sans)"
                  fontWeight="700"
                  fontSize="11.5"
                  fill={textColor}
                >
                  {p.short}
                </text>
                <text
                  x={cx}
                  y={114}
                  textAnchor="middle"
                  fontFamily="var(--font-mono)"
                  fontSize="10"
                  fill="var(--text-muted)"
                >
                  {p.standards[0]} · {p.standards[1]}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Selected Phase Detail Card */}
      <div
        style={{
          background: 'var(--bg-surface)',
          border: '1px solid var(--border-subtle)',
          borderRadius: 'var(--radius-md)',
          padding: 18,
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: 12,
            flexWrap: 'wrap',
            marginBottom: 10,
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <span className="badge badge-cobalt">FOLDER {phase.code}</span>
              <span style={{ fontSize: 16, fontWeight: 800 }}>{phase.title}</span>
            </div>
            <div style={{ fontSize: 12, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', marginTop: 4 }}>
              📁 {phase.folder}
            </div>
          </div>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {phase.standards.map((s) => (
              <span key={s} className="badge badge-neutral" style={{ fontFamily: 'var(--font-mono)' }}>
                {s}
              </span>
            ))}
          </div>
        </div>

        <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.65, marginBottom: 12 }}>
          {phase.quickGoal}
        </p>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            padding: '10px 12px',
            borderRadius: 'var(--radius-sm)',
            background: 'var(--accent-emerald-soft)',
            border: '1px solid rgba(5,150,105,0.28)',
            color: 'var(--accent-emerald-text)',
            fontSize: 12.5,
            fontWeight: 700,
            marginBottom: 14,
          }}
        >
          <ShieldCheck size={16} style={{ flexShrink: 0 }} />
          <span>Sign-Off Gate Wajib: {phase.gate}</span>
        </div>

        <div style={{ marginBottom: 14 }}>
          <div
            style={{
              fontSize: 11.5,
              fontWeight: 800,
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              color: 'var(--text-muted)',
              marginBottom: 8,
              display: 'flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <Layers size={13} /> Deliverables KKP Utama (Sesuai Format Folder KAP)
          </div>
          <div style={{ display: 'grid', gap: 6 }}>
            {phase.deliverables.map((d, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 8,
                  fontSize: 13,
                  color: 'var(--text-primary)',
                }}
              >
                <CheckCircle2 size={14} style={{ color: 'var(--accent-cobalt)', marginTop: 3, flexShrink: 0 }} />
                <span>{d}</span>
              </div>
            ))}
          </div>
        </div>

        <DepthBlock label="Catatan Partner & Inspeksi Mutu (Deep Mode)">
          <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.65 }}>{phase.deepNote}</p>
        </DepthBlock>

        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 14 }}>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => navigate('workpapers', { workpaperId: phase.targetWp })}
          >
            <FolderKanban size={15} /> Lihat Contoh KKP ({phase.targetWp})
          </button>
          {compact && (
            <button type="button" className="btn btn-secondary" onClick={() => navigate('lifecycle')}>
              Buka Panduan Lengkap Siklus Audit <ArrowRight size={14} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
