import React from 'react';
import CpaDrillLab from '../components/labs/CpaDrillLab';

export default function CpaDrillsPage() {
  return (
    <div style={{ display: 'grid', gap: 20 }}>
      <div className="page-header">
        <span className="eyebrow" style={{ color: 'var(--accent-cobalt)' }}>
          CPA Indonesia (IAPI PAA/AAEP) & US CPA (AUD) Exam Readiness
        </span>
        <h1 className="page-title">Latihan Soal Gaya Ujian CPA & 3D Flip Flashcards</h1>
        <p className="page-lead">
          Uji insting audit kamu dengan 12 soal pilihan ganda penuh jebakan khas ujian CPA (lengkap dengan rasional standar SA/PSAK) dan 20 kartu flashcard 3D untuk hafalan cepat setiap hari!
        </p>
      </div>

      <CpaDrillLab />
    </div>
  );
}
