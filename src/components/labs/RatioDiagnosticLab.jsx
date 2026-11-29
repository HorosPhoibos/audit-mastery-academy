import React, { useState } from 'react';
import { Activity, AlertTriangle, CheckCircle2, ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const RATIO_PRESETS = [
  {
    id: 'healthy',
    name: 'Manufaktur Sehat',
    badge: 'Normal',
    data: {
      sales: 240, cogs: 156, netIncome: 24, ocf: 29, interest: 4,
      cash: 25, ar: 28, inv: 22, currentAssets: 80, currentLiab: 45,
      totalDebt: 60, equity: 120, ap: 18,
    },
  },
  {
    id: 'stuffing',
    name: 'Channel-Stuffing Suspect (EM-1)',
    badge: 'Red Flag AR/Rev',
    data: {
      sales: 260, cogs: 150, netIncome: 38, ocf: 6, interest: 5,
      cash: 10, ar: 96, inv: 48, currentAssets: 158, currentLiab: 95,
      totalDebt: 110, equity: 105, ap: 22,
    },
  },
  {
    id: 'covenant',
    name: 'Distress & Covenant Breach (D1.Q)',
    badge: 'Going Concern',
    data: {
      sales: 180, cogs: 145, netIncome: 2, ocf: -8, interest: 14,
      cash: 4, ar: 26, inv: 42, currentAssets: 75, currentLiab: 118,
      totalDebt: 210, equity: 55, ap: 48,
    },
  },
  {
    id: 'worldcom',
    name: 'Capex Manipulator / Stretching AP (CF-3)',
    badge: 'OCF Anomaly',
    data: {
      sales: 220, cogs: 110, netIncome: 44, ocf: 14, interest: 6,
      cash: 14, ar: 45, inv: 58, currentAssets: 120, currentLiab: 105,
      totalDebt: 140, equity: 95, ap: 62,
    },
  },
];

export default function RatioDiagnosticLab() {
  const { navigate } = useApp();
  const [d, setD] = useState(RATIO_PRESETS[1].data); // Start with Channel-Stuffing so user sees live fraud alerts immediately!
  const [activePreset, setActivePreset] = useState('stuffing');

  const updateField = (key, val) => {
    setActivePreset('custom');
    setD((prev) => ({ ...prev, [key]: Number(val) || 0 }));
  };

  // Ratios (Lessambo Ch. 22 + Schilit Financial Shenanigans)
  const currentRatio = d.currentLiab > 0 ? d.currentAssets / d.currentLiab : 0;
  const quickRatio = d.currentLiab > 0 ? (d.currentAssets - d.inv) / d.currentLiab : 0;
  const der = d.equity > 0 ? d.totalDebt / d.equity : 99;
  // EBT ≈ Net Income / (1 - 22% PPh Badan) saat laba positif; EBIT = EBT + Interest
  const ebt = d.netIncome > 0 ? d.netIncome / 0.78 : d.netIncome;
  const ebit = ebt + d.interest;
  const interestCov = d.interest > 0 ? ebit / d.interest : 99;
  const dso = d.sales > 0 ? (d.ar / d.sales) * 365 : 0;
  const dio = d.cogs > 0 ? (d.inv / d.cogs) * 365 : 0;
  const dpo = d.cogs > 0 ? (d.ap / d.cogs) * 365 : 0;
  const ccc = dso + dio - dpo;
  const grossMargin = d.sales > 0 ? ((d.sales - d.cogs) / d.sales) * 100 : 0;
  const ocfQuality = d.netIncome > 0 ? d.ocf / d.netIncome : d.ocf < 0 ? -1 : 0;

  // Dynamic Fraud & Audit Risk Red Flags
  const alerts = [];
  if (dso > 75) {
    alerts.push({
      severity: 'crimson',
      title: `DSO Sangat Tinggi (${Math.round(dso)} hari) — Indikasi Channel Stuffing (EM-1) / Piutang Macet!`,
      action: 'Wajib perluas Sales Cutoff (D1.W60), cek Credit Notes Jan–Feb, & uji kecukupan CKPN PSAK 109 (D1.E)!',
      targetAccount: 'piutang',
      kkp: 'D1.E / D1.W',
    });
  }
  if (d.netIncome > 0 && ocfQuality < 0.5) {
    alerts.push({
      severity: 'crimson',
      title: `Kualitas Laba Rendah (OCF / Net Income = ${ocfQuality.toFixed(2)}x) — Laba Kertas Tanpa Kas!`,
      action: 'Tanda klasik Financial Shenanigans (Schilit): cek pendapatan fiktif (EM-2), kapitalisasi beban (EM-4), & jurnal manual akhir tahun (D6 JET)!',
      targetAccount: 'pendapatan',
      kkp: 'D1.W / D6',
    });
  }
  if (currentRatio < 1.0 || interestCov < 1.5 || der > 2.5) {
    alerts.push({
      severity: 'crimson',
      title: `Tekanan Likuiditas & Solvabilitas (CR ${currentRatio.toFixed(2)}x · DER ${der.toFixed(2)}x · ICR ${interestCov.toFixed(2)}x)`,
      action: 'Cek kepatuhan Debt Covenant & Waiver per 31 Des (PSAK 201 par. 74–75 di D1.Q) serta evaluasi Going Concern 12 bulan (SA 570 di D8)!',
      targetAccount: 'pinjaman-bank',
      kkp: 'D1.Q / D8',
    });
  }
  if (dio > 95) {
    alerts.push({
      severity: 'gold',
      title: `DIO Tinggi (${Math.round(dio)} hari) — Risiko Stok Usang / Overstatement Persediaan`,
      action: 'Lakukan uji LCNRV (PSAK 202), cek slow-moving >180 hari, dan observasi fisik kondisi barang di Stock Opname (D1.G)!',
      targetAccount: 'persediaan',
      kkp: 'D1.G',
    });
  }
  if (dpo > 90) {
    alerts.push({
      severity: 'gold',
      title: `DPO Melonjak (${Math.round(dpo)} hari) — Risiko Stretching AP (CF-3) atau Kesulitan Bayar Vendor`,
      action: 'Perluas Search for Unrecorded Liabilities (SURL) di D1.N & cek sengketa pemasok!',
      targetAccount: 'utang-usaha',
      kkp: 'D1.N',
    });
  }

  const ratioCards = [
    { label: 'Current Ratio', val: `${currentRatio.toFixed(2)}x`, bad: currentRatio < 1.1, ref: 'Ideal ≥ 1.2x' },
    { label: 'Quick Ratio', val: `${quickRatio.toFixed(2)}x`, bad: quickRatio < 0.8, ref: 'Ideal ≥ 1.0x' },
    { label: 'Debt-to-Equity (DER)', val: d.equity > 0 ? `${der.toFixed(2)}x` : 'Defisit', bad: d.equity <= 0 || der > 2.5, ref: 'Covenant ≤ 2.5x' },
    { label: 'Interest Coverage', val: d.interest > 0 ? `${interestCov.toFixed(2)}x` : 'No Debt', bad: d.interest > 0 && interestCov < 2.0, ref: 'Aman ≥ 2.5x' },
    { label: 'DSO (Piutang)', val: `${Math.round(dso)} hr`, bad: dso > 75, ref: 'Normal 30–60 hr' },
    { label: 'DIO (Persediaan)', val: `${Math.round(dio)} hr`, bad: dio > 95, ref: 'Normal 30–75 hr' },
    { label: 'DPO (Utang Usaha)', val: `${Math.round(dpo)} hr`, bad: dpo > 90, ref: 'Normal 30–60 hr' },
    { label: 'Cash Conv. Cycle', val: `${Math.round(ccc)} hr`, bad: ccc > 110, ref: 'DSO + DIO − DPO' },
    { label: 'Gross Margin', val: `${grossMargin.toFixed(1)}%`, bad: grossMargin < 15, ref: 'Cek anomali HPP' },
    { label: 'OCF / Net Income', val: d.netIncome > 0 ? `${ocfQuality.toFixed(2)}x` : d.ocf < 0 ? 'OCF Negatif' : 'N/A (Rugi)', bad: d.netIncome > 0 ? ocfQuality < 0.7 : d.ocf < 0, ref: 'Schilit ≥ 0.8x' },
  ];

  const inputFields = [
    { key: 'sales', label: 'Pendapatan (M)' },
    { key: 'cogs', label: 'COGS / HPP (M)' },
    { key: 'netIncome', label: 'Laba Bersih (M)' },
    { key: 'ocf', label: 'Arus Kas Operasi (M)' },
    { key: 'interest', label: 'Beban Bunga (M)' },
    { key: 'ar', label: 'Piutang Usaha (M)' },
    { key: 'inv', label: 'Persediaan (M)' },
    { key: 'ap', label: 'Utang Usaha (M)' },
    { key: 'currentAssets', label: 'Aset Lancar (M)' },
    { key: 'currentLiab', label: 'Liab. Lancar (M)' },
    { key: 'totalDebt', label: 'Total Utang Bank (M)' },
    { key: 'equity', label: 'Total Ekuitas (M)' },
  ];

  return (
    <div className="card" style={{ padding: 24 }}>
      <span className="eyebrow" style={{ color: 'var(--accent-crimson-text)' }}>
        Lab 03 · Prosedur Analitis SA 520 · Lessambo Ch. 22 & Schilit Financial Shenanigans
      </span>
      <h3 style={{ fontSize: 20, fontWeight: 800, marginTop: 4, marginBottom: 6 }}>
        Audit Financial Ratio & Fraud Red-Flag Diagnostic Engine
      </h3>
      <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', marginBottom: 16 }}>
        Pilih skenario klien atau ubah angka laporan keuangan (dalam Rp Miliar) untuk melihat rasio analitis otomatis sekaligus <strong>Red Flags Fraud & KKP yang wajib diperluas</strong>!
      </p>

      {/* Preset Buttons */}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 18 }}>
        {RATIO_PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            className={`chip ${activePreset === p.id ? 'active' : ''}`}
            onClick={() => {
              setD(p.data);
              setActivePreset(p.id);
            }}
          >
            {p.name}
          </button>
        ))}
      </div>

      {/* Inputs Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 135px), 1fr))',
          gap: 10,
          padding: 14,
          borderRadius: 'var(--radius-md)',
          background: 'var(--bg-subtle)',
          border: '1px solid var(--border-subtle)',
          marginBottom: 18,
        }}
      >
        {inputFields.map((f) => (
          <div key={f.key}>
            <label style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', display: 'block', marginBottom: 3 }}>
              {f.label}
            </label>
            <input
              type="number"
              value={d[f.key]}
              onChange={(e) => updateField(f.key, e.target.value)}
              style={{
                width: '100%',
                padding: '6px 8px',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--border-strong)',
                background: 'var(--bg-elevated)',
                color: 'var(--text-primary)',
                fontFamily: 'var(--font-mono)',
                fontSize: 13,
              }}
            />
          </div>
        ))}
      </div>

      {/* Computed Ratio Cards */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 145px), 1fr))',
          gap: 10,
          marginBottom: 18,
        }}
      >
        {ratioCards.map((r) => (
          <div
            key={r.label}
            style={{
              padding: '12px 14px',
              borderRadius: 'var(--radius-sm)',
              border: `1px solid ${r.bad ? 'rgba(220,38,38,0.4)' : 'var(--border-subtle)'}`,
              background: r.bad ? 'var(--accent-crimson-soft)' : 'var(--bg-elevated)',
            }}
          >
            <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)' }}>{r.label}</div>
            <div
              className="num"
              style={{
                fontSize: 20,
                fontWeight: 800,
                color: r.bad ? 'var(--accent-crimson-text)' : 'var(--text-primary)',
                margin: '3px 0',
              }}
            >
              {r.val}
            </div>
            <div style={{ fontSize: 10.5, color: 'var(--text-muted)' }}>{r.ref}</div>
          </div>
        ))}
      </div>

      {/* Triggered Fraud & Audit Alerts */}
      <div>
        <div
          style={{
            fontSize: 12,
            fontWeight: 800,
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
            color: 'var(--text-muted)',
            marginBottom: 10,
            display: 'flex',
            alignItems: 'center',
            gap: 6,
          }}
        >
          <Activity size={14} /> Diagnosis Otomatis Partner & Respons KKP ({alerts.length} Peringatan)
        </div>

        {alerts.length === 0 ? (
          <div className="callout callout-emerald">
            <div style={{ fontWeight: 800, display: 'flex', alignItems: 'center', gap: 6 }}>
              <CheckCircle2 size={16} /> Profil Rasio Terlihat Wajar — Lanjutkan Prosedur Audit Standar
            </div>
            <p style={{ fontSize: 13, marginTop: 4 }}>
              Tidak ada lonjakan ekstrem pada DSO/DIO/DPO, leverage, maupun kualitas OCF. Tetap pertahankan skeptisisme profesional dan jalankan 2 presumed fraud risks wajib (SA 240: D1.W & D6 JET)!
            </p>
          </div>
        ) : (
          <div style={{ display: 'grid', gap: 10 }}>
            {alerts.map((al, i) => (
              <div
                key={i}
                className={`callout callout-${al.severity}`}
                style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}
              >
                <div style={{ flex: '1 1 220px', minWidth: 0 }}>
                  <div style={{ fontWeight: 800, fontSize: 13.5, display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                    <AlertTriangle size={15} /> {al.title}
                  </div>
                  <div style={{ fontSize: 13, lineHeight: 1.55 }}>{al.action}</div>
                </div>
                <button
                  type="button"
                  className="btn btn-secondary"
                  style={{ fontSize: 12, padding: '7px 12px', flexShrink: 0 }}
                  onClick={() => navigate('accounts', { accountId: al.targetAccount })}
                >
                  Buka KKP {al.kkp} <ArrowRight size={13} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
