import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { QUESTION_TYPES } from '../../data/quizora';
import './islands.css';

export default function QuestionTypesExplorer() {
  const [activeId, setActiveId] = useState(QUESTION_TYPES[0].id);
  const current = QUESTION_TYPES.find((q) => q.id === activeId) ?? QUESTION_TYPES[0];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div role="tablist" aria-label="Supported Question Types" className="q-tabs">
        {QUESTION_TYPES.map((qt) => (
          <button
            key={qt.id}
            type="button"
            role="tab"
            aria-selected={activeId === qt.id}
            className="q-tab"
            onClick={() => setActiveId(qt.id)}
          >
            {qt.name}
          </button>
        ))}
      </div>

      <div className="q-quiz-card">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.32, 0.72, 0, 1] }}
            style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 28, alignItems: 'center' }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <span className="pill pill--cyan" style={{ width: 'fit-content' }}>
                {current.shortLabel} · {current.constraint}
              </span>
              <h3 className="t-h3">{current.name}</h3>
              <p className="t-body t-muted">{current.summary}</p>
              <p style={{ margin: 0, fontSize: '0.875rem', color: '#A6AEC3' }}>{current.sampleNote}</p>
            </div>

            <div
              style={{
                borderRadius: 14,
                border: '1px solid rgba(166, 174, 195, 0.16)',
                background: '#10162B',
                padding: 20,
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
              }}
            >
              <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#35C9D8', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Illustrative Example
              </div>
              <div style={{ fontWeight: 600, fontSize: '1rem', color: '#F4F5FA' }}>
                {current.samplePrompt}
              </div>

              {current.id === 'multiple_choice' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {['.quizx', '.docx', '.pptx', '.csv'].map((o, i) => (
                    <div key={o} style={{ padding: '9px 12px', borderRadius: 10, background: i === 0 ? 'rgba(34,197,94,0.14)' : '#171F38', border: `1px solid ${i === 0 ? '#22C55E' : 'rgba(166,174,195,0.16)'}`, fontSize: '0.875rem', fontWeight: 500 }}>
                      {o}
                    </div>
                  ))}
                </div>
              )}

              {current.id === 'true_false' && (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                  <div style={{ padding: '12px', borderRadius: 10, background: '#171F38', border: '1px solid rgba(166,174,195,0.16)', textAlign: 'center', fontWeight: 600 }}>True</div>
                  <div style={{ padding: '12px', borderRadius: 10, background: 'rgba(34,197,94,0.14)', border: '1px solid #22C55E', textAlign: 'center', fontWeight: 600 }}>False</div>
                </div>
              )}

              {current.id === 'multiple_select' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {[
                    ['PNG / JPG / WebP / GIF', true],
                    ['MP3 / WAV / OGG', true],
                    ['MP4 / WebM', true],
                    ['Executable scripts (.exe)', false],
                  ].map(([label, ok]) => (
                    <div key={String(label)} style={{ display: 'flex', justifyContent: 'space-between', padding: '9px 12px', borderRadius: 10, background: ok ? 'rgba(120,101,247,0.14)' : '#171F38', border: `1px solid ${ok ? '#7865F7' : 'rgba(166,174,195,0.16)'}`, fontSize: '0.875rem' }}>
                      <span>{label}</span>
                      <span style={{ fontWeight: 700, color: ok ? '#35C9D8' : '#A6AEC3' }}>{ok ? 'Allowed' : 'Rejected'}</span>
                    </div>
                  ))}
                </div>
              )}

              {(current.id === 'short_answer' || current.id === 'fill_in_the_blank') && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <div style={{ padding: '10px 14px', borderRadius: 10, background: '#171F38', border: '1.5px solid #7865F7', fontFamily: 'var(--q-font-mono)', fontSize: '0.9rem', color: '#35C9D8' }}>
                    SQLite
                  </div>
                  <div style={{ fontSize: '0.75rem', color: '#A6AEC3' }}>
                    Accepted: <code>sqlite</code>, <code>SQLite</code> (case-insensitive, whitespace normalized)
                  </div>
                </div>
              )}

              {current.id === 'matching_pairs' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {[
                    ['Quizora Studio', 'Create & Export .quizx'],
                    ['Quizora Viewer', 'Present Offline on Windows'],
                    ['manifest.json', 'Metadata & SHA-256 Checksum'],
                  ].map(([l, r]) => (
                    <div key={l} style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', gap: 8, alignItems: 'center', fontSize: '0.8125rem' }}>
                      <span style={{ padding: '8px 10px', borderRadius: 8, background: '#171F38', border: '1px solid rgba(166,174,195,0.16)', fontWeight: 600 }}>{l}</span>
                      <span style={{ color: '#35C9D8', fontWeight: 700 }}>→</span>
                      <span style={{ padding: '8px 10px', borderRadius: 8, background: 'rgba(120,101,247,0.14)', border: '1px solid rgba(120,101,247,0.32)' }}>{r}</span>
                    </div>
                  ))}
                </div>
              )}

              {current.id === 'ordering' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {[
                    ['1', 'Author quiz in Quizora Studio'],
                    ['2', 'Export verified .quizx package'],
                    ['3', 'Open offline in Quizora Viewer'],
                    ['4', 'Present & save results to SQLite'],
                  ].map(([pos, label]) => (
                    <div key={pos} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 12px', borderRadius: 9, background: '#171F38', border: '1px solid rgba(166,174,195,0.16)', fontSize: '0.875rem' }}>
                      <span className="t-mono" style={{ fontWeight: 700, color: '#FFB86B' }}>#{pos}</span>
                      <span>{label}</span>
                    </div>
                  ))}
                </div>
              )}

              {current.id === 'poll' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {[
                    ['Cell Biology Review', '48%'],
                    ['Genetics & Inheritance', '35%'],
                    ['Ecology Practice', '17%'],
                  ].map(([label, pct]) => (
                    <div key={label} style={{ display: 'flex', justifyContent: 'space-between', padding: '9px 12px', borderRadius: 10, background: '#171F38', border: '1px solid rgba(166,174,195,0.16)', fontSize: '0.875rem' }}>
                      <span>{label}</span>
                      <span className="t-mono" style={{ fontWeight: 700, color: '#35C9D8' }}>{pct}</span>
                    </div>
                  ))}
                </div>
              )}

              {current.id === 'open_ended' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <div style={{ padding: '12px', borderRadius: 10, background: '#171F38', border: '1px solid rgba(166,174,195,0.2)', fontSize: '0.875rem', color: '#F4F5FA', minHeight: 70 }}>
                    Local SQLite storage prevents session loss when classroom internet drops...
                  </div>
                  <div style={{ fontSize: '0.75rem', color: '#A6AEC3' }}>
                    Optional grading rubric &amp; character limit (maxLength)
                  </div>
                </div>
              )}

              {current.id === 'image_question' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <div style={{ height: 96, borderRadius: 10, background: 'linear-gradient(135deg, #171F38, #5F4CE0)', color: '#F4F5FA', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8125rem', fontWeight: 600, border: '1px solid rgba(120,101,247,0.35)' }}>
                    Embedded Image Asset (assets/images/diagram.png)
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, fontSize: '0.8125rem' }}>
                    <div style={{ padding: '8px 10px', borderRadius: 8, background: 'rgba(34,197,94,0.14)', border: '1px solid #22C55E', fontWeight: 600 }}>Quiz Editor</div>
                    <div style={{ padding: '8px 10px', borderRadius: 8, background: '#171F38', border: '1px solid rgba(166,174,195,0.16)' }}>Session History</div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
