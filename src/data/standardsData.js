// Direktori Resmi Standar Audit (SA IAPI / ISA IAASB) & SAK Online IAI (Penomoran Baru 2024+)
// Disinkronkan langsung dengan portal resmi SAK Online IAI (41 PSAK Efektif, 20 ISAK, 8 SAK Belum Efektif)

export const SA_GROUPS = [
  {
    group: 'Etika & Manajemen Mutu KAP',
    items: [
      { code: 'KEPAP / IESBA', title: 'Kode Etik Profesi Akuntan Publik', focus: '5 prinsip dasar (Integritas, Objektivitas, Kompetensi, Kerahasiaan, Perilaku Profesional) & 5 ancaman independensi.' },
      { code: 'SPM 1 (ISQM 1)', title: 'Sistem Manajemen Mutu KAP', focus: 'Kebijakan mutu firma: deklarasi independensi (B4/B9), konsultasi teknis, dan dokumentasi tepat waktu.' },
      { code: 'SPM 2 (ISQM 2)', title: 'Penelaahan Mutu Perikatan (EQCR)', focus: 'Penelaahan independen oleh Partner EQCR untuk emiten/PIE & risiko tinggi sebelum opini ditandatangani (B11, C12, E4).' },
    ],
  },
  {
    group: 'Seri 200 · Prinsip Umum & Tanggung Jawab',
    items: [
      { code: 'SA 200', title: 'Tujuan Keseluruhan Auditor Independen', focus: 'Skeptisisme profesional, pertimbangan profesional, reasonable assurance, dan Model Risiko Audit.' },
      { code: 'SA 210', title: 'Persetujuan atas Ketentuan Perikatan Audit', focus: 'Prasyarat audit & Engagement Letter (B7) yang wajib ditandatangani sebelum fieldwork.' },
      { code: 'SA 220 (Rev. 2021)', title: 'Manajemen Mutu untuk Audit atas LK', focus: 'Supervisi berjenjang TA → Senior → Manager → Partner & penyelesaian semua Review Notes.' },
      { code: 'SA 230', title: 'Dokumentasi Audit (KKP)', focus: '"If it is not documented, it wasn\'t done." Stand-alone workpapers & arsip final maksimal 60 hari pasca tanggal LAI.' },
      { code: 'SA 240', title: 'Tanggung Jawab Auditor Terkait Kecurangan (Fraud)', focus: 'Fraud brainstorming + 2 presumed fraud risks: Pengakuan Pendapatan (D1.W) & Management Override via JET (D6).' },
      { code: 'SA 250', title: 'Pertimbangan atas Peraturan Perundang-undangan', focus: 'Kepatuhan pajak, UU PT, UU Cipta Kerja, OJK/BI, serta deteksi indikasi NOCLAR.' },
      { code: 'SA 260', title: 'Komunikasi dengan TCWG', focus: 'Komunikasi terstruktur dengan Dewan Komisaris / Komite Audit pada tahap planning (C8) & completion.' },
      { code: 'SA 265', title: 'Pengomunikasian Defisiensi Pengendalian Internal', focus: 'Pencatatan Significant Deficiencies & penyusunan Management Letter.' },
    ],
  },
  {
    group: 'Seri 300–400 · Penilaian Risiko & Respons',
    items: [
      { code: 'SA 300', title: 'Perencanaan Suatu Audit atas LK', focus: 'Strategi audit, Audit Planning Memorandum (C11), jadwal fieldwork, dan PBC list.' },
      { code: 'SA 315 (Rev. 2021)', title: 'Identifikasi & Penilaian Risiko Salah Saji Material', focus: 'Pemahaman entitas, COSO, Walkthrough, ITGC/ITAC (D1.A80), dan penilaian terpisah IR (spectrum of IR) & CR (C7).' },
      { code: 'SA 320', title: 'Materialitas dalam Perencanaan & Pelaksanaan', focus: 'Overall Materiality (OM), Performance Materiality (PM 50–75%), dan revisi materialitas akhir (E1).' },
      { code: 'SA 330', title: 'Respons Auditor terhadap Risiko yang Telah Dinilai', focus: 'Desain & eksekusi TOC (D1.A10–A70) serta Substantive Procedures (SAP + TOD) sesuai risiko tiap asersi.' },
      { code: 'SA 402', title: 'Entitas yang Menggunakan Organisasi Jasa', focus: 'Evaluasi laporan SOC 1 Type 2 (ISAE 3402) jika klien memakai vendor payroll atau cloud ERP.' },
      { code: 'SA 450', title: 'Pengevaluasian atas Kesalahan Penyajian', focus: 'Akumulasi seluruh salah saji di atas Clearly Trivial ke dalam SAD/SUM (D15.B) dan evaluasi dampak agregat ke OM.' },
    ],
  },
  {
    group: 'Seri 500 · Bukti Audit',
    items: [
      { code: 'SA 500', title: 'Bukti Audit', focus: 'Kecukupan (kuantitas) & ketepatan (relevansi + keandalan), pengujian IPE, dan evaluasi Pakar Manajemen (D11).' },
      { code: 'SA 501', title: 'Bukti Audit — Unsur Pilihan', focus: 'Observasi Stock Opname Persediaan (D1.G), Konfirmasi Hukum / Litigasi (D12), dan informasi segmen.' },
      { code: 'SA 505', title: 'Konfirmasi Eksternal', focus: 'Kontrol penuh auditor atas konfirmasi Bank, Piutang, Utang, Pinjaman; prosedur alternatif wajib bagi non-response.' },
      { code: 'SA 510', title: 'Perikatan Audit Tahun Pertama — Saldo Awal', focus: 'Komunikasi auditor pendahulu (B12.A) & pengujian Opening Balances (D1.C).' },
      { code: 'SA 520', title: 'Prosedur Analitis', focus: 'Ekspektasi independen, threshold investigasi, wajib pada tahap planning (C7) & final review (E2).' },
      { code: 'SA 530', title: 'Sampling Audit', focus: 'Sampling statistik (MUS/Attribute) & non-statistik, stratifikasi, sampling risk, dan proyeksi salah saji (D1.B).' },
      { code: 'SA 540 (Rev. 2021)', title: 'Audit atas Estimasi Akuntansi', focus: 'Uji metode, asumsi, data & retrospective review atas CKPN, depresiasi, imbalan kerja, nilai wajar, provisi (D3).' },
      { code: 'SA 550', title: 'Pihak Berelasi (Related Parties)', focus: 'Identifikasi pihak berelasi, search undisclosed RP, rekonsiliasi intercompany, & pengungkapan PSAK 224 (D7).' },
      { code: 'SA 560', title: 'Peristiwa Kemudian (Subsequent Events)', focus: 'Reviu pasca 31 Des s.d. tanggal LAI: Adjusting (Tipe I) vs Non-Adjusting (Tipe II) (D13).' },
      { code: 'SA 570', title: 'Kelangsungan Usaha (Going Concern)', focus: 'Evaluasi arus kas 12 bulan, Letter of Support, & paragraf MURGC di LAI bila ada ketidakpastian material (D8).' },
      { code: 'SA 580', title: 'Representasi Tertulis (MRL)', focus: 'Surat Representasi bertanda tangan Direksi bertanggal sedekat mungkin dan tidak setelah tanggal LAI (umumnya sama dengan tanggal LAI — D9).' },
    ],
  },
  {
    group: 'Seri 600–700 · Pihak Lain & Pelaporan Opini',
    items: [
      { code: 'SA 600', title: 'Audit Laporan Keuangan Grup', focus: 'Group Audit Instructions ke auditor komponen (D2.B) dan pengujian jurnal eliminasi konsolidasi (D2.C–D2.D).' },
      { code: 'SA 610', title: 'Penggunaan Pekerjaan Auditor Internal', focus: 'Evaluasi objektivitas & kompetensi SPI sebelum memanfaatkan pekerjaan atau direct assistance.' },
      { code: 'SA 620', title: 'Penggunaan Pekerjaan Pakar Auditor', focus: 'Prosedur saat KAP menunjuk pakar independen (aktuaris/KJPP/IT specialist) (D10).' },
      { code: 'SA 700', title: 'Perumusan Suatu Opini & Pelaporan atas LK', focus: 'Struktur LAI modern: Opini di paling atas, Basis Opini, KAM, Tanggung Jawab Manajemen & Auditor (E8).' },
      { code: 'SA 701', title: 'Pengomunikasian Hal Audit Utama (KAM)', focus: 'Wajib bagi emiten; uraian area paling signifikan & respons audit (bukan pengganti opini modifikasian).' },
      { code: 'SA 705', title: 'Modifikasi terhadap Opini', focus: 'Matriks WDP (Qualified), Tidak Wajar (Adverse), dan Tidak Menyatakan Pendapat (Disclaimer).' },
      { code: 'SA 706', title: 'Paragraf Penekanan Suatu Hal (EoM) & Hal Lain (OM)', focus: 'EoM untuk hal penting yang sudah diungkap di LK; OM untuk hal di luar LK terkait audit.' },
      { code: 'SA 710', title: 'Informasi Komparatif', focus: 'Verifikasi kesesuaian angka komparatif PY & penanganan penyajian kembali (restatement).' },
      { code: 'SA 720', title: 'Tanggung Jawab Auditor atas Informasi Lain', focus: 'Membaca Annual Report klien agar konsisten dengan Laporan Keuangan Auditan.' },
    ],
  },
];

