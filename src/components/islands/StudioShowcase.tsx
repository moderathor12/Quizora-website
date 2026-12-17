import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { withBase } from '../../utils/paths';
import './islands.css';

type StudioTab = 'editor' | 'dashboard' | 'library';

const STUDIO_VIEWS: {
  id: StudioTab;
  label: string;
  headline: string;
  desc: string;
  img: string;
  alt: string;
}[] = [
  {
    id: 'editor',
    label: 'Quiz Editor',
    headline: 'Build questions with an instant preview.',
    desc: 'Edit prompts, set timers and points, add explanations for students, and preview your quiz before saving it as a .quizx file.',
    img: 'screenshots/studio-editor.webp',
    alt: 'Quizora Studio Quiz Editor with question list, answer options, and question inspector',
  },
  {
    id: 'dashboard',
    label: 'Dashboard',
    headline: 'Pick up right where you left off.',
    desc: 'Start a new quiz in seconds, open a recent draft, or import an existing .quizx quiz file—no sign-in required.',
    img: 'screenshots/studio-dashboard.webp',
    alt: 'Quizora Studio Dashboard showing recent quizzes and quick-create input',
  },
  {
    id: 'library',
    label: 'Quiz Library',
    headline: 'Keep every lesson organized.',
    desc: 'Search your quizzes by title, filter drafts or ready lessons, and open any quiz to edit or export.',
    img: 'screenshots/studio-library.webp',
    alt: 'Quizora Studio Quiz Library displaying organized classroom quizzes',
  },
];

export default function StudioShowcase() {
  const [active, setActive] = useState<StudioTab>('editor');
  const current = STUDIO_VIEWS.find((t) => t.id === active) ?? STUDIO_VIEWS[0];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div role="tablist" aria-label="Quizora Studio Views" className="q-tabs">
        {STUDIO_VIEWS.map((tab) => (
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
        <div className="q-window__body" style={{ padding: 'clamp(18px, 3vw, 28px)' }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: [0.32, 0.72, 0, 1] }}
              className="q-showcase-split"
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <h3 className="t-h3">{current.headline}</h3>
                <p className="t-body t-muted">{current.desc}</p>
              </div>

              <div className="q-shot-embed">
                <img
                  src={withBase(current.img)}
                  alt={current.alt}
                  width={1366}
                  height={768}
                  loading="lazy"
                  decoding="async"
                  className="q-shot-img"
                />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
