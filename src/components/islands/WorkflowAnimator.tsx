import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import './islands.css';

const STEPS = [
  {
    step: '01',
    title: 'Create',
    app: 'Quizora Studio',
    detail: 'Author questions across 9+1 formats, attach local media, and pick a theme on Windows.',
  },
  {
    step: '02',
    title: 'Export',
    app: '.quizx Package',
    detail: 'Bundle manifest.json, quiz.json, and assets/ into a single checksum-verified .quizx archive.',
  },
  {
    step: '03',
    title: 'Open',
    app: 'Quizora Viewer',
    detail: 'Transfer via USB or local share and open directly on Windows — zero internet or login needed.',
  },
  {
    step: '04',
    title: 'Present',
    app: 'Classroom Stage',
    detail: 'Run 16:9 or Fullscreen (F11) sessions with 250ms countdown timers and instant answer reveal.',
  },
  {
    step: '05',
    title: 'Results',
    app: 'Local SQLite',
    detail: 'Review scores, ranked leaderboards, and session history stored locally in WAL-mode SQLite.',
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
        style={{ height: 4, borderRadius: 999, background: 'rgba(166, 174, 195, 0.16)', overflow: 'hidden' }}
      >
        <div
          style={{
            height: '100%',
            width: `${progressPct}%`,
            background: 'linear-gradient(90deg, #7865F7, #35C9D8)',
            borderRadius: 999,
            transition: 'width 320ms cubic-bezier(0.32, 0.72, 0, 1)',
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
          const isDone = idx < active;
          return (
            <button
              key={s.step}
              type="button"
              onClick={() => setActive(idx)}
              style={{
                textAlign: 'left',
                padding: '16px 18px',
                borderRadius: 14,
                border: `1px solid ${isActive ? '#7865F7' : isDone ? 'rgba(53,201,216,0.4)' : 'rgba(166,174,195,0.16)'}`,
                background: isActive ? 'rgba(120,101,247,0.16)' : '#171F38',
                color: '#F4F5FA',
                cursor: 'pointer',
                transition: 'border-color 180ms ease, background-color 180ms ease, transform 180ms ease',
              }}
            >
              <div className="t-mono" style={{ fontSize: '0.75rem', color: isActive ? '#35C9D8' : '#A6AEC3', marginBottom: 6 }}>
                {s.step} · {s.app}
              </div>
              <div style={{ fontSize: '1.125rem', fontWeight: 700 }}>{s.title}</div>
            </button>
          );
        })}
      </div>

      <div
        style={{
          borderRadius: 16,
          border: '1px solid rgba(166, 174, 195, 0.18)',
          background: '#171F38',
          padding: '22px 26px',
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
            <span className="t-mono" style={{ fontSize: '0.8125rem', color: '#FFB86B' }}>
              Stage {current.step} — {current.app}
            </span>
            <p style={{ margin: 0, fontSize: '1.0625rem', color: '#F4F5FA', maxWidth: '62ch' }}>
              {current.detail}
            </p>
          </motion.div>
        </AnimatePresence>
        <button
          type="button"
          className="btn btn--secondary-dark"
          onClick={() => setActive((a) => (a + 1) % STEPS.length)}
        >
          Next Stage →
        </button>
      </div>
    </div>
  );
}
