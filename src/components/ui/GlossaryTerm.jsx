import React, { useState, useRef, useEffect } from 'react';
import { BookMarked, ArrowUpRight, X } from 'lucide-react';
import { GLOSSARY_MAP } from '../../data/glossaryData';
import { useApp } from '../../context/AppContext';

export default function GlossaryTerm({ id, children }) {
  const { navigate, isDeep } = useApp();
  const entry = GLOSSARY_MAP[id];
  const [open, setOpen] = useState(false);
  const [alignRight, setAlignRight] = useState(false);
  const wrapRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const rect = wrapRef.current?.getBoundingClientRect();
    if (rect && rect.left > window.innerWidth - 360) {
      setAlignRight(true);
    } else {
      setAlignRight(false);
    }
    const handleClickOutside = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [open]);

  if (!entry) return <span>{children}</span>;

  return (
    <span
      ref={wrapRef}
      style={{ position: 'relative', display: 'inline-block' }}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        style={{
          all: 'unset',
          cursor: 'help',
          borderBottom: '1.5px dotted var(--accent-cobalt)',
          color: 'var(--accent-cobalt)',
          fontWeight: 600,
        }}
        title={`Klik untuk definisi: ${entry.term}`}
      >
        {children || entry.term}
      </button>

      {open && (
        <span
          role="tooltip"
          style={{
            position: 'absolute',
            top: 'calc(100% + 8px)',
            left: alignRight ? 'auto' : 0,
            right: alignRight ? 0 : 'auto',
            width: 'min(340px, 85vw)',
            zIndex: 60,
            background: 'var(--bg-elevated)',
            border: '1px solid var(--border-strong)',
            borderRadius: 'var(--radius-md)',
            boxShadow: 'var(--shadow-lg)',
            padding: '14px 16px',
            display: 'block',
            textAlign: 'left',
            fontWeight: 400,
            color: 'var(--text-primary)',
          }}
        >
          <span
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 8,
              marginBottom: 6,
            }}
          >
            <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 700, fontSize: 13 }}>
              <BookMarked size={14} style={{ color: 'var(--accent-cobalt)' }} />
              {entry.term}
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              style={{
                all: 'unset',
                cursor: 'pointer',
                color: 'var(--text-muted)',
                display: 'inline-flex',
              }}
              aria-label="Tutup"
            >
              <X size={13} />
            </button>
          </span>

          <span style={{ display: 'block', fontSize: 11, fontWeight: 600, color: 'var(--text-muted)', marginBottom: 8 }}>
            {entry.indo} · <span style={{ fontFamily: 'var(--font-mono)' }}>{entry.standard}</span>
          </span>

          <span style={{ display: 'block', fontSize: 12.5, lineHeight: 1.55, color: 'var(--text-secondary)', marginBottom: 8 }}>
            {entry.short}
          </span>

          {isDeep && entry.deep && (
            <span
              style={{
                display: 'block',
                fontSize: 12,
                lineHeight: 1.5,
                color: 'var(--text-secondary)',
                padding: '8px 10px',
                borderRadius: 'var(--radius-sm)',
                background: 'var(--bg-surface)',
                borderLeft: '2px solid var(--accent-cobalt)',
                marginBottom: 8,
              }}
            >
              {entry.deep}
            </span>
          )}

          <button
            type="button"
            onClick={() => {
              setOpen(false);
              navigate('glossary', { glossaryId: entry.id });
            }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 4,
              fontSize: 11.5,
              fontWeight: 700,
              color: 'var(--accent-cobalt)',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: 0,
            }}
          >
            Buka di Glosarium Lengkap <ArrowUpRight size={13} />
          </button>
        </span>
      )}
    </span>
  );
}
