// 18 Field Playbooks Lengkap per Akun & Area Kritis KAP (Disusun Partner Audit & Dosen Audit)
// Selaras 100% dengan indeks KKP nyata user (D1.D s.d. D1.X, D6, D7, D8, D12, D13, D15.B)

export const ACCOUNT_CATEGORIES = [
  'Semua',
  'Aset Lancar',
  'Aset Tidak Lancar',
  'Liabilitas & Pinjaman',
  'Pajak, Ekuitas & Laba Rugi',
  'Area Kritis Signing Partner',
];

export const ACCOUNTS_PLAYBOOK = [
  {
    id: 'kas-bank',
    kkpIndex: 'D1.D',
    pbcFolder: 'Data PBC / B. Kas dan Setara Kas',
    auditorFolder: 'Data Auditor / 2. Cash Opname & 5. Confirmation',
    name: 'Kas dan Setara Kas',
    english: 'Cash & Cash Equivalents',
    category: 'Aset Lancar',
    riskLevel: 'Tinggi (Fraud / Kiting / Lapping)',
    assertions: ['Existence', 'Completeness', 'Rights & Obligations', 'Valuation (FX)', 'Presentation (Restricted Cash)'],
    standards: ['SA 505', 'SA 500', 'PSAK 207', 'PSAK 221', 'PSAK 201'],
    quickSteps: [
      'Tarik TB & GL seluruh kas kecil, kas besar, bank (IDR & Valas), serta deposito (cek definisi Setara Kas: jatuh tempo ≤ 3 bulan SEJAK PENEMPATAN, bukan sisa hari dari 31 Des!).',
      'Kirim Surat Konfirmasi Bank (SA 505) untuk 100% rekening bank (termasuk saldo Rp0 dan rekening yang ditutup tahun berjalan!) langsung oleh auditor.',
      'Kumpulkan Rekening Koran (R/K) Desember + Januari (cutoff) serta Rekonsiliasi Bank per 31 Des.',
      'Lakukan Cash Opname (per 31 Des atau roll-back jika pasca tanggal neraca) dengan Berita Acara bertanda tangan kasir, manajer keuangan, & auditor.',
      'Rehitung translasi saldo valas menggunakan Kurs Tengah BI hari kerja terakhir tahun buku.',
    ],
    deepProcedures: [
      {
        code: 'A',
        title: 'Cash Opname, Bon Gantung & Trace-Back / Roll-Back',
        detail:
          'Lakukan surprise/year-end count selalu di hadapan kasir (jangan sentuh uang sendiri). Pisahkan uang fisik, cek belum disetor, dan bon gantung (IOU / unreplenished vouchers). Jika opname pasca 31 Des (misal 5 Jan), lakukan Trace-Back: Saldo Fisik 5 Jan − Penerimaan 1–5 Jan + Pengeluaran 1–5 Jan = Saldo 31 Des, lalu vouching mutasi intervening. Bon gantung biaya Des → usulkan AJE ke Beban!',
      },
      {
        code: 'B',
        title: 'Bank Reconciliation Testing (D1.D40)',
        detail:
          'Re-footing rekonsiliasi klien; cocokkan Balance per Bank ke R/K Desember DAN Balasan Konfirmasi Bank; cocokkan Balance per Book ke TB/GL. Uji Deposit in Transit (DIT) cair di R/K Januari H+1 s.d. H+3 (jika tak kunjung cair → red flag window dressing!). Uji Outstanding Checks cair di Januari & cek stale checks > 6 bulan. Pastikan biaya admin bank & jasa giro Des sudah dijurnal.',
      },
      {
        code: 'C',
        title: 'Bank Confirmation Control (SA 505 — D1.D50)',
        detail:
          'Format standar IAPI mencakup: saldo rekening, deposito, fasilitas kredit/pinjaman, agunan, L/C, bank garansi, dan authorized signatories. Alamat bank diverifikasi independen; auditor mengirim & menerima balasan langsung. Jika non-response > 10 hari: second request + live-viewing portal e-banking bersama klien + R/K asli bank.',
      },
      {
        code: 'D',
        title: 'Cutoff & Interbank Transfer Schedule (Kiting Test)',
        detail:
          'Buat jadwal seluruh transfer antar rekening bank (termasuk antar entitas grup) 5 hari sebelum & 5 hari sesudah 31 Des. Catat 4 tanggal (keluar buku A, keluar R/K A, masuk buku B, masuk R/K B). Sisi keluar & masuk wajib di periode buku yang sama — jika masuk 31 Des tapi keluar baru dicatat 2 Jan → KITING!',
      },
      {
        code: 'E',
        title: 'Restricted Cash, Deposito & Overdraft',
        detail:
          'Cek konfirmasi bank & PK (D1.Q): deposito yang dijaminkan (pledged) atau rekening escrow/DSRA wajib direklasifikasi keluar dari Setara Kas ke "Kas yang Dibatasi Penggunaannya". Deposito 6–12 bulan ARO bukan Setara Kas → Investasi Jangka Pendek. Saldo bank minus (Overdraft/Cerukan) → reklasifikasi ke Pinjaman Bank Jangka Pendek!',
      },
      {
        code: 'F',
        title: 'Translasi Valuta Asing (PSAK 221)',
        detail:
          'Rehitung seluruh kas/bank/deposito valas (USD/SGD/EUR) dengan Kurs Tengah Bank Indonesia tanggal pelaporan; selisih kurs diakui di Laba/Rugi.',
      },
    ],
    redFlags: [
      'PDF Rekening Koran Editan (font beda, running balance tidak cocok) → wajib verifikasi via Konfirmasi Bank & live e-banking!',
      'Kiting / Window Dressing: menahan cek bayar vendor di laci atau membiarkan buku kas masuk tetap terbuka sampai 5 Jan.',
      'Lapping / Bon Gantung Fiktif: kasir menutupi pencurian kas kecil dengan bon dinas berbulan-bulan tak dipertanggungjawabkan.',
      'Rekening Pribadi Direksi dipakai menampung penjualan perusahaan (risiko pajak & completeness).',
    ],
    reviewNotes: [
      'Hanya cocokkan rekonsiliasi ke PDF R/K klien, lupa cross-ref ke balasan Konfirmasi Bank.',
      'Deposito 12 bulan ARO masih dimasukkan ke Setara Kas (padahal PSAK 207 melihat jatuh tempo sejak penempatan ≤ 3 bln).',
      'Cash opname tanggal 4 Jan tanpa tabel roll-back & vouching mutasi 1–4 Jan.',
      'Cerukan bank (saldo minus) di-netto dengan saldo bank positif padahal tidak memenuhi syarat saling hapus PSAK 232.',
    ],
    ajeExamples: [
      {
        title: 'AJE-01 · Reklasifikasi Bon Gantung Kas Kecil (Biaya Des)',
        lines: [
          { side: 'Dr', account: 'Beban Transportasi & Perlengkapan Kantor', amount: '16.700.000' },
          { side: 'Cr', account: 'Kas Kecil', amount: '16.700.000' },
        ],
      },
      {
        title: 'AJE-02 · Reklasifikasi Deposito Dijaminkan (Restricted Cash)',
        lines: [
          { side: 'Dr', account: 'Kas & Bank Dibatasi Penggunaannya (Aset Tidak Lancar)', amount: '2.000.000.000' },
          { side: 'Cr', account: 'Kas dan Setara Kas — Deposito Bank X', amount: '2.000.000.000' },
        ],
      },
    ],
  },
  {
    id: 'piutang',
    kkpIndex: 'D1.E',
    pbcFolder: 'Data PBC / C. Piutang Usaha dan Lain-lain',
    auditorFolder: 'Data Auditor / 5. Confirmation',
    name: 'Piutang Usaha & Piutang Lainnya',
    english: 'Accounts Receivable & ECL (PSAK 109)',
    category: 'Aset Lancar',
    riskLevel: 'Tinggi (Valuation ECL & Fictitious AR)',
    assertions: ['Existence', 'Valuation & Allocation (ECL)', 'Rights & Obligations', 'Cutoff', 'Presentation (Related Party)'],
    standards: ['SA 505', 'SA 540', 'PSAK 109', 'PSAK 224', 'PSAK 221'],
    quickSteps: [
      'Minta AR Aging Schedule per 31 Des (0–30, 31–60, 61–90, 91–120, >120 hari) dan tie-out 100% ke TB/GL.',
      'Pisahkan Pihak Ketiga vs Pihak Berelasi (PSAK 224) & filter saldo minus (credit balance → reklasifikasi ke Uang Muka Pelanggan!).',
      'Tentukan sampel (Key Items 100% + Sampling) & kirim Konfirmasi Positif (SA 505) dengan kontrol penuh auditor.',
      'Tarik data Subsequent Cash Receipts (pelunasan Jan–Mar di R/K Bank) untuk uji Existence & prosedur alternatif non-response.',
      'Minta kertas kerja CKPN / ECL (PSAK 109) + data write-off historis 3 tahun untuk uji kecukupan cadangan.',
    ],
    deepProcedures: [
      {
        code: 'A',
        title: 'Aging Schedule Accuracy & Credit Balances (D1.E40)',
        detail:
          'Uji formula umur piutang (bandingkan invoice date/due date ke 31 Des pada 10–15 sampel faktur — ERP sering salah hitung aging). Identifikasi saldo kredit (kelebihan bayar / uang muka) untuk direklasifikasi ke Liabilitas Kontrak.',
      },
      {
        code: 'B',
        title: 'AR Confirmation & Alternative Procedures (SA 505 — D1.E50)',
        detail:
          'Stratifikasi: 100% item > PM + sampel acak/MUS populasi sisa + piutang tua >90 hari + debitur bersaldo Rp0 yang omzetnya besar. Investigasi setiap selisih konfirmasi (cash/goods in transit, sengketa, cutoff). Untuk 100% non-response WAJIB lakukan prosedur alternatif: (1) Subsequent Cash Receipts ke R/K Bank + Remittance Advice, atau (2) 3-Way Match (PO → Surat Jalan bertanda tangan → Invoice).',
      },
      {
        code: 'C',
        title: 'CKPN / Expected Credit Loss (PSAK 109 d/h PSAK 71)',
        detail:
          'Piutang Usaha wajib Simplified Approach (Lifetime ECL) via Provision Matrix (loss rate historis 3 tahun per aging bucket + faktor forward-looking ekonomi makro seperti PDB/inflasi/BI rate) + individual assessment debitur macet/pailit. Piutang Lainnya & Pihak Berelasi memakai General Approach (3-Stage ECL) — tetap wajib uji kemampuan bayar afiliasi!',
      },
      {
        code: 'D',
        title: 'Subsequent Credit Notes, Pledged AR & FX Translation',
        detail:
          'Tinjau seluruh Nota Retur/Credit Note Jan–Feb; jika atas penjualan Des → AJE balik penjualan & piutang. Cross-check ke D1.Q apakah piutang dijaminkan fidusia ke bank (ungkapkan di CALK). Translasi piutang valas pakai Kurs Tengah BI 31 Des.',
      },
    ],
    redFlags: [
      'Channel Stuffing: piutang melonjak tajam di akhir Des diikuti banjir Credit Note di Jan–Feb.',
      'Re-Aging Invoice: membatalkan faktur tua >180 hari lalu membuat faktur baru tanggal Des agar tampak lancar dan lolos CKPN.',
      'Management Refusal: klien melarang auditor mengirim konfirmasi ke debitur besar tertentu (alarm fraud SA 505 & SA 240!).',
      'CKPN asal-asalan tanpa basis historis & tanpa mencadangkan bucket 0–30 hari.',
    ],
    reviewNotes: [
      'Subsequent receipt hanya dicek di GL Bank, tidak ditelusuri ke Rekening Koran asli!',
      'Piutang bersaldo kredit (minus) Rp315 juta dibiarkan ter-netto di Piutang Usaha.',
      'Piutang Pihak Berelasi macet 2 tahun tidak dinilai kolektibilitasnya.',
      'Konfirmasi non-response langsung ditulis "Pass" tanpa prosedur alternatif.',
    ],
    ajeExamples: [
      {
        title: 'AJE-04 · Tambahan CKPN Piutang Usaha (PSAK 109)',
        lines: [
          { side: 'Dr', account: 'Beban Kerugian Penurunan Nilai Piutang (ECL)', amount: '420.000.000' },
          { side: 'Cr', account: 'Cadangan Kerugian Penurunan Nilai — Piutang Usaha', amount: '420.000.000' },
        ],
      },
      {
        title: 'AJE-05 · Reklasifikasi Saldo Kredit Piutang ke Liabilitas Kontrak',
        lines: [
          { side: 'Dr', account: 'Piutang Usaha — Pihak Ketiga', amount: '315.000.000' },
          { side: 'Cr', account: 'Uang Muka Pelanggan (Liabilitas Kontrak)', amount: '315.000.000' },
        ],
      },
    ],
  },
  {
    id: 'persediaan',
    kkpIndex: 'D1.G',
    pbcFolder: 'Data PBC / D. Persediaan',
    auditorFolder: 'Data Auditor / 3. Inventory Opname',
    name: 'Persediaan',
    english: 'Inventories (PSAK 202)',
    category: 'Aset Lancar',
    riskLevel: 'Tinggi (Existence, NRV & Cutoff)',
    assertions: ['Existence', 'Completeness', 'Valuation (LCNRV)', 'Rights & Obligations (Consignment)', 'Cutoff'],
    standards: ['SA 501', 'PSAK 202', 'SA 505'],
    quickSteps: [
      'Hadiri Stock Opname Fisik (SA 501) membawa blind count sheet; lakukan hitung uji petik 2 arah: Sheet-to-Floor (Existence) & Floor-to-Sheet (Completeness).',
      'Catat 5 nomor dokumen terakhir di gudang (DO keluar, GRN masuk, Transfer Gudang) untuk Inventory & Sales Cutoff.',
      'Cocokkan Inventory Listing Final (Qty × Unit Cost) 100% ke Trial Balance.',
      'Uji Costing (FIFO / Weighted Average — LIFO dilarang PSAK 202) & uji LCNRV (bandingkan Unit Cost vs Harga Jual Aktual Jan–Feb dikurangi biaya jual).',
      'Identifikasi barang rusak, expired, berdebu, slow-moving (>180/365 hari) & cek barang konsinyasi.',
    ],
    deepProcedures: [
      {
        code: 'A',
        title: 'Observasi Stock Opname & Roll-Forward / Roll-Back (D1.G50)',
        detail:
          'Review count instructions klien; pastikan stop movement selama hitung fisik & barang konsinyasi/titipan terpisah berlabel. Buka kardus acak (cegah hollow stacks!). Untuk stok di gudang pihak ketiga, kirim Konfirmasi Persediaan langsung (SA 501 par. 8). Jika opname bukan tepat 31 Des, lakukan Roll-Forward/Roll-Back mutasi intervening & vouching GRN/DO.',
      },
      {
        code: 'B',
        title: 'Costing & Overhead Allocation Test (PSAK 202)',
        detail:
          'Dagang: vouching unit cost ke Vendor Invoice + freight-in + bea masuk (landed cost) & rehitung FIFO/Average. Manufaktur: uji Standard vs Actual Cost (alokasi variance proporsional ke COGS & Ending Inventory); pastikan biaya non-produksi (G&A, selling, abnormal waste, idle capacity) TIDAK masuk persediaan.',
      },
      {
        code: 'C',
        title: 'LCNRV & Slow-Moving / Obsolescence Provision (D1.G60)',
        detail:
          'Bandingkan Unit Cost per 31 Des dengan NRV (Harga Jual Aktual di Faktur Penjualan Jan–Feb − rata-rata % ongkir/komisi penjualan − estimasi biaya penyelesaian). Jika NRV < Cost → wajib Write-Down! Evaluasi Inventory Aging >365 hari secara kritis (minta bukti PO/penjualan, jangan hanya percaya klaim lisan).',
      },
      {
        code: 'D',
        title: 'Goods in Transit (GIT), Incoterms & Consignment',
        detail:
          'Cek B/L & invoice impor untuk GIT per 31 Des: FOB Shipping Point/CIF (on-board ≤ 31 Des) → MASUK stok & AP; FOB Destination/DDP (tiba Jan) → JANGAN masuk 31 Des. Keluarkan Consignment-In (bukan hak kita) & masukkan Consignment-Out (masih hak kita + konfirmasi).',
      },
    ],
    redFlags: [
      'Hollow Stacks: dus bagian tengah tumpukan sengaja dikosongkan atau diisi kardus bekas saat opname.',
      'Double Counting Antar Gudang: memindahkan stok dari Gudang A yang sudah dihitung ke Gudang B yang belum dihitung.',
      'Kapitalisasi beban G&A / idle factory ke WIP & Finished Goods untuk menekan COGS.',
      'Barang expired/usang disembunyikan tanpa penyisihan NRV.',
    ],
    reviewNotes: [
      'Ikut opname tapi lupa mencatat 5 nomor DO & GRN terakhir untuk cutoff!',
      'NRV test memakai price list brosur, bukan harga jual aktual Jan–Feb.',
      'Stok di gudang cabang/3rd party (30% total aset) tidak diopname & tidak dikonfirmasi.',
      'Persediaan yang dijaminkan fidusia ke bank tidak diungkapkan di CALK.',
    ],
    ajeExamples: [
      {
        title: 'AJE-06 · Penyesuaian Selisih Stock Opname (Kurang Fisik)',
        lines: [
          { side: 'Dr', account: 'Beban Pokok Penjualan — Selisih Persediaan', amount: '78.500.000' },
          { side: 'Cr', account: 'Persediaan Barang Dagang', amount: '78.500.000' },
        ],
      },
      {
        title: 'AJE-07 · Penyisihan Penurunan Nilai Persediaan (LCNRV / Usang)',
        lines: [
          { side: 'Dr', account: 'Beban Penurunan Nilai Persediaan (COGS)', amount: '245.000.000' },
          { side: 'Cr', account: 'Penyisihan Penurunan Nilai Persediaan', amount: '245.000.000' },
        ],
      },
    ],
  },
  {
    id: 'prepaid-um',
    kkpIndex: 'D1.H',
    pbcFolder: 'Data PBC / E. Biaya dibayar di muka dan Uang Muka',
    auditorFolder: 'Data Auditor / 6. Etc',
    name: 'Uang Muka & Beban Dibayar di Muka',
    english: 'Advances & Prepayments',
    category: 'Aset Lancar',
    riskLevel: 'Sedang (Expense Parking & PSAK 116)',
    assertions: ['Existence (Future Benefit)', 'Accuracy & Allocation', 'Classification (Current vs Non-Current)', 'Cutoff'],
    standards: ['SA 500', 'PSAK 116', 'PSAK 201', 'ISAK 122'],
    quickSteps: [
      'Minta rincian seluruh Prepaid (Asuransi, Sewa ≤12 bln, Software) dan Uang Muka (Supplier, Proyek, Karyawan) & tie-out ke TB.',
      'Rehitung amortisasi proporsional (prorata hari/bulan) dan cross-ref bebannya ke D1.X.',
      'Cek Prepaid Rent: jika masa sewa >12 bulan & bukan low-value, wajib pindah ke Aset Hak-Guna (PSAK 116 di D1.J)!',
      'Cek umur Uang Muka Pembelian & Karyawan: uji subsequent realization — jangan sampai barang/dinas sudah selesai di Des tapi biaya belum dijurnal!',
      'Cek Uang Muka Pembelian Aset Tetap → wajib reklasifikasi ke Aset Tidak Lancar!',
    ],
    deepProcedures: [
      {
        code: 'A',
        title: 'Recalculation of Prepaid Amortization',
        detail:
          'Periksa polis asuransi, kontrak sewa pendek, dan lisensi IT (tanggal mulai, berakhir, nilai neto non-PPN, bukti bayar). Rehitung beban tahun berjalan & sisa saldo per 31 Des; ikat (cross-ref) ke D1.X.',
      },
      {
        code: 'B',
        title: 'Advances to Suppliers & Subsequent Realization',
        detail:
          'Vouching uang muka material ke PO, kontrak, dan R/K Bank. Uji realisasi Jan–Mar: jika barang/jasa ternyata sudah diterima di Desember → usulkan AJE ke Persediaan/Beban! Ingat ISAK 122: uang muka valas bersifat non-moneter (dicatat pada kurs tanggal bayar, TIDAK direvaluasi kurs 31 Des!).',
      },
      {
        code: 'C',
        title: 'Classification & Prepaid Taxes Offset',
        detail:
          'Uang muka pembelian mesin/gedung/kendaraan wajib disajikan di Aset Tidak Lancar. Cocokkan Pajak Dibayar di Muka (PPN Masukan, PPh 22/23/25) ke D1.U dan pastikan PPN Masukan yang sudah dikreditkan di SPT Masa Des di-offset dengan PPN Keluaran.',
      },
    ],
    redFlags: [
      'Expense Parking: memarkir biaya iklan, pelatihan, atau dinas yang sudah lewat di akun Uang Muka agar laba naik.',
      'Uang Muka Operasional tanpa kontrak yang ternyata pinjaman pribadi pemegang saham/direksi (isu D7 Related Parties!).',
      'Sewa gedung 3 tahun dibayar di muka dicatat di Prepaid Rent (Lancar) untuk menghindari PSAK 116.',
    ],
    reviewNotes: [
      'Uang muka pembelian mesin Rp1,5 M masih ditaruh di Aset Lancar.',
      'PPN Masukan & Keluaran disajikan gross padahal di SPT Masa Des sudah di-offset.',
      'Uang muka dinas karyawan dari bulan Maret masih menggantung di 31 Desember.',
    ],
    ajeExamples: [
      {
        title: 'AJE-08 · Amortisasi Asuransi Dibayar di Muka yang Terlewat',
        lines: [
          { side: 'Dr', account: 'Beban Asuransi', amount: '64.000.000' },
          { side: 'Cr', account: 'Asuransi Dibayar di Muka', amount: '64.000.000' },
        ],
      },
      {
        title: 'AJE-09 · Reklasifikasi Uang Muka Pembelian Mesin ke Aset Tidak Lancar',
        lines: [
          { side: 'Dr', account: 'Uang Muka Pembelian Aset Tetap (Tidak Lancar)', amount: '1.500.000.000' },
          { side: 'Cr', account: 'Uang Muka Pembelian (Aset Lancar)', amount: '1.500.000.000' },
        ],
      },
    ],
  },
  {
    id: 'aset-tetap',
    kkpIndex: 'D1.J',
    pbcFolder: 'Data PBC / F. Aset Tetap',
    auditorFolder: 'Data Auditor / 4. Examination of Assets',
    name: 'Aset Tetap & Aset Hak-Guna (Sewa)',
    english: 'Fixed Assets (PSAK 216) & ROU Leases (PSAK 116)',
    category: 'Aset Tidak Lancar',
    riskLevel: 'Tinggi (Capex vs OpEx, Zombie CIP & PSAK 116)',
    assertions: ['Existence', 'Rights & Obligations (SHGB/BPKB)', 'Valuation & Allocation (Depr/Impairment)', 'Completeness', 'Presentation (Collateral)'],
    standards: ['PSAK 216', 'PSAK 116', 'PSAK 236', 'PSAK 223', 'ISAK 336'],
    quickSteps: [
      'Minta Fixed Asset Register (FAR) format Excel & tie-out 100% Cost dan Akumulasi Penyusutan ke TB.',
      'Buat Movement Schedule (Saldo Awal = Audited PY + Additions − Disposals +/- Reclass CIP = Saldo Akhir).',
      'Vouching Additions signifikan (Faktur, BAST ready-for-use, kebijakan kapitalisasi) + scan Repair & Maintenance (D1.X) untuk Capex tersembunyi.',
      'Rehitung Beban Penyusutan di Excel & pastikan 3-way tie-out ke Beban Penyusutan di COGS + OpEx!',
      'Inspeksi fisik sampel aset baru, cek kepemilikan (SHGB/SHM/BPKB) & polis asuransi, plus review seluruh kontrak sewa untuk PSAK 116.',
    ],
    deepProcedures: [
      {
        code: 'A',
        title: 'Additions, BAST & Construction in Progress (CIP — D1.J40)',
        detail:
          'Vouching penambahan besar ke PO, Invoice, Bukti Bayar, & BAST (penyusutan mulai saat siap digunakan, bukan saat lunas bayar!). Untuk CIP: cek % penyelesaian insinyur, estimasi tanggal selesai, dan kapitalisasi bunga (PSAK 223 — hanya qualifying asset). Pastikan CIP yang sudah beroperasi segera direklasifikasi ke Aset Tetap & mulai disusutkan!',
      },
      {
        code: 'B',
        title: 'Disposals, Write-Offs & Gain/Loss Recalculation (D1.J50)',
        detail:
          'Vouching penjualan/penghapusan aset ke Berita Acara, Invoice, & R/K Bank. Rehitung Laba/Rugi Pelepasan (Harga Jual − NBV) dan pastikan Cost & Akumulasi Penyusutannya benar-benar dikeluarkan dari FAR.',
      },
      {
        code: 'C',
        title: 'Depreciation Recalculation & Impairment Check (PSAK 236 — D1.J60)',
        detail:
          'Re-perform penyusutan seluruh baris FAR; cek aset fully depreciated (NBV Rp0) agar tidak terus disusutkan jadi minus! Buat rekonsiliasi 3-arah: Addition Acc. Depr (FAR) = Depr COGS + Depr OpEx + Depr Capitalized. Periksa indikator impairment (mesin idle lama, rusak, pabrik tutup).',
      },
      {
        code: 'D',
        title: 'Physical Sighting, Ownership Title, Insurance & ISAK 336',
        detail:
          'Inspeksi fisik sampel aset baru & mesin kunci (foto serial number). Cek SHGB/SHM/BPKB asli (jika dijaminkan bank, cross-ref ke D1.Q & ungkapkan di CALK!). Cek kecukupan pertanggungan asuransi aset tetap & perhatikan ISAK 336 untuk perlakuan hak atas tanah.',
      },
      {
        code: 'E',
        title: 'Sewa: Aset Hak-Guna (ROU) & Liabilitas Sewa (PSAK 116)',
        detail:
          'Scan seluruh kontrak sewa & GL Beban Sewa (D1.X). Untuk sewa >12 bulan (non low-value): verifikasi masa sewa (termasuk opsi perpanjangan reasonably certain), pembayaran sewa, & Incremental Borrowing Rate (IBR). Rehitung tabel amortisasi ROU Asset & Lease Liability (pisahkan Lancar vs Tidak Lancar!).',
      },
    ],
    redFlags: [
      'WorldCom Shenanigan: mengkapitalisasi biaya servis rutin / cat ulang / biaya operasional ke Aset Tetap atau CIP untuk menaikkan EBITDA.',
      'Zombie CIP: pabrik/mesin sudah berproduksi 1 tahun tapi tetap ditaruh di CIP agar belum disusutkan.',
      'Aset atas nama pribadi pemegang saham/direksi tanpa balik nama atau akta pengakuan hak (isu Rights & Pajak).',
      'Ghost Assets: mesin sudah dijual/rusak berat tapi masih nongkrong di FAR.',
    ],
    reviewNotes: [
      'Beban penyusutan di Movement FAR Rp4,2 M, tapi di Laba Rugi (COGS + OpEx) Rp4,05 M — selisih Rp150 juta tak dijelaskan!',
      'Aset yang sudah habis disusutkan muncul Nilai Buku negatif di FAR.',
      'Lupa mengumpulkan data pengungkapan CALK (Nilai Aset Dijaminkan, Pertanggungan Asuransi, Estimasi Selesai CIP, Nilai Perolehan Aset NBV Rp0 yang masih dipakai).',
    ],
    ajeExamples: [
      {
        title: 'AJE-10 · Koreksi Kapitalisasi Biaya Perbaikan Rutin',
        lines: [
          { side: 'Dr', account: 'Beban Perbaikan dan Pemeliharaan', amount: '95.000.000' },
          { side: 'Cr', account: 'Aset Tetap — Mesin dan Peralatan', amount: '95.000.000' },
        ],
      },
      {
        title: 'AJE-11 · Pengakuan Sewa Gudang 3 Tahun (PSAK 116)',
        lines: [
          { side: 'Dr', account: 'Aset Hak-Guna — Bangunan', amount: '1.240.000.000' },
          { side: 'Cr', account: 'Liabilitas Sewa — Jangka Pendek', amount: '380.000.000' },
          { side: 'Cr', account: 'Liabilitas Sewa — Jangka Panjang', amount: '860.000.000' },
        ],
      },
    ],
  },
  {
    id: 'utang-usaha',
    kkpIndex: 'D1.N',
    pbcFolder: 'Data PBC / J. Utang Usaha dan Lain-lain',
    auditorFolder: 'Data Auditor / 5. Confirmation',
    name: 'Utang Usaha & Utang Lainnya',
    english: 'Accounts Payable & Unrecorded Liabilities',
    category: 'Liabilitas & Pinjaman',
    riskLevel: 'Tinggi (Completeness / Understatement)',
    assertions: ['Completeness (UTAMA!)', 'Cutoff', 'Obligations', 'Valuation (FX)', 'Classification'],
    standards: ['SA 330', 'SA 500', 'SA 505', 'PSAK 221'],
    quickSteps: [
      'Minta AP Aging Schedule per 31 Des, tie-out ke TB, pisahkan Pihak Ketiga vs Berelasi, & filter saldo debit (minus → reklasifikasi ke Uang Muka Pembelian!).',
      'Ingat asersi utama Liabilitas = COMPLETENESS (risiko utang sengaja tidak dicatat / understated).',
      'Jalankan SURL (Search for Unrecorded Liabilities): tarik seluruh pembayaran kas/bank Jan–Mar + Unpaid Invoices File + Open GRN di atas threshold!',
      'Kirim Konfirmasi AP / minta SOA kepada vendor dengan VOLUME PEMBELIAN TERBESAR setahun (termasuk yang saldo 31 Des-nya Rp0!).',
      'Rehitung utang usaha valas menggunakan Kurs Tengah BI 31 Des.',
    ],
    deepProcedures: [
      {
        code: 'A',
        title: 'Search for Unrecorded Liabilities / SURL (Prosedur #1 AP — D1.N50)',
        detail:
          'Tarik Cash Disbursement Journal / R/K Bank keluar 1 Jan s.d. akhir fieldwork (Feb/Mar) di atas threshold. Vouching ke Invoice Vendor, GRN, & BAST Jasa: jika barang diterima / jasa terjadi ≤ 31 Des namun belum tercatat di AP/BYMHD per 31 Des → Unrecorded Liability (AJE!). Periksa pula Unpaid Invoices File & Goods Received Not Invoiced (GRNI)!',
      },
      {
        code: 'B',
        title: 'AP Confirmation & Supplier Statement Recon (D1.N40)',
        detail:
          'JANGAN pilih sampel AP hanya dari saldo terbesar 31 Des — pilih dari Annual Purchase Ledger (vendor utama sepanjang tahun, walau saldo 31 Des kecil/nol). Rekonsiliasi Statement of Account (SOA) vendor terhadap buku klien (cek goods in transit, payment in transit, cancel PO).',
      },
      {
        code: 'C',
        title: 'Purchase Cutoff, Debit Balances & Utang Aset Tetap',
        detail:
          'Uji 5–10 GRN terakhir Des & 5–10 GRN pertama Jan (sinkron dengan catatan cutoff opname D1.G) + cek Incoterms impor. Reklasifikasi saldo debit AP ke Uang Muka Pembelian. Pisahkan utang ke kontraktor pembelian aset tetap ke Utang Lain-lain (penting bagi Arus Kas non-cash!).',
      },
    ],
    redFlags: [
      'Holding Invoices: Finance sengaja menahan faktur tagihan Des di laci agar baru diinput Januari (mempercantik laba & DER).',
      'GRNI Menggantung: barang sudah masuk gudang dan masuk stok/COGS Des, tapi utang tidak diakru karena faktur vendor belum datang.',
      'Vendor Fiktif / Kickback: pembayaran besar ke vendor baru tanpa PO & GRN yang alamat/rekeningnya terkait oknum internal.',
    ],
    reviewNotes: [
      'Memilih sampel konfirmasi AP hanya dari 10 saldo terbesar 31 Des (gagal mendeteksi utang yang disembunyikan!).',
      'SURL hanya memeriksa pembayaran sampai 15 Januari saja, bukan sampai akhir fieldwork (Feb/Mar).',
      'Utang pembelian mesin Rp2 M dicampur di Utang Usaha sehingga merusak laporan Arus Kas Operasi.',
    ],
    ajeExamples: [
      {
        title: 'AJE-12 · Mencatat Unrecorded Liability Hasil SURL (Jasa Angkut Des)',
        lines: [
          { side: 'Dr', account: 'Beban Pengiriman dan Ekspedisi', amount: '112.000.000' },
          { side: 'Cr', account: 'Utang Usaha — Pihak Ketiga', amount: '112.000.000' },
        ],
      },
      {
        title: 'AJE-13 · Reklasifikasi Saldo Debit Utang Usaha ke Uang Muka',
        lines: [
          { side: 'Dr', account: 'Uang Muka Pembelian', amount: '87.500.000' },
          { side: 'Cr', account: 'Utang Usaha — Pihak Ketiga', amount: '87.500.000' },
        ],
      },
    ],
  },
  {
    id: 'akrual-bymhd',
    kkpIndex: 'D1.P',
    pbcFolder: 'Data PBC / K. Akrual',
    auditorFolder: 'Data Auditor / 6. Etc',
    name: 'Beban Masih Harus Dibayar (BYMHD / Akrual)',
    english: 'Accrued Expenses',
    category: 'Liabilitas & Pinjaman',
    riskLevel: 'Sedang–Tinggi (11-Month Expense & Cookie Jar)',
    assertions: ['Completeness', 'Accuracy & Valuation (SA 540)', 'Cutoff', 'Existence (Cookie Jar)'],
    standards: ['SA 540', 'SA 330', 'PSAK 237', 'PSAK 115'],
    quickSteps: [
      'Minta rincian seluruh saldo BYMHD per 31 Des & tie-out 100% ke TB.',
      'Lakukan 12-Month Recurring Expense Check (Listrik, Air, Internet, Security/Outsourcing, Jasa Profesional, Komisi Sales) di D1.X — pastikan bulan Desember tidak bolong!',
      'Uji Subsequent Payment (Jan–Mar) untuk memverifikasi ketepatan estimasi akrual klien.',
      'Cross-ref Accrued Interest 100% ke KKP Pinjaman Bank (D1.Q).',
      'Uji akrual Bonus, Komisi, & Rabat Pelanggan ke kebijakan HR/kontrak serta cek saldo akrual tua yang mandek dari tahun lalu (indikasi Cookie Jar!).',
    ],
    deepProcedures: [
      {
        code: 'A',
        title: '12-Month Recurring Completeness & Audit Fee',
        detail:
          'Tagihan utilitas, outsourcing, dan jasa profesional bulan Des biasanya baru dibayar Jan. Bandingkan tren bulanan 12 bulan di GL — jika Des anjlok drastis, pastikan akrualnya sudah dibuat! Cek konsistensi kebijakan akrual Audit Fee.',
      },
      {
        code: 'B',
        title: 'Retrospective Review & Subsequent Settlement (SA 540)',
        detail:
          'Bandingkan saldo BYMHD tahun lalu (PY) dengan realisasi bayar aktualnya di tahun ini untuk mendeteksi bias manajemen (under-accrue vs over-accrue / cookie jar). Cocokkan saldo BYMHD tahun ini ke tagihan aktual Jan–Mar.',
      },
      {
        code: 'C',
        title: 'Bonus, Sales Commission, Customer Rebates & Accrued Interest',
        detail:
          'Hitung ulang bonus & komisi dari KPI/omzet aktual serta rabat volume pelanggan (PSAK 115 sebagai refund liability pengurang pendapatan). Ikat Accrued Interest (misal 26–31 Des) 100% ke D1.Q70.',
      },
    ],
    redFlags: [
      'Cookie Jar Reserves (Shenanigan #6): sengaja membentuk akrual fiktif besar saat laba tinggi lalu membaliknya menjadi laba di tahun berikutnya saat kinerja turun.',
      '11-Month Expense Trick: beban utilitas/outsourcing/komisi Desember sengaja tidak diakru.',
      'Akrual Mandek: item BYMHD yang angkanya identik 100% dengan tahun lalu (lupa dibalik saat dibayar atau cadangan fiktif).',
    ],
    reviewNotes: [
      'Ada akrual tahun lalu Rp200 juta masih utuh angkanya sama persis di 31 Des tahun ini tanpa investigasi.',
      'Tidak ada cross-ref dua arah antara Accrued Interest di D1.P dan perhitungan bunga di D1.Q.',
      'Akrual bonus/komisi Desember tidak dicek implikasi koreksi fiskal & PPh 21-nya di D1.U.',
    ],
    ajeExamples: [
      {
        title: 'AJE-14 · Akrual Listrik, Outsourcing & Komisi Sales Desember',
        lines: [
          { side: 'Dr', account: 'Beban Listrik, Air & Telepon', amount: '48.500.000' },
          { side: 'Dr', account: 'Beban Komisi Penjualan', amount: '135.000.000' },
          { side: 'Cr', account: 'Beban Masih Harus Dibayar (BYMHD)', amount: '183.500.000' },
        ],
      },
      {
        title: 'AJE-15 · Pembalikan Akrual Berlebihan PY (Cookie Jar)',
        lines: [
          { side: 'Dr', account: 'Beban Masih Harus Dibayar — Promosi', amount: '200.000.000' },
          { side: 'Cr', account: 'Beban Promosi / Pendapatan Lain-lain', amount: '200.000.000' },
        ],
      },
    ],
  },
  {
    id: 'pinjaman-bank',
    kkpIndex: 'D1.Q',
    pbcFolder: 'Data PBC / H. Loan',
    auditorFolder: 'Data Auditor / 5. Confirmation',
    name: 'Pinjaman Bank & Liabilitas Keuangan',
    english: 'Bank Loans, Covenants & Debt Facilities',
    category: 'Liabilitas & Pinjaman',
    riskLevel: 'Sangat Tinggi (Covenant Breach & Classification)',
    assertions: ['Completeness', 'Obligations', 'Valuation (EIR & FX)', 'Classification (Current vs Non-Current)', 'Presentation (Collateral & Covenants)'],
    standards: ['SA 505', 'PSAK 109', 'PSAK 107', 'PSAK 201 (Par. 74–75)', 'PSAK 221'],
    quickSteps: [
      'Kumpulkan 100% Perjanjian Kredit (PK) & Addendum/SPPK terbaru (KMK, KI, Term Loan, Trust Receipt, LC, Overdraft).',
      'Cocokkan Baki Debet 100% ke Balasan Konfirmasi Bank (SA 505), Loan Statement 31 Des, dan TB.',
      'Buat Loan Movement Schedule (Opening + Drawdown − Repayment +/- FX = Closing) dan vouching pencairan & pelunasan ke R/K Bank.',
      'Rehitung Beban Bunga setahun (D1.Q70), Accrued Interest (tie-out D1.P), & amortisasi biaya provisi (EIR PSAK 109).',
      'WAJIB UJI Positive & Negative Covenants pakai angka POST-AJE! Ingat PSAK 201 par. 74–75: jika breach per 31 Des tanpa Waiver tertulis SEBELUM 31 Des → seluruh utang jangka panjang jadi LANCAR!',
    ],
    deepProcedures: [
      {
        code: 'A',
        title: 'Credit Agreement Matrix (Ekstraksi Perjanjian Kredit — D1.Q30)',
        detail:
          'Rangkum per fasilitas: Bank, No. PK/Addendum, Jenis (KMK/KI/TR/LC), Plafon/Limit, Baki Debet 31 Des, Suku Bunga (Fixed/Floating + JIBOR/SOFR), Jadwal Angsuran & Jatuh Tempo, Biaya Provisi, Jaminan, serta seluruh Positive & Negative Covenants.',
      },
      {
        code: 'B',
        title: 'Konfirmasi Bank, Baki Debet & Undrawn Facilities (D1.Q50)',
        detail:
          'Cocokkan saldo ke balasan Konfirmasi Bank (SA 505) & Loan Statement. Investigasi selisih (sering kali TR/LC belum dijurnal atau biaya provisi belum diamortisasi). Fasilitas aktif bersaldo Rp0 tetap wajib diungkapkan plafon belum terpakainya (undrawn credit facility — PSAK 107)!',
      },
      {
        code: 'C',
        title: 'Financial & Non-Financial Covenant Testing (ATURAN EMAS PSAK 201!)',
        detail:
          'Hitung ulang rasio keuangan (Current Ratio, DER, DSCR, Net Debt/EBITDA) menggunakan angka FINAL POST-AJE! Cek pula Negative Covenants (larangan bagi dividen tanpa izin bank, ganti pemegang saham/direksi, tambah utang bank lain, pinjaman ke afiliasi). ATURAN KERAS PSAK 201 Par. 74–75: jika terjadi Covenant Breach pada/sebelum 31 Des sehingga pinjaman menjadi payable on demand, SELURUH pinjaman jangka panjang WAJIB direklasifikasi ke Jangka Pendek — KECUALI Surat Waiver tertulis (min. 12 bln) sudah terbit PADA/SEBELUM 31 Desember! Waiver terbit Februari TIDAK menyelamatkan klasifikasi (hanya Non-Adjusting Event di CALK)!',
      },
      {
        code: 'D',
        title: 'EIR Amortization, Interest Recalculation & Accrued Interest (D1.Q70)',
        detail:
          'Biaya provisi & pengikatan kredit jangka panjang yang signifikan dikurangkan dari nilai pinjaman & diamortisasi dengan metode Suku Bunga Efektif (EIR — PSAK 109). Rehitung total beban bunga setahun (Reasonableness Test vs GL Beban Bunga D1.X) dan hitung ulang Accrued Interest dari tanggal bayar bunga terakhir s.d. 31 Des (tie-out ke D1.P).',
      },
      {
        code: 'E',
        title: 'Current vs Non-Current Split, Collateral & FX Translation',
        detail:
          'KMK/Revolving jatuh tempo ≤12 bln tetap Jangka Pendek walau rutin diperpanjang. Untuk Term Loan (KI), pisahkan cicilan pokok 12 bulan ke depan sebagai "Bagian Lancar Pinjaman Jangka Panjang". Sinkronkan daftar jaminan (Deposito D1.D, AR D1.E, Stok D1.G, Aset Tetap D1.J, Corporate/Personal Guarantee D7/D12). Translasi pinjaman valas dengan Kurs Tengah BI 31 Des.',
      },
    ],
    redFlags: [
      'Covenant Breach Tersembunyi: klien menghitung covenant pakai angka Unaudited (sebelum AJE CKPN/Akrual) atau melanggar negative covenant (bagi dividen tanpa izin bank).',
      'Cross-Default Clause: gagal covenant di Bank A otomatis memicu default di Bank B & C → krisis likuiditas & Going Concern (D8)!',
      'Off-Balance-Sheet Debt: Supply Chain Financing, Factoring with Recourse, atau Loan Guarantee afiliasi disembunyikan.',
      'KMK jangka pendek diklasifikasikan sebagai Jangka Panjang agar Current Ratio > 1,0x.',
    ],
    reviewNotes: [
      'Menghitung covenant pakai angka Unaudited — setelah AJE masuk, DER tembus batas PK!',
      'Klien memberi Waiver bertanggal 18 Februari dan TA langsung mengklasifikasikan pinjaman sebagai Jangka Panjang (melanggar PSAK 201 par. 74–75!).',
      'Lupa memisahkan Bagian Lancar Pinjaman Jangka Panjang (Current Portion) & tabel jatuh tempo likuiditas PSAK 107.',
      'Rincian agunan di Catatan Pinjaman Bank tidak sinkron dengan Catatan Aset Tetap & Piutang di CALK.',
    ],
    ajeExamples: [
      {
        title: 'AJE-16 · Reklasifikasi Bagian Lancar Pinjaman Jangka Panjang',
        lines: [
          { side: 'Dr', account: 'Pinjaman Bank Jangka Panjang — Bank Mandiri', amount: '3.600.000.000' },
          { side: 'Cr', account: 'Bagian Lancar Pinjaman Bank Jangka Panjang', amount: '3.600.000.000' },
        ],
      },
      {
        title: 'AJE-17 · Reklasifikasi Total ke Lancar Akibat Covenant Breach (Tanpa Waiver 31 Des)',
        lines: [
          { side: 'Dr', account: 'Pinjaman Bank Jangka Panjang — Bank X', amount: '25.000.000.000' },
          { side: 'Cr', account: 'Bagian Lancar Pinjaman Jangka Panjang (Breach of Covenant)', amount: '25.000.000.000' },
        ],
      },
      {
        title: 'AJE-18 · Mencatat Accrued Interest Pinjaman Bank (26–31 Des)',
        lines: [
          { side: 'Dr', account: 'Beban Bunga Pinjaman', amount: '42.750.000' },
          { side: 'Cr', account: 'Beban Bunga Masih Harus Dibayar (BYMHD)', amount: '42.750.000' },
        ],
      },
    ],
  },
  {
    id: 'imbalan-kerja',
    kkpIndex: 'D1.S',
    pbcFolder: 'Data PBC / K. Akrual & P. Lainnya (Laporan Aktuaris)',
    auditorFolder: 'Data Auditor / 6. Etc',
    name: 'Liabilitas Imbalan Pasca Kerja',
    english: 'Employee Benefits Liability (PSAK 219)',
    category: 'Liabilitas & Pinjaman',
    riskLevel: 'Tinggi (Actuarial Assumptions & OCI Split)',
    assertions: ['Valuation & Allocation (SA 540)', 'Completeness (Census Data)', 'Presentation (P&L vs OCI)'],
    standards: ['SA 500 (Par. 8)', 'SA 540', 'PSAK 219', 'UU Cipta Kerja / PP 35/2021'],
    quickSteps: [
      'Minta Laporan Penilaian Aktuaria Independen per 31 Des sesuai PSAK 219 (UU Cipta Kerja / PP 35/2021 atau PP/PKB jika lebih tinggi).',
      'Evaluasi kompetensi & objektivitas Aktuaris Manajemen (SA 500): cek izin KKA Kemenkeu/OJK & sertifikasi FSAI.',
      'Uji Census Data Karyawan di laporan aktuaris terhadap Daftar Payroll Desember (D1.X) & BPJS (jumlah karyawan tetap, tgl lahir, tgl masuk, gaji pokok).',
      'Benchmark asumsi aktuaris: Discount Rate vs yield obligasi pemerintah (IBPA) tenor serupa, tingkat kenaikan gaji, usia pensiun, mortalita TMI IV.',
      'Pastikan jurnal memisahkan Beban P&L (Service Cost + Net Interest) vs OCI (Actuarial Gain/Loss) serta dampak Pajak Tangguhan (D1.U)!',
    ],
    deepProcedures: [
      {
        code: 'A',
        title: 'Census Data Completeness & Accuracy Test',
        detail:
          'Rekonsiliasi total karyawan tetap (PKWTT) di laporan aktuaris vs Payroll Des & BPJS Ketenagakerjaan (cegah karyawan senior sengaja dihapus!). Cek pula akrual Uang Kompensasi karyawan kontrak (PKWT) sesuai PP 35/2021. Sampel 15–25 karyawan cocokkan ke slip gaji & kontrak kerja.',
      },
      {
        code: 'B',
        title: 'Metodologi PUC, Siaran Pers DSAK & Benchmark Asumsi',
        detail:
          'Verifikasi metode Projected Unit Credit (PUC) & Siaran Pers DSAK IAI April 2022 (pengatribusian masa kerja). Bandingkan manfaat PP/PKB vs PP 35/2021 (pakai yang lebih tinggi!). Uji Discount Rate (IBPA tenor 10–15 thn) & Salary Growth Rate (historis 3 thn + inflasi) serta cek Analisis Sensitivitas (+/- 1%) untuk CALK.',
      },
      {
        code: 'C',
        title: 'Roll-Forward Mutasi, Benefit Paid & Deferred Tax',
        detail:
          'Vouching pembayaran pesangon aktual tahun berjalan (Benefit Paid) → harus mengurangi Liabilitas Imbalan Kerja, BUKAN dibebankan ganda ke P&L! Sinkronkan dampak Pajak Tangguhan 22% (terpisah antara P&L dan OCI) ke KKP D1.U.',
      },
    ],
    redFlags: [
      'Asumsi pesanan: discount rate dibuat sangat tinggi atau kenaikan gaji dibuat 1–2% agar liabilitas mengecil.',
      'Karyawan senior masa kerja 15–20 tahun sengaja dikeluarkan dari census data aktuaris.',
      'Roll-over laporan aktuaris tahun lalu tanpa perhitungan baru padahal material.',
      'Keuntungan aktuarial (OCI) keliru diposting ke Laba Rugi untuk menaikkan laba bersih!',
    ],
    reviewNotes: [
      'Copy-paste angka laporan aktuaris tanpa menguji census data ke payroll.',
      'Lupa mendokumentasikan izin KKA & FSAI aktuaris manajemen (melanggar SA 500).',
      'Pembayaran pesangon aktual tahun berjalan dibebankan lagi ke Laba Rugi (double charge!).',
    ],
    ajeExamples: [
      {
        title: 'AJE-19 · Pencatatan Beban & Remeasurement PSAK 219',
        lines: [
          { side: 'Dr', account: 'Beban Imbalan Kerja (P&L)', amount: '680.000.000' },
          { side: 'Cr', account: 'Penghasilan Komprehensif Lain (OCI) — Keuntungan Aktuarial', amount: '145.000.000' },
          { side: 'Cr', account: 'Liabilitas Imbalan Kerja Jangka Panjang', amount: '535.000.000' },
        ],
      },
    ],
  },
  {
    id: 'perpajakan',
    kkpIndex: 'D1.U',
    pbcFolder: 'Data PBC / I. Perpajakan',
    auditorFolder: 'Data Auditor / 6. Etc',
    name: 'Perpajakan & Pajak Tangguhan',
    english: 'Taxation, Equalization & Deferred Tax (PSAK 212)',
    category: 'Pajak, Ekuitas & Laba Rugi',
    riskLevel: 'Sangat Tinggi (Tax Exposure & DTA Recoverability)',
    assertions: ['Completeness (Tax Exposure)', 'Accuracy & Valuation (CIT & DTA/DTL)', 'Presentation (ETR Recon)'],
    standards: ['PSAK 212', 'ISAK 123', 'UU HPP', 'PMK 66/2023', 'PMK 72/2023', 'PMK 168/2023'],
    quickSteps: [
      'Kumpulkan 12 SPT Masa (PPh 21, 23, 26, 4(2), 25, PPN) + BPE + NTPN + SPT Tahunan PPh Badan PY.',
      'Cocokkan Utang Pajak & Pajak Dibayar di Muka per 31 Des ke SPT Masa Des & pembayaran Januari.',
      'Susun Rekonsiliasi Fiskal dari Laba Sebelum Pajak FINAL POST-AJE (Beda Tetap & Beda Temporer) → hitung PPh Badan Kini (22% / Pasal 31E).',
      'Lakukan Ekualisasi Pajak (PPN vs Penjualan, PPh 21 vs Beban Gaji, PPh 23/26/4(2) vs Beban Jasa/Sewa/Royalti).',
      'Hitung Pajak Tangguhan (PSAK 212) + uji recoverability DTA Rugi Fiskal + siapkan Effective Tax Rate (ETR) Reconciliation klop Rp0 selisih!',
    ],
    deepProcedures: [
      {
        code: 'A',
        title: 'Rekonsiliasi Fiskal & PPh Badan Kini (Selalu Di-Refresh Terakhir!)',
        detail:
          'Mulai dari Laba Komersial POST-AJE. Koreksi Positif Beda Tetap: entertainment tanpa daftar nominatif, sanksi/denda pajak, donasi non-deductible, natura non-deductible PMK 66/2023, biaya terkait penghasilan final. Koreksi Negatif: bunga deposito (Final 20%), sewa tanah/bangunan (Final 10%), dividen pengecualian UU HPP. Beda Temporer: CKPN, penyusutan komersial vs PMK 72/2023, NRV stok, PSAK 219, PSAK 116. Vouching kredit pajak PPh 22/23 (wajib Bukti Potong asli!) & PPh 25 (NTPN) → Utang PPh 29 / Lebih Bayar 28A.',
      },
      {
        code: 'B',
        title: 'Ekualisasi PPN, PPh 21 & PPh 23/26/4(2)',
        detail:
          'PPN: Penjualan Laba Rugi vs DPP 12 SPT Masa PPN (rekonsiliasi beda cutoff Faktur Pajak, uang muka, ekspor, PPN 16D). PPh 21: Gaji+Tunjangan+Bonus+THR (COGS+OpEx) vs Bruto 12 SPT Masa PPh 21 (cek TER PMK 168/2023 & hitung ulang masa Des). PPh 23/26/4(2): Beban jasa, sewa, bunga non-bank, royalti, konstruksi vs DPP SPT. Objek belum dipotong → evaluasi ISAK 123 & lapor di Management Letter!',
      },
      {
        code: 'C',
        title: 'Pajak Tangguhan (PSAK 212) & ETR Reconciliation',
        detail:
          'Balance Sheet Liability Method: (Carrying Amount vs Tax Base) × 22%. DTA atas Rugi Fiskal (maks 5 thn) HANYA diakui jika PROBABLE ada laba fiskal masa depan (uji proyeksi D8!). Buat ETR Reconciliation (Laba Komersial × 22% +/- dampak pajak beda tetap/final/unrecognized DTA = Total Beban Pajak) sampai 0 selisih.',
      },
      {
        code: 'D',
        title: 'SP2DK, Pemeriksaan Pajak, SKP & Sengketa (ISAK 123 / D12)',
        detail:
          'Minta seluruh SP2DK, SP2, SKPKB/SKPLB, surat keberatan/banding hingga tanggal opini (D13). Evaluasi pencatatan provisi atau klaim restitusi sesuai PSAK 237 & ISAK 123.',
      },
    ],
    redFlags: [
      'DTA Rugi Fiskal diakui miliaran rupiah oleh perusahaan rugi 4 tahun berturut-turut demi menutupi defisit ekuitas!',
      'Jasa konsultan luar negeri tidak dipotong PPh 26 (20% / DGT) & tidak disetor PPN JLN 11% → bom waktu utang pajak!',
      'Kredit pajak PPh 23 tanpa Bukti Potong resmi.',
      'SP2DK bernilai besar disembunyikan manajemen dari auditor.',
    ],
    reviewNotes: [
      'PPh Badan dihitung pakai laba Unaudited dan lupa di-update setelah AJE audit masuk!',
      'ETR Reconciliation di CALK masih selisih ratusan juta lalu dipaksa ke baris "Lain-lain".',
      'Tidak melakukan ekualisasi PPN, PPh 21, dan PPh 23.',
    ],
    ajeExamples: [
      {
        title: 'AJE-20 · Penyesuaian Beban PPh Badan Kini & Utang PPh 29 (Post-AJE)',
        lines: [
          { side: 'Dr', account: 'Beban Pajak Penghasilan — Kini', amount: '512.400.000' },
          { side: 'Cr', account: 'Utang Pajak — PPh Pasal 29', amount: '512.400.000' },
        ],
      },
      {
        title: 'AJE-21 · Pengakuan Pajak Tangguhan atas CKPN & PSAK 219 (Pemisahan P&L vs OCI — PSAK 212 Par. 61A)',
        lines: [
          { side: 'Dr', account: 'Aset Pajak Tangguhan (Neto)', amount: '210.100.000' },
          { side: 'Dr', account: 'Beban Pajak Tangguhan — OCI (22% × Keuntungan Aktuarial Rp145 jt)', amount: '31.900.000' },
          { side: 'Cr', account: 'Manfaat Pajak Penghasilan — Tangguhan (P&L: 22% × [CKPN Rp420 jt + Beban PSAK 219 Rp680 jt])', amount: '242.000.000' },
        ],
      },
    ],
  },
  {
    id: 'ekuitas',
    kkpIndex: 'D1.V',
    pbcFolder: 'Data PBC / L. Ekuitas & A. Umum (Akta)',
    auditorFolder: 'Data Auditor / 6. Etc',
    name: 'Ekuitas',
    english: 'Shareholders\' Equity',
    category: 'Pajak, Ekuitas & Laba Rugi',
    riskLevel: 'Sedang (Legalitas Akta & Opening RE)',
    assertions: ['Completeness', 'Rights & Obligations (UU PT)', 'Accuracy', 'Presentation & Disclosure'],
    standards: ['PSAK 201', 'PSAK 232', 'PSAK 338', 'PSAK 208', 'UU PT No. 40/2007'],
    quickSteps: [
      'Periksa Akta Pendirian & Akta Perubahan terakhir beserta SK/SP AHU Kemenkumham.',
      'Cocokkan jumlah lembar saham, nilai nominal, Modal Dasar, dan Modal Ditempatkan & Disetor Penuh ke TB & CALK.',
      'Pastikan Opening Retained Earnings 100% IDENTIK dengan Audited Closing RE tahun lalu (selisih Rp1 pun wajib diinvestigasi!).',
      'Vouching setiap setoran modal baru (Akta + SK Kemenkumham + R/K Bank) & pembagian dividen (Risalah RUPS + R/K Bank + PPh Dividen).',
      'Cek Dana Cadangan Wajib Pasal 70 UU PT (target min. 20% modal disetor jika ditetapkan RUPS) & cek larangan dividen di Covenant Bank (D1.Q).',
    ],
    deepProcedures: [
      {
        code: 'A',
        title: 'Verifikasi Legalitas Modal & Uang Muka Setoran Modal',
        detail:
          'Setoran modal baru wajib didukung 3 bukti: Akta RUPSLB, SK/SP AHU Kemenkumham, dan transfer uang riil ke R/K Bank PT (jika inbreng/konversi utang → laporan penilai independen/KJPP!). Jika uang masuk per 31 Des tapi SK Kemenkumham baru terbit Jan → reklasifikasi ke "Uang Muka Setoran Modal" (cek klasifikasi Ekuitas vs Liabilitas sesuai PSAK 232).',
      },
      {
        code: 'B',
        title: 'Roll-Forward Saldo Laba, Dividen & PSAK 338',
        detail:
          'Opening RE (Audited PY) + Net Income CY − Dividen RUPS − Cadangan Wajib +/- OCI Reclass = Closing RE. Dividen disetujui RUPS di Des namun bayar Jan → Utang Dividen; RUPS di Mar tahun depan → Non-Adjusting Event (D13). Akuisisi entitas sepengendali (PSAK 338) → selisih masuk Tambahan Modal Disetor (APIC), bukan Goodwill!',
      },
    ],
    redFlags: [
      'Backdated Entry ke Opening RE: klien memposting beban tahun ini langsung ke Saldo Laba awal agar laba tahun berjalan tetap tinggi (dirty surplus!).',
      'Round-Tripping Setoran Modal: pemegang saham setor Rp10 M tanggal 28 Des, lalu tarik lagi 3 Jan sebagai "Piutang Pemegang Saham".',
      'Dividen dibagikan saat Saldo Laba negatif atau melanggar Negative Covenant bank (D1.Q).',
    ],
    reviewNotes: [
      'Opening Retained Earnings selisih dari Audited FS PY namun dibiarkan saja.',
      'Modal disetor di TB naik tapi TA tidak mengecek SK pengesahan AHU Kemenkumham.',
      'Mutasi OCI di Laporan Perubahan Ekuitas tidak klop dengan Laporan Laba Rugi Komprehensif.',
    ],
    ajeExamples: [
      {
        title: 'AJE-22 · Mengembalikan Koreksi yang Keliru Diposting ke Opening RE',
        lines: [
          { side: 'Dr', account: 'Beban Lain-lain (Tahun Berjalan)', amount: '54.000.000' },
          { side: 'Cr', account: 'Saldo Laba (Retained Earnings)', amount: '54.000.000' },
        ],
      },
      {
        title: 'AJE-23 · Reklasifikasi Setoran Modal Belum Disahkan Kemenkumham',
        lines: [
          { side: 'Dr', account: 'Modal Ditempatkan dan Disetor', amount: '5.000.000.000' },
          { side: 'Cr', account: 'Uang Muka Setoran Modal', amount: '5.000.000.000' },
        ],
      },
    ],
  },
  {
    id: 'pendapatan',
    kkpIndex: 'D1.W',
    pbcFolder: 'Data PBC / P. Lainnya & Sales Ledger',
    auditorFolder: 'Data Auditor / 1. Backup Data & 6. Etc (Sampling di D1.B)',
    name: 'Pendapatan (Revenue)',
    english: 'Revenue from Contracts (PSAK 115 · SA 240 Fraud Risk)',
    category: 'Pajak, Ekuitas & Laba Rugi',
    riskLevel: 'Kritis (SA 240 Presumed Significant Fraud Risk)',
    assertions: ['Occurrence (UTAMA!)', 'Cutoff', 'Accuracy', 'Completeness', 'Presentation (Gross vs Net)'],
    standards: ['SA 240 (Par. 26)', 'SA 330', 'PSAK 115'],
    quickSteps: [
      'INGAT SA 240: Pendapatan adalah PRESUMED SIGNIFICANT FRAUD RISK — wajib ada pengujian substantif khusus!',
      'Buat Monthly Revenue & Gross Margin Trend (Jan–Des vs PY): curigai lonjakan tajam di Desember (hockey-stick spike)!',
      'Lakukan 3-Way Match Vouching (Sales Ledger → Faktur → Surat Jalan/DO bertanda tangan penerima / B/L → PO/Kontrak + Pelunasan R/K).',
      'Jalankan Sales Cutoff Testing: 10–15 transaksi terakhir Des & 10–15 transaksi pertama Jan berdasarkan TANGGAL SERAH TERIMA (DO/Incoterms), BUKAN tanggal faktur!',
      'Periksa seluruh Credit Note / Retur di Jan–Feb + ekualisasi omzet ke SPT Masa PPN (D1.U).',
    ],
    deepProcedures: [
      {
        code: 'A',
        title: 'PSAK 115 5-Step Assessment & Principal vs Agent',
        detail:
          'Evaluasi 5 langkah pengakuan pendapatan: identifikasi kontrak, performance obligations, harga transaksi (cek variable consideration: diskon volume/rabat/hak retur), alokasi harga, dan saat transfer kendali (Point in Time sesuai Incoterms vs Over Time sesuai progress certificate). Cek Principal (Gross) vs Agent (Net komisi saja)! Pastikan termin/uang muka belum diserahkan dicatat sebagai Liabilitas Kontrak.',
      },
      {
        code: 'B',
        title: 'Two-Way Substantive Testing (Vouching & Tracing)',
        detail:
          'Occurrence (Overstatement): dari GL Pendapatan mundur ke Invoice → Faktur Pajak → DO bertanda tangan & cap pelanggan → PO → R/K Bank. Completeness (Understatement): dari Log Surat Jalan Gudang maju ke Invoice & GL Pendapatan + cek pre-numbered sequence invoice.',
      },
      {
        code: 'C',
        title: 'Sales Cutoff Testing & Pasangan Jurnal COGS (D1.W60)',
        detail:
          'Uji transaksi 26–31 Des & 1–7 Jan, cocokkan dengan nomor DO cutoff Stock Opname (D1.G). Jika faktur 30 Des tapi barang baru keluar/tiba (FOB Destination) 3 Jan → Premature Revenue! WAJIB buat AJE berpasangan: (1) balik Pendapatan, PPN Keluaran, Piutang, DAN (2) balik COGS & Persediaan!',
      },
      {
        code: 'D',
        title: 'Manual Revenue Journal Entries & Subsequent Credit Notes',
        detail:
          'Filter GL Pendapatan untuk seluruh manual/top-side entries terutama minggu terakhir Des atau yang lawannya bukan AR/Kas/Uang Muka (link ke D6 JET!). Periksa seluruh retur & pembatalan faktur Jan–Mar.',
      },
    ],
    redFlags: [
      'Shenanigan #1 & #2: Channel Stuffing, Bill-and-Hold fiktif (barang masih di gudang sendiri), atau side letters rahasia memberi hak retur 100%.',
      'Gross vs Net Manipulation: agen/broker mencatat seluruh GMV sebagai omzet untuk menggelembungkan skala bisnis.',
      'Round-Tripping Sales ke pihak berelasi di akhir Des lalu dibatalkan di Q1.',
    ],
    reviewNotes: [
      'Cutoff test hanya melihat tanggal Faktur Penjualan, bukan tanggal serah terima di Surat Jalan (DO/B/L)!',
      'Menemukan cutoff error penjualan tapi LUPA membuat jurnal pasangan pembalikan COGS & Persediaan!',
      'Tidak memfilter dan menguji entri jurnal manual (top-side entries) di akun Pendapatan.',
    ],
    ajeExamples: [
      {
        title: 'AJE-24 · Pembalikan Premature Revenue (Cutoff Error) + Pasangan COGS',
        lines: [
          { side: 'Dr', account: 'Pendapatan Penjualan', amount: '1.200.000.000' },
          { side: 'Dr', account: 'PPN Keluaran', amount: '132.000.000' },
          { side: 'Cr', account: 'Piutang Usaha', amount: '1.332.000.000' },
          { side: 'Dr', account: 'Persediaan Barang Dagang (Pasangan COGS)', amount: '840.000.000' },
          { side: 'Cr', account: 'Beban Pokok Penjualan (COGS)', amount: '840.000.000' },
        ],
      },
    ],
  },
  {
    id: 'beban-cogs',
    kkpIndex: 'D1.X',
    pbcFolder: 'Data PBC / P. Lainnya (Rincian HPP, Payroll & OpEx)',
    auditorFolder: 'Data Auditor / 6. Etc',
    name: 'Beban Pokok Penjualan (COGS) & Beban Usaha',
    english: 'Cost of Goods Sold & Operating Expenses',
    category: 'Pajak, Ekuitas & Laba Rugi',
    riskLevel: 'Sedang (Classification, Payroll & Legal Scan)',
    assertions: ['Occurrence', 'Completeness', 'Cutoff', 'Classification (COGS vs OpEx)', 'Accuracy'],
    standards: ['SA 520', 'SA 330', 'SA 501', 'PSAK 202', 'PSAK 216'],
    quickSteps: [
      'Gunakan Balance Sheet Tie-Out Matrix terlebih dahulu (~60% beban sudah teruji di Neraca: Penyusutan D1.J, Amortisasi D1.H, CKPN D1.E, PSAK 219 D1.S, Bunga D1.Q, Pajak D1.U)!',
      'Buat COGS Reconciliation (Opening Inv + Net Purchases + Production Costs − Ending Inv = COGS) & analisis Gross Margin bulanan.',
      'Rekonsiliasi 100% Payroll: Beban Gaji & Tunjangan di GL vs 12 Rekap Payroll Bulanan vs 12 SPT Masa PPh 21 (D1.U) + BPJS.',
      'Lakukan Targeted Vouching di akun High-Risk: Repair & Maintenance (cek Capex!), Legal & Professional Fee (cari sengketa D12!), Sewa (cek PSAK 116!), Entertainment/Donasi (fiskal D1.U!), Management Fee/Royalti (D7 & PPh 23/26!), & Beban Lain-lain > PM.',
    ],
    deepProcedures: [
      {
        code: 'A',
        title: 'BS-to-PL Tie-Out Matrix & COGS Reconciliation',
        detail:
          'Ikat silang seluruh beban turunan neraca agar tidak kerja dua kali. Uji sampel pembelian besar ke 3-way match (PO–GRN–Invoice–Bayar) dan pastikan biaya produksi/pabrik tidak keliru ditaruh di OpEx (yang mempercantik Gross Margin secara artifisial!).',
      },
      {
        code: 'B',
        title: 'Payroll Substantive Analytical & Ghost Employee Check',
        detail:
          'Bandingkan headcount × rata-rata gaji bulanan (Jan–Des). Uji 10–15 sampel karyawan ke Kontrak Kerja/SK Gaji, Slip Gaji, Absensi, & bukti transfer bank payroll. Rekonsiliasi selisih GL Gaji vs SPT Masa PPh 21 sampai 0 selisih tak dijelaskan.',
      },
      {
        code: 'C',
        title: 'High-Risk Expense Vouching (Legal, Repair, Rent, Related Party)',
        detail:
          'Legal Fee: vouching 100% item signifikan ke invoice law firm untuk mendeteksi gugatan tersembunyi (D12!). Repair & Maintenance: cek item besar yang seharusnya Capex (D1.J). Rent: cek sewa >12 bulan (PSAK 116). Miscellaneous/Beban Lain-lain di atas PM wajib di-breakdown & direklasifikasi!',
      },
    ],
    redFlags: [
      'Ghost Employees: karyawan resign masih menerima transfer gaji atau pegawai fiktif di cabang.',
      'Pengeluaran Pribadi Pemilik (liburan keluarga, renovasi rumah pribadi) dibebankan ke Beban Perjalanan/Perbaikan.',
      'Kickback / Suap terselubung di akun Beban Konsultasi/Komisi/Promosi tanpa deliverable (risiko NOCLAR SA 250!).',
      'Menggeser biaya logistik/penyusutan pabrik dari COGS ke OpEx untuk memoles Gross Margin.',
    ],
    reviewNotes: [
      'Membuang waktu vouching ulang penyusutan & bunga padahal sudah diuji di D1.J/D1.Q, tetapi lupa cek Legal Fee & Repair Maintenance!',
      'Beban Gaji GL vs Bruto SPT PPh 21 selisih Rp1,6 M tidak direkonsiliasi.',
      'Akun "Beban Lain-lain" senilai Rp1,8 M (> PM) dibiarkan tanpa rincian.',
    ],
    ajeExamples: [
      {
        title: 'AJE-25 · Reklasifikasi Penyusutan Mesin Pabrik dari OpEx ke COGS',
        lines: [
          { side: 'Dr', account: 'Beban Pokok Penjualan — Penyusutan Mesin', amount: '450.000.000' },
          { side: 'Cr', account: 'Beban Operasional — Penyusutan', amount: '450.000.000' },
        ],
      },
      {
        title: 'AJE-26 · Reklasifikasi Biaya Pribadi Pemegang Saham ke Piutang Berelasi',
        lines: [
          { side: 'Dr', account: 'Piutang Pihak Berelasi — Pemegang Saham', amount: '175.000.000' },
          { side: 'Cr', account: 'Beban Perbaikan dan Pemeliharaan', amount: '175.000.000' },
        ],
      },
    ],
  },
  {
    id: 'area-kritis-partner',
    kkpIndex: 'D6 · D7 · D8 · D12 · D13 · D15.B',
    pbcFolder: 'Data PBC / A. Umum, B. TB/GL & P. Lainnya',
    auditorFolder: 'Data Auditor / 1. Backup, 5. Confirmation & 6. Etc',
    name: '6 Area Kritis Signing Partner (JET, RP, GC, Legal, Sub-Events, SAD)',
    english: 'Completion & Mandatory Partner Review Suite',
    category: 'Area Kritis Signing Partner',
    riskLevel: 'Kritis (Wajib Dibaca Langsung Signing Partner!)',
    assertions: ['Fraud Override (SA 240)', 'Completeness & Disclosure', 'Going Concern (SA 570)', 'Fair Presentation (SA 450)'],
    standards: ['SA 240', 'SA 450', 'SA 501', 'SA 550', 'SA 560', 'SA 570', 'SA 580'],
    quickSteps: [
      'D6 (JET — SA 240): Uji kelengkapan Full GL (Opening + Mutasi GL = Closing TB, selisih Rp0!), lalu saring jurnal berisiko tinggi (akhir pekan, angka bulat, top-side, diposting eksekutif, deskripsi sensitif).',
      'D7 (Related Parties — SA 550 / PSAK 224): Minta deklarasi Direksi/Komisaris, cari undisclosed RP, rekonsiliasi 100% intercompany, cek TP Doc PMK 172/2023 & ungkapkan Kompensasi KMP.',
      'D8 (Going Concern — SA 570): Cek indikator (ekuitas/modal kerja negatif, rugi berulang, covenant breach); minta & tantang Cash Flow Forecast 12 bulan + uji kemampuan finansial pemberi Letter of Support!',
      'D12 (Kontinjensi — SA 501 / PSAK 237): Rekonsiliasi daftar Law Firm ke GL Legal Fee, kirim Legal Confirmation, baca 100% risalah rapat RUPS/Direksi/Komisaris.',
      'D13 (Subsequent Events — SA 560 / PSAK 210) & D15.B (PAJE/AJE/SAD — SA 450): Update review sampai H-1 tanggal LAI, pisahkan Tipe I (Adjusting) vs Tipe II (Disclosure), agregasikan seluruh SAD > Trivial vs OM & kunci dengan MRL (D9) bertanggal sama dengan LAI!',
    ],
    deepProcedures: [
      {
        code: 'D6',
        title: 'Journal Entry Testing (JET — SA 240 Management Override)',
        detail:
          'Wajib buktikan completeness Full GL (Opening TB + Sum GL = Closing TB = Rp0 variance). Terapkan filter fraud: (1) Diposting CFO/Direktur/IT Admin; (2) Jurnal manual akhir tahun/post-closing yang menyentuh Pendapatan/Kas/Akrual; (3) Posting Sabtu/Minggu/Hari Libur/tengah malam; (4) Angka bulat sempurna atau tepat di bawah batas otorisasi; (5) Kata kunci "plug, titipan, koreksi direksi, bonus, cancel"; (6) Kombinasi akun aneh (Dr. Aset Tetap / Cr. Beban).',
      },
      {
        code: 'D7',
        title: 'Related Parties & Significant Unusual Transactions (SA 550 / PSAK 224)',
        detail:
          'Search undisclosed related parties via Akta, Konfirmasi Bank, Notulen, & GL. Konfirmasi & rekonsiliasi saldo antar-entitas grup. Evaluasi substansi ekonomi & arm\'s length (TP Doc PMK 172/2023). Pastikan pengungkapan CALK mencakup sifat hubungan, nilai transaksi, saldo, syarat, CKPN, & total kompensasi Personel Manajemen Kunci (KMP).',
      },
      {
        code: 'D8',
        title: 'Going Concern Evaluation (SA 570)',
        detail:
          'Jika ada ekuitas negatif, Current Ratio < 1, arus kas operasi negatif berulang, atau default pinjaman: tantang asumsi proyeksi kas 12 bulan manajemen (bandingkan dengan aktual Q1!). Uji LK/kas pemberi Letter of Support. Jika ketidakpastian material ada & diungkap memadai → WTP + paragraf MURGC (SA 570 par. 22); jika tak diungkap memadai → WDP/Adverse.',
      },
      {
        code: 'D12',
        title: 'Komitmen, Kontinjensi & Legal Confirmation (SA 501 / PSAK 237)',
        detail:
          'Kirim Legal Confirmation ke 100% pengacara eksternal yang ditemukan di GL Legal Fee. Terapkan kaidah PSAK 237: Probable (>50%) + dapat diestimasi → Akui Provisi di Neraca; Possible → Ungkapkan Liabilitas Kontinjensi; Remote → Abaikan. Ungkapkan juga komitmen Capex, Bank Garansi, L/C.',
      },
      {
        code: 'D13',
        title: 'Subsequent Events Roll-Forward sampai Tanggal LAI (SA 560 / PSAK 210)',
        detail:
          'Review FS Interim Jan–Mar, risalah rapat pasca 31 Des, dan inquiry manajemen sampai tanggal tanda tangan LAI! Bedakan Tipe I Adjusting (debitur bangkrut akibat kondisi 2025, putusan pengadilan perkara 2025 → AJE) vs Tipe II Non-Adjusting (kebakaran Jan, waiver covenant Feb, dividen Mar → Disclosure CALK).',
      },
      {
        code: 'D15.B',
        title: 'Summary of Audit Differences (PAJE / AJE / RJE / SAD — SA 450)',
        detail:
          'Kumpulkan seluruh salah saji Factual, Judgmental, dan Projected di atas Clearly Trivial (3–5% OM). Pisahkan Corrected (AJE/RJE) vs Uncorrected (PAJE/SAD). Uji agregat Uncorrected Misstatements (termasuk dampak carryover PY — Iron Curtain & Rollover!) secara kuantitatif (< OM) & kualitatif (apakah membalik laba jadi rugi, melanggar covenant, atau memicu bonus direksi?). Lampirkan daftar SAD di MRL (D9)!',
      },
    ],
    redFlags: [
      'Klien menolak memberikan Full GL atau hanya memberi summary bulanan (scope limitation serius pada SA 240!).',
      'Vendor terbesar ternyata dimiliki istri/keluarga Direktur Utama tanpa diungkap sebagai Pihak Berelasi.',
      'Management Bias: klien hanya mau membukukan AJE yang menaikkan laba, dan menolak AJE yang menurunkan laba (selective correction!).',
    ],
    reviewNotes: [
      'Sampling JET dilakukan tanpa membuktikan kelengkapan populasi GL terhadap TB (selisih Rp0)!',
      'Lupa mengungkapkan Kompensasi Personel Manajemen Kunci (KMP) di Catatan Pihak Berelasi.',
      'Subsequent Events hanya dicek sampai 20 Januari padahal opini baru tanda tangan 25 Maret (bolong 2 bulan!).',
      'Ada pembayaran ke Law Firm di GL tapi tidak dikirimkan Konfirmasi Legal.',
    ],
    ajeExamples: [
      {
        title: 'AJE-27 · Pengakuan Provisi Gugatan Hukum (Tipe I Adjusting Event — PSAK 237)',
        lines: [
          { side: 'Dr', account: 'Beban Kerugian Litigasi / Klaim Hukum', amount: '4.000.000.000' },
          { side: 'Cr', account: 'Provisi Liabilitas Hukum (Liabilitas Lancar)', amount: '4.000.000.000' },
        ],
      },
    ],
  },
  {
    id: 'investasi-properti',
    kkpIndex: 'D1.I',
    pbcFolder: 'Data PBC / F. Investasi & Properti Investasi',
    auditorFolder: 'Data Auditor / 5. Confirmation & D11 Pakar KJPP',
    name: 'Investasi Efek & Properti Investasi',
    english: 'Investments & Investment Properties',
    category: 'Aset Tidak Lancar',
    riskLevel: 'Tinggi (Fair Value Level 1–3 & Klasifikasi)',
    assertions: ['Existence', 'Rights & Obligations', 'Valuation (Fair Value / Equity Method)', 'Classification', 'Presentation'],
    standards: ['PSAK 109', 'PSAK 113', 'PSAK 228', 'PSAK 240', 'ISAK 331'],
    quickSteps: [
      'Dapatkan daftar lengkap seluruh Investasi Efek (Saham, Obligasi, Reksa Dana), Penyertaan Entitas Asosiasi (20%–50%), dan Properti Investasi (tanah/gedung disewakan).',
      'Verifikasi kepemilikan fisik/kustodian: Konfirmasi langsung ke KSEI / Bank Kustodian / Manajer Investasi serta cek sertifikat SHM/SHGB asli!',
      'Tentukan klasifikasi PSAK 109: Amortized Cost (SPPI + Hold to Collect), FVOCI, atau FVTPL — lalu cocokkan Nilai Wajar 31 Des ke harga penutupan BEI / IBPA / NAB OJK.',
      'Untuk Entitas Asosiasi (20%–50%, PSAK 228): rekalkulasi Metode Ekuitas (% kepemilikan × Laba/Rugi & OCI asosiasi) dari LK Entitas Asosiasi!',
      'Untuk Properti Investasi (PSAK 240 & ISAK 331): pastikan pemisahan dari Aset Tetap (dipakai sendiri) & evaluasi laporan penilai KJPP (SA 500) bila memakai Model Nilai Wajar.',
    ],
    deepProcedures: [
      {
        code: 'A',
        title: 'Klasifikasi & Valuasi Instrumen Keuangan (PSAK 109 & PSAK 113)',
        detail:
          'Uji Business Model & tes SPPI untuk obligasi/surat utang. Verifikasi Hierarki Nilai Wajar PSAK 113: Level 1 (harga kuotasi BEI/pasar aktif — cek langsung di Bloomberg/IDX 30 Des!), Level 2 (kurva yield IBPA), Level 3 (DCF/unobservable inputs — wajib uji sensitivitas & reviu Pakar!). Pastikan unrealized gain/loss FVTPL masuk P&L, sedangkan FVOCI masuk OCI.',
      },
      {
        code: 'B',
        title: 'Investasi pada Entitas Asosiasi & Ventura Bersama (PSAK 228)',
        detail:
          'Cek akta pendirian/RUPST untuk membuktikan pengaruh signifikan (umumnya 20%–50%). Dapatkan LK Entitas Asosiasi (idealnya audited) & rekalkulasi Bagian Laba/Rugi Entitas Asosiasi. Pastikan dividen yang diterima dari asosiasi mengurangi nilai tercatat investasi (BUKAN jadi Pendapatan Dividen di Laba Rugi!).',
      },
      {
        code: 'C',
        title: 'Properti Investasi (PSAK 240 & ISAK 331) & Evaluasi KJPP',
        detail:
          'Gedung yang disewakan ke pihak ketiga = Properti Investasi (PSAK 240); dipakai operasional sendiri = Aset Tetap (PSAK 216); dibangun untuk dijual = Persediaan (PSAK 202). Jika klien memilih Model Nilai Wajar, TIDAK disusutkan — selisih nilai wajar masuk P&L! Evaluasi kompetensi, objektivitas, & asumsi (yield/cap rate/harga pembanding) laporan KJPP sesuai SA 500.',
      },
      {
        code: 'D',
        title: 'Uji Penurunan Nilai Investasi & Pengungkapan CALK (PSAK 107/113)',
        detail:
          'Untuk investasi pada saham tidak tercatat atau asosiasi yang terus merugi, lakukan uji impairment (PSAK 236). Pastikan tabel hierarki Nilai Wajar Level 1–3 dan aset yang dijaminkan diungkapkan lengkap di CALK.',
      },
    ],
    redFlags: [
      'Mengubah klasifikasi gedung dari Aset Tetap ke Properti Investasi Model Nilai Wajar tepat di Desember untuk menciptakan "laba revaluasi kertas" di P&L tanpa perubahan penggunaan fisik!',
      'Mencatat dividen dari Entitas Asosiasi (metode ekuitas) sebagai Pendapatan Lain-lain di P&L (double counting laba!).',
      'Investasi saham/obligasi swasta (Level 3) pada perusahaan afiliasi yang sebenarnya bangkrut tetapi tetap dinilai pada harga perolehan.',
    ],
    reviewNotes: [
      'Harga pasar saham per 31 Des memakai tanggal 20 Des, bukan hari bursa terakhir Desember.',
      'Lupa menguji laporan KJPP (kompetensi izin OJK/Kemenkeu, metode penilaian, dan tanggal penilaian) di KKP D11.',
      'Dividen dari asosiasi tidak mengeliminasi saldo investasi metode ekuitas.',
    ],
    ajeExamples: [
      {
        title: 'AJE-28 · Penyesuaian Nilai Wajar Investasi Efek FVTPL per 31 Des (PSAK 109)',
        lines: [
          { side: 'Dr', account: 'Kerugian Belum Terealisasi Nilai Wajar Efek (P&L)', amount: '215.000.000' },
          { side: 'Cr', account: 'Investasi Jangka Pendek — Efek Diukur pada FVTPL', amount: '215.000.000' },
        ],
      },
    ],
  },
  {
    id: 'aset-takberwujud',
    kkpIndex: 'D1.K',
    pbcFolder: 'Data PBC / G. Aset Takberwujud & Goodwill',
    auditorFolder: 'Data Auditor / D10-D11 Valuasi Impairment',
    name: 'Aset Takberwujud, Software & Goodwill',
    english: 'Intangible Assets & Goodwill',
    category: 'Aset Tidak Lancar',
    riskLevel: 'Tinggi (Kapitalisasi R&D & Impairment Goodwill)',
    assertions: ['Existence', 'Valuation & Allocation (Impairment)', 'Rights & Obligations', 'Classification'],
    standards: ['PSAK 238', 'PSAK 103', 'PSAK 236', 'SA 540'],
    quickSteps: [
      'Minta daftar Aset Takberwujud (Software ERP, Lisensi, Paten, Hak Merek, Goodwill) beserta jadwal amortisasi & tie-out ke TB.',
      'Vouching seluruh penambahan baru: pisahkan tegas Biaya Riset (WAJIB BEBAN LANGSUNG!) vs Biaya Pengembangan (hanya boleh dikapitalisasi bila penuhi 6 kriteria PSAK 238 par. 57!).',
      'Rekalkulasi beban amortisasi untuk aset berumur terbatas (software/lisensi) dan pastikan klop ke Laba Rugi.',
      'Untuk Goodwill & Aset Takberwujud berumur tak terbatas: DILARANG diamortisasi — WAJIB dilakukan Uji Penurunan Nilai (Impairment Test — PSAK 236) SETIAP TAHUN!',
      'Cek apakah ada biaya training karyawan, biaya iklan/branding, atau biaya maintenance ERP rutin yang keliru dikapitalisasi (usulkan AJE ke Beban!).',
    ],
    deepProcedures: [
      {
        code: 'A',
        title: 'Uji 6 Kriteria Kapitalisasi Pengembangan & Software (PSAK 238)',
        detail:
          'Pengeluaran pengembangan/pembuatan software internal hanya boleh dikapitalisasi jika memenuhi SELURUH 6 syarat: (1) Kelayakan teknis, (2) Niat menyelesaikan, (3) Kemampuan menggunakan/menjual, (4) Manfaat ekonomi masa depan terukur, (5) Sumber daya tersedia, (6) Biaya dapat diukur andal. Biaya riset awal, biaya pelatihan user ERP, biaya migrasi data/maintenance rutin, dan goodwill yang dihasilkan secara internal DILARANG KERAS dikapitalisasi!',
      },
      {
        code: 'B',
        title: 'Audit Goodwill & Purchase Price Allocation / PPA (PSAK 103)',
        detail:
          'Goodwill hanya boleh muncul dari Kombinasi Bisnis (akuisisi pihak ketiga — PSAK 103). Vouching perhitungan Goodwill = Imbalan Dialihkan + NCI − Nilai Wajar Aset Neto Teridentifikasi. (Ingat: akuisisi Entitas Sepengendali pakai PSAK 338 — selisih masuk APIC Ekuitas, BUKAN Goodwill!).',
      },
      {
        code: 'C',
        title: 'Annual Goodwill Impairment Test (PSAK 236 & SA 540)',
        detail:
          'Goodwill wajib dialokasikan ke Unit Penghasil Kas (CGU) dan diuji tiap tahun tanpa menunggu indikator! Bandingkan Carrying Amount CGU vs Recoverable Amount (Value in Use DCF atau FVLCD). Uji keras asumsi manajemen: pertumbuhan pendapatan (growth rate), terminal growth (tidak boleh melebihi inflasi/GDP jangka panjang!), dan tingkat diskonto WACC (libatkan valuator KAP bila material!). Kerugian impairment Goodwill TIDAK PERNAH boleh dibalik di tahun berikutnya!',
      },
    ],
    redFlags: [
      'Startup/Perusahaan mengkapitalisasi 100% gaji tim IT & biaya iklan akuisisi pelanggan (CAC) sebagai Aset Takberwujud agar laba/EBITDA terlihat tinggi!',
      'Anak usaha yang diakuisisi terus merugi selama 3 tahun berturut-turut, namun Goodwill Rp50 Miliar tidak pernah di-impair dengan memakai proyeksi DCF "hockey-stick" yang tak masuk akal!',
      'Mengakui Goodwill pada transaksi akuisisi sesama perusahaan satu grup pemilik yang sama (seharusnya PSAK 338 → Ekuitas!).',
    ],
    reviewNotes: [
      'Klien masih mengamortisasi Goodwill 5 tahun (melanggar PSAK 238/236 — Goodwill tidak diamortisasi, melainkan uji impairment tahunan!).',
      'Biaya training karyawan & go-live support ERP ikut dikapitalisasi ke Aset Software.',
      'Uji DCF Impairment tidak memuat analisis sensitivitas (jika WACC naik +1% atau growth turun −2%).',
    ],
    ajeExamples: [
      {
        title: 'AJE-29 · Pembebanan Biaya Riset & Training ERP yang Keliru Dikapitalisasi (PSAK 238)',
        lines: [
          { side: 'Dr', account: 'Beban Riset, Pelatihan & Pemeliharaan IT', amount: '275.000.000' },
          { side: 'Cr', account: 'Aset Takberwujud — Perangkat Lunak (Software)', amount: '275.000.000' },
        ],
      },
      {
        title: 'AJE-30 · Pengakuan Kerugian Penurunan Nilai Goodwill (PSAK 236)',
        lines: [
          { side: 'Dr', account: 'Kerugian Penurunan Nilai Goodwill (P&L)', amount: '1.500.000.000' },
          { side: 'Cr', account: 'Goodwill (Aset Tidak Lancar)', amount: '1.500.000.000' },
        ],
      },
    ],
  },
  {
    id: 'konsolidasi-grup',
    kkpIndex: 'D2',
    pbcFolder: 'Data PBC / Consolidation Package & LK Entitas Anak',
    auditorFolder: 'Current File / D2.A–D2.D Group Audit & Consolidation',
    name: 'Konsolidasi Laporan Keuangan Grup & Eliminasi',
    english: 'Group Audit & Consolidation (SA 600 / PSAK 110)',
    category: 'Area Kritis Signing Partner',
    riskLevel: 'Sangat Tinggi (Eliminasi Intercompany, NCI & Goodwill)',
    assertions: ['Completeness (Scope Anak)', 'Accuracy & Valuation (Eliminasi & NCI)', 'Classification', 'Presentation'],
    standards: ['SA 600', 'PSAK 110', 'PSAK 103', 'PSAK 338', 'PSAK 221'],
    quickSteps: [
      'Pahami struktur grup (Induk + seluruh Entitas Anak >50% atau pengendalian de facto PSAK 110) & tentukan Significant Components serta Component Materiality (SA 600).',
      'Kirim Group Audit Instructions (D2.B) kepada auditor komponen bila anak usaha diaudit KAP lain/tim lain.',
      'Verifikasi kertas kerja konsolidasi (D2.C): Saldo Induk + Saldo Anak 100% + Jurnal Eliminasi = Saldo Konsolidasi (cek kebijakan akuntansi & tanggal buku seragam!).',
      'Uji 4 Jurnal Eliminasi Wajib (D2.D): (1) Investasi Induk vs Ekuitas Anak + NCI + Goodwill; (2) Piutang vs Utang Intercompany (HARUS Rp0 neto!); (3) Penjualan vs Pembelian Intercompany; (4) Laba Belum Terealisasi (Unrealized Profit) di Persediaan / Aset Tetap Akhir!',
      'Cek alokasi Laba/Rugi & Ekuitas kepada Kepentingan Nonpengendali (NCI) serta transaksi akuisisi sepengendali (PSAK 338).',
    ],
    deepProcedures: [
      {
        code: 'A',
        title: 'Penentuan Pengendalian (Control — PSAK 110) & Ruang Lingkup Grup (SA 600)',
        detail:
          'Pengendalian bukan hanya >50% saham! Cek 3 elemen PSAK 110: (1) Kekuasaan (Power), (2) Eksposur imbal hasil variabel, (3) Kemampuan memengaruhi imbal hasil — waspadai Special Purpose Entity (SPV) yang sengaja dibuat di bawah 50% untuk menyembunyikan utang (Skandal Enron!). Tetapkan Component Materiality di bawah Overall Materiality Grup (SA 600).',
      },
      {
        code: 'B',
        title: 'Rekonsiliasi & Eliminasi Saldo/Transaksi Intercompany (Harus Klop Rp0!)',
        detail:
          'Buat Intercompany Matrix: Piutang PT Induk ke PT Anak A WAJIB sama persis dengan Utang PT Anak A ke PT Induk! Selisih biasanya berasal dari kas/barang dalam perjalanan (cutoff!) atau perbedaan kurs valas — selesaikan dulu sebelum dieliminasi. Eliminasi 100% Penjualan Intercompany vs HPP/Pembelian Intercompany, Dividen Intercompany, dan Bunga Pinjaman Intercompany!',
      },
      {
        code: 'C',
        title: 'Eliminasi Unrealized Profit dalam Persediaan Akhir & Aset Tetap (Jebakan #1 Junior!)',
        detail:
          'Contoh Nyata: PT Induk menjual barang dagang (HPP Rp600 jt) ke PT Anak seharga Rp1.000 jt (laba Rp400 jt). Per 31 Des, 40% barang tersebut MASIH ADA di gudang PT Anak (belum terjual ke pihak luar!). Secara konsolidasi grup, laba 40% × Rp400 jt = Rp160 jt BELUM TEREALISASI → wajib dieliminasi (Dr. COGS Rp160 jt / Cr. Persediaan Rp160 jt) + akui dampak Pajak Tangguhan (DTA 22% × Rp160 jt = Rp35,2 jt)!',
      },
      {
        code: 'D',
        title: 'Kepentingan Nonpengendali (NCI), PSAK 103 vs PSAK 338 & Translasi Anak Valas',
        detail:
          'Jika PT Induk memiliki 80% PT Anak, maka 20% Laba Bersih & Ekuitas PT Anak dialokasikan ke NCI (untuk penjualan Upstream Anak → Induk, Unrealized Profit juga mengurangi bagian NCI 20%!). Pada transaksi akuisisi Entitas Sepengendali (pemilik akhir sama), gunakan PSAK 338 (Pooling of Interests → selisih masuk APIC Ekuitas, BUKAN Goodwill!). Anak usaha bermata uang fungsional USD ditranslasikan ke IDR: Aset/Liabilitas pakai Kurs Penutup 31 Des, Laba Rugi pakai Kurs Rata-Rata, selisih translasi masuk OCI (PSAK 221).',
      },
    ],
    redFlags: [
      'Saldo Piutang/Utang Intercompany tidak cocok (Rp3 M di buku Induk, Rp1,8 M di buku Anak) lalu dipaksa hilang dengan membuang selisihnya ke "Beban Lain-lain"!',
      'Penjualan intercompany Rp50 Miliar lupa dieliminasi sehingga Omzet Konsolidasi tampak membengkak palsu!',
      'Lupa mengeliminasi Unrealized Profit atas persediaan/aset tetap yang masih ada di dalam grup per 31 Des.',
    ],
    reviewNotes: [
      'Kertas kerja konsolidasi tidak menampilkan kolom eliminasi Debit/Kredit yang balance (Total Dr Eliminasi ≠ Total Cr Eliminasi!).',
      'Lupa memperhitungkan dampak Pajak Tangguhan (PSAK 212) dari jurnal eliminasi Unrealized Profit persediaan!',
      'Tidak ada Group Audit Instructions atau reviu atas KKP auditor komponen (melanggar SA 600!).',
    ],
    ajeExamples: [
      {
        title: 'ELIM-01 · Eliminasi Investasi PT Induk (80%) vs Ekuitas PT Anak (Saat Akuisisi + NCI 20%)',
        lines: [
          { side: 'Dr', account: 'Modal Saham & Saldo Laba PT Anak (100%)', amount: '10.000.000.000' },
          { side: 'Dr', account: 'Goodwill (Kelebihan Harga Akuisisi di Atas Nilai Wajar Neto)', amount: '1.200.000.000' },
          { side: 'Cr', account: 'Investasi pada Entitas Anak (Buku PT Induk — 80%)', amount: '9.200.000.000' },
          { side: 'Cr', account: 'Kepentingan Nonpengendali / NCI (20%)', amount: '2.000.000.000' },
        ],
      },
      {
        title: 'ELIM-02 · Eliminasi Penjualan Intercompany & Unrealized Profit Persediaan Akhir (40% Sisa Stok)',
        lines: [
          { side: 'Dr', account: 'Pendapatan Penjualan Intercompany', amount: '1.000.000.000' },
          { side: 'Cr', account: 'Beban Pokok Penjualan (COGS)', amount: '840.000.000' },
          { side: 'Cr', account: 'Persediaan (Eliminasi Unrealized Profit 40% × Rp400 jt)', amount: '160.000.000' },
        ],
      },
    ],
  },
  {
    id: 'transfer-pricing',
    kkpIndex: 'D7.TP',
    pbcFolder: 'Data PBC / M. Pihak Berelasi & TP Documentation (MF/LF)',
    auditorFolder: 'Current File / D7 Related Parties & D1.U Tax Exposure',
    name: 'Transfer Pricing & Transaksi Afiliasi (PMK 172/2023)',
    english: 'Transfer Pricing & Arm\'s Length Principle (ALP)',
    category: 'Area Kritis Signing Partner',
    riskLevel: 'Sangat Tinggi (Koreksi Pajak DJP, Deemed Dividend & ISAK 123)',
    assertions: ['Accuracy & Valuation (Arm\'s Length)', 'Completeness (Disclosure PSAK 224)', 'Existence (Benefit Test)', 'Presentation'],
    standards: ['PMK 172/2023', 'OECD TP Guidelines', 'PSAK 224', 'ISAK 123', 'SA 550', 'PMK 169/2015 (DER 4:1)'],
    quickSteps: [
      'Identifikasi seluruh transaksi afiliasi (jual-beli barang, jasa manajemen/management fee, royalti merek/IP, pinjaman pemegang saham/intercompany loan) & cocokkan dengan Lampiran Khusus 3A/3B SPT Badan!',
      'Cek kewajiban TP Doc (PMK 172/2023): jika Omzet PY > Rp50 M, ATAU transaksi afiliasi barang > Rp20 M, ATAU jasa/bunga/royalti > Rp5 M, ATAU afiliasi di negara tax haven (tarif pajak < 22%) → WAJIB punya Master File & Local File (tersedia maks 4 bulan pasca akhir tahun buku)!',
      'Evaluasi kewajaran harga (Arm\'s Length Principle / ALP) menggunakan 5 Metode TP: CUP, RPM, CPM, TNMM, atau PSM — pastikan margin klien berada di dalam Rentang Kewajaran (Interquartile Range Q1–Q3) perusahaan pembanding!',
      'Untuk Management Fee / Jasa Intra-Grup & Royalti: WAJIB uji Benefit Test (apakah jasa benar-benar ada wujudnya, memberi manfaat ekonomis nyata, dan bukan Shareholder Activity / duplikasi)!',
      'Cek Thin Capitalization (PMK 169/2015 — rasio Utang : Modal maks 4:1) & pinjaman pemegang saham tanpa bunga (risiko koreksi bunga wajar + Secondary Adjustment Deemed Dividend PPh 26/23!). Evaluasi eksposur sengketa pajak sesuai ISAK 123!',
    ],
    deepProcedures: [
      {
        code: 'A',
        title: 'Ambang Batas Wajib TP Documentation di Indonesia (PMK 172/2023)',
        detail:
          'PMK 172/2023 (mencabut PMK 213/2016) mewajibkan WP menyelenggarakan Dokumen Induk (Master File) & Dokumen Lokal (Local File) dengan prinsip Ex-Ante (berdasarkan data yang tersedia SAAT transaksi dilakukan) apabila memenuhi salah satu ambang: (1) Peredaran bruto PY > Rp50 Miliar; (2) Transaksi afiliasi barang berwujud > Rp20 Miliar; (3) Transaksi jasa, pembayaran bunga, pemanfaatan barang takberwujud/royalti > Rp5 Miliar; atau (4) Transaksi dengan pihak afiliasi di yurisdiksi tarif PPh lebih rendah dari Indonesia (22%). Laporan per Negara (CbCR) wajib bila omzet konsolidasi grup ≥ Rp11 Triliun!',
      },
      {
        code: 'B',
        title: '5 Metode Penentuan Harga Transfer (OECD & PMK 172/2023)',
        detail:
          '1) CUP (Comparable Uncontrolled Price): bandingkan langsung harga barang/bunga identik dengan pihak independen (paling kuat untuk komoditas & pinjaman!). 2) RPM (Resale Price Method): cocok untuk distributor murni (menguji Gross Margin). 3) CPM (Cost Plus Method): cocok untuk pabrikan kontrak (Contract Manufacturer). 4) TNMM (Transactional Net Margin Method): paling populer di Indonesia — membandingkan Net Profit Indicator (ROS / Mark-up on Total Cost / ROA) terhadap rentang kuartil Q1–Q3 database pembanding (Orbis/Oriana). 5) PSM (Profit Split Method): untuk transaksi sangat terintegrasi dengan aset takberwujud unik (IP bersama).',
      },
      {
        code: 'C',
        title: 'Uji Khusus Jasa Intra-Grup (Management Fee), Royalti & Pinjaman Afiliasi',
        detail:
          'Objek koreksi #1 DJP di Indonesia adalah Management Fee ke Induk di Singapura/Jepang/Eropa! Auditor wajib memeriksa bukti 3-Tahap: (1) Eksistensi nyata (deliverables, email, risalah rapat, bukan sekadar invoice!), (2) Manfaat ekonomis langsung bagi anak usaha Indonesia (bukan biaya pengawasan pemilik / Shareholder Activity), (3) Dasar alokasi wajar (cost pool + allocation key). Untuk pinjaman afiliasi, cek batas DER 4:1 (PMK 169/2015) — bunga atas kelebihan utang > 4:1 adalah koreksi fiskal positif!',
      },
      {
        code: 'D',
        title: 'Koreksi Primer, Koreksi Sekunder (Deemed Dividend!) & Dampak Audit (ISAK 123)',
        detail:
          'Di bawah PMK 172/2023, jika DJP mengoreksi harga transfer (misal Management Fee Rp5 M dikoreksi karena gagal Benefit Test — Primary Adjustment → PPh Badan naik Rp1,1 M + sanksi), maka aliran dana Rp5 M ke induk luar negeri otomatis dianggap sebagai Pembagian Laba Terselubung (Secondary Adjustment = Deemed Dividend!) yang dikenakan PPh Pasal 26 (20% atau tarif P3B/Tax Treaty)! Jika klien sedang diperiksa/punya eksposur tinggi, auditor wajib mengevaluasi pengakuan Provisi / Pengungkapan Ketidakpastian Pajak sesuai ISAK 123 & PSAK 237!',
      },
    ],
    redFlags: [
      'Klien membayar Management Fee atau Royalti 5% dari omzet ke Induk Luar Negeri padahal klien di Indonesia terus merugi 4 tahun berturut-turut!',
      'Tidak memiliki Local File / Master File padahal transaksi afiliasi Rp80 Miliar (sanksi & penetapan sepihak DJP!).',
      'Pinjaman dari Pemegang Saham berbunga 0% tanpa memenuhi syarat pengecualian PP 94/2010 (risiko koreksi bunga wajar) atau DER melebihi 4:1 (PMK 169/2015).',
      'Klaim di CALK berbunyi "Transaksi pihak berelasi dilakukan pada syarat wajar (arm\'s length)" TANPA ada bukti TP Doc/benchmarking (DILARANG keras oleh PSAK 224 par. 23!).',
    ],
    reviewNotes: [
      'CALK mencantumkan klaim "arm\'s length" padahal klien tidak pernah membuat TP Documentation — melanggar PSAK 224 par. 23!',
      'Tidak mencocokkan total transaksi pihak berelasi di CALK (D7) dengan Lampiran 3A SPT Badan (D1.U).',
      'Lupa menguji rasio DER 4:1 (PMK 169/2015) pada perusahaan dengan utang afiliasi besar sehingga PPh Badan kurang hitung!',
    ],
    ajeExamples: [
      {
        title: 'AJE-31 · Pengakuan Provisi Eksposur Koreksi Transfer Pricing (ISAK 123 — Probable DJP Adjustment)',
        lines: [
          { side: 'Dr', account: 'Beban Pajak Penghasilan — Ketidakpastian Pajak (ISAK 123)', amount: '1.100.000.000' },
          { side: 'Cr', account: 'Utang / Provisi Pajak Penghasilan (Liabilitas Pajak Kini)', amount: '1.100.000.000' },
        ],
      },
    ],
  },
];
