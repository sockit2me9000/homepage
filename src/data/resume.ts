/**
 * Sample résumé lines. None of these are jobs, dates, or skills to treat as fact.
 * Replace every string before this page is public as a real record.
 */
export interface Role {
  title: string;
  org: string;
  dates: string;
  detail: string;
}

export const roles: Role[] = [
  {
    title: 'Sample role: independent designer and writer',
    org: 'Sample employer — replace this',
    dates: 'Sample dates — replace this',
    detail:
      'Replace this sentence with what the role involved. This line is not a job Justin Toomey held.',
  },
  {
    title: 'Sample role: web designer',
    org: 'Sample employer — replace this',
    dates: 'Sample dates — replace this',
    detail:
      'Replace this sentence with the real work. The title is a placeholder so the layout has a second entry.',
  },
  {
    title: 'Sample role: editor',
    org: 'Sample publication — replace this',
    dates: 'Sample dates — replace this',
    detail:
      'Replace this sentence with the real desk, publication, or beat. Nothing here names a real newsroom.',
  },
];

export const skills: string[] = [
  'Sample skill: essay and interface writing',
  'Sample skill: HTML and CSS',
  'Sample skill: information architecture for small sites',
  'Sample skill: editorial typography',
  'Sample skill: structuring a site so it can be read',
];
