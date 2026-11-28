import React from 'react';
import { weddingConfig } from '../../data/weddingConfig';

// Each print lands with its own angle and offset so the pile feels hand-placed
const ROTATIONS = [-7, 5, -3, 8, -5, 3];
const OFFSETS: [number, number][] = [
  [-14, -8],
  [14, 6],
  [-8, 12],
  [10, -10],
  [-12, 6],
  [4, -2],
];

export const DEAL_START = 0.6;
export const DEAL_STEP = 1.05;

export const AlbumSlide: React.FC = () => {
  const photos = weddingConfig.photos.album;

  return (
    <div className="slide slide-album">
      <div className="album-head">
        <span className="slide-kicker on-dark sa sa-rise" style={{ animationDelay: '0.15s' }}>
          ألبوم الصور
        </span>
        <h2 className="album-title font-heading sa sa-rise" style={{ animationDelay: '0.3s' }}>
          ألبوم العريس
        </h2>
      </div>

      <div className="album-pile">
        {photos.map((src, i) => (
          <figure
            key={src}
            className="print sa sa-deal"
            style={
              {
                '--r': `${ROTATIONS[i % ROTATIONS.length]}deg`,
                '--x': `${OFFSETS[i % OFFSETS.length][0]}px`,
                '--y': `${OFFSETS[i % OFFSETS.length][1]}px`,
                animationDelay: `${DEAL_START + i * DEAL_STEP}s`,
                zIndex: i + 1,
              } as React.CSSProperties
            }
          >
            <img src={src} alt={`صورة العريس ${i + 1}`} draggable={false} />
          </figure>
        ))}
      </div>
    </div>
  );
};
