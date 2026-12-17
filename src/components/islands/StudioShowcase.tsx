import React, { useState } from 'react';
import { QUIZORA_META } from '../../data/quizora';
import './islands.css';

type StudioTab = 'dashboard' | 'library' | 'editor' | 'questions' | 'templates' | 'media';

const STUDIO_TABS: { id: StudioTab; label: string; headline: string; desc: string }[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    headline: 'Your native desktop authoring workspace.',
    desc: 'Create new quizzes, resume drafts stored locally in SQLite (WAL mode), and jump directly into Templates or the Media Library without signing in.',
  },
  {
    id: 'library',
    label: 'Quiz Library',
    headline: 'Search, favorite, archive, and export .quizx.',
    desc: 'Manage your classroom quizzes with instant search, favorites, archive/unarchive, delete confirmation, and atomic .quizx export.',
  },
  {
    id: 'editor',
    label: 'Quiz Editor',
    headline: 'Multi-panel authoring with Undo/Redo & Inspector.',
    desc: 'Configure points, time limits, difficulty, explanations, option randomization, and Quiz Settings — plus live Presentation Preview.',
  },
  {
    id: 'questions',
    label: 'Question Types',
    headline: '9 core question types + v1.0 legacy compatibility.',
    desc: 'Author Multiple Choice, True/False, Multiple Select, Short Answer, Fill in the Blank, Matching Pairs, Ordering, Poll, and Open-ended questions.',
  },
  {
    id: 'templates',
    label: 'Templates & Themes',
    headline: 'Save as Template & 5 built-in themes.',
    desc: 'Reuse quiz structures with Save as Template / Use Template and preview across Classic Blue, Midnight, Minimal Light, Neon, and Classroom.',
  },
  {
    id: 'media',
    label: 'Media Library',
    headline: 'Local images, audio, and video bundled cleanly.',
    desc: 'Manage PNG, JPG, WebP, GIF, MP3, WAV, OGG, MP4, and WebM assets locally and bundle them into assets/ inside your .quizx package.',
  },
];

