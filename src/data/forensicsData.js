// Forensics, Financial Shenanigans (Howard Schilit), Audit Scandals & Legal Liability (Felix I. Lessambo),
// dan Crucial Conversations for Auditors (Patterson, Grenny, McMillan, Switzler)

export const FINANCIAL_SHENANIGANS = {
  earnings: [
    {
      code: 'EM-1',
      title: 'Recording Revenue Too Soon (Mengakui Pendapatan Terlalu Cepat)',
      gimmick: 'Mengakui pendapatan sebelum kewajiban pelaksanaan (PSAK 115) tuntas: pengiriman sebelum barang siap, bill-and-hold tanpa syarat, menjaga buku terbuka di awal Januari, atau mengakui pendapatan penuh saat masih ada jasa lanjutan.',
      caughtBy: 'D1.W (Sales Cutoff via DO/B/L) · D1.E (Lonjakan DSO) · D1.W (Subsequent Credit Notes Jan–Feb)',
      classicCase: 'Channel Stuffing & Cutoff Error (Marrone Bio / Bristol-Myers Squibb)',
    },
    {
      code: 'EM-2',
      title: 'Recording Bogus Revenue (Mencatat Pendapatan Fiktif)',
      gimmick: 'Transaksi tanpa substansi ekonomi: round-tripping ke pihak berelasi, mencatat kas hasil pinjaman/rabat vendor sebagai pendapatan, atau mencatat transaksi agen secara GROSS (bukan NET).',
      caughtBy: 'D1.W (3-Way Match & Principal vs Agent) · D7 (Related Parties) · D1.E (AR Confirmation & Subsequent Cash)',
      classicCase: 'Centennial Technologies & Enron SPV Revenue',
    },
    {
      code: 'EM-3',
      title: 'Boosting Income Using One-Time / Unsustainable Activities',
      gimmick: 'Menyembunyikan penurunan laba operasional inti dengan menjual aset/investasi lalu mencampurnya ke Laba Operasi, atau menyulap pendapatan lain-lain (non-operating) menjadi pengurang beban usaha (geography manipulation).',
      caughtBy: 'D1.J (Disposals) · D1.X (Classification Review) · E2 (Final Analytical Review)',
      classicCase: 'Waste Management ("Netting" & "Geography" Entries)',
    },
    {
      code: 'EM-4',
      title: 'Shifting Current Expenses to a Later Period (Menunda Beban)',
      gimmick: 'Mengkapitalisasi biaya operasional rutin menjadi Aset Tetap/CIP/Prepaid, memperpanjang umur manfaat penyusutan secara tidak wajar, menunda penghapusan stok usang (NRV) atau piutang macet (CKPN).',
      caughtBy: 'D1.J (Additions & Zombie CIP) · D1.H (Prepaid) · D1.E (CKPN PSAK 109) · D1.G (NRV PSAK 202)',
      classicCase: 'WorldCom ($3,8B line costs dikapitalisasi jadi Capex!) & Penn West',
    },
    {
      code: 'EM-5',
      title: 'Employing Other Techniques to Hide Expenses or Losses',
      gimmick: 'Gagal mencatat utang/akrual akhir tahun (menahan invoice di laci), tidak mengakui provisi gugatan hukum (PSAK 237), atau menyembunyikan utang di entitas off-balance-sheet.',
      caughtBy: 'D1.N (SURL!) · D1.P (12-Month Recurring Check) · D12 (Legal Confirmation) · D1.Q (Covenants)',
      classicCase: 'Enron Off-Balance-Sheet SPVs & Adelphia ($3,1B hidden debt)',
    },
    {
      code: 'EM-6',
      title: 'Shifting Current Income to a Later Period (Cookie Jar Reserves)',
      gimmick: 'Di tahun laba sangat tinggi, manajemen sengaja membuat cadangan/akrual berlebihan (atau menunda pengakuan pendapatan) untuk disimpan sebagai "celengan" dan dibalik menjadi laba di tahun depan saat target meleset.',
      caughtBy: 'D1.P (Retrospective Review Akrual PY vs Aktual) · D6 (JET Manual Reversals)',
      classicCase: 'Cookie Jar Accrual Reversals & Earnings Smoothing',
    },
    {
      code: 'EM-7',
      title: 'Shifting Future Expenses to an Earlier Period (Big Bath)',
      gimmick: 'Saat CEO baru masuk atau tahun sedang rugi besar, manajemen sengaja membebankan write-off aset/restrukturisasi besar-besaran sekaligus agar tahun-tahun berikutnya beban penyusutan kecil dan laba terlihat "rebound spektakuler".',
      caughtBy: 'D1.J (Write-Offs & Impairment PSAK 236) · D3 (Estimasi Akuntansi SA 540)',
      classicCase: 'Big Bath Restructuring Charges',
    },
  ],
  cashFlow: [
    {
      code: 'CF-1',
      title: 'Shifting Financing Cash Inflows to the Operating Section',
      gimmick: 'Mencatat penerimaan kas dari pinjaman bank terstruktur, penjualan piutang dengan recourse (factoring), atau pinjaman berkedok transaksi operasi sebagai Arus Kas Operasi, bukan Pendanaan.',
      caughtBy: 'D15.D (Cashflow Sheet) · D1.Q (Loan Agreements) · PSAK 207',
    },
    {
      code: 'CF-2',
      title: 'Moving Operating Cash Outflows to Other Sections (Investing)',
      gimmick: 'Mengkapitalisasi biaya operasional normal menjadi Aset Tetap/Software/Intangible (seperti WorldCom) atau memindahkannya ke arus kas Investasi → Operating Cash Flow (OCF) melonjak palsu!',
      caughtBy: 'D1.J (Vouching Additions) · D15.D (Rekonsiliasi Capex vs Cashflow)',
    },
    {
      code: 'CF-3',
      title: 'Boosting Operating Cash Flow Using Unsustainable Activities',
      gimmick: 'Menunda pembayaran ke pemasok di Desember (stretching AP), menjual/factoring piutang secara agresif di akhir tahun, atau menghentikan pembelian stok demi mendongkrak OCF sesaat.',
      caughtBy: 'Ratio Lab (DPO melonjak tajam, OCF/Net Income anomali) · D1.N (AP Aging)',
    },
  ],
  keyMetrics: [
    {
      code: 'KM-1',
      title: 'Showcasing Misleading Metrics That Overstate Performance',
      gimmick: 'Menonjolkan metrik Non-GAAP/Non-PSAK yang dimodifikasi sendiri (misal "Adjusted EBITDA" yang membuang beban rutin sebagai one-time, mengubah definisi Same-Store Sales, atau mengganti cara hitung ARPU/Subscriber).',
      caughtBy: 'SA 720 (Membaca Annual Report & Press Release vs LK Auditan) · E2 (Final Analytical Review)',
    },
    {
      code: 'KM-2',
      title: 'Distorting Balance Sheet Metrics to Avoid Showing Deterioration',
      gimmick: 'Memanipulasi metrik kesehatan neraca (DSO, Inventory Turnover, Leverage/DER) dengan menjual piutang di 30 Des (window dressing DSO), memindahkan utang ke off-balance-sheet, atau mengklasifikasi ulang stok usang.',
      caughtBy: 'Ratio Lab (DSO/DIO/DER) · D1.E (Factoring/AR Aging) · D1.Q (Covenant Check)',
    },
  ],
  acquisition: [
    {
      code: 'AA-1',
      title: 'Artificially Boosting Revenue & Earnings via Acquisitions',
      gimmick: '"Spring-loading" (meminta perusahaan target menunda pengakuan pendapatan & mempercepat beban sebelum tanggal akuisisi agar laba pasca akuisisi terlihat meledak) atau membalik cadangan akuisisi ke laba.',
      caughtBy: 'PSAK 103 (PPA & Goodwill Audit) · D2.C (Konsolidasi) · D6 (Post-Acquisition Manual Journals)',
    },
    {
      code: 'AA-2',
      title: 'Inflating Reported Cash Flow Through Acquisitions',
      gimmick: 'Arus kas keluar membeli anak usaha masuk bagian Investasi, namun penagihan piutang & penjualan stok bawaan target pasca akuisisi mengalir masuk sebagai Arus Kas Operasi (OCF)!',
      caughtBy: 'D15.D (Non-Cash Working Capital Acquisition Elimination — PSAK 207) · D2.C',
    },
    {
      code: 'AA-3',
      title: 'Manipulating Key Metrics via Serial Acquisitions',
      gimmick: 'Menyamarkan penurunan pertumbuhan organik (organic growth) dengan terus mengakuisisi bisnis baru (roll-up) sambil mengubah definisi "organic" atau mengabaikan biaya integrasi rutin.',
      caughtBy: 'SA 720 (Other Information Consistency) · D2 (Group Audit SA 600)',
    },
  ],
};

