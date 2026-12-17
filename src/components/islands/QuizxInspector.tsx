import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import './islands.css';

const FILES = [
  {
    path: 'manifest.json',
    desc: 'Format identifier, version, packageId, timestamps, engineVersion, questionCount, and SHA-256 checksum of quiz.json.',
    code: `{
  "format": "quizora-quizx",
  "formatVersion": "1.0",
  "packageId": "a1b2c3d4-...",
  "title": "Biology — Cell Structure",
  "engineVersion": "2.0.0",
  "minimumViewerVersion": "1.0.0",
  "contentFile": "quiz.json",
  "checksum": "sha256-hex...",
  "questionCount": 12,
  "hasMedia": true
}`,
  },
  {
    path: 'quiz.json',
    desc: 'Canonical schema-validated quiz payload containing theme, gameplay settings, questions (9+1 types), and media references.',
    code: `{
  "title": "Biology — Cell Structure",
  "theme": "classroom",
  "questions": [
    {
      "type": "multiple_choice",
      "text": "Which organelle generates ATP?",
      "points": 1000,
      "timeLimitSeconds": 30
    }
  ]
}`,
  },
  {
    path: 'assets/',
    desc: 'Relative forward-slash media directories: assets/images/, assets/audio/, and assets/videos/. Executable/HTML payloads are strictly rejected.',
    code: `assets/
├── images/   # PNG, JPG, WebP, GIF
├── audio/    # MP3, WAV, OGG
└── videos/   # MP4, WebM`,
  },
];

export default function QuizxInspector() {
  const [selected, setSelected] = useState(0);
  const current = FILES[selected];

  return (
    <div className="q-window">
      <div className="q-window__bar">
        <div className="q-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <span className="q-window__title">example.quizx · Package Anatomy</span>
        <span className="q-window__badge">ZIP · v1.0</span>
      </div>
      <div className="q-window__body" style={{ padding: 'clamp(18px, 3vw, 28px)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 20 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {FILES.map((f, idx) => (
              <button
                key={f.path}
                type="button"
                onClick={() => setSelected(idx)}
                style={{
                  textAlign: 'left',
                  padding: '12px 14px',
                  borderRadius: 10,
                  border: `1px solid ${selected === idx ? '#7865F7' : 'rgba(166,174,195,0.16)'}`,
                  background: selected === idx ? 'rgba(120,101,247,0.18)' : '#10162B',
                  color: '#F4F5FA',
                  cursor: 'pointer',
                  transition: 'border-color 160ms ease, background-color 160ms ease',
                }}
              >
                <div className="t-mono" style={{ fontSize: '0.875rem', fontWeight: 600 }}>{f.path}</div>
              </button>
            ))}
            <p style={{ margin: '8px 0 0', fontSize: '0.875rem', color: '#A6AEC3', lineHeight: 1.55 }}>
              {current.desc}
            </p>
          </div>

          <AnimatePresence mode="wait">
            <motion.pre
              key={current.path}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18 }}
              className="t-mono"
              style={{
                margin: 0,
                padding: 16,
                borderRadius: 12,
                background: '#0B1020',
                border: '1px solid rgba(166,174,195,0.16)',
                color: '#F4F5FA',
                fontSize: '0.8125rem',
                lineHeight: 1.6,
                overflowX: 'auto',
              }}
            >
              <code>{current.code}</code>
            </motion.pre>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