export const SAK_PORTAL_PILLARS = [
  { code: 'KSPKI', name: 'Kerangka Standar Pelaporan Keuangan Indonesia', desc: 'Arsitektur 4 pilar standar pelaporan keuangan di Indonesia.' },
  { code: 'SAK Indonesia', name: '41 PSAK Efektif · 20 ISAK · 12 PPSAK · 8 SAK Belum Efektif', desc: 'Berlaku bagi entitas dengan akuntabilitas publik (emiten, bank, asuransi, BUMN, korporasi besar).' },
  { code: 'SAK EP', name: 'SAK Entitas Privat (Efektif 1 Jan 2025, menggantikan SAK ETAP)', desc: 'Mengadopsi IFRS for SMEs untuk entitas tanpa akuntabilitas publik signifikan.' },
  { code: 'SAK EMKM', name: 'SAK Entitas Mikro, Kecil, dan Menengah', desc: 'Standar sederhana berbasis biaya historis untuk UMKM.' },
  { code: 'SAK Syariah', name: 'Kerangka Dasar, PSAK & ISAK Syariah (Seri 4xx)', desc: 'Standar transaksi syariah (Murabahah, Mudharabah, Musyarakah, Ijarah, Zakat, Wakaf).' },
  { code: 'SPK / PSPK', name: 'Standar Pengungkapan Keberlanjutan (ESG / ISSB)', desc: 'Standar baru pengungkapan keberlanjutan & iklim (PSPK 1 & PSPK 2) selaras IFRS S1/S2.' },
];

