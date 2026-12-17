import { useState } from 'react';
import { FAQ_ITEMS } from '../../data/quizora';
import './islands.css';

interface Props {
  limit?: number;
}

export default function FaqAccordion({ limit }: Props) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const items = limit ? FAQ_ITEMS.slice(0, limit) : FAQ_ITEMS;

  return (
    <div className="q-faq-list">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `faq-panel-${idx}`;
        const triggerId = `faq-trigger-${idx}`;
        return (
          <div key={item.question} className="q-faq-item">
            <button
              type="button"
              id={triggerId}
              aria-expanded={isOpen}
              aria-controls={panelId}
              className="q-faq-trigger"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
            >
              <span>{item.question}</span>
              <span
                aria-hidden="true"
                style={{
                  fontSize: '1.35rem',
                  fontWeight: 400,
                  color: isOpen ? '#FFFFFF' : '#AAB4C5',
                  transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)',
                  transition: 'transform 220ms cubic-bezier(0.32, 0.72, 0, 1), color 180ms ease',
                  flexShrink: 0,
                }}
              >
                +
              </span>
            </button>
            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              className={`q-faq-collapse ${isOpen ? 'is-open' : ''}`}
            >
              <div className="q-faq-collapse__inner">
                <div className="q-faq-panel">{item.answer}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
