import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { QUIZORA_META } from '../../data/quizora';
import './islands.css';

type StudioTab = 'dashboard' | 'library' | 'editor' | 'questions' | 'templates' | 'media';

const STUDIO_TABS: { id: StudioTab; label: string; headline: string; desc: string }[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    headline: 'Start a new quiz or pick up right where you left off.',
    desc: 'See your recent quizzes, open saved templates, or jump straight into your media folder without signing in.',
  },
  {
    id: 'library',
    label: 'Quiz Library',
    headline: 'Keep all your class quizzes neatly organized.',
    desc: 'Search by title, star your favorite activities, archive past terms, and save any quiz as a .quizx file.',
  },
  {
    id: 'editor',
    label: 'Quiz Editor',
    headline: 'Build and refine questions with confidence.',
    desc: 'Set points, timers, difficulty levels, and answer explanations—with undo/redo and an instant preview before class.',
  },
  {
    id: 'questions',
    label: 'Question Types',
    headline: 'Choose from 9 core question formats.',
    desc: 'Mix Multiple Choice, True/False, Multiple Select, Short Answer, Fill in the Blank, Matching Pairs, Ordering, Polls, and Open-ended prompts.',
  },
  {
    id: 'templates',
    label: 'Templates & Themes',
    headline: 'Save reusable templates and pick a classroom look.',
    desc: 'Turn any quiz into a template for future lessons and choose from 5 clean visual themes that match Quizora Viewer.',
  },
  {
    id: 'media',
    label: 'Media Library',
    headline: 'Add images, audio, and video that stay with your quiz.',
    desc: 'Attach pictures, sound clips, or short videos so everything plays reliably offline in class.',
  },
];

