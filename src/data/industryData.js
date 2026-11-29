// Panduan Audit Lengkap 12 Industri Utama Indonesia (Disusun Partner Audit & Dosen Audit)
// Menjelaskan Akun Wajib, Akun yang TIDAK ADA/Tidak Relevan, PSAK & Pajak Khusus, Fraud Radar, & Prosedur Lapangan

export const INDUSTRY_CATEGORIES = [
  'Semua',
  'Jasa & Operasional',
  'Dagang & Konsumer',
  'Produksi & Sumber Daya',
  'Properti, Konstruksi & Keuangan',
];

export const INDUSTRY_PLAYBOOKS = [
  {
    id: 'logistik',
    name: 'Logistik, Freight Forwarding & Ekspedisi',
    category: 'Jasa & Operasional',
    badge: 'No Inventory!',
    notApplicableAccounts: [
      'Persediaan Barang Dagang (D1.G) — TIDAK ADA! (Kecuali suku cadang/ban/oli habis pakai yang sifatnya perlengkapan/supplies).',
      'COGS Manufaktur (Raw Material / WIP) — Diganti menjadi Beban Langsung Operasional (BBM, Tol, Sewa Armada, Freight Cost, Subkontraktor).',
    ],
    criticalAccounts: [
      'D1.J · Aset Tetap Armada (Truk/Kapal/Kontainer) & Sewa ROU (PSAK 116)',
      'D1.W · Pendapatan Jasa Pengiriman (Over-Time vs Point-in-Time & Agent vs Principal PSAK 115)',
      'D1.H / D1.D · Uang Jalan Sopir (Kas Bon / Advances to Drivers)',
      'D1.N / D1.P · Utang Subkontraktor, Biaya Pelabuhan & SURL!',
      'D1.U · PPh Pasal 23 Jasa Ekspedisi/Sewa & PPh Final Pasal 15 Pelayaran (1,2%)!',
    ],
    specialStandards: ['PSAK 115 (Principal vs Agent)', 'PSAK 116 (Sewa Truk/Gudang)', 'PSAK 216 (Overhaul/Docking)', 'PPh Final Ps. 15 (1,2%) & PPh 23'],
    topRisks: [
      'Pendapatan dicatat GROSS padahal perusahaan hanya Freight Forwarder / Agen (seharusnya NET komisi sesuai PSAK 115 — EM-2!).',
      'Cutoff Pengiriman (Goods in Transit 31 Des): kapal/truk berangkat 29 Des, tiba 3 Jan — apakah sudah diakui 100% di Des atau proporsional Over-Time?',
      'Uang Jalan Sopir (Kas Bon) menumpuk berbulan-bulan di Aset padahal uangnya sudah habis untuk BBM/tol/pungli (overstatement aset!).',
      'Tagihan pelabuhan, demurrage, dan vendor subkontraktor terlambat datang di Januari sehingga beban 2025 kurang catat (understatement AP!).',
    ],
    fieldProcedures: [
      'Uji kontrak Freight Forwarding: cek siapa yang menanggung risiko kerusakan barang & penentuan harga untuk menentukan Principal (Gross) vs Agent (Net) sesuai PSAK 115.',
      'Vouching Cutoff akhir tahun menggunakan Bill of Lading (B/L), Airway Bill (AWB), & Proof of Delivery (POD) 5 hari sebelum & sesudah 31 Des.',
      'Aging Uang Jalan Sopir: seluruh kas bon > 30 hari yang belum dipertanggungjawabkan wajib dicek realisasinya & direklas ke Beban (AJE)!',
      'SURL Ekstra Ketat (D1.N): telusuri pembayaran ke shipping line, pelabuhan, & subkontraktor pada Januari–Februari untuk menangkap biaya pengiriman Desember.',
      'Cek Pajak Khusus: perusahaan pelayaran dalam negeri wajib PPh Final Pasal 15 (1,2% dari omzet bruto), bukan PPh Badan 22% biasa!',
    ],
    ajeExample: {
      title: 'AJE Khas Logistik · Penyelesaian Uang Jalan Sopir Desember yang Belum Di-LPJ',
      lines: [
        { side: 'Dr', account: 'Beban BBM, Tol & Operasional Armada', amount: '185.000.000' },
        { side: 'Cr', account: 'Uang Muka Operasional / Kas Bon Sopir', amount: '185.000.000' },
      ],
    },
  },
  {
    id: 'restoran-fnb',
    name: 'Restoran, F&B, Café Chain & Hospitality',
    category: 'Dagang & Konsumer',
    badge: 'Cash/QRIS & PB1!',
    notApplicableAccounts: [
      'Piutang Usaha B2B Jangka Panjang — Umumnya sangat kecil (penjualan ritel tunai/QRIS/EDC/Aggregator; piutang utama justru Piutang GoFood/GrabFood/ShopeeFood & Piutang EDC Bank!).',
      'Work-in-Progress (WIP) Pabrikasi Berat — Bahan makanan langsung diolah hari itu juga (perishable).',
    ],
    criticalAccounts: [
      'D1.D · Rekonsiliasi Kas Gerai, POS System, EDC, QRIS & Settlement Aggregator (GoFood/Grab/Shopee)',
      'D1.G · Persediaan Bahan Baku Perishable (Daging/Susu/Kopi) & Analisis Food Cost % (25%–38%)',
      'D1.J · Sewa Ruko/Mall (PSAK 116 ROU + Variable Lease % Omzet) & Leasehold Improvement',
      'D1.U · Pajak Restoran Daerah (PB1 10% — BUKAN PPN!) + Service Charge & Tip Karyawan',
      'D1.W · Voucher, Gift Card & Loyalty Points (Contract Liability PSAK 115)',
    ],
    specialStandards: ['PSAK 115 (Voucher/Loyalty)', 'PSAK 116 (Sewa Mall + Variable Rent)', 'PSAK 202 (Spoilage/Waste)', 'UU HKPD — PB1 10%'],
    topRisks: [
      'Skimming / Pencurian Kas Gerai: kasir tidak mencetak struk POS atau melakukan void transaksi fiktif di akhir shift!',
      'Salah Catat Komisi Aggregator (GoFood/GrabFood 20%): mencatat net kas masuk sebagai omzet (understatement revenue & beban komisi) atau tidak mencocokkan piutang settlement H+2.',
      'PB1 10% (Pajak Daerah) keliru masuk ke Pendapatan atau tidak disetor ke Pemda tepat waktu.',
      'Sewa gerai mall 3–5 tahun + biaya renovasi (Leasehold Improvement) tidak diakui sebagai ROU Asset PSAK 116 & tidak menghitung estimasi biaya bongkar (Provision Dismantling PSAK 237)!',
    ],
    fieldProcedures: [
      'Rekonsiliasi 4-Arah Penjualan Harian (D1.W): Laporan Z-Report POS = Setoran Tunai + Settlement EDC/QRIS + Settlement GoFood/GrabFood + PB1 10%!',
      'Prosedur Analitis Food Cost % (HPP / Omzet) per gerai: lonjakan Food Cost > 3–5% di 1 gerai adalah indikator kuat pencurian bahan baku atau skimming penjualan!',
      'Surprise Cash Opname di gerai & Stock Opname bahan baku bernilai tinggi (kopi, daging, alkohol) pada malam 31 Des.',
      'Uji Kontrak Sewa Mall (D1.J): pisahkan Fixed Rent (masuk ROU PSAK 116) vs Variable Rent berbasis % omzet (langsung jadi beban sesuai PSAK 116 par. 38)!',
      'Cek Liability Voucher / Poin Pelanggan yang belum ditukar per 31 Des (wajib jadi Pendapatan Diterima di Muka!).',
    ],
    ajeExample: {
      title: 'AJE Khas F&B · Gross-Up Omzet Rp1.200 jt, Komisi 20% & PB1 10% dari Penerimaan Neto Rp1.080 jt',
      lines: [
        { side: 'Dr', account: 'Beban Komisi Platform Online (20%)', amount: '240.000.000' },
        { side: 'Cr', account: 'Pendapatan Penjualan Restoran (Gross-Up)', amount: '120.000.000' },
        { side: 'Cr', account: 'Utang Pajak Daerah — PB1 10%', amount: '120.000.000' },
      ],
    },
  },
  {
    id: 'manufaktur',
    name: 'Manufaktur & Pabrikasi (Factory)',
    category: 'Produksi & Sumber Daya',
    badge: 'WIP & Overhead',
    notApplicableAccounts: [
      'Aset Biologis (PSAK 241) atau Cadangan Tambang (PSAK 106) — Tidak relevan kecuali terintegrasi hulu.',
    ],
    criticalAccounts: [
      'D1.G · Persediaan 3 Tahap: Bahan Baku (RM), Barang Dalam Proses (WIP), & Barang Jadi (FG) + Costing',
      'D1.J · Mesin Pabrik, Capital Work-in-Progress (CIP), Depresiasi ke COGS & Impairment Mesin Idle (PSAK 236)',
      'D1.X · Beban Pokok Produksi (COGS): Alokasi Factory Overhead (FOH) & Normal Capacity (PSAK 202)',
      'D1.S · Imbalan Kerja Buruh Pabrik (PSAK 219 — populasi besar!)',
    ],
    specialStandards: ['PSAK 202 (Alokasi FOH Normal Capacity & LCNRV)', 'PSAK 216 (Mesin & CIP)', 'PSAK 236 (Impairment)', 'PSAK 219'],
    topRisks: [
      'Kapitalisasi Abnormal Waste / Biaya Mesin Menganggur (Idle Capacity) ke nilai Persediaan agar HPP turun dan laba naik (melanggar PSAK 202 par. 13 & 16!).',
      'Penilaian persentase penyelesaian WIP yang dimanipulasi manajemen untuk menggelembungkan stok.',
      'Zombie CIP: mesin sudah produksi komersial sejak Juni tapi masih nongkrong di CIP agar bebas penyusutan.',
      'Stok cacat / produk lama tidak diturunkan ke Net Realizable Value (NRV).',
    ],
    fieldProcedures: [
      'Hadir 100% Stock Opname (Sheet-to-Floor & Floor-to-Sheet) untuk RM, WIP, & FG; verifikasi tahap penyelesaian WIP bersama kepala produksi.',
      'Uji Standard Costing & Variance Analysis: pastikan selisih abnormal waste & idle capacity dibebankan langsung ke COGS (bukan dikapitalisasi ke stok!).',
      'Uji LCNRV: bandingkan harga perolehan FG dengan harga jual aktual di faktur Januari dikurangi estimasi biaya jual.',
      'Inspeksi fisik pabrik: identifikasi mesin idle/rusak untuk uji impairment (PSAK 236) dan pastikan CIP yang sudah beroperasi mulai disusutkan (BAST!).',
    ],
    ajeExample: {
      title: 'AJE Khas Manufaktur · Pembebanan Idle Capacity & Penurunan Nilai Stok Usang (NRV)',
      lines: [
        { side: 'Dr', account: 'Beban Pokok Penjualan (Idle Capacity & Write-Down NRV)', amount: '310.000.000' },
        { side: 'Cr', account: 'Persediaan Barang Jadi / Cadangan Penurunan Nilai Stok', amount: '310.000.000' },
      ],
    },
  },
  {
    id: 'ritel-distribusi',
    name: 'Perdagangan, Distribusi & Ritel / FMCG',
    category: 'Dagang & Konsumer',
    badge: 'Rebates & Returns',
    notApplicableAccounts: [
      'Work-in-Progress (WIP) & Factory Overhead — Tidak ada proses produksi (hanya beli barang jadi → jual lagi).',
    ],
    criticalAccounts: [
      'D1.G · Persediaan Gudang & Toko, Consignment-In/Out, Shrinkage & Barang Kadaluarsa (FEFO)',
      'D1.W · Channel Stuffing, Retur Penjualan, Diskon Volume & Principal vs Agent',
      'D1.E · Piutang Modern Trade (Indomaret/Alfamart/Hypermart) — sering dipotong Listing Fee & Promo!',
      'D1.N · Rabat / Commercial Income dari Prinsipal (Ingat Skandal Tesco!)',
    ],
    specialStandards: ['PSAK 115 (Variable Consideration / Retur / Rebate)', 'PSAK 202 (NRV & Consignment)', 'PSAK 109 (ECL)'],
    topRisks: [
      'Channel Stuffing: mendorong distributor ambil barang besar-besaran di minggu terakhir Desember dengan janji boleh retur di Januari!',
      'Rabat/Promosi dari pemasok diakui terlalu cepat sebelum target pembelian tercapai (Skandal Tesco!).',
      'Barang konsinyasi milik pemasok (Consignment-In) ikut dihitung dalam stok klien.',
      'Piutang Modern Trade tidak pernah klop karena klien lupa mencatat potongan Trading Term / Listing Fee / Promo dari supermarket.',
    ],
    fieldProcedures: [
      'Review Credit Notes & Retur Penjualan bulan Januari–Februari (D1.W70): lonjakan retur > normal = indikasi kuat Channel Stuffing!',
      'Cek Kontrak Trading Term dengan supermarket (Modern Trade): pastikan potongan promo/listing fee dicatat sebagai pengurang pendapatan (PSAK 115), bukan piutang macet tak tertagih!',
      'Pisahkan tegas Consignment-In (keluarkan!) vs Consignment-Out (masukkan + konfirmasi ke toko!).',
      'Uji tanggal kadaluarsa (expired goods) saat Stock Opname & buat cadangan NRV penuh.',
    ],
    ajeExample: {
      title: 'AJE Khas Distribusi · Pengakuan Provisi Retur Penjualan & Potongan Trading Term',
      lines: [
        { side: 'Dr', account: 'Retur & Potongan Penjualan (Variable Consideration)', amount: '165.000.000' },
        { side: 'Cr', account: 'Liabilitas Pengembalian Dana / Piutang Usaha', amount: '165.000.000' },
      ],
    },
  },
  {
    id: 'konstruksi',
    name: 'Konstruksi, Kontraktor & EPC',
    category: 'Properti, Konstruksi & Keuangan',
    badge: 'Over-Time & PPh Final!',
    notApplicableAccounts: [
      'PPh Badan Tarif Umum 22% (untuk penghasilan jasa konstruksi murni) — Jasa konstruksi dikenakan PPh Final Pasal 4(2) (1,75% s.d. 4% sesuai kualifikasi SBU), sehingga TIDAK membentuk Pajak Tangguhan atas penghasilan finalnya!',
      'Persediaan Barang Jadi Ritel — Material di proyek merupakan biaya kontrak / stok material proyek.',
    ],
    criticalAccounts: [
      'D1.W · Pengakuan Pendapatan Over-Time (Percentage of Completion: Cost-to-Cost vs Opname Fisik PSAK 115)',
      'D1.E · Contract Assets (Tagihan Bruto / Unbilled Revenue) & Piutang Retensi (5%–10%)',
      'D1.N / D1.P · Contract Liabilities (Uang Muka Proyek), Utang Subkon & Provisi Kontrak Merugi (Onerous Contract PSAK 237)',
      'D1.U · PPh Final Jasa Konstruksi Pasal 4(2) & Sertifikat Badan Usaha (SBU)',
    ],
    specialStandards: ['PSAK 115 (Over-Time PoC)', 'PSAK 237 (Onerous Contract)', 'PP 9/2022 (Tarif PPh Final Konstruksi)'],
    topRisks: [
      'Manipulasi RAB (Total Estimated Cost to Complete): mengecilkan estimasi sisa biaya agar % penyelesaian (Actual Cost / Total Est. Cost) terlihat tinggi dan laba naik (Skandal Toshiba!).',
      'Proyek merugi (Total Cost > Nilai Kontrak) tidak langsung diakui 100% kerugiannya sebagai Onerous Contract Provision (PSAK 237).',
      'Variation Order (Pekerjaan Tambah/Kurang) yang belum disetujui tertulis oleh pemilik proyek sudah diakui sebagai pendapatan!',
      'Salah tarif PPh Final karena SBU sudah kadaluarsa (tarif naik menjadi 4%!).',
    ],
    fieldProcedures: [
      'Peroleh jadwal seluruh proyek aktif: Nilai Kontrak, Addendum/VO disetujui, Biaya Aktual, Estimasi Biaya Selesai (RAB), & % Penyelesaian.',
      'Bandingkan % Cost-to-Cost dengan Berita Acara Kemajuan Fisik yang ditandatangani Konsultan Pengawas Independen (selisih tajam = red flag!).',
      'Uji Onerous Contract: setiap proyek dengan proyeksi margin negatif WAJIB diakui kerugiannya penuh saat itu juga!',
      'Rekonsiliasi BAST, Termin Penagihan, Retensi 5%–10%, & cek masa berlaku SBU untuk tarif PPh Final Pasal 4(2).',
    ],
    ajeExample: {
      title: 'AJE Khas Konstruksi · Pengakuan Provisi Proyek Merugi (Onerous Contract PSAK 237)',
      lines: [
        { side: 'Dr', account: 'Beban Pokok Konstruksi — Kerugian Proyek', amount: '450.000.000' },
        { side: 'Cr', account: 'Provisi Kontrak Memberatkan (Liabilitas Lancar)', amount: '450.000.000' },
      ],
    },
  },
  {
    id: 'properti',
    name: 'Properti, Real Estate & Developer',
    category: 'Properti, Konstruksi & Keuangan',
    badge: 'BAST & PSAK 240',
    notApplicableAccounts: [
      'PPh Badan 22% atas Penjualan Unit Properti & Sewa Gedung — Tunduk pada PPh Final Pasal 4(2): 2,5% untuk pengalihan tanah/bangunan dan 10% untuk sewa tanah/bangunan!',
    ],
    criticalAccounts: [
      'D1.W · Pengakuan Pendapatan Unit Rumah/Apartemen (Point-in-Time saat BAST & Syarat PSAK 115!)',
      'D1.G · Persediaan Real Estate (Tanah Sedang Dikembangkan, Bangunan Dalam Konstruksi, Unit Siap Jual)',
      'D1.I · Properti Investasi (Mall/Kantor Disewakan — PSAK 240 Model Biaya vs Nilai Wajar KJPP)',
      'D1.Q · Kapitalisasi Biaya Pinjaman (PSAK 223) selama konstruksi & Hak Tanah HGB (ISAK 336)',
    ],
    specialStandards: ['PSAK 115 (Serah Terima BAST)', 'PSAK 240 & ISAK 331', 'PSAK 223 (Borrowing Costs)', 'ISAK 336 (HGB)'],
    topRisks: [
      'Mengakui pendapatan apartemen/rumah saat tanda tangan PPJB atau saat terima cicilan DP padahal unit BELUM diserahterimakan (BAST)! (Seharusnya masuk Uang Muka Pelanggan / Contract Liability!).',
      'Terus mengkapitalisasi bunga pinjaman bank ke persediaan tanah nganggur (landbank tidak sedang dibangun — melanggar PSAK 223!).',
      'Salah memisahkan Properti Investasi (PSAK 240 — untuk disewakan) vs Persediaan Real Estate (PSAK 202 — untuk dijual) vs Aset Tetap (PSAK 216 — dipakai sendiri).',
    ],
    fieldProcedures: [
      'Vouching 100% pengakuan pendapatan unit properti ke PPJB, bukti pelunasan/akad KPR bank, dan BAST bertanda tangan pembeli di tahun berjalan.',
      'Uji Kapitalisasi Bunga (PSAK 223): stop kapitalisasi segera saat pengembangan fisik dihentikan sementara atau bangunan sudah selesai!',
      'Evaluasi laporan penilai independen (KJPP — SA 500) untuk Properti Investasi model Nilai Wajar & cek kewajaran asumsi cap rate.',
      'Cek eksposur PPh Final 2,5% (penjualan) & 10% (sewa) serta legalitas sertifikat induk/pecah HGB (ISAK 336).',
    ],
    ajeExample: {
      title: 'AJE Khas Developer · Membalik Penjualan Unit yang Belum BAST per 31 Des',
      lines: [
        { side: 'Dr', account: 'Pendapatan Penjualan Apartemen', amount: '1.800.000.000' },
        { side: 'Cr', account: 'Uang Muka Pelanggan (Liabilitas Kontrak)', amount: '1.800.000.000' },
      ],
    },
  },
  {
    id: 'saas-tech',
    name: 'SaaS, Teknologi, E-Commerce & Startup Digital',
    category: 'Jasa & Operasional',
    badge: 'Deferred Rev & GMV!',
    notApplicableAccounts: [
      'Persediaan Fisik Pabrik & Mesin Berat — Umumnya TIDAK ADA (untuk SaaS / Marketplace murni).',
    ],
    criticalAccounts: [
      'D1.W · Deferred Revenue (Langganan Tahunan Over-Time) & GMV vs Take-Rate (Agent vs Principal PSAK 115!)',
      'D1.K · Kapitalisasi Pengembangan Software / Aplikasi Internal (PSAK 238 — 6 Kriteria Ketat!)',
      'D1.X · Promo / Cashback / Subsidi Ongkir (Pengurang Pendapatan vs Beban Marketing PSAK 115!)',
      'D8 · Burn Rate, Runway Kas & Going Concern (SA 570) + ITGC & SOC 1 Cloud (SA 315/402)',
    ],
    specialStandards: ['PSAK 115 (Agent/Principal & Subsidi)', 'PSAK 238 (Software Dev)', 'SA 402 (SOC 1 AWS/GCP)', 'SA 570 (Going Concern)'],
    topRisks: [
      'Marketplace mencatat seluruh GMV (nilai barang seller) sebagai Pendapatan, padahal seharusnya hanya Take-Rate / Komisi 5%–10% (Agent — PSAK 115)!',
      'Pelanggan bayar langganan SaaS 12 bulan di bulan Oktober, tapi langsung diakui 100% pendapatan di tahun berjalan (seharusnya 3 bulan diakui, 9 bulan masuk Deferred Revenue!).',
      'Mengkapitalisasi gaji seluruh tim engineer & biaya maintenance/bug-fixing sebagai Aset Takberwujud Software agar rugi terlihat mengecil (melanggar PSAK 238!).',
      'Cashback / voucher diskon pembeli dicatat sebagai Beban Marketing agar Revenue terlihat tinggi (seharusnya mengurangi Revenue!).',
    ],
    fieldProcedures: [
      'Rekalkulasi tabel amortisasi Deferred Revenue per kontrak langganan (bulan berjalan vs sisa bulan tahun depan).',
      'Audit Timesheet & Jira/Sprint log tim IT untuk memisahkan fase Riset/Maintenance (Beban!) vs fase Pengembangan yang memenuhi 6 kriteria PSAK 238.',
      'Uji Runway Kas (Saldo Kas ÷ Monthly Cash Burn): jika runway < 12 bulan tanpa komitmen pendanaan tertulis → wajib evaluasi MURGC (SA 570)!',
      'Minta laporan SOC 1 Type 2 untuk cloud billing/payment gateway (Stripe/Midtrans/Xendit) & rekonsiliasi settlement!',
    ],
    ajeExample: {
      title: 'AJE Khas SaaS · Menangguhkan Langganan Tahunan 9 Bulan ke Deferred Revenue',
      lines: [
        { side: 'Dr', account: 'Pendapatan Langganan SaaS', amount: '900.000.000' },
        { side: 'Cr', account: 'Pendapatan Diterima di Muka (Liabilitas Kontrak)', amount: '900.000.000' },
      ],
    },
  },
  {
    id: 'perkebunan',
    name: 'Perkebunan (Kelapa Sawit / CPO) & Agribisnis',
    category: 'Produksi & Sumber Daya',
    badge: 'PSAK 241 Biologis',
    notApplicableAccounts: [
      'Aset Takberwujud SaaS/Royalti Digital — Fokus utama berada pada Aset Biologis, Tanaman Produktif, & HGU.',
    ],
    criticalAccounts: [
      'D1.G / D1.J · Aset Biologis (TBS di Pohon — PSAK 241 Fair Value less Costs to Sell) vs Tanaman Produktif / Bearer Plants (PSAK 216 — TBM & TM!)',
      'D1.J · Hak Guna Usaha (HGU — ISAK 336) & Pabrik Kelapa Sawit (PKS)',
      'D1.E · Piutang Petani Plasma (risiko kolektibilitas jangka panjang & CKPN PSAK 109!)',
      'D1.W · Penjualan Ekspor CPO/PK, Pungutan Ekspor BPDPKS & Bea Keluar',
    ],
    specialStandards: ['PSAK 241 (Agrikultur)', 'PSAK 216 (Bearer Plants TBM/TM)', 'ISAK 336 (HGU)', 'PSAK 113 (Fair Value Level 3)'],
    topRisks: [
      'Salah membedakan Tanaman Menghasilkan / Bearer Plants (Pohon Sawit = Aset Tetap PSAK 216, disusutkan!) vs Buah Tandan Segar di pohon (Aset Biologis PSAK 241 = Nilai Wajar!).',
      'Asumsi valuasi Nilai Wajar TBS (harga CPO, estimasi tonase panen, biaya panen) terlalu optimistis (Fair Value Level 3).',
      'Tanaman Belum Menghasilkan (TBM) yang sudah mulai panen komersial (TM) tidak segera direklasifikasi dan disusutkan!',
      'Piutang Plasma menumpuk bertahun-tahun tanpa CKPN memadai.',
    ],
    fieldProcedures: [
      'Uji model valuasi Aset Biologis (PSAK 241): cocokkan tonase aktual panen bulan Januari (retrospective check!) dengan estimasi TBS per 31 Des!',
      'Cek jadwal umur tanam (blok kebun): pastikan blok berumur > 3–4 tahun yang sudah panen pindah dari TBM ke TM & mulai disusutkan.',
      'Uji Stock Opname Tangki Timbun CPO (sounding tank bersama surveyor independen + konversi suhu/densitas).',
      'Konfirmasi & uji kolektibilitas Piutang Koperasi Plasma serta cek masa berlaku sertifikat HGU.',
    ],
    ajeExample: {
      title: 'AJE Khas Perkebunan · Penyesuaian Nilai Wajar Aset Biologis (TBS) per 31 Des',
      lines: [
        { side: 'Dr', account: 'Kerugian Perubahan Nilai Wajar Aset Biologis (P&L)', amount: '520.000.000' },
        { side: 'Cr', account: 'Aset Biologis — Produk Agrikultur (TBS)', amount: '520.000.000' },
      ],
    },
  },
  {
    id: 'pertambangan',
    name: 'Pertambangan (Batu Bara, Nikel & Mineral)',
    category: 'Produksi & Sumber Daya',
    badge: 'ARO & Stripping!',
    notApplicableAccounts: [
      'Aset Biologis & Persediaan Ritel Konsumen — Fokus pada Cadangan Tambang, Stockpile, & Kewajiban Lingkungan.',
    ],
    criticalAccounts: [
      'D1.J / D1.K · Biaya Eksplorasi & Evaluasi (PSAK 106), Stripping Activity Asset (ISAK 120), & Deplesi Unit-of-Production',
      'D1.G · Persediaan Stockpile Batu Bara / Ore (Survey Drone / Independent Surveyor — SA 620)',
      'D1.P / D12 · Provisi Reklamasi & Penutupan Tambang / ARO (PSAK 237 — nilai sangat material!)',
      'D1.U / D1.X · Royalti PNBP Kementerian ESDM, DMO & Jasa Kontraktor Tambang (OB Removal)',
    ],
    specialStandards: ['PSAK 106 (Eksplorasi)', 'ISAK 120 (Biaya Pengupasan Tanah)', 'PSAK 237 (ARO Reklamasi)', 'SA 620 (Pakar Geologi/Surveyor)'],
    topRisks: [
      'Volume Stockpile di buku jauh lebih besar daripada fisik karena salah hitung densitas/kelembapan atau tidak ada survey independen.',
      'Gagal mengakui Provisi Reklamasi & Pascatambang (ARO) atau salah tingkat diskonto & inflasi sesuai dokumen Rencana Reklamasi ESDM.',
      'Kapitalisasi biaya pengupasan tanah (Stripping Cost) melebihi rasio rata-rata tambang tanpa manfaat ekonomi masa depan (ISAK 120).',
      'Kekurangan akrual Royalti PNBP & tagihan kontraktor tambang (OB Removal) akhir tahun.',
    ],
    fieldProcedures: [
      'Gunakan laporan Independent Surveyor (Sucofindo / Geoservices — SA 500/620) saat opname Stockpile akhir tahun (volume m³ × bulk density = metrik ton).',
      'Rekalkulasi Deplesi Aset Pertambangan berbasis Unit-of-Production (Produksi Tahun Berjalan ÷ Total Cadangan Terbukti JORC/KCMI).',
      'Uji Provisi Reklamasi (ARO — PSAK 237): cocokkan dengan dokumen Jaminan Reklamasi (Jamrek) ESDM & cek saldo Restricted Cash Jamrek di Bank!',
      'Ekualisasi volume penjualan ekspor/domestik terhadap pembayaran Royalti PNBP & laporan ke ESDM.',
    ],
    ajeExample: {
      title: 'AJE Khas Tambang · Pengakuan Tambahan Provisi Reklamasi (ARO) & Unwinding Discount',
      lines: [
        { side: 'Dr', account: 'Aset Pertambangan — Kapitalisasi ARO', amount: '900.000.000' },
        { side: 'Dr', account: 'Beban Keuangan — Unwinding Discount ARO', amount: '250.000.000' },
        { side: 'Cr', account: 'Provisi Reklamasi dan Pascatambang (Liabilitas Jangka Panjang)', amount: '1.150.000.000' },
      ],
    },
  },
  {
    id: 'jasa-profesional',
    name: 'Jasa Profesional, Konsultan, Agensi & Outsourcing',
    category: 'Jasa & Operasional',
    badge: 'No Inventory · Payroll 70%',
    notApplicableAccounts: [
      'Persediaan Barang Dagang & Gudang (D1.G) — TIDAK ADA! (Kecuali WIP Jasa / Unbilled Time-Cost untuk proyek berjalan).',
      'Mesin Pabrik & HPP Bahan Baku — Struktur biaya didominasi 60%–80% oleh Gaji, Tunjangan, & Subkontraktor Tenaga Ahli!',
    ],
    criticalAccounts: [
      'D1.W · Pengakuan Pendapatan Jasa (Over-Time vs Milestone), Unbilled Revenue & Retainer/Uang Muka Klien',
      'D1.X / D1.S · Beban Gaji, Bonus, BPJS, PPh 21 TER, & Imbalan Kerja PSAK 219',
      'D1.E · Piutang Usaha & Sengketa Tagihan (Disputed Invoices — CKPN PSAK 109)',
      'D1.U · Bukti Potong PPh Pasal 23 (2%) yang dipotong klien (Prepaid Tax — cocokkan dengan kredit pajak SPT Badan!)',
    ],
    specialStandards: ['PSAK 115 (Over-Time Jasa)', 'PSAK 219 (Imbalan Kerja)', 'PPh 21 TER & PPh 23 (2%)'],
    topRisks: [
      'Uang muka retainer klien (misal agensi dibayar di muka untuk kampanye Jan–Mar tahun depan) langsung diakui sebagai pendapatan Desember!',
      'Pengeluaran talangan klien (Reimbursable Expenses — misal biaya iklan Meta/Google yang dibayar agensi) dicatat GROSS sebagai pendapatan padahal hanya pass-through (Agent — PSAK 115!).',
      'Bonus karyawan tahunan & THR proporsional belum diakru per 31 Des (understatement beban gaji!).',
      'Kredit Pajak PPh 23 tidak didukung Bukti Potong e-Bupot resmi dari klien sehingga berisiko dikoreksi DJP!',
    ],
    fieldProcedures: [
      'Uji kontrak jasa & timesheet / berita acara serah terima deliverable (BAST Jasa) untuk memverifikasi Unbilled Revenue & Deferred Revenue.',
      'Pisahkan tegas Pass-Through / Reimbursable Media Spend (Net!) vs Agency Fee murni.',
      'Ekualisasi Total Gaji & Tunjangan di GL terhadap SPT Masa PPh 21 Jan–Des (1721-A1) + cek akrual bonus akhir tahun.',
      'Vouching daftar Kredit Pajak PPh 23 ke e-Bupot resmi yang terbit atas nama perusahaan.',
    ],
    ajeExample: {
      title: 'AJE Khas Jasa/Agensi · Akrual Bonus Tahunan Karyawan yang Belum Dicatat',
      lines: [
        { side: 'Dr', account: 'Beban Gaji dan Bonus Karyawan', amount: '340.000.000' },
        { side: 'Cr', account: 'Beban Masih Harus Dibayar — Bonus Karyawan', amount: '340.000.000' },
      ],
    },
  },
  {
    id: 'kesehatan-rs',
    name: 'Kesehatan: Rumah Sakit & Jaringan Klinik',
    category: 'Jasa & Operasional',
    badge: 'BPJS Claim & Obat',
    notApplicableAccounts: [
      'PPN Keluaran atas Jasa Pelayanan Kesehatan Medis — Jasa pelayanan kesehatan medis tertentu dibebaskan dari PPN sesuai UU HPP (namun penjualan obat apotek rawat jalan / non-medis tetap perlu dicek perlakuan PPN-nya!).',
    ],
    criticalAccounts: [
      'D1.E · Piutang BPJS Kesehatan & Asuransi Swasta (Risiko Pending Claim / Dispute / Disallowance INA-CBGs!)',
      'D1.G · Persediaan Obat, Farmasi & Alat Kesehatan (FEFO, Kadaluarsa & Narkotika/Psikotropika)',
      'D1.P / D1.U · Utang Jasa Medis Dokter (Doctor Fee Sharing) & Pemotongan PPh 21 Tenaga Ahli!',
      'D1.J · Alat Medis Mahal (MRI/CT-Scan — KSO / Sewa PSAK 116 vs Beli)',
    ],
    specialStandards: ['PSAK 109 (ECL Klaim BPJS)', 'PSAK 115 (Pendapatan Pasien Rawat Inap Cutoff)', 'PSAK 116 (KSO Alat Medis)', 'PPh 21 Dokter'],
    topRisks: [
      'Piutang BPJS diakui 100% sesuai tagihan RS, padahal historis 5%–15% klaim terkena pending/dispute verifikator BPJS (understatement CKPN / koreksi pendapatan!).',
      'Pasien rawat inap yang masih dirawat melintasi 31 Des (masuk 28 Des, pulang 4 Jan) tidak di-cutoff pendapatannya (Unbilled In-Patient Revenue).',
      'Kesalahan perhitungan PPh 21 Dokter (Bukan Pegawai / Tenaga Ahli) — objek pemeriksaan favorit DJP!',
      'Perjanjian KSO (Kerja Sama Operasi) alat lab/MRI dengan supplier reagen ternyata mengandung Sewa Tersembunyi (Embedded Lease PSAK 116!).',
    ],
    fieldProcedures: [
      'Uji Retrospective Klaim BPJS: bandingkan total klaim yang diajukan vs realisasi cair dari BPJS 6 bulan terakhir untuk menguji kecukupan provisi pending/disallowance!',
      'Uji Cutoff Pasien Rawat Inap per 31 Des malam dari sistem SIMRS (pisahkan tagihan s.d. 31 Des vs 1 Jan dst.).',
      'Stock Opname Farmasi: fokus pada obat bernilai tinggi & cek tanggal kadaluarsa (expired drugs → write-off NRV!).',
      'Rekonsiliasi Utang Jasa Medis Dokter dengan pemotongan & penyetoran PPh 21 Tenaga Ahli.',
    ],
    ajeExample: {
      title: 'AJE Khas Rumah Sakit · Penyisihan Koreksi / Pending Klaim BPJS Kesehatan',
      lines: [
        { side: 'Dr', account: 'Beban Penurunan Nilai / Koreksi Klaim BPJS', amount: '480.000.000' },
        { side: 'Cr', account: 'Cadangan Kerugian Penurunan Nilai — Piutang BPJS', amount: '480.000.000' },
      ],
    },
  },
  {
    id: 'perbankan-keuangan',
    name: 'Perbankan, Multifinance & Lembaga Keuangan (OJK)',
    category: 'Properti, Konstruksi & Keuangan',
    badge: 'OJK · PSAK 109 Stage 1-3',
    notApplicableAccounts: [
      'Persediaan Barang Dagang & Beban Pokok Penjualan (COGS) — TIDAK ADA! Laporan Keuangan menggunakan format khusus tanpa pemisahan Lancar/Tidak Lancar (berurutan berdasarkan likuiditas sesuai PSAK 201 par. 60!).',
    ],
    criticalAccounts: [
      'D1.E · Kredit / Pembiayaan yang Diberikan & Model CKPN 3-Stage (PSAK 109: Stage 1, 2, 3 — PD × LGD × EAD!)',
      'D1.D · Kas Vault, Giro pada Bank Indonesia (GWM), & Rekening Nostro/Vostro',
      'D1.Q · Dana Pihak Ketiga (Giro/Tabungan/Deposito) & Pendanaan Obligasi/Pinjaman',
      'D1.W · Pendapatan Bunga Metode Suku Bunga Efektif (EIR) + Amortisasi Biaya Provisi',
    ],
    specialStandards: ['PSAK 109 (3-Stage ECL & EIR)', 'PSAK 107 (Risiko Kredit/Likuiditas)', 'POJK Kesehatan Bank (CAR, NPL, LDR)', 'SA 540 (Estimasi Kompleks)'],
    topRisks: [
      'Manipulasi kolektibilitas kredit (Evergreening / Restrukturisasi semu) agar debitur macet tetap di Stage 1 (12-month ECL) bukannya pindah ke Stage 2/3 (Lifetime ECL — CKPN jauh lebih besar!).',
      'Biaya provisi & administrasi kredit langsung diakui sebagai pendapatan di Hari 1 (seharusnya diamortisasi sepanjang tenor dengan metode EIR sesuai PSAK 109!).',
      'Pelanggaran rasio wajib regulator OJK (CAR < minimum, NPL Net > 5%, pelanggaran BMPK/pihak berelasi).',
    ],
    fieldProcedures: [
      'Libatkan Financial Risk Specialist / Pakar Auditor (SA 620) untuk menguji model statistik PD, LGD, EAD, & skenario makroekonomi CKPN PSAK 109.',
      'Credit File Review: pilih sampel debitur besar & kredit direstrukturisasi untuk menilai ketepatan penentuan Stage 1/2/3 & nilai jaminan agunan (KJPP).',
      'Cash Count Vault & Konfirmasi 100% Giro BI, Penempatan Antarbank, dan Efek/Obligasi (KSEI/BI-SSSS).',
      'Rekalkulasi rasio regulasi OJK (CAR, NPL Gross/Net, LDR, NIM, BOPO) & cek kesesuaian pelaporan SLIK/LBU OJK.',
    ],
    ajeExample: {
      title: 'AJE Khas Keuangan · Tambahan CKPN Kredit Downgrade dari Stage 1 ke Stage 3',
      lines: [
        { side: 'Dr', account: 'Beban Pembentukan Cadangan Kerugian Penurunan Nilai (CKPN)', amount: '3.250.000.000' },
        { side: 'Cr', account: 'CKPN — Kredit yang Diberikan', amount: '3.250.000.000' },
      ],
    },
  },
];
