// =============================================================================
// Centralized Customization Config for "Our Firsts — New Year 2027"
// Edit this file to personalize names, dates, photos, songs, and your letter!
// =============================================================================

export interface StatItem {
  id: string;
  label: string;
  value: string;
}

export interface SoundtrackItem {
  id: string;
  title: string;
  artist: string;
  coverUrl: string;
}

export interface MilestoneItem {
  id: string;
  badge: string;
  title: string;
  date: string;
  location?: string;
  /** Supports 1 photo or 2+ photos shown with crisp framing */
  imageUrls: string[];
  imageAlts?: string[];
  /** Custom CSS object-position per photo so faces/angles stay centered */
  imagePositions?: string[];
  /** 'row' = side-by-side 2-photo collage; 'switch' = full-width photo switcher */
  collageLayout?: 'row' | 'switch';
  caption: string;
}

export interface BucketListItem {
  id: string;
  text: string;
}

export interface GiftData {
  year: string;
  partnerName: string;
  splash: {
    title: string;
    subtitle: string;
  };
  intro: {
    heading: string;
    message: string;
  };
  hub: {
    title: string;
    subtitle: string;
  };
  wrapped: {
    title: string;
    subtitle: string;
    stats: StatItem[];
    soundtrackHeading: string;
    soundtracks: SoundtrackItem[];
  };
  ourFirsts: {
    title: string;
    subtitle: string;
    milestones: MilestoneItem[];
  };
  bucketList: {
    title: string;
    subtitle: string;
    items: BucketListItem[];
  };
  letter: {
    heading: string;
    subtitle: string;
    songTitle: string;
    artist: string;
    albumArtUrl: string;
    /** Replace with a direct MP3 URL or a file in /public (e.g. "/our-song.mp3") */
    audioUrl: string;
    paragraphs: string[];
    signOff: string;
    senderName: string;
  };
}

/**
 * Generates a warm vintage SVG placeholder data URI so cards look intentional
 * out of the box before you drop in your own photos. Replace any `imageUrl` or
 * `coverUrl` below with your own photo path (e.g. "/photos/first-meet.jpg").
 */