export const AUDIT_SCANDALS_LESSAMBO = [
  {
    company: 'Taylor Bean & Whitaker / Colonial Bank (v. PwC)',
    impact: 'Gugatan $5,5 M (Settlement 2016) & Putusan FDIC $625 Jt (2018)',
    scheme: 'Penjualan aset kredit KPR fiktif >$1 miliar lewat kolusi eksekutif TBW dan staf Colonial Bank selama 7 tahun.',
    auditFailure: 'Auditor mengandalkan KONFIRMASI YANG DISIAPKAN & DITERIMA OLEH KLIEN, gagal menguji eksistensi aset pinjaman utama, dan bukti audit sangat tidak memadai.',
    lessonForTA: 'ATURAN MATI SA 505: Auditor WAJIB memegang kontrol 100% atas pengiriman & penerimaan Surat Konfirmasi Bank/Piutang/Pinjaman! Jangan pernah terima fotokopi balasan konfirmasi dari tangan klien!',
  },
  {
    company: 'Enron Corporation (Arthur Andersen)',
    impact: 'Kebangkrutan & Runtuhnya KAP Big 5 → Lahirnya SOX 2002 & PCAOB',
    scheme: 'Menyembunyikan miliaran dolar utang dan kerugian melalui Special Purpose Vehicles (SPV) off-balance-sheet & pengakuan pendapatan agresif mark-to-market.',
    auditFailure: 'Hilangnya independensi ($25M fee audit vs $27M fee konsultasi!), pemusnahan kertas kerja (obstruction of justice), dan gagal menguji substansi entitas afiliasi/SPV.',
    lessonForTA: 'Lahirkan SOX Section 201 (larangan jasa non-audit tertentu), Section 802 (penjara 20 tahun jika memusnahkan KKP!), dan pengetatan SA 550 (Related Parties) & PSAK 110 (Konsolidasi).',
  },
  {
    company: 'WorldCom (Arthur Andersen)',
    impact: '$11 Miliar Inflasi Laba · Penalti SEC $2,25 Miliar',
    scheme: 'Mengkapitalisasi $3,8 miliar biaya sewa jaringan telekomunikasi (line costs) sebagai Aset Tetap (Capex) sehingga rugi $662 juta disulap jadi laba $2,4 miliar.',
    auditFailure: 'Gagal mendeteksi jurnal top-side manual bernilai ratusan juta tanpa dokumen pendukung yang memindahkan OpEx ke Aset Tetap.',
    lessonForTA: 'Selalu jalankan D6 (JET — cari kombinasi aneh Dr. Aset Tetap / Cr. Beban!) dan vouching 100% penambahan Aset Tetap material di D1.J!',
  },
  {
    company: 'Toshiba Corporation (EY ShinNihon, Jepang)',
    impact: '¥151,8 Miliar ($1,22B) Inflasi Laba · Denda Regulator ¥2,1 Miliar',
    scheme: 'Budaya "Challenge" ekstrem dari CEO memaksa divisi mengakui laba proyek jangka panjang terlalu cepat dan menunda pencatatan kerugian/biaya selama 7 tahun.',
    auditFailure: 'Lemahnya skeptisisme profesional atas estimasi persentase penyelesaian proyek (over-time) dan dominasi manajemen puncak yang melumpuhkan Komite Audit.',
    lessonForTA: 'Saat menilai Control Environment (SA 315) & Estimasi (SA 540), dominasi satu eksekutif + target agresif tak realistis adalah Fraud Triangle (Pressure + Opportunity) nomor satu!',
  },
  {
    company: 'Tesco PLC (PwC, Inggris)',
    impact: '£263 Juta ($420M) Inflasi Laba Semester I (2014)',
    scheme: 'Mempercepat pengakuan "commercial income" (rabat/promosi dari pemasok) dan menunda pencatatan akrual biaya untuk memoles laba ritel yang sedang turun.',
    auditFailure: 'Kompleksitas kontrak rabat supplier tidak diuji cutoff & keabsahan periode pengakuannya secara memadai hingga dibongkar whistleblower internal.',
    lessonForTA: 'Uji rabat/diskon supplier & akrual (D1.N, D1.P) ke kontrak tertulis dan realisasi volume aktual — jangan pernah mengakui rebate sebelum syarat volume tercapai!',
  },
  {
    company: 'Weatherford International (EY)',
    impact: '$900 Juta Inflasi Laba · Restatemen Pajak & Suspensi Partner',
    scheme: 'VP Tax memanipulasi provisi Pajak Penghasilan & Pajak Tangguhan lewat jurnal post-closing akhir tahun sebesar $100M–$154M per tahun selama 4 tahun.',
    auditFailure: 'Auditor mengetahui adanya jurnal penyesuaian pajak pasca tutup buku namun menerima penjelasan lisan manajemen tanpa bukti koroboratif.',
    lessonForTA: 'Jangan pernah terima penjelasan lisan pada akun Pajak Tangguhan (D1.U)! Wajib cocokkan ETR Reconciliation sampai Rp0 selisih dan uji post-closing entries di D6!',
  },
];

