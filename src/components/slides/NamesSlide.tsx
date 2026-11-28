import React from 'react';
import { weddingConfig } from '../../data/weddingConfig';

export const NamesSlide: React.FC = () => (
  <div className="slide slide-names">
    <img
      src={weddingConfig.photos.names}
      alt=""
      className="slide-photo sa sa-kenburns"
      draggable={false}
    />
    <div className="slide-shade shade-bottom" aria-hidden="true" />

    <div className="names-block">
      <span className="names-kicker sa sa-rise" style={{ animationDelay: '0.4s' }}>
        حفل زفاف
      </span>

      <h1 className="names-title">
        <span className="name sa sa-focus" style={{ animationDelay: '0.8s' }}>
          {weddingConfig.groomName}
        </span>
        <span className="names-and sa sa-rise" style={{ animationDelay: '1.5s' }}>
          و
        </span>
        <span className="name sa sa-focus" style={{ animationDelay: '1.9s' }}>
          {weddingConfig.brideName}
        </span>
      </h1>

      <span className="names-rule sa sa-grow" style={{ animationDelay: '2.6s' }} aria-hidden="true" />
      <span className="names-date font-latin sa sa-rise" style={{ animationDelay: '2.9s' }}>
        {weddingConfig.dateDisplay.numeric}
      </span>
    </div>
  </div>
);
