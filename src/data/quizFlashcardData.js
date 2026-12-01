// 12 Soal Latihan Gaya Ujian CPA (IAPI AAEP & US CPA AUD) + 20 3D Flip Flashcards

export const CPA_QUIZ_QUESTIONS = [
  {
    id: 'q1',
    area: 'Area II · Risk Model',
    standard: 'SA 200 & SA 330',
    question:
      'Pada perencanaan audit PT Nusantara Manufaktur, tim menemukan perusahaan baru mengganti seluruh staf akuntansi senior dan mengalami tekanan berat memenuhi rasio laba debt covenant bank. Auditor menaikkan RMM akun Pendapatan dari Sedang menjadi Tinggi, sementara Audit Risk (AR) tetap rendah. Apa respons yang paling tepat?',
    options: [
      'Menaikkan Detection Risk (DR) dan melakukan sebagian besar pengujian di tanggal interim.',
      'Menurunkan Detection Risk (DR) dengan memperkecil ukuran sampel pengujian substantif.',
      'Menurunkan Detection Risk (DR) dengan melaksanakan prosedur substantif lebih dekat ke tanggal neraca (year-end), memakai bukti eksternal lebih persuasif, dan memperluas ukuran sampel.',
      'Menurunkan Inherent Risk (IR) melalui penambahan Test of Controls (TOC) atas siklus penjualan.',
    ],
    correct: 2,
    explanation:
      'Dalam Model Risiko Audit (AR = RMM × DR), jika AR tetap dan RMM naik, maka DR wajib diturunkan (hubungan berbanding terbalik). Caranya memperketat Nature (bukti eksternal), Timing (di tanggal neraca), dan Extent (sampel lebih besar). Auditor tidak pernah bisa menurunkan Inherent Risk klien.',
  },
  {
    id: 'q2',
    area: 'Area II · Materialitas',
    standard: 'SA 320 & SA 450',
    question:
      'Senior menetapkan Overall Materiality (OM) Rp2 miliar, Performance Materiality (PM) Rp1,4 miliar, dan Clearly Trivial Threshold Rp100 juta. Mengapa Performance Materiality ditetapkan lebih rendah dari OM?',
    options: [
      'Agar seluruh kesalahan penyajian di atas Rp100 juta tidak perlu dikoreksi manajemen.',
      'Untuk mengurangi ke tingkat rendah yang tepat probabilitas bahwa agregat salah saji tidak dikoreksi dan tidak terdeteksi melebihi Overall Materiality.',
      'Karena standar audit mewajibkan PM selalu tepat 70% dari OM di semua industri.',
      'Untuk menentukan batas tunggal yang otomatis menyebabkan opini Tidak Wajar (Adverse).',
    ],
    correct: 1,
    explanation:
      'Sesuai SA 320 par. 9, PM berfungsi sebagai bantalan pengaman (safety cushion) agar gabungan beberapa salah saji kecil di berbagai akun + salah saji tak terdeteksi akibat sampling tidak melampaui OM. Persentase PM (50–75%) adalah professional judgment.',
  },
  {
    id: 'q3',
    area: 'Area III · Asersi & Arah Uji',
    standard: 'SA 315 & SA 500',
    question:
      'Untuk menguji risiko bahwa PT Prima Distribusi telah mengirim barang pada Desember namun lupa menerbitkan faktur dan mencatatnya ke Sales Journal (potensi understatement pendapatan), prosedur manakah yang paling tepat?',
    options: [
      'Memilih sampel dari Sales Journal dan melakukan vouching ke Sales Invoice serta Surat Jalan (DO).',
      'Memilih sampel Surat Jalan (DO) bernomor urut dari gudang dan melakukan tracing ke Sales Invoice serta pencatatannya di Sales Journal.',
      'Mengirim konfirmasi negatif kepada seluruh pelanggan bersaldo nol per 31 Desember.',
      'Melakukan rekalkulasi perkalian kuantitas × harga pada sampel Sales Invoice bulan Desember.',
    ],
    correct: 1,
    explanation:
      'Risiko understatement menguji asersi Completeness (Kelengkapan), yang arah pengujiannya selalu TRACING: bergerak maju dari Dokumen Sumber Independen (Surat Jalan/DO) → Catatan Akuntansi (Sales Journal/GL). Vouching hanya menguji Occurrence (overstatement).',
  },
  {
    id: 'q4',
    area: 'Area III · Kas & Fraud',
    standard: 'SA 240 & SA 500',
    question:
      'Pada 30 Des, kasir mentransfer Rp1,5 M dari Bank A ke Bank B. Penerimaan kas di buku Bank B dicatat 31 Des, namun pengeluaran kas di buku Bank A sengaja baru dicatat 2 Jan sehingga kas 31 Des tampak lebih tinggi Rp1,5 M. Skema fraud apakah ini dan prosedur deteksi utamanya?',
    options: [
      'Lapping; dideteksi melalui penghitungan fisik kas kecil (cash count).',
      'Skimming; dideteksi melalui vouching bukti setor kas bulan Januari.',
      'Kiting; dideteksi melalui Interbank Transfer Schedule dan pemeriksaan Cutoff Bank Statement.',
      'Channel Stuffing; dideteksi melalui konfirmasi positif piutang usaha.',
    ],
    correct: 2,
    explanation:
      'Kiting memanfaatkan jeda waktu kliring (float) transfer antarbank agar kas terhitung ganda per 31 Des. Deteksi utamanya adalah Schedule of Interbank Transfers (5 hari sebelum & sesudah 31 Des) yang membandingkan tanggal buku vs tanggal rekening koran kedua bank.',
  },
  {
    id: 'q5',
    area: 'Area III · Konfirmasi Eksternal',
    standard: 'SA 505',
    question:
      'Auditor mengirim konfirmasi positif ke 20 pelanggan utama. Setelah second request, 2 pelanggan dengan total saldo Rp1,8 M (> PM) tetap tidak membalas. Tindakan apa yang WAJIB dilakukan auditor sesuai SA 505?',
    options: [
      'Menganggap saldo Rp1,8 M otomatis sebagai salah saji dan memasukkannya ke SUM.',
      'Meminta pernyataan lisan Manajer Penjualan bahwa pelanggan pasti akan melunasi piutangnya.',
      'Melaksanakan prosedur alternatif, seperti memeriksa pelunasan kas setelah tanggal neraca (subsequent cash receipts) di R/K bank dan menelaah faktur serta surat jalan.',
      'Mengganti 2 pelanggan tersebut dengan 2 pelanggan lain yang bersedia membalas konfirmasi.',
    ],
    correct: 2,
    explanation:
      'Sesuai SA 505 par. 12, setiap non-response pada konfirmasi positif WAJIB ditutupi prosedur alternatif (subsequent cash receipts ke R/K bank, atau 3-way match PO–DO–Invoice). Mengganti sampel melanggar objektivitas sampling SA 530!',
  },
  {
    id: 'q6',
    area: 'Area III · Persediaan & PSAK 202',
    standard: 'SA 501 & PSAK 202',
    question:
      'Saat stock opname 31 Des, auditor menemukan produk titipan milik pemasok (consignment-in) Rp900 juta ikut terhitung dalam persediaan klien, sedangkan barang klien yang dititipkan di distributor (consignment-out) Rp500 juta belum dimasukkan. Bagaimana perlakuan audit yang tepat?',
    options: [
      'Keduanya dikeluarkan karena hanya barang di gudang klien yang boleh diakui.',
      'Consignment-in Rp900 juta dikeluarkan (Rights & Obligations), sedangkan consignment-out Rp500 juta dimasukkan dan diverifikasi via konfirmasi langsung ke distributor atau inspeksi fisik.',
      'Keduanya dimasukkan karena klien punya kendali fisik atau hukum atas keduanya.',
      'Cukup diungkapkan di CALK tanpa perlu penyesuaian saldo persediaan.',
    ],
    correct: 1,
    explanation:
      'Kepemilikan ekonomis (Rights & Obligations — PSAK 202) menentukan pengakuan persediaan: consignment-in bukan milik klien (keluarkan agar aset tidak overstated), sedangkan consignment-out masih milik klien (masukkan & konfirmasi langsung sesuai SA 501 par. 8).',
  },
  {
    id: 'q7',
    area: 'Area III · Kelengkapan Utang',
    standard: 'SA 330 & SA 500',
    question:
      'Risiko utama akun Utang Usaha (Accounts Payable) adalah understatement. Prosedur audit manakah yang PALING efektif mendeteksi liabilitas yang belum tercatat per 31 Desember?',
    options: [
      'Memilih sampel saldo kredit terbesar pada AP Sub-ledger per 31 Des dan vouching ke Vendor Invoice.',
      'Memeriksa pembayaran kas setelah tanggal neraca (subsequent cash disbursements Jan–Feb) dan unpaid invoice file lalu mencocokkannya dengan tanggal penerimaan barang/jasa (SURL).',
      'Mengirim konfirmasi negatif kepada 10 pemasok dengan saldo terbesar per 31 Des.',
      'Melakukan footing (penjumlahan vertikal) atas daftar umur utang usaha.',
    ],
    correct: 1,
    explanation:
      'Search for Unrecorded Liabilities (SURL) adalah gold standard untuk asersi Completeness Utang Usaha & Akrual. Memulai dari AP Sub-ledger (opsi A) tidak akan pernah menemukan utang yang sengaja tidak diinput!',
  },
  {
    id: 'q8',
    area: 'Area II · ITGC & ITAC',
    standard: 'SA 315 (Rev. 2021) & SA 330',
    question:
      'ERP klien memiliki kontrol 3-way match otomatis (ITAC). Namun tim IT Audit menemukan staf TI dan akuntansi punya akses super-user yang bisa mengubah kode program dan data database tanpa jejak reviu (ITGC gagal). Apa dampaknya pada strategi audit?',
    options: [
      'Auditor tetap dapat mengandalkan ITAC cukup dengan menguji 1 sampel transaksi (test of one).',
      'Auditor cukup meminta surat pernyataan tertulis Manajer TI bahwa akses tidak disalahgunakan.',
      'Auditor tidak dapat mengandalkan efektivitas ITAC tersebut, menetapkan Control Risk tinggi/maksimum, dan memperluas pengujian substantif.',
      'Auditor wajib langsung menerbitkan Opini Tidak Wajar (Adverse Opinion).',
    ],
    correct: 2,
    explanation:
      'ITGC adalah fondasi keandalan ITAC. Jika Access Security & Change Management (ITGC) jebol, "test of one" tidak valid — auditor harus beralih ke pendekatan substantif yang lebih luas dan melaporkan kelemahan ITGC ke Management Letter (SA 265).',
  },
  {
    id: 'q9',
    area: 'Area III · Audit Sampling',
    standard: 'SA 530',
    question:
      'Pada pengujian substantif menggunakan sampling statistik, manakah pernyataan yang BENAR mengenai Risk of Incorrect Acceptance (Beta Risk) dan dampak penurunan Tolerable Misstatement terhadap ukuran sampel?',
    options: [
      'Memengaruhi efisiensi audit; jika Tolerable Misstatement diturunkan, ukuran sampel mengecil.',
      'Memengaruhi efektivitas audit (risiko menerbitkan opini salah); jika Tolerable Misstatement diturunkan, ukuran sampel membesar.',
      'Termasuk Non-Sampling Risk; ukuran sampel tidak dipengaruhi Tolerable Misstatement.',
      'Hanya terjadi pada Test of Controls (TOC), bukan pada pengujian substantif.',
    ],
    correct: 1,
    explanation:
      'Risk of Incorrect Acceptance (Beta Risk) adalah risiko menerima saldo yang sebenarnya salah saji material → langsung membahayakan Efektivitas Audit! Semakin kecil Tolerable Misstatement, semakin ketat pengujian sehingga ukuran sampel semakin besar (hubungan terbalik).',
  },
  {
    id: 'q10',
    area: 'Area IV · Subsequent Events',
    standard: 'SA 560 & PSAK 210',
    question:
      'Tahun buku berakhir 31 Des 2025, tanggal LAI 10 Mar 2026. Pada 28 Jan 2026, gudang cabang klien terbakar akibat korsleting listrik dengan kerugian stok Rp9 M (> OM Rp1,5 M), namun going concern tidak terganggu. Bagaimana perlakuan yang tepat?',
    options: [
      'Adjusting Event (Tipe I): saldo persediaan per 31 Des 2025 diturunkan Rp9 M.',
      'Non-Adjusting Event (Tipe II): saldo 31 Des 2025 tidak disesuaikan, namun sifat peristiwa dan estimasi dampak wajib diungkapkan di CALK.',
      'Tidak perlu disesuaikan maupun diungkapkan karena terjadi di tahun 2026.',
      'Auditor wajib menerbitkan Disclaimer of Opinion karena stok terbakar tak bisa dihitung ulang.',
    ],
    correct: 1,
    explanation:
      'Kebakaran 28 Jan adalah kondisi yang BARU muncul setelah 31 Des (per 31 Des stok masih utuh) → Non-Adjusting Event (Tipe II, PSAK 210): angka LK 2025 tidak diubah, cukup diungkapkan secara memadai di CALK (dan dapat diberi paragraf EoM bila fundamental).',
  },
  {
    id: 'q11',
    area: 'Area IV · Opini & KAM',
    standard: 'SA 701 & SA 705',
    question:
      'Auditor baru ditunjuk Februari 2026 sehingga gagal menghadiri stock opname 31 Des 2025. Persediaan mencapai 48% total aset dan catatan stok tidak memadai sehingga prosedur alternatif gagal (dampak material DAN pervasif). Opini apa yang diterbitkan & bagaimana bagian KAM untuk emiten?',
    options: [
      'Wajar Dengan Pengecualian (Qualified); bagian KAM tetap disajikan.',
      'Tidak Wajar (Adverse); bagian KAM tetap disajikan untuk menjelaskan persediaan.',
      'Tidak Menyatakan Pendapat (Disclaimer of Opinion); dan auditor DILARANG mencantumkan bagian KAM.',
      'Wajar Tanpa Modifikasian dengan Paragraf Emphasis of Matter (EoM).',
    ],
    correct: 2,
    explanation:
      'Pembatasan ruang lingkup (ketidakmampuan memperoleh bukti cukup & tepat) yang material DAN pervasif → Disclaimer of Opinion (SA 705). Sesuai SA 705 par. 29, pada opini Disclaimer auditor DILARANG mencantumkan bagian KAM.',
  },
  {
    id: 'q12',
    area: 'Area I · Etika & Independensi',
    standard: 'KEPAP IAPI / IESBA',
    question:
      'Manajemen emiten (PIE) meminta divisi akuntansi dari KAP yang juga mengaudit LK-nya untuk menghitung pajak tangguhan material sekaligus menyusun draft LK yang akan diaudit KAP tersebut. Ancaman independensi utama apa yang timbul & apakah boleh dilakukan?',
    options: [
      'Advocacy Threat; diperbolehkan selama dikerjakan divisi berbeda dalam KAP yang sama.',
      'Self-Review Threat (Ancaman Telaah Pribadi); DILARANG bagi PIE/emiten karena tidak ada pengamanan yang cukup.',
      'Intimidation Threat; diperbolehkan jika disetujui tertulis oleh Direktur Utama klien.',
      'Familiarity Threat; diperbolehkan jika fee di bawah 15% total pendapatan KAP.',
    ],
    correct: 1,
    explanation:
      'Menyusun catatan akuntansi/LK atau estimasi material yang akan diaudit KAP sendiri menciptakan Self-Review Threat. Sesuai KEPAP IAPI / IESBA Seksi 600, jasa ini SECARA TEGAS DILARANG bagi emiten/PIE meskipun dikerjakan tim berbeda di KAP yang sama.',
  },
  {
    id: 'q13',
    area: 'Area III · Pinjaman & PSAK 201',
    standard: 'PSAK 201 Par. 74–75',
    question:
      'Per 31 Des 2025, PT Karya melanggar rasio debt covenant DER (aktual 2,9x vs syarat ≤2,5x) atas Kredit Investasi Rp25 M yang jatuh tempo 2029. Pada 14 Feb 2026 (sebelum LAI), bank menerbitkan Surat Waiver resmi. Bagaimana penyajian pinjaman per 31 Des 2025?',
    options: [
      'Tetap Liabilitas Jangka Panjang karena Waiver sudah terbit sebelum LAI ditandatangani.',
      'WAJIB direklasifikasi seluruhnya ke Liabilitas Jangka Pendek per 31 Des 2025; Waiver 14 Feb 2026 diungkapkan di CALK sebagai Non-Adjusting Event (PSAK 210).',
      'Dibagi 50% Lancar dan 50% Jangka Panjang.',
      'Dihapus dari neraca dan diungkapkan sebagai liabilitas kontinjensi.',
    ],
    correct: 1,
    explanation:
      'Sesuai PSAK 201 par. 74–75 (IAS 1), hak menunda pelunasan minimal 12 bulan dinilai tepat pada tanggal pelaporan (31 Des). Karena Waiver baru diperoleh setelah 31 Des, pinjaman WAJIB disajikan sebagai Liabilitas Jangka Pendek!',
  },
  {
    id: 'q14',
    area: 'Area III · Kas & PSAK 207',
    standard: 'PSAK 207',
    question:
      'Pada 15 Juli 2025, perusahaan menempatkan Deposito Berjangka 6 bulan (jatuh tempo 15 Januari 2026) sebesar Rp5 Miliar. Per 31 Des 2025 sisa jatuh temponya tinggal 15 hari. Bagaimana klasifikasi yang benar?',
    options: [
      'Masuk Kas dan Setara Kas karena sisa jatuh tempo dari 31 Des kurang dari 3 bulan.',
      'BUKAN Setara Kas — masuk Investasi Jangka Pendek / Aset Keuangan Lancar Lainnya karena tenor sejak tanggal penempatan adalah 6 bulan (> 3 bulan).',
      'Masuk Kas yang Dibatasi Penggunaannya.',
      'Masuk Aset Tidak Lancar.',
    ],
    correct: 1,
    explanation:
      'PSAK 207 par. 7 menegaskan Setara Kas hanya untuk investasi jangka pendek dengan jatuh tempo ≤ 3 bulan SEJAK TANGGAL PEROLEHAN/PENEMPATAN (bukan sisa umur dari 31 Desember!).',
  },
  {
    id: 'q15',
    area: 'Area III · Sewa PSAK 116',
    standard: 'PSAK 116',
    question:
      'Klien menyewa gudang selama 4 tahun senilai Rp500 juta/tahun, namun masih mencatat pembayaran Rp500 juta sebagai "Beban Sewa" biasa tanpa mengakui Aset Hak-Guna & Liabilitas Sewa. Apa dampak salah saji ini pada Neraca & EBITDA?',
    options: [
      'Aset dan Liabilitas understated; EBITDA juga understated (terlalu rendah) karena beban sewa masuk beban operasi, bukan penyusutan ROU & beban bunga.',
      'Aset dan Liabilitas overstated; EBITDA overstated.',
      'Tidak ada dampak pada Neraca maupun EBITDA.',
      'Hanya memengaruhi Laporan Arus Kas Aktivitas Investasi.',
    ],
    correct: 0,
    explanation:
      'Di bawah PSAK 116, lessee wajib mengakui ROU Asset & Lease Liability (sehingga tidak menerapkannya membuat Aset & Liabilitas understated!). Selain itu beban sewa operasi berubah menjadi Penyusutan ROU + Beban Bunga (di bawah EBITDA), sehingga EBITDA seharusnya lebih tinggi.',
  },
  {
    id: 'q16',
    area: 'Area III · Pajak & OCI',
    standard: 'PSAK 212 Par. 61A & PSAK 219',
    question:
      'Aktuaris klien melaporkan Keuntungan Aktuarial (Remeasurement PSAK 219) sebesar Rp200 juta yang diakui di OCI. Dengan tarif PPh Badan 22%, ke mana dampak Pajak Tangguhan sebesar Rp44 juta WAJIB dicatat?',
    options: [
      'Ke Beban Pajak Tangguhan di Laba Rugi (P&L).',
      'Ke Penghasilan Komprehensif Lain (OCI) sesuai PSAK 212 par. 61A (pajak mengikuti pos dasarnya!).',
      'Langsung mengurangi Saldo Laba (Retained Earnings) tanpa lewat OCI.',
      'Tidak perlu dihitung pajak tangguhannya karena termasuk beda tetap.',
    ],
    correct: 1,
    explanation:
      'Sesuai prinsip "backward tracing" PSAK 212 par. 61A, pajak kini dan pajak tangguhan atas pos yang diakui di luar Laba Rugi (di OCI) WAJIB diakui juga di OCI, bukan di Laba Rugi!',
  },
  {
    id: 'q17',
    area: 'Area III · OCI Recycling',
    standard: 'PSAK 201, 109, 216, 219',
    question:
      'Manakah di antara komponen Penghasilan Komprehensif Lain (OCI) berikut yang AKAN direklasifikasi (di-recycle) ke Laba Rugi (P&L) ketika aset/entitasnya dilepas?',
    options: [
      'Keuntungan/kerugian aktuarial program imbalan pasti (PSAK 219).',
      'Surplus revaluasi Aset Tetap (PSAK 216).',
      'Keuntungan nilai wajar investasi saham (instrumen ekuitas) yang ditetapkan pada FVOCI (PSAK 109).',
      'Selisih kurs penjabaran laporan keuangan entitas anak luar negeri (PSAK 221) dan obligasi pada FVOCI (PSAK 109).',
    ],
    correct: 3,
    explanation:
      'Ingat aturan emas OCI: 3 item yang TIDAK PERNAH di-recycle ke P&L adalah Actuarial Gain/Loss (PSAK 219), Surplus Revaluasi (PSAK 216), dan Saham FVOCI (PSAK 109). Sedangkan Translasi Anak Valas (PSAK 221), Obligasi FVOCI, dan Cash Flow Hedge DI-RECYCLE ke P&L saat pelepasan!',
  },
  {
    id: 'q18',
    area: 'Area III · Konsolidasi Grup',
    standard: 'SA 600 & PSAK 110',
    question:
      'PT Induk menjual persediaan (HPP Rp600 jt) ke PT Anak (kepemilikan 100%) seharga Rp1.000 jt. Per 31 Des, 40% barang tersebut masih berada di gudang PT Anak (belum terjual ke pihak eksternal). Berapa Unrealized Profit yang WAJIB dieliminasi pada Laporan Keuangan Konsolidasi?',
    options: [
      'Rp0 karena PT Induk dan PT Anak adalah badan hukum terpisah.',
      'Rp160 juta (40% × laba intercompany Rp400 juta), dicatat Dr. COGS / Cr. Persediaan + dampak DTA 22%!',
      'Rp400 juta seluruhnya walaupun 60% sudah terjual ke pihak luar.',
      'Rp600 juta sebesar HPP barang.',
    ],
    correct: 1,
    explanation:
      'Secara konsolidasi grup, laba atas barang yang belum terjual keluar grup (40% × Rp400 jt = Rp160 jt) belum terealisasi sehingga wajib dieliminasi dari Persediaan & COGS (PSAK 110) beserta dampak Pajak Tangguhannya (PSAK 212).',
  },
  {
    id: 'q19',
    area: 'Area III · Transfer Pricing',
    standard: 'PMK 172/2023 & PSAK 224',
    question:
      'PT Indo membayar Management Fee Rp8 Miliar ke Induk di Singapura namun tidak memiliki bukti deliverables/manfaat ekonomis nyata, lalu menuliskan di CALK bahwa "seluruh transaksi pihak berelasi dilakukan pada syarat wajar (arm\'s length)" tanpa punya TP Doc. Manakah pernyataan yang BENAR?',
    options: [
      'Klaim "arm\'s length" di CALK diperbolehkan selama direksi menandatangani MRL.',
      'Klaim "arm\'s length" di CALK DILARANG oleh PSAK 224 par. 23 tanpa bukti pendukung; selain itu kegagalan Benefit Test berisiko koreksi PPh Badan + Secondary Adjustment (Deemed Dividend PPh 26) sesuai PMK 172/2023!',
      'Transaksi di bawah Rp20 Miliar tidak memerlukan dokumentasi apa pun untuk jasa manajemen.',
      'Management Fee ke induk otomatis menjadi beda tetap tanpa eksposur PPh 26.',
    ],
    correct: 1,
    explanation:
      'PSAK 224 par. 23 melarang klaim arm\'s length kecuali syarat tersebut benar-benar dapat dibuktikan! Di Indonesia (PMK 172/2023), ambang jasa/royalti/bunga > Rp5 M sudah wajib Master File & Local File, dan koreksi primer berlanjut ke koreksi sekunder (Deemed Dividend!).',
  },
  {
    id: 'q20',
    area: 'Area III · Thin Cap Pajak',
    standard: 'PMK 169/2015 & PSAK 212',
    question:
      'Perusahaan manufaktur (non-bank/non-infrastruktur) memiliki rata-rata saldo Utang Rp100 M dan Modal Rp20 M (DER = 5:1). Sesuai PMK 169/2015, bagaimana dampak audit atas beban bunga tahun berjalan?',
    options: [
      'Seluruh beban bunga boleh dibiayakan secara fiskal asalkan ada perjanjian kredit.',
      'Rasio DER melebihi batas maksimal 4:1; beban bunga atas porsi kelebihan utang (di atas 4:1) WAJIB dikoreksi fiskal positif (tidak dapat dibiayakan secara pajak)!',
      'Utang di atas 4:1 harus direklasifikasi menjadi Ekuitas di Neraca komersial.',
      'Dikenakan PPN 11% atas kelebihan bunga.',
    ],
    correct: 1,
    explanation:
      'PMK 169/2015 membatasi rasio Utang terhadap Modal (DER) untuk tujuan pengurangan biaya bunga fiskal maksimal 4:1. Kelebihan porsi bunga menjadi koreksi fiskal positif di KKP D1.U!',
  },
  {
    id: 'q21',
    area: 'Area IV · Jasa Lain (AUP)',
    standard: 'SJT 4400 (Rev. 2021)',
    question:
      'KAP diminta Bank untuk melakukan perikatan Agreed-Upon Procedures (AUP) memverifikasi penggunaan dana kredit investasi Rp50 Miliar. Manakah kalimat yang PALING TEPAT untuk Laporan AUP?',
    options: [
      '"Menurut opini kami, penggunaan dana kredit telah disajikan secara wajar sesuai ketentuan bank."',
      '"Tidak ada hal yang menjadi perhatian kami yang menyebabkan kami percaya adanya penyimpangan."',
      '"Kami telah mencocokkan 100% bukti transfer terhadap daftar faktur mesin dan menemukan selisih sebesar Rp450 juta yang tidak didukung faktur." (Temuan Faktual murni tanpa opini/kesimpulan!)',
      '"Kami memberikan Limited Assurance atas kepatuhan kreditur."',
    ],
    correct: 2,
    explanation:
      'AUP (SJT 4400 / ISRS 4400) adalah perikatan NON-ASSURANCE: praktisi DILARANG memberi opini positif (Audit) maupun kesimpulan negatif (Review), melainkan hanya melaporkan Factual Findings (Temuan Faktual)!',
  },
  {
    id: 'q22',
    area: 'Area IV · Review Engagement',
    standard: 'SPR 2400 / 2410 (ISRE)',
    question:
      'Prosedur utama apakah yang dilaksanakan praktisi dalam Perikatan Reviu atas Laporan Keuangan Interim (SPR 2410) untuk memberikan Limited Assurance?',
    options: [
      'Stock Opname 100% gudang dan pengiriman konfirmasi positif seluruh piutang usaha.',
      'Wawancara (Inquiry) dengan manajemen/staf keuangan serta Prosedur Analitis (Analytical Procedures).',
      'Hanya menyusun laporan keuangan dari Trial Balance klien tanpa analisis apa pun.',
      'Pengujian Test of Controls (ITGC) penuh sepanjang 12 bulan.',
    ],
    correct: 1,
    explanation:
      'Sesuai SPR 2400/2410, perikatan Reviu mengandalkan Inquiry & Analytical Procedures (tidak wajib konfirmasi/opname kecuali muncul indikasi salah saji material!).',
  },
  {
    id: 'q23',
    area: 'Area IV · Going Concern',
    standard: 'SA 570 Par. 22–23',
    question:
      'Terdapat ketidakpastian material atas kelangsungan usaha klien (rugi berulang & defisit modal kerja), NAMUN manajemen telah mengungkapkannya secara lengkap dan memadai di Catatan 32 atas LK. Opini & paragraf apakah yang tepat?',
    options: [
      'Wajar Tanpa Modifikasian + Paragraf Emphasis of Matter (EoM) sesuai SA 706.',
      'Wajar Tanpa Modifikasian + Paragraf terpisah "Ketidakpastian Material Terkait dengan Kelangsungan Usaha" (MURGC) sesuai SA 570 par. 22!',
      'Wajar Dengan Pengecualian (Qualified Opinion) otomatis.',
      'Tidak Menyatakan Pendapat (Disclaimer of Opinion).',
    ],
    correct: 1,
    explanation:
      'Jebakan klasik ujian CPA! Jika Going Concern diungkapkan secara memadai di CALK, opini tetap WTP dengan paragraf terpisah khusus MURGC sesuai SA 570 par. 22 (BUKAN paragraf EoM SA 706!). Jika TIDAK diungkapkan → barulah WDP/Tidak Wajar!',
  },
  {
    id: 'q24',
    area: 'Area II · Fraud & SA 240',
    standard: 'SA 240 (D6 JET)',
    question:
      'Mengapa Journal Entry Testing (JET — pengujian jurnal manual & penyesuaian akhir periode pada Full GL) WAJIB dilakukan pada SETIAP audit laporan keuangan tanpa pengecualian?',
    options: [
      'Untuk menguji apakah perangkat lunak akuntansi klien sudah dibayar lisensinya.',
      'Karena Management Override of Controls adalah presumed fraud risk yang selalu ada di setiap entitas (SA 240 par. 32), tidak peduli seberapa kuat kontrol internalnya!',
      'Hanya wajib jika klien mengalami kerugian bersih.',
      'Untuk menggantikan seluruh pengujian konfirmasi eksternal SA 505.',
    ],
    correct: 1,
    explanation:
      'Sesuai SA 240 par. 31–33, manajemen selalu berada pada posisi unik untuk mengabaikan pengendalian (Management Override). Maka pengujian JET (D6), telaah estimasi atas bias manajemen, dan transaksi luar biasa di luar bisnis normal WAJIB di setiap audit!',
  },
  {
    id: 'q25',
    area: 'Area III · Goodwill & PSAK 236',
    standard: 'PSAK 236 & PSAK 238',
    question:
      'Bagaimana perlakuan akuntansi yang benar atas Goodwill hasil akuisisi pihak ketiga (PSAK 103) dan kerugian penurunan nilainya (impairment)?',
    options: [
      'Diamortisasi garis lurus maksimal 10 tahun dan impairment-nya boleh dibalik jika kinerja membaik.',
      'TIDAK diamortisasi; WAJIB diuji penurunan nilai setiap tahun (minimal sekali setahun), dan kerugian impairment Goodwill TIDAK PERNAH boleh dibalik di periode mendatang!',
      'Diamortisasi 5 tahun dan hanya diuji impairment bila ada indikator kerugian.',
      'Langsung dibebankan ke Laba Rugi pada tanggal akuisisi.',
    ],
    correct: 1,
    explanation:
      'PSAK 236 par. 10 & par. 124: Goodwill tidak diamortisasi, wajib uji impairment tahunan pada tingkat CGU, dan sekali di-impair TIDAK BOLEH dibalik (reversal dilarang!).',
  },
  {
    id: 'q26',
    area: 'Area III · Provisi PSAK 237',
    standard: 'PSAK 237 & SA 501',
    question:
      'Balasan Konfirmasi Advokat (SA 501) menyatakan klien digugat Rp8 M oleh pelanggan, probabilitas kalah dinilai "Possible" (sekitar 30% — tidak probable, tidak remote). Bagaimana perlakuan di LK 31 Des?',
    options: [
      'Akui Provisi Rp8 M di Neraca dan Beban Litigasi di Laba Rugi.',
      'Akui Provisi sebesar 30% × Rp8 M = Rp2,4 M di Neraca.',
      'TIDAK diakui di Neraca — wajib diungkapkan sebagai Liabilitas Kontinjensi di CALK!',
      'Tidak perlu dicatat maupun diungkapkan.',
    ],
    correct: 2,
    explanation:
      'Kaidah PSAK 237: Probable (>50%) + dapat diestimasi andal → Akui Provisi di Neraca. Possible (≤50%, tidak remote) → Ungkapkan Liabilitas Kontinjensi di CALK. Remote → Abaikan.',
  },
  {
    id: 'q27',
    area: 'Area III · Deal Advisory (FDD)',
    standard: 'Financial Due Diligence (QoE)',
    question:
      'Perusahaan target akuisisi melaporkan EBITDA Rp60 M yang di dalamnya termasuk keuntungan satu kali (one-off) penjualan tanah pabrik sebesar Rp15 M. Bagaimana perlakuan tim Financial Due Diligence (FDD) saat menghitung Normalized EBITDA?',
    options: [
      'Tetap Rp60 M karena keuntungan jual tanah sah menurut PSAK 216.',
      'Mengeluarkan keuntungan one-off Rp15 M sehingga Normalized EBITDA menjadi Rp45 M (mencerminkan laba operasional berulang untuk menentukan harga beli!).',
      'Menambahkan Rp15 M sehingga menjadi Rp75 M.',
      'Memasukkan Rp15 M sebagai Debt-Like Item.',
    ],
    correct: 1,
    explanation:
      'Berbeda dengan audit kepatuhan PSAK, FDD Quality of Earnings (QoE) mencari sustainable run-rate EBITDA — semua laba/rugi one-off wajib dinormalisasi keluar agar investor tidak membayar kemahalan!',
  },
  {
    id: 'q28',
    area: 'Area II · Audit Data Analytics',
    standard: 'SA 240 & Benford\'s Law',
    question:
      'Dalam analisis Benford\'s Law pada 50.000 baris transaksi jurnal pengeluaran kas, digit pertama angka "9" muncul sebanyak 16% (padahal ekspektasi alami Benford hanya 4,6%). Apa indikasi fraud yang paling mungkin?',
    options: [
      'Sistem ERP berfungsi sangat sempurna tanpa anomali.',
      'Potensi pemecahan transaksi tepat di bawah batas otorisasi (threshold splitting, misal Rp9,9 juta untuk menghindari approval Manager Rp10 juta)!',
      'Klien menggunakan metode penyusutan garis lurus.',
      'Perusahaan mengalami deflasi musiman.',
    ],
    correct: 1,
    explanation:
      'Lonjakan tidak wajar pada digit 8 atau 9 di analisis Benford adalah red flag klasik pemecahan invoice/transaksi tepat di bawah batas persetujuan (misal Rp9,8 jt atau Rp99 jt agar lolos tanpa tanda tangan direksi!).',
  },
  {
    id: 'q29',
    area: 'Area III · Pajak Industri',
    standard: 'UU HKPD & PP 9/2022',
    question:
      'Manakah pasangan industri dan perlakuan pajak/akun khusus yang BENAR di Indonesia?',
    options: [
      'Logistik murni wajib Stock Opname Barang Dagang; Restoran memungut PPN 11% atas makanan di tempat.',
      'Restoran memungut Pajak Daerah PB1 10% (bukan PPN!); Jasa Konstruksi dikenakan PPh Final Pasal 4(2) (PP 9/2022) bukan PPh Badan 22%; Logistik tidak memiliki Persediaan Barang Dagang.',
      'Konstruksi wajib mengakui Pajak Tangguhan 22% atas seluruh pendapatan proyek finalnya.',
      'Perkebunan Sawit menilai pohon sawit (Bearer Plants) dengan Nilai Wajar PSAK 241.',
    ],
    correct: 1,
    explanation:
      'Tepat! Restoran tunduk pada PB1/PBJT 10% (UU HKPD), Konstruksi tunduk pada PPh Final Ps. 4(2) PP 9/2022 (sehingga tidak membentuk pajak tangguhan atas penghasilan finalnya), Logistik tidak punya persediaan barang dagang, dan pohon sawit (Bearer Plants) mengikuti PSAK 216 (sedangkan TBS di pohon mengikuti PSAK 241)!',
  },
  {
    id: 'q30',
    area: 'Area I · SOX 404 & SOC 1',
    standard: 'SA 402 & SPA 3402 (ISAE 3402)',
    question:
      'Klien menggunakan vendor cloud payroll pihak ketiga yang memproses seluruh gaji karyawan. Untuk mengandalkan pengendalian internal vendor tersebut (Control Risk di bawah maksimum), laporan SOC 1 jenis apakah yang dibutuhkan auditor?',
    options: [
      'SOC 1 Type 1 cukup karena sudah menguji efektivitas operasi selama 12 bulan.',
      'SOC 1 Type 2 (mencakup pengujian efektivitas operasi pengendalian sepanjang periode, umumnya minimal 6–12 bulan) + pengujian Complementary User Entity Controls (CUEC)!',
      'Cukup surat pernyataan email dari sales vendor cloud.',
      'Laporan AUP SJT 4400 atas saldo kas vendor.',
    ],
    correct: 1,
    explanation:
      'SOC 1 Type 1 hanya menilai DESAIN kontrol pada 1 titik tanggal saja. Untuk mengandalkan kontrol (menurunkan Control Risk), SA 402 mewajibkan bukti efektivitas operasi melalui laporan SOC 1 Type 2!',
  },
];