export default function StudioShowcase() {
  const [active, setActive] = useState<StudioTab>('editor');
  const [selectedTheme, setSelectedTheme] = useState<string>('classic_blue');
  const current = STUDIO_TABS.find((t) => t.id === active) ?? STUDIO_TABS[0];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div role="tablist" aria-label="Quizora Studio Views" className="q-tabs">
        {STUDIO_TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={active === tab.id}
            className="q-tab"
            onClick={() => setActive(tab.id)}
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
          <span className="q-window__title">Quizora Studio · {current.label}</span>
          <span className="q-window__badge">Desktop App</span>
        </div>

        <div className="q-window__body" style={{ padding: 'clamp(18px, 3vw, 28px)' }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.32, 0.72, 0, 1] }}
              style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 24, alignItems: 'center' }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <h3 className="t-h3">{current.headline}</h3>
                <p className="t-body t-muted">{current.desc}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 4 }}>
                  <span className="pill">No Sign-In Needed</span>
                  <span className="pill">Works Offline</span>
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
                {active === 'dashboard' && (
                  <>
                    <div style={{ fontSize: '0.8125rem', fontWeight: 600, color: '#FFFFFF' }}>Workspace Overview</div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                      {[
                        ['Quiz Library', 'All your saved quizzes'],
                        ['Templates', 'Save & reuse structures'],
                        ['Media Library', 'Images, audio & video'],
                        ['Appearance', 'Dark & Light mode'],
                      ].map(([k, v]) => (
                        <div key={k} style={{ background: '#131C2E', padding: 12, borderRadius: 9, border: '1px solid #263247' }}>
                          <div style={{ fontWeight: 600, fontSize: '0.875rem', color: '#FFFFFF' }}>{k}</div>
                          <div style={{ fontSize: '0.75rem', color: '#AAB4C5', marginTop: 2 }}>{v}</div>
                        </div>
                      ))}
                    </div>
                  </>
                )}

                {active === 'library' && (
                  <>
                    <div style={{ fontSize: '0.8125rem', fontWeight: 600, color: '#FFFFFF' }}>Quiz Library</div>
                    {[
                      ['Biology — Cell Structure', '12 questions · Classic Blue'],
                      ['World Geography Review', '15 questions · Classroom'],
                      ['Physics Midterm Prep', '10 questions · Midnight'],
                    ].map(([title, meta]) => (
                      <div key={title} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#131C2E', padding: '10px 12px', borderRadius: 9, border: '1px solid #263247' }}>
                        <div>
                          <div style={{ fontWeight: 600, fontSize: '0.875rem', color: '#FFFFFF' }}>{title}</div>
                          <div style={{ fontSize: '0.75rem', color: '#AAB4C5' }}>{meta}</div>
                        </div>
                        <span className="t-mono" style={{ fontSize: '0.75rem', color: '#FFFFFF', fontWeight: 600 }}>.quizx</span>
                      </div>
                    ))}
                  </>
                )}

                {active === 'editor' && (
                  <>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8125rem', fontWeight: 600, color: '#AAB4C5' }}>
                      <span>Multiple Choice</span>
                      <span className="t-mono" style={{ color: '#FFFFFF' }}>30s · 1,000 pts</span>
                    </div>
                    <div style={{ background: '#131C2E', padding: 12, borderRadius: 9, border: '1px solid #263247', fontSize: '0.9rem', fontWeight: 600 }}>
                      What happens when you save a quiz in Studio?
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                      {['Creates a portable .quizx file', 'Requires cloud login', 'Deletes your draft', 'Removes attached media'].map((o, i) => (
                        <div key={o} style={{ padding: '8px 10px', borderRadius: 8, background: i === 0 ? 'rgba(34,197,94,0.12)' : '#131C2E', border: `1px solid ${i === 0 ? '#22C55E' : '#263247'}`, fontSize: '0.8125rem', fontWeight: 500 }}>
                          {o}
                        </div>
                      ))}
                    </div>
                  </>
                )}

                {active === 'questions' && (
                  <>
                    <div style={{ fontSize: '0.8125rem', fontWeight: 600, color: '#FFFFFF' }}>Supported Question Types</div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                      {['Multiple Choice', 'True / False', 'Multiple Select', 'Short Answer', 'Fill in the Blank', 'Matching Pairs', 'Ordering', 'Poll', 'Open-ended', 'Image Question'].map((qt) => (
                        <div key={qt} style={{ background: '#131C2E', padding: '8px 11px', borderRadius: 8, border: '1px solid #263247', fontSize: '0.8125rem', fontWeight: 600, color: '#FFFFFF' }}>
                          {qt}
                        </div>
                      ))}
                    </div>
                  </>
                )}

                {active === 'templates' && (
                  <>
                    <div style={{ fontSize: '0.8125rem', fontWeight: 600, color: '#FFFFFF' }}>Select a Presentation Theme</div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                      {QUIZORA_META.themes.map((th) => (
                        <button
                          key={th.id}
                          type="button"
                          onClick={() => setSelectedTheme(th.id)}
                          style={{
                            padding: '8px 12px',
                            borderRadius: 8,
                            border: selectedTheme === th.id ? '2px solid #FFFFFF' : '1px solid #263247',
                            background: th.bg,
                            color: th.id === 'minimal_light' ? '#080D19' : '#FFFFFF',
                            fontSize: '0.8125rem',
                            fontWeight: 600,
                            cursor: 'pointer',
                          }}
                        >
                          {th.name}
                        </button>
                      ))}
                    </div>
                    <div style={{ fontSize: '0.8125rem', color: '#AAB4C5' }}>
                      Selected theme: <code>{selectedTheme}</code> — displays identically in Quizora Viewer.
                    </div>
                  </>
                )}

                {active === 'media' && (
                  <>
                    <div style={{ fontSize: '0.8125rem', fontWeight: 600, color: '#FFFFFF' }}>Supported Media Types</div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                      {[
                        ['Images', 'PNG, JPG, WebP, and GIF for visual questions'],
                        ['Audio', 'MP3, WAV, and OGG for listening activities'],
                        ['Video', 'MP4 and WebM clips bundled inside your quiz'],
                      ].map(([kind, note]) => (
                        <div key={kind} style={{ background: '#131C2E', padding: '10px 12px', borderRadius: 9, border: '1px solid #263247' }}>
                          <div style={{ fontSize: '0.8125rem', fontWeight: 600, color: '#FFFFFF' }}>{kind}</div>
                          <div style={{ fontSize: '0.75rem', color: '#AAB4C5', marginTop: 2 }}>{note}</div>
                        </div>
                      ))}
                    </div>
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
