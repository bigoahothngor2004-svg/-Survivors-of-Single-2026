export interface SingleAward {
  id: number;
  title: string;
}

export const OFFICIAL_MINISTRY_NAME = 'Ministry of Single Affairs';
export const OFFICIAL_SEAL_TEXT = '100% Unbothered. 0% Texted Back.';
export const OFFICIAL_SIGNER_NAME = 'John Hoth Ngor';
export const OFFICIAL_SIGNER_TITLE = 'Developer and Acting Minister of Single Affairs';

export const SINGLE_AWARDS_2026: SingleAward[] = [
  {id: 1, title: 'Chief Executive of Replying to Nobody'},
  {id: 2, title: 'Gold Medal in Third-Wheeling'},
  {id: 3, title: 'Professor of "I\'m Just Focusing on Myself"'},
  {id: 4, title: "National Champion of Taking Couples' Photos"},
  {id: 5, title: 'Minister of Sleeping Diagonally'},
  {id: 6, title: 'Lifetime Member of "Who Are You Texting? Nobody."'},
  {id: 7, title: 'Olympic Finalist in Rereading Old Messages'},
  {id: 8, title: 'Ambassador of One Plate, One Spoon, No Negotiation'},
];

export const FORECASTS_2027: string[] = [
  'You will receive a romantic message. It will be a scam.',
  'Love is coming. It is using slow internet.',
  'Someone will say "we should hang out soon." Nobody will schedule a date.',
  'Your phone will glow warmly at midnight. It will be a 10% battery alert.',
  'Cupid has dispatched your arrow via economy shipping. No tracking number.',
  'A stranger will ask for your number. It will be the delivery rider outside.',
  'Someone will hold your hand this year — briefly, while moving you out of their wedding photo.',
  'Romance is officially on your 2027 agenda, right after "drink more water" and "fold laundry."',
  'Your future partner is out there right now, also ignoring three unread messages.',
  'You will fall deeply, madly in love with a ridiculously comfortable pillow.',
  'An admirer will accidentally like a photo from 2021 and relocate to another continent.',
  'Forecast calls for high pressure snacks, clear skies, and zero shared chargers.',
];

export function pickRandomItem<T>(items: T[], exclude?: T): T {
  const pool = exclude !== undefined ? items.filter((item) => item !== exclude) : items;
  const candidates = pool.length > 0 ? pool : items;
  return candidates[Math.floor(Math.random() * candidates.length)];
}

export function pickRandomAward(excludeIds: number[] = []): SingleAward {
  const pool = SINGLE_AWARDS_2026.filter((a) => !excludeIds.includes(a.id));
  const candidates = pool.length > 0 ? pool : SINGLE_AWARDS_2026;
  return candidates[Math.floor(Math.random() * candidates.length)];
}

export function getCertificationText(name: string): string {
  return `This certifies that ${name} survived all of 2026 without sharing fries, passwords or a phone charger. Their phone stayed loyal, mostly because only the network provider messaged it.`;
}

export function generateCertificateSerial(name: string, awardId: number): string {
  const clean = name.trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
  const prefix = (clean.slice(0, 2) || 'MS').padEnd(2, 'X');
  const num = String(1000 + ((awardId * 379 + clean.length * 113) % 8999));
  return `MOSA-2026-${prefix}${num}`;
}
