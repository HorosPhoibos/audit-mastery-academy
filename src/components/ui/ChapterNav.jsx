import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const JOURNEY = [
  { id: 'dashboard', label: 'Beranda · Peta Belajar' },
  { id: 'ch1', label: 'Bab 1 · Dasar Audit & Kasus Nyata' },
  { id: 'ch2', label: 'Bab 2 · Prosedur 18 Akun & KKP' },
  { id: 'ch3', label: 'Bab 3 · 12 Industri & Jasa Lain KAP' },
  { id: 'ch4', label: 'Bab 4 · Lab Animasi & Forensik' },
  { id: 'ch5', label: 'Bab 5 · Siap CPA, Standar & Glosarium' },
];

export default function ChapterNav({ currentId }) {
  const { navigate } = useApp();
  const idx = JOURNEY.findIndex((j) => j.id === currentId);
  if (idx === -1) return null;

  const prev = idx > 0 ? JOURNEY[idx - 1] : null;
  const next = idx < JOURNEY.length - 1 ? JOURNEY[idx + 1] : null;

  return (
    <nav
      aria-label="Navigasi Bab Berikutnya"
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: 12,
        flexWrap: 'wrap',
        marginTop: 28,
        paddingTop: 22,
        borderTop: '1px solid var(--border-subtle)',
      }}
    >
      {prev ? (
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => navigate(prev.id)}
          style={{ padding: '10px 16px' }}
        >
          <ArrowLeft size={15} /> {prev.label}
        </button>
      ) : (
        <span />
      )}

      {next && (
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => navigate(next.id)}
          style={{ padding: '11px 18px' }}
        >
          Lanjut: {next.label} <ArrowRight size={15} />
        </button>
      )}
    </nav>
  );
}
