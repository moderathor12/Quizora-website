import React, { useState } from 'react';
import { motion } from 'motion/react';
import './islands.css';

const HERO_QUESTIONS = [
  {
    prompt: 'Which file format connects Studio and Viewer?',
    options: ['.quizx package', '.qdoc archive', '.xml quiz', '.pdf bundle'],
    correct: 0,
  },
  {
    prompt: 'Where does Quizora Viewer store session results?',
    options: ['Cloud server', 'Local SQLite', 'Browser cookies', 'Remote API'],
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
    setTilt({ x: nx * 5, y: -ny * 4 });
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
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.32, 0.72, 0, 1] }}
        style={{
          transform: `rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)`,
        }}
      >
        {/* Studio Authoring Preview */}
        <div className="q-window" aria-label="Quizora Studio interface preview">
          <div className="q-window__bar">
            <div className="q-dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <span className="q-window__title">Quizora Studio · Quiz Editor</span>
            <span className="q-window__badge">Export .quizx</span>
          </div>
          <div className="q-window__body">
            <div className="q-studio-row">
              <div className="q-studio-sidebar">
                <div className="q-studio-navitem">Dashboard</div>
                <div className="q-studio-navitem">My Quizzes</div>
                <div className="q-studio-navitem is-active">Quiz Editor</div>
                <div className="q-studio-navitem">Templates</div>
                <div className="q-studio-navitem">Media Library</div>
              </div>
              <div className="q-studio-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: 600, color: '#35C9D8', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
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
                      background: 'rgba(120, 101, 247, 0.2)',
                      color: '#F4F5FA',
                      border: '1px solid rgba(120, 101, 247, 0.45)',
                      borderRadius: 999,
                      padding: '4px 10px',
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                    }}
                  >
                    Switch Question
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
                        <span style={{ fontSize: '0.75rem', fontWeight: 600 }}>Correct</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Viewer Offline Presentation Preview */}
        <div className="q-window" aria-label="Quizora Viewer offline presentation preview">
          <div className="q-window__bar">
            <div className="q-dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <span className="q-window__title">Quizora Viewer · Offline</span>
            <span className="q-window__badge">Presentation Mode</span>
          </div>
          <div className="q-window__body" style={{ justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: '#A6AEC3' }}>
                <span>Theme: Classic Blue</span>
                <span className="t-mono" style={{ color: '#FFB86B' }}>00:24 · 1,000 pts</span>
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

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem', color: '#A6AEC3', borderTop: '1px solid rgba(166,174,195,0.14)', paddingTop: 10 }}>
              <span>
                {picked === q.correct
                  ? 'Verified locally · +1,000 pts'
                  : picked !== null
                  ? 'Try selecting the verified answer'
                  : 'Click an option to preview feedback'}
              </span>
              <span className="t-mono" style={{ color: '#35C9D8' }}>SQLite Ready</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