// 3 Interactive CPA Task-Based Simulations (TBS) — Isi Jurnal AJE & Dampak Laba Langsung!
export const CPA_TBS_SIMULATIONS = [
  {
    id: 'tbs-1',
    code: 'TBS-01 · Sales Cutoff & COGS Pair (PSAK 115)',
    scenario:
      'Per 30 Des 2025, PT Nusantara menerbitkan faktur penjualan kredit Rp1.000 juta (tanpa PPN untuk penyederhanaan, HPP Rp700 juta) dengan syarat FOB Destination. Bukti Surat Jalan menunjukkan barang baru diterima pelanggan pada 4 Januari 2026. Susun Jurnal Koreksi AJE per 31 Desember 2025 dan hitung dampak neto ke Laba Sebelum Pajak (Rp Juta)!',
    accountChoices: [
      'Pendapatan Penjualan',
      'Piutang Usaha',
      'Persediaan Barang Dagang',
      'Beban Pokok Penjualan (COGS)',
      'Kas dan Setara Kas',
      'Uang Muka Pelanggan',
    ],
    expectedLines: [
      { label: 'Baris 1 (Debit — Balik Penjualan)', side: 'Dr', account: 'Pendapatan Penjualan', amount: 1000 },
      { label: 'Baris 2 (Kredit — Balik Piutang)', side: 'Cr', account: 'Piutang Usaha', amount: 1000 },
      { label: 'Baris 3 (Debit — Kembalikan Stok)', side: 'Dr', account: 'Persediaan Barang Dagang', amount: 700 },
      { label: 'Baris 4 (Kredit — Balik HPP/COGS)', side: 'Cr', account: 'Beban Pokok Penjualan (COGS)', amount: 700 },
    ],
    expectedNetProfitImpact: -300, // Laba turun Rp300 juta (-1000 + 700)
    explanation:
      'Karena FOB Destination baru berpindah kendali 4 Jan 2026, penjualan Rp1.000 jt dan HPP Rp700 jt harus dibalik dari FY 2025. Dampak neto ke Laba Sebelum Pajak = −Rp1.000 jt + Rp700 jt = −Rp300 juta!',
  },
  {
    id: 'tbs-2',
    code: 'TBS-02 · Covenant Breach Reclassification (PSAK 201 Par. 74–75)',
    scenario:
      'PT Karya memiliki Kredit Investasi Rp15.000 juta (sebelumnya dicatat 100% di Pinjaman Bank Jangka Panjang). Per 31 Des 2025 rasio DER melanggar syarat bank dan Waiver baru terbit 15 Feb 2026. Susun Jurnal Reklasifikasi (RJE) per 31 Des 2025 dan tentukan dampaknya terhadap Laba Bersih!',
    accountChoices: [
      'Pinjaman Bank Jangka Panjang',
      'Bagian Lancar Pinjaman Bank (Liabilitas Lancar)',
      'Beban Bunga Pinjaman',
      'Kas dan Setara Kas',
      'Beban Denda Covenant',
    ],
    expectedLines: [
      { label: 'Baris 1 (Debit — Keluarkan dari Jangka Panjang)', side: 'Dr', account: 'Pinjaman Bank Jangka Panjang', amount: 15000 },
      { label: 'Baris 2 (Kredit — Pindah ke Liabilitas Lancar)', side: 'Cr', account: 'Bagian Lancar Pinjaman Bank (Liabilitas Lancar)', amount: 15000 },
    ],
    expectedNetProfitImpact: 0,
    explanation:
      'Sesuai PSAK 201 par. 74–75, Waiver Februari tidak menyelamatkan klasifikasi 31 Des → seluruh Rp15.000 jt direklasifikasi ke Liabilitas Lancar (RJE). Karena ini reklasifikasi Neraca, dampaknya ke Laba Bersih adalah Rp0!',
  },
  {
    id: 'tbs-3',
    code: 'TBS-03 · Unrecorded Liability via SURL (D1.N · SA 330)',
    scenario:
      'Saat menguji pembayaran bank tanggal 14 Januari 2026 (SURL), kamu menemukan pembayaran biaya jasa konsultan IT bulan Desember 2025 sebesar Rp240 juta yang belum dicatat sebagai utang/akrual per 31 Desember 2025. Susun Jurnal Koreksi AJE per 31 Des 2025 dan hitung dampaknya ke Laba Sebelum Pajak!',
    accountChoices: [
      'Beban Jasa Profesional / Konsultan',
      'Beban Masih Harus Dibayar (Akrual)',
      'Biaya Dibayar di Muka (Prepaid)',
      'Kas dan Setara Kas',
      'Pendapatan Lain-lain',
    ],
    expectedLines: [
      { label: 'Baris 1 (Debit — Akui Beban Desember)', side: 'Dr', account: 'Beban Jasa Profesional / Konsultan', amount: 240 },
      { label: 'Baris 2 (Kredit — Akui Akrual per 31 Des)', side: 'Cr', account: 'Beban Masih Harus Dibayar (Akrual)', amount: 240 },
    ],
    expectedNetProfitImpact: -240,
    explanation:
      'Jasa sudah diterima di Desember 2025 sehingga wajib diakui secara akrual pada FY 2025: Dr. Beban Jasa Profesional Rp240 jt / Cr. Beban Masih Harus Dibayar Rp240 jt. Laba Sebelum Pajak turun −Rp240 juta!',
  },
];

