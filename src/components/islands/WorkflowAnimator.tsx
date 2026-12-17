import React, { useState } from 'react';
import './islands.css';

const STEPS = [
  {
    step: '01',
    title: 'Create',
    app: 'Quizora Studio',
    detail: 'Author questions across 6 formats, attach local media, and pick a theme in your browser.',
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
    detail: 'Run Individual, Team, or Self-paced sessions with countdown timers and instant feedback.',
  },
  {
    step: '05',
    title: 'Results',
    app: 'Local SQLite',
    detail: 'Review scores, leaderboards, and session history stored locally with optional CSV export.',
  },
];

export default function WorkflowAnimator() {
  const [active, setActive] = useState(0);
  const current = STEPS[active];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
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
                borderRadius: 16,
                border: `1px solid ${isActive ? '#3B82F6' : 'rgba(148,163,184,0.18)'}`,
                background: isActive ? 'rgba(59,130,246,0.14)' : '#111827',
                color: '#F8FAFC',
                cursor: 'pointer',
                transition: 'border-color 180ms ease, background-color 180ms ease, transform 180ms ease',
              }}
            >
              <div className="t-mono" style={{ fontSize: '0.75rem', color: isActive ? '#60A5FA' : '#94A3B8', marginBottom: 6 }}>
                {s.step} · {s.app}
              </div>
              <div style={{ fontSize: '1.125rem', fontWeight: 700 }}>{s.title}</div>
            </button>
          );
        })}
      </div>

      <div
        style={{
          borderRadius: 18,
          border: '1px solid rgba(148, 163, 184, 0.2)',
          background: '#111827',
          padding: '22px 26px',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <span className="t-mono" style={{ fontSize: '0.8125rem', color: '#60A5FA' }}>
            Stage {current.step} — {current.app}
          </span>
          <p style={{ margin: 0, fontSize: '1.0625rem', color: '#F8FAFC', maxWidth: '62ch' }}>
            {current.detail}
          </p>
        </div>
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