export const LEGAL_LIABILITY_LESSAMBO = [
  {
    regime: 'Contractual Liability (Engagement Letter)',
    basis: 'Privity of Contract (Breach of Contract)',
    standard: 'Pelanggaran ketentuan Surat Perikatan (EL — SA 210). EL adalah "first line of defense" auditor.',
    defense: 'Mematuhi ruang lingkup EL & mendokumentasikan seluruh keterbatasan/komunikasi.',
  },
  {
    regime: 'Common Law Tort — Privity (Ultramares v. Touche)',
    basis: 'Kelalaian biasa hanya bisa digugat pihak yang punya kontrak; pihak ketiga harus buktikan Gross Negligence / Constructive Fraud.',
    standard: 'Hakim Cardozo: pihak ketiga tanpa privity tidak bisa menggugat auditor atas ordinary negligence semata.',
    defense: 'Absence of Negligence (kepatuhan penuh GAAS/SA & KKP SA 230 yang lengkap!).',
  },
  {
    regime: 'Near-Privity & Restatement of Torts (§552)',
    basis: 'Auditor bertanggung jawab atas kelalaian kepada pihak ketiga tertentu yang DIKETAHUI akan mengandalkan laporan audit (misal bank kreditur spesifik).',
    standard: 'Mayoritas yurisdiksi modern (Ryan v. Kanne, Shatterproof Glass).',
    defense: 'Bukti audit memadai (SA 500) & dokumentasi pertimbangan profesional (SA 230).',
  },
  {
    regime: 'Foreseeability Approach (Rosenblum v. Adler)',
    basis: 'Paling luas: auditor bertanggung jawab kepada semua pengguna yang secara wajar dapat diperkirakan (foreseeable) akan memakai LK auditan.',
    standard: 'Menegaskan peran auditor sebagai gatekeeper publik & pasar modal.',
    defense: 'Due Professional Care & kepatuhan penuh standar profesi.',
  },
  {
    regime: 'Statutory & Criminal Liability (SEC 1933/1934, SOX & UU AP No. 5/2011)',
    basis: 'SEC 1933 Sec. 11 (beban pembuktian due diligence di auditor!), SEC 1934 Rule 10b-5 (butuh Scienter — Hochfelder), SOX Sec. 802 (penjara 20 thn hancurkan KKP!), Continental Vending (kepatuhan teknis tak menyelamatkan jika sengaja menyesatkan publik!). Di Indonesia: Sanksi administratif s.d. pidana UU Akuntan Publik No. 5/2011.',
    standard: 'Pertanggungjawaban perdata & pidana atas pemalsuan, manipulasi KKP, atau kolusi.',
    defense: 'Integritas mutlak, skeptisisme profesional, dokumentasi KKP SA 230 yang jujur & anti-pemalsuan.',
  },
];

