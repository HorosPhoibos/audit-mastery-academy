import React, { useState, useEffect, useMemo } from 'react';
import {
  Award,
  RotateCcw,
  CheckCircle2,
  XCircle,
  ChevronLeft,
  ChevronRight,
  Layers,
  Sparkles,
  Flame,
  Clock,
  ClipboardCheck,
} from 'lucide-react';
import { CPA_QUIZ_QUESTIONS, CPA_TBS_SIMULATIONS, FLASHCARDS } from '../../data/quizFlashcardData';
import { useApp } from '../../context/AppContext';
import { fireConfetti } from '../../utils/confetti';

const EXAM_DURATION_SEC = 30 * 60; // 30 minutes for 30 CPA questions

function formatTimer(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export default function CpaDrillLab() {
  const { quizBest, setQuizBest, flashcardStatus, rateFlashcard } = useApp();
  const [tab, setTab] = useState('quiz'); // 'quiz' | 'tbs' | 'flashcards'

  // Quiz state (30 MCQs + Practice vs Timed Exam Mode)
  const [examMode, setExamMode] = useState('practice'); // 'practice' | 'timed'
  const [secondsLeft, setSecondsLeft] = useState(EXAM_DURATION_SEC);
  const [qIdx, setQIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showSummary, setShowSummary] = useState(false);

  // TBS Simulator state
  const [tbsIdx, setTbsIdx] = useState(0);
  const [tbsInputs, setTbsInputs] = useState({});
  const [tbsGraded, setTbsGraded] = useState(false);

  // Flashcards state
  const decks = useMemo(() => ['Semua', ...new Set(FLASHCARDS.map((f) => f.deck))], []);
  const [selectedDeck, setSelectedDeck] = useState('Semua');
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const deckCards = useMemo(
    () => (selectedDeck === 'Semua' ? FLASHCARDS : FLASHCARDS.filter((f) => f.deck === selectedDeck)),
    [selectedDeck]
  );

  const currentCard = deckCards[cardIdx] || deckCards[0];
  const currentQ = CPA_QUIZ_QUESTIONS[qIdx];
  const selectedAns = answers[currentQ.id];
  const isAnswered = selectedAns !== undefined;
  const currentTbs = CPA_TBS_SIMULATIONS[tbsIdx];

  const score = useMemo(
    () => CPA_QUIZ_QUESTIONS.filter((q) => answers[q.id] === q.correct).length,
    [answers]
  );

  const answeredCount = Object.keys(answers).length;

  useEffect(() => {
    if (score > quizBest) setQuizBest(score);
  }, [score, quizBest, setQuizBest]);

  // Countdown timer in Timed Exam Mode
  useEffect(() => {
    if (tab !== 'quiz' || examMode !== 'timed' || showSummary) return;
    if (secondsLeft <= 0) {
      setShowSummary(true);
      return;
    }
    const id = setInterval(() => setSecondsLeft((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(id);
  }, [tab, examMode, showSummary, secondsLeft]);

  // Keyboard shortcuts for flashcards
  useEffect(() => {
    if (tab !== 'flashcards') return;
    const onKey = (e) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
      if (e.code === 'Space') {
        e.preventDefault();
        setFlipped((p) => !p);
      } else if (e.key === 'ArrowRight') {
        setFlipped(false);
        setCardIdx((p) => (p + 1) % deckCards.length);
      } else if (e.key === 'ArrowLeft') {
        setFlipped(false);
        setCardIdx((p) => (p - 1 + deckCards.length) % deckCards.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [tab, deckCards.length]);

  const handleSelectOption = (optIdx) => {
    if (examMode === 'practice' && isAnswered) return;
    setAnswers((prev) => ({ ...prev, [currentQ.id]: optIdx }));
  };

  const resetQuiz = (nextMode = examMode) => {
    setExamMode(nextMode);
    setAnswers({});
    setQIdx(0);
    setShowSummary(false);
    setSecondsLeft(EXAM_DURATION_SEC);
  };

  const finishQuiz = () => {
    setShowSummary(true);
    if (score >= 22) fireConfetti();
  };

  // TBS Helpers
  const tbsState = tbsInputs[currentTbs.id] || {
    lines: currentTbs.expectedLines.map(() => ({ account: '', amount: '' })),
    impact: '',
  };

  const updateTbsLine = (lineIdx, field, val) => {
    setTbsGraded(false);
    setTbsInputs((prev) => {
      const cur = prev[currentTbs.id] || {
        lines: currentTbs.expectedLines.map(() => ({ account: '', amount: '' })),
        impact: '',
      };
      const nextLines = cur.lines.map((l, i) => (i === lineIdx ? { ...l, [field]: val } : l));
      return { ...prev, [currentTbs.id]: { ...cur, lines: nextLines } };
    });
  };

  const updateTbsImpact = (val) => {
    setTbsGraded(false);
    setTbsInputs((prev) => {
      const cur = prev[currentTbs.id] || {
        lines: currentTbs.expectedLines.map(() => ({ account: '', amount: '' })),
        impact: '',
      };
      return { ...prev, [currentTbs.id]: { ...cur, impact: val } };
    });
  };

  const gradeTbs = () => {
    setTbsGraded(true);
    const allLinesOk = currentTbs.expectedLines.every((exp, i) => {
      const u = tbsState.lines[i] || {};
      return u.account === exp.account && Number(u.amount) === exp.amount;
    });
    const impactOk = Number(tbsState.impact) === currentTbs.expectedNetProfitImpact;
    if (allLinesOk && impactOk) fireConfetti();
  };

  const fillTbsAnswer = () => {
    setTbsInputs((prev) => ({
      ...prev,
      [currentTbs.id]: {
        lines: currentTbs.expectedLines.map((e) => ({ account: e.account, amount: String(e.amount) })),
        impact: String(currentTbs.expectedNetProfitImpact),
      },
    }));
    setTbsGraded(true);
  };

  const masteredCardsCount = Object.values(flashcardStatus).filter((v) => v === 'mastered').length;

  return (
    <div style={{ display: 'grid', gap: 18 }}>
      {/* Top Tabs & Badges */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`btn ${tab === 'quiz' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setTab('quiz')}
          >
            <Award size={16} /> Bank Soal CPA ({CPA_QUIZ_QUESTIONS.length} Soal)
          </button>
          <button
            type="button"
            className={`btn ${tab === 'tbs' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setTab('tbs')}
          >
            <ClipboardCheck size={16} /> Simulasi TBS (Isi Jurnal AJE!)
          </button>
          <button
            type="button"
            className={`btn ${tab === 'flashcards' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setTab('flashcards')}
          >
            <Layers size={16} /> 3D Flashcards (20 Kartu)
          </button>
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <span className="badge badge-cobalt num">Skor Terbaik: {quizBest}/{CPA_QUIZ_QUESTIONS.length}</span>
          <span className="badge badge-emerald num">Flashcards: {masteredCardsCount}/20</span>
        </div>
      </div>

      {/* TAB 1: 30-QUESTION CPA EXAM (PRACTICE vs TIMED MODE) */}
      {tab === 'quiz' && (
        <div className="card" style={{ padding: 22 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 14, paddingBottom: 12, borderBottom: '1px solid var(--border-subtle)' }}>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <button
                type="button"
                className={`chip ${examMode === 'practice' ? 'active' : ''}`}
                onClick={() => resetQuiz('practice')}
              >
                Mode Latihan (Pembahasan Langsung)
              </button>
              <button
                type="button"
                className={`chip ${examMode === 'timed' ? 'active' : ''}`}
                style={examMode === 'timed' ? { background: 'var(--btn-crimson-bg)', borderColor: 'var(--btn-crimson-bg)' } : undefined}
                onClick={() => resetQuiz('timed')}
              >
                <Clock size={13} style={{ marginRight: 5, verticalAlign: -2 }} /> Mode Ujian CPA (Timer 30 Menit)
              </button>
            </div>
            {examMode === 'timed' && !showSummary && (
              <span className="badge badge-crimson num" style={{ fontSize: 13 }}>
                <Clock size={13} /> Sisa Waktu: {formatTimer(secondsLeft)}
              </span>
            )}
          </div>

          {showSummary ? (
            <div style={{ textAlign: 'center', padding: '16px 8px' }}>
              <div
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: '50%',
                  background: score >= 22 ? 'var(--accent-emerald-soft)' : 'var(--accent-gold-soft)',
                  color: score >= 22 ? 'var(--accent-emerald-text)' : 'var(--accent-gold-text)',
                  display: 'grid',
                  placeItems: 'center',
                  margin: '0 auto 14px',
                }}
              >
                <Award size={32} />
              </div>
              <h3 style={{ fontSize: 22, fontWeight: 800, marginBottom: 6 }}>
                Hasil Ujian CPA: {score} / {CPA_QUIZ_QUESTIONS.length} ({Math.round((score / CPA_QUIZ_QUESTIONS.length) * 100)}%)
              </h3>
              <p style={{ fontSize: 14, color: 'var(--text-secondary)', maxWidth: 560, margin: '0 auto 18px' }}>
                {score >= 23
                  ? 'LULUS SKOR CPA (≥75%)! Penguasaanmu atas SA, PSAK 2024+, Pajak, Konsolidasi, Transfer Pricing, dan Jasa Lain sudah sangat matang!'
                  : score >= 16
                    ? 'Progres bagus! Review soal yang keliru di Mode Latihan dan tuntaskan Simulasi TBS di tab sebelah.'
                    : 'Awal yang kuat! Pelajari kembali Bab 1–4 sambil latihan 5–10 soal per hari.'}
              </p>
              <button type="button" className="btn btn-primary" onClick={() => resetQuiz('practice')}>
                <RotateCcw size={15} /> Mulai Sesi Baru
              </button>
            </div>
          ) : (
            <>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 12 }}>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                  <span className="badge badge-cobalt">{currentQ.area}</span>
                  <span className="badge badge-neutral" style={{ fontFamily: 'var(--font-mono)' }}>{currentQ.standard}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 13, fontWeight: 700 }}>
                  <span className="num">Soal {qIdx + 1} / {CPA_QUIZ_QUESTIONS.length}</span>
                  {examMode === 'practice' && (
                    <span className="num" style={{ color: 'var(--accent-emerald-text)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                      <Flame size={14} /> Benar: {score}
                    </span>
                  )}
                </div>
              </div>

              {/* Compact Question Jump Strip */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(18px, 1fr))', gap: 4, marginBottom: 16 }}>
                {CPA_QUIZ_QUESTIONS.map((q, idx) => {
                  const ans = answers[q.id];
                  let bg = 'var(--border-subtle)';
                  if (ans !== undefined) {
                    bg =
                      examMode === 'timed'
                        ? 'var(--accent-cobalt)'
                        : ans === q.correct
                          ? 'var(--accent-emerald)'
                          : 'var(--accent-crimson)';
                  } else if (idx === qIdx) {
                    bg = 'var(--accent-gold)';
                  }
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setQIdx(idx)}
                      aria-label={`Soal ${idx + 1}`}
                      style={{ height: 8, borderRadius: 99, border: 'none', background: bg, cursor: 'pointer' }}
                    />
                  );
                })}
              </div>

              <h3 style={{ fontSize: 16.5, fontWeight: 700, lineHeight: 1.65, marginBottom: 16 }}>
                {currentQ.question}
              </h3>

              <div style={{ display: 'grid', gap: 10, marginBottom: 16 }}>
                {currentQ.options.map((opt, idx) => {
                  const isCorrect = idx === currentQ.correct;
                  const isPicked = selectedAns === idx;
                  const showFeedback = examMode === 'practice' && isAnswered;
                  let border = isPicked ? 'var(--accent-cobalt)' : 'var(--border-strong)';
                  let bg = isPicked ? 'var(--accent-cobalt-soft)' : 'var(--bg-elevated)';
                  if (showFeedback) {
                    if (isCorrect) {
                      border = 'var(--accent-emerald)';
                      bg = 'var(--accent-emerald-soft)';
                    } else if (isPicked && !isCorrect) {
                      border = 'var(--accent-crimson)';
                      bg = 'var(--accent-crimson-soft)';
                    }
                  }
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleSelectOption(idx)}
                      style={{
                        textAlign: 'left',
                        padding: '13px 15px',
                        borderRadius: 'var(--radius-sm)',
                        border: `1.5px solid ${border}`,
                        background: bg,
                        cursor: showFeedback ? 'default' : 'pointer',
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: 12,
                        color: 'var(--text-primary)',
                        fontSize: 14,
                        lineHeight: 1.6,
                      }}
                    >
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontWeight: 800,
                          width: 24,
                          height: 24,
                          borderRadius: 6,
                          background: 'var(--bg-surface)',
                          display: 'grid',
                          placeItems: 'center',
                          flexShrink: 0,
                        }}
                      >
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span style={{ flex: 1 }}>{opt}</span>
                      {showFeedback && isCorrect && <CheckCircle2 size={18} style={{ color: 'var(--accent-emerald)', flexShrink: 0 }} />}
                      {showFeedback && isPicked && !isCorrect && <XCircle size={18} style={{ color: 'var(--accent-crimson)', flexShrink: 0 }} />}
                    </button>
                  );
                })}
              </div>

              {examMode === 'practice' && isAnswered && (
                <div
                  className={`callout ${selectedAns === currentQ.correct ? 'callout-emerald' : 'callout-crimson'}`}
                  style={{ marginBottom: 16, fontSize: 13.5 }}
                >
                  <div style={{ fontWeight: 800, marginBottom: 4 }}>
                    {selectedAns === currentQ.correct ? '✓ Jawaban Tepat!' : '✕ Belum Tepat — Rasional Standar:'}
                  </div>
                  <div>{currentQ.explanation}</div>
                </div>
              )}

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="btn btn-secondary"
                  disabled={qIdx === 0}
                  onClick={() => setQIdx((p) => Math.max(0, p - 1))}
                >
                  <ChevronLeft size={15} /> Sebelumnya
                </button>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {(answeredCount >= 5 || examMode === 'timed') && (
                    <button type="button" className="btn btn-secondary" onClick={finishQuiz}>
                      Selesai & Nilai ({answeredCount}/{CPA_QUIZ_QUESTIONS.length})
                    </button>
                  )}
                  {qIdx < CPA_QUIZ_QUESTIONS.length - 1 && (
                    <button type="button" className="btn btn-primary" onClick={() => setQIdx((p) => p + 1)}>
                      Soal Berikutnya <ChevronRight size={15} />
                    </button>
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      )}

      {/* TAB 2: TASK-BASED SIMULATION (TBS — ISI JURNAL AJE LANGSUNG!) */}
      {tab === 'tbs' && (
        <div className="card" style={{ padding: 22, display: 'grid', gap: 16 }}>
          <div>
            <span className="eyebrow" style={{ color: 'var(--accent-cobalt)' }}>
              Task-Based Simulation (TBS) · Gaya Ujian US CPA (AUD) & CPA Indonesia (AAEP)
            </span>
            <h3 style={{ fontSize: 19, fontWeight: 800, marginTop: 4 }}>
              Susun Jurnal Penyesuaian (AJE/RJE) & Hitung Dampak Laba Langsung!
            </h3>
          </div>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {CPA_TBS_SIMULATIONS.map((t, idx) => (
              <button
                key={t.id}
                type="button"
                className={`chip ${tbsIdx === idx ? 'active' : ''}`}
                onClick={() => {
                  setTbsIdx(idx);
                  setTbsGraded(false);
                }}
              >
                {t.code}
              </button>
            ))}
          </div>

          <div className="callout callout-cobalt" style={{ fontSize: 14 }}>
            <strong>Kasus Audit ({currentTbs.code}):</strong> {currentTbs.scenario}
          </div>

          {/* Interactive Journal Builder Rows */}
          <div style={{ display: 'grid', gap: 10 }}>
            {currentTbs.expectedLines.map((exp, idx) => {
              const u = tbsState.lines[idx] || { account: '', amount: '' };
              const accOk = u.account === exp.account;
              const amtOk = Number(u.amount) === exp.amount;
              return (
                <div
                  key={exp.label}
                  style={{
                    padding: 13,
                    borderRadius: 'var(--radius-sm)',
                    background: 'var(--bg-surface)',
                    border: `1.5px solid ${tbsGraded ? (accOk && amtOk ? 'var(--accent-emerald)' : 'var(--accent-crimson)') : 'var(--border-subtle)'}`,
                    display: 'grid',
                    gap: 8,
                  }}
                >
                  <div style={{ fontSize: 12, fontWeight: 800, color: exp.side === 'Dr' ? 'var(--accent-cobalt)' : 'var(--accent-emerald-text)' }}>
                    {exp.label}
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))', gap: 10 }}>
                    <select
                      value={u.account}
                      onChange={(e) => updateTbsLine(idx, 'account', e.target.value)}
                      style={{
                        width: '100%',
                        padding: '8px 10px',
                        borderRadius: 'var(--radius-sm)',
                        border: '1px solid var(--border-strong)',
                        background: 'var(--bg-elevated)',
                        color: 'var(--text-primary)',
                        fontSize: 13.5,
                      }}
                    >
                      <option value="">-- Pilih Akun ({exp.side}) --</option>
                      {currentTbs.accountChoices.map((ac) => (
                        <option key={ac} value={ac}>{ac}</option>
                      ))}
                    </select>
                    <input
                      type="number"
                      placeholder="Nominal (Rp Juta, misal 1000)"
                      value={u.amount}
                      onChange={(e) => updateTbsLine(idx, 'amount', e.target.value)}
                      style={{
                        width: '100%',
                        padding: '8px 10px',
                        borderRadius: 'var(--radius-sm)',
                        border: '1px solid var(--border-strong)',
                        background: 'var(--bg-elevated)',
                        color: 'var(--text-primary)',
                        fontFamily: 'var(--font-mono)',
                        fontSize: 13.5,
                      }}
                    />
                  </div>
                  {tbsGraded && !(accOk && amtOk) && (
                    <div style={{ fontSize: 12, color: 'var(--accent-crimson-text)', fontWeight: 700 }}>
                      Kunci: {exp.side}. {exp.account} — Rp{exp.amount.toLocaleString('id-ID')} jt
                    </div>
                  )}
                </div>
              );
            })}

            {/* Net Profit Impact Input */}
            <div
              style={{
                padding: 13,
                borderRadius: 'var(--radius-sm)',
                background: 'var(--bg-surface)',
                border: `1.5px solid ${tbsGraded ? (Number(tbsState.impact) === currentTbs.expectedNetProfitImpact ? 'var(--accent-emerald)' : 'var(--accent-crimson)') : 'var(--border-subtle)'}`,
                display: 'grid',
                gap: 6,
              }}
            >
              <label style={{ fontSize: 12.5, fontWeight: 800 }}>
                Dampak Neto ke Laba Sebelum Pajak (Rp Juta · pakai tanda minus jika laba turun, misal -300, atau 0 jika tidak berdampak):
              </label>
              <input
                type="number"
                placeholder="Contoh: -300 atau 0"
                value={tbsState.impact}
                onChange={(e) => updateTbsImpact(e.target.value)}
                style={{
                  maxWidth: 240,
                  width: '100%',
                  padding: '8px 10px',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--border-strong)',
                  background: 'var(--bg-elevated)',
                  color: 'var(--text-primary)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: 13.5,
                }}
              />
            </div>
          </div>

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-primary" onClick={gradeTbs}>
              <ClipboardCheck size={15} /> Koreksi & Nilai TBS
            </button>
            <button type="button" className="btn btn-secondary" onClick={fillTbsAnswer}>
              Tampilkan Kunci Jawaban
            </button>
          </div>

          {tbsGraded && (
            <div className="callout callout-emerald" style={{ fontSize: 13.5 }}>
              <strong>Pembahasan Standar TBS:</strong> {currentTbs.explanation}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: 3D FLIP FLASHCARDS */}
      {tab === 'flashcards' && currentCard && (
        <div className="card" style={{ padding: 22 }}>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 16 }}>
            {decks.map((d) => (
              <button
                key={d}
                type="button"
                className={`chip ${selectedDeck === d ? 'active' : ''}`}
                onClick={() => {
                  setSelectedDeck(d);
                  setCardIdx(0);
                  setFlipped(false);
                }}
              >
                {d}
              </button>
            ))}
          </div>

          <div style={{ textAlign: 'center', fontSize: 12.5, color: 'var(--text-muted)', marginBottom: 10 }}>
            Kartu <strong className="num">{cardIdx + 1} / {deckCards.length}</strong> · Klik kartu atau tekan <kbd>Space</kbd> untuk membalik · <kbd>←</kbd> <kbd>→</kbd> navigasi
          </div>

          <div
            className="flashcard-scene"
            onClick={() => setFlipped((p) => !p)}
            role="button"
            tabIndex={0}
            aria-label="Klik untuk membalik kartu"
            style={{ maxWidth: 680, margin: '0 auto 18px', cursor: 'pointer' }}
          >
            <div className={`flashcard-card ${flipped ? 'is-flipped' : ''}`}>
              <div className="flashcard-face flashcard-front">
                <span className="badge badge-cobalt" style={{ marginBottom: 14 }}>
                  {currentCard.deck} · PERTANYAAN
                </span>
                <div style={{ fontSize: 18.5, fontWeight: 800, lineHeight: 1.5, textAlign: 'center', maxWidth: 540 }}>
                  {currentCard.front}
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 18, display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <Sparkles size={13} /> Klik untuk melihat jawaban
                </div>
              </div>
              <div className="flashcard-face flashcard-back">
                <span className="badge badge-emerald" style={{ marginBottom: 12 }}>
                  JAWABAN STANDAR & FIELD CHEAT-SHEET
                </span>
                <div
                  style={{
                    fontSize: 14.5,
                    fontWeight: 600,
                    lineHeight: 1.7,
                    textAlign: 'left',
                    whiteSpace: 'pre-line',
                    maxWidth: 560,
                  }}
                >
                  {currentCard.back}
                </div>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, maxWidth: 680, margin: '0 auto' }}>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                setFlipped(false);
                setCardIdx((p) => (p - 1 + deckCards.length) % deckCards.length);
              }}
            >
              <ChevronLeft size={15} /> Sebelumnya
            </button>

            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {[
                { key: 'again', label: 'Ulangi', tone: 'crimson' },
                { key: 'unsure', label: 'Ragu', tone: 'gold' },
                { key: 'mastered', label: 'Kuasai ✓', tone: 'emerald' },
              ].map((r) => {
                const active = flashcardStatus[currentCard.id] === r.key;
                return (
                  <button
                    key={r.key}
                    type="button"
                    className={`chip ${active ? 'active' : ''}`}
                    style={
                      active
                        ? {
                            background: `var(--btn-${r.tone}-bg)`,
                            borderColor: `var(--btn-${r.tone}-bg)`,
                          }
                        : undefined
                    }
                    onClick={() => rateFlashcard(currentCard.id, r.key)}
                  >
                    {r.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                setFlipped(false);
                setCardIdx((p) => (p + 1) % deckCards.length);
              }}
            >
              Berikutnya <ChevronRight size={15} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
