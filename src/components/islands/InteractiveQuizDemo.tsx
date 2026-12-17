import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { withBase } from '../../utils/paths';
import './islands.css';

interface DemoQuestion {
  id: string;
  typeLabel: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const DEMO_QUESTIONS: DemoQuestion[] = [
  {
    id: 'q1',
    typeLabel: 'Multiple Choice',
    prompt: 'How do quizzes created in Quizora Studio open in Quizora Viewer?',
    options: [
      'As a portable .quizx quiz file',
      'Through a paid cloud account',
      'Only with live classroom Wi-Fi',
      'By converting to a PDF',
    ],
    correctIndex: 0,
    explanation: 'Quizora Studio saves your quiz and media into a single .quizx file that opens directly in Quizora Viewer.',
  },
  {
    id: 'q2',
    typeLabel: 'True / False',
    prompt: 'Quizora Viewer needs an internet connection to present a quiz in class.',
    options: ['True', 'False'],
    correctIndex: 1,
    explanation: 'False. Quizora Viewer works completely offline on Windows—no Wi-Fi or account required.',
  },
  {
    id: 'q3',
    typeLabel: 'Multiple Choice',
    prompt: 'What can you include inside a Quizora quiz?',
    options: [
      'Only plain text questions',
      'Questions, images, audio, and video',
      'Only True/False questions',
      'External web links only',
    ],
    correctIndex: 1,
    explanation: 'You can attach images, audio clips, and videos right inside your quiz so they stay available offline.',
  },
  {
    id: 'q4',
    typeLabel: 'Multiple Choice',
    prompt: 'How many core question types are available in Quizora 2.0?',
    options: ['3 types', '4 types', '9 core types', '15 types'],
    correctIndex: 2,
    explanation: 'Quizora 2.0 includes 9 core question types—from Multiple Choice and Ordering to Polls and Open-ended.',
  },
];

export default function InteractiveQuizDemo() {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const q = DEMO_QUESTIONS[index];
  const progress = ((index + (finished ? 1 : 0)) / DEMO_QUESTIONS.length) * 100;

  const handleSelect = (optIdx: number) => {
    if (submitted) return;
    setSelected(optIdx);
    setSubmitted(true);
    if (optIdx === q.correctIndex) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (index + 1 < DEMO_QUESTIONS.length) {
      setIndex((i) => i + 1);
      setSelected(null);
      setSubmitted(false);
    } else {
      setFinished(true);
    }
  };

  const handleRestart = () => {
    setIndex(0);
    setSelected(null);
    setSubmitted(false);
    setScore(0);
    setFinished(false);
  };

  return (
    <div className="q-quiz-card" aria-live="polite">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, gap: 12, flexWrap: 'wrap' }}>
        <span className="pill">
          {finished ? 'Quiz Complete' : `Question ${index + 1} of ${DEMO_QUESTIONS.length} · ${q.typeLabel}`}
        </span>
        <motion.span
          key={score}
          initial={{ scale: 1.14 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.25 }}
          className="t-mono"
          style={{ fontSize: '0.9rem', fontWeight: 700, color: '#FFFFFF' }}
        >
          Score: {score}/{DEMO_QUESTIONS.length}
        </motion.span>
      </div>

      <div
        role="progressbar"
        aria-valuenow={Math.round(progress)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Quiz progress"
        style={{ height: 6, borderRadius: 999, background: '#263247', overflow: 'hidden', marginBottom: 24 }}
      >
        <div
          style={{
            height: '100%',
            width: `${progress}%`,
            background: '#FFFFFF',
            borderRadius: 999,
            transition: 'width 320ms cubic-bezier(0.32, 0.72, 0, 1)',
          }}
        />
      </div>

      <AnimatePresence mode="wait">
        {!finished ? (
          <motion.div
            key={q.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.32, 0.72, 0, 1] }}
            style={{ display: 'flex', flexDirection: 'column', gap: 18 }}
          >
            <h3 className="t-h3" style={{ fontSize: 'clamp(1.15rem, 2vw, 1.4rem)' }}>
              {q.prompt}
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {q.options.map((opt, idx) => {
                const isCorrect = idx === q.correctIndex;
                const isPicked = idx === selected;
                let stateClass = '';
                if (submitted) {
                  if (isCorrect) stateClass = 'is-correct';
                  else if (isPicked) stateClass = 'is-wrong';
                } else if (isPicked) {
                  stateClass = 'is-picked';
                }

                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={submitted}
                    onClick={() => handleSelect(idx)}
                    className={`q-quiz-opt ${stateClass}`}
                  >
                    <span>{opt}</span>
                    {submitted && isCorrect && (
                      <span style={{ fontSize: '0.8125rem', fontWeight: 700, color: '#22C55E' }}>Correct</span>
                    )}
                    {submitted && isPicked && !isCorrect && (
                      <span style={{ fontSize: '0.8125rem', fontWeight: 700, color: '#F87171' }}>Incorrect</span>
                    )}
                  </button>
                );
              })}
            </div>

            {submitted && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                style={{
                  padding: '14px 16px',
                  borderRadius: 10,
                  background: '#0D1424',
                  border: `1px solid ${selected === q.correctIndex ? 'rgba(34, 197, 94, 0.4)' : '#263247'}`,
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 14,
                }}
              >
                <p style={{ margin: 0, fontSize: '0.9375rem', color: '#AAB4C5', maxWidth: '58ch' }}>
                  {q.explanation}
                </p>
                <button type="button" onClick={handleNext} className="btn btn--primary">
                  {index + 1 < DEMO_QUESTIONS.length ? 'Next Question' : 'See Results'}
                </button>
              </motion.div>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="results"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, ease: [0.32, 0.72, 0, 1] }}
            style={{ display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'flex-start' }}
          >
            <h3 className="t-h2">
              You scored {score} out of {DEMO_QUESTIONS.length}.
            </h3>
            <p className="t-body t-muted">
              {score === DEMO_QUESTIONS.length
                ? 'Great job. That is the exact flow Quizora brings to your classroom—from creating a quiz to presenting it offline.'
                : 'Every question includes instant feedback and explanations—just like presenting in Quizora Viewer.'}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 4 }}>
              <button type="button" onClick={handleRestart} className="btn btn--primary">
                Try Again
              </button>
              <a href={withBase('viewer')} className="btn btn--secondary-dark">
                Explore Quizora Viewer
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
