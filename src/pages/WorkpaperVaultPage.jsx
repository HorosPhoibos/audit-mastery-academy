import React from 'react';
import WorkpaperVault from '../components/labs/WorkpaperVault';
import { TA_SURVIVAL_GUIDE } from '../data/syllabusData';

export default function WorkpaperVaultPage() {
  return (
    <div style={{ display: 'grid', gap: 22 }}>
      <div className="page-header">
        <span className="eyebrow" style={{ color: 'var(--accent-cobalt)' }}>
          100% Mapped ke Folder Nyata 0. Panduan Format Folder
        </span>
        <h1 className="page-title">KAP Workpaper Vault & Simulator Lead Schedule</h1>
        <p className="page-lead">
          Jelajahi pohon folder KKP nyata (<code>Current File A–F</code>, <code>Data PBC A–P</code>, <code>Data Auditor 1–6</code>), simulasi dampak AJE secara real-time pada 5 Lead Schedule inti, dan klik Tickmark untuk menginspeksi jejak bukti audit!
        </p>
        <div className="callout callout-gold" style={{ marginTop: 12, fontSize: 12.5 }}>
          <strong>Catatan Kualitas Partner (Anti Copy-Paste Buta):</strong> Struktur indeks KKP di sini diselaraskan dengan standar umum folder KAP agar kamu cepat akrab di kantor, namun <strong>seluruh angka, prosedur, tickmarks, dan jurnal AJE telah disusun & diverifikasi ulang secara independen terhadap SA IAPI / ISA & PSAK 2024+</strong>. Di kantor nanti, jangan pernah mengandalkan template kosong/sample lama tanpa menguji ulang asersi & risiko klien tahun berjalan!
        </div>
      </div>

      <WorkpaperVault />

      {/* Quick Reference: Excel Color Code + 5 Pillars of Stand-Alone WP */}
      <div className="grid-2" style={{ gap: 18 }}>
        <div className="card" style={{ padding: 20 }}>
          <h3 style={{ fontSize: 16, fontWeight: 800, marginBottom: 12 }}>
            Standar Kode Warna Font Excel Audit (Big 4 / KAP)
          </h3>
          <div style={{ display: 'grid', gap: 8 }}>
            {TA_SURVIVAL_GUIDE.excelColorCode.map((c) => (
              <div
                key={c.color}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '8px 10px',
                  borderRadius: 'var(--radius-sm)',
                  background: 'var(--bg-surface)',
                }}
              >
                <span
                  style={{
                    width: 14,
                    height: 14,
                    borderRadius: 4,
                    background: c.hex,
                    flexShrink: 0,
                    border: '1px solid var(--border-strong)',
                  }}
                />
                <div style={{ fontSize: 13 }}>
                  <strong>{c.color}:</strong> <span style={{ color: 'var(--text-secondary)' }}>{c.meaning}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card" style={{ padding: 20 }}>
          <h3 style={{ fontSize: 16, fontWeight: 800, marginBottom: 12 }}>
            5 Pilar KKP Stand-Alone Wajib (SA 230)
          </h3>
          <div style={{ display: 'grid', gap: 8 }}>
            {TA_SURVIVAL_GUIDE.fivePillarsWP.map((p) => (
              <div key={p.pillar} style={{ fontSize: 13, lineHeight: 1.55 }}>
                <strong style={{ color: 'var(--accent-cobalt)' }}>{p.pillar}:</strong>{' '}
                <span style={{ color: 'var(--text-secondary)' }}>{p.desc}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
