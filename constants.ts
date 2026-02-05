import { Project } from './types';

export const NAV_ITEMS = [
  { label: 'MANIFESTO', href: '#manifesto', index: '001' },
  { label: 'ARCHIVE', href: '#archive', index: '002' },
  { label: 'PROFILE', href: '#profile', index: '003' },
  { label: 'CONTACT', href: '#contact', index: '004' },
];

export const PROJECTS: Project[] = [
  {
    id: 'p1',
    title: 'POSTERS',
    category: 'Experimenting',
    year: '2023',
    description: 'Each poster I’ve created is a small piece of my imagination brought to life, where colors, shapes, and words tell a story only I could design.',
    coverImage: 'https://i.postimg.cc/pTYF1WMG/Artboard-7.png',
    images: [
      'https://i.postimg.cc/nzV1BFrb/Starbucks-posters-final-pdf-Page-2.jpg',
      'https://i.postimg.cc/sg9HtDBR/book-typo-final-pdf-Page-8.jpg',
    ],
    tags: ['Typography', 'Motion', 'Print'],
    layout: 'poster'
  },
  {
    id: 'p3',
    title: 'ILLUSTRATION',
    category: 'Identity',
    year: '2023',
    description: 'Design is subjective, but I will always value my visualisation and illustration skills over all else. The passion and energy I feel when Im working on illustrating something unique will always surpass all else. it might not be everyones cup of tea, but it is mine.',
    coverImage: 'https://i.postimg.cc/x80ZN1PR/cow.jpg',
    images: [
      'https://i.postimg.cc/QM4NbmS3/colour-font-pdf.jpg',
      'https://i.postimg.cc/tg1wKzym/Starbucks-menu-pdf-Page-1.jpg',
      'https://i.postimg.cc/wTpt3WGy/Artboard-13.png',
    ],
    tags: ['Branding', 'Spatial', 'Identity'],
    layout: 'spread'
  },
  {
    id: 'p2',
    title: 'TYPOGRAPHY',
    category: 'Bits and pieces',
    year: '2024',
    description: 'A compilation of images from typo books, Typography posters inspired by movies and font creation out of pure imagination and curiosity',
    coverImage: 'https://i.postimg.cc/0QGjnV1y/book-typo-final-pdf-Page-1.jpg',
    images: [
      'https://i.postimg.cc/5yRQH1Ym/final-poster-atonement.jpg',
      'https://i.postimg.cc/hPntrXg0/scales-font-pdf-Page-1.jpg',
    ],
    tags: ['Editorial', 'Layout', 'Research'],
    layout: 'editorial'
  },
  {
    id: 'p4',
    title: 'WEBSITES',
    category: 'Web Design',
    year: '2024',
    description: 'this website is a speculative digital project that reimagines India 50 years from now, blending emerging technologies with cultural continuity to explore future urban life, systems, and identities.',
    coverImage: 'https://i.postimg.cc/rmDrMvbB/Screenshot-(117).png',
    images: [
      'https://i.postimg.cc/B6dGtVZM/Screenshot-(119).png',
      'https://i.postimg.cc/htpWVjPS/Screenshot-(118).png',
    ],
    tags: ['Generative', 'Code', 'Riso'],
    layout: 'poster'
  }
];