function vintagePlaceholder(label: string, accent = '#C77492', bg = '#DCECFB'): string {
  const safeLabel = label.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${bg}"/>
          <stop offset="100%" stop-color="#FADCE6"/>
        </linearGradient>
      </defs>
      <rect width="600" height="600" fill="url(#g)"/>
      <rect x="28" y="28" width="544" height="544" fill="none" stroke="${accent}" stroke-opacity="0.38" stroke-width="2" stroke-dasharray="8 6"/>
      <circle cx="300" cy="245" r="56" fill="${accent}" fill-opacity="0.18"/>
      <path d="M300 218 L307 238 L328 245 L307 252 L300 272 L293 252 L272 245 L293 238 Z" fill="${accent}" fill-opacity="0.8"/>
      <text x="300" y="348" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="28" fill="#2D4A6B">${safeLabel}</text>
      <text x="300" y="384" text-anchor="middle" font-family="monospace" font-size="14" letter-spacing="2" fill="#2D4A6B" fill-opacity="0.65">ADD YOUR PHOTO HERE</text>
    </svg>
  `.trim();
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export const giftData: GiftData = {
  year: '2027',
  partnerName: 'My Love',

  splash: {
    title: 'happy new year',
    subtitle: '2027 keepsake',
  },

  intro: {
    heading: 'Happy New Year, My Love!',
    message:
      "I'm so happy na we get to start this New Year together—and hopefully, marami pang New Years to come for us. Super grateful talaga ako na nakilala kita bago pa mag-Christmas at New Year. Sa lahat ng firsts na na-share natin, ikaw talaga yung naging best plot twist at favorite blessing ko. Open mo bawat tile slowly, love. Ready na akong gumawa ng mas marami pang memories with you this 2027.",
  },

  hub: {
    title: 'GIFTS',
    subtitle: 'lahat ng favorite firsts ko with you',
  },

  wrapped: {
    title: 'Wrapped',
    subtitle: 'A Little Recap of Our Year Together',
    stats: [
      {
        id: 'plot-twist',
        label: 'PLOT TWIST OF 2026',
        value: 'Meeting you in December',
      },
      {
        id: 'how-it-started',
        label: 'HOW IT STARTED',
        value: 'Organic encounter at a concert',
      },
      {
        id: 'memorable-first',
        label: 'MOST MEMORABLE FIRST',
        value: 'First Cine with Mom',
      },
      {
        id: 'best-part',
        label: 'BEST PART OF THE DAY',
        value: 'Being with you',
      },
    ],
    soundtrackHeading: 'OUR TOP THREE SOUNDTRACK OF THE YEAR 2026',
    soundtracks: [
      {
        id: 'track-1',
        title: 'Libu-Libong Buwan (Wedding Ver.)',
        artist: 'Kyle Raphael',
        coverUrl: vintagePlaceholder('Libu-Libong Buwan', '#C77492', '#DCECFB'),
      },
      {
        id: 'track-2',
        title: 'Tahanan',
        artist: 'Adie',
        coverUrl: vintagePlaceholder('Tahanan', '#5A84B0', '#FCE4ED'),
      },
      {
        id: 'track-3',
        title: 'Hangin',
        artist: 'Yno',
        coverUrl: vintagePlaceholder('Hangin', '#D1829F', '#D2E6F8'),
      },
    ],
  },

  ourFirsts: {
    title: 'Our Firsts',
    subtitle: 'bawat first moment na hinding-hindi ko makakalimutan',
    milestones: [
      {
        id: 'first-meet',
        badge: 'FIRST #1',
        title: 'First Meet (Organic Encounter at a Concert)',
        date: 'Month Day, Year',
        location: 'Concert crowd',
        imageUrls: ['/images/first-meet-concert.jpg'],
        imageAlts: ['First meet organic encounter at a concert'],
        imagePositions: ['50% 62%'],
        caption: 'The most unexpected, organic encounter where everything quietly started.',
      },
      {
        id: 'first-alone',
        badge: 'FIRST #2',
        title: 'First Time Alone Together',
        date: 'Month Day, Year',
        location: 'Just us two',
        imageUrls: ['/images/first-alone.jpg'],
        imageAlts: ['First time alone together'],
        imagePositions: ['50% 42%'],
        caption: 'Just the two of us for the very first time. Simple, quiet, and already my favorite place to be.',
      },
      {
        id: 'first-sleepcall',
        badge: 'FIRST #3',
        title: 'First Sleepcall',
        date: 'Month Day, Year',
        location: 'Video call',
        imageUrls: ['/images/first-sleepcall.jpg'],
        imageAlts: ['First sleepcall'],
        imagePositions: ['50% 50%'],
        caption: 'Falling asleep on video call just so neither of us had to end the night alone.',
      },
      {
        id: 'first-arcade',
        badge: 'FIRST #4',
        title: 'First Arcade Together',
        date: 'Month Day, Year',
        location: 'At the arcade',
        imageUrls: ['/images/first-arcade-1.jpg', '/images/first-arcade-2.jpg'],
        imageAlts: ['Basketball shootout', 'Champs Crane claw machine'],
        imagePositions: ['50% 58%', '40% 35%'],
        collageLayout: 'row',
        caption: 'From shooting hoops to trying our luck at the Champs Crane claw machine—pure laughter the whole time.',
      },
      {
        id: 'first-cine',
        badge: 'FIRST #5',
        title: 'First Cine (with Mowm!)',
        date: 'Month Day, Year',
        location: 'At the cinema',
        imageUrls: ['/images/first-cine-1.jpg', '/images/first-cine-2.jpg'],
        imageAlts: ['Our cinema selfie', 'With Mom in the cinema'],
        imagePositions: ['50% 35%', '50% 40%'],
        collageLayout: 'switch',
        caption: 'Our very first movie date—and getting to share it with Mom made it even more unforgettable.',
      },
    ],
  },

  bucketList: {
    title: 'Bucket list',
    subtitle: 'mga susunod nating firsts sa 2027',
    items: [
      { id: 'trip', text: 'First out-of-town trip natin' },
      { id: 'concert', text: 'First concert together' },
      { id: 'beach', text: 'First beach sunset watching' },
      { id: 'cooking', text: 'First homemade dinner date' },
      { id: 'picnic', text: 'First golden hour picnic' },
      { id: 'karaoke', text: 'First late-night karaoke duet' },
      { id: 'rain', text: 'First coffee date habang umuulan' },
      { id: 'stargaze', text: 'First stargazing night' },
      { id: 'museum', text: 'First museum or gallery date' },
      { id: 'newyear-2028', text: 'Salubungin ulit ang next New Year together' },
    ],
  },

  letter: {
    heading: 'Happy New Year, My Love!',
    subtitle: 'i-play mo yung song habang binabasa mo ito',
    songTitle: 'Libu-Libong Buwan (Wedding Version)',
    artist: 'Kyle Raphael',
    albumArtUrl: vintagePlaceholder('Libu-Libong Buwan', '#C77492', '#DCECFB'),
    // Replace with your own MP3 file path (put it in /public/libu-libong-buwan.mp3) or direct audio URL:
    audioUrl: '',
    paragraphs: [
      'My dearest,',
      'Happy New Year, my love! Sobrang saya ko na sabay nating sisimulan itong 2027—at praying ako na marami pang New Years to come para sa ating dalawa.',
      'Super grateful talaga ako na nakilala kita bago pa mag-Christmas at New Year. Hindi ko inakala na bago matapos ang 2026, makikilala ko yung taong magpapagaan, magpapasaya, at magbibigay ng kulay sa bawat araw ko.',
      'Lagi akong napapangiti kapag naaalala ko yung mga firsts natin—mula sa first meet natin, yung first jeep ride na magkatabi tayo habang parehong nahihiya, yung first holding hands na sobrang safe sa feeling, hanggang sa first arcade at first cine natin with Mom. Lahat yun nakatago na sa core memories ko.',
      'Salamat sa patience mo, sa tawa mo, at sa pagiging ikaw. Kahit simpleng araw lang, nagiging espesyal basta ikaw ang kasama ko.',
      'Sa bagong taon na ito, mas excited akong gumawa pa ng maraming memories, tuparin yung bucket list natin, at piliin ka araw-araw. Happy New Year ulit, love—here’s to us, to more firsts, and to more New Years together. Mahal na mahal kita.',
    ],
    signOff: 'Always yours,',
    senderName: 'Your Favorite Person',
  },
};
