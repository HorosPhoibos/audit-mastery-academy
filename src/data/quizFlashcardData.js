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
