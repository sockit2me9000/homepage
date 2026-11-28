/**
 * Placeholder projects only. Nothing here is a client or a shipped site.
 * Replace the copy, or delete the entry, when a real project takes the slot.
 */
export interface Project {
  id: string;
  title: string;
  kind: string;
  summary: string;
  notes: string;
  sample: boolean;
}

export const projects: Project[] = [
  {
    id: 'bookstore',
    title: 'Sample project: a bookstore site',
    kind: 'Placeholder for a small shop',
    summary:
      'A stand-in for a neighborhood bookstore: hours, a short shelf of new arrivals, and a page that tells you how to walk in the door.',
    notes:
      'Replace this card with a real site. The bookstore is an invented premise, not a client.',
    sample: true,
  },
  {
    id: 'concerts',
    title: 'Sample project: a concert series',
    kind: 'Placeholder for an arts calendar',
    summary:
      'A stand-in for a seasonal listing: what is playing, where to sit, and how to get a ticket without wandering through a maze of pages.',
    notes:
      'Replace this card with a real site. There is no concert series behind this entry.',
    sample: true,
  },
  {
    id: 'studio',
    title: 'Sample project: a one-person studio',
    kind: 'Placeholder for a practice site',
    summary:
      'A stand-in for a studio of one: what the work is, a few selected sites, and a plain way to write in.',
    notes:
      'Replace this card with a real site. The studio named here does not exist.',
    sample: true,
  },
];
