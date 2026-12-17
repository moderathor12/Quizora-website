import React, { useState, useEffect } from 'react';
import './islands.css';

type ViewerScreen = 'open' | 'info' | 'present' | 'feedback' | 'results' | 'leaderboard';

const VIEWER_TABS: { id: ViewerScreen; label: string; title: string; summary: string }[] = [
  {
    id: 'open',
    label: 'Open .quizx',
    title: 'Native Windows file association & validation',
    summary: 'Double-click any .quizx package or open it from the Viewer Home screen. Manifest, version compatibility, and SHA-256 checksum are verified offline.',
  },
  {
    id: 'info',
    label: 'Quiz Info',
    title: 'Mode selection & session setup',
    summary: 'Inspect question count, media status, and theme in the Quiz Preview Panel, then choose Individual, Team, or Self-paced mode.',
  },
  {
    id: 'present',
    label: 'Presentation',
    title: '16:9 classroom stage & Fullscreen (F11) mode',
    summary: 'Built for projectors and classroom displays with clear typography, live 250ms countdown timer, and keyboard-friendly controls.',
  },
  {
    id: 'feedback',
    label: 'Feedback',
    title: 'Immediate answer verification & explanations',
    summary: 'Deterministic and time-bonus scoring highlights the verified answer and displays optional author explanations.',
  },
  {
    id: 'results',
    label: 'Results',
    title: 'Local SQLite session summary & history',
    summary: 'Review accuracy, total points, and question breakdown — saved automatically in local SQLite (WAL mode) session history.',
  },
  {
    id: 'leaderboard',
    label: 'Leaderboard',
    title: 'Team & participant rankings',
    summary: 'Celebrate classroom participation with instant local leaderboard rankings stored in Session History.',
  },
];

