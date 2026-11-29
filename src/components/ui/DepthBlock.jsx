import React from 'react';
import { GraduationCap, Zap } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function DepthBlock({
  quick,
  deep,
  children,
  label,
  deepTitle = 'Mode Mendalam · Analisis CPA & Standar',
}) {
  const { isDeep, setDepth } = useApp();
  const deepContent = deep ?? children;
  const heading = label || deepTitle;

  return (
    <div style={{ minWidth: 0 }}>
      {quick && <div>{quick}</div>}

      <div className={`depth-deep-wrapper ${isDeep ? 'open' : ''}`} aria-hidden={!isDeep}>
        <div className="depth-deep-inner">
          <div className="depth-deep-card">
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 7,
                fontSize: 12,
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                color: 'var(--accent-gold-text)',
                marginBottom: 10,
              }}
            >
              <GraduationCap size={15} />
              <span>{heading}</span>
            </div>
            <div>{deepContent}</div>
          </div>
        </div>
      </div>

      {!isDeep && (
        <button
          type="button"
          onClick={() => setDepth('deep')}
          style={{
            marginTop: 10,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            padding: '6px 12px',
            borderRadius: 'var(--radius-pill)',
            border: '1px dashed var(--accent-gold-border)',
            background: 'var(--accent-gold-soft)',
            color: 'var(--accent-gold-text)',
            fontSize: 12,
            fontWeight: 600,
          }}
        >
          <Zap size={13} />
          <span>Aktifkan Mode Mendalam: {heading}</span>
        </button>
      )}
    </div>
  );
}
