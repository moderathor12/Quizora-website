import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { withBase } from '../../utils/paths';
import './islands.css';

interface DemoQuestion {
  id: string;
  typeLabel: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const DEMO_QUESTIONS: DemoQuestion[] = [
  {
    id: 'q1',
    typeLabel: 'Multiple Choice',
    prompt: 'How do quizzes created in Quizora Studio reach Quizora Viewer?',
    options: [
      'Via a portable .quizx archive',
      'Through a mandatory cloud subscription',
      'By emailing raw HTML files',
      'Only over a live Wi-Fi server',
    ],
    correctIndex: 0,
    explanation: 'Studio exports a self-contained .quizx ZIP package with manifest.json, quiz.json, and local media.',
  },
  {
    id: 'q2',
    typeLabel: 'True / False',
    prompt: 'Quizora Viewer requires an account and internet connection to run a quiz.',
    options: ['True', 'False'],
    correctIndex: 1,
    explanation: 'False. Quizora Viewer is a standalone native Windows desktop app (Rust + Slint + SQLite) built to run 100% offline.',
  },
  {
    id: 'q3',
    typeLabel: 'Multiple Choice',
    prompt: 'Which three game modes are built into Quizora Viewer?',
    options: [
      'Solo, Ranked, and Tournament',
      'Individual, Team, and Self-paced',
      'Broadcast, Stream, and Cloud',
      'Practice, Paid, and Pro',
    ],
    correctIndex: 1,
    explanation: 'Quizora Viewer supports Individual, Team, and Self-paced modes with fullscreen Presentation Mode.',
  },
  {
    id: 'q4',
    typeLabel: 'Multiple Choice',
    prompt: 'How many question types are supported in Quizora 2.0.0?',
    options: ['3 types', '4 types', '9 core + 1 legacy', '15 types'],
    correctIndex: 2,
    explanation: 'Quizora 2.0.0 supports 9 core question types (including Ordering, Poll, Short Answer, and Open-ended) plus legacy Image Question compatibility.',
  },
];

export default function InteractiveQuizDemo() {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const q = DEMO_QUESTIONS[index];
  const progress = ((index + (finished ? 1 : 0)) / DEMO_QUESTIONS.length) * 100;

  const handleSelect = (optIdx: number) => {
    if (submitted) return;
    setSelected(optIdx);
    setSubmitted(true);
    if (optIdx === q.correctIndex) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (index + 1 < DEMO_QUESTIONS.length) {
      setIndex((i) => i + 1);
      setSelected(null);
      setSubmitted(false);
    } else {
      setFinished(true);
    }
  };

  const handleRestart = () => {
    setIndex(0);
    setSelected(null);
    setSubmitted(false);
    setScore(0);
    setFinished(false);
  };

  return (
    <div className="q-quiz-card" aria-live="polite">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, gap: 12 }}>
        <span className="pill pill--light">
          {finished ? 'Session Complete' : `Question ${index + 1} of ${DEMO_QUESTIONS.length} · ${q.typeLabel}`}
        </span>
        <span className="t-mono" style={{ fontSize: '0.875rem', fontWeight: 600, color: '#475569' }}>
          Score: {score}/{DEMO_QUESTIONS.length}
        </span>
      </div>

      <div
        role="progressbar"
        aria-valuenow={Math.round(progress)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Quiz progress"
        style={{ height: 6, borderRadius: 999, background: '#E2E8F0', overflow: 'hidden', marginBottom: 24 }}
      >
        <div
          style={{
            height: '100%',
            width: `${progress}%`,
            background: '#2459D6',
            borderRadius: 999,
            transition: 'width 320ms cubic-bezier(0.32, 0.72, 0, 1)',
          }}
        />
      </div>

      <AnimatePresence mode="wait">
        {!finished ? (
          <motion.div
            key={q.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.32, 0.72, 0, 1] }}
            style={{ display: 'flex', flexDirection: 'column', gap: 18 }}
          >
            <h3 className="t-h3" style={{ color: '#0F172A', fontSize: 'clamp(1.15rem, 2vw, 1.45rem)' }}>
              {q.prompt}
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {q.options.map((opt, idx) => {
                const isCorrect = idx === q.correctIndex;
                const isPicked = idx === selected;
                let stateClass = '';
                if (submitted) {
                  if (isCorrect) stateClass = 'is-correct';
                  else if (isPicked) stateClass = 'is-wrong';
                } else if (isPicked) {
                  stateClass = 'is-picked';
                }

                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={submitted}
                    onClick={() => handleSelect(idx)}
                    className={`q-quiz-opt ${stateClass}`}
                  >
                    <span>{opt}</span>
                    {submitted && isCorrect && (
                      <span style={{ fontSize: '0.8125rem', fontWeight: 700, color: '#16A34A' }}>Correct</span>
                    )}
                    {submitted && isPicked && !isCorrect && (
                      <span style={{ fontSize: '0.8125rem', fontWeight: 700, color: '#DC2626' }}>Incorrect</span>
                    )}
                  </button>
                );
              })}
            </div>

            {submitted && (
              <div
                style={{
                  padding: '14px 16px',
                  borderRadius: 12,
                  background: selected === q.correctIndex ? 'rgba(22, 163, 74, 0.08)' : 'rgba(36, 89, 214, 0.07)',
                  border: `1px solid ${selected === q.correctIndex ? 'rgba(22, 163, 74, 0.25)' : 'rgba(36, 89, 214, 0.2)'}`,
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 14,
                }}
              >
                <p style={{ margin: 0, fontSize: '0.9375rem', color: '#1E293B', maxWidth: '58ch' }}>
                  {q.explanation}
                </p>
                <button type="button" onClick={handleNext} className="btn btn--primary">
                  {index + 1 < DEMO_QUESTIONS.length ? 'Next Question' : 'View Results'}
                </button>
              </div>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="results"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: [0.32, 0.72, 0, 1] }}
            style={{ display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'flex-start' }}
          >
            <h3 className="t-h2" style={{ color: '#0F172A' }}>
              You scored {score} out of {DEMO_QUESTIONS.length}.
            </h3>
            <p className="t-body" style={{ color: '#475569' }}>
              {score === DEMO_QUESTIONS.length
                ? 'Perfect score. You know how Quizora Studio, .quizx, and Quizora Viewer work together offline.'
                : 'Every answer included instant feedback — just like Quizora Viewer in Individual, Team, or Self-paced mode.'}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 4 }}>
              <button type="button" onClick={handleRestart} className="btn btn--primary">
                Try Again
              </button>
              <a href={withBase('viewer')} className="btn btn--secondary-light">
                Explore Quizora Viewer
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
