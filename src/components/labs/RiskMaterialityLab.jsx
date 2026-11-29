import React, { useState } from 'react';
import { Sliders, AlertTriangle, CheckCircle2, ShieldAlert, Calculator } from 'lucide-react';
import DepthBlock from '../ui/DepthBlock';

const COMPANY_PRESETS = [
  { name: 'Manufaktur Profit Stabil', pbt: 40000, rev: 320000, assets: 280000, benchmark: 'pbt', pct: 5 },
  { name: 'Startup / Rugi Operasional', pbt: -12000, rev: 180000, assets: 95000, benchmark: 'rev', pct: 1 },
  { name: 'Properti / Holding Asset-Heavy', pbt: 18000, rev: 90000, assets: 850000, benchmark: 'assets', pct: 1 },
];

const fmtM = (val) => {
  if (Math.abs(val) >= 1000) return `Rp${(val / 1000).toFixed(2)} M`;
  return `Rp${Math.round(val).toLocaleString('id-ID')} jt`;
};

export default function RiskMaterialityLab() {
  // Materiality state (in Rp Juta)
  const [pbt, setPbt] = useState(40000);
  const [rev, setRev] = useState(320000);
  const [assets, setAssets] = useState(280000);
  const [benchmark, setBenchmark] = useState('pbt');
  const [omPct, setOmPct] = useState(5);
  const [pmRatio, setPmRatio] = useState(75);
  const [sumRatio, setSumRatio] = useState(5);
  const [misstatement, setMisstatement] = useState(650);

  // Audit Risk state (SA 200 / SA 315 / SA 330)
  const [ar, setAr] = useState(5); // 1% - 5%
  const [ir, setIr] = useState(80); // 20% - 100%
  const [cr, setCr] = useState(60); // 20% - 100%

  const applyPreset = (p) => {
    setPbt(p.pbt);
    setRev(p.rev);
    setAssets(p.assets);
    setBenchmark(p.benchmark);
    setOmPct(p.pct);
  };

  const baseVal = benchmark === 'pbt' ? Math.max(0, pbt) : benchmark === 'rev' ? rev : assets;
  const om = Math.max(10, (baseVal * omPct) / 100);
  const pm = (om * pmRatio) / 100;
  const sum = (om * sumRatio) / 100;

  const pbtWarning = benchmark === 'pbt' && pbt <= 0;

  let verdict = {
    tone: 'emerald',
    label: 'CLEARLY TRIVIAL (Passed)',
    desc: `Salah saji ${fmtM(misstatement)} < ambang SUM (${fmtM(sum)}). Tidak perlu dimasukkan ke daftar SAD (D15.B).`,
  };
  if (misstatement >= om) {
    verdict = {
      tone: 'crimson',
      label: 'MATERIAL MISSTATEMENT (≥ OM!)',
      desc: `Salah saji ${fmtM(misstatement)} melampaui OM (${fmtM(om)})! Manajemen WAJIB membukukan AJE, atau opini audit dimodifikasi (WDP / Tidak Wajar — SA 705)!`,
    };
  } else if (misstatement >= pm) {
    verdict = {
      tone: 'gold',
      label: 'MELEBIHI PM — RISIKO AGREGAT TINGGI',
      desc: `Salah saji ${fmtM(misstatement)} ≥ PM (${fmtM(pm)}). Wajib masuk D15.B, minta AJE ke manajemen, dan perluas prosedur di area terkait!`,
    };
  } else if (misstatement >= sum) {
    verdict = {
      tone: 'cobalt',
      label: 'AKUMULASI KE SAD / SUM (D15.B)',
      desc: `Salah saji ${fmtM(misstatement)} ≥ SUM (${fmtM(sum)}). Wajib dicatat di D15.B dan dikomunikasikan ke manajemen & TCWG (SA 450).`,
    };
  }

  // Risk Model calculations: DR = AR / (IR * CR)
  const rmm = (ir / 100) * (cr / 100);
  const drRaw = rmm > 0 ? (ar / 100) / rmm : 1;
  const drPct = Math.min(100, Math.round(drRaw * 100));
  const sampleCount = Math.min(60, Math.max(8, Math.round(62 - drPct * 0.52)));

  let nteStrategy = {
    level: 'Tinggi (Substantif Intensif)',
    color: 'var(--accent-crimson)',
    nature: 'Bukti eksternal kuat (Konfirmasi Langsung SA 505, Fisik, Pihak Ketiga)',
    timing: 'Wajib di Tanggal Neraca (31 Desember / Year-End)',
    extent: `Sampel besar (~${sampleCount} item / stratifikasi 100% di atas PM)`,
  };
  if (drPct >= 35) {
    nteStrategy = {
      level: 'Rendah (Efisien — Andalkan Kontrol)',
      color: 'var(--accent-emerald)',
      nature: 'Kombinasi TOC + Prosedur Analitis Substantif (SAP) + Uji Detail Terbatas',
      timing: 'Sebagian dapat dilakukan saat Interim + Roll-Forward ke Year-End',
      extent: `Sampel moderat/kecil (~${sampleCount} item)`,
    };
  } else if (drPct >= 15) {
    nteStrategy = {
      level: 'Sedang (Pendekatan Kombinasi)',
      color: 'var(--accent-gold)',
      nature: 'TOC atas kontrol kunci + Test of Details (Vouching/Tracing) terarah',
      timing: 'Utama di Year-End, sebagian kecil Interim',
      extent: `Sampel menengah (~${sampleCount} item)`,
    };
  }

  // Semicircular SVG Gauge arc for DR (180 deg)
  const gaugeAngle = (drPct / 100) * 180;
  const rad = ((180 - gaugeAngle) * Math.PI) / 180;
  const needleX = 120 + 78 * Math.cos(rad);
  const needleY = 112 - 78 * Math.sin(rad);

  return (
    <div style={{ display: 'grid', gap: 18 }}>
      <div className="grid-2" style={{ alignItems: 'start' }}>
        {/* LEFT: MATERIALITY CASCADE (SA 320 / SA 450) */}
        <div className="card" style={{ padding: 22 }}>
          <span className="eyebrow" style={{ color: 'var(--accent-cobalt)' }}>
            Lab 02A · SA 320 & SA 450
          </span>
          <h3 style={{ fontSize: 18, fontWeight: 800, marginTop: 4, marginBottom: 12 }}>
            Kalkulator Materiality Cascade (OM → PM → SUM)
          </h3>

          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 14 }}>
            {COMPANY_PRESETS.map((p) => (
              <button
                key={p.name}
                type="button"
                className="chip"
                onClick={() => applyPreset(p)}
                style={{ fontSize: 11.5 }}
              >
                {p.name}
              </button>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 110px), 1fr))', gap: 8, marginBottom: 12 }}>
            <div>
              <label style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>
                PBT (Rp Juta)
              </label>
              <input
                type="number"
                value={pbt}
                onChange={(e) => setPbt(Number(e.target.value))}
                style={{
                  width: '100%',
                  padding: '7px 9px',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--border-strong)',
                  background: 'var(--bg-surface)',
                  color: 'var(--text-primary)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: 13,
                }}
              />
            </div>
            <div>
              <label style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>
                Revenue (Rp Jt)
              </label>
              <input
                type="number"
                value={rev}
                onChange={(e) => setRev(Number(e.target.value))}
                style={{
                  width: '100%',
                  padding: '7px 9px',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--border-strong)',
                  background: 'var(--bg-surface)',
                  color: 'var(--text-primary)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: 13,
                }}
              />
            </div>
            <div>
              <label style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>
                Total Aset (Rp Jt)
              </label>
              <input
                type="number"
                value={assets}
                onChange={(e) => setAssets(Number(e.target.value))}
                style={{
                  width: '100%',
                  padding: '7px 9px',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--border-strong)',
                  background: 'var(--bg-surface)',
                  color: 'var(--text-primary)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: 13,
                }}
              />
            </div>
          </div>

          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 12 }}>
            {[
              { id: 'pbt', label: 'Benchmark: PBT (5%)' },
              { id: 'rev', label: 'Revenue (0.5–1%)' },
              { id: 'assets', label: 'Total Aset (0.5–2%)' },
            ].map((b) => (
              <button
                key={b.id}
                type="button"
                className={`chip ${benchmark === b.id ? 'active' : ''}`}
                style={{ flex: '1 1 115px', fontSize: 11.5 }}
                onClick={() => {
                  setBenchmark(b.id);
                  setOmPct(b.id === 'pbt' ? 5 : 1);
                }}
              >
                {b.label}
              </button>
            ))}
          </div>

          {pbtWarning && (
            <div className="callout callout-gold" style={{ marginBottom: 12, fontSize: 12.5 }}>
              <strong>Smart Advisor (SA 320):</strong> Laba Sebelum Pajak (PBT) negatif/nol! Jangan pakai PBT — segera pindahkan benchmark ke <strong>Revenue (0,5%–1%)</strong> atau <strong>Total Aset</strong>.
            </div>
          )}

          {/* Sliders */}
          <div style={{ display: 'grid', gap: 10, marginBottom: 14 }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, fontWeight: 600 }}>
                <span>Persentase OM dari Benchmark</span>
                <span className="num" style={{ color: 'var(--accent-cobalt)' }}>{omPct}%</span>
              </div>
              <input
                type="range"
                min={0.5}
                max={benchmark === 'pbt' ? 10 : 3}
                step={0.5}
                value={omPct}
                onChange={(e) => setOmPct(Number(e.target.value))}
                style={{ width: '100%' }}
              />
            </div>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, fontWeight: 600 }}>
                <span>Performance Materiality (PM % dari OM)</span>
                <span className="num" style={{ color: 'var(--accent-emerald-text)' }}>{pmRatio}%</span>
              </div>
              <input
                type="range"
                min={50}
                max={75}
                step={5}
                value={pmRatio}
                onChange={(e) => setPmRatio(Number(e.target.value))}
                style={{ width: '100%' }}
              />
            </div>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, fontWeight: 600 }}>
                <span>Clearly Trivial / SUM (% dari OM)</span>
                <span className="num" style={{ color: 'var(--accent-gold-text)' }}>{sumRatio}%</span>
              </div>
              <input
                type="range"
                min={3}
                max={5}
                step={1}
                value={sumRatio}
                onChange={(e) => setSumRatio(Number(e.target.value))}
                style={{ width: '100%' }}
              />
            </div>
          </div>

          {/* Cascade Visual Bars */}
          <div style={{ display: 'grid', gap: 8, marginBottom: 16 }}>
            {[
              { label: 'Overall Materiality (OM)', val: om, w: 100, color: 'var(--accent-cobalt)' },
              { label: `Performance Materiality (${pmRatio}% OM)`, val: pm, w: pmRatio, color: 'var(--accent-emerald)' },
              { label: `Clearly Trivial / SUM (${sumRatio}% OM)`, val: sum, w: Math.max(8, sumRatio * 2.5), color: 'var(--accent-gold)' },
            ].map((bar) => (
              <div key={bar.label}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 3 }}>
                  <span style={{ fontWeight: 600 }}>{bar.label}</span>
                  <strong className="num">{fmtM(bar.val)}</strong>
                </div>
                <div style={{ height: 10, borderRadius: 99, background: 'var(--bg-surface)', overflow: 'hidden' }}>
                  <div style={{ width: `${bar.w}%`, height: '100%', background: bar.color, borderRadius: 99, transition: 'width 200ms ease' }} />
                </div>
              </div>
            ))}
          </div>

          {/* Misstatement Verdict Simulator */}
          <div style={{ padding: 12, borderRadius: 'var(--radius-sm)', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, fontWeight: 700, marginBottom: 4 }}>
              <span>Simulasi Temuan Salah Saji di KKP:</span>
              <span className="num" style={{ color: 'var(--accent-crimson-text)' }}>{fmtM(misstatement)}</span>
            </div>
            <input
              type="range"
              min={0}
              max={Math.round(om * 1.4)}
              step={10}
              value={misstatement}
              onChange={(e) => setMisstatement(Number(e.target.value))}
              style={{ width: '100%', marginBottom: 8 }}
            />
            <div className={`callout callout-${verdict.tone}`} style={{ padding: '10px 12px', fontSize: 12.5 }}>
              <div style={{ fontWeight: 800, marginBottom: 2 }}>{verdict.label}</div>
              <div>{verdict.desc}</div>
            </div>
          </div>
        </div>

        {/* RIGHT: AUDIT RISK MODEL ENGINE (AR = IR x CR x DR) */}
        <div className="card" style={{ padding: 22 }}>
          <span className="eyebrow" style={{ color: 'var(--accent-emerald-text)' }}>
            Lab 02B · SA 200, SA 315 & SA 330
          </span>
          <h3 style={{ fontSize: 18, fontWeight: 800, marginTop: 4, marginBottom: 8 }}>
            Audit Risk Engine (AR = IR × CR × DR)
          </h3>
          <p style={{ fontSize: 12.5, color: 'var(--text-secondary)', marginBottom: 14 }}>
            Geser <strong>Inherent Risk (IR)</strong> & <strong>Control Risk (CR)</strong> untuk melihat bagaimana <strong>Detection Risk (DR)</strong> dan ukuran sampel merespons secara terbalik!
          </p>

          {/* Animated Semicircular SVG Gauge */}
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 8 }}>
            <svg viewBox="0 0 240 132" style={{ width: '100%', maxWidth: 240, height: 'auto' }}>
              <path d="M 24 112 A 96 96 0 0 1 216 112" fill="none" stroke="var(--border-subtle)" strokeWidth="16" strokeLinecap="round" />
              <path d="M 24 112 A 96 96 0 0 1 88 21" fill="none" stroke="var(--accent-crimson)" strokeWidth="16" strokeLinecap="round" opacity="0.85" />
              <path d="M 92 20 A 96 96 0 0 1 152 21" fill="none" stroke="var(--accent-gold)" strokeWidth="16" opacity="0.85" />
              <path d="M 156 23 A 96 96 0 0 1 216 112" fill="none" stroke="var(--accent-emerald)" strokeWidth="16" strokeLinecap="round" opacity="0.85" />
              {/* Needle */}
              <line
                x1="120"
                y1="112"
                x2={needleX}
                y2={needleY}
                stroke="var(--text-primary)"
                strokeWidth="3.5"
                strokeLinecap="round"
                style={{ transition: 'all 220ms ease' }}
              />
              <circle cx="120" cy="112" r="7" fill="var(--text-primary)" />
              <text x="120" y="92" textAnchor="middle" fontFamily="var(--font-mono)" fontWeight="800" fontSize="22" fill="var(--text-primary)">
                DR {drPct}%
              </text>
              <text x="26" y="128" fontSize="9.5" fill="var(--accent-crimson-text)" fontWeight="700">Ketat</text>
              <text x="190" y="128" fontSize="9.5" fill="var(--accent-emerald-text)" fontWeight="700">Longgar</text>
            </svg>
          </div>

          <div
            style={{
              textAlign: 'center',
              fontFamily: 'var(--font-mono)',
              fontSize: 12,
              padding: '6px 10px',
              borderRadius: 'var(--radius-sm)',
              background: 'var(--bg-subtle)',
              marginBottom: 14,
              overflowWrap: 'anywhere',
            }}
          >
            DR = AR ({ar}%) ÷ [ IR ({ir}%) × CR ({cr}%) ] = <strong>{drPct}%</strong> (RMM = {Math.round(rmm * 100)}%)
          </div>

          <div style={{ display: 'grid', gap: 10, marginBottom: 16 }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, fontWeight: 600 }}>
                <span>Acceptable Audit Risk (AR)</span>
                <span className="num">{ar}%</span>
              </div>
              <input type="range" min={1} max={5} step={1} value={ar} onChange={(e) => setAr(Number(e.target.value))} style={{ width: '100%' }} />
            </div>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, fontWeight: 600 }}>
                <span>Inherent Risk (IR · Risiko Bawaan Klien)</span>
                <span className="num" style={{ color: 'var(--accent-crimson-text)' }}>{ir}%</span>
              </div>
              <input type="range" min={20} max={100} step={5} value={ir} onChange={(e) => setIr(Number(e.target.value))} style={{ width: '100%' }} />
            </div>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, fontWeight: 600 }}>
                <span>Control Risk (CR · Risiko Kontrol Klien)</span>
                <span className="num" style={{ color: 'var(--accent-gold-text)' }}>{cr}%</span>
              </div>
              <input type="range" min={20} max={100} step={5} value={cr} onChange={(e) => setCr(Number(e.target.value))} style={{ width: '100%' }} />
            </div>
          </div>

          {/* 60-Dot Sample Size Visualizer */}
          <div style={{ marginBottom: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, fontWeight: 700, marginBottom: 6 }}>
              <span>Visualisasi Beban Sampel Substantif (D1.B)</span>
              <span className="num" style={{ color: nteStrategy.color }}>{sampleCount} / 60 sampel</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(15, minmax(0, 1fr))', gap: 5 }}>
              {Array.from({ length: 60 }).map((_, idx) => (
                <div
                  key={idx}
                  style={{
                    height: 10,
                    borderRadius: 3,
                    background: idx < sampleCount ? nteStrategy.color : 'var(--bg-surface)',
                    border: '1px solid var(--border-subtle)',
                    transition: 'background 180ms ease',
                  }}
                />
              ))}
            </div>
          </div>

          {/* NTE Strategy Output */}
          <div style={{ padding: 12, borderRadius: 'var(--radius-sm)', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', fontSize: 12.5, display: 'grid', gap: 5 }}>
            <div style={{ fontWeight: 800, color: nteStrategy.color }}>
              Strategi Respons SA 330: {nteStrategy.level}
            </div>
            <div><strong>Nature:</strong> {nteStrategy.nature}</div>
            <div><strong>Timing:</strong> {nteStrategy.timing}</div>
            <div><strong>Extent:</strong> {nteStrategy.extent}</div>
          </div>
        </div>
      </div>

      <DepthBlock label="Aturan Revisi Materialitas & Jebakan CPA (SA 320 & SA 315)">
        <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.65 }}>
          Ingat dua jebakan ujian CPA favorit: (1) Auditor <strong>tidak pernah</strong> bisa menurunkan Inherent Risk (IR) klien — auditor hanya bisa menilai IR/CR dan menurunkan Detection Risk (DR). (2) Jika saat penyelesaian audit (Fase E1) laba aktual klien turun drastis dibanding angka planning, OM & PM wajib direvisi <strong>turun</strong>, dan tim harus mengevaluasi apakah ukuran sampel pengujian substantif yang sudah dilakukan masih cukup!
        </p>
      </DepthBlock>
    </div>
  );
}
