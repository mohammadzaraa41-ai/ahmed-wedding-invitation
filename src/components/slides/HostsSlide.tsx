import React from 'react';
import { weddingConfig } from '../../data/weddingConfig';

const WORD_START = 0.9;
const WORD_STEP = 0.17;

export const HostsSlide: React.FC = () => {
  const { opener, lead, hosts, action } = weddingConfig.invitation;

  const lines = [
    { text: lead, tone: 'soft' },
    { text: hosts[0], tone: 'strong' },
    { text: `و${hosts[1]}`, tone: 'strong' },
    { text: action, tone: 'soft' },
  ];

  let wordIndex = 0;

  return (
    <div className="slide slide-hosts">
      <span className="hosts-opener sa sa-rise" style={{ animationDelay: '0.5s' }}>
        {opener}
      </span>

      <div className="hosts-lines">
        {lines.map((line, li) => (
          <p key={li} className={`hosts-line is-${line.tone}`}>
            {line.text.split(' ').map((word, wi) => {
              const delay = WORD_START + wordIndex * WORD_STEP;
              wordIndex += 1;
              return (
                <span
                  key={wi}
                  className="word sa sa-word"
                  style={{ animationDelay: `${delay}s` }}
                >
                  {word}
                </span>
              );
            })}
          </p>
        ))}
      </div>
    </div>
  );
};
