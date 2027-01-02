const en = {
  meta: {
    title: 'Hilmawan Zaky Rukmana — Full-Stack Web Developer',
    description:
      'Full-stack web developer in Bekasi, Indonesia. 4+ years with React, Next.js, and TypeScript, plus Go backends. Case studies: PayManeSayMane and FORSETTI.',
    ogAlt: 'Hilmawan Zaky Rukmana, full-stack web developer, with PayManeSayMane and FORSETTI case studies.',
  },
  a11y: {
    skip: 'Skip to content',
    menu: 'Menu',
    primaryNav: 'Primary navigation',
    footerNav: 'Footer navigation',
    externalSr: '(opens in a new tab)',
  },
  nav: {
    home: 'Hilmawan Zaky Rukmana',
    homeAria: 'Back to top',
    work: 'Work',
    experience: 'Experience',
    toolkit: 'Toolkit',
    contact: 'Contact',
    switchLabel: 'Bahasa Indonesia',
  },
  hero: {
    offer: 'I build web apps for tax, payments, and budgets.',
    lead: 'Full-stack developer in Bekasi, Indonesia. 4+ years with React, Next.js, and TypeScript, plus Go backends.',
    primaryCta: 'Read the case studies',
    secondaryCta: 'Download CV',
    paymane: {
      name: 'PayManeSayMane',
      kind: 'Adaptive budgeting PWA',
      alt: 'PayManeSayMane landing page with a yellow Rp 120.000 safe-to-spend example card.',
    },
    forsetti: {
      name: 'FORSETTI',
      kind: 'Payment reconciliation platform',
      alt: 'FORSETTI reconciliation dashboard with a 86.47 percent match rate and five summary figures.',
    },
  },
  workIndex: {
    heading: 'Two systems where the numbers matter.',
    lead: 'Both are full-stack builds with Go services and Next.js clients. Each case study shows the problem, the build, and the evidence.',
    labels: {
      stack: 'Stack',
      proof: 'Proof',
    },
    rows: {
      paymane: {
        domain: 'Adaptive budgeting PWA',
        stack: 'Go · PostgreSQL · Next.js',
        proof: '47 web tests · axe 0 critical/serious',
        link: 'Read case study',
      },
      forsetti: {
        domain: 'Payment reconciliation platform',
        stack: 'Go · RabbitMQ · Next.js',
        proof: '100,000 records · p95 43.5 ms',
        link: 'Read case study',
      },
    },
  },
  paymane: {
    descriptor: 'Budgeting PWA',
    lead: 'A full-stack budgeting PWA built around a deterministic Go budget engine. Every daily allowance comes from stored facts, not estimates.',
    live: 'Open live app',
    source: 'View source',
    stackLabel: 'Stack',
    shotAlt: 'PayManeSayMane daily summary showing Rp 2,473,904 safe to spend today, with a budget card and weekly rhythm.',
    shotCaption: 'Daily summary in the demo workspace. Local preview, December 2026.',
    featureHeading: 'What the build covers',
    features: [
      {
        title: 'Budget math in Go',
        body: 'Carry forward, rebalance, commitments, goals, and safe-to-spend are calculated from stored facts only.',
      },
      {
        title: 'Offline queue, no double count',
        body: 'The Next.js App Router client queues expenses in IndexedDB while offline and replays them idempotently.',
      },
      {
        title: 'Imports built for real files',
        body: 'CSV and XLSX import with Indonesian locale parsing, fingerprint dedupe, idempotent commit, and batch undo.',
      },
      {
        title: 'Auth and deployment',
        body: 'Argon2id authentication with HttpOnly session cookies. Web, API, and PostgreSQL run on a home server with Docker Compose, Caddy, and a Cloudflare Tunnel.',
      },
    ],
    diagram: {
      heading: 'From stored facts to today’s number',
      caption:
        'The engine computes safe-to-spend from stored facts. The offline queue only changes when an expense gets recorded.',
      boardAria:
        'Flow diagram: stored facts feed the Go budget engine, which outputs safe-to-spend. An offline expense is queued in IndexedDB, replayed idempotently, and recorded once.',
      inputsTitle: 'Stored facts',
      inputs: ['Budget and income', 'Commitments', 'Goals'],
      engineTitle: 'Go budget engine',
      engineSteps: ['Carry forward', 'Rebalance'],
      outputTitle: 'Safe-to-spend',
      outputNote: 'Today’s allowance after what is already recorded.',
      queueTitle: 'Offline path',
      queueSteps: ['Expense queued in IndexedDB', 'Idempotent replay', 'Recorded once'],
      queueNote: 'Replaying the queue produces the same stored facts, never a duplicate expense.',
    },
    proofHeading: 'How it was checked',
    proof: [
      {
        label: 'Tests',
        text: 'Race-enabled Go integration tests, 47 web tests, and Playwright with axe.',
      },
      {
        label: 'Accessibility',
        text: '0 critical or serious violations in axe scans.',
      },
      {
        label: 'Load and deploy',
        text: 'API load tests. Self-hosted on a home server behind a Cloudflare Tunnel, with automatic deploys from GitHub Actions.',
      },
    ],
  },
  forsetti: {
    descriptor: 'Payment reconciliation platform',
    lead: 'A Go modular monolith that reconciles payment, settlement, and bank records, then carries every difference through to a decision and a closed period.',
    live: 'Open live app',
    source: 'View source',
    stackLabel: 'Stack',
    shotAlt: 'FORSETTI dashboard showing a 86.47 percent reconciliation match rate, Rp 14,600,000 expected, and two open exceptions.',
    shotCaption: 'Operations dashboard in the demo workspace. Local preview, December 2026.',
    load: {
      label: '100,000-record load test',
      primary: '22 runs in 1m 42s',
      p95: 'p95 43.5 ms',
      axe: '0 critical or serious axe violations',
      note: 'Also verified with concurrency and E2E tests. Self-hosted on a home server with Docker Compose, Caddy, and a Cloudflare Tunnel.',
    },
    featureHeading: 'Built for the awkward cases',
    features: [
      {
        title: 'Three layers, one trail',
        body: 'Payment, settlement, and bank records reconcile through a Go modular monolith with a worker, transactional outbox, signed webhooks, and idempotent ingestion.',
      },
      {
        title: 'A model for the whole lifecycle',
        body: 'Payment attempts; settlement, fees, and tax; reserve ledger; payouts; exceptions with an approval matrix; period close and reopen; an immutable audit trail.',
      },
      {
        title: 'Roles and typed clients',
        body: 'RBAC across three roles. The Next.js dashboard uses Material UI, TanStack Query, and TypeScript types generated from OpenAPI.',
      },
    ],
    diagram: {
      heading: 'Three layers, matched to one trail',
      caption:
        'Payment, settlement, and bank records meet in one reconciliation model. Differences move through an approval matrix before a period closes.',
      boardAria:
        'Diagram: payment, settlement, and bank layers converge into reconciliation, supported by idempotent ingestion, a transactional outbox, a worker, and signed webhooks. Exceptions pass through an approval matrix, period close or reopen, and an immutable audit trail.',
      layers: [
        { name: 'Payment', detail: 'Expected payment and provider transactions' },
        { name: 'Settlement', detail: 'Fees, tax, reserve, and payout' },
        { name: 'Bank', detail: 'Bank mutations and payout matching' },
      ],
      coreTitle: 'Reconciliation',
      coreSteps: ['Idempotent ingestion', 'Transactional outbox', 'Worker', 'Signed webhooks'],
      outLabel: 'Exception lifecycle',
      outputs: ['Approval matrix', 'Period close / reopen', 'Immutable audit trail'],
    },
  },
  experience: {
    heading: 'Where I have worked',
    lead: 'Front-end depth in tax software, and full-stack product work across education and hiring platforms.',
    ayopajak: {
      role: 'Front-End Web Developer',
      summary: 'Built and maintained the interface for Indonesian tax modules.',
      items: [
        {
          title: 'Tax modules',
          body: 'Built and maintained the UI for e-Billing, e-Faktur, e-Bupot, and e-SPT with React.js, TypeScript, and Material UI.',
        },
        {
          title: 'Dense tables',
          body: 'Implemented Syncfusion Data Grid tables with grouping, column templates, and localization. Managed server state with TanStack Query and global state with Redux.',
        },
        {
          title: 'Types and permissions',
          body: 'Handled permissions and generated TypeScript types from API schemas for e-Faktur, e-Bupot, and e-SPT.',
        },
        {
          title: 'Speed and strictness',
          body: 'Reduced re-renders with memoization, fixed lag on data-heavy screens, moved forms from Formik and Yup to React Hook Form and Zod, and tightened TypeScript strictness.',
        },
      ],
    },
    purwadhika: {
      role: 'Full Stack Web Developer',
      summary:
        'Built and maintained four product sites for the school, from the public marketing site and LMS to career, registration, and corporate training platforms.',
      productsLabel: 'Product sites',
      mentorRole: 'Part-Time Mentor',
      mentorText: 'Mentored students on final projects and project timelines.',
    },
    products: {
      marketingLms: 'Marketing website and LMS',
      career: 'Career Network, job platform',
      college: 'College registration platform',
      corporate: 'Corporate Training dashboard',
    },
  },
  toolkit: {
    heading: 'Tools I work with',
    lead: 'Grouped by where they show up in a build, from the interface down to the database and deployment.',
    groups: {
      languages: 'Languages',
      frontend: 'Front end',
      state: 'State and forms',
      backend: 'Back end',
      data: 'Databases and ORM',
      tools: 'Tools and platforms',
    },
  },
  credentials: {
    heading: 'Education and certificates',
    educationLabel: 'Education',
    certificationsLabel: 'Certifications',
    education: {
      esa: {
        degree: 'Bachelor of Informatics Engineering',
        period: '2026 – Present',
      },
      purwadhika: {
        degree: 'Full Stack Web Development',
        period: '2022',
      },
      sma: {
        degree: 'Mathematics and Sciences',
        period: '2021',
      },
    },
    certificationLinks: {
      certificate: 'View certificate',
      coursera: 'Verify on Coursera',
    },
  },
  contact: {
    heading: 'Tell me what you are building.',
    lead: 'For roles and projects, email is the fastest way to reach me.',
    copy: 'Copy email',
    copied: 'Email copied',
    copyError: 'Copy failed. Select the address instead.',
    locationLabel: 'Location',
    locationValue: 'Bekasi, Indonesia',
    elsewhereLabel: 'Profiles',
    cvLabel: 'CV',
    cvNote: 'PDF, English',
    cvCta: 'Download CV (PDF)',
  },
  footer: {
    role: 'Full-stack web developer',
    rights: '© 2026 Hilmawan Zaky Rukmana',
    backToTop: 'Back to top',
  },
};

export default en;
export type Dictionary = typeof en;
