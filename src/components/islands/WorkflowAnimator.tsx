import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import './islands.css';

const STEPS = [
  {
    step: '01',
    title: 'Create',
    app: 'Quizora Studio',
    detail: 'Write questions, add images or audio, and choose a classroom theme.',
  },
  {
    step: '02',
    title: 'Save',
    app: '.quizx File',
    detail: 'Save your complete quiz and media into a single portable .quizx file.',
  },
  {
    step: '03',
    title: 'Share',
    app: 'USB or Folder',
    detail: 'Copy your .quizx file to a USB drive, school folder, or classroom PC.',
  },
  {
    step: '04',
    title: 'Present',
    app: 'Quizora Viewer',
    detail: 'Open the file on Windows and present fullscreen—even with no Wi-Fi.',
  },
  {
    step: '05',
    title: 'Review',
    app: 'Results & History',
    detail: 'See scores, class standings, and review past sessions anytime.',
  },
];

export default function WorkflowAnimator() {
  const [active, setActive] = useState(0);
  const current = STEPS[active];
  const progressPct = ((active + 1) / STEPS.length) * 100;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div
        role="progressbar"
        aria-valuenow={Math.round(progressPct)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Workflow progression"
        style={{ height: 4, borderRadius: 999, background: '#263247', overflow: 'hidden' }}
      >
        <div
          style={{
            height: '100%',
            width: `${progressPct}%`,
            background: '#FFFFFF',
            borderRadius: 999,
            transition: 'width 300ms cubic-bezier(0.32, 0.72, 0, 1)',
          }}
        />
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
          gap: 12,
        }}
      >
        {STEPS.map((s, idx) => {
          const isActive = idx === active;
          return (
            <button
              key={s.step}
              type="button"
              onClick={() => setActive(idx)}
              style={{
                textAlign: 'left',
                padding: '16px 18px',
                borderRadius: 12,
                border: `1px solid ${isActive ? '#FFFFFF' : '#263247'}`,
                background: isActive ? '#19243B' : '#131C2E',
                color: '#FFFFFF',
                cursor: 'pointer',
                transition: 'border-color 180ms ease, background-color 180ms ease',
              }}
            >
              <div className="t-mono" style={{ fontSize: '0.75rem', color: isActive ? '#FFFFFF' : '#AAB4C5', marginBottom: 6 }}>
                {s.step} · {s.app}
              </div>
              <div style={{ fontSize: '1.1rem', fontWeight: 700 }}>{s.title}</div>
            </button>
          );
        })}
      </div>

      <div
        style={{
          borderRadius: 14,
          border: '1px solid #263247',
          background: '#131C2E',
          padding: '20px 24px',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
        }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={current.step}
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -8 }}
            transition={{ duration: 0.2 }}
            style={{ display: 'flex', flexDirection: 'column', gap: 6 }}
          >
            <span className="t-mono" style={{ fontSize: '0.8125rem', color: '#AAB4C5' }}>
              Step {current.step} — {current.app}
            </span>
            <p style={{ margin: 0, fontSize: '1.0625rem', color: '#FFFFFF', maxWidth: '62ch' }}>
              {current.detail}
            </p>
          </motion.div>
        </AnimatePresence>
        <button
          type="button"
          className="btn btn--secondary-dark"
          onClick={() => setActive((a) => (a + 1) % STEPS.length)}
        >
          Next Step →
        </button>
      </div>
    </div>
  );
}
