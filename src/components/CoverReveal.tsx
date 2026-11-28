import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Volume2, VolumeX } from 'lucide-react';
import { weddingConfig } from '../data/weddingConfig';
import { music } from '../utils/musicPlayer';

interface CoverRevealProps {
  /** Called synchronously inside the user's gesture, so audio is allowed to start */
  onUnlock: (withAudio: boolean) => void;
  /** Called once the exit animation has finished */
  onDone: () => void;
}

const KNOB_SIZE = 52;
const KNOB_INSET = 5;
const UNLOCK_RATIO = 0.7;
const EXIT_MS = 650;

export const CoverReveal: React.FC<CoverRevealProps> = ({ onUnlock, onDone }) => {
  const [withAudio, setWithAudio] = useState(true);
  const [offset, setOffset] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [leaving, setLeaving] = useState(false);

  const trackRef = useRef<HTMLDivElement | null>(null);
  const startXRef = useRef<number | null>(null);
  const draggedRef = useRef(false);
  const armedRef = useRef(false);

  useEffect(() => {
    music.preload();
  }, []);

  const maxSlide = () =>
    trackRef.current ? trackRef.current.clientWidth - KNOB_SIZE - KNOB_INSET * 2 : 0;

  const unlock = () => {
    if (leaving) return;
    setLeaving(true);
    setOffset(maxSlide());
    onUnlock(withAudio);
    window.setTimeout(onDone, EXIT_MS);
  };

  const handleKnobDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (leaving) return;
    startXRef.current = e.clientX;
    draggedRef.current = false;
    armedRef.current = false;
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleKnobMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (startXRef.current === null) return;
    const max = maxSlide();
    // RTL: the knob starts on the right and travels left
    const travelled = Math.min(max, Math.max(0, startXRef.current - e.clientX));
    if (travelled > 4) draggedRef.current = true;
    armedRef.current = travelled >= max * UNLOCK_RATIO;
    setOffset(travelled);
  };

  // Unlock on release (a real user gesture), so browsers allow the music to start
  const handleKnobUp = () => {
    if (startXRef.current === null) return;
    startXRef.current = null;
    setDragging(false);
    if (armedRef.current) unlock();
    else setOffset(0);
  };

  const handleTrackClick = () => {
    if (draggedRef.current) {
      draggedRef.current = false;
      return;
    }
    unlock();
  };

  const max = maxSlide();
  const labelOpacity = max > 0 ? Math.max(0, 1 - offset / (max * 0.6)) : 1;

  return (
    <div
      className={`pass-overlay ${leaving ? 'is-leaving' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="بوابة الدخول إلى الدعوة"
    >
      <div
        className="pass-bg-photo"
        style={{ backgroundImage: `url(${weddingConfig.photos.names})` }}
        aria-hidden="true"
      />
      <div className="pass-bg-vignette" aria-hidden="true" />

      <div className="pass-content">
        <span className="pass-kicker font-latin">{weddingConfig.dateDisplay.numeric}</span>
        <p className="pass-label">دعوة زفاف</p>

        <h1 className="pass-couple">
          {weddingConfig.groomName}
          <span className="pass-amp"> &amp; </span>
          {weddingConfig.brideName}
        </h1>

        <p className="pass-venue">
          {weddingConfig.venue.name} — {weddingConfig.venue.street}
        </p>

        <div
          ref={trackRef}
          className="slide-track"
          role="button"
          tabIndex={0}
          aria-label="اسحب أو اضغط لفتح الدعوة"
          onClick={handleTrackClick}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              unlock();
            }
          }}
        >
          <span className="slide-track-label" style={{ opacity: labelOpacity }}>
            اسحب لفتح الدعوة
          </span>

          <div
            className="slide-knob"
            style={{
              transform: `translateX(-${offset}px)`,
              transition: dragging ? 'none' : 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
            }}
            onPointerDown={handleKnobDown}
            onPointerMove={handleKnobMove}
            onPointerUp={handleKnobUp}
            onPointerCancel={handleKnobUp}
          >
            <ArrowLeft size={20} aria-hidden="true" />
          </div>
        </div>

        <button
          type="button"
          className="pass-audio-pref"
          onClick={() => setWithAudio((prev) => !prev)}
          aria-pressed={withAudio}
        >
          {withAudio ? <Volume2 size={14} aria-hidden="true" /> : <VolumeX size={14} aria-hidden="true" />}
          <span>{withAudio ? 'الدخول مع الموسيقى' : 'الدخول بدون صوت'}</span>
        </button>
      </div>
    </div>
  );
};
