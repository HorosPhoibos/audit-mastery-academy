import React from 'react';
import { FileSpreadsheet } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function KkpBadge({ code, clickable = false }) {
  const { navigate } = useApp();

  if (clickable) {
    return (
      <button
        type="button"
        className="kkp-chip"
        onClick={() => navigate('workpapers', { workpaperId: code })}
        title={`Buka KKP ${code} di Workpaper Vault`}
        style={{ cursor: 'pointer' }}
      >
        <FileSpreadsheet size={12} style={{ color: 'var(--accent-emerald)' }} />
        <span>{code}</span>
      </button>
    );
  }

  return (
    <span className="kkp-chip">
      <FileSpreadsheet size={12} style={{ color: 'var(--accent-emerald)' }} />
      <span>{code}</span>
    </span>
  );
}
