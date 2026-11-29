import React, { useState } from 'react';
import { Scale, CheckCircle2, AlertTriangle, FileText, GitCommit } from 'lucide-react';
import DepthBlock from '../ui/DepthBlock';

export default function OpinionDecisionLab() {
  const [issueType, setIssueType] = useState('none'); // 'none' | 'misstatement' | 'scope' | 'going-concern'
  const [severity, setSeverity] = useState('material'); // 'immaterial' | 'material' | 'pervasive'
  const [gcDisclosed, setGcDisclosed] = useState('yes'); // 'yes' | 'no'
  const [isListed, setIsListed] = useState(true);

  // Subsequent Events simulator
  const [seConditionExisted, setSeConditionExisted] = useState('yes');

  // Determine opinion verdict (SA 700 / 701 / 705 / 706 / 570)
  let verdict = {
    opinion: 'Wajar Tanpa Modifikasian (Unmodified / WTP)',
    code: 'SA 700',
    tone: 'emerald',
    kamRule: isListed
      ? 'WAJIB menyajikan bagian Hal Audit Utama (KAM — SA 701).'
      : 'KAM tidak wajib untuk non-emiten kecuali diatur regulasi/disepakati.',
    extraPara: 'Tidak ada paragraf modifikasi. Paragraf EoM/OM (SA 706) opsional hanya bila ada hal fundamental yang sudah diungkapkan memadai di LK.',
    wording:
      '"Menurut opini kami, laporan keuangan terlampir menyajikan secara wajar, dalam semua hal yang material, posisi keuangan PT XXX tanggal 31 Desember 20XX, serta kinerja keuangan dan arus kasnya untuk tahun yang berakhir pada tanggal tersebut, sesuai dengan Standar Akuntansi Keuangan di Indonesia."',
  };

  if (issueType === 'misstatement') {
    if (severity === 'material') {
      verdict = {
        opinion: 'Wajar Dengan Pengecualian (Qualified Opinion / WDP)',
        code: 'SA 705 (Par. 7a)',
        tone: 'gold',
        kamRule: isListed
          ? 'Bagian KAM TETAP disajikan (SA 701), namun masalah penyebab WDP cukup dirujuk ke Basis Opini WDP (tidak diulang di KAM).'
          : 'Jelaskan dampak kuantitatif salah saji secara jelas pada Basis untuk Opini WDP.',
        extraPara: 'Judul berubah menjadi "Opini Wajar Dengan Pengecualian" diikuti "Basis untuk Opini Wajar Dengan Pengecualian".',
        wording:
          '"Menurut opini kami, KECUALI untuk dampak hal yang dijelaskan dalam paragraf Basis untuk Opini Wajar Dengan Pengecualian, laporan keuangan terlampir menyajikan secara wajar..."',
      };
    } else if (severity === 'pervasive') {
      verdict = {
        opinion: 'Tidak Wajar (Adverse Opinion)',
        code: 'SA 705 (Par. 8)',
        tone: 'crimson',
        kamRule: isListed
          ? 'Bagian KAM tetap dimungkinkan secara teknis, namun fokus utama berada pada Basis untuk Opini Tidak Wajar.'
          : 'Wajib komunikasikan secara formal ke TCWG (SA 260) dan pertimbangkan dampak regulasi OJK.',
        extraPara: 'Salah saji berdampak Material DAN Pervasif (memengaruhi banyak elemen utama LK atau proporsi fundamental LK).',
        wording:
          '"Menurut opini kami, karena signifikansi hal yang dijelaskan dalam paragraf Basis untuk Opini Tidak Wajar, laporan keuangan terlampir TIDAK MENYAJIKAN SECARA WAJAR posisi keuangan PT XXX..."',
      };
    }
  } else if (issueType === 'scope') {
    if (severity === 'material') {
      verdict = {
        opinion: 'Wajar Dengan Pengecualian (Qualified — Pembatasan Ruang Lingkup)',
        code: 'SA 705 (Par. 7b)',
        tone: 'gold',
        kamRule: isListed
          ? 'Bagian KAM tetap disajikan untuk area audit penting lainnya; masalah pembatasan ruang lingkup dijelaskan di Basis Opini.'
          : 'Ungkapkan prosedur yang gagal dilakukan (misal tidak bisa observasi stok & prosedur alternatif gagal).',
        extraPara: 'Gunakan frasa "kecuali untuk KEMUNGKINAN dampak..." (bukan "dampak pasti" karena auditor tidak punya bukti!).',
        wording:
          '"Menurut opini kami, KECUALI untuk kemungkinan dampak hal yang dijelaskan dalam paragraf Basis untuk Opini Wajar Dengan Pengecualian, laporan keuangan terlampir menyajikan secara wajar..."',
      };
    } else if (severity === 'pervasive') {
      verdict = {
        opinion: 'Tidak Menyatakan Pendapat (Disclaimer of Opinion)',
        code: 'SA 705 (Par. 9 & Par. 29)',
        tone: 'crimson',
        kamRule: 'DILARANG KERAS mencantumkan bagian KAM (SA 705 par. 29)! (Jebakan Ujian CPA #1!)',
        extraPara: 'Auditor juga mengubah paragraf pendahuluan dari "Kami telah mengaudit" menjadi "Kami ditugaskan untuk mengaudit" dan meringkas paragraf Tanggung Jawab Auditor.',
        wording:
          '"Kami TIDAK MENYATAKAN SUATU OPINI atas laporan keuangan terlampir. Karena signifikansi hal yang dijelaskan dalam paragraf Basis untuk Tidak Menyatakan Pendapat, kami tidak dapat memperoleh bukti audit yang cukup dan tepat..."',
      };
    }
  } else if (issueType === 'going-concern') {
    if (gcDisclosed === 'yes') {
      verdict = {
        opinion: 'Wajar Tanpa Modifikasian + Paragraf MURGC (SA 570)',
        code: 'SA 570 (Par. 22)',
        tone: 'cobalt',
        kamRule: isListed
          ? 'WAJIB menyertakan paragraf terpisah "Ketidakpastian Material Terkait dengan Kelangsungan Usaha" (BUKAN paragraf EoM!) + bagian KAM.'
          : 'Paragraf MURGC diletakkan terpisah setelah Basis Opini & menegaskan "Opini kami tidak dimodifikasi sehubungan dengan hal tersebut."',
        extraPara: 'Jebakan CPA: Paragraf Going Concern (MURGC) adalah paragraf terpisah sesuai SA 570, BUKAN Emphasis of Matter (SA 706)!',
        wording:
          '"Ketidakpastian Material Terkait dengan Kelangsungan Usaha: Kami menarik perhatian pada Catatan 32 atas laporan keuangan, yang mengindikasikan bahwa Perusahaan mengalami rugi bersih dan liabilitas lancar melebihi aset lancar... Opini kami tidak dimodifikasi sehubungan dengan hal tersebut."',
      };
    } else {
      verdict = {
        opinion: 'Wajar Dengan Pengecualian (WDP) atau Tidak Wajar (Adverse)!',
        code: 'SA 570 (Par. 23)',
        tone: 'crimson',
        kamRule: 'Karena manajemen MENOLAK mengungkapkan ketidakpastian material kelangsungan usaha di CALK, ini menjadi Salah Saji Material/Pervasif!',
        extraPara: 'Jangan pernah memberi WTP + MURGC jika klien tidak mengungkapkan masalah going concern-nya di CALK!',
        wording:
          '"Laporan keuangan tidak mengungkapkan secara memadai adanya ketidakpastian material yang dapat menimbulkan keraguan signifikan atas kemampuan entitas untuk mempertahankan kelangsungan usahanya..."',
      };
    }
  }

  return (
    <div style={{ display: 'grid', gap: 18 }}>
      <div className="card" style={{ padding: 24 }}>
        <span className="eyebrow" style={{ color: 'var(--accent-cobalt)' }}>
          Lab 04 · Interactive Audit Opinion Decision Tree (SA 700, 701, 705, 706, 570)
        </span>
        <h3 style={{ fontSize: 20, fontWeight: 800, marginTop: 4, marginBottom: 14 }}>
          Simulator Penentuan Opini LAI, KAM & Paragraf Tambahan
        </h3>

        <div className="grid-2" style={{ gap: 18, alignItems: 'start' }}>
          {/* Controls */}
          <div style={{ display: 'grid', gap: 14 }}>
            <div>
              <div style={{ fontSize: 12, fontWeight: 800, color: 'var(--text-muted)', marginBottom: 8 }}>
                1. Jenis Kondisi / Temuan Akhir Audit (Fase E):
              </div>
              <div style={{ display: 'grid', gap: 6 }}>
                {[
                  { id: 'none', label: 'Bersih — Tidak ada salah saji material atau pembatasan' },
                  { id: 'misstatement', label: 'Salah Saji LK (Disagreement PSAK / AJE Ditolak)' },
                  { id: 'scope', label: 'Pembatasan Ruang Lingkup (Bukti Audit Tak Cukup)' },
                  { id: 'going-concern', label: 'Ketidakpastian Material Going Concern (SA 570)' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className={`chip ${issueType === opt.id ? 'active' : ''}`}
                    style={{ textAlign: 'left', justifyContent: 'flex-start', padding: '9px 12px', width: '100%' }}
                    onClick={() => setIssueType(opt.id)}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {(issueType === 'misstatement' || issueType === 'scope') && (
              <div>
                <div style={{ fontSize: 12, fontWeight: 800, color: 'var(--text-muted)', marginBottom: 8 }}>
                  2. Tingkat Dampak Temuan (Materialitas & Pervasivitas):
                </div>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                  {[
                    { id: 'immaterial', label: 'Tidak Material (< OM)' },
                    { id: 'material', label: 'Material, Tidak Pervasif' },
                    { id: 'pervasive', label: 'Material DAN Pervasif' },
                  ].map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      className={`chip ${severity === s.id ? 'active' : ''}`}
                      onClick={() => setSeverity(s.id)}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {issueType === 'going-concern' && (
              <div>
                <div style={{ fontSize: 12, fontWeight: 800, color: 'var(--text-muted)', marginBottom: 8 }}>
                  2. Apakah Manajemen Mengungkapkan Secara Memadai di CALK?
                </div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className={`chip ${gcDisclosed === 'yes' ? 'active' : ''}`}
                    onClick={() => setGcDisclosed('yes')}
                  >
                    Ya, Diungkap Memadai di CALK
                  </button>
                  <button
                    type="button"
                    className={`chip ${gcDisclosed === 'no' ? 'active' : ''}`}
                    onClick={() => setGcDisclosed('no')}
                  >
                    Tidak Diungkapkan Manajemen!
                  </button>
                </div>
              </div>
            )}

            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <input
                id="listed-toggle"
                type="checkbox"
                checked={isListed}
                onChange={(e) => setIsListed(e.target.checked)}
              />
              <label htmlFor="listed-toggle" style={{ fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>
                Entitas Publik / Emiten BEI (Aturan KAM SA 701 berlaku)
              </label>
            </div>
          </div>

          {/* Live Verdict Output */}
          <div style={{ display: 'grid', gap: 12 }}>
            <div className={`callout callout-${verdict.tone}`} style={{ padding: 18 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                <span className="badge badge-neutral" style={{ fontFamily: 'var(--font-mono)' }}>
                  {verdict.code}
                </span>
                <Scale size={16} />
              </div>
              <div style={{ fontSize: 18, fontWeight: 800, marginBottom: 8 }}>{verdict.opinion}</div>
              <div style={{ fontSize: 13, lineHeight: 1.6, marginBottom: 8 }}>
                <strong>Aturan KAM (SA 701):</strong> {verdict.kamRule}
              </div>
              <div style={{ fontSize: 12.5, lineHeight: 1.55 }}>{verdict.extraPara}</div>
            </div>

            <div
              style={{
                padding: 14,
                borderRadius: 'var(--radius-sm)',
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <div style={{ fontSize: 11, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-muted)', marginBottom: 6, display: 'flex', alignItems: 'center', gap: 5 }}>
                <FileText size={13} /> Contoh Frasa Resmi Laporan Auditor Independen (LAI)
              </div>
              <p style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 13.5, lineHeight: 1.65, color: 'var(--text-primary)' }}>
                {verdict.wording}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Mini Subsequent Events Classifier (SA 560 & PSAK 210) */}
      <div className="card" style={{ padding: 22 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 12 }}>
          <div>
            <span className="eyebrow" style={{ color: 'var(--accent-gold-text)' }}>
              Bonus Decision Check · SA 560 & PSAK 210 (D13 Subsequent Events)
            </span>
            <h4 style={{ fontSize: 16, fontWeight: 800, marginTop: 2 }}>
              Peristiwa Terjadi Antara 31 Des s.d. Tanggal LAI — Adjusting (Tipe I) vs Non-Adjusting (Tipe II)?
            </h4>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button
              type="button"
              className={`chip ${seConditionExisted === 'yes' ? 'active' : ''}`}
              onClick={() => setSeConditionExisted('yes')}
            >
              Kondisi SUDAH ADA per 31 Des
            </button>
            <button
              type="button"
              className={`chip ${seConditionExisted === 'no' ? 'active' : ''}`}
              onClick={() => setSeConditionExisted('no')}
            >
              Kondisi BARU MUNCUL setelah 31 Des
            </button>
          </div>
        </div>

        {seConditionExisted === 'yes' ? (
          <div className="callout callout-cobalt" style={{ fontSize: 13 }}>
            <strong>TIPE I · ADJUSTING EVENT (Wajib AJE Angka LK 31 Des!):</strong> Contoh: (1) Debitur utama pailit pada 20 Jan karena krisis kas sejak Oktober → naikkan CKPN piutang 31 Des! (2) Putusan pengadilan final 10 Feb atas gugatan yang sudah berjalan sejak tahun lalu → sesuaikan Provisi PSAK 237 per 31 Des!
          </div>
        ) : (
          <div className="callout callout-gold" style={{ fontSize: 13 }}>
            <strong>TIPE II · NON-ADJUSTING EVENT (JANGAN Ubah Angka 31 Des — Ungkapkan di CALK!):</strong> Contoh: (1) Kebakaran gudang / banjir di bulan Januari. (2) Akuisisi anak usaha atau penerbitan obligasi baru di Februari. (3) Surat Waiver Covenant Bank terbit tanggal 15 Februari (utang tetap Lancar per 31 Des sesuai PSAK 201 par. 74–75, waiver diungkapkan di CALK!).
          </div>
        )}
      </div>

      <DepthBlock label="Matriks Cepat 4 Opini SA 705 (Wajib Hafal Ujian CPA)">
        <div className="table-scroll-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Sifat Hal Penyebab Modifikasi</th>
                <th>Material, TIDAK Pervasif</th>
                <th>Material DAN Pervasif</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Laporan Keuangan Mengandung Salah Saji Material</strong></td>
                <td><span className="badge badge-gold">Wajar Dengan Pengecualian (Qualified)</span></td>
                <td><span className="badge badge-crimson">Tidak Wajar (Adverse)</span></td>
              </tr>
              <tr>
                <td><strong>Ketidakmampuan Memperoleh Bukti Cukup & Tepat (Scope)</strong></td>
                <td><span className="badge badge-gold">Wajar Dengan Pengecualian (Qualified)</span></td>
                <td><span className="badge badge-crimson">Tidak Menyatakan Pendapat (Disclaimer · NO KAM!)</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </DepthBlock>
    </div>
  );
}
