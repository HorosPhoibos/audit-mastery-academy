import React, { useState } from 'react';
import { Receipt, CheckCircle2, AlertTriangle, Calculator } from 'lucide-react';
import DepthBlock from '../ui/DepthBlock';

const fmt = (n) => {
  const abs = Math.abs(Math.round(n)).toLocaleString('id-ID');
  return n < 0 ? `(Rp${abs} jt)` : `Rp${abs} jt`;
};

export default function TaxEqualizationLab() {
  const [subTab, setSubTab] = useState('fiscal'); // 'fiscal' | 'equal'

  // Mode A: Rekonsiliasi Fiskal & Pajak Tangguhan (PSAK 212 · Rp Juta)
  const [pbt, setPbt] = useState(12000);
  const [permPos, setPermPos] = useState(450); // Sanksi pajak, sumbangan, entertainment non-daftar nominatif
  const [permNeg, setPermNeg] = useState(300); // Pendapatan bunga deposito (PPh Final 20%)
  const [tempDeductible, setTempDeductible] = useState(1100); // Tambahan CKPN & PSAK 219 (koreksi positif → DTA!)
  const [tempTaxable, setTempTaxable] = useState(250); // Penyusutan fiskal > komersial (koreksi negatif → DTL!)
  const [taxCredits, setTaxCredits] = useState(2100); // PPh 22 + 23 + Angsuran PPh 25

  const fiscalIncomeRaw = pbt + permPos - permNeg + tempDeductible - tempTaxable;
  const fiscalIncome = Math.max(0, fiscalIncomeRaw);
  const currentTax = fiscalIncome * 0.22; // Tarif PPh Badan UU HPP 22%
  const pph29 = currentTax - taxCredits; // >0 = Kurang Bayar PPh 29; <0 = Lebih Bayar PPh 28A
  const dtaIncrease = tempDeductible * 0.22;
  const dtlIncrease = tempTaxable * 0.22;
  const netDeferredBenefit = dtaIncrease - dtlIncrease; // Positive = Manfaat Pajak Tangguhan (reduces tax expense)
  const totalTaxExpense = currentTax - netDeferredBenefit;
  const effectiveTaxRate = pbt > 0 ? (totalTaxExpense / pbt) * 100 : null;
  const expectedTax22 = pbt * 0.22;
  const permTaxEffect = (permPos - permNeg) * 0.22;
  const unrecognizedLossEffect = fiscalIncomeRaw < 0 ? Math.abs(fiscalIncomeRaw) * 0.22 : 0;
  const etrDiff = totalTaxExpense - (expectedTax22 + permTaxEffect + unrecognizedLossEffect); // Must be 0!

  // Mode B: Ekualisasi Pajak (GL vs SPT · Rp Juta)
  const [glRev, setGlRev] = useState(156300);
  const [sptPpnDpp, setSptPpnDpp] = useState(151200);
  const [glPayroll, setGlPayroll] = useState(24500);
  const [sptPph21, setSptPph21] = useState(24500);
  const [glServices, setGlServices] = useState(4800);
  const [sptPph23, setSptPph23] = useState(3950);

  const eqRows = [
    {
      name: 'Ekualisasi PPN Keluaran (Omzet GL vs DPP SPT Masa PPN)',
      gl: glRev,
      spt: sptPpnDpp,
      setGl: setGlRev,
      setSpt: setSptPpnDpp,
      rate: '11% PPN',
      commonCauses: 'Beda waktu penerbitan Faktur Pajak (Uang Muka / Cutoff), penjualan ekspor (PPN 0%), atau barang/jasa bebas PPN. Jika tanpa penjelasan sah → Risiko SKPKB + Denda DJP!',
    },
    {
      name: 'Ekualisasi PPh Pasal 21 (Beban Gaji GL vs Bruto SPT 1721)',
      gl: glPayroll,
      spt: sptPph21,
      setGl: setGlPayroll,
      setSpt: setSptPph21,
      rate: 'TER / Pasal 17',
      commonCauses: 'Akrual bonus akhir tahun yang belum dibayar (baru jadi objek PPh 21 saat dibayar), natura tertentu, atau tenaga ahli/dokter lupa masuk objek PPh 21!',
    },
    {
      name: 'Ekualisasi PPh Pasal 23 (Beban Jasa/Sewa Alat GL vs DPP SPT Unifikasi)',
      gl: glServices,
      spt: sptPph23,
      setGl: setGlServices,
      setSpt: setSptPph23,
      rate: '2% (atau 4% tanpa NPWP)',
      commonCauses: 'Pembayaran ke vendor jasa/konsultan/ekspedisi belum dipotong PPh 23, atau transaksi merupakan sewa gedung (masuk PPh Final 4(2) 10%, bukan PPh 23)!',
    },
  ];

  return (
    <div className="card" style={{ padding: 24, display: 'grid', gap: 18 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, flexWrap: 'wrap' }}>
        <div>
          <span className="eyebrow" style={{ color: 'var(--accent-cobalt)' }}>
            Lab 05 · Audit Perpajakan (D1.U · PSAK 212 · ISAK 123 · UU HPP 22%)
          </span>
          <h3 style={{ fontSize: 20, fontWeight: 800, marginTop: 4 }}>
            Kalkulator Rekonsiliasi Fiskal, Pajak Tangguhan (DTA/DTL) & Ekualisasi SPT
          </h3>
          <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', marginTop: 4 }}>
            Kuasai bagian tersulit audit pajak di Indonesia! Ubah angka beda tetap & beda temporer untuk melihat <strong>PPh Badan 22%, DTA/DTL, ETR Reconciliation (selisih Rp0!), dan Jurnal AJE Pajak</strong> secara otomatis.
          </p>
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`btn ${subTab === 'fiscal' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setSubTab('fiscal')}
          >
            <Calculator size={15} /> Rekonsiliasi Fiskal & DTA/DTL
          </button>
          <button
            type="button"
            className={`btn ${subTab === 'equal' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setSubTab('equal')}
          >
            <Receipt size={15} /> Ekualisasi PPN / PPh 21 / PPh 23
          </button>
        </div>
      </div>

      {/* MODE A: FISCAL RECONCILIATION & DEFERRED TAX */}
      {subTab === 'fiscal' && (
        <div className="grid-2" style={{ gap: 18, alignItems: 'start' }}>
          {/* Inputs */}
          <div style={{ padding: 16, borderRadius: 'var(--radius-md)', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', display: 'grid', gap: 12 }}>
            <div style={{ fontWeight: 800, fontSize: 13.5 }}>Input Komponen Rekonsiliasi Fiskal (Rp Juta)</div>
            {[
              { label: 'Laba Komersial Sebelum Pajak (PBT Post-AJE)', val: pbt, set: setPbt, allowNegative: true, hint: 'Dari D15.A Laba Rugi (boleh negatif/rugi)' },
              { label: '+ Beda Tetap Positif (Sanksi Pajak, Sumbangan, Entertainment)', val: permPos, set: setPermPos, hint: 'Naikkan PPh Kini & ETR (NO DTA!)' },
              { label: '− Beda Tetap Negatif (Bunga Deposito / Sewa Final)', val: permNeg, set: setPermNeg, hint: 'Turunkan PPh Kini & ETR (NO DTL!)' },
              { label: '+ Beda Temporer Positif (Tambahan CKPN & PSAK 219)', val: tempDeductible, set: setTempDeductible, hint: 'Menciptakan Aset Pajak Tangguhan (DTA 22%)' },
              { label: '− Beda Temporer Negatif (Penyusutan Fiskal > Komersial)', val: tempTaxable, set: setTempTaxable, hint: 'Menciptakan Liabilitas Pajak Tangguhan (DTL 22%)' },
              { label: 'Kredit Pajak (PPh 22 + PPh 23 e-Bupot + PPh 25)', val: taxCredits, set: setTaxCredits, hint: 'Pengurang PPh Badan Kini → PPh 29 / 28A' },
            ].map((f) => (
              <div key={f.label}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, fontWeight: 700, marginBottom: 3, gap: 8 }}>
                  <span>{f.label}</span>
                </div>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                  <input
                    type="number"
                    min={f.allowNegative ? undefined : 0}
                    value={f.val}
                    onChange={(e) => {
                      const num = Number(e.target.value) || 0;
                      f.set(f.allowNegative ? num : Math.max(0, num));
                    }}
                    style={{
                      width: 125,
                      maxWidth: '100%',
                      padding: '6px 9px',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--border-strong)',
                      background: 'var(--bg-elevated)',
                      color: 'var(--text-primary)',
                      fontFamily: 'var(--font-mono)',
                      fontSize: 13,
                    }}
                  />
                  <span style={{ fontSize: 11.5, color: 'var(--text-muted)', flex: '1 1 160px', minWidth: 0 }}>{f.hint}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Live Calculation Output */}
          <div style={{ display: 'grid', gap: 12 }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 155px), 1fr))', gap: 10 }}>
              <div className="card" style={{ padding: 13 }}>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 700 }}>Laba Fiskal (PKP)</div>
                <div className="num" style={{ fontSize: 19, fontWeight: 800, color: 'var(--accent-cobalt)' }}>{fmt(fiscalIncome)}</div>
              </div>
              <div className="card" style={{ padding: 13 }}>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 700 }}>PPh Badan Kini (22%)</div>
                <div className="num" style={{ fontSize: 19, fontWeight: 800 }}>{fmt(currentTax)}</div>
              </div>
              <div className="card" style={{ padding: 13 }}>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 700 }}>
                  {pph29 >= 0 ? 'Kurang Bayar PPh Pasal 29' : 'Lebih Bayar PPh Pasal 28A (Restitusi!)'}
                </div>
                <div className="num" style={{ fontSize: 19, fontWeight: 800, color: pph29 >= 0 ? 'var(--accent-crimson-text)' : 'var(--accent-emerald-text)' }}>
                  {fmt(Math.abs(pph29))}
                </div>
              </div>
              <div className="card" style={{ padding: 13 }}>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 700 }}>Effective Tax Rate (ETR)</div>
                <div className="num" style={{ fontSize: 19, fontWeight: 800, color: 'var(--accent-emerald-text)' }}>
                  {effectiveTaxRate !== null ? `${effectiveTaxRate.toFixed(2)}%` : 'N/A (Rugi)'}
                </div>
              </div>
            </div>

            {/* ETR Reconciliation Proof (PSAK 212 par. 81) */}
            <div className="callout callout-emerald" style={{ fontSize: 12.5 }}>
              <div style={{ fontWeight: 800, marginBottom: 4, display: 'flex', alignItems: 'center', gap: 6 }}>
                <CheckCircle2 size={15} /> Pembuktian ETR Reconciliation (PSAK 212 Par. 81c — Wajib di CALK!)
              </div>
              <div style={{ display: 'grid', gap: 3 }}>
                <div>Pajak Teoritis (22% × PBT {fmt(pbt)}): <strong className="num">{fmt(expectedTax22)}</strong></div>
                <div>Dampak Beda Tetap Neto (22% × {fmt(permPos - permNeg)}): <strong className="num">{fmt(permTaxEffect)}</strong></div>
                {unrecognizedLossEffect > 0 && (
                  <div>Dampak Rugi Fiskal Belum Diakui DTA (22% × {fmt(Math.abs(fiscalIncomeRaw))}): <strong className="num">{fmt(unrecognizedLossEffect)}</strong></div>
                )}
                <div>Total Beban Pajak (Kini {fmt(currentTax)} − Tangguhan Neto {fmt(netDeferredBenefit)}): <strong className="num">{fmt(totalTaxExpense)}</strong></div>
                <div>Selisih ETR Check: <strong className="num">Rp{Math.round(Math.abs(etrDiff))} {Math.abs(etrDiff) < 0.01 ? '(KLOP 100%!)' : '(Cek selisih!)'}</strong></div>
              </div>
            </div>

            {/* Auto-Generated AJE Pajak */}
            <div className="journal-box">
              <div style={{ fontSize: 11.5, fontWeight: 800, color: 'var(--accent-cobalt)', marginBottom: 6 }}>
                JURNAL PAJAK OTOMATIS (D1.U → D15.B):
              </div>
              {currentTax > 0 && (
                <div className="journal-line">
                  <span className="journal-dr">Dr. Beban Pajak Penghasilan — Kini</span>
                  <span className="num">{fmt(currentTax)}</span>
                </div>
              )}
              {pph29 < 0 && (
                <div className="journal-line">
                  <span className="journal-dr">Dr. Klaim Restitusi Pajak (Lebih Bayar PPh 28A)</span>
                  <span className="num">{fmt(Math.abs(pph29))}</span>
                </div>
              )}
              {taxCredits > 0 && (
                <div className="journal-line" style={{ paddingLeft: 18 }}>
                  <span className="journal-cr">Cr. Pajak Dibayar di Muka (PPh 22/23/25)</span>
                  <span className="num">{fmt(taxCredits)}</span>
                </div>
              )}
              {pph29 > 0 && (
                <div className="journal-line" style={{ paddingLeft: 18 }}>
                  <span className="journal-cr">Cr. Utang Pajak — PPh Pasal 29</span>
                  <span className="num">{fmt(pph29)}</span>
                </div>
              )}
              {currentTax === 0 && taxCredits === 0 && (
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                  PPh Badan Kini Rp0 (Rugi Fiskal / Nihil — tanpa kredit pajak).
                </div>
              )}
              <div style={{ borderTop: '1px dashed var(--border-strong)', margin: '8px 0' }} />
              {dtaIncrease > 0 && (
                <div className="journal-line">
                  <span className="journal-dr">Dr. Aset Pajak Tangguhan (DTA · 22% × {fmt(tempDeductible)})</span>
                  <span className="num">{fmt(dtaIncrease)}</span>
                </div>
              )}
              {netDeferredBenefit < 0 && (
                <div className="journal-line">
                  <span className="journal-dr">Dr. Beban Pajak Tangguhan (P&L)</span>
                  <span className="num">{fmt(Math.abs(netDeferredBenefit))}</span>
                </div>
              )}
              {dtlIncrease > 0 && (
                <div className="journal-line" style={{ paddingLeft: 18 }}>
                  <span className="journal-cr">Cr. Liabilitas Pajak Tangguhan (DTL · 22% × {fmt(tempTaxable)})</span>
                  <span className="num">{fmt(dtlIncrease)}</span>
                </div>
              )}
              {netDeferredBenefit > 0 && (
                <div className="journal-line" style={{ paddingLeft: 18 }}>
                  <span className="journal-cr">Cr. Manfaat Pajak Tangguhan (P&L)</span>
                  <span className="num">{fmt(netDeferredBenefit)}</span>
                </div>
              )}
              {dtaIncrease === 0 && dtlIncrease === 0 && (
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                  Tidak ada mutasi Pajak Tangguhan (Beda Temporer Rp0).
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* MODE B: TAX EQUALIZATION */}
      {subTab === 'equal' && (
        <div style={{ display: 'grid', gap: 14 }}>
          {eqRows.map((row) => {
            const diff = row.gl - row.spt;
            const isClean = Math.abs(diff) < 1;
            return (
              <div
                key={row.name}
                style={{
                  padding: 16,
                  borderRadius: 'var(--radius-md)',
                  border: `1px solid ${isClean ? 'rgba(5,150,105,0.35)' : 'rgba(220,38,38,0.35)'}`,
                  background: 'var(--bg-surface)',
                  display: 'grid',
                  gap: 10,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                  <strong style={{ fontSize: 14.5 }}>{row.name}</strong>
                  <span className={`badge ${isClean ? 'badge-emerald' : 'badge-crimson'}`}>
                    {isClean ? '✓ KLOP (Rp0 Selisih)' : `⚠ SELISIH ${fmt(diff)} (${row.rate})`}
                  </span>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 160px), 1fr))', gap: 10 }}>
                  <div>
                    <label style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', display: 'block', marginBottom: 3 }}>
                      Angka Buku Besar / GL (Rp Jt)
                    </label>
                    <input
                      type="number"
                      value={row.gl}
                      onChange={(e) => row.setGl(Number(e.target.value) || 0)}
                      style={{
                        width: '100%',
                        padding: '6px 9px',
                        borderRadius: 'var(--radius-sm)',
                        border: '1px solid var(--border-strong)',
                        background: 'var(--bg-elevated)',
                        color: 'var(--text-primary)',
                        fontFamily: 'var(--font-mono)',
                      }}
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', display: 'block', marginBottom: 3 }}>
                      Total DPP Dilaporkan di SPT (Rp Jt)
                    </label>
                    <input
                      type="number"
                      value={row.spt}
                      onChange={(e) => row.setSpt(Number(e.target.value) || 0)}
                      style={{
                        width: '100%',
                        padding: '6px 9px',
                        borderRadius: 'var(--radius-sm)',
                        border: '1px solid var(--border-strong)',
                        background: 'var(--bg-elevated)',
                        color: 'var(--text-primary)',
                        fontFamily: 'var(--font-mono)',
                      }}
                    />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                    <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)' }}>Selisih (GL − SPT)</span>
                    <strong className="num" style={{ fontSize: 17, color: isClean ? 'var(--accent-emerald-text)' : 'var(--accent-crimson-text)' }}>
                      {fmt(diff)}
                    </strong>
                  </div>
                </div>

                <div style={{ fontSize: 12.5, color: 'var(--text-secondary)', lineHeight: 1.55, display: 'flex', gap: 6, alignItems: 'flex-start' }}>
                  {isClean ? (
                    <CheckCircle2 size={15} style={{ color: 'var(--accent-emerald)', flexShrink: 0, marginTop: 2 }} />
                  ) : (
                    <AlertTriangle size={15} style={{ color: 'var(--accent-crimson)', flexShrink: 0, marginTop: 2 }} />
                  )}
                  <span>
                    <strong>Analisis Audit D1.U:</strong> {row.commonCauses}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <DepthBlock label="Aturan Emas Pajak Tangguhan (PSAK 212 & ISAK 123)">
        <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.65 }}>
          Ingat 3 hukum besi audit pajak di Indonesia: (1) <strong>Beda Tetap</strong> tidak pernah menciptakan DTA/DTL (hanya menggeser ETR menjauh dari 22%); (2) <strong>Beda Temporer</strong> menciptakan DTA/DTL, dan Pajak Tangguhan dari pos OCI (seperti Actuarial Gain/Loss PSAK 219) WAJIB masuk OCI sesuai PSAK 212 par. 61A; (3) Jika SPT Badan klien berstatus <strong>Lebih Bayar (PPh 28A)</strong>, hampir pasti DJP akan melakukan pemeriksaan pajak — uji potensi koreksi sesuai <strong>ISAK 123</strong>!
        </p>
      </DepthBlock>
    </div>
  );
}
