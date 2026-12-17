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
              <span className="pill" style={{ width: 'fit-content' }}>
                {current.shortLabel} · {current.constraint}
              </span>
              <h3 className="t-h3">{current.name}</h3>
              <p className="t-body t-muted">{current.summary}</p>
              <p style={{ margin: 0, fontSize: '0.875rem', color: '#AAB4C5' }}>{current.sampleNote}</p>
            </div>

            <div
              style={{
                borderRadius: 12,
                border: '1px solid #263247',
                background: '#0D1424',
                padding: 20,
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
              }}
            >
              <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#AAB4C5', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Example Question
              </div>
              <div style={{ fontWeight: 600, fontSize: '1rem', color: '#FFFFFF' }}>
                {current.samplePrompt}
              </div>

              {current.id === 'multiple_choice' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {['.quizx', '.docx', '.pptx', '.csv'].map((o, i) => (
                    <div key={o} style={{ padding: '9px 12px', borderRadius: 8, background: i === 0 ? 'rgba(34,197,94,0.12)' : '#131C2E', border: `1px solid ${i === 0 ? '#22C55E' : '#263247'}`, fontSize: '0.875rem', fontWeight: 500 }}>
                      {o}
                    </div>
                  ))}
                </div>
              )}

              {current.id === 'true_false' && (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                  <div style={{ padding: '12px', borderRadius: 8, background: '#131C2E', border: '1px solid #263247', textAlign: 'center', fontWeight: 600 }}>True</div>
                  <div style={{ padding: '12px', borderRadius: 8, background: 'rgba(34,197,94,0.12)', border: '1px solid #22C55E', textAlign: 'center', fontWeight: 600 }}>False</div>
                </div>
              )}

              {current.id === 'multiple_select' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {[
                    ['Images (PNG, JPG, WebP, GIF)', true],
                    ['Audio clips (MP3, WAV, OGG)', true],
                    ['Video clips (MP4, WebM)', true],
                    ['Live internet streams', false],
                  ].map(([label, ok]) => (
                    <div key={String(label)} style={{ display: 'flex', justifyContent: 'space-between', padding: '9px 12px', borderRadius: 8, background: ok ? 'rgba(255,255,255,0.08)' : '#131C2E', border: `1px solid ${ok ? '#FFFFFF' : '#263247'}`, fontSize: '0.875rem' }}>
                      <span>{label}</span>
                      <span style={{ fontWeight: 700, color: ok ? '#22C55E' : '#AAB4C5' }}>{ok ? 'Included' : 'Not needed'}</span>
                    </div>
                  ))}
                </div>
              )}

              {(current.id === 'short_answer' || current.id === 'fill_in_the_blank') && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <div style={{ padding: '10px 14px', borderRadius: 8, background: '#131C2E', border: '1px solid #FFFFFF', fontFamily: 'var(--q-font-mono)', fontSize: '0.9rem', color: '#FFFFFF' }}>
                    {current.id === 'short_answer' ? 'Quizora Viewer' : '.quizx'}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: '#AAB4C5' }}>
                    Matches your accepted answers automatically.
                  </div>
                </div>
              )}

              {current.id === 'matching_pairs' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {[
                    ['Quizora Studio', 'Create & edit quizzes'],
                    ['Quizora Viewer', 'Present quizzes offline'],
                    ['.quizx file', 'Share & open anywhere'],
                  ].map(([l, r]) => (
                    <div key={l} style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', gap: 8, alignItems: 'center', fontSize: '0.8125rem' }}>
                      <span style={{ padding: '8px 10px', borderRadius: 8, background: '#131C2E', border: '1px solid #263247', fontWeight: 600 }}>{l}</span>
                      <span style={{ color: '#AAB4C5', fontWeight: 700 }}>→</span>
                      <span style={{ padding: '8px 10px', borderRadius: 8, background: 'rgba(255,255,255,0.08)', border: '1px solid #354560' }}>{r}</span>
                    </div>
                  ))}
                </div>
              )}

              {current.id === 'ordering' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {[
                    ['1', 'Create your quiz in Quizora Studio'],
                    ['2', 'Save it as a .quizx file'],
                    ['3', 'Open the file in Quizora Viewer'],
                    ['4', 'Present in class and review results'],
                  ].map(([pos, label]) => (
                    <div key={pos} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 12px', borderRadius: 8, background: '#131C2E', border: '1px solid #263247', fontSize: '0.875rem' }}>
                      <span className="t-mono" style={{ fontWeight: 700, color: '#FFFFFF' }}>#{pos}</span>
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
                    <div key={label} style={{ display: 'flex', justifyContent: 'space-between', padding: '9px 12px', borderRadius: 8, background: '#131C2E', border: '1px solid #263247', fontSize: '0.875rem' }}>
                      <span>{label}</span>
                      <span className="t-mono" style={{ fontWeight: 700, color: '#FFFFFF' }}>{pct}</span>
                    </div>
                  ))}
                </div>
              )}

              {current.id === 'open_ended' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <div style={{ padding: '12px', borderRadius: 8, background: '#131C2E', border: '1px solid #263247', fontSize: '0.875rem', color: '#FFFFFF', minHeight: 70 }}>
                    Mitochondria convert nutrients into usable energy (ATP) that powers cellular processes...
                  </div>
                  <div style={{ fontSize: '0.75rem', color: '#AAB4C5' }}>
                    Optional grading guide and character limit.
                  </div>
                </div>
              )}

              {current.id === 'image_question' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <div style={{ height: 90, borderRadius: 8, background: '#131C2E', color: '#AAB4C5', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8125rem', fontWeight: 600, border: '1px solid #263247' }}>
                    Attached Image Prompt
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, fontSize: '0.8125rem' }}>
                    <div style={{ padding: '8px 10px', borderRadius: 8, background: 'rgba(34,197,94,0.12)', border: '1px solid #22C55E', fontWeight: 600 }}>Chloroplast</div>
                    <div style={{ padding: '8px 10px', borderRadius: 8, background: '#131C2E', border: '1px solid #263247' }}>Nucleus</div>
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
