import React from 'react';
import { weddingConfig } from '../../data/weddingConfig';

// Week starts on Saturday, as on most Arabic calendars
const WEEKDAYS = ['سبت', 'أحد', 'إثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة'];

export const DateSlide: React.FC = () => {
  const target = new Date(weddingConfig.eventDateISO);
  const year = target.getFullYear();
  const month = target.getMonth();
  const day = target.getDate();

  const leadingBlanks = (new Date(year, month, 1).getDay() + 1) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const cells: (number | null)[] = [
    ...Array.from({ length: leadingBlanks }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  const { dayName, date, monthTitle, time } = weddingConfig.dateDisplay;

  return (
    <div className="slide slide-date">
      <span className="slide-kicker sa sa-rise" style={{ animationDelay: '0.2s' }}>
        احفظوا الموعد
      </span>
      <h2 className="date-month font-heading sa sa-rise" style={{ animationDelay: '0.35s' }}>
        {monthTitle}
      </h2>

      <p className="sr-only">{`${dayName} ${date}، ${time}`}</p>

      <div className="cal" aria-hidden="true">
        <div className="cal-head">
          {WEEKDAYS.map((name) => (
            <span key={name}>{name}</span>
          ))}
        </div>

        <div className="cal-grid">
          {cells.map((value, i) =>
            value === null ? (
              <span key={`blank-${i}`} className="cal-cell" />
            ) : (
              <span
                key={value}
                className={`cal-cell sa sa-pop ${value === day ? 'is-target' : ''}`}
                style={{ animationDelay: `${0.55 + i * 0.022}s` }}
              >
                <span className="cal-num font-latin">{value}</span>
                {value === day && (
                  <svg className="cal-ring" viewBox="0 0 44 44">
                    <circle
                      cx="22"
                      cy="22"
                      r="19"
                      pathLength={1}
                      className="sa sa-draw"
                      style={{ animationDelay: '1.7s' }}
                    />
                  </svg>
                )}
              </span>
            )
          )}
        </div>
      </div>

      <p className="date-line sa sa-rise" style={{ animationDelay: '2.7s' }}>
        {dayName}
        <span className="date-dot" aria-hidden="true" />
        {time}
      </p>
    </div>
  );
};