export const PSAK_KEY_AUDIT = [
  { psak: 'PSAK 103', old: 'PSAK 22', ifrs: 'IFRS 3', title: 'Kombinasi Bisnis', auditFocus: 'Uji Purchase Price Allocation (PPA), nilai wajar aset akuisisi, dan perhitungan Goodwill.' },
  { psak: 'PSAK 107', old: 'PSAK 60', ifrs: 'IFRS 7', title: 'Instrumen Keuangan: Pengungkapan', auditFocus: 'Tabel analisis risiko kredit, risiko likuiditas (maturity schedule utang), risiko pasar, & undrawn facilities.' },
  { psak: 'PSAK 109', old: 'PSAK 71', ifrs: 'IFRS 9', title: 'Instrumen Keuangan', auditFocus: 'Model Expected Credit Loss (ECL / CKPN) pada piutang, klasifikasi AC/FVOCI/FVTPL, & EIR biaya provisi pinjaman.' },
  { psak: 'PSAK 110', old: 'PSAK 65', ifrs: 'IFRS 10', title: 'Laporan Keuangan Konsolidasi', auditFocus: 'Uji kriteria pengendalian (control), eliminasi saldo/transaksi intercompany, dan NCI.' },
  { psak: 'PSAK 113', old: 'PSAK 68', ifrs: 'IFRS 13', title: 'Pengukuran Nilai Wajar', auditFocus: 'Hierarki Fair Value Level 1, 2, dan 3 (waspada subjektivitas tinggi pada Level 3!).' },
  { psak: 'PSAK 115', old: 'PSAK 72', ifrs: 'IFRS 15', title: 'Pendapatan dari Kontrak dengan Pelanggan', auditFocus: '5-Step Model, Point in Time vs Over Time, Principal vs Agent, Variable Consideration, & Cutoff.' },
  { psak: 'PSAK 116', old: 'PSAK 73', ifrs: 'IFRS 16', title: 'Sewa', auditFocus: 'Identifikasi kontrak sewa >12 bulan, perhitungan ROU Asset & Lease Liability, diskon IBR, & penyusutan ROU.' },
  { psak: 'PSAK 117', old: 'PSAK 74', ifrs: 'IFRS 17', title: 'Kontrak Asuransi', auditFocus: 'Pengukuran liabilitas kontrak asuransi (GMM/PAA/VFA) & Contractual Service Margin (CSM).' },
  { psak: 'PSAK 201', old: 'PSAK 1', ifrs: 'IAS 1', title: 'Penyajian Laporan Keuangan', auditFocus: '5 komponen LK, Going Concern, dan aturan ketat klasifikasi Utang Lancar jika Covenant Breach tanpa Waiver per 31 Des (Par. 74–75).' },
  { psak: 'PSAK 202', old: 'PSAK 14', ifrs: 'IAS 2', title: 'Persediaan', auditFocus: 'Stock opname, metode FIFO/Weighted Average (LIFO dilarang!), & uji LCNRV (Lower of Cost & NRV).' },
  { psak: 'PSAK 207', old: 'PSAK 2', ifrs: 'IAS 7', title: 'Laporan Arus Kas', auditFocus: 'Definisi Setara Kas (deposito ≤3 bln sejak penempatan), transaksi non-kas (ROU sewa), & Net Debt Reconciliation.' },
  { psak: 'PSAK 208', old: 'PSAK 25', ifrs: 'IAS 8', title: 'Kebijakan Akuntansi, Perubahan Estimasi Akuntansi, dan Kesalahan', auditFocus: 'Kebijakan/Kesalahan = Retrospektif (Restatement); Perubahan Estimasi (umur aset) = Prospektif.' },
  { psak: 'PSAK 210', old: 'PSAK 8', ifrs: 'IAS 10', title: 'Peristiwa Setelah Periode Laporan', auditFocus: 'Adjusting Events (kondisi sudah ada per 31 Des → AJE) vs Non-Adjusting Events (kondisi baru → CALK).' },
  { psak: 'PSAK 212', old: 'PSAK 46', ifrs: 'IAS 12', title: 'Pajak Penghasilan', auditFocus: 'Rekonsiliasi fiskal, PPh Badan Kini 22%, Pajak Tangguhan (DTA/DTL), recoverability DTA rugi fiskal, & ETR Recon.' },
  { psak: 'PSAK 216', old: 'PSAK 16', ifrs: 'IAS 16', title: 'Aset Tetap', auditFocus: 'Capex vs OpEx, BAST ready-for-use, CIP, rekalkulasi penyusutan, disposal, & interaksi hak tanah (ISAK 336).' },
  { psak: 'PSAK 219', old: 'PSAK 24', ifrs: 'IAS 19', title: 'Imbalan Kerja', auditFocus: 'Laporan Aktuaris (UU Cipta Kerja/PP 35/2021), uji Census Data, diskon IBPA, & pemisahan P&L vs OCI.' },
  { psak: 'PSAK 221', old: 'PSAK 10', ifrs: 'IAS 21', title: 'Pengaruh Perubahan Kurs Valuta Asing', auditFocus: 'Pos moneter valas (Kas/AR/AP/Loan) wajib ditranslasi dengan Kurs Tengah BI 31 Des → selisih kurs ke Laba Rugi.' },
  { psak: 'PSAK 223', old: 'PSAK 26', ifrs: 'IAS 23', title: 'Biaya Pinjaman', auditFocus: 'Kapitalisasi beban bunga hanya untuk Qualifying Asset (CIP jangka panjang) selama konstruksi aktif.' },
  { psak: 'PSAK 224', old: 'PSAK 7', ifrs: 'IAS 24', title: 'Pengungkapan Pihak-pihak Berelasi', auditFocus: 'Daftar pihak berelasi, rekonsiliasi intercompany, syarat arm\'s length, dan kompensasi Manajemen Kunci (KMP).' },
  { psak: 'PSAK 232', old: 'PSAK 50', ifrs: 'IAS 32', title: 'Instrumen Keuangan: Penyajian', auditFocus: 'Pembedaan Liabilitas vs Ekuitas (misal uang muka setoran modal) dan syarat saling hapus (offsetting).' },
  { psak: 'PSAK 236', old: 'PSAK 48', ifrs: 'IAS 36', title: 'Penurunan Nilai Aset', auditFocus: 'Uji indikator impairment aset tetap/mesin idle & uji tahunan wajib Goodwill (Carrying Amount vs Recoverable Amount).' },
  { psak: 'PSAK 237', old: 'PSAK 57', ifrs: 'IAS 37', title: 'Provisi, Liabilitas Kontinjensi, dan Aset Kontinjensi', auditFocus: 'Probable (>50%) + andal = Akui Provisi; Possible = Ungkapkan Liabilitas Kontinjensi; Remote = Abaikan.' },
  { psak: 'PSAK 238', old: 'PSAK 19', ifrs: 'IAS 38', title: 'Aset Takberwujud', auditFocus: 'Biaya Riset = Beban langsung; Pengembangan = Kapitalisasi hanya jika penuhi 6 kriteria; amortisasi vs impairment.' },
  { psak: 'PSAK 240', old: 'PSAK 13', ifrs: 'IAS 40', title: 'Properti Investasi', auditFocus: 'Pembedaan Properti Investasi vs Aset Tetap (ISAK 331), uji model Biaya vs Nilai Wajar (KJPP).' },
  { psak: 'PSAK 338', old: 'PSAK 38', ifrs: 'Lokal ID', title: 'Kombinasi Bisnis Entitas Sepengendali', auditFocus: 'Metode penyatuan kepemilikan (pooling of interests); selisih dicatat di Tambahan Modal Disetor (APIC), bukan Goodwill.' },
];