export const FORENSIC_INVESTIGATION_KIT = [
  {
    title: 'Forensic Mindset vs Financial Audit (Lessambo Ch. 25)',
    points: [
      'Financial Auditor fokus pada materialitas (OM/PM) & kewajaran LK; Forensic Auditor menelusuri bahkan selisih KECIL yang berpotensi jadi ujung gunung es kecurangan!',
      'Tiga pilar besar fraud (ACFE): (1) Corruption (konflik kepentingan, suap, pemerasan), (2) Asset Misappropriation (skimming, kiting, lapping, ghost vendor/employee), (3) Financial Statement Fraud (manipulasi laba/neraca).',
      '4 Elemen Hukum Fraud: False material representation + Scienter (niat menipu/ceroboh ekstrem) + Reliance + Damages.',
    ],
  },
  {
    title: 'Teknik Wawancara Investigatif (Lessambo 25.7.1)',
    points: [
      'Urutan wawancara: mulai dari saksi netral → saksi koroboratif → terakhir terduga pelaku (kecuali ada risiko penghancuran bukti). Idealnya dilakukan berdua (lead + note-taker).',
      'Gaya pertanyaan: mulai dengan Informational & Open Questions ("Bisa ceritakan alur persetujuan PO di sini?") untuk membangun rapport; gunakan Closed Questions untuk kunci fakta; hindari Double-Negative & Attitude Questions yang menuduh!',
      'Tetap tenang & netral saat mengajukan pertanyaan sensitif — jangan pernah menunjukkan ekspresi kaget/jijik, lalu buat laporan wawancara orang ketiga segera setelah selesai.',
    ],
  },
  {
    title: 'Digital Forensics & Chain of Custody (Lessambo 25.7.2)',
    points: [
      'Dilarang copy-paste biasa pada barang bukti digital! Wajib Forensic Imaging (salinan bit-for-bit) agar metadata & file terhapus tetap utuh.',
      'Gunakan Cryptographic Hash (MD5/SHA-256) untuk membuktikan integritas file tidak berubah sedikit pun sejak akuisisi.',
      'Dokumentasikan Chain of Custody secara ketat (siapa mengambil, kapan, dari mesin mana, disimpan di mana) agar bukti sah di pengadilan.',
    ],
  },
];

