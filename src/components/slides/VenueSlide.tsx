import React from 'react';
import { Compass, MapPin, Navigation } from 'lucide-react';
import { weddingConfig } from '../../data/weddingConfig';

export const VenueSlide: React.FC = () => {
  const { venue, timeline } = weddingConfig;

  return (
    <div className="slide slide-venue">
      <img
        src={weddingConfig.photos.venue}
        alt=""
        className="slide-photo is-blurred"
        draggable={false}
      />
      <div className="slide-shade shade-venue" aria-hidden="true" />

      <div className="venue-block">
        <span className="slide-kicker on-dark venue-kicker sa sa-rise" style={{ animationDelay: '0.2s' }}>
          <MapPin size={14} aria-hidden="true" />
          مكان الحفل
        </span>

        <h2 className="venue-name font-heading sa sa-focus" style={{ animationDelay: '0.35s' }}>
          {venue.name}
        </h2>
        <p className="venue-street sa sa-rise" style={{ animationDelay: '0.7s' }}>
          {venue.street}
        </p>

        <ol className="venue-schedule">
          {timeline.map((item, i) => (
            <li
              key={item.id}
              className="sa sa-rise"
              style={{ animationDelay: `${1.1 + i * 0.25}s` }}
            >
              <span className="vs-time">{item.time}</span>
              <span className="vs-dot" aria-hidden="true" />
              <span className="vs-title">{item.title}</span>
            </li>
          ))}
        </ol>

        <div className="venue-actions sa sa-rise" style={{ animationDelay: '2.1s' }}>
          <a
            href={venue.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="pill-btn pill-gold"
          >
            <Navigation size={15} aria-hidden="true" />
            <span>خرائط جوجل</span>
          </a>
          <a
            href={venue.appleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="pill-btn pill-ghost"
          >
            <Compass size={15} aria-hidden="true" />
            <span>خرائط أبل</span>
          </a>
        </div>

        <p className="venue-note sa sa-rise" style={{ animationDelay: '2.4s' }}>
          {venue.note}
        </p>
      </div>
    </div>
  );
};
