import { useState } from 'react';
import { QUESTION_TYPES } from '../../data/quizora';
import './islands.css';

export default function QuestionTypesExplorer() {
  const [activeId, setActiveId] = useState(QUESTION_TYPES[0].id);
  const current = QUESTION_TYPES.find((q) => q.id === activeId) ?? QUESTION_TYPES[0];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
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
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 28, alignItems: 'center' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <span className="pill pill--light" style={{ width: 'fit-content' }}>
              {current.shortLabel} · {current.constraint}
            </span>
            <h3 className="t-h3" style={{ color: '#0F172A' }}>{current.name}</h3>
            <p className="t-body" style={{ color: '#475569' }}>{current.summary}</p>
            <p style={{ margin: 0, fontSize: '0.875rem', color: '#64748B' }}>{current.sampleNote}</p>
          </div>

          <div
            style={{
              borderRadius: 16,
              border: '1px solid #E2E8F0',
              background: '#F8FAFC',
              padding: 20,
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
            }}
          >
            <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#1D4ED8', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              Illustrative Example
            </div>
            <div style={{ fontWeight: 600, fontSize: '1rem', color: '#0F172A' }}>
              {current.samplePrompt}
            </div>

            {current.id === 'multiple_choice' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {['.quizx', '.docx', '.pptx', '.csv'].map((o, i) => (
                  <div key={o} style={{ padding: '9px 12px', borderRadius: 10, background: i === 0 ? 'rgba(22,163,74,0.1)' : '#FFFFFF', border: `1px solid ${i === 0 ? '#16A34A' : '#E2E8F0'}`, fontSize: '0.875rem', fontWeight: 500 }}>
                    {o}
                  </div>
                ))}
              </div>
            )}

            {current.id === 'true_false' && (
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <div style={{ padding: '12px', borderRadius: 10, background: '#FFFFFF', border: '1px solid #E2E8F0', textAlign: 'center', fontWeight: 600 }}>True</div>
                <div style={{ padding: '12px', borderRadius: 10, background: 'rgba(22,163,74,0.1)', border: '1px solid #16A34A', textAlign: 'center', fontWeight: 600 }}>False</div>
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
                  <div key={String(label)} style={{ display: 'flex', justifyContent: 'space-between', padding: '9px 12px', borderRadius: 10, background: ok ? 'rgba(36,89,214,0.08)' : '#FFFFFF', border: `1px solid ${ok ? '#2459D6' : '#E2E8F0'}`, fontSize: '0.875rem' }}>
                    <span>{label}</span>
                    <span style={{ fontWeight: 700, color: ok ? '#1D4ED8' : '#64748B' }}>{ok ? 'Allowed' : 'Rejected'}</span>
                  </div>
                ))}
              </div>
            )}

            {(current.id === 'short_answer' || current.id === 'fill_in_the_blank') && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <div style={{ padding: '10px 14px', borderRadius: 10, background: '#FFFFFF', border: '1.5px solid #2459D6', fontFamily: 'var(--q-font-mono)', fontSize: '0.9rem' }}>
                  SQLite
                </div>
                <div style={{ fontSize: '0.75rem', color: '#475569' }}>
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
                    <span style={{ padding: '8px 10px', borderRadius: 8, background: '#FFFFFF', border: '1px solid #E2E8F0', fontWeight: 600 }}>{l}</span>
                    <span style={{ color: '#2459D6', fontWeight: 700 }}>→</span>
                    <span style={{ padding: '8px 10px', borderRadius: 8, background: 'rgba(36,89,214,0.08)', border: '1px solid rgba(36,89,214,0.25)' }}>{r}</span>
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
                  <div key={pos} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 12px', borderRadius: 9, background: '#FFFFFF', border: '1px solid #E2E8F0', fontSize: '0.875rem' }}>
                    <span className="t-mono" style={{ fontWeight: 700, color: '#1D4ED8' }}>#{pos}</span>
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
                  <div key={label} style={{ display: 'flex', justifyContent: 'space-between', padding: '9px 12px', borderRadius: 10, background: '#FFFFFF', border: '1px solid #E2E8F0', fontSize: '0.875rem' }}>
                    <span>{label}</span>
                    <span className="t-mono" style={{ fontWeight: 700, color: '#1D4ED8' }}>{pct}</span>
                  </div>
                ))}
              </div>
            )}

            {current.id === 'open_ended' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <div style={{ padding: '12px', borderRadius: 10, background: '#FFFFFF', border: '1px solid #CBD5E1', fontSize: '0.875rem', color: '#334155', minHeight: 70 }}>
                  Local SQLite storage prevents session loss when classroom internet drops...
                </div>
                <div style={{ fontSize: '0.75rem', color: '#475569' }}>
                  Optional grading rubric &amp; character limit (maxLength)
                </div>
              </div>
            )}

            {current.id === 'image_question' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={{ height: 96, borderRadius: 10, background: 'linear-gradient(135deg, #0F172A, #1E3A8A)', color: '#F8FAFC', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8125rem', fontWeight: 600 }}>
                  Embedded Image Asset (assets/images/diagram.png)
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, fontSize: '0.8125rem' }}>
                  <div style={{ padding: '8px 10px', borderRadius: 8, background: 'rgba(22,163,74,0.1)', border: '1px solid #16A34A', fontWeight: 600 }}>Quiz Editor</div>
                  <div style={{ padding: '8px 10px', borderRadius: 8, background: '#FFFFFF', border: '1px solid #E2E8F0' }}>Session History</div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
