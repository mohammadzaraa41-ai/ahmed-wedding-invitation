import React from 'react';
import { CalendarPlus } from 'lucide-react';
import { weddingConfig } from '../../data/weddingConfig';
import { useCountdown } from '../../hooks/useCountdown';
import { downloadWeddingCalendar } from '../../utils/calendar';

const pad = (value: number) => String(value).padStart(2, '0');

export const CountdownSlide: React.FC = () => {
  const time = useCountdown(weddingConfig.eventDateISO, weddingConfig.eventEndISO);

  const units = [
    { label: 'يوم', value: time.days },
    { label: 'ساعة', value: time.hours },
    { label: 'دقيقة', value: time.minutes },
    { label: 'ثانية', value: time.seconds },
  ];

  const kicker =
    time.status === 'upcoming' ? 'باقي على الفرح' : time.status === 'today' ? 'اليوم الموعد' : 'تمّت الفرحة';

  return (
    <div className="slide slide-countdown">
      <img
        src={weddingConfig.photos.countdown}
        alt=""
        className="slide-photo sa sa-kenburns"
        draggable={false}
      />
      <div className="slide-shade shade-full" aria-hidden="true" />

      <div className="countdown-block">
        <span className="slide-kicker on-dark sa sa-rise" style={{ animationDelay: '0.2s' }}>
          {kicker}
        </span>

        {time.status === 'upcoming' ? (
          <>
            <p className="sr-only">{`${time.days} يوم و${time.hours} ساعة حتى موعد الحفل`}</p>
            <div className="cd-row" aria-hidden="true">
              {units.map((unit, i) => (
                <div
                  key={unit.label}
                  className="cd-unit sa sa-rise"
                  style={{ animationDelay: `${0.45 + i * 0.15}s` }}
                >
                  <span className="cd-num font-latin">{pad(unit.value)}</span>
                  <span className="cd-lbl">{unit.label}</span>
                </div>
              ))}
            </div>
          </>
        ) : (
          <p className="cd-message font-heading sa sa-focus" style={{ animationDelay: '0.4s' }}>
            {time.status === 'today' ? 'الليلة نلتقي' : 'شكراً لمشاركتكم فرحتنا'}
          </p>
        )}

        <button
          type="button"
          className="pill-btn pill-light sa sa-rise"
          style={{ animationDelay: '1.3s' }}
          onClick={downloadWeddingCalendar}
        >
          <CalendarPlus size={16} aria-hidden="true" />
          <span>أضف الموعد إلى التقويم</span>
        </button>
      </div>
    </div>
  );
};
