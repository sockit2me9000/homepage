/**
 * Named work only. Draftable and Forking Paths are the indie sites.
 * FlightSafety is the enterprise entry. Nothing else is added here.
 */
export interface Build {
  id: string;
  name: string;
  href: string;
  status: 'Live' | 'Enterprise';
  summary: string;
  note: string;
}

export const builds: Build[] = [
  {
    id: 'draftable',
    name: 'draftable.fun',
    href: 'https://draftable.fun/',
    status: 'Live',
    summary: 'Fantasy leagues for anything, or just tonight’s dinner.',
    note: 'A group scores a season, or drafts once and stops. Free for personal use.',
  },
  {
    id: 'forking-paths',
    name: 'forkingpaths.net',
    href: 'https://forkingpaths.net/',
    status: 'Live',
    summary: 'The Garden of Forking Paths. A garden, a library, a conversation that writes itself.',
    note: 'Indie site. Filed in the same catalog as the enterprise work.',
  },
  {
    id: 'flightsafety',
    name: 'FlightSafety',
    href: 'https://www.flightsafety.com/',
    status: 'Enterprise',
    summary:
      'Aviation training. The scope is product and architecture: what a domain needs the software to do, and the systems that have to hold it.',
    note: 'Employment, not an indie site. Title and dates are not written on this page.',
  },
];
