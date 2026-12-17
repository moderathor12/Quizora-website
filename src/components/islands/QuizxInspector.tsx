import React, { useState } from 'react';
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
  "engineVersion": "1.0.0",
  "minimumViewerVersion": "1.0.0",
  "contentFile": "quiz.json",
  "checksum": "sha256-hex...",
  "questionCount": 12,
  "hasMedia": true
}`,
  },
  {
    path: 'quiz.json',
    desc: 'Canonical Zod-validated quiz payload containing theme, gameplay settings, questions (6 types), and media references.',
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
├── images/   # PNG, JPEG, WebP
├── audio/    # Local audio prompts
└── videos/   # Bundled video clips`,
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
                  border: `1px solid ${selected === idx ? '#3B82F6' : 'rgba(148,163,184,0.18)'}`,
                  background: selected === idx ? 'rgba(59,130,246,0.16)' : 'rgba(255,255,255,0.03)',
                  color: '#F8FAFC',
                  cursor: 'pointer',
                }}
              >
                <div className="t-mono" style={{ fontSize: '0.875rem', fontWeight: 600 }}>{f.path}</div>
              </button>
            ))}
            <p style={{ margin: '8px 0 0', fontSize: '0.875rem', color: '#94A3B8', lineHeight: 1.55 }}>
              {current.desc}
            </p>
          </div>

          <pre
            className="t-mono"
            style={{
              margin: 0,
              padding: 16,
              borderRadius: 12,
              background: '#090D16',
              border: '1px solid rgba(148,163,184,0.16)',
              color: '#E2E8F0',
              fontSize: '0.8125rem',
              lineHeight: 1.6,
              overflowX: 'auto',
            }}
          >
            <code>{current.code}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}
