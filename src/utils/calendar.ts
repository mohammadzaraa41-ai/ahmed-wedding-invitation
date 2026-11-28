import { weddingConfig } from '../data/weddingConfig';

/**
 * Generates and downloads an .ics calendar file for the wedding event.
 */
export function downloadWeddingCalendar(): void {
  const title = `حفل زفاف ${weddingConfig.coupleTitle}`;
  const location = `${weddingConfig.venue.name} - ${weddingConfig.venue.street}`;
  const description = `${weddingConfig.hostsLine} ${weddingConfig.coupleTitle}`;

  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//AhmedMarahWedding//Invitation//AR',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    'UID:ahmed-marah-wedding-20261204@invitation',
    'DTSTAMP:20261128T120000Z',
    'DTSTART:20261204T210000',
    'DTEND:20261205T010000',
    `SUMMARY:${title}`,
    `LOCATION:${location}`,
    `DESCRIPTION:${description}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'ahmed-marah-wedding-2026.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
