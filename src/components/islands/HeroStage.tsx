import React, { useState } from 'react';
import { motion } from 'motion/react';
import './islands.css';

const HERO_QUESTIONS = [
  {
    prompt: 'Which file format connects Quizora Studio and Quizora Viewer?',
    options: ['.quizx quiz file', '.pdf handout', '.txt notes', '.html page'],
    correct: 0,
  },
  {
    prompt: 'Do you need Wi-Fi to run a quiz in Quizora Viewer?',
    options: ['Yes, always', 'No, it works offline', 'Only for timers', 'Only for images'],
    correct: 1,
  },
];

export default function HeroStage() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [activeQ, setActiveQ] = useState(0);
  const [picked, setPicked] = useState<number | null>(0);

  const q = HERO_QUESTIONS[activeQ];

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: nx * 3.5, y: -ny * 3 });
  };

  const resetTilt = () => setTilt({ x: 0, y: 0 });

  return (
    <div
      className="q-stage-wrap"
      onPointerMove={handleMove}
      onPointerLeave={resetTilt}
    >
      <motion.div
        className="q-stage-grid"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
        style={{
          transform: `rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)`,
        }}
      >
        {/* Quizora Studio Preview */}
        <div className="q-window" aria-label="Quizora Studio interface preview">
          <div className="q-window__bar">
            <div className="q-dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <span className="q-window__title">Quizora Studio · Quiz Editor</span>
            <span className="q-window__badge">Save .quizx</span>
          </div>
          <div className="q-window__body">
            <div className="q-studio-row">
              <div className="q-studio-sidebar">
                <div className="q-studio-navitem">Dashboard</div>
                <div className="q-studio-navitem">Quiz Library</div>
                <div className="q-studio-navitem is-active">Quiz Editor</div>
                <div className="q-studio-navitem">Templates</div>
                <div className="q-studio-navitem">Media Library</div>
              </div>
              <div className="q-studio-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: 600, color: '#AAB4C5', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                    Question {activeQ + 1} of 2 · Multiple Choice
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      const next = activeQ === 0 ? 1 : 0;
                      setActiveQ(next);
                      setPicked(HERO_QUESTIONS[next].correct);
                    }}
                    style={{
                      background: '#131C2E',
                      color: '#FFFFFF',
                      border: '1px solid #263247',
                      borderRadius: 999,
                      padding: '4px 10px',
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                    }}
                  >
                    Next Example
                  </button>
                </div>
                <div style={{ fontSize: '0.95rem', fontWeight: 600, lineHeight: 1.4 }}>
                  {q.prompt}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {q.options.map((opt, idx) => (
                    <div
                      key={opt}
                      className={`q-option-preview ${idx === q.correct ? 'is-correct' : ''}`}
                    >
                      <span>{opt}</span>
                      {idx === q.correct && (
                        <span style={{ fontSize: '0.75rem', fontWeight: 600, color: '#22C55E' }}>Correct</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quizora Viewer Preview */}
        <div className="q-window" aria-label="Quizora Viewer offline presentation preview">
          <div className="q-window__bar">
            <div className="q-dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <span className="q-window__title">Quizora Viewer · Classroom Stage</span>
            <span className="q-window__badge">Offline Ready</span>
          </div>
          <div className="q-window__body" style={{ justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: '#AAB4C5' }}>
                <span>Theme: Classic Blue</span>
                <span className="t-mono" style={{ color: '#FFFFFF' }}>00:24 · 1,000 pts</span>
              </div>
              <div className="q-viewer-timer" aria-hidden="true">
                <div className="q-viewer-timer__fill" style={{ width: picked === q.correct ? '82%' : '54%' }} />
              </div>
              <div style={{ fontSize: '1.05rem', fontWeight: 700, lineHeight: 1.35, marginTop: 4 }}>
                {q.prompt}
              </div>
            </div>

            <div className="q-viewer-choices">
              {q.options.map((opt, idx) => {
                const isSelected = picked === idx;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setPicked(idx)}
                    className={`q-viewer-choice ${isSelected ? 'is-selected' : ''}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem', color: '#AAB4C5', borderTop: '1px solid #263247', paddingTop: 10 }}>
              <span>
                {picked === q.correct
                  ? 'Correct answer · +1,000 pts'
                  : picked !== null
                  ? 'Try selecting the correct answer'
                  : 'Click an answer to preview'}
              </span>
              <span>Fullscreen (F11)</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
