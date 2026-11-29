import React, { useState } from 'react';
import { CheckCircle2, Circle } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { fireConfetti } from '../../utils/confetti';

export default function MasterySignOff({ itemId, label = 'Tandai Dikuasai (Sign-Off)' }) {
  const { masteryMap, toggleMastery } = useApp();
  const [animating, setAnimating] = useState(false);
  const done = Boolean(masteryMap[itemId]);

  const handleClick = () => {
    if (!done) fireConfetti();
    toggleMastery(itemId);
    setAnimating(true);
    setTimeout(() => setAnimating(false), 350);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={animating ? 'stamp-pop' : ''}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 7,
        padding: '7px 14px',
        borderRadius: 'var(--radius-pill)',
        border: done ? '1px solid var(--accent-emerald)' : '1px solid var(--border-default)',
        background: done ? 'var(--accent-emerald-soft)' : 'var(--bg-surface)',
        color: done ? 'var(--accent-emerald-text)' : 'var(--text-secondary)',
        fontSize: 12.5,
        fontWeight: 700,
        transition: 'all 160ms ease',
      }}
    >
      {done ? <CheckCircle2 size={15} /> : <Circle size={15} />}
      <span>{done ? 'Sign-Off: Dikuasai' : label}</span>
    </button>
  );
}