export default function StudioShowcase() {
  const [active, setActive] = useState<StudioTab>('editor');
  const [selectedTheme, setSelectedTheme] = useState<string>('classic_blue');
  const current = STUDIO_TABS.find((t) => t.id === active) ?? STUDIO_TABS[0];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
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

      <div className="q-window q-window--light">
        <div className="q-window__bar">
          <div className="q-dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <span className="q-window__title">Quizora Studio · {current.label}</span>
          <span className="q-window__badge">Native SQLite</span>
        </div>

        <div className="q-window__body" style={{ padding: 'clamp(18px, 3vw, 28px)' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 24, alignItems: 'center' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <h3 className="t-h3" style={{ color: '#0F172A' }}>{current.headline}</h3>
              <p className="t-body" style={{ color: '#475569' }}>{current.desc}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 4 }}>
                <span className="pill pill--light">No Account Required</span>
                <span className="pill pill--light">en / az i18n</span>
              </div>
            </div>

            <div
              style={{
                borderRadius: 14,
                border: '1px solid rgba(15, 23, 42, 0.10)',
                background: '#F8FAFC',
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
                  <div style={{ fontSize: '0.8125rem', fontWeight: 600, color: '#475569' }}>Workspace Summary</div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                    {[
                      ['My Quizzes', 'Local IndexedDB'],
                      ['Question Library', 'Reusable bank'],
                      ['Media Library', 'Images, Audio, Video'],
                      ['Settings', 'en / az · Local'],
                    ].map(([k, v]) => (
                      <div key={k} style={{ background: '#FFFFFF', padding: 12, borderRadius: 10, border: '1px solid #E2E8F0' }}>
                        <div style={{ fontWeight: 600, fontSize: '0.875rem', color: '#0F172A' }}>{k}</div>
                        <div style={{ fontSize: '0.75rem', color: '#64748B', marginTop: 2 }}>{v}</div>
                      </div>
                    ))}
                  </div>
                </>
              )}

              {active === 'library' && (
                <>
                  <div style={{ fontSize: '0.8125rem', fontWeight: 600, color: '#475569' }}>My Quizzes</div>
                  {[
                    ['Biology — Cell Structure', '12 questions · Classic Blue'],
                    ['World Geography Review', '15 questions · Classroom'],
                    ['Physics Midterm Prep', '10 questions · Midnight'],
                  ].map(([title, meta]) => (
                    <div key={title} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#FFFFFF', padding: '10px 12px', borderRadius: 10, border: '1px solid #E2E8F0' }}>
                      <div>
                        <div style={{ fontWeight: 600, fontSize: '0.875rem', color: '#0F172A' }}>{title}</div>
                        <div style={{ fontSize: '0.75rem', color: '#64748B' }}>{meta}</div>
                      </div>
                      <span className="t-mono" style={{ fontSize: '0.75rem', color: '#1D4ED8', fontWeight: 600 }}>.quizx</span>
                    </div>
                  ))}
                </>
              )}

              {active === 'editor' && (
                <>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8125rem', fontWeight: 600, color: '#1D4ED8' }}>
                    <span>Inspector · Multiple Choice</span>
                    <span className="t-mono">30s · 1000 pts</span>
                  </div>
                  <div style={{ background: '#FFFFFF', padding: 12, borderRadius: 10, border: '1px solid #E2E8F0', fontSize: '0.9rem', fontWeight: 600 }}>
                    What happens when you export a quiz in Studio?
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                    {['Packages manifest + quiz + assets', 'Requires cloud login', 'Deletes local draft', 'Converts to plain text'].map((o, i) => (
                      <div key={o} style={{ padding: '8px 10px', borderRadius: 8, background: i === 0 ? 'rgba(22,163,74,0.10)' : '#FFFFFF', border: `1px solid ${i === 0 ? '#16A34A' : '#E2E8F0'}`, fontSize: '0.8125rem', fontWeight: 500 }}>
                        {o}
                      </div>
                    ))}
                  </div>
                </>
              )}

              {active === 'questions' && (
                <>
                  <div style={{ fontSize: '0.8125rem', fontWeight: 600, color: '#475569' }}>Implemented Question Schemas</div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                    {['Multiple Choice', 'True / False', 'Multiple Select', 'Short Answer', 'Fill in the Blank', 'Matching Pairs', 'Ordering', 'Poll', 'Open-ended', 'Image (Legacy)'].map((qt) => (
                      <div key={qt} style={{ background: '#FFFFFF', padding: '9px 12px', borderRadius: 9, border: '1px solid #E2E8F0', fontSize: '0.8125rem', fontWeight: 600, color: '#0F172A' }}>
                        {qt}
                      </div>
                    ))}
                  </div>
                </>
              )}

              {active === 'templates' && (
                <>
                  <div style={{ fontSize: '0.8125rem', fontWeight: 600, color: '#475569' }}>Select a Built-in Theme</div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    {QUIZORA_META.themes.map((th) => (
                      <button
                        key={th.id}
                        type="button"
                        onClick={() => setSelectedTheme(th.id)}
                        style={{
                          padding: '8px 12px',
                          borderRadius: 10,
                          border: selectedTheme === th.id ? `2px solid ${th.accent}` : '1px solid #E2E8F0',
                          background: th.bg,
                          color: th.id === 'minimal_light' ? '#0F172A' : '#F8FAFC',
                          fontSize: '0.8125rem',
                          fontWeight: 600,
                          cursor: 'pointer',
                        }}
                      >
                        {th.name}
                      </button>
                    ))}
                  </div>
                  <div style={{ fontSize: '0.8125rem', color: '#475569' }}>
                    Active theme token: <code className="t-mono">{selectedTheme}</code> — shared identically between Studio Preview and Viewer.
                  </div>
                </>
              )}

              {active === 'media' && (
                <>
                  <div style={{ fontSize: '0.8125rem', fontWeight: 600, color: '#475569' }}>Bundled Asset Directories</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {[
                      ['assets/images/', 'PNG, JPEG, WebP for Image Questions & options'],
                      ['assets/audio/', 'Local audio clips for listening prompts'],
                      ['assets/videos/', 'Embedded video clips inside .quizx'],
                    ].map(([path, note]) => (
                      <div key={path} style={{ background: '#FFFFFF', padding: '10px 12px', borderRadius: 10, border: '1px solid #E2E8F0' }}>
                        <div className="t-mono" style={{ fontSize: '0.8125rem', fontWeight: 600, color: '#1D4ED8' }}>{path}</div>
                        <div style={{ fontSize: '0.75rem', color: '#64748B', marginTop: 2 }}>{note}</div>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