export const CRUCIAL_CONVERSATIONS_AUDIT = {
  framework: [
    {
      tool: '1. Start with Heart & Pool of Shared Meaning (Ch. 2–3)',
      desc: 'Saat klien menolak AJE atau marah, hindari "Fool\'s Choice" (jaga hubungan vs jujur). Fokus mengisi Pool of Shared Meaning demi tujuan bersama: Laporan Keuangan yang defensible bagi klien, bank, OJK, & KAP.',
    },
    {
      tool: '2. Learn to Look: Silence vs Violence Radar (Ch. 4)',
      desc: 'Deteksi dini kapan rasa aman hilang! Silence (Masking/sarkas, Avoiding/mengalihkan topik, Withdrawing/klien ghosting PBC) vs Violence (Controlling/memaksa opini, Labeling/"auditor kaku!", Attacking/mengancam ganti KAP). Begitu muncul, BERHENTI bahas angka → pulihkan Safety dulu!',
    },
    {
      tool: '3. Make It Safe: Mutual Purpose, Contrasting & CRIB (Ch. 5)',
      desc: 'Pulihkan rasa aman dengan Contrasting (DON\'T → DO): "Saya tidak bermaksud menyalahkan tim Ibu [DON\'T]; tujuan saya agar angka LK ini kuat saat direviu bank/OJK [DO]." Gunakan CRIB (Commit, Recognize purpose, Invent mutual purpose, Brainstorm) bila tujuan bentrok.',
    },
    {
      tool: '4. Master My Stories & 3 Clever Stories (Ch. 6)',
      desc: 'Pahami Path to Action (See/Hear → Tell a Story → Feel → Act). Waspadai 3 Clever Stories: Victim ("Saya cuma junior tak berdaya"), Villain ("Klien ini pasti sengaja curang!"), Helpless ("Tidak ada gunanya bicara"). Kembali ke FAKTA mentah yang tak terbantahkan!',
    },
    {
      tool: '5. STATE My Path (Ch. 7 — Formula Emas Menyampaikan Temuan)',
      desc: 'S = Share your facts (bukti objektif) · T = Tell your story (kesimpulan PSAK/SA) · A = Ask for others\' paths (tanya versi klien) · T = Talk tentatively (tenang, tidak menggurui) · E = Encourage testing (buka ruang jika ada dokumen tambahan).',
    },
    {
      tool: '6. Explore Others\' Paths (AMPP + ABC) & Move to Action WWWF (Ch. 8–9)',
      desc: 'Gunakan AMPP (Ask, Mirror emosi, Paraphrase, Prime) + ABC (Agree, Build, Compare) saat klien defensif. Tutup setiap meeting dengan WWWF: Who (PIC jelas) does What (dokumen/AJE spesifik) by When (tanggal & jam) + Follow-up (ringkas via email PBC/MoM)!',
    },
  ],
  scripts: [
    {
      scenario: 'Skenario 1 · CFO Menolak Membukukan AJE Material (Cutoff Penjualan / CKPN)',
      danger: 'CFO berkata: "Kalian auditor kaku banget sih! Ini kan sudah terbit faktur 30 Desember, kalau dibalik laba kami turun dan bonus tim hilang!"',
      wrongWay: '"Ya nggak bisa Pak, PSAK 115 bilang begitu, kalau Bapak nggak mau adjust nanti opini kami Wajar Dengan Pengecualian lho!" (Memicu pertahanan diri & konflik keras!)',
      crucialWay:
        '[Contrasting] "Pak, kami sama sekali tidak bermaksud mempersulit target tim Bapak. Justru kami ingin memastikan laporan keuangan PT XXX kuat saat diperiksa bank dan regulator." → [STATE - Share Facts] "Dari pengujian cutoff D1.W60, Faktur #881 sebesar Rp1,2 M tertanggal 30 Des memiliki syarat FOB Destination dan Surat Jalan bertanda tangan penerima tertanggal 3 Januari." → [Tell Story Tentatively] "Berdasarkan PSAK 115, perpindahan kendali baru terjadi 3 Januari, sehingga bila tetap dicatat di Desember ada risiko salah saji di atas PM." → [Ask & Encourage Testing] "Apakah ada addendum kontrak atau bukti serah terima di Desember yang mungkin belum kami lihat, Pak? Mari kita review bersama Senior/Manager kami supaya solusinya terbaik."',
    },
    {
      scenario: 'Skenario 2 · Klien Menolak / Menunda Pengiriman Full GL untuk JET (D6)',
      danger: 'Accounting Manager berkata: "Ngapain minta Full GL 12 bulan? Kan sudah saya kasih Trial Balance dan summary bulanan, file GL kami rahasia dan besar!"',
      wrongWay: '"Kalau Ibu nggak kasih Full GL, ini pembatasan ruang lingkup ya Bu, kami curiga ada fraud!"',
      crucialWay:
        '[Make It Safe + Mutual Purpose] "Saya sangat memahami kekhawatiran Ibu soal kerahasiaan data dan ukuran file ERP. Seluruh data di KAP kami terikat kode etik kerahasiaan ketat (KEPAP)." → [Share Facts] "Sesuai standar wajib SA 240, di setiap audit kami diharuskan melakukan pengujian jurnal manual (JET) pada populasi GL lengkap agar kertas kerja kami lolos inspeksi mutu PPPK/OJK." → [Ask for Path] "Bila file setahun penuh terlalu berat, apakah lebih mudah jika diekspor per kuartal dalam format CSV/Excel? Saya bisa bantu tim IT Ibu 5 menit untuk format kolom yang kami perlukan saja."',
    },
    {
      scenario: 'Skenario 3 · Menjelaskan Covenant Breach Bank (PSAK 201 Par. 74–75) yang Bikin Utang Jadi Lancar',
      danger: 'Finance Director berkata: "Tapi kami sudah dapat Waiver tertulis dari Bank tanggal 18 Februari kok! Masak utang Rp25 M tetap harus dipindah ke Jangka Pendek?!"',
      wrongWay: '"Aturannya memang begitu Pak, Waiver Februari nggak berlaku!"',
      crucialWay:
        '[Mirror & Empathize] "Saya paham sekali Pak, secara komersial hubungan Bapak dengan Bank sangat baik dan Waiver Februari itu bukti nyata dukungan Bank." → [Share Facts + Standards] "Namun secara aturan penyajian PSAK 201 par. 74–75, penilaian hak menunda pelunasan dikunci tepat per tanggal neraca 31 Desember. Karena surat waiver terbit 18 Februari, standar mewajibkan penyajian di Liabilitas Lancar per 31 Des — tetapi kami akan menonjolkan secara sangat jelas di Catatan Pinjaman Bank & Peristiwa Kemudian (PSAK 210) bahwa Waiver penuh sudah diperoleh 18 Februari sehingga pembaca LK tahu kondisi perusahaan aman."',
    },
    {
      scenario: 'Skenario 4 · Klien Berkata "Tahun Lalu KAP Lama Oke-Oke Aja Kok!"',
      danger: 'Controller berkata: "Ribet banget sih audit kalian! 3 tahun lalu di KAP sebelumnya kami nggak pernah diminta hitung ROU PSAK 116 / CKPN seribet ini!"',
      wrongWay: '"Berarti KAP sebelumnya nggak bener dong Pak auditnya!" (Melanggar etika profesi & memicu defensif!)',
      crucialWay:
        '[Start with Heart — Tidak Menjelekkan KAP Lain] "Terima kasih masukannya Pak. Kami menghormati pekerjaan auditor sebelumnya; bisa jadi tahun lalu nilai kontrak sewanya masih di bawah materialitas atau kebijakannya berbeda." → [Share Facts] "Tahun ini total kontrak sewa gudang baru mencapai Rp1,24 M selama 3 tahun, yang berada di atas ambang materialitas kami dan wajib menerapkan PSAK 116. Kami sudah siapkan template Excel perhitungan ROU & Lease Liability agar tim Bapak tidak perlu repot bikin dari nol — boleh kita cek bareng angkanya?"',
    },
    {
      scenario: 'Skenario 5 · Technical Assistant Menemukan Indikasi Fraud / Review Note Berat ke Senior/Manager',
      danger: 'Kamu menemukan PDF Rekening Koran yang angkanya tidak klop dengan balasan Konfirmasi Bank (indikasi pemalsuan dokumen!).',
      wrongWay: 'Langsung konfrontasi kasir/manajer klien ("Pak, R/K ini diedit ya?!") — SANGAT BERBAHAYA! Pelaku bisa langsung menghancurkan bukti!',
      crucialWay:
        '[Protokol Eskalasi Internal SA 240] Jangan pernah mengonfrontasi klien sendirian! Segera kumpulkan fakta mentah (PDF R/K klien, amplop/email asli Konfirmasi Bank, tabel selisih persis), lalu hubungi Senior/Manager/Partner secara privat: "Kak/Pak, saat melakukan rekonsiliasi D1.D40, saya menemukan perbedaan saldo Bank X sebesar Rp2,4 M antara PDF R/K yang dikirim klien dengan balasan resmi Konfirmasi Bank yang masuk langsung ke kantor kita. Saya belum menyampaikan hal ini ke klien agar tidak mengganggu investigasi — mohon arahan langkah selanjutnya."',
    },
  ],
};
