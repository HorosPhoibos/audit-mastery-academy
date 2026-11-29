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
} from 'lucide-react';
import { CPA_QUIZ_QUESTIONS, FLASHCARDS } from '../../data/quizFlashcardData';
import { useApp } from '../../context/AppContext';
import { fireConfetti } from '../../utils/confetti';

export default function CpaDrillLab() {
  const { quizBest, setQuizBest, flashcardStatus, rateFlashcard } = useApp();
  const [tab, setTab] = useState('quiz'); // 'quiz' | 'flashcards'

  // Quiz state
  const [qIdx, setQIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showSummary, setShowSummary] = useState(false);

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

  const score = useMemo(
    () => CPA_QUIZ_QUESTIONS.filter((q) => answers[q.id] === q.correct).length,
    [answers]
  );

  const answeredCount = Object.keys(answers).length;

  useEffect(() => {
    if (score > quizBest) setQuizBest(score);
  }, [score, quizBest, setQuizBest]);

  // Keyboard shortcuts for flashcards (Space = flip, Left/Right = nav)
  useEffect(() => {
    if (tab !== 'flashcards') return;
    const onKey = (e) => {
      if (['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;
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
    if (isAnswered) return;
    setAnswers((prev) => ({ ...prev, [currentQ.id]: optIdx }));
  };

  const resetQuiz = () => {
    setAnswers({});
    setQIdx(0);
    setShowSummary(false);
  };

  const masteredCardsCount = Object.values(flashcardStatus).filter((v) => v === 'mastered').length;

  return (
    <div style={{ display: 'grid', gap: 18 }}>
      {/* Tab Switcher */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`btn ${tab === 'quiz' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setTab('quiz')}
          >
            <Award size={16} /> Simulasi Ujian CPA (12 Soal)
          </button>
          <button
            type="button"
            className={`btn ${tab === 'flashcards' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setTab('flashcards')}
          >
            <Layers size={16} /> 3D Flip Flashcards (20 Kartu)
          </button>
        </div>

        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <span className="badge badge-cobalt num">Skor Terbaik: {quizBest}/12</span>
          <span className="badge badge-emerald num">Flashcards Kuasai: {masteredCardsCount}/20</span>
        </div>
      </div>

      {/* TAB 1: CPA EXAM DRILLS */}
      {tab === 'quiz' && (
        <div className="card" style={{ padding: 24 }}>
          {showSummary ? (
            <div style={{ textAlign: 'center', padding: '16px 8px' }}>
              <div
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: '50%',
                  background: score >= 9 ? 'var(--accent-emerald-soft)' : 'var(--accent-gold-soft)',
                  color: score >= 9 ? 'var(--accent-emerald-text)' : 'var(--accent-gold-text)',
                  display: 'grid',
                  placeItems: 'center',
                  margin: '0 auto 14px',
                }}
              >
                <Award size={32} />
              </div>
              <h3 style={{ fontSize: 22, fontWeight: 800, marginBottom: 6 }}>
                Hasil Simulasi CPA: {score} / {CPA_QUIZ_QUESTIONS.length} ({Math.round((score / CPA_QUIZ_QUESTIONS.length) * 100)}%)
              </h3>
              <p style={{ fontSize: 14, color: 'var(--text-secondary)', maxWidth: 540, margin: '0 auto 18px' }}>
                {score >= 10
                  ? 'Luar biasa! Pemahaman standar SA/PSAK dan jebakan ujian CPA kamu sudah sekelas Senior/CPA Candidate!'
                  : score >= 7
                    ? 'Bagus sekali! Review ulang pembahasan soal yang keliru dan aktifkan Mode Mendalam (CPA) pada modul terkait.'
                    : 'Start yang bagus untuk TA Tahun 1! Ulangi soal sambil baca penjelasan standar dan latih 3D Flashcards setiap hari.'}
              </p>
              <button type="button" className="btn btn-primary" onClick={resetQuiz}>
                <RotateCcw size={15} /> Ulangi Simulasi dari Awal
              </button>
            </div>
          ) : (
            <>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 14 }}>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                  <span className="badge badge-cobalt">{currentQ.area}</span>
                  <span className="badge badge-neutral" style={{ fontFamily: 'var(--font-mono)' }}>{currentQ.standard}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 13, fontWeight: 700 }}>
                  <span className="num">Soal {qIdx + 1} / {CPA_QUIZ_QUESTIONS.length}</span>
                  <span className="num" style={{ color: 'var(--accent-emerald-text)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                    <Flame size={14} /> Benar: {score}
                  </span>
                </div>
              </div>

              {/* Question Progress Pills */}
              <div style={{ display: 'flex', gap: 4, marginBottom: 18 }}>
                {CPA_QUIZ_QUESTIONS.map((q, idx) => {
                  const ans = answers[q.id];
                  let bg = 'var(--border-subtle)';
                  if (ans !== undefined) bg = ans === q.correct ? 'var(--accent-emerald)' : 'var(--accent-crimson)';
                  else if (idx === qIdx) bg = 'var(--accent-cobalt)';
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setQIdx(idx)}
                      aria-label={`Soal ${idx + 1}`}
                      style={{
                        flex: 1,
                        height: 7,
                        borderRadius: 99,
                        border: 'none',
                        background: bg,
                        cursor: 'pointer',
                      }}
                    />
                  );
                })}
              </div>

              <h3 style={{ fontSize: 17, fontWeight: 700, lineHeight: 1.6, marginBottom: 18 }}>
                {currentQ.question}
              </h3>

              <div style={{ display: 'grid', gap: 10, marginBottom: 18 }}>
                {currentQ.options.map((opt, idx) => {
                  const isCorrect = idx === currentQ.correct;
                  const isPicked = selectedAns === idx;
                  let border = 'var(--border-strong)';
                  let bg = 'var(--bg-elevated)';
                  if (isAnswered) {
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
                        padding: '13px 16px',
                        borderRadius: 'var(--radius-sm)',
                        border: `1.5px solid ${border}`,
                        background: bg,
                        cursor: isAnswered ? 'default' : 'pointer',
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: 12,
                        color: 'var(--text-primary)',
                        fontSize: 13.5,
                        lineHeight: 1.55,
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
                      {isAnswered && isCorrect && <CheckCircle2 size={18} style={{ color: 'var(--accent-emerald)', flexShrink: 0 }} />}
                      {isAnswered && isPicked && !isCorrect && <XCircle size={18} style={{ color: 'var(--accent-crimson)', flexShrink: 0 }} />}
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <div
                  className={`callout ${selectedAns === currentQ.correct ? 'callout-emerald' : 'callout-crimson'}`}
                  style={{ marginBottom: 18, fontSize: 13.5, lineHeight: 1.65 }}
                >
                  <div style={{ fontWeight: 800, marginBottom: 4 }}>
                    {selectedAns === currentQ.correct ? '✓ Jawaban Tepat!' : '✕ Belum Tepat — Pelajari Rasional Standarnya:'}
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
                <div style={{ display: 'flex', gap: 8 }}>
                  {answeredCount === CPA_QUIZ_QUESTIONS.length && (
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => {
                        setShowSummary(true);
                        if (score >= 9) fireConfetti();
                      }}
                    >
                      Lihat Skor Akhir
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

      {/* TAB 2: 3D FLIP FLASHCARDS */}
      {tab === 'flashcards' && currentCard && (
        <div className="card" style={{ padding: 24 }}>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 18 }}>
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

          {/* 3D Flip Scene */}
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
                <div style={{ fontSize: 19, fontWeight: 800, lineHeight: 1.5, textAlign: 'center', maxWidth: 540 }}>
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

          {/* Self Rating & Nav */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, maxWidth: 680, margin: '0 auto' }}>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                setFlipped(false);
                setCardIdx((p) => (p - 1 + deckCards.length) % deckCards.length);
              }}
            >
              <ChevronLeft size={15} /> Kartu Sebelumnya
            </button>

            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {[
                { key: 'again', label: 'Ulangi', bg: 'var(--btn-crimson-bg)' },
                { key: 'unsure', label: 'Ragu', bg: 'var(--btn-gold-bg)' },
                { key: 'mastered', label: 'Kuasai ✓', bg: 'var(--btn-emerald-bg)' },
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
                            background: r.bg,
                            borderColor: r.bg,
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
              Kartu Berikutnya <ChevronRight size={15} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