export default function ViewerShowcase() {
  const [screen, setScreen] = useState<ViewerScreen>('present');
  const [seconds, setSeconds] = useState(24);
  const current = VIEWER_TABS.find((t) => t.id === screen) ?? VIEWER_TABS[0];

  useEffect(() => {
    if (screen !== 'present') return;
    const id = window.setInterval(() => {
      setSeconds((s) => (s > 5 ? s - 1 : 30));
    }, 1000);
    return () => window.clearInterval(id);
  }, [screen]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div role="tablist" aria-label="Quizora Viewer Screens" className="q-tabs q-tabs--dark">
        {VIEWER_TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={screen === tab.id}
            className="q-tab"
            onClick={() => setScreen(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="q-window">
        <div className="q-window__bar">
          <div className="q-dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <span className="q-window__title">Quizora Viewer · {current.label}</span>
          <span className="q-window__badge">Rust + Slint · Offline</span>
        </div>

        <div className="q-window__body" style={{ padding: 'clamp(18px, 3vw, 28px)' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 24, alignItems: 'center' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <h3 className="t-h3" style={{ color: '#F8FAFC' }}>{current.title}</h3>
              <p className="t-body" style={{ color: '#94A3B8' }}>{current.summary}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 4 }}>
                <span className="pill pill--dark">100% Offline</span>
                <span className="pill pill--dark">Local SQLite</span>
              </div>
            </div>

            <div
              style={{
                borderRadius: 14,
                border: '1px solid rgba(148, 163, 184, 0.16)',
                background: '#161F30',
                padding: 18,
                minHeight: 220,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 12,
              }}
            >
              {screen === 'open' && (
                <>
                  <div className="t-mono" style={{ fontSize: '0.8125rem', color: '#60A5FA' }}>biology-cell-unit.quizx</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {[
                      ['Format', 'quizora-quizx v1.0'],
                      ['Checksum', 'SHA-256 Verified'],
                      ['Archive Limits', 'Passed (<500 MB)'],
                    ].map(([k, v]) => (
                      <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 12px', borderRadius: 8, background: 'rgba(255,255,255,0.04)', fontSize: '0.8125rem' }}>
                        <span style={{ color: '#94A3B8' }}>{k}</span>
                        <span style={{ color: '#22C55E', fontWeight: 600 }}>{v}</span>
                      </div>
                    ))}
                  </div>
                </>
              )}

              {screen === 'info' && (
                <>
                  <div style={{ fontWeight: 700, fontSize: '1rem' }}>Biology — Cell Structure</div>
                  <div style={{ fontSize: '0.8125rem', color: '#94A3B8' }}>12 Questions · Bundled Images · Theme: Classroom</div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
                    {['Individual', 'Team', 'Self-paced'].map((mode, i) => (
                      <div key={mode} style={{ textAlign: 'center', padding: '10px 8px', borderRadius: 10, border: `1px solid ${i === 1 ? '#3B82F6' : 'rgba(148,163,184,0.18)'}`, background: i === 1 ? 'rgba(59,130,246,0.16)' : 'transparent', fontSize: '0.8125rem', fontWeight: 600 }}>
                        {mode}
                      </div>
                    ))}
                  </div>
                </>
              )}

              {screen === 'present' && (
                <>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8125rem', color: '#94A3B8' }}>
                    <span>Question 4 / 12</span>
                    <span className="t-mono" style={{ color: '#60A5FA', fontWeight: 700 }}>00:{String(seconds).padStart(2, '0')}</span>
                  </div>
                  <div className="q-viewer-timer">
                    <div className="q-viewer-timer__fill" style={{ width: `${(seconds / 30) * 100}%` }} />
                  </div>
                  <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>
                    Which organelle generates most of the cell's ATP?
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, fontSize: '0.8125rem' }}>
                    {['Mitochondria', 'Golgi apparatus', 'Ribosome', 'Lysosome'].map((opt, idx) => (
                      <div key={opt} style={{ padding: '8px 10px', borderRadius: 8, border: `1px solid ${idx === 0 ? '#3B82F6' : 'rgba(148,163,184,0.18)'}`, background: idx === 0 ? 'rgba(59,130,246,0.14)' : 'rgba(255,255,255,0.03)' }}>
                        {opt}
                      </div>
                    ))}
                  </div>
                </>
              )}

              {screen === 'feedback' && (
                <>
                  <div style={{ fontSize: '0.8125rem', fontWeight: 700, color: '#22C55E' }}>Correct Answer · +940 pts (Time Bonus)</div>
                  <div style={{ padding: 12, borderRadius: 10, background: 'rgba(34,197,94,0.12)', border: '1px solid rgba(34,197,94,0.35)', fontSize: '0.875rem' }}>
                    Mitochondria produce ATP through oxidative phosphorylation.
                  </div>
                  <div style={{ fontSize: '0.75rem', color: '#94A3B8' }}>Press Enter or click Next to advance</div>
                </>
              )}

              {screen === 'results' && (
                <>
                  <div style={{ fontSize: '0.8125rem', color: '#94A3B8' }}>Session Saved to Local SQLite</div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                    <div style={{ padding: 12, borderRadius: 10, background: 'rgba(255,255,255,0.04)' }}>
                      <div style={{ fontSize: '0.75rem', color: '#94A3B8' }}>Accuracy</div>
                      <div style={{ fontSize: '1.35rem', fontWeight: 700 }}>11 / 12</div>
                    </div>
                    <div style={{ padding: 12, borderRadius: 10, background: 'rgba(255,255,255,0.04)' }}>
                      <div style={{ fontSize: '0.75rem', color: '#94A3B8' }}>Total Score</div>
                      <div style={{ fontSize: '1.35rem', fontWeight: 700 }}>10,420</div>
                    </div>
                  </div>
                  <div className="t-mono" style={{ fontSize: '0.75rem', color: '#60A5FA' }}>Export CSV available</div>
                </>
              )}

              {screen === 'leaderboard' && (
                <>
                  <div style={{ fontSize: '0.8125rem', fontWeight: 600, color: '#94A3B8' }}>Team Mode Standings</div>
                  {[
                    ['1. Team Curie', '10,420 pts'],
                    ['2. Team Turing', '9,850 pts'],
                    ['3. Team Lovelace', '9,210 pts'],
                  ].map(([team, pts], idx) => (
                    <div key={team} style={{ display: 'flex', justifyContent: 'space-between', padding: '9px 12px', borderRadius: 9, background: idx === 0 ? 'rgba(59,130,246,0.16)' : 'rgba(255,255,255,0.04)', fontSize: '0.875rem', fontWeight: 600 }}>
                      <span>{team}</span>
                      <span className="t-mono" style={{ color: '#60A5FA' }}>{pts}</span>
                    </div>
                  ))}
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
