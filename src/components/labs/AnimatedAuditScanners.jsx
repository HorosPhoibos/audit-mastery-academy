import React, { useState } from 'react';
import { Play, Pause, AlertTriangle, CheckCircle2, ScanLine, Landmark } from 'lucide-react';

export function ThreeWayMatchScanner() {
  const [scenario, setScenario] = useState('clean'); // 'clean' | 'fraud'
  const [paused, setPaused] = useState(false);

  const isFraud = scenario === 'fraud';

  return (
    <div className="card" style={{ padding: 22 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, flexWrap: 'wrap', marginBottom: 14 }}>
        <div>
          <span className="eyebrow" style={{ color: 'var(--accent-cobalt)' }}>
            Animasi Live · Contoh Nyata 3-Way Match (D1.W Penjualan & D1.N Pembelian)
          </span>
          <h3 style={{ fontSize: 18, fontWeight: 800, marginTop: 3 }}>
            Scanner 3-Way Match: PO ↔ Surat Jalan (DO) ↔ Faktur ↔ Buku Besar
          </h3>
          <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 4 }}>
            Inilah cara paling gampang memahami kerja auditor harian: kita mencocokkan <strong>tanggal, kuantitas, harga, dan tanda tangan</strong> dari 3 dokumen nyata sebelum percaya pada angka di Laporan Keuangan!
          </p>
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
          <button
            type="button"
            className="btn btn-secondary"
            style={{ fontSize: 12, padding: '6px 11px' }}
            onClick={() => setPaused((p) => !p)}
          >
            {paused ? <><Play size={13} /> Putar Animasi</> : <><Pause size={13} /> Jeda Animasi</>}
          </button>
          <button
            type="button"
            className={`chip ${!isFraud ? 'active' : ''}`}
            onClick={() => setScenario('clean')}
          >
            <CheckCircle2 size={13} style={{ marginRight: 4, verticalAlign: -2 }} /> Transaksi Sah
          </button>
          <button
            type="button"
            className={`chip ${isFraud ? 'active' : ''}`}
            style={isFraud ? { background: 'var(--accent-crimson)', borderColor: 'var(--accent-crimson)' } : undefined}
            onClick={() => setScenario('fraud')}
          >
            <AlertTriangle size={13} style={{ marginRight: 4, verticalAlign: -2 }} /> Kasus Cutoff Fraud!
          </button>
        </div>
      </div>

      {/* Animated SVG Scanner */}
      <div
        className={paused ? 'motion-paused' : ''}
        style={{
          background: 'var(--bg-surface)',
          border: `1.5px solid ${isFraud ? 'rgba(220,38,38,0.4)' : 'var(--border-subtle)'}`,
          borderRadius: 'var(--radius-md)',
          padding: '16px 12px',
          overflowX: 'auto',
          marginBottom: 14,
        }}
      >
        <svg viewBox="0 0 920 235" style={{ width: '100%', minWidth: 680, height: 'auto', display: 'block' }} role="img" aria-label="Simulasi scanner animasi 3-Way Match auditor">
          <defs>
            <linearGradient id="scanBeamClean" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="rgba(37,99,235,0)" />
              <stop offset="50%" stopColor="rgba(37,99,235,0.22)" />
              <stop offset="100%" stopColor="rgba(37,99,235,0)" />
            </linearGradient>
            <linearGradient id="scanBeamFraud" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="rgba(220,38,38,0)" />
              <stop offset="50%" stopColor="rgba(220,38,38,0.26)" />
              <stop offset="100%" stopColor="rgba(220,38,38,0)" />
            </linearGradient>
          </defs>

          {/* Moving Laser Scan Beam */}
          <rect
            x="10"
            y="14"
            width="140"
            height="205"
            rx="14"
            fill={isFraud ? 'url(#scanBeamFraud)' : 'url(#scanBeamClean)'}
            className="svg-scan-sweep"
          />

          {/* Connector Lines */}
          {[0, 1, 2].map((idx) => {
            const x1 = 205 + idx * 230;
            const x2 = x1 + 42;
            const broken = isFraud && idx === 1;
            return (
              <g key={idx}>
                <line
                  x1={x1}
                  y1={115}
                  x2={x2}
                  y2={115}
                  stroke={broken ? 'var(--accent-crimson)' : 'var(--accent-emerald)'}
                  strokeWidth="3.5"
                  strokeDasharray="7 6"
                  className={broken ? '' : 'svg-flow-forward'}
                />
                {broken ? (
                  <g>
                    <circle cx={(x1 + x2) / 2} cy={115} r="12" fill="var(--accent-crimson)" />
                    <text x={(x1 + x2) / 2} y={120} textAnchor="middle" fill="#FFF" fontWeight="900" fontSize="13">!</text>
                  </g>
                ) : (
                  <polygon points={`${x2},115 ${x2 - 8},109 ${x2 - 8},121`} fill="var(--accent-emerald)" />
                )}
              </g>
            );
          })}

          {/* Card 1: Purchase Order */}
          <g transform="translate(18, 22)">
            <rect width="188" height="190" rx="12" fill="var(--bg-elevated)" stroke="var(--accent-cobalt)" strokeWidth="2" />
            <rect width="188" height="32" rx="12" fill="var(--accent-cobalt-soft)" />
            <text x="14" y="21" fontFamily="var(--font-mono)" fontWeight="800" fontSize="11" fill="var(--accent-cobalt)">1. PO PELANGGAN #045</text>
            <text x="14" y="56" fontSize="11.5" fontWeight="700" fill="var(--text-primary)">Pembeli: PT Kafe Jaya</text>
            <text x="14" y="78" fontSize="11" fill="var(--text-secondary)">Tanggal PO: 27 Des 2025</text>
            <text x="14" y="100" fontSize="11" fill="var(--text-secondary)">Item: 1.000 kg Biji Kopi</text>
            <text x="14" y="122" fontSize="11" fill="var(--text-secondary)">Harga: Rp200.000 / kg</text>
            <text x="14" y="144" fontSize="11" fontWeight="700" fill="var(--text-primary)">Syarat: FOB Destination</text>
            <rect x="14" y="158" width="160" height="22" rx="6" fill="var(--accent-emerald-soft)" />
            <text x="94" y="173" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10.5" fontWeight="800" fill="var(--accent-emerald-text)">✓ OTORISASI SAH</text>
          </g>

          {/* Card 2: Delivery Order (Surat Jalan) */}
          <g transform="translate(248, 22)">
            <rect width="188" height="190" rx="12" fill={isFraud ? 'var(--accent-crimson-soft)' : 'var(--bg-elevated)'} stroke={isFraud ? 'var(--accent-crimson)' : 'var(--accent-emerald)'} strokeWidth="2" />
            <rect width="188" height="32" rx="12" fill={isFraud ? 'var(--accent-crimson)' : 'var(--accent-emerald-soft)'} />
            <text x="14" y="21" fontFamily="var(--font-mono)" fontWeight="800" fontSize="11" fill={isFraud ? '#FFF' : 'var(--accent-emerald-text)'}>2. SURAT JALAN #DO-881</text>
            <text x="14" y="56" fontSize="11.5" fontWeight="700" fill="var(--text-primary)">Tgl Kirim: 30 Des 2025</text>
            <text x="14" y="78" fontSize="11.5" fontWeight="800" fill={isFraud ? 'var(--accent-crimson-text)' : 'var(--accent-emerald-text)'}>
              {isFraud ? 'Tgl Diterima: 03 JAN 2026!' : 'Tgl Diterima: 30 Des 2025'}
            </text>
            <text x="14" y="100" fontSize="11" fill="var(--text-secondary)">Qty Diterima: 1.000 kg</text>
            <text x="14" y="122" fontSize="11" fill="var(--text-secondary)">TTD Penerima: Stempel Ada</text>
            <text x="14" y="144" fontSize="11" fill="var(--text-secondary)">Catatan: FOB Destination</text>
            <rect x="14" y="158" width="160" height="22" rx="6" fill={isFraud ? 'var(--accent-crimson)' : 'var(--accent-emerald-soft)'} />
            <text x="94" y="173" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10.5" fontWeight="800" fill={isFraud ? '#FFF' : 'var(--accent-emerald-text)'}>
              {isFraud ? '✕ KENDALI BARU DI JAN!' : '✓ BARANG DITERIMA 2025'}
            </text>
          </g>

          {/* Card 3: Sales Invoice */}
          <g transform="translate(478, 22)">
            <rect width="188" height="190" rx="12" fill="var(--bg-elevated)" stroke={isFraud ? 'var(--accent-gold)' : 'var(--accent-cobalt)'} strokeWidth="2" />
            <rect width="188" height="32" rx="12" fill="var(--accent-cobalt-soft)" />
            <text x="14" y="21" fontFamily="var(--font-mono)" fontWeight="800" fontSize="11" fill="var(--accent-cobalt)">3. FAKTUR #INV-992</text>
            <text x="14" y="56" fontSize="11.5" fontWeight="700" fill="var(--text-primary)">Tanggal Faktur: 30 Des 2025</text>
            <text x="14" y="78" fontSize="11" fill="var(--text-secondary)">Subtotal: Rp200.000.000</text>
            <text x="14" y="100" fontSize="11" fill="var(--text-secondary)">PPN 11%: Rp22.000.000</text>
            <text x="14" y="122" fontSize="11.5" fontWeight="800" fill="var(--text-primary)">Total: Rp222.000.000</text>
            <text x="14" y="144" fontSize="11" fill="var(--text-secondary)">e-Faktur: Terbit 30 Des</text>
            <rect x="14" y="158" width="160" height="22" rx="6" fill={isFraud ? 'var(--accent-gold-soft)' : 'var(--accent-emerald-soft)'} />
            <text x="94" y="173" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10.5" fontWeight="800" fill={isFraud ? 'var(--accent-gold-text)' : 'var(--accent-emerald-text)'}>
              {isFraud ? '⚠ TERBIT TERLALU CEPAT' : '✓ HARGA & QTY KLOP'}
            </text>
          </g>

          {/* Card 4: General Ledger */}
          <g transform="translate(708, 22)">
            <rect width="194" height="190" rx="12" fill={isFraud ? 'var(--accent-crimson-soft)' : 'var(--bg-elevated)'} stroke={isFraud ? 'var(--accent-crimson)' : 'var(--accent-emerald)'} strokeWidth="2" />
            <rect width="194" height="32" rx="12" fill={isFraud ? 'var(--accent-crimson)' : 'var(--accent-emerald)'} />
            <text x="14" y="21" fontFamily="var(--font-mono)" fontWeight="800" fontSize="11" fill="#FFF">4. BUKU BESAR (GL 2025)</text>
            <text x="14" y="56" fontSize="11" fontWeight="700" fill="var(--text-primary)">Dr. Piutang Usaha 222 jt</text>
            <text x="14" y="78" fontSize="11" fill="var(--text-secondary)">  Cr. Pendapatan 200 jt</text>
            <text x="14" y="100" fontSize="11" fill="var(--text-secondary)">  Cr. PPN Keluaran 22 jt</text>
            <text x="14" y="124" fontSize="11" fontWeight="700" fill="var(--text-primary)">Dr. HPP (COGS) 130 jt</text>
            <text x="14" y="144" fontSize="11" fill="var(--text-secondary)">  Cr. Persediaan 130 jt</text>
            <rect x="14" y="158" width="166" height="22" rx="6" fill={isFraud ? 'var(--accent-crimson)' : 'var(--accent-emerald-soft)'} />
            <text x="97" y="173" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10.5" fontWeight="800" fill={isFraud ? '#FFF' : 'var(--accent-emerald-text)'}>
              {isFraud ? '✕ USULKAN AJE BALIK!' : '✓ TICKMARK: V · CLEAN'}
            </text>
          </g>
        </svg>
      </div>

      {isFraud ? (
        <div className="callout callout-crimson" style={{ fontSize: 13 }}>
          <strong>Kenapa Ini Salah Menurut PSAK 115 (Cutoff Error / EM-1)?</strong> Syarat penjualan adalah <strong>FOB Destination</strong> — artinya kepemilikan & kendali barang baru pindah ke pembeli saat barang tiba di gudang pembeli (<strong>3 Januari 2026</strong>). Karena klien sudah mencatatnya di Desember 2025, Pendapatan 2025 kegedean Rp200 jt & Laba kegedean Rp70 jt! Auditor wajib mengusulkan <strong>AJE Balik Penjualan + AJE Balik COGS/Persediaan</strong> di KKP <code>D15.B</code>!
        </div>
      ) : (
        <div className="callout callout-emerald" style={{ fontSize: 13 }}>
          <strong>Hasil 3-Way Match Bersih (Tickmark V):</strong> Kuantitas (1.000 kg), harga (Rp200.000), dan tanggal serah terima (30 Des 2025) di PO, Surat Jalan, Faktur, dan GL 100% cocok. Saldo Pendapatan & Piutang sah diakui di FY 2025!
        </div>
      )}
    </div>
  );
}

