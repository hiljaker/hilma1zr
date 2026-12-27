export const profile = {
  name: 'Hilmawan Zaky Rukmana',
  location: 'Bekasi, Indonesia',
  email: 'hilmawanzaky57@gmail.com',
  cvPath: '/cv/hilmawan-zaky-rukmana-cv.pdf',
  cvFileName: 'hilmawan-zaky-rukmana-cv.pdf',
  links: {
    github: 'https://github.com/hiljaker',
    linkedin: 'https://www.linkedin.com/in/hilmawanzr',
  },
  projects: {
    paymane: {
      name: 'PayManeSayMane',
      period: '2026-12',
      live: 'https://paymanesaymane.vercel.app/',
      source: 'https://github.com/hiljaker/paymanesaymane',
      stack: [
        'Go',
        'Gin',
        'pgx/sqlc',
        'PostgreSQL',
        'Next.js',
        'TypeScript',
        'Material UI',
        'TanStack Query',
        'PWA',
      ],
    },
    forsetti: {
      name: 'FORSETTI',
      period: '2026-12',
      // forsetti.vercel.app/login returned HTTP 500 on 27 Dec 2026; re-enable when the API is back.
      live: null,
      source: 'https://github.com/hiljaker/forsetti',
      stack: [
        'Go',
        'Gin',
        'pgx/sqlc',
        'PostgreSQL',
        'RabbitMQ',
        'Next.js',
        'TypeScript',
        'OpenTelemetry',
      ],
    },
  },
  experience: {
    ayopajak: {
      company: 'AyoPajak',
      start: '2024-11',
      end: '2026-12',
      stack: [
        'React.js',
        'TypeScript',
        'Material UI',
        'Syncfusion',
        'TanStack Query',
        'Redux',
        'React Hook Form',
        'Zod',
      ],
    },
    purwadhika: {
      company: 'Purwadhika Digital Technology School',
      start: '2022-02',
      end: '2023-12',
      stack: [
        'React.js',
        'Next.js',
        'Material UI',
        'Redux',
        'TanStack Query',
        'Strapi',
        'Express.js',
      ],
    },
    mentor: {
      start: '2022-03',
      end: '2022-05',
    },
  },
  products: [
    {
      id: 'marketingLms',
      name: 'Purwadhika',
      domain: 'purwadhika.com',
      url: 'https://purwadhika.com',
    },
    {
      id: 'career',
      name: 'Career Network',
      domain: 'pcn.purwadhika.com',
      // No DNS answer on 27 Dec 2026; keep the product listed without a dead link.
      url: null,
    },
    {
      id: 'college',
      name: 'College',
      domain: 'college.purwadhika.com',
      url: 'https://college.purwadhika.com',
    },
    {
      id: 'corporate',
      name: 'Corporate Training',
      domain: 'corporate.purwadhika.com',
      // No DNS answer on 27 Dec 2026; keep the product listed without a dead link.
      url: null,
    },
  ],
  certifications: [
    {
      id: 'purwadhika',
      name: 'Full Stack Web Development',
      issuer: 'Purwadhika Digital Technology School',
      url: 'https://drive.google.com/file/d/19APdZBFJ4dfuBsr8V4hykSyMW_s5DvqD/view?usp=drivesdk',
      linkKind: 'certificate',
    },
    {
      id: 'go-start',
      name: 'Getting Started with Go',
      issuer: 'Coursera',
      url: 'https://coursera.org/verify/S3LKK8AKVFZG',
      linkKind: 'coursera',
    },
    {
      id: 'go-functions',
      name: 'Functions, Methods, and Interfaces in Go',
      issuer: 'Coursera',
      url: 'https://coursera.org/verify/UF29VUP8RJ4A',
      linkKind: 'coursera',
    },
  ],
  education: [
    {
      id: 'esa',
      institution: 'Universitas Esa Unggul',
    },
    {
      id: 'purwadhika',
      institution: 'Purwadhika Digital Technology School',
    },
    {
      id: 'sma',
      institution: 'SMA Negeri 7 Tambun Selatan',
    },
  ],
  skills: [
    {
      id: 'languages',
      items: ['JavaScript', 'TypeScript', 'Go (Golang)'],
    },
    {
      id: 'frontend',
      items: [
        'React.js',
        'Next.js',
        'HTML',
        'CSS',
        'Tailwind CSS',
        'Material UI',
        'Syncfusion',
        'PWA',
      ],
    },
    {
      id: 'state',
      items: [
        'Redux',
        'Zustand',
        'TanStack Query',
        'React Hook Form',
        'Formik',
        'Zod',
        'Yup',
      ],
    },
    {
      id: 'backend',
      items: ['Node.js', 'Express.js', 'NestJS', 'Gin', 'RabbitMQ'],
    },
    {
      id: 'data',
      items: [
        'PostgreSQL',
        'MySQL',
        'pgx',
        'sqlc',
        'Sequelize',
        'Prisma',
        'GORM',
        'Strapi',
      ],
    },
    {
      id: 'tools',
      items: [
        'Git',
        'GitHub',
        'Jira',
        'Docker',
        'Playwright',
        'Vercel',
        'Render',
        'Supabase',
        'AI-driven development',
      ],
    },
  ],
} as const;