export const SAK_UPCOMING_AND_ISAK = {
  upcoming: [
    { code: 'PSAK 118', title: 'Penyajian dan Pengungkapan dalam Laporan Keuangan (adopsi IFRS 18, akan menggantikan PSAK 201!)' },
    { code: 'PSAK 119', title: 'Entitas Anak Tanpa Akuntabilitas Publik: Pengungkapan (adopsi IFRS 19)' },
    { code: 'PSAK 120', title: 'Aset Regulatori dan Liabilitas Regulatori' },
    { code: 'Amendemen PSAK 107/118/201/208/236/237', title: 'Pengungkapan tentang Ketidakpastian dalam Laporan Keuangan' },
    { code: 'Amendemen ISAK 335', title: 'Penyajian Laporan Keuangan Entitas Berorientasi Nonlaba' },
    { code: 'Amendemen PSAK 221 & PSAK 228', title: 'Penjabaran Hiperinflasi & Opsi Nilai Wajar Entitas Asosiasi/Ventura Bersama' },
  ],
  keyIsak: [
    { code: 'ISAK 122', title: 'Transaksi Valuta Asing dan Imbalan di Muka (uang muka valas dicatat pada kurs tanggal transaksi, tidak direvaluasi!)' },
    { code: 'ISAK 123', title: 'Ketidakpastian dalam Perlakuan Pajak Penghasilan (evaluasi sengketa/eksposur pajak DJP)' },
    { code: 'ISAK 331', title: 'Interpretasi Atas Ruang Lingkup PSAK 240: Properti Investasi' },
    { code: 'ISAK 332', title: 'Definisi dan Hierarki Standar Akuntansi Keuangan' },
    { code: 'ISAK 336', title: 'Interaksi Ketentuan Hak atas Tanah (HGB/HGU/HP) dalam PSAK 216 Aset Tetap dan PSAK 116 Sewa' },
  ],
};

