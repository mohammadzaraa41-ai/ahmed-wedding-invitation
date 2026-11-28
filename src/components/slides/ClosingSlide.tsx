import React from 'react';
import { RotateCcw, Share2 } from 'lucide-react';
import { weddingConfig } from '../../data/weddingConfig';
import { shareInvitation } from '../../utils/share';

interface ClosingSlideProps {
  onReplay: () => void;
}

export const ClosingSlide: React.FC<ClosingSlideProps> = ({ onReplay }) => (
  <div className="slide slide-closing">
    <svg className="closing-rings" viewBox="0 0 96 56" aria-hidden="true">
      <circle cx="36" cy="28" r="20" pathLength={1} className="sa sa-draw" style={{ animationDelay: '0.3s' }} />
      <circle cx="60" cy="28" r="20" pathLength={1} className="sa sa-draw" style={{ animationDelay: '0.75s' }} />
    </svg>

    <span className="closing-mono font-heading sa sa-focus" style={{ animationDelay: '1.2s' }}>
      {weddingConfig.coupleTitle}
    </span>

    <p className="closing-blessing font-heading sa sa-rise" style={{ animationDelay: '1.6s' }}>
      {weddingConfig.closingBlessing}
    </p>

    <p className="closing-meta sa sa-rise" style={{ animationDelay: '1.9s' }}>
      <span className="font-latin">{weddingConfig.dateDisplay.numeric}</span>
      <span className="date-dot" aria-hidden="true" />
      {weddingConfig.venue.name}
    </p>

    <div className="closing-actions sa sa-rise" style={{ animationDelay: '2.3s' }}>
      <button type="button" className="pill-btn pill-ink" onClick={() => void shareInvitation()}>
        <Share2 size={16} aria-hidden="true" />
        <span>مشاركة الدعوة</span>
      </button>
      <button type="button" className="pill-btn pill-outline-ink" onClick={onReplay}>
        <RotateCcw size={16} aria-hidden="true" />
        <span>إعادة المشاهدة</span>
      </button>
    </div>
  </div>
);
