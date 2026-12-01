export type ProjectCategory =
  | 'Religious & Spiritual'
  | 'Residential'
  | 'Educational'
  | 'Institutional'
  | 'Sports & Recreation';

export type Project = {
  number: string;
  slug: string;
  title: string;
  category: ProjectCategory;
  description: string;
  imageStatus: string;
};

export const projects: Project[] = [
  {
    number: '01',
    slug: 'hare-krishna-movement-arch-gate',
    title: 'Hare Krishna Movement – Entrance & Exit Arch Gate',
    category: 'Religious & Spiritual',
    description: 'An architectural project in the studio archive. The supplied brief identifies this work by name; further verified project information and approved photography are still to be added.',
    imageStatus: 'Project photography pending',
  },
  {
    number: '02',
    slug: 'gaushala',
    title: 'Gaushala',
    category: 'Religious & Spiritual',
    description: 'A named project in the studio archive. Project-specific design details and approved imagery were not included in the supplied material.',
    imageStatus: 'Project photography pending',
  },
  {
    number: '03',
    slug: 'hare-krishna-gokula-kshetram',
    title: 'Hare Krishna Gokula Kshetram',
    category: 'Religious & Spiritual',
    description: 'A named project in the studio archive. Project-specific design details and approved imagery were not included in the supplied material.',
    imageStatus: 'Project photography pending',
  },
  {
    number: '04',
    slug: 'srihari-raju-farm-house',
    title: 'Srihari Raju Farm House',
    category: 'Residential',
    description: 'A named residential project in the studio archive. Project-specific design details and approved imagery were not included in the supplied material.',
    imageStatus: 'Project photography pending',
  },
  {
    number: '05',
    slug: 'mgu-engineering-colleges',
    title: 'MGU Engineering Colleges',
    category: 'Educational',
    description: 'A named educational project in the studio archive. Project-specific design details and approved imagery were not included in the supplied material.',
    imageStatus: 'Project photography pending',
  },
  {
    number: '06',
    slug: 'isro',
    title: 'ISRO',
    category: 'Institutional',
    description: 'A named institutional project in the studio archive. Project-specific design details and approved imagery were not included in the supplied material.',
    imageStatus: 'Project photography pending',
  },
  {
    number: '07',
    slug: 'farm-house',
    title: 'Farm House',
    category: 'Residential',
    description: 'A named residential project in the studio archive. Project-specific design details and approved imagery were not included in the supplied material.',
    imageStatus: 'Project photography pending',
  },
  {
    number: '08',
    slug: 'gym-indoor-stadium',
    title: 'Gym & Indoor Stadium',
    category: 'Sports & Recreation',
    description: 'A named sports and recreation project in the studio archive. Project-specific design details and approved imagery were not included in the supplied material.',
    imageStatus: 'Project photography pending',
  },
  {
    number: '09',
    slug: 'yadadri-temple',
    title: 'Yadadri Temple',
    category: 'Religious & Spiritual',
    description: 'A named religious and spiritual project in the studio archive. Project-specific design details and approved imagery were not included in the supplied material.',
    imageStatus: 'Project photography pending',
  },
  {
    number: '10',
    slug: 'bheemavaram-farm-house',
    title: 'Bheemavaram Farm House',
    category: 'Residential',
    description: 'A named residential project in the studio archive. Project-specific design details and approved imagery were not included in the supplied material.',
    imageStatus: 'Project photography pending',
  },
];

export const categoryFilters = [
  'All Projects',
  'Religious & Spiritual',
  'Residential',
  'Educational',
  'Institutional',
  'Sports & Recreation',
] as const;

export const selectedProjectSlugs = [
  'hare-krishna-gokula-kshetram',
  'srihari-raju-farm-house',
  'farm-house',
  'gym-indoor-stadium',
  'yadadri-temple',
  'mgu-engineering-colleges',
];
