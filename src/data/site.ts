import rounds from './rounds.json';

export const site = {
  name: "Conor O'Mara",
  description: 'Solutions engineer at Omni. Writing about data work, training and golf.',
  // The first day of the 1,000-day plan, as 'YYYY-MM-DD'. Leave as null until it starts;
  // the /1000 page and its menu link appear once a date is set.
  planStart: null as string | null,
  links: [
    { label: 'GitHub', href: 'https://github.com/comaraDOTcom' },
    // { label: 'X', href: 'https://x.com/your-handle' },
    // { label: 'LinkedIn', href: 'https://www.linkedin.com/in/your-handle' },
  ],
};

export const hasRounds = rounds.length > 0;

/** 2023-12-28 */
export const isoDate = (d: Date) => d.toISOString().slice(0, 10);
/** 28 December 2023 */
export const longDate = (d: Date) =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
