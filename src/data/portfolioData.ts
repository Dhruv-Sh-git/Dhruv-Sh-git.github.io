export const PROFILE = {
  name: 'Dhruv Shaswat',
  shortName: 'DS_',
  role: 'Full-Stack & AI Systems Engineer',
  headline: 'Full-Stack & AI Systems Engineer.',
  subheadline:
    'I build distributed multi-agent backends on AWS, ship production React & FastAPI systems, and contribute upstream to Microsoft Agent Framework and NVIDIA NeMo Agent. Incoming offers from Fidelity International & Roinet Solutions (Forward Deployed Engineer).',
  email: 'dhruvshaswat25@gmail.com',
  phone: '+91 7462077714',
  location: 'BIT Mesra, India',
  resumeUrl: '/DhruvResume_Tech.pdf',
  links: {
    github: 'https://github.com/Dhruv-Sh-git',
    linkedin: 'https://www.linkedin.com/in/dhruv-shashwat-9393392a6/',
    linktree: 'https://linktr.ee/Dhruv_Shaswat?utm_source=linktree_admin_share',
    leetcode: 'https://leetcode.com/u/dhruv-bit/',
    codeforces: 'https://codeforces.com/profile/Dr3w',
    codolio: 'https://codolio.com/profile/Maldini_bit',
    agentflow: 'http://agentflow-frontend.s3-website-ap-southeast-2.amazonaws.com/',
    robolution: 'https://robolution-bitm.vercel.app/',
    hireneuronProof: 'https://drive.google.com/file/d/1sD5iy_Si_WxSggzrJrl9VeQdAzrZb55w/view?usp=drivesdk',
  },
};

export const TELEMETRY_METRICS = [
  { label: 'DSA Problems Solved', value: '1,000+', detail: 'Codolio Verified' },
  { label: 'LeetCode Knight', value: '1912', detail: 'Global Rank 473 (BW 162)' },
  { label: 'Codeforces Specialist', value: '1448', detail: 'Global Rank 926 (R1069)' },
  { label: 'Production APIs', value: '20+', detail: 'Integrated at HireNeuron' },
];

export const OFFERS_AND_CREDENTIALS = [
  {
    type: 'Job Offer',
    org: 'Fidelity International',
    tag: 'Offer Secured',
    accent: 'cyan',
    description: 'Received full-time technology offer from a global investment & financial services leader.',
  },
  {
    type: 'Job Offer',
    org: 'Roinet Solutions',
    tag: 'Forward Deployed Engineer',
    accent: 'emerald',
    description: 'Received Forward Deployed Engineer offer recognizing full-stack systems and production problem-solving rigor.',
  },
  {
    type: 'Open Source',
    org: 'Microsoft Agent Framework',
    tag: 'Merged PRs',
    accent: 'indigo',
    description: 'Merged upstream pull requests into Microsoft’s multi-agent orchestration framework.',
  },
  {
    type: 'Open Source',
    org: 'NVIDIA NeMo Agent',
    tag: 'Active Contributor',
    accent: 'emerald',
    description: 'Contributing to NVIDIA’s agentic AI toolkit, evaluation workflows, and ecosystem.',
  },
];