// Bridge Langsung ke 2 Kitab Akuntansi User: Kieso Intermediate Accounting IFRS 4th Ed. (2020) & Weygandt Financial Accounting 10th Ed. (2017)
export const KIESO_ACCOUNTING_BRIDGE = [
  {
    topic: 'Siklus Akuntansi, Adjusting Entries & Error Corrections',
    kiesoIfrs: 'Ch. 3 (Accounting Info System) & Ch. 22 (Accounting Changes & Error Analysis)',
    weygandt: 'Ch. 3 (Adjusting the Accounts) & Ch. 4 (Completing the Accounting Cycle)',
    psak: 'PSAK 208 (IAS 8)',
    kkp: 'D15.B / D15.C',
    formula: 'Accruals (Beban/Pendapatan sudah terjadi, kas belum) vs Deferrals (Kas duluan, pengakuan bertahap). Kesalahan periode lalu = Retrospektif (Restatement Saldo Laba Awal); Perubahan estimasi = Prospektif!',
  },
  {
    topic: 'Kas, Kontrol Internal, Fraud & Rekonsiliasi Bank',
    kiesoIfrs: 'Ch. 7 (Cash and Receivables — Sec. 1)',
    weygandt: 'Ch. 7 (Fraud, Internal Control, and Cash)',
    psak: 'PSAK 207 (IAS 7)',
    kkp: 'D1.D',
    formula: 'Balance per Bank + Deposit in Transit − Outstanding Checks ± Bank Errors = Adjusted Cash = Balance per Book + Jasa Giro/Tagihan − Biaya Admin/Cek Kosong ± Book Errors.',
  },
  {
    topic: 'Piutang Usaha, Impairment & Expected Credit Loss (ECL)',
    kiesoIfrs: 'Ch. 7 (Cash and Receivables — Sec. 2–3, IFRS 9 ECL)',
    weygandt: 'Ch. 8 (Accounting for Receivables)',
    psak: 'PSAK 109 (IFRS 9)',
    kkp: 'D1.E',
    formula: 'Simplified Approach (Piutang Usaha): Provision Matrix berdasarkan Aging + Historical Loss Rate + Forward-Looking Macro Factor. Dr. Beban Kerugian Penurunan Nilai / Cr. CKPN (Kontra Aset).',
  },
  {
    topic: 'Persediaan, Cost Flow & LCNRV Valuation',
    kiesoIfrs: 'Ch. 8–9 (Valuation of Inventories: Cost-Basis & LCNRV)',
    weygandt: 'Ch. 5–6 (Merchandising & Inventories)',
    psak: 'PSAK 202 (IAS 2)',
    kkp: 'D1.G',
    formula: 'IFRS/PSAK hanya izinkan Specific ID, FIFO, & Weighted Average (LIFO DILARANG!). NRV = Estimasi Harga Jual − Biaya Penyelesaian − Biaya Penjualan. Jika Cost > NRV → wajib Write-Down!',
  },
  {
    topic: 'Aset Tetap, Penyusutan, Revaluasi & Impairment',
    kiesoIfrs: 'Ch. 10 (Acquisition & Disposition of PPE) & Ch. 11 (Depreciation, Impairments & Depletion)',
    weygandt: 'Ch. 9 (Plant Assets, Natural Resources & Intangible Assets)',
    psak: 'PSAK 216 & 236 (IAS 16/36)',
    kkp: 'D1.J',
    formula: 'Kapitalisasi hanya jika menambah manfaat ekonomis masa depan/umur aset. Impairment Loss terjadi jika Carrying Amount > Recoverable Amount = max(Fair Value less Costs of Disposal, Value in Use).',
  },
  {
    topic: 'Aset Takberwujud (R&D, Software & Goodwill)',
    kiesoIfrs: 'Ch. 12 (Intangible Assets — IAS 38)',
    weygandt: 'Ch. 9 (Intangible Assets)',
    psak: 'PSAK 238 & 103 (IAS 38/IFRS 3)',
    kkp: 'D1.J / D1.K',
    formula: 'Research Phase = BEBAN LANGSUNG! Development Phase = Kapitalisasi hanya jika penuhi 6 kriteria kelayakan teknis & komersial. Goodwill TIDAK diamortisasi, wajib uji Impairment tahunan!',
  },
  {
    topic: 'Liabilitas Lancar, Provisi & Kontinjensi',
    kiesoIfrs: 'Ch. 13 (Current Liabilities, Provisions & Contingencies — IAS 37)',
    weygandt: 'Ch. 10 (Liabilities — Current)',
    psak: 'PSAK 237 (IAS 37)',
    kkp: 'D1.N / D1.P / D12',
    formula: 'Kewajiban kini + Probable (>50% arus keluar) + Estimasi Andal → AKUI PROVISI di Neraca. Jika Possible → Ungkapkan Kontinjensi di CALK. Jika Remote → Abaikan.',
  },
  {
    topic: 'Pinjaman Bank, Obligasi & Effective-Interest Method (EIR)',
    kiesoIfrs: 'Ch. 14 (Non-Current Liabilities — Effective-Interest Amortization)',
    weygandt: 'Ch. 10 (Long-Term Liabilities & Bonds)',
    psak: 'PSAK 109 & 201 Par. 74–75',
    kkp: 'D1.Q',
    formula: 'Beban Bunga Efektif = Carrying Amount Awal × EIR. Selisih antara Beban Bunga Efektif & Bunga Kas (Nominal) diamortisasi ke Biaya Provisi/Diskonto. Covenant Breach tanpa Waiver per 31 Des → Lancar!',
  },
  {
    topic: 'Pendapatan Kontrak (5-Step Model IFRS 15 / PSAK 115)',
    kiesoIfrs: 'Ch. 18 (Revenue Recognition — IFRS 15)',
    weygandt: 'Ch. 5 (Sales Revenue & Returns)',
    psak: 'PSAK 115 (IFRS 15)',
    kkp: 'D1.W',
    formula: '1) Identifikasi Kontrak → 2) Identifikasi Performance Obligations → 3) Tentukan Harga Transaksi → 4) Alokasikan Harga → 5) Akui saat Kendali berpindah (Point in Time vs Over Time).',
  },
  {
    topic: 'Pajak Penghasilan & Pajak Tangguhan (DTA / DTL)',
    kiesoIfrs: 'Ch. 19 (Accounting for Income Taxes — IAS 12)',
    weygandt: 'Ch. 11 (Corporate Income Taxes)',
    psak: 'PSAK 212 (IAS 12)',
    kkp: 'D1.U',
    formula: 'Beda Tetap (hibah/natura/sanksi pajak) → TIDAK bikin Pajak Tangguhan (hanya ubah ETR). Beda Temporer (CKPN, Penyusutan, PSAK 219) × 22% → DTA/DTL! DTA diakui hanya jika probable ada laba fiskal masa depan.',
  },
  {
    topic: 'Imbalan Kerja & Aktuaria (PSAK 219 / IAS 19)',
    kiesoIfrs: 'Ch. 20 (Accounting for Pensions & Postretirement Benefits — IAS 19)',
    weygandt: 'Ch. 10 (Employee Benefits)',
    psak: 'PSAK 219 (IAS 19)',
    kkp: 'D1.S',
    formula: 'Current Service Cost + Past Service Cost + Net Interest = Laba Rugi (P&L). Remeasurement (Actuarial Gain/Loss dari ubah asumsi diskon/gaji) = OCI (TIDAK pernah di-recycle ke Laba Rugi!).',
  },
  {
    topic: 'Akuntansi Sewa: ROU Asset & Lease Liability (PSAK 116)',
    kiesoIfrs: 'Ch. 21 (Accounting for Leases — IFRS 16)',
    weygandt: 'Ch. 10 (Lease Liabilities)',
    psak: 'PSAK 116 (IFRS 16)',
    kkp: 'D1.J / D1.Q',
    formula: 'Lessee mengakui ROU Asset & Lease Liability = PV pembayaran sewa didiskonto IBR. Beban periode berjalan = Penyusutan ROU (garis lurus) + Beban Bunga Lease (front-loaded!), BUKAN lagi Beban Sewa!',
  },
  {
    topic: 'Laporan Arus Kas (Direct vs Indirect) & Analisis Rasio',
    kiesoIfrs: 'Ch. 23 (Statement of Cash Flows — IAS 7) & Ch. 24 (Presentation & Disclosure)',
    weygandt: 'Ch. 12 (Statement of Cash Flows) & Ch. 13 (Financial Analysis)',
    psak: 'PSAK 207 & 201',
    kkp: 'D15.D / E2',
    formula: 'Metode Tidak Langsung: Laba Bersih + Non-Cash (Depresiasi/Amortisasi/CKPN) − Kenaikan Aset Lancar (AR/Inv) + Kenaikan Liabilitas Lancar (AP/Akrual) = Operating Cash Flow (OCF).',
  },
];