export const FLASHCARDS = [
  { id: 'fc1', deck: 'Asersi & Arah Uji', front: 'Vouching menguji asersi apa, arahnya ke mana, dan mencegah salah saji apa?', back: 'Asersi: Existence / Occurrence\nArah: Catatan Akuntansi (GL/Jurnal) → Dokumen Sumber\nMencegah: OVERSTATEMENT (penjualan/aset fiktif).' },
  { id: 'fc2', deck: 'Asersi & Arah Uji', front: 'Tracing menguji asersi apa, arahnya ke mana, dan mencegah salah saji apa?', back: 'Asersi: Completeness (Kelengkapan)\nArah: Dokumen Sumber (DO/GRN) → Catatan Akuntansi (GL)\nMencegah: UNDERSTATEMENT (transaksi lupa dicatat).' },
  { id: 'fc3', deck: 'Asersi & Arah Uji', front: 'Stock Opname: bedakan arah Sheet-to-Floor vs Floor-to-Sheet!', back: 'Sheet-to-Floor (Daftar Stok → Fisik Gudang): menguji EXISTENCE.\nFloor-to-Sheet (Fisik Gudang → Daftar Stok): menguji COMPLETENESS.' },
  { id: 'fc4', deck: 'Asersi & Arah Uji', front: 'Apa prosedur #1 paling efektif untuk menguji Completeness Utang Usaha (D1.N)?', back: 'SURL (Search for Unrecorded Liabilities): periksa Cash Disbursements pasca 31 Des (Jan–Mar), Unpaid Invoices File, dan Open GRN!' },
  { id: 'fc5', deck: 'Pinjaman & PSAK', front: 'Aturan Emas PSAK 201 par. 74–75: Klien melanggar Covenant Bank per 31 Des, lalu dapat Surat Waiver tanggal 15 Februari. Klasifikasi utangnya Lancar atau Jangka Panjang?', back: 'TETAP LIABILITAS JANGKA PENDEK (Current) per 31 Des!\nWaiver hanya menyelamatkan klasifikasi Jangka Panjang jika terbit PADA ATAU SEBELUM 31 Desember. Waiver Februari hanya Non-Adjusting Subsequent Event di CALK.' },
  { id: 'fc6', deck: 'Pinjaman & PSAK', front: 'Deposito berjangka 6 bulan ditempatkan 15 Agustus (jatuh tempo 15 Februari). Masuk Setara Kas per 31 Des atau bukan?', back: 'BUKAN Setara Kas! Sesuai PSAK 207, Setara Kas hanya deposito dengan jatuh tempo ≤ 3 bulan SEJAK TANGGAL PENEMPATAN (bukan sisa umur dari 31 Des). Masuk Investasi Jangka Pendek.' },
  { id: 'fc7', deck: 'Pinjaman & PSAK', front: 'Konversi Cepat Penomoran Baru PSAK 2024+: PSAK 71, 72, 73, 14, 16, 24, 57 menjadi apa?', back: '71 → PSAK 109 (Instrumen Keuangan/ECL)\n72 → PSAK 115 (Pendapatan)\n73 → PSAK 116 (Sewa)\n14 → PSAK 202 (Persediaan)\n16 → PSAK 216 (Aset Tetap)\n24 → PSAK 219 (Imbalan Kerja)\n57 → PSAK 237 (Provisi & Kontinjensi)' },
  { id: 'fc8', deck: 'Pinjaman & PSAK', front: 'Kapan Provisi (PSAK 237) WAJIB diakui di Neraca vs hanya diungkapkan di CALK?', back: 'Probable (>50%) + dapat diestimasi andal → AKUI PROVISI di Neraca.\nPossible (tidak probable, tidak remote) → UNGKAPKAN sebagai Liabilitas Kontinjensi di CALK.\nRemote → Tidak perlu dicatat/diungkap.' },
  { id: 'fc9', deck: 'Standar SA & Opini', front: 'Sebutkan 2 Presumed Fraud Risks wajib menurut SA 240 di setiap audit!', back: '1. Pengakuan Pendapatan (Revenue Recognition — D1.W)\n2. Pengabaian Pengendalian oleh Manajemen (Management Override of Controls — wajib uji JET di D6!)' },
  { id: 'fc10', deck: 'Standar SA & Opini', front: 'Matriks Opini Modifikasian (SA 705): Salah Saji vs Pembatasan Ruang Lingkup!', back: 'Salah Saji Material: Tidak Pervasif = WDP (Qualified) | Pervasif = Tidak Wajar (Adverse).\nPembatasan Ruang Lingkup: Tidak Pervasif = WDP (Qualified) | Pervasif = Disclaimer (dilarang ada KAM!).' },
  { id: 'fc11', deck: 'Standar SA & Opini', front: 'Bedakan Paragraf EoM, OM (SA 706), dan MURGC (SA 570)!', back: 'EoM: menyorot hal penting yang SUDAH diungkap tepat di LK.\nOM: hal di LUAR LK terkait audit (misal auditor tahun lalu KAP lain).\nMURGC: paragraf terpisah khusus Ketidakpastian Material Kelangsungan Usaha (bukan EoM!).' },
  { id: 'fc12', deck: 'Standar SA & Opini', front: 'Berapa lama batas maksimal final assembly Kertas Kerja Audit (SA 230) & tanggal wajib MRL (SA 580)?', back: 'Final Assembly KKP: maksimal 60 hari setelah tanggal LAI (SA 230).\nTanggal MRL: sedekat mungkin dan tidak boleh setelah tanggal LAI (umumnya SAMA persis dengan tanggal LAI — SA 580).' },
  { id: 'fc13', deck: 'Fraud & Risiko', front: 'Apa perbedaan Kiting, Lapping, dan Channel Stuffing?', back: 'Kiting: manipulasi float transfer antarbank agar kas terhitung ganda.\nLapping: pencurian pelunasan piutang pelanggan A ditutup uang pelanggan B.\nChannel Stuffing: mendorong pengiriman stok berlebih akhir tahun lalu diretur Januari.' },
  { id: 'fc14', deck: 'Fraud & Risiko', front: 'Jika RMM (IR × CR) NAIK sementara Audit Risk (AR) tetap 5%, apa yang terjadi pada Detection Risk (DR) & ukuran sampel?', back: 'DR harus TURUN (DR = AR / RMM).\nDampak: Ukuran sampel MEMBESAR, pengujian digeser ke tanggal neraca (year-end), dan pakai bukti eksternal lebih andal.' },
  { id: 'fc15', deck: 'Fraud & Risiko', front: 'Apa kepanjangan ARC dalam Segregation of Duties (SoD)?', back: 'A = Authorization (Otorisasi)\nR = Recording (Pencatatan)\nC = Custody (Penyimpanan Aset)\nKetiganya wajib dipisahkan pada orang berbeda!' },
  { id: 'fc16', deck: 'Fraud & Risiko', front: 'Sebutkan 5 Ancaman Independensi menurut KEPAP IAPI / IESBA!', back: '1. Self-Interest (Kepentingan Pribadi)\n2. Self-Review (Telaah Pribadi)\n3. Advocacy (Advokasi)\n4. Familiarity (Kedekatan)\n5. Intimidation (Intimidasi)' },
  { id: 'fc17', deck: 'KKP & Tickmarks', front: 'Apa arti Tickmark audit standar: ^, <->, TB, PY, CF, V, R?', back: '^ = Footed (jumlah vertikal benar)\n<-> = Cross-footed (jumlah horizontal benar)\nTB = Agreed to Trial Balance\nPY = Agreed to Prior Year Audited FS\nCF = Confirmed direct with 3rd party\nV = Vouched to source document\nR = Recalculated independently' },
  { id: 'fc18', deck: 'KKP & Tickmarks', front: 'Sebutkan kode warna font Excel standar audit Big 4 / KAP!', back: 'Hitam = Formula sheet sama\nHijau = Link dari tab/sheet lain\nBiru = Input angka manual (TB/PBC/Konfirmasi)\nMerah Bold = Tickmarks & Cross-Ref indeks KKP' },
  { id: 'fc19', deck: 'KKP & Tickmarks', front: 'Bedakan AJE, RJE, dan PAJE / SAD (D15.B)!', back: 'AJE: Jurnal penyesuaian yang disetujui & dibukukan klien (berdampak ke Laba/Ekuitas).\nRJE: Jurnal reklasifikasi penyajian antar akun (tidak ubah Laba Bersih).\nPAJE / SAD: Salah saji > Clearly Trivial yang TIDAK dibukukan klien (diuji agregatnya vs OM!).' },
  { id: 'fc20', deck: 'KKP & Tickmarks', front: 'Indeks KKP KAP: Apa isi D1.D, D1.E, D1.G, D1.J, D1.N, D1.Q, D1.U, D1.W, D6, D15.B?', back: 'D1.D Kas | D1.E Piutang | D1.G Persediaan | D1.J Aset Tetap | D1.N Utang Usaha | D1.Q Pinjaman Bank | D1.U Perpajakan | D1.W Pendapatan | D6 JET | D15.B PAJE/AJE/SAD.' },
];
