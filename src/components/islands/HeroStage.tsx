import { useState } from 'react';
import { motion } from 'motion/react';
import { withBase } from '../../utils/paths';
import './islands.css';

type FocusView = 'both' | 'studio' | 'viewer';

export default function HeroStage() {
  const [focus, setFocus] = useState<FocusView>('both');

  return (
    <div className="q-hero-showcase">
      <div className="q-hero-switcher" role="tablist" aria-label="Product preview focus">
        {[
          { id: 'both', label: 'Studio + Viewer' },
          { id: 'studio', label: 'Quizora Studio' },
          { id: 'viewer', label: 'Quizora Viewer' },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={focus === item.id}
            className="q-tab"
            onClick={() => setFocus(item.id as FocusView)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <motion.div
        className={`q-shot-stage q-shot-stage--${focus}`}
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
      >
        {focus !== 'viewer' && (
          <figure className="q-shot-frame">
            <figcaption className="q-shot-caption">
              <span className="q-shot-name">Quizora Studio</span>
              <span className="q-shot-meta">Create &amp; edit quizzes</span>
            </figcaption>
            <img
              src={withBase('screenshots/studio-editor.webp')}
              alt="Quizora Studio Quiz Editor showing question list, multiple-choice editor, and question inspector"
              width={1366}
              height={768}
              loading="eager"
              decoding="async"
              className="q-shot-img"
            />
          </figure>
        )}

        {focus !== 'studio' && (
          <figure className="q-shot-frame">
            <figcaption className="q-shot-caption">
              <span className="q-shot-name">Quizora Viewer</span>
              <span className="q-shot-meta">Present offline in class</span>
            </figcaption>
            <img
              src={withBase('screenshots/viewer-stage.webp')}
              alt="Quizora Viewer classroom presentation stage with live countdown timer and answer options"
              width={1366}
              height={768}
              loading="eager"
              decoding="async"
              className="q-shot-img"
            />
          </figure>
        )}
      </motion.div>
    </div>
  );
}