// Kamus Tambahan Standar Khusus (SA 800-an, SPR, SJT, SPA, ISSA, PSAK Industri, & Peraturan Pajak Indonesia)
const EXTRA_STANDARDS = [
  { code: 'SA 800', group: 'Standar Audit Khusus (IAPI)', title: 'Pertimbangan Khusus — Audit atas LK yang Disusun Sesuai Kerangka Bertujuan Khusus', focus: 'Digunakan untuk audit LK berbasis kas, basis pajak, atau ketentuan kontrak/regulator tertentu.' },
  { code: 'SA 805', group: 'Standar Audit Khusus (IAPI)', title: 'Pertimbangan Khusus — Audit atas LK Tunggal & Unsur/Akun/Pos Tertentu', focus: 'Audit atas 1 akun/unsur spesifik saja (misal Audit Piutang, Audit Royalti, atau Audit Penjualan gerai).' },
  { code: 'SA 810', group: 'Standar Audit Khusus (IAPI)', title: 'Perikatan untuk Melaporkan Ikhtisar Laporan Keuangan', focus: 'Pelaporan atas Laporan Keuangan ringkasan yang diturunkan dari LK auditan penuh.' },
  { code: 'SPR 2400', group: 'Standar Perikatan Reviu (ISRE 2400)', title: 'Perikatan untuk Reviu atas Laporan Keuangan Historis', focus: 'Memberikan Limited Assurance (kesimpulan negatif) berbasis Inquiry & Prosedur Analitis (tanpa konfirmasi/opname kecuali ada red flag).' },
  { code: 'SPR 2410', group: 'Standar Perikatan Reviu (ISRE 2410)', title: 'Reviu atas Informasi Keuangan Interim oleh Auditor Independen Entitas', focus: 'Reviu LK kuartalan/semesteran emiten OJK oleh KAP yang juga mengaudit LK tahunannya.' },
  { code: 'SJT 4400', group: 'Standar Jasa Terkait (ISRS 4400)', title: 'Perikatan Prosedur yang Disepakati (Agreed-Upon Procedures / AUP)', focus: 'Non-Assurance! Auditor TIDAK memberi opini, hanya melaporkan Temuan Faktual atas prosedur yang disepakati (IPO, KPPK, Covenant, Royalti).' },
  { code: 'SJT 4410', group: 'Standar Jasa Terkait (ISRS 4410)', title: 'Perikatan Kompilasi (Accounting & Compilation Services)', focus: 'Non-Assurance! Membantu manajemen menyusun LK sesuai SAK tanpa memverifikasi bukti (dilarang bagi Emiten/PIE yang diaudit KAP sama).' },
  { code: 'SPA 3000', group: 'Standar Perikatan Asurans (ISAE 3000)', title: 'Perikatan Asurans Selain Audit atau Reviu atas Informasi Keuangan Historis', focus: 'Payung standar untuk asurans kepatuhan (KPPK/OJK), kontrol internal, dan laporan non-keuangan.' },
  { code: 'SPA 3402', group: 'Standar Perikatan Asurans (ISAE 3402)', title: 'Laporan Asurans atas Pengendalian pada Organisasi Jasa (SOC 1)', focus: 'Evaluasi desain (Type 1) dan efektivitas operasi ≥6 bulan (Type 2) kontrol IT/payroll vendor cloud/bank kustodian.' },
  { code: 'ISSA 5000', group: 'Standar Asurans Keberlanjutan (IAASB)', title: 'General Requirements for Sustainability Assurance Engagements (ESG)', focus: 'Standar global asurans atas Laporan Keberlanjutan / Emisi GHG (selaras PSPK 1 & PSPK 2 IAI).' },
  { code: 'SPM 1', group: 'Manajemen Mutu KAP (ISQM 1)', title: 'Sistem Manajemen Mutu KAP', focus: 'Wajib diterapkan KAP untuk mengelola mutu perikatan, deklarasi independensi (B4/B9), konsultasi teknis, dan arsip KKP.' },
  { code: 'SPM 2', group: 'Manajemen Mutu KAP (ISQM 2)', title: 'Penelaahan Mutu Perikatan (EQCR)', focus: 'Review objektif oleh Engagement Quality Reviewer independen sebelum Partner menandatangani LAI emiten/risiko tinggi (E4).' },
  { code: 'KEPAP', group: 'Kode Etik Profesi (IESBA / IAPI)', title: 'Kode Etik Profesi Akuntan Publik', focus: '5 Prinsip Etika (Integritas, Objektivitas, Kompetensi, Kerahasiaan, Perilaku Profesional) & 5 Ancaman Independensi.' },
  { code: 'PSAK 106', group: 'SAK Online IAI (ex PSAK 64 / IFRS 6)', title: 'Eksplorasi dan Evaluasi Sumber Daya Mineral', focus: 'Pengakuan, kapitalisasi, dan uji penurunan nilai biaya eksplorasi & evaluasi pada perusahaan pertambangan.' },
  { code: 'PSAK 228', group: 'SAK Online IAI (ex PSAK 15 / IAS 28)', title: 'Investasi pada Entitas Asosiasi dan Ventura Bersama', focus: 'Metode Ekuitas untuk kepemilikan 20%–50% (pengaruh signifikan); dividen diterima mengurangi nilai investasi, bukan pendapatan!' },
  { code: 'PSAK 241', group: 'SAK Online IAI (ex PSAK 69 / IAS 41)', title: 'Agrikultur (Aset Biologis)', focus: 'Pengukuran Aset Biologis (misal Tandan Buah Segar di pohon) pada Nilai Wajar dikurangi Biaya untuk Menjual; berbeda dengan Bearer Plants (PSAK 216).' },
  { code: 'ISAK 120', group: 'Interpretasi SAK (ex ISAK 29 / IFRIC 20)', title: 'Biaya Pengupasan Lapisan Tanah dalam Tahap Produksi pada Tambang Terbuka', focus: 'Mengatur kapan biaya stripping (overburden removal) di tambang terbuka boleh dikapitalisasi sebagai Stripping Activity Asset.' },
  { code: 'PMK 172/2023', group: 'Peraturan Pajak Indonesia (Transfer Pricing)', title: 'Penerapan Prinsip Kewajaran dan Kelaziman Usaha (PKKU / ALP)', focus: 'Mencabut PMK 213/2016: mengatur ambang wajib Master File, Local File, CbCR, 5 metode TP OECD, Benefit Test, serta Secondary Adjustment (Deemed Dividend!).' },
  { code: 'PMK 169/2015', group: 'Peraturan Pajak Indonesia (Thin Capitalization)', title: 'Penentuan Besarnya Perbandingan antara Utang dan Modal (DER 4:1)', focus: 'Batas maksimal rasio Utang : Modal untuk pembebanan biaya bunga secara fiskal adalah 4:1; kelebihan bunga menjadi koreksi fiskal positif!' },
  { code: 'PMK 66/2023', group: 'Peraturan Pajak Indonesia (Natura / Kenikmatan)', title: 'Perlakuan Pajak Penghasilan atas Penggantian atau Imbalan dalam Bentuk Natura', focus: 'Mengatur fasilitas natura/kenikmatan karyawan mana yang boleh jadi biaya fiskal (deductible) dan mana yang jadi objek PPh 21 karyawan.' },
  { code: 'PMK 72/2023', group: 'Peraturan Pajak Indonesia (Penyusutan Fiskal)', title: 'Penyusutan Harta Berwujud dan/atau Amortisasi Harta Takberwujud', focus: 'Mengatur pengelompokan masa manfaat fiskal (Kelompok 1–4 & Bangunan 20 thn) serta opsi penyusutan bangunan permanen >20 thn sesuai umur komersial.' },
  { code: 'PMK 168/2023', group: 'Peraturan Pajak Indonesia (PPh 21 TER)', title: 'Petunjuk Pelaksanaan Pemotongan Pajak PPh Pasal 21 (Skema Tarif Efektif Rata-Rata)', focus: 'Pemotongan PPh 21 masa Jan–Nov menggunakan tabel TER (A/B/C), lalu dihitung ulang dengan tarif progresif Pasal 17 pada masa Desember!' },
  { code: 'PP 35/2021', group: 'Peraturan Ketenagakerjaan (UU Cipta Kerja)', title: 'PKWT, Alih Daya, Waktu Kerja, & Pemutusan Hubungan Kerja (Pesangon)', focus: 'Dasar hukum formula pesangon, UPMK, & Uang Kompensasi PKWT yang menjadi patokan minimum perhitungan aktuaris PSAK 219 (D1.S).' },
  { code: 'PP 9/2022', group: 'Peraturan Pajak Indonesia (Jasa Konstruksi)', title: 'Perubahan Tarif PPh Final Pasal 4(2) atas Penghasilan Jasa Konstruksi', focus: 'Tarif PPh Final Konstruksi: 1,75% (kecil), 2,65% (menengah/besar), 4% (tanpa SBU!), 3,5% (konsultansi bersertifikat).' },
  { code: 'UU HPP', group: 'UU No. 7 Tahun 2021 (Harmonisasi Peraturan Perpajakan)', title: 'Undang-Undang Harmonisasi Peraturan Perpajakan', focus: 'Menetapkan tarif PPh Badan 22%, tarif PPN 11% (naik bertahap), lapisan PPh OP 5%–35%, & pengaturan natura.' },
  { code: 'UU HKPD', group: 'UU No. 1 Tahun 2022 (Pajak Daerah)', title: 'Hubungan Keuangan antara Pemerintah Pusat dan Daerah (PB1 / PBJT)', focus: 'Dasar hukum Pajak Barang dan Jasa Tertentu (PBJT / PB1 Restoran & Hotel) tarif maksimal 10% — disetor ke Pemda, bukan PPN DJP!' },
  { code: 'COSO', group: 'Kerangka Pengendalian Internal Global', title: 'COSO Internal Control — Integrated Framework', focus: '5 Komponen Pengendalian Internal (Control Environment, Risk Assessment, Control Activities, Info & Comm, Monitoring) yang dinilai di SA 315.' },
  { code: 'SOX 404', group: 'Regulasi Emiten AS (PCAOB AS 2201)', title: 'Sarbanes-Oxley Act Section 404 — Internal Control over Financial Reporting (ICFR)', focus: 'Mewajibkan manajemen & auditor emiten AS menilai serta menerbitkan opini atas efektivitas Pengendalian Internal (ICFR / ITGC).' },
];

