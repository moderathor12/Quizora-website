import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import './islands.css';

type ViewerScreen = 'open' | 'info' | 'present' | 'feedback' | 'results' | 'leaderboard';

const VIEWER_TABS: { id: ViewerScreen; label: string; title: string; summary: string }[] = [
  {
    id: 'open',
    label: 'Open .quizx',
    title: 'Open any .quizx quiz file with a double-click',
    summary: 'Open quizzes directly from your desktop, USB drive, or recent files list—even without an internet connection.',
  },
  {
    id: 'info',
    label: 'Quiz Info',
    title: 'Review the quiz before starting',
    summary: 'See the quiz title, question count, and attached media, then launch when your class is ready.',
  },
  {
    id: 'present',
    label: 'Presentation',
    title: 'Clean 16:9 & Fullscreen (F11) classroom stage',
    summary: 'Designed for projectors and large displays with clear text, a live countdown timer, and keyboard navigation.',
  },
  {
    id: 'feedback',
    label: 'Feedback',
    title: 'Instant answer reveal and explanations',
    summary: 'Show students the right answer right away, award time-bonus points, and display helpful explanations.',
  },
  {
    id: 'results',
    label: 'Results',
    title: 'Clear summary saved on your computer',
    summary: 'Review final accuracy and total points after the quiz finishes, with past sessions kept in Session History.',
  },
  {
    id: 'leaderboard',
    label: 'Leaderboard',
    title: 'Celebrate top scores in class',
    summary: 'Keep classroom sessions engaging with ranked results and an instant Restart option for another round.',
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
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div role="tablist" aria-label="Quizora Viewer Screens" className="q-tabs">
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
          <span className="q-window__badge">Offline Player</span>
        </div>

        <div className="q-window__body" style={{ padding: 'clamp(18px, 3vw, 28px)' }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={screen}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.32, 0.72, 0, 1] }}
              style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 24, alignItems: 'center' }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <h3 className="t-h3">{current.title}</h3>
                <p className="t-body t-muted">{current.summary}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 4 }}>
                  <span className="pill">100% Offline</span>
                  <span className="pill">Fullscreen (F11)</span>
                </div>
              </div>

              <div
                style={{
                  borderRadius: 12,
                  border: '1px solid #263247',
                  background: '#0D1424',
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
                    <div className="t-mono" style={{ fontSize: '0.8125rem', color: '#FFFFFF' }}>biology-cell-unit.quizx</div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                      {[
                        ['Status', 'Ready to present'],
                        ['Media', 'Images & audio included'],
                        ['Connection', 'Offline ready'],
                      ].map(([k, v]) => (
                        <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 12px', borderRadius: 8, background: '#131C2E', fontSize: '0.8125rem' }}>
                          <span style={{ color: '#AAB4C5' }}>{k}</span>
                          <span style={{ color: '#FFFFFF', fontWeight: 600 }}>{v}</span>
                        </div>
                      ))}
                    </div>
                  </>
                )}

                {screen === 'info' && (
                  <>
                    <div style={{ fontWeight: 700, fontSize: '1rem' }}>Biology — Cell Structure</div>
                    <div style={{ fontSize: '0.8125rem', color: '#AAB4C5' }}>12 Questions · Classroom Theme</div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
                      {['Individual', 'Team', 'Self-paced'].map((mode, i) => (
                        <div key={mode} style={{ textAlign: 'center', padding: '10px 8px', borderRadius: 8, border: `1px solid ${i === 1 ? '#FFFFFF' : '#263247'}`, background: i === 1 ? 'rgba(255,255,255,0.1)' : '#131C2E', fontSize: '0.8125rem', fontWeight: 600 }}>
                          {mode}
                        </div>
                      ))}
                    </div>
                  </>
                )}

                {screen === 'present' && (
                  <>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8125rem', color: '#AAB4C5' }}>
                      <span>Question 4 / 12</span>
                      <span className="t-mono" style={{ color: '#FFFFFF', fontWeight: 700 }}>00:{String(seconds).padStart(2, '0')}</span>
                    </div>
                    <div className="q-viewer-timer">
                      <div className="q-viewer-timer__fill" style={{ width: `${(seconds / 30) * 100}%` }} />
                    </div>
                    <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>
                      Which organelle generates most of the cell’s energy?
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, fontSize: '0.8125rem' }}>
                      {['Mitochondria', 'Golgi apparatus', 'Ribosome', 'Lysosome'].map((opt, idx) => (
                        <div key={opt} style={{ padding: '8px 10px', borderRadius: 8, border: `1px solid ${idx === 0 ? '#FFFFFF' : '#263247'}`, background: idx === 0 ? 'rgba(255,255,255,0.1)' : '#131C2E' }}>
                          {opt}
                        </div>
                      ))}
                    </div>
                  </>
                )}

                {screen === 'feedback' && (
                  <>
                    <div style={{ fontSize: '0.8125rem', fontWeight: 700, color: '#22C55E' }}>Correct Answer · +940 pts</div>
                    <div style={{ padding: 12, borderRadius: 9, background: 'rgba(34,197,94,0.12)', border: '1px solid rgba(34,197,94,0.4)', fontSize: '0.875rem' }}>
                      Mitochondria produce energy (ATP) for the cell.
                    </div>
                    <div style={{ fontSize: '0.75rem', color: '#AAB4C5' }}>Press Next to continue</div>
                  </>
                )}

                {screen === 'results' && (
                  <>
                    <div style={{ fontSize: '0.8125rem', color: '#AAB4C5' }}>Session Complete</div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                      <div style={{ padding: 12, borderRadius: 9, background: '#131C2E', border: '1px solid #263247' }}>
                        <div style={{ fontSize: '0.75rem', color: '#AAB4C5' }}>Accuracy</div>
                        <div style={{ fontSize: '1.35rem', fontWeight: 700 }}>11 / 12</div>
                      </div>
                      <div style={{ padding: 12, borderRadius: 9, background: '#131C2E', border: '1px solid #263247' }}>
                        <div style={{ fontSize: '0.75rem', color: '#AAB4C5' }}>Total Score</div>
                        <div style={{ fontSize: '1.35rem', fontWeight: 700 }}>10,420</div>
                      </div>
                    </div>
                    <div style={{ fontSize: '0.75rem', color: '#AAB4C5' }}>Saved to Session History</div>
                  </>
                )}

                {screen === 'leaderboard' && (
                  <>
                    <div style={{ fontSize: '0.8125rem', fontWeight: 600, color: '#AAB4C5' }}>Class Standings</div>
                    {[
                      ['1. Team Curie', '10,420 pts'],
                      ['2. Team Turing', '9,850 pts'],
                      ['3. Team Lovelace', '9,210 pts'],
                    ].map(([team, pts], idx) => (
                      <div key={team} style={{ display: 'flex', justifyContent: 'space-between', padding: '9px 12px', borderRadius: 8, background: idx === 0 ? 'rgba(255,255,255,0.1)' : '#131C2E', border: `1px solid ${idx === 0 ? '#FFFFFF' : '#263247'}`, fontSize: '0.875rem', fontWeight: 600 }}>
                        <span>{team}</span>
                        <span className="t-mono">{pts}</span>
                      </div>
                    ))}
                  </>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