export function BankReconKitingAnimator() {
  const [mode, setMode] = useState('recon'); // 'recon' | 'kiting'
  const [paused, setPaused] = useState(false);
  const isKiting = mode === 'kiting';

  return (
    <div className="card" style={{ padding: 22 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, flexWrap: 'wrap', marginBottom: 14 }}>
        <div>
          <span className="eyebrow" style={{ color: 'var(--accent-emerald-text)' }}>
            Animasi Live · Kas & Bank (D1.D · SA 505 & Kiting Radar)
          </span>
          <h3 style={{ fontSize: 18, fontWeight: 800, marginTop: 3 }}>
            Visualisasi Rekonsiliasi Bank vs Detektor Fraud Kiting Antarbank
          </h3>
          <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 4 }}>
            Lihat bagaimana saldo Rekening Koran (Bank) & Buku Besar (Book) dipertemukan hingga klop Rp0 selisih — lalu aktifkan mode <strong>Fraud Kiting</strong> untuk melihat cara kasir menggandakan saldo kas lintas tanggal 31 Desember!
          </p>
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn btn-secondary"
            style={{ fontSize: 12, padding: '6px 11px' }}
            onClick={() => setPaused((p) => !p)}
          >
            {paused ? <><Play size={13} /> Putar Animasi</> : <><Pause size={13} /> Jeda Animasi</>}
          </button>
          <button
            type="button"
            className={`chip ${!isKiting ? 'active' : ''}`}
            onClick={() => setMode('recon')}
          >
            <Landmark size={13} style={{ marginRight: 4, verticalAlign: -2 }} /> Rekonsiliasi Normal
          </button>
          <button
            type="button"
            className={`chip ${isKiting ? 'active' : ''}`}
            style={isKiting ? { background: 'var(--accent-crimson)', borderColor: 'var(--accent-crimson)' } : undefined}
            onClick={() => setMode('kiting')}
          >
            <ScanLine size={13} style={{ marginRight: 4, verticalAlign: -2 }} /> Deteksi Fraud Kiting!
          </button>
        </div>
      </div>

      <div
        className={paused ? 'motion-paused' : ''}
        style={{
          background: 'var(--bg-surface)',
          border: `1.5px solid ${isKiting ? 'rgba(220,38,38,0.4)' : 'var(--border-subtle)'}`,
          borderRadius: 'var(--radius-md)',
          padding: '16px 12px',
          overflowX: 'auto',
          marginBottom: 14,
        }}
      >
        {!isKiting ? (
          <svg viewBox="0 0 880 215" style={{ width: '100%', minWidth: 640, height: 'auto', display: 'block' }} role="img" aria-label="Animasi rekonsiliasi saldo bank dan saldo buku">
            {/* Left: Bank Balance */}
            <rect x="20" y="20" width="250" height="175" rx="12" fill="var(--bg-elevated)" stroke="var(--accent-cobalt)" strokeWidth="2" />
            <text x="36" y="45" fontFamily="var(--font-mono)" fontWeight="800" fontSize="11.5" fill="var(--accent-cobalt)">SISI REKENING KORAN (BANK)</text>
            <text x="36" y="74" fontSize="13" fontWeight="800" fill="var(--text-primary)">Saldo R/K 31 Des: Rp850 jt</text>
            <text x="36" y="102" fontSize="12" fontWeight="700" fill="var(--accent-emerald-text)">+ Deposit in Transit: +Rp120 jt</text>
            <text x="36" y="122" fontSize="10.5" fill="var(--text-muted)">(Cek cair di R/K Jan H+1!)</text>
            <text x="36" y="148" fontSize="12" fontWeight="700" fill="var(--accent-crimson-text)">− Outstanding Check: −Rp70 jt</text>
            <text x="36" y="168" fontSize="10.5" fill="var(--text-muted)">(Cek cair di R/K Jan!)</text>

            {/* Center: Converged Adjusted Cash */}
            <line x1="270" y1="108" x2="345" y2="108" stroke="var(--accent-emerald)" strokeWidth="3.5" strokeDasharray="8 6" className="svg-flow-forward" />
            <polygon points="345,108 336,102 336,114" fill="var(--accent-emerald)" />

            <line x1="610" y1="108" x2="535" y2="108" stroke="var(--accent-emerald)" strokeWidth="3.5" strokeDasharray="8 6" className="svg-flow-reverse" />
            <polygon points="535,108 544,102 544,114" fill="var(--accent-emerald)" />

            <rect x="348" y="48" width="184" height="120" rx="16" fill="var(--accent-emerald-soft)" stroke="var(--accent-emerald)" strokeWidth="2.5" />
            <text x="440" y="78" textAnchor="middle" fontFamily="var(--font-mono)" fontWeight="800" fontSize="11" fill="var(--accent-emerald-text)">ADJUSTED CASH</text>
            <text x="440" y="114" textAnchor="middle" fontFamily="var(--font-mono)" fontWeight="900" fontSize="24" fill="var(--accent-emerald-text)">Rp900 jt</text>
            <text x="440" y="142" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent-emerald-text)">✓ SELISIH = Rp0 (KLOP!)</text>

            {/* Right: Book Balance */}
            <rect x="610" y="20" width="250" height="175" rx="12" fill="var(--bg-elevated)" stroke="var(--accent-gold)" strokeWidth="2" />
            <text x="626" y="45" fontFamily="var(--font-mono)" fontWeight="800" fontSize="11.5" fill="var(--accent-gold-text)">SISI BUKU BESAR (TB KLIEN)</text>
            <text x="626" y="74" fontSize="13" fontWeight="800" fill="var(--text-primary)">Saldo Buku 31 Des: Rp896 jt</text>
            <text x="626" y="102" fontSize="12" fontWeight="700" fill="var(--accent-emerald-text)">+ Jasa Giro Des: +Rp5 jt</text>
            <text x="626" y="122" fontSize="10.5" fill="var(--text-muted)">(Belum dijurnal klien → AJE!)</text>
            <text x="626" y="148" fontSize="12" fontWeight="700" fill="var(--accent-crimson-text)">− Biaya Admin Bank: −Rp1 jt</text>
            <text x="626" y="168" fontSize="10.5" fill="var(--text-muted)">(Belum dijurnal klien → AJE!)</text>
          </svg>
        ) : (
          <svg viewBox="0 0 880 215" style={{ width: '100%', minWidth: 640, height: 'auto', display: 'block' }} role="img" aria-label="Animasi deteksi fraud kiting transfer antarbank melewati 31 Desember">
            {/* Cutoff Wall 31 Dec */}
            <line x1="440" y1="16" x2="440" y2="200" stroke="var(--accent-crimson)" strokeWidth="3" strokeDasharray="6 6" />
            <rect x="355" y="10" width="170" height="24" rx="12" fill="var(--accent-crimson)" />
            <text x="440" y="26" textAnchor="middle" fontFamily="var(--font-mono)" fontWeight="800" fontSize="11" fill="#FFF">BATAS 31 DESEMBER</text>

            {/* Bank A (Pengirim) */}
            <rect x="24" y="54" width="260" height="135" rx="12" fill="var(--bg-elevated)" stroke="var(--accent-crimson)" strokeWidth="2" />
            <text x="40" y="79" fontFamily="var(--font-mono)" fontWeight="800" fontSize="11.5" fill="var(--accent-crimson-text)">BANK A (REKENING PENGIRIM)</text>
            <text x="40" y="106" fontSize="12" fontWeight="700" fill="var(--text-primary)">Transfer Keluar: Rp150 jt</text>
            <text x="40" y="130" fontSize="11.5" fontWeight="800" fill="var(--accent-crimson-text)">Dicatat di Buku A: 02 JAN 2026!</text>
            <text x="40" y="152" fontSize="11" fill="var(--text-secondary)">Saldo 31 Des di Buku A BELUM dikurangi!</text>
            <text x="40" y="174" fontFamily="var(--font-mono)" fontSize="11" fontWeight="800" fill="var(--accent-crimson-text)">⚠ MASIH DIHITUNG +Rp150 jt</text>

            {/* Animated Flying Money Transfer across 31 Dec */}
            <line x1="284" y1="120" x2="592" y2="120" stroke="var(--accent-crimson)" strokeWidth="4" strokeDasharray="10 8" className="svg-flow-forward" />
            <polygon points="592,120 581,113 581,127" fill="var(--accent-crimson)" />
            <rect x="364" y="95" width="152" height="48" rx="10" fill="var(--bg-elevated)" stroke="var(--accent-crimson)" strokeWidth="2.5" />
            <text x="440" y="116" textAnchor="middle" fontFamily="var(--font-mono)" fontWeight="900" fontSize="12" fill="var(--accent-crimson-text)">TRANSFER Rp150 jt</text>
            <text x="440" y="133" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent-crimson-text)">Double-Counted!</text>

            {/* Bank B (Penerima) */}
            <rect x="596" y="54" width="260" height="135" rx="12" fill="var(--accent-crimson-soft)" stroke="var(--accent-crimson)" strokeWidth="2" />
            <text x="612" y="79" fontFamily="var(--font-mono)" fontWeight="800" fontSize="11.5" fill="var(--accent-crimson-text)">BANK B (REKENING PENERIMA)</text>
            <text x="612" y="106" fontSize="12" fontWeight="700" fill="var(--text-primary)">Setoran Masuk: Rp150 jt</text>
            <text x="612" y="130" fontSize="11.5" fontWeight="800" fill="var(--accent-crimson-text)">Dicatat di Buku B: 31 DES 2025!</text>
            <text x="612" y="152" fontSize="11" fill="var(--text-secondary)">Saldo 31 Des di Buku B SUDAH ditambah!</text>
            <text x="612" y="174" fontFamily="var(--font-mono)" fontSize="11" fontWeight="800" fill="var(--accent-crimson-text)">⚠ DIHITUNG LAGI +Rp150 jt</text>
          </svg>
        )}
      </div>

      {isKiting ? (
        <div className="callout callout-crimson" style={{ fontSize: 13 }}>
          <strong>Tertiangkap Basah oleh Interbank Transfer Schedule (D1.D):</strong> Uang yang sama sebesar Rp150 jt dihitung <strong>DUA KALI</strong> per 31 Desember (masih ada di Bank A sekaligus sudah masuk di Bank B)! Cara mudah mengingatnya untuk pemula: <em>"Tanggal catat keluar di Buku A dan tanggal catat masuk di Buku B WAJIB berada di tahun yang sama!"</em>
        </div>
      ) : (
        <div className="callout callout-emerald" style={{ fontSize: 13 }}>
          <strong>Aturan Emas Pemula:</strong> Penyesuaian sisi <strong>Bank</strong> (DIT & Outstanding Check) <em>tidak</em> perlu AJE — cukup cek cair di R/K Januari! Penyesuaian sisi <strong>Buku</strong> (Jasa Giro & Biaya Admin Bank yang belum dijurnal) <strong>WAJIB</strong> dibuatkan AJE di <code>D15.B</code>!
        </div>
      )}
    </div>
  );
}
