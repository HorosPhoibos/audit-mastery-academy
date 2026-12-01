import React, { useState } from 'react';
import { ArrowLeftRight, Calculator, Activity, Scale, Receipt, SearchCode, BarChart3 } from 'lucide-react';
import VouchingTracingLab from '../components/labs/VouchingTracingLab';
import RiskMaterialityLab from '../components/labs/RiskMaterialityLab';
import RatioDiagnosticLab from '../components/labs/RatioDiagnosticLab';
import OpinionDecisionLab from '../components/labs/OpinionDecisionLab';
import TaxEqualizationLab from '../components/labs/TaxEqualizationLab';
import AuditDetectiveGame from '../components/labs/AuditDetectiveGame';
import AuditDataAnalyticsLab from '../components/labs/AuditDataAnalyticsLab';

const LAB_TABS = [
  { id: 'ada', label: '★ CSV GL Scanner & Benford', sub: 'Ala EY Helix · 100% Offline!', icon: BarChart3 },
  { id: 'detective', label: '★ Game: Audit Detective', sub: 'Tangkap 6 Fraud di KKP!', icon: SearchCode },
  { id: 'vouching', label: '1. Vouching vs Tracing', sub: 'Animasi Arah Uji & Fraud', icon: ArrowLeftRight },
  { id: 'risk', label: '2. Materialitas & Risk', sub: 'SA 320 + AR=IR×CR×DR', icon: Calculator },
  { id: 'ratios', label: '3. Ratio & Fraud Radar', sub: 'Lessambo + Shenanigans', icon: Activity },
  { id: 'opinion', label: '4. Pohon Opini & SE', sub: 'SA 705 / 570 / 560', icon: Scale },
  { id: 'tax', label: '5. Pajak & Ekualisasi', sub: 'PSAK 212 · DTA/DTL · SPT', icon: Receipt },
];

export default function LabsHubPage() {
  const [activeLab, setActiveLab] = useState('ada');

  return (
    <div style={{ display: 'grid', gap: 20 }}>
      <div className="page-header">
        <span className="eyebrow" style={{ color: 'var(--accent-cobalt)' }}>
          Learn by Simulation · 5 Interactive Audit Laboratories
        </span>
        <h1 className="page-title">Laboratorium Simulasi & Kalkulator Audit Interaktif</h1>
        <p className="page-lead">
          Jangan hanya menghafal teori — ubah variabel risiko, simulasikan temuan fraud, hitung rekonsiliasi fiskal & pajak tangguhan (PSAK 212), uji rasio analitis klien, dan lihat bagaimana keputusan opini audit berubah secara real-time.
        </p>
      </div>

      {/* 5 Lab Selector Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 190px), 1fr))', gap: 12 }}>
        {LAB_TABS.map((t) => {
          const Icon = t.icon;
          const active = activeLab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveLab(t.id)}
              className="card"
              style={{
                padding: '14px 16px',
                textAlign: 'left',
                cursor: 'pointer',
                borderColor: active ? 'var(--accent-cobalt)' : undefined,
                background: active ? 'var(--accent-cobalt-soft)' : undefined,
                display: 'flex',
                alignItems: 'center',
                gap: 12,
              }}
            >
              <div
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: 9,
                  background: active ? 'var(--accent-cobalt)' : 'var(--bg-surface)',
                  color: active ? '#FFFFFF' : 'var(--accent-cobalt)',
                  display: 'grid',
                  placeItems: 'center',
                  flexShrink: 0,
                }}
              >
                <Icon size={17} />
              </div>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 13.5, fontWeight: 800, color: active ? 'var(--accent-cobalt)' : 'var(--text-primary)' }}>
                  {t.label}
                </div>
                <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>{t.sub}</div>
              </div>
            </button>
          );
        })}
      </div>

      {activeLab === 'ada' && <AuditDataAnalyticsLab />}
      {activeLab === 'detective' && <AuditDetectiveGame />}
      {activeLab === 'vouching' && <VouchingTracingLab />}
      {activeLab === 'risk' && <RiskMaterialityLab />}
      {activeLab === 'ratios' && <RatioDiagnosticLab />}
      {activeLab === 'opinion' && <OpinionDecisionLab />}
      {activeLab === 'tax' && <TaxEqualizationLab />}
    </div>
  );
}
