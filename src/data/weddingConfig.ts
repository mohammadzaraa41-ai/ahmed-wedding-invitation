export interface TimelineItem {
  id: string;
  time: string;
  title: string;
}

/**
 * All invitation content lives here. Edit text, dates, photos and links in this file only.
 */
export const weddingConfig = {
  eventDateISO: '2026-12-04T21:00:00',
  eventEndISO: '2026-12-05T01:00:00',
  monogram: 'أ & م',

  invitation: {
    opener: 'بكل الحب والفرح',
    lead: 'يتشرف',
    hosts: ['السيد إبراهيم خميس القرعة', 'السيد عدنان خميس القرعة'],
    action: 'بدعوتكم لحضور حفل زفاف ابنيهما',
  },
  hostsLine:
    'يتشرف السيد إبراهيم خميس القرعة والسيد عدنان خميس القرعة بدعوتكم لحضور حفل زفاف ابنيهما',

  groomName: 'أحمد',
  brideName: 'مرح',
  coupleTitle: 'أحمد ومرح',

  dateDisplay: {
    dayName: 'الجمعة',
    date: '4 ديسمبر 2026',
    monthTitle: 'ديسمبر 2026',
    numeric: '04 . 12 . 2026',
    time: 'الساعة 9:00 مساءً',
  },

  venue: {
    name: 'صالة بنت الأكابر',
    street: 'شارع الحرية',
    note: 'تتوفر مواقف للضيوف أمام الصالة.',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=%D8%B5%D8%A7%D9%84%D8%A9+%D8%A8%D9%86%D8%AA+%D8%A7%D9%84%D8%A7%D9%83%D8%A7%D8%A8%D8%B1+%D8%B4%D8%A7%D8%B1%D8%B9+%D8%A7%D9%84%D8%AD%D8%B1%D9%8A%D8%A9',
    appleMapsUrl:
      'https://maps.apple.com/?q=%D8%B5%D8%A7%D9%84%D8%A9+%D8%A8%D9%86%D8%AA+%D8%A7%D9%84%D8%A7%D9%83%D8%A7%D8%A8%D8%B1+%D8%B4%D8%A7%D8%B1%D8%B9+%D8%A7%D9%84%D8%AD%D8%B1%D9%8A%D8%A9',
  },

  timeline: [
    { id: 'arrival', time: '8:30 م', title: 'استقبال الضيوف' },
    { id: 'ceremony', time: '9:00 م', title: 'انطلاق الحفل والزفة' },
    { id: 'celebration', time: '10:00 م', title: 'التهاني والتصوير' },
  ] as TimelineItem[],

  closingBlessing: 'حضوركم شرف لنا وبكم تكتمل فرحتنا',

  photos: {
    names: '/images/groom-olive.jpg',
    countdown: '/images/groom-sunset.jpg',
    venue: '/images/groom-black.jpg',
    // Order in which prints are "dealt" in the album screen (last one ends on top)
    album: [
      '/images/groom-olive.jpg',
      '/images/groom-grey.jpg',
      '/images/groom-black.jpg',
      '/images/groom-jerusalem.jpg',
      '/images/groom-sunset.jpg',
      '/images/groom-burgundy.jpg',
    ],
  },

  music: {
    src: '/audio/wedding-theme.mp3',
    volume: 0.55,
    startAtSeconds: 29,
  },

  share: {
    title: 'دعوة زفاف أحمد ومرح',
    text: 'يسعدنا دعوتكم لحضور حفل زفاف أحمد ومرح — الجمعة 4 ديسمبر 2026، صالة بنت الأكابر',
  },
};