function buildStandardsLookup() {
  const map = {};
  const add = (key, entry) => {
    map[key.toUpperCase().replace(/\s+/g, ' ').trim()] = entry;
  };

  SA_GROUPS.forEach((g) => {
    g.items.forEach((item) => {
      const m = item.code.match(/^(SA\s+\d{3}|SPM\s+\d|KEPAP)/i);
      const baseCode = m ? m[1].toUpperCase() : item.code.toUpperCase();
      add(baseCode, {
        code: item.code,
        group: g.group,
        title: item.title,
        focus: item.focus,
        tab: 'sa',
      });
    });
  });

  PSAK_KEY_AUDIT.forEach((p) => {
    const entry = {
      code: p.psak,
      meta: `ex ${p.old} · ${p.ifrs}`,
      group: 'SAK Online IAI (PSAK 2024+)',
      title: p.title,
      focus: p.auditFocus,
      tab: 'sak',
    };
    add(p.psak, entry);
    if (p.ifrs && /^(IFRS|IAS)\s+\d+/i.test(p.ifrs)) {
      add(p.ifrs, entry);
    }
  });

  SAK_UPCOMING_AND_ISAK.upcoming.forEach((u) => {
    const m = u.code.match(/^(PSAK\s+\d{3})/i);
    if (m) {
      add(m[1], {
        code: u.code,
        group: 'SAK Belum Efektif (IAI)',
        title: u.title,
        focus: 'Standar baru IAI yang telah disahkan namun belum berlaku efektif penuh — pantau dampaknya untuk tahun mendatang.',
        tab: 'sak',
      });
    }
  });

  SAK_UPCOMING_AND_ISAK.keyIsak.forEach((k) => {
    add(k.code, {
      code: k.code,
      group: 'Interpretasi SAK (ISAK · IAI)',
      title: k.title.split('(')[0].trim(),
      focus: k.title,
      tab: 'sak',
    });
  });

  EXTRA_STANDARDS.forEach((e) => {
    add(e.code, {
      ...e,
      tab: /^(PSAK|ISAK)/i.test(e.code) ? 'sak' : 'sa',
    });
  });

  return map;
}

