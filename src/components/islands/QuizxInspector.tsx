import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import './islands.css';

const STEPS = [
  {
    step: 'Create in Studio',
    desc: 'Write your questions, choose a theme, and attach any images, audio, or video clips.',
    preview: [
      'Quiz: Biology — Cell Structure',
      'Questions: 12 ready',
      'Media: 4 images attached',
    ],
  },
  {
    step: 'Save as .quizx',
    desc: 'Save everything into a single .quizx file on your computer—nothing is left behind.',
    preview: [
      'File: biology-cell-unit.quizx',
      'Includes: Questions, theme, and media',
      'Ready to copy to USB or email',
    ],
  },
  {
    step: 'Open in Viewer',
    desc: 'Double-click the .quizx file on any Windows classroom PC to present offline.',
    preview: [
      'Opens directly in Quizora Viewer',
      'Works with zero internet connection',
      'Fullscreen (F11) classroom ready',
    ],
  },
];

export default function QuizxInspector() {
  const [selected, setSelected] = useState(0);
  const current = STEPS[selected];

  return (
    <div className="q-window">
      <div className="q-window__bar">
        <div className="q-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <span className="q-window__title">biology-cell-unit.quizx</span>
        <span className="q-window__badge">Quiz File</span>
      </div>
      <div className="q-window__body" style={{ padding: 'clamp(18px, 3vw, 28px)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 20 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {STEPS.map((f, idx) => (
              <button
                key={f.step}
                type="button"
                onClick={() => setSelected(idx)}
                style={{
                  textAlign: 'left',
                  padding: '12px 14px',
                  borderRadius: 9,
                  border: `1px solid ${selected === idx ? '#FFFFFF' : '#263247'}`,
                  background: selected === idx ? '#19243B' : '#0D1424',
                  color: '#FFFFFF',
                  cursor: 'pointer',
                  transition: 'border-color 160ms ease, background-color 160ms ease',
                }}
              >
                <div style={{ fontSize: '0.9rem', fontWeight: 600 }}>{f.step}</div>
              </button>
            ))}
            <p style={{ margin: '8px 0 0', fontSize: '0.9rem', color: '#AAB4C5', lineHeight: 1.55 }}>
              {current.desc}
            </p>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.step}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18 }}
              style={{
                padding: 18,
                borderRadius: 10,
                background: '#0D1424',
                border: '1px solid #263247',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                gap: 10,
              }}
            >
              {current.preview.map((line) => (
                <div
                  key={line}
                  style={{
                    padding: '10px 14px',
                    borderRadius: 8,
                    background: '#131C2E',
                    border: '1px solid #263247',
                    fontSize: '0.9rem',
                    color: '#FFFFFF',
                  }}
                >
                  {line}
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