export const OPEN_SOURCE_CONTRIBUTIONS = [
  {
    repo: 'microsoft/agent-framework',
    title: 'Microsoft Agent Framework',
    status: 'Merged PRs',
    badgeColor: 'cyan',
    summary:
      'Contributed merged pull requests to Microsoft’s flagship open-source framework for building, orchestrating, and deploying multi-agent AI workflows.',
    highlights: [
      'Collaborated with core maintainers through upstream code reviews and CI/CD test suites.',
      'Improved agent workflow reliability, developer ergonomics, and framework correctness.',
    ],
    url: 'https://github.com/Dhruv-Sh-git',
  },
  {
    repo: 'NVIDIA/NeMo-Agent',
    title: 'NVIDIA NeMo Agent',
    status: 'Contributor',
    badgeColor: 'emerald',
    summary:
      'Contributing to NVIDIA’s open-source NeMo Agent ecosystem focused on scalable enterprise agentic pipelines, profiling, and tool integration.',
    highlights: [
      'Exploring and contributing to agent orchestration, evaluation, and observability modules.',
      'Bridging production multi-agent architecture lessons from AgentflowAI into open-source tooling.',
    ],
    url: 'https://github.com/Dhruv-Sh-git',
  },
  {
    repo: 'github.com/Dhruv-Sh-git',
    title: 'Ecosystem & Community Tooling',
    status: 'Active',
    badgeColor: 'indigo',
    summary:
      'Building and maintaining full-stack, AI-agent, and competitive-programming repositories while mentoring student developers.',
    highlights: [
      'Directed a 10+ member developer team for Robolution, BIT Mesra’s official robotics platform.',
      'Organized technical workshops and hackathons for 150+ engineering students.',
    ],
    url: 'https://github.com/Dhruv-Sh-git',
  },
];

export const EXPERIENCE = [
  {
    company: 'HireNeuron',
    subtitle: 'AI-Powered Recruitment Platform',
    role: 'Software Developer Intern',
    period: 'May 2026 – Jul 2026',
    link: PROFILE.links.hireneuronProof,
    stack: ['React.js', 'REST APIs', 'RBAC', 'State Management', 'Real-time Sync'],
    bullets: [
      'Developed and enhanced 10+ React.js modules by integrating 20+ REST APIs, improving frontend-backend communication, application responsiveness, and code maintainability.',
      'Engineered a secure Admin User Impersonation feature with role-based access control (RBAC), reducing issue reproduction and debugging time while improving customer support workflows.',
      'Eliminated manual page refreshes by implementing real-time data synchronization using optimized React state management and API updates across 15+ data tables.',
    ],
  },
  {
    company: 'Robolution, BIT Mesra',
    subtitle: 'Official Robotics Club of BIT Mesra',
    role: 'Web Master & Engineering Lead',
    period: '2024 – Present',
    link: PROFILE.links.robolution,
    stack: ['React.js', 'Next.js', 'TailwindCSS', 'Team Leadership'],
    bullets: [
      'Directed a 10+ member developer team to design, architect, and deploy the official website of the Robotics Club of BIT Mesra.',
      'Organised hackathons and hands-on technical workshops for 150+ students across campus.',
    ],
  },
];