export const STANDARDS_LOOKUP = buildStandardsLookup();

// Ekstrak seluruh kode standar valid dari sebuah teks (misal "SA 210 · SA 220" atau "PSAK 201 Par. 74–75")
const STANDARD_REGEX =
  /\b(SA\s*\d{3}|PSAK\s*\d{3}|ISAK\s*\d{3}|SPR\s*\d{4}|SJT\s*\d{4}|SPA\s*\d{4}|ISSA\s*\d{4}|SPM\s*[12]|KEPAP|PMK\s*\d+\/\d{4}|PP\s*\d+\/\d{4}|UU\s*HPP|UU\s*HKPD|SOX\s*404|COSO|IFRS\s*\d+|IAS\s*\d+)\b/gi;

export function extractStandardsFromText(text) {
  if (!text || typeof text !== 'string') return [];
  const matches = text.match(STANDARD_REGEX);
  if (!matches) return [];
  const seen = new Set();
  const found = [];
  for (const raw of matches) {
    const norm = raw.toUpperCase().replace(/\s+/g, ' ').replace(/^(SA|PSAK|ISAK|SPR|SJT|SPA|ISSA|SPM|PMK|PP|IFRS|IAS)(\d)/, '$1 $2');
    if (seen.has(norm)) continue;
    const entry = STANDARDS_LOOKUP[norm];
    if (entry) {
      seen.add(norm);
      found.push(entry);
    }
  }
  return found.slice(0, 4);
}
