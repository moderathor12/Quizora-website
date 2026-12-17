import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { withBase } from '../../utils/paths';
import './islands.css';

type ViewerTab = 'stage' | 'welcome' | 'results' | 'leaderboard';

const VIEWER_VIEWS: {
  id: ViewerTab;
  label: string;
  headline: string;
  desc: string;
  img: string;
  alt: string;
}[] = [
  {
    id: 'stage',
    label: 'Classroom Stage',
    headline: 'Designed for projectors and large displays.',
    desc: 'Run questions fullscreen (F11) with a clear countdown timer, clean answer options, and instant answer reveal—even without Wi-Fi.',
    img: 'screenshots/viewer-stage.webp',
    alt: 'Quizora Viewer classroom presentation stage with timer and four answer options',
  },
  {
    id: 'welcome',
    label: 'Open .quizx',
    headline: 'Open any .quizx quiz file in seconds.',
    desc: 'Double-click a saved .quizx file or pick from recent quizzes to start a classroom session immediately.',
    img: 'screenshots/viewer-welcome.webp',
    alt: 'Quizora Viewer welcome screen for opening .quizx quiz files offline',
  },
  {
    id: 'results',
    label: 'Results',
    headline: 'Clear results after every session.',
    desc: 'Review accuracy, total points, and question-by-question outcomes right on your computer.',
    img: 'screenshots/viewer-results.webp',
    alt: 'Quizora Viewer results summary screen showing accuracy and total score',
  },
  {
    id: 'leaderboard',
    label: 'Leaderboard',
    headline: 'Celebrate classroom participation.',
    desc: 'Share ranked standings at the end of a quiz and restart for another round with one click.',
    img: 'screenshots/viewer-leaderboard.webp',
    alt: 'Quizora Viewer leaderboard screen showing ranked scores',
  },
];

export default function ViewerShowcase() {
  const [active, setActive] = useState<ViewerTab>('stage');
  const current = VIEWER_VIEWS.find((t) => t.id === active) ?? VIEWER_VIEWS[0];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div role="tablist" aria-label="Quizora Viewer Screens" className="q-tabs">
        {VIEWER_VIEWS.map((tab) => (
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