export const PROJECTS = [
  {
    id: 'agentflow-ai',
    name: 'AgentflowAI',
    tagline: 'Distributed Multi-Agent AI Platform',
    featured: true,
    liveUrl: PROFILE.links.agentflow,
    githubUrl: PROFILE.links.github,
    stack: [
      'MERN Stack',
      'LangGraph',
      'LangChain',
      'RAG',
      'Qdrant Vector DB',
      'Redis',
      'Redux',
      'Docker',
      'AWS ECS / ECR / S3',
      'Firebase Auth',
      'Razorpay',
    ],
    summary:
      'Production-grade full-stack AI multi-agent platform engineered on a microservices architecture with an API Gateway and independently deployable Authentication, Billing, Agent, and Chat services.',
    architecturePillars: [
      {
        title: 'Microservices & API Gateway',
        detail:
          'Independently deployable Auth, Billing, Agent, and Chat services for fault isolation, clean domain boundaries, and horizontal scalability.',
      },
      {
        title: 'AWS ECS, ECR & S3 Pipeline',
        detail:
          'Containerized backend microservices on AWS ECS via Docker images in AWS ECR, with AWS S3 for persistent URL-secured AI assets (PDFs, decks, images).',
      },
      {
        title: 'Redis Caching & Rate Limiting',
        detail:
          'Firebase Authentication paired with Redis-based auth caching and distributed rate limiting for low-latency, high-throughput API protection.',
      },
      {
        title: 'Monetization & Plan Gating',
        detail:
          'End-to-end subscription and billing workflows powered by Razorpay with plan-based access control across platform agents.',
      },
    ],
  },
  {
    id: 'hackaway-2025',
    name: "Hackaway'2025 Winner",
    tagline: 'Real-Time Productivity Monitoring System',
    featured: false,
    stack: ['React', 'Node.js', 'Real-Time Telemetry', 'WebSockets'],
    summary:
      'Built and shipped a real-time productivity monitoring system during an intense 16-hour hackathon, winning 1st place overall for execution speed and engineering polish.',
  },
  {
    id: 'nxp-aim-2025',
    name: 'NXP AIM 2025',
    tagline: 'Artificial Intelligence in Mobility — Top 50 in India',
    featured: false,
    stack: ['Python', 'AI / ML', 'Computer Vision', 'Edge Mobility'],
    summary:
      'Selected as Regional Finalist (Top 50 teams across India) in NXP’s national Artificial Intelligence in Mobility competition.',
  },
  {
    id: 'robolution-platform',
    name: 'Robolution BIT Mesra',
    tagline: 'Official Robotics Club Web Platform',
    featured: false,
    liveUrl: PROFILE.links.robolution,
    stack: ['React', 'TailwindCSS', 'Vercel', 'Team Lead (10+ Devs)'],
    summary:
      'Led a 10+ developer team from architecture to production deployment for BIT Mesra’s flagship robotics society.',
  },
];

export const COMPETITIVE_PROFILES = [
  {
    platform: 'LeetCode',
    badge: 'Knight',
    rating: '1912',
    highlight: 'Global Rank 473 in Biweekly Contest 162',
    url: PROFILE.links.leetcode,
    accent: 'amber',
  },
  {
    platform: 'Codeforces',
    badge: 'Specialist',
    rating: '1448',
    highlight: 'Global Rank 926 in Codeforces Round 1069',
    url: PROFILE.links.codeforces,
    accent: 'cyan',
  },
  {
    platform: 'Codolio',
    badge: '1,000+ Solved',
    rating: '1000+',
    highlight: 'Verified DSA & Competitive Programming Profile',
    url: PROFILE.links.codolio,
    accent: 'emerald',
  },
];

export const SKILLS_MATRIX = [
  {
    category: 'Languages',
    items: ['C', 'C++', 'JavaScript', 'TypeScript', 'Python', 'SQL'],
  },
  {
    category: 'Frameworks & AI',
    items: [
      'React.js',
      'Next.js',
      'Node.js',
      'Express.js',
      'FastAPI',
      'LangGraph',
      'LangChain',
      'RAG',
      'Redux',
      'TailwindCSS',
    ],
  },
  {
    category: 'Data, Cloud & DevOps',
    items: [
      'AWS (ECS, ECR, S3)',
      'Docker',
      'Redis',
      'Qdrant Vector DB',
      'PostgreSQL',
      'MongoDB',
      'Git & GitHub',
      'Postman',
    ],
  },
  {
    category: 'CS Fundamentals',
    items: [
      'Data Structures & Algorithms',
      'Operating Systems',
      'Object-Oriented Programming',
      'DBMS',
      'Computer Networks',
    ],
  },
];

export const EDUCATION = [
  {
    degree: 'B.Tech in Electronics & Communication Engineering (ECE)',
    institution: 'Birla Institute of Technology, Mesra',
    score: 'CGPA: 8.31 / 10',
    year: '2023 – Present',
  },
  {
    degree: 'Class XII (Senior Secondary)',
    institution: 'Kailash Rai Saraswati Vidya Mandir',
    score: '93.6%',
    year: '2022',
  },
  {
    degree: 'Class X (Secondary)',
    institution: 'PVSS DAV Public School',
    score: '91.8%',
    year: '2020',
  },
];
