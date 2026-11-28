import type { StorySlide } from '../StoryPlayer';
import { weddingConfig } from '../../data/weddingConfig';
import { HostsSlide } from './HostsSlide';
import { NamesSlide } from './NamesSlide';
import { DateSlide } from './DateSlide';
import { CountdownSlide } from './CountdownSlide';
import { AlbumSlide, DEAL_START, DEAL_STEP } from './AlbumSlide';
import { VenueSlide } from './VenueSlide';
import { ClosingSlide } from './ClosingSlide';

const { photos } = weddingConfig;

// Album stays on screen until the last print has landed, plus a short pause
const albumDuration = Math.round((DEAL_START + (photos.album.length - 1) * DEAL_STEP + 2.2) * 1000);

export const storySlides: StorySlide[] = [
  {
    id: 'hosts',
    label: 'الدعوة',
    duration: 8000,
    tone: 'dark',
    backdrop: photos.names,
    render: () => <HostsSlide />,
  },
  {
    id: 'names',
    label: 'العروسان',
    duration: 6500,
    tone: 'dark',
    backdrop: photos.names,
    render: () => <NamesSlide />,
  },
  {
    id: 'date',
    label: 'الموعد',
    duration: 7000,
    tone: 'light',
    backdrop: photos.countdown,
    render: () => <DateSlide />,
  },
  {
    id: 'countdown',
    label: 'العد التنازلي',
    duration: 8000,
    tone: 'dark',
    backdrop: photos.countdown,
    render: () => <CountdownSlide />,
  },
  {
    id: 'album',
    label: 'ألبوم العريس',
    duration: albumDuration,
    tone: 'dark',
    backdrop: photos.album[photos.album.length - 1],
    render: () => <AlbumSlide />,
  },
  {
    id: 'venue',
    label: 'المكان',
    duration: 11000,
    tone: 'dark',
    backdrop: photos.venue,
    render: () => <VenueSlide />,
  },
  {
    id: 'closing',
    label: 'الختام',
    duration: 9000,
    tone: 'light',
    backdrop: photos.names,
    render: ({ replay }) => <ClosingSlide onReplay={replay} />,
  },
];

export const storyImages: string[] = Array.from(
  new Set([photos.names, photos.countdown, photos.venue, ...photos.album])
);
