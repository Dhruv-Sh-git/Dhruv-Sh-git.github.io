export const PROFILE = {
  name: 'Dhruv Shaswat',
  shortName: 'DS_',
  role: 'Full-Stack & AI Systems Engineer',
  headline: 'Full-Stack & AI Systems Engineer.',
  subheadline:
    'I build distributed multi-agent backends on AWS, ship production React & FastAPI systems, and contribute upstream to Apache Iceberg, Kubernetes SIGs, Microsoft Agent Framework, and NVIDIA NeMo Relay. I have also received job offers from Fidelity International and Roinet Solutions.',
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

// Merged upstream PRs only. Counts shown on the site are derived from these lists.
export const OPEN_SOURCE_CONTRIBUTIONS = [
  {
    repo: 'apache/iceberg-python',
    color: '#f2a93b',
    short: 'Iceberg',
    title: 'Apache Iceberg (PyIceberg)',
    language: 'Python',
    summary:
      'Fixes to the Python implementation of the Iceberg table format: nanosecond timestamp filters, upsert key matching, snapshot retention, metadata discovery and validation, CLI output, and test and type-checking coverage.',
    mergedPrs: [
      { number: 5175, merged: '2026-12-30', title: 'Stop ty from honoring type: ignore comments' },
      { number: 5060, merged: '2026-12-27', title: 'Return the default from Summary.get for missing keys' },
      { number: 5056, merged: '2026-12-26', title: 'Parse date and time partition values from Hive-style paths in add_files' },
      { number: 5054, merged: '2026-12-26', title: 'Rename DynamoDB tables in one transaction' },
      { number: 4934, merged: '2026-12-23', title: 'Keep the snapshots that branch retention keeps in expire_snapshots().older_than' },
      { number: 4927, merged: '2026-12-23', title: 'Reject table metadata whose main branch is not the current snapshot' },
      { number: 4925, merged: '2026-12-24', title: 'Add the table context to object store paths outside the table location' },
      { number: 4921, merged: '2026-12-20', title: 'Match the Parquet uncompressed codec name case-insensitively' },
      { number: 4919, merged: '2026-12-24', title: 'Validate view metadata like Java' },
      { number: 4917, merged: '2026-12-23', title: 'Accept Java’s Avro compression codec names in any case' },
      { number: 4915, merged: '2026-12-24', title: 'Commit to tables with unknown transforms' },
      { number: 4913, merged: '2026-12-20', title: 'Resolve upsert join columns case-insensitively' },
      { number: 4907, merged: '2026-12-20', title: 'Find gzip metadata files from a numeric version hint' },
      { number: 4905, merged: '2026-12-25', title: 'Show subcommand help without loading the catalog' },
      { number: 4903, merged: '2026-12-22', title: 'Group NaN and signed zero partitions like Java in inspect.partitions' },
      { number: 4901, merged: '2026-12-22', title: 'Match NaN join keys in upsert' },
      { number: 4869, merged: '2026-12-17', title: 'Re-enable the incompatible-method-override ty rule' },
      { number: 4868, merged: '2026-12-17', title: 'Return Self from Catalog.__enter__' },
      { number: 4833, merged: '2026-12-16', title: 'Close SQL catalogs in tests and stop ignoring unclosed databases' },
      { number: 4830, merged: '2026-12-17', title: 'Reject non-null defaults for unknown, geometry and geography' },
      { number: 4829, merged: '2026-12-17', title: 'Cover a position delete before the latest snapshot on retry' },
      { number: 4828, merged: '2026-12-17', title: 'Support row filters on nanosecond timestamp columns' },
      { number: 4767, merged: '2026-12-13', title: 'Run the CLI describe table tests' },
      { number: 4766, merged: '2026-12-13', title: 'Print the files of a table with --output json' },
      { number: 4753, merged: '2026-12-14', title: 'Render timestamp_ns identity partition values as ISO timestamps' },
    ],
  },
  {
    repo: 'kubernetes-sigs/inference-perf',
    color: '#3ad6ff',
    short: 'inference-perf',
    title: 'Kubernetes SIGs inference-perf',
    language: 'Python',
    summary:
      'Fixes to the Kubernetes SIGs benchmarking tool for GenAI inference: token accounting, load-stage validation, trace replay, CLI flags, exit codes, and Windows support.',
    mergedPrs: [
      { number: 1336, merged: '2026-12-28', title: 'Send billsum_conversations chat turns as user and assistant' },
      { number: 1288, merged: '2026-12-23', title: 'Reject invalid boolean flag values instead of reading them as false' },
      { number: 1284, merged: '2026-12-22', title: 'Fix Azure trace replay start time initialization from first valid timestamp' },
      { number: 1253, merged: '2026-12-20', title: 'Skip configured-stage validation for load sweeps' },
      { number: 1251, merged: '2026-12-18', title: 'Serialize load stages in printed config' },
      { number: 1250, merged: '2026-12-20', title: 'Correct the concurrent-stage rate warning' },
      { number: 1244, merged: '2026-12-18', title: 'Return a non-zero exit code when analysis fails' },
      { number: 1242, merged: '2026-12-18', title: 'Fix synthetic theme loading encoding on Windows' },
      { number: 1236, merged: '2026-12-17', title: 'Fix Anthropic cached prompt token accounting' },
      { number: 1235, merged: '2026-12-17', title: 'Fix mock client request body serialization' },
      { number: 1233, merged: '2026-12-17', title: 'Fix session metadata recording in the mock client' },
    ],
  },
  {
    repo: 'microsoft/agent-framework',
    color: '#8b7bff',
    short: 'Agent Framework',
    title: 'Microsoft Agent Framework',
    language: 'Python',
    summary:
      'Fixes to Microsoft’s framework for building and orchestrating AI agents: evaluator correctness, AG-UI error events, Ollama streaming, hosted tool conversion, and Purview caching.',
    mergedPrs: [
      { number: 10258, merged: '2026-11-12', title: 'Prevent keyword argument collision when model is passed in client_kwargs' },
      { number: 10257, merged: '2026-11-12', title: 'Fix Purview cache size accounting when replacing entries' },
      { number: 10198, merged: '2026-12-16', title: 'Preserve server error codes in AG-UI RUN_ERROR events' },
      { number: 10180, merged: '2026-11-09', title: 'Fail assert_score_at_least when the evaluator filter matches no scores' },
      { number: 10176, merged: '2026-11-10', title: 'Reject non-boolean passed values when score is present in evaluator dict' },
      { number: 9789, merged: '2026-11-03', title: 'Convert nested SDK models in hosted tool sanitization' },
      { number: 9763, merged: '2026-11-02', title: 'Fix Ollama streaming finish reason for tool calls' },
    ],
  },
  {
    repo: 'NVIDIA/NeMo-Relay',
    color: '#76e05a',
    short: 'NeMo Relay',
    title: 'NVIDIA NeMo Relay',
    language: 'Rust',
    summary:
      'Fixes to NVIDIA’s multi-language agent runtime: PII redaction of cloud keys, IPv6 addresses and URLs, and finish-reason mapping for Gemini, Anthropic, and Cohere models.',
    mergedPrs: [
      { number: 2271, merged: '2026-12-27', title: 'Map Vertex AI Model Armor and jailbreak blocks' },
      { number: 2264, merged: '2026-12-23', title: 'Stop the IPv6 detector matching inside identifiers' },
      { number: 2259, merged: '2026-12-23', title: 'Map OCI Cohere ERROR_TOXIC and ERROR_LIMIT finish reasons' },
      { number: 2182, merged: '2026-12-19', title: 'Leave punctuation after a URL in the text during PII redaction' },
      { number: 2179, merged: '2026-12-19', title: 'Map Anthropic model_context_window_exceeded to length' },
      { number: 2177, merged: '2026-12-19', title: 'Support PII redaction profiles in the binding config helpers' },
      { number: 2170, merged: '2026-12-17', title: 'Use normalized finish reasons for unmapped values' },
      { number: 2168, merged: '2026-12-17', title: 'Match IPv6 addresses with embedded IPv4' },
      { number: 2154, merged: '2026-12-15', title: 'Map Gemini finish reasons in the LangChain integration' },
      { number: 2144, merged: '2026-12-15', title: 'Match base64 cloud keys with symbol edges' },
    ],
  },
  {
    repo: 'aws-powertools/powertools-lambda-typescript',
    color: '#ff8a4c',
    short: 'Powertools',
    title: 'Powertools for AWS Lambda',
    language: 'TypeScript',
    summary:
      'Fixes to the AWS serverless developer toolkit: environment variable parsing, strict equality checks, JSON Schema validation with a reused Ajv instance, and tracing of fetch requests.',
    mergedPrs: [
      { number: 6208, merged: '2026-12-28', title: 'Ignore informational responses to fetch requests' },
      { number: 6206, merged: '2026-12-29', title: 'Trace each fetch request once with multiple instances' },
      { number: 6137, merged: '2026-12-22', title: 'Compare keys missing from one object in isStrictEqual' },
      { number: 6131, merged: '2026-12-22', title: 'Treat empty values as unset in getNumberFromEnv' },
      { number: 6116, merged: '2026-12-22', title: 'Skip external refs already added to a reused Ajv instance' },
      { number: 6091, merged: '2026-12-18', title: 'Report missing required number and boolean env vars' },
    ],
  },
  {
    repo: 'comet-ml/opik',
    color: '#ff5fa2',
    short: 'Opik',
    title: 'Comet Opik',
    language: 'TypeScript',
    summary:
      'Added CSV table previews and a hide-null-values toggle for traces to the frontend of the LLM observability and evaluation platform.',
    mergedPrs: [
      { number: 10416, merged: '2026-12-21', title: 'Preview CSV attachments as a table' },
      { number: 10394, merged: '2026-12-24', title: 'Add a toggle to hide null values in trace input, output and metadata' },
    ],
  },
  {
    repo: 'Automattic/mongoose',
    color: '#4cc38a',
    short: 'Mongoose',
    title: 'Mongoose',
    language: 'JavaScript',
    summary:
      'Fixed getters being skipped on map values when converting MongoDB documents to plain objects.',
    mergedPrs: [
      { number: 16870, merged: '2026-12-21', title: 'Apply getters to map values in toObject({ getters: true })' },
    ],
  },
  {
    repo: 'huggingface/huggingface_hub',
    color: '#ffd84d',
    short: 'Hugging Face Hub',
    title: 'Hugging Face Hub',
    language: 'Python',
    summary:
      'Removed a false cache warning in the official Python client and CLI for the Hugging Face Hub.',
    mergedPrs: [
      { number: 5641, merged: '2026-12-21', title: 'Don’t warn on repo folders holding only marker folders' },
    ],
  },
  {
    repo: 'kubernetes-sigs/kubespray',
    color: '#5b8cff',
    short: 'Kubespray',
    title: 'Kubespray',
    language: 'Python',
    summary:
      'Fixes to the Kubernetes cluster deployment toolkit: the OpenStack Terraform inventory script and the offline image download list.',
    mergedPrs: [
      { number: 13928, merged: '2026-12-30', title: 'Add missing addon images to the download list' },
      { number: 13899, merged: '2026-12-23', title: 'Skip map count keys in the OpenStack inventory' },
    ],
  },
  {
    repo: 'GoogleCloudPlatform/k8s-aibom',
    color: '#ff6b6b',
    short: 'k8s-aibom',
    title: 'Google Cloud k8s-aibom',
    language: 'Go',
    summary:
      'Additions to the tool that generates AI bills of materials for Kubernetes workloads: MLServer detection, runtime version tags, KServe predictor models, and dataset storage sources.',
    mergedPrs: [
      { number: 499, merged: '2026-12-28', title: 'Record the storage behind training and evaluation datasets' },
      { number: 497, merged: '2026-12-27', title: 'Read the model from KServe predictor args and env' },
      { number: 495, merged: '2026-12-26', title: 'Record the runtime version for post-release, rc and multi-suffix tags' },
      { number: 483, merged: '2026-12-23', title: 'Detect the seldonio/mlserver inference server' },
    ],
  },
];

export const MERGED_PR_COUNT = OPEN_SOURCE_CONTRIBUTIONS.reduce(
  (total, project) => total + project.mergedPrs.length,
  0,
);

const mergedTag = (repo: string) => {
  const project = OPEN_SOURCE_CONTRIBUTIONS.find((item) => item.repo === repo);
  return `${project?.mergedPrs.length ?? 0} merged PRs`;
};

// Projects with open PRs and nothing merged yet. Move one up once a PR lands.
export const OPEN_SOURCE_IN_REVIEW = [
  { name: 'Kubernetes', repo: 'kubernetes/kubernetes' },
  { name: 'Apache Airflow', repo: 'apache/airflow' },
  { name: 'Apache Polaris', repo: 'apache/polaris' },
  { name: 'OpenTelemetry Collector', repo: 'open-telemetry/opentelemetry-collector-contrib' },
  { name: 'Jaeger', repo: 'jaegertracing/jaeger' },
  { name: 'Jaeger UI', repo: 'jaegertracing/jaeger-ui' },
  { name: 'Kubeflow Trainer', repo: 'kubeflow/trainer' },
  { name: 'Kubeflow Hub', repo: 'kubeflow/hub' },
  { name: 'OpenKruise', repo: 'openkruise/kruise' },
  { name: 'Meshery', repo: 'meshery/meshery' },
  { name: 'NVIDIA NemoClaw', repo: 'NVIDIA/NemoClaw' },
  { name: 'NVIDIA Nomos', repo: 'NVIDIA/Nomos' },
  { name: 'Microsoft PyRIT', repo: 'microsoft/PyRIT' },
  { name: 'Agent Governance Toolkit', repo: 'microsoft/agent-governance-toolkit' },
  { name: 'Google ADK', repo: 'google/adk-python' },
  { name: 'SymPy', repo: 'sympy/sympy' },
  { name: 'OpenClaw', repo: 'openclaw/openclaw' },
];

export const TELEMETRY_METRICS = [
  {
    label: 'Merged upstream PRs',
    value: `${MERGED_PR_COUNT}`,
    detail: `Across ${OPEN_SOURCE_CONTRIBUTIONS.length} open-source projects`,
  },
  { label: 'DSA problems solved', value: '1,000+', detail: 'Codolio Verified' },
  { label: 'LeetCode Knight', value: '1912', detail: 'Global Rank 473 (BW 162)' },
  { label: 'Codeforces Specialist', value: '1448', detail: 'Global Rank 926 (R1069)' },
  { label: 'Production APIs', value: '20+', detail: 'Integrated at HireNeuron' },
];

export const OFFERS_AND_CREDENTIALS = [
  {
    type: 'Job Offer',
    org: 'Fidelity International',
    tag: 'Job offer',
    accent: 'cyan',
    description: 'Received a full-time technology job offer from a global investment & financial services leader.',
  },
  {
    type: 'Job Offer',
    org: 'Roinet Solutions',
    tag: 'Job offer, Forward Deployed Engineer',
    accent: 'emerald',
    description: 'Received a job offer for a Forward Deployed Engineer role, recognizing full-stack systems and production problem-solving rigor.',
  },
  {
    type: 'Open Source',
    org: 'Apache Iceberg',
    tag: mergedTag('apache/iceberg-python'),
    accent: 'cyan',
    description: 'Merged upstream pull requests into PyIceberg, the Python implementation of Apache Iceberg.',
  },
  {
    type: 'Open Source',
    org: 'Kubernetes SIGs',
    tag: mergedTag('kubernetes-sigs/inference-perf'),
    accent: 'indigo',
    description: 'Merged upstream pull requests into inference-perf, the GenAI inference benchmarking tool.',
  },
  {
    type: 'Open Source',
    org: 'Microsoft Agent Framework',
    tag: mergedTag('microsoft/agent-framework'),
    accent: 'indigo',
    description: 'Merged upstream pull requests into Microsoft’s multi-agent orchestration framework.',
  },
  {
    type: 'Open Source',
    org: 'NVIDIA NeMo Relay',
    tag: mergedTag('NVIDIA/NeMo-Relay'),
    accent: 'emerald',
    description: 'Merged upstream pull requests into NVIDIA’s multi-language agent runtime.',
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
    tagline: 'Distributed multi-agent AI platform',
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
      'Full-stack multi-agent AI platform on a microservices architecture, with an API gateway and independently deployable Authentication, Billing, Agent and Chat services.',
    architecturePillars: [
      {
        title: 'Microservices and API gateway',
        detail:
          'Independently deployable Auth, Billing, Agent, and Chat services for fault isolation, clean domain boundaries, and horizontal scalability.',
      },
      {
        title: 'AWS ECS, ECR and S3 pipeline',
        detail:
          'Containerized backend microservices on AWS ECS via Docker images in AWS ECR, with AWS S3 for persistent URL-secured AI assets (PDFs, decks, images).',
      },
      {
        title: 'Redis caching and rate limiting',
        detail:
          'Firebase Authentication paired with Redis-based auth caching and distributed rate limiting for low-latency, high-throughput API protection.',
      },
      {
        title: 'Monetization and plan gating',
        detail:
          'End-to-end subscription and billing workflows powered by Razorpay with plan-based access control across platform agents.',
      },
    ],
  },
  {
    id: 'hackaway-2025',
    name: 'Hackaway 2025 winner',
    tagline: 'Real-time productivity monitoring system',
    featured: false,
    stack: ['React', 'Node.js', 'Real-Time Telemetry', 'WebSockets'],
    summary:
      'Built and shipped a real-time productivity monitoring system in a 16-hour hackathon and won 1st place overall.',
  },
  {
    id: 'nxp-aim-2025',
    name: 'NXP AIM 2025',
    tagline: 'Artificial Intelligence in Mobility, top 50 in India',
    featured: false,
    stack: ['Python', 'AI / ML', 'Computer Vision', 'Edge Mobility'],
    summary:
      'Selected as Regional Finalist (Top 50 teams across India) in NXP’s national Artificial Intelligence in Mobility competition.',
  },
  {
    id: 'robolution-platform',
    name: 'Robolution BIT Mesra',
    tagline: 'Official robotics club web platform',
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
    badge: 'Problems solved',
    rating: '1,000+',
    highlight: 'Verified DSA and competitive programming profile',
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
    category: 'Frameworks and AI',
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
    category: 'Data, cloud and DevOps',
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
    category: 'CS fundamentals',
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
    score: 'CGPA 8.31 / 10',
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
