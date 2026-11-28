import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, Volume2, VolumeX } from 'lucide-react';

export interface SlideContext {
  replay: () => void;
}

export interface StorySlide {
  id: string;
  label: string;
  /** Auto-advance time in milliseconds */
  duration: number;
  /** Controls the colour of the progress bars and toolbar */
  tone: 'dark' | 'light';
  /** Blurred image shown behind the phone frame on desktop */
  backdrop: string;
  render: (ctx: SlideContext) => React.ReactNode;
}

interface StoryPlayerProps {
  slides: StorySlide[];
  preloadImages: string[];
  monogram: string;
  dateLabel: string;
  audioPlaying: boolean;
  onToggleAudio: () => void;
}

interface PressState {
  x: number;
  timer: number;
  long: boolean;
}

const LONG_PRESS_MS = 220;
const SWIPE_PX = 50;

function isInteractive(target: EventTarget | null): boolean {
  return target instanceof Element && target.closest('button, a') !== null;
}

export const StoryPlayer: React.FC<StoryPlayerProps> = ({
  slides,
  preloadImages,
  monogram,
  dateLabel,
  audioPlaying,
  onToggleAudio,
}) => {
  const [index, setIndex] = useState(0);
  const [cycle, setCycle] = useState(0);
  const [paused, setPaused] = useState(false);
  const [holding, setHolding] = useState(false);
  const [pageHidden, setPageHidden] = useState(false);
  const pressRef = useRef<PressState | null>(null);

  const total = slides.length;
  const slide = slides[index];
  const isFirst = index === 0;
  const isLast = index === total - 1;
  const isStopped = paused || holding || pageHidden;

  const next = useCallback(() => {
    if (index < total - 1) setIndex(index + 1);
  }, [index, total]);

  const prev = useCallback(() => {
    if (index === 0) setCycle((c) => c + 1);
    else setIndex(index - 1);
  }, [index]);

  const replay = useCallback(() => {
    setIndex(0);
    setCycle((c) => c + 1);
    setPaused(false);
  }, []);

  // Preload every photo so screens never flash empty
  useEffect(() => {
    preloadImages.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, [preloadImages]);

  // Keyboard: in RTL, left arrow moves forward
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        next();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        prev();
      } else if (e.key === ' ' && !isInteractive(e.target)) {
        e.preventDefault();
        setPaused((p) => !p);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [next, prev]);

  // Pause the story while the guest switches apps
  useEffect(() => {
    const onVisibility = () => setPageHidden(document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  const releasePress = () => {
    const press = pressRef.current;
    if (press) window.clearTimeout(press.timer);
    pressRef.current = null;
    setHolding(false);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 || isInteractive(e.target)) return;
    const timer = window.setTimeout(() => {
      if (pressRef.current) {
        pressRef.current.long = true;
        setHolding(true);
      }
    }, LONG_PRESS_MS);
    pressRef.current = { x: e.clientX, timer, long: false };
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const press = pressRef.current;
    if (!press) return;
    window.clearTimeout(press.timer);
    pressRef.current = null;

    if (press.long) {
      setHolding(false);
      return;
    }

    const dx = e.clientX - press.x;
    if (Math.abs(dx) > SWIPE_PX) {
      // RTL: swiping towards the right reveals the next screen
      if (dx > 0) next();
      else prev();
      return;
    }

    // RTL: the right third goes back, everything else goes forward
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = (e.clientX - rect.left) / rect.width;
    if (ratio > 0.66) prev();
    else next();
  };

  return (
    <div className="story-stage">
      <div
        className="stage-backdrop"
        style={{ backgroundImage: `url(${slide.backdrop})` }}
        aria-hidden="true"
      />

      <button
        type="button"
        className="stage-nav"
        onClick={prev}
        disabled={isFirst}
        aria-label="الشاشة السابقة"
      >
        <ChevronRight size={22} aria-hidden="true" />
      </button>

      <div
        className={`story-frame tone-${slide.tone} ${isStopped ? 'is-paused' : ''} ${
          holding ? 'is-holding' : ''
        }`}
        role="region"
        aria-roledescription="قصة"
        aria-label="دعوة زفاف"
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={releasePress}
        onContextMenu={(e) => e.preventDefault()}
      >
        <div key={`${index}-${cycle}`} className="story-slide">
          {slide.render({ replay })}
        </div>

        <div className="story-chrome">
          <div className="story-progress" aria-hidden="true">
            {slides.map((s, i) => (
              <span key={s.id} className="progress-track">
                <span
                  key={i === index ? `active-${index}-${cycle}` : `idle-${i}`}
                  className={`progress-fill ${
                    i < index ? 'is-done' : i === index ? 'is-active' : ''
                  }`}
                  style={i === index ? { animationDuration: `${s.duration}ms` } : undefined}
                  onAnimationEnd={i === index && !isLast ? next : undefined}
                />
              </span>
            ))}
          </div>

          <div className="story-toolbar">
            <div className="toolbar-brand">
              <span className="toolbar-mono font-heading">{monogram}</span>
              <span className="toolbar-date font-latin">{dateLabel}</span>
            </div>

            <div className="toolbar-actions">
              <button
                type="button"
                className="icon-btn"
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? 'متابعة العرض' : 'إيقاف مؤقت'}
              >
                {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
              </button>
              <button
                type="button"
                className="icon-btn"
                onClick={onToggleAudio}
                aria-pressed={audioPlaying}
                aria-label={audioPlaying ? 'إيقاف الموسيقى' : 'تشغيل الموسيقى'}
              >
                {audioPlaying ? (
                  <Volume2 size={16} aria-hidden="true" />
                ) : (
                  <VolumeX size={16} aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>

        {isFirst && cycle === 0 && (
          <div className="story-hint" aria-hidden="true">
            انقر للمتابعة · اضغط مطوّلاً للإيقاف
          </div>
        )}

        <p className="sr-only" aria-live="polite">
          {`الشاشة ${index + 1} من ${total}: ${slide.label}`}
        </p>
      </div>

      <button
        type="button"
        className="stage-nav"
        onClick={next}
        disabled={isLast}
        aria-label="الشاشة التالية"
      >
        <ChevronLeft size={22} aria-hidden="true" />
      </button>
    </div>
  );
};
