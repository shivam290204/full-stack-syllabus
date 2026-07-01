export type ModuleSection = {
  title?: string
  topics: string[]
}

export type StudyModule = {
  id: number
  title: string
  sections: ModuleSection[]
}

export const syllabusModules: StudyModule[] = [
  {
    id: 0,
    title: 'Computer Fundamentals',
    sections: [
      {
        title: 'Computer Basics',
        topics: [
          'Computer Architecture',
          'CPU',
          'RAM',
          'ROM',
          'Cache Memory',
          'Motherboard',
          'Storage Devices',
          'Binary Number System',
          'Data Representation',
          'Input Output Devices',
          'BIOS & UEFI',
        ],
      },
      {
        title: 'Operating System',
        topics: [
          'Process',
          'Thread',
          'Scheduling',
          'Deadlock',
          'Paging',
          'Segmentation',
          'Virtual Memory',
          'File System',
          'Synchronization',
          'Mutex',
          'Semaphore',
          'Inter Process Communication',
        ],
      },
      {
        title: 'Networking',
        topics: [
          'OSI Model',
          'TCP/IP',
          'HTTP',
          'HTTPS',
          'SSL/TLS',
          'DNS',
          'DHCP',
          'FTP',
          'SMTP',
          'POP3',
          'IMAP',
          'SSH',
          'Telnet',
          'WebSocket',
          'REST',
          'GraphQL',
          'gRPC',
          'HTTP2',
          'HTTP3',
          'Cookies',
          'Sessions',
          'CORS',
          'CDN',
          'Reverse Proxy',
          'Load Balancer',
        ],
      },
    ],
  },
  {
    id: 1,
    title: 'Programming Fundamentals',
    sections: [
      {
        title: 'JavaScript',
        topics: [
          'Variables',
          'Data Types',
          'Operators',
          'Expressions',
          'Control Statements',
          'Loops',
          'Functions',
          'Scope',
          'Hoisting',
          'Closures',
          'Lexical Scope',
          'Objects',
          'Arrays',
          'String Methods',
          'Number Methods',
          'Date',
          'Math',
          'JSON',
          'Error Handling',
          'Promises',
          'Async Await',
          'Fetch API',
          'Event Loop',
          'Call Stack',
          'Memory Heap',
          'Garbage Collection',
          'Modules',
          'Classes',
          'OOP',
          'Functional Programming',
          'Prototype',
          'Prototype Chain',
          'this Keyword',
          'call',
          'apply',
          'bind',
          'Currying',
          'Debouncing',
          'Throttling',
          'Generators',
          'Iterators',
          'Symbols',
          'Maps',
          'Sets',
          'WeakMap',
          'WeakSet',
          'Proxy',
          'Reflect',
          'Optional Chaining',
          'Nullish Coalescing',
        ],
      },
    ],
  },
  {
    id: 2,
    title: 'TypeScript',
    sections: [
      {
        topics: [
          'Types',
          'Interfaces',
          'Type Aliases',
          'Union',
          'Intersection',
          'Enums',
          'Tuples',
          'Generics',
          'Decorators',
          'Utility Types',
          'Namespaces',
          'Modules',
          'Type Guards',
          'Type Narrowing',
          'Advanced Types',
        ],
      },
    ],
  },
  {
    id: 3,
    title: 'HTML',
    sections: [
      {
        topics: [
          'HTML Structure',
          'Semantic Tags',
          'Forms',
          'Tables',
          'Lists',
          'Media',
          'Audio',
          'Video',
          'Canvas',
          'SVG',
          'Accessibility',
          'SEO HTML',
          'Meta Tags',
          'iframe',
        ],
      },
    ],
  },
  {
    id: 4,
    title: 'CSS',
    sections: [
      {
        topics: [
          'Selectors',
          'Box Model',
          'Position',
          'Display',
          'Float',
          'Flexbox',
          'Grid',
          'Animation',
          'Transition',
          'Transform',
          'Variables',
          'Responsive Design',
          'Media Queries',
          'Container Queries',
          'CSS Functions',
          'Specificity',
          'Cascade',
          'BEM',
          'CSS Architecture',
          'Tailwind CSS',
          'Bootstrap',
        ],
      },
    ],
  },
  {
    id: 5,
    title: 'Browser APIs',
    sections: [
      {
        topics: [
          'DOM',
          'BOM',
          'LocalStorage',
          'SessionStorage',
          'IndexedDB',
          'Cookies',
          'Cache API',
          'Geolocation',
          'Clipboard API',
          'Drag Drop API',
          'History API',
          'Fullscreen API',
          'Notification API',
          'Service Worker',
          'Web Worker',
          'Shared Worker',
          'Broadcast Channel',
          'WebRTC',
          'WebGL',
          'Canvas API',
          'Web Audio API',
          'Web Components',
        ],
      },
    ],
  },
  {
    id: 6,
    title: 'React',
    sections: [
      {
        topics: [
          'JSX',
          'Components',
          'Props',
          'State',
          'Events',
          'Conditional Rendering',
          'Lists',
          'Forms',
          'Hooks',
          'useState',
          'useEffect',
          'useRef',
          'useMemo',
          'useCallback',
          'useReducer',
          'useContext',
          'Custom Hooks',
          'React Router',
          'Lazy Loading',
          'Suspense',
          'Error Boundaries',
          'Portals',
          'Higher Order Components',
          'Render Props',
          'Context API',
          'Redux',
          'Redux Toolkit',
          'Zustand',
          'TanStack Query',
          'SSR',
          'CSR',
          'SSG',
          'ISR',
          'Hydration',
          'React Performance',
          'React Testing',
        ],
      },
    ],
  },
  {
    id: 7,
    title: 'Next.js',
    sections: [
      {
        topics: [
          'App Router',
          'Pages Router',
          'Routing',
          'Layout',
          'Middleware',
          'API Routes',
          'Authentication',
          'Metadata',
          'Server Components',
          'Client Components',
          'Image Optimization',
          'Deployment',
        ],
      },
    ],
  },
  {
    id: 8,
    title: 'Backend (Node.js)',
    sections: [
      {
        topics: [
          'Node Architecture',
          'V8 Engine',
          'Event Loop',
          'Streams',
          'Buffers',
          'Events',
          'File System',
          'Path',
          'Process',
          'Child Process',
          'Worker Threads',
          'Cluster',
          'Timers',
          'Environment Variables',
          'Package Management',
          'npm',
          'pnpm',
          'yarn',
        ],
      },
    ],
  },
  {
    id: 9,
    title: 'Express.js',
    sections: [
      {
        topics: [
          'Routing',
          'Middleware',
          'Controllers',
          'Services',
          'MVC',
          'Validation',
          'Error Handling',
          'Authentication',
          'Authorization',
          'REST APIs',
          'File Upload',
          'Logging',
          'Security',
          'Pagination',
          'Filtering',
          'Sorting',
          'Search',
          'Rate Limiting',
        ],
      },
    ],
  },
  {
    id: 10,
    title: 'NestJS',
    sections: [
      {
        topics: [
          'Modules',
          'Controllers',
          'Providers',
          'Dependency Injection',
          'Pipes',
          'Guards',
          'Interceptors',
          'Filters',
          'Validation',
          'Testing',
          'Microservices',
        ],
      },
    ],
  },
  {
    id: 11,
    title: 'Database',
    sections: [
      {
        title: 'SQL',
        topics: [
          'PostgreSQL',
          'MySQL',
          'SQLite',
          'CRUD',
          'Joins',
          'Views',
          'Triggers',
          'Procedures',
          'Functions',
          'Transactions',
          'ACID',
          'Indexing',
          'Query Optimization',
          'Partitioning',
          'Replication',
          'Backup',
        ],
      },
      {
        title: 'MongoDB',
        topics: [
          'CRUD',
          'Aggregation',
          'Indexes',
          'Transactions',
          'Replication',
          'Sharding',
          'Atlas',
        ],
      },
    ],
  },
  {
    id: 12,
    title: 'ORM',
    sections: [
      {
        topics: ['Prisma', 'Mongoose', 'Sequelize', 'TypeORM', 'Drizzle ORM'],
      },
    ],
  },
  {
    id: 13,
    title: 'Authentication',
    sections: [
      {
        topics: [
          'JWT',
          'OAuth',
          'OAuth2',
          'OpenID Connect',
          'Sessions',
          'Cookies',
          'RBAC',
          'ABAC',
          'MFA',
          'Password Reset',
          'Email Verification',
        ],
      },
    ],
  },
  {
    id: 14,
    title: 'Security',
    sections: [
      {
        topics: [
          'OWASP Top 10',
          'XSS',
          'CSRF',
          'SSRF',
          'SQL Injection',
          'NoSQL Injection',
          'CSP',
          'Helmet',
          'CORS',
          'bcrypt',
          'Argon2',
          'Rate Limiting',
          'Input Validation',
        ],
      },
    ],
  },
  {
    id: 15,
    title: 'Caching',
    sections: [
      {
        topics: ['Redis', 'Memory Cache', 'CDN Cache', 'Browser Cache'],
      },
    ],
  },
  {
    id: 16,
    title: 'Real Time',
    sections: [
      {
        topics: ['WebSocket', 'Socket.io', 'SSE'],
      },
    ],
  },
  {
    id: 17,
    title: 'Message Queue',
    sections: [
      {
        topics: ['BullMQ', 'RabbitMQ', 'Kafka', 'Redis Queue'],
      },
    ],
  },
  {
    id: 18,
    title: 'Search',
    sections: [
      {
        topics: ['Elasticsearch', 'Meilisearch', 'Algolia'],
      },
    ],
  },
  {
    id: 19,
    title: 'Storage',
    sections: [
      {
        topics: ['Cloudinary', 'AWS S3', 'Firebase Storage', 'MinIO'],
      },
    ],
  },
  {
    id: 20,
    title: 'Payments',
    sections: [
      {
        topics: ['Stripe', 'Razorpay', 'PayPal', 'Webhooks'],
      },
    ],
  },
  {
    id: 21,
    title: 'Email',
    sections: [
      {
        topics: ['Nodemailer', 'SMTP', 'SendGrid', 'Mailgun', 'Resend'],
      },
    ],
  },
  {
    id: 22,
    title: 'Testing',
    sections: [
      {
        topics: [
          'Jest',
          'Vitest',
          'Supertest',
          'Cypress',
          'Playwright',
          'React Testing Library',
          'Unit Testing',
          'Integration Testing',
          'End-to-End Testing',
        ],
      },
    ],
  },
  {
    id: 23,
    title: 'Git',
    sections: [
      {
        topics: [
          'Git',
          'GitHub',
          'GitLab',
          'Bitbucket',
          'Branching',
          'Merge',
          'Rebase',
          'Cherry Pick',
          'Stash',
          'Tags',
          'Releases',
        ],
      },
    ],
  },
  {
    id: 24,
    title: 'Linux',
    sections: [
      {
        topics: [
          'Shell',
          'Bash',
          'SSH',
          'File Permissions',
          'Cron Jobs',
          'Systemctl',
          'Process Management',
          'Networking Commands',
        ],
      },
    ],
  },
  {
    id: 25,
    title: 'Docker',
    sections: [
      {
        topics: ['Images', 'Containers', 'Dockerfile', 'Docker Compose', 'Networks', 'Volumes', 'Multi-stage Builds'],
      },
    ],
  },
  {
    id: 26,
    title: 'Kubernetes',
    sections: [
      {
        topics: ['Pods', 'Deployments', 'ReplicaSets', 'Services', 'ConfigMaps', 'Secrets', 'Ingress', 'Helm'],
      },
    ],
  },
  {
    id: 27,
    title: 'Nginx',
    sections: [
      {
        topics: ['Reverse Proxy', 'Load Balancing', 'SSL', 'Static Files', 'Compression'],
      },
    ],
  },
  {
    id: 28,
    title: 'Cloud',
    sections: [
      {
        title: 'AWS',
        topics: [
          'EC2',
          'S3',
          'RDS',
          'IAM',
          'Lambda',
          'ECS',
          'EKS',
          'CloudFront',
          'API Gateway',
          'Route53',
          'CloudWatch',
          'SNS',
          'SQS',
          'Secrets Manager',
        ],
      },
    ],
  },
  {
    id: 29,
    title: 'CI/CD',
    sections: [
      {
        topics: ['GitHub Actions', 'Jenkins', 'GitLab CI', 'Docker Pipeline'],
      },
    ],
  },
  {
    id: 30,
    title: 'Monitoring',
    sections: [
      {
        topics: ['Morgan', 'Winston', 'Pino', 'Prometheus', 'Grafana', 'ELK Stack', 'OpenTelemetry', 'Sentry'],
      },
    ],
  },
  {
    id: 31,
    title: 'Performance',
    sections: [
      {
        topics: ['Code Splitting', 'Lazy Loading', 'Tree Shaking', 'Compression', 'CDN', 'Query Optimization', 'Image Optimization'],
      },
    ],
  },
  {
    id: 32,
    title: 'Software Engineering',
    sections: [
      {
        topics: ['SOLID', 'DRY', 'KISS', 'YAGNI', 'Clean Code', 'Refactoring', 'Code Smells'],
      },
    ],
  },
  {
    id: 33,
    title: 'Design Patterns',
    sections: [
      {
        topics: ['Singleton', 'Factory', 'Builder', 'Adapter', 'Observer', 'Strategy', 'Decorator', 'Command', 'Proxy', 'Repository', 'MVC', 'MVVM'],
      },
    ],
  },
  {
    id: 34,
    title: 'Architecture',
    sections: [
      {
        topics: ['Monolith', 'Microservices', 'Clean Architecture', 'Hexagonal', 'Onion', 'Event Driven', 'CQRS', 'Event Sourcing', 'Domain Driven Design'],
      },
    ],
  },
  {
    id: 35,
    title: 'System Design',
    sections: [
      {
        topics: ['Scalability', 'High Availability', 'CAP Theorem', 'Consistent Hashing', 'Replication', 'Sharding', 'Load Balancing', 'API Gateway', 'Caching', 'CDN', 'Distributed Systems'],
      },
    ],
  },
  {
    id: 36,
    title: 'Build Tools',
    sections: [
      {
        topics: ['Vite', 'Webpack', 'Babel', 'SWC', 'ESLint', 'Prettier', 'Husky', 'Lint Staged'],
      },
    ],
  },
  {
    id: 37,
    title: 'Deployment',
    sections: [
      {
        topics: ['Vercel', 'Netlify', 'Render', 'Railway', 'AWS', 'DigitalOcean', 'VPS', 'PM2'],
      },
    ],
  },
  {
    id: 38,
    title: 'Mobile & Desktop (Optional)',
    sections: [
      {
        topics: ['React Native', 'Electron', 'Capacitor'],
      },
    ],
  },
  {
    id: 39,
    title: 'Accessibility',
    sections: [
      {
        topics: ['WCAG', 'ARIA', 'Keyboard Navigation', 'Screen Readers'],
      },
    ],
  },
  {
    id: 40,
    title: 'SEO',
    sections: [
      {
        topics: ['Metadata', 'Structured Data', 'Sitemap', 'robots.txt', 'Canonical Tags', 'Open Graph', 'Core Web Vitals'],
      },
    ],
  },
  {
    id: 41,
    title: 'Progressive Web Apps',
    sections: [
      {
        topics: ['Manifest', 'Offline Support', 'Service Workers', 'Push Notifications'],
      },
    ],
  },
  {
    id: 42,
    title: 'AI Integration',
    sections: [
      {
        topics: ['OpenAI API', 'Gemini API', 'Hugging Face', 'Vector Databases', 'RAG Basics'],
      },
    ],
  },
  {
    id: 43,
    title: 'Computer Science',
    sections: [
      {
        topics: ['Data Structures', 'Algorithms', 'OOP', 'DBMS', 'Operating Systems', 'Computer Networks', 'Compiler Basics'],
      },
    ],
  },
  {
    id: 44,
    title: 'Development Practices',
    sections: [
      {
        topics: ['Agile', 'Scrum', 'Jira', 'Confluence', 'Code Reviews', 'Pull Requests', 'Documentation'],
      },
    ],
  },
  {
    id: 45,
    title: 'Soft Skills',
    sections: [
      {
        topics: ['Communication', 'Problem Solving', 'Debugging', 'Technical Writing', 'Time Management'],
      },
    ],
  },
  {
    id: 46,
    title: 'Advanced Backend Engineering',
    sections: [
      {
        title: 'Node.js Internals',
        topics: [
          'Node.js Architecture',
          'Single Thread vs Multi Thread',
          'Event Loop Phases',
          'libuv',
          'V8 JavaScript Engine',
          'Memory Management',
          'Garbage Collection',
          'Call Stack',
          'Callback Queue',
          'Microtask Queue',
          'Macrotask Queue',
          'Streams Internals',
          'Buffers Internals',
          'EventEmitter Internals',
          'Worker Threads',
          'Cluster Module',
          'Child Processes',
          'Native Addons (N-API)',
        ],
      },
      {
        title: 'API Design',
        topics: [
          'REST Best Practices',
          'Richardson Maturity Model',
          'API Versioning',
          'Idempotency',
          'Pagination',
          'Cursor Pagination',
          'Offset Pagination',
          'Filtering',
          'Sorting',
          'Searching',
          'API Rate Limiting',
          'API Throttling',
          'API Gateway',
          'API Documentation',
          'OpenAPI Specification',
          'Swagger Advanced',
          'Postman Collections',
        ],
      },
      {
        title: 'Error Handling',
        topics: [
          'Global Error Handler',
          'Custom Error Classes',
          'HTTP Error Codes',
          'Logging Errors',
          'Validation Errors',
          'Retry Mechanisms',
          'Graceful Shutdown',
          'Circuit Breaker Pattern',
        ],
      },
      {
        title: 'Backend Performance',
        topics: [
          'Memory Leak Detection',
          'CPU Profiling',
          'Heap Snapshots',
          'Performance Hooks',
          'Event Loop Monitoring',
          'Compression',
          'Gzip',
          'Brotli',
          'Database Connection Pooling',
          'Query Optimization',
          'Caching Strategies',
          'Streaming Responses',
        ],
      },
      {
        title: 'Scalability',
        topics: [
          'Horizontal Scaling',
          'Vertical Scaling',
          'Stateless APIs',
          'Sticky Sessions',
          'Load Balancing',
          'Reverse Proxy',
          'Database Scaling',
          'Read Replicas',
          'Sharding',
          'CDN Integration',
        ],
      },
      {
        title: 'File Handling',
        topics: [
          'File Upload',
          'Multipart Form Data',
          'Streaming Upload',
          'Streaming Download',
          'Image Compression',
          'Image Optimization',
          'File Validation',
          'Virus Scanning',
          'Chunk Uploads',
        ],
      },
      {
        title: 'Scheduling',
        topics: ['Cron Jobs', 'Scheduled Tasks', 'Delayed Jobs', 'Background Workers', 'Queue Workers'],
      },
      {
        title: 'Logging',
        topics: [
          'Morgan',
          'Winston',
          'Pino',
          'Log Rotation',
          'Structured Logging',
          'Correlation IDs',
          'Request IDs',
          'Audit Logs',
        ],
      },
      {
        title: 'Security',
        topics: [
          'Secret Management',
          'Environment Variables',
          'API Keys',
          'Token Rotation',
          'Session Security',
          'Cookie Security',
          'CORS Policies',
          'Helmet Advanced',
          'CSP Headers',
          'HSTS',
          'Secure Headers',
        ],
      },
      {
        title: 'Production Deployment',
        topics: [
          'PM2',
          'Zero Downtime Deployment',
          'Blue-Green Deployment',
          'Rolling Deployment',
          'Canary Deployment',
          'Health Checks',
          'Readiness Probes',
          'Liveness Probes',
        ],
      },
      {
        title: 'Backend Best Practices',
        topics: [
          'Layered Architecture',
          'Repository Pattern',
          'Service Layer Pattern',
          'Dependency Injection',
          'SOLID Principles',
          'Clean Architecture',
          'Modular Architecture',
          'Code Organization',
          'Environment Configuration',
          'Twelve-Factor App Methodology',
        ],
      },
    ],
  },
  {
    id: 47,
    title: 'Advanced Frontend Engineering',
    sections: [
      {
        title: 'Browser Rendering',
        topics: [
          'Critical Rendering Path',
          'DOM Tree',
          'CSSOM Tree',
          'Render Tree',
          'Layout',
          'Reflow',
          'Repaint',
          'Compositing',
          'GPU Rendering',
          'Paint Optimization',
        ],
      },
      {
        title: 'JavaScript Engine',
        topics: [
          'V8 Engine',
          'SpiderMonkey',
          'JavaScript Parsing',
          'JIT Compilation',
          'Hidden Classes',
          'Inline Caching',
          'Garbage Collection',
          'Memory Leaks',
        ],
      },
      {
        title: 'React Internals',
        topics: [
          'Fiber Architecture',
          'Reconciliation',
          'Virtual DOM',
          'Diffing Algorithm',
          'Scheduling',
          'Concurrent Rendering',
          'React Compiler',
          'React Server Components',
          'Suspense Internals',
          'Hydration',
          'Selective Hydration',
        ],
      },
      {
        title: 'State Management',
        topics: [
          'Redux Architecture',
          'Redux Toolkit Advanced',
          'Zustand',
          'MobX',
          'Recoil',
          'Jotai',
          'TanStack Query',
          'Apollo Client',
          'SWR',
        ],
      },
      {
        title: 'Advanced CSS',
        topics: [
          'CSS Architecture',
          'BEM',
          'SMACSS',
          'OOCSS',
          'Atomic CSS',
          'CSS Modules',
          'Styled Components',
          'Emotion',
          'CSS Variables',
          'CSS Layers',
        ],
      },
      {
        title: 'Frontend Performance',
        topics: [
          'Bundle Optimization',
          'Code Splitting',
          'Tree Shaking',
          'Lazy Loading',
          'Dynamic Imports',
          'Memoization',
          'Image Optimization',
          'Font Optimization',
          'Lighthouse Optimization',
          'Core Web Vitals',
        ],
      },
      {
        title: 'Progressive Web Apps',
        topics: ['Manifest', 'Offline Support', 'Service Workers', 'Workbox', 'Background Sync', 'Push Notifications'],
      },
      {
        title: 'Browser APIs',
        topics: [
          'IndexedDB',
          'Cache API',
          'Web Workers',
          'Shared Workers',
          'BroadcastChannel',
          'Notifications',
          'Clipboard',
          'WebRTC',
          'WebGL',
          'WebGPU',
          'Web Audio',
          'Geolocation',
        ],
      },
      {
        title: 'Accessibility',
        topics: [
          'WCAG',
          'ARIA',
          'Semantic HTML',
          'Keyboard Navigation',
          'Screen Readers',
          'Color Contrast',
          'Focus Management',
        ],
      },
      {
        title: 'SEO',
        topics: [
          'Technical SEO',
          'Metadata',
          'Open Graph',
          'Structured Data',
          'JSON-LD',
          'Sitemap',
          'robots.txt',
          'Canonical URLs',
        ],
      },
      {
        title: 'Frontend Security',
        topics: [
          'XSS Prevention',
          'CSP',
          'Secure Cookies',
          'CSRF Protection',
          'Trusted Types',
          'Content Sanitization',
        ],
      },
      {
        title: 'Frontend Testing',
        topics: [
          'React Testing Library',
          'Vitest',
          'Jest',
          'Cypress',
          'Playwright',
          'Visual Regression Testing',
        ],
      },
      {
        title: 'Module Project',
        topics: [
          'Authentication',
          'SSR',
          'SEO',
          'PWA',
          'Responsive UI',
          'Accessibility',
          'State Management',
          'Testing',
          'Performance Score 95+',
        ],
      },
    ],
  },
  {
    id: 48,
    title: 'DevOps & Infrastructure Engineering',
    sections: [
      {
        title: 'Linux Administration',
        topics: [
          'File System',
          'Users & Groups',
          'Permissions',
          'SSH',
          'Cron',
          'Networking',
          'Package Managers',
          'Process Management',
          'Shell Scripting',
        ],
      },
      {
        title: 'Git Advanced',
        topics: ['Git Flow', 'Git Hooks', 'Cherry Pick', 'Rebase', 'Squash', 'Tags', 'Release Management', 'Monorepos'],
      },
      {
        title: 'Docker Advanced',
        topics: [
          'Images',
          'Layers',
          'Multi-stage Builds',
          'BuildKit',
          'Docker Compose',
          'Networks',
          'Volumes',
          'Secrets',
          'Docker Swarm',
        ],
      },
      {
        title: 'Kubernetes',
        topics: [
          'Pods',
          'ReplicaSets',
          'Deployments',
          'Services',
          'ConfigMaps',
          'Secrets',
          'StatefulSets',
          'DaemonSets',
          'Jobs',
          'CronJobs',
          'Ingress',
          'Network Policies',
          'Autoscaling',
          'Helm',
        ],
      },
      {
        title: 'NGINX',
        topics: ['Reverse Proxy', 'Load Balancing', 'SSL/TLS', 'HTTP/2', 'Gzip', 'Brotli', 'Caching', 'URL Rewriting'],
      },
      {
        title: 'Cloud Computing',
        topics: ['AWS', 'Azure', 'Google Cloud'],
      },
      {
        title: 'AWS',
        topics: [
          'EC2',
          'S3',
          'RDS',
          'VPC',
          'IAM',
          'ECS',
          'EKS',
          'Lambda',
          'API Gateway',
          'Route 53',
          'CloudFront',
          'CloudWatch',
          'SNS',
          'SQS',
          'Secrets Manager',
        ],
      },
      {
        title: 'Azure',
        topics: ['Virtual Machines', 'Blob Storage', 'App Services', 'Azure Functions'],
      },
      {
        title: 'Google Cloud',
        topics: ['Compute Engine', 'Cloud Storage', 'Cloud Run', 'Cloud Functions'],
      },
      {
        title: 'CI/CD',
        topics: ['GitHub Actions', 'GitLab CI/CD', 'Jenkins', 'CircleCI', 'Azure DevOps', 'Build Pipelines', 'Release Pipelines'],
      },
      {
        title: 'Infrastructure as Code',
        topics: ['Terraform', 'Pulumi', 'CloudFormation', 'Ansible'],
      },
      {
        title: 'Monitoring',
        topics: ['Prometheus', 'Grafana', 'OpenTelemetry', 'ELK Stack', 'Loki', 'Jaeger', 'Zipkin', 'Sentry'],
      },
      {
        title: 'Production Deployments',
        topics: ['Blue-Green Deployment', 'Canary Deployment', 'Rolling Updates', 'Rollbacks', 'Zero Downtime Deployment', 'Health Checks', 'Readiness Probes', 'Liveness Probes'],
      },
      {
        title: 'Networking for DevOps',
        topics: ['DNS', 'TCP/IP', 'VPN', 'Firewalls', 'Reverse Proxy', 'CDN', 'SSL Certificates', 'Load Balancers'],
      },
      {
        title: 'Security',
        topics: ['Secret Management', 'Vault', 'Image Scanning', 'Container Security', 'Kubernetes Security', 'DevSecOps', 'IAM Policies'],
      },
      {
        title: 'Backup & Disaster Recovery',
        topics: ['Database Backup', 'Incremental Backup', 'Snapshots', 'Restore Procedures', 'Disaster Recovery Planning', 'High Availability'],
      },
      {
        title: 'Module Project',
        topics: [
          'React + Next.js',
          'Node.js + NestJS',
          'PostgreSQL',
          'Redis',
          'Docker',
          'Kubernetes',
          'NGINX',
          'GitHub Actions',
          'AWS',
          'Monitoring (Prometheus + Grafana)',
          'Logging (ELK)',
          'HTTPS',
          'Custom Domain',
          'Auto Deployment',
          'Automatic Rollback',
        ],
      },
    ],
  },
  {
    id: 49,
    title: 'Distributed Systems Engineering',
    sections: [
      {
        title: 'Fundamentals',
        topics: [
          'What is a Distributed System',
          'Centralized vs Distributed Systems',
          'Scalability',
          'Reliability',
          'Availability',
          'Fault Tolerance',
          'Resilience',
          'Elasticity',
        ],
      },
      {
        title: 'Distributed Computing',
        topics: [
          'Horizontal Scaling',
          'Vertical Scaling',
          'Shared Nothing Architecture',
          'Distributed Transactions',
          'Distributed Locks',
          'Distributed Cache',
          'Distributed Logging',
        ],
      },
      {
        title: 'CAP Theorem',
        topics: [
          'Consistency',
          'Availability',
          'Partition Tolerance',
          'Trade-offs',
          'Strong Consistency',
          'Eventual Consistency',
          'Tunable Consistency',
        ],
      },
      {
        title: 'Data Replication',
        topics: ['Master-Slave', 'Master-Master', 'Read Replicas', 'Write Replicas', 'Leader Election'],
      },
      {
        title: 'Database Sharding',
        topics: ['Horizontal Sharding', 'Vertical Sharding', 'Hash Sharding', 'Range Sharding', 'Directory Sharding'],
      },
      {
        title: 'Consensus Algorithms',
        topics: ['Raft', 'Paxos', 'Leader Election', 'Quorum', 'Gossip Protocol'],
      },
      {
        title: 'Service Discovery',
        topics: ['Eureka', 'Consul', 'etcd', 'ZooKeeper'],
      },
      {
        title: 'API Gateway',
        topics: ['Kong', 'NGINX Gateway', 'AWS API Gateway', 'Authentication', 'Rate Limiting', 'Routing'],
      },
      {
        title: 'Circuit Breaker',
        topics: ['Retry Pattern', 'Timeout', 'Fallback', 'Bulkhead', 'Hystrix Concept', 'Resilience4j Concepts'],
      },
      {
        title: 'Distributed Messaging',
        topics: ['Kafka', 'RabbitMQ', 'Event Bus', 'Event Streaming'],
      },
      {
        title: 'Distributed Cache',
        topics: ['Redis Cluster', 'Redis Sentinel', 'Hazelcast'],
      },
      {
        title: 'Project',
        topics: ['Build a scalable URL Shortener capable of handling millions of requests.'],
      },
    ],
  },
  {
    id: 50,
    title: 'Software Architecture',
    sections: [
      {
        title: 'Architectural Styles',
        topics: [
          'Monolithic',
          'Layered Architecture',
          'Clean Architecture',
          'Onion Architecture',
          'Hexagonal Architecture',
          'MVC',
          'MVVM',
          'Modular Monolith',
        ],
      },
      {
        title: 'Enterprise Patterns',
        topics: [
          'Repository Pattern',
          'Unit of Work',
          'Dependency Injection',
          'Service Layer',
          'Factory Pattern',
          'Builder Pattern',
          'Strategy Pattern',
          'Adapter Pattern',
          'Facade Pattern',
          'Observer Pattern',
          'Command Pattern',
          'Decorator Pattern',
          'Singleton',
        ],
      },
      {
        title: 'Domain Driven Design (DDD)',
        topics: [
          'Ubiquitous Language',
          'Entities',
          'Value Objects',
          'Aggregates',
          'Repositories',
          'Domain Services',
          'Application Services',
          'Bounded Context',
          'Context Mapping',
        ],
      },
      {
        title: 'Event Driven Architecture',
        topics: ['Event Producer', 'Event Consumer', 'Event Store', 'Event Bus', 'Event Streaming'],
      },
      {
        title: 'CQRS',
        topics: ['Commands', 'Queries', 'Read Models', 'Write Models'],
      },
      {
        title: 'Event Sourcing',
        topics: ['Event Store', 'Snapshot', 'Replay Events'],
      },
      {
        title: 'Twelve-Factor Apps',
        topics: [
          'Codebase',
          'Dependencies',
          'Config',
          'Backing Services',
          'Build',
          'Release',
          'Run',
          'Processes',
          'Port Binding',
          'Concurrency',
          'Disposability',
          'Dev/Prod Parity',
          'Logs',
          'Admin Processes',
        ],
      },
      {
        title: 'Project',
        topics: ['Design an enterprise ERP architecture using Clean Architecture + DDD + CQRS + Event Sourcing.'],
      },
    ],
  },
  {
    id: 51,
    title: 'Observability & Site Reliability Engineering (SRE)',
    sections: [
      {
        title: 'Logging',
        topics: ['Structured Logging', 'Correlation IDs', 'Log Aggregation', 'Centralized Logging'],
      },
      {
        title: 'Monitoring',
        topics: ['Metrics', 'Dashboards', 'Alerts', 'Thresholds'],
      },
      {
        title: 'Tracing',
        topics: ['Distributed Tracing', 'OpenTelemetry', 'Jaeger', 'Zipkin'],
      },
      {
        title: 'Prometheus',
        topics: ['Exporters', 'Metrics', 'AlertManager'],
      },
      {
        title: 'Grafana',
        topics: ['Dashboards', 'Alerts', 'Data Sources'],
      },
      {
        title: 'ELK Stack',
        topics: ['Elasticsearch', 'Logstash', 'Kibana'],
      },
      {
        title: 'Loki',
        topics: ['Promtail', 'Grafana Loki'],
      },
      {
        title: 'Sentry',
        topics: ['Error Tracking', 'Performance Monitoring'],
      },
      {
        title: 'SRE Concepts',
        topics: ['SLA', 'SLO', 'SLI', 'Error Budget', 'Incident Response', 'Runbooks', 'Postmortem Analysis'],
      },
      {
        title: 'Chaos Engineering',
        topics: ['Fault Injection', 'Chaos Monkey', 'Resilience Testing'],
      },
      {
        title: 'Project',
        topics: ['Monitor a production Kubernetes cluster with Prometheus, Grafana, ELK, and OpenTelemetry.'],
      },
    ],
  },
  {
    id: 52,
    title: 'Advanced Cloud Engineering',
    sections: [
      {
        title: 'AWS Advanced',
        topics: [
          'VPC',
          'Subnets',
          'NAT Gateway',
          'Internet Gateway',
          'Route Tables',
          'Security Groups',
          'Network ACL',
          'IAM Roles',
          'IAM Policies',
          'ECS',
          'EKS',
          'Fargate',
          'Lambda',
          'DynamoDB',
          'Aurora',
          'ElastiCache',
          'CloudFormation',
          'CDK',
          'Systems Manager',
          'KMS',
          'WAF',
          'Shield',
          'Organizations',
          'CloudTrail',
          'Config',
        ],
      },
      {
        title: 'Azure',
        topics: ['AKS', 'Azure Functions', 'Azure DevOps', 'Azure SQL', 'Azure Monitor'],
      },
      {
        title: 'Google Cloud',
        topics: ['GKE', 'Cloud Functions', 'BigQuery', 'Pub/Sub', 'Cloud SQL'],
      },
      {
        title: 'Multi-Cloud',
        topics: ['Hybrid Cloud', 'Disaster Recovery', 'Multi-Region Deployment', 'Failover'],
      },
      {
        title: 'Project',
        topics: ['Deploy a globally distributed full-stack application across multiple cloud regions with automated scaling and disaster recovery.'],
      },
    ],
  },
  {
    id: 53,
    title: 'Advanced Security Engineering',
    sections: [
      {
        title: 'Web Security Fundamentals',
        topics: ['CIA Triad', 'Threat Modeling', 'Security by Design', 'Secure SDLC', 'Defense in Depth', 'Zero Trust Architecture'],
      },
      {
        title: 'Authentication Security',
        topics: ['JWT Internals', 'OAuth 2.0 Flows', 'OpenID Connect', 'SAML', 'MFA', 'Passkeys (WebAuthn)', 'FIDO2'],
      },
      {
        title: 'Web Vulnerabilities',
        topics: ['Broken Access Control', 'Cryptographic Failures', 'Injection', 'Insecure Design', 'Security Misconfiguration', 'Vulnerable Components', 'Authentication Failures', 'Software Integrity Failures', 'Logging Failures', 'SSRF'],
      },
      {
        title: 'Common Attacks',
        topics: ['SQL Injection', 'NoSQL Injection', 'XSS', 'CSRF', 'XXE', 'Clickjacking', 'Session Hijacking', 'MITM', 'Command Injection', 'Directory Traversal', 'File Inclusion', 'Deserialization Attacks'],
      },
      {
        title: 'Secure Coding',
        topics: ['Input Validation', 'Output Encoding', 'Password Hashing', 'Salting', 'Peppering', 'Secure Cookies', 'CSP', 'HSTS', 'CORS', 'Rate Limiting'],
      },
      {
        title: 'Cryptography',
        topics: ['Hashing', 'Encryption', 'Symmetric Encryption', 'Asymmetric Encryption', 'Digital Signatures', 'Certificates', 'PKI', 'TLS Handshake'],
      },
      {
        title: 'API Security',
        topics: ['API Keys', 'JWT', 'OAuth', 'HMAC', 'Webhook Verification', 'API Gateway Security'],
      },
      {
        title: 'Infrastructure Security',
        topics: ['Docker Security', 'Kubernetes Security', 'Secret Management', 'Vault', 'IAM', 'Security Groups', 'WAF'],
      },
      {
        title: 'Security Testing',
        topics: ['Penetration Testing', 'Burp Suite', 'OWASP ZAP', 'Static Analysis', 'Dynamic Analysis', 'Dependency Scanning'],
      },
      {
        title: 'Security Monitoring',
        topics: ['SIEM', 'IDS', 'IPS', 'Audit Logs', 'Threat Detection'],
      },
      {
        title: 'Project',
        topics: ['Build a secure banking backend implementing OWASP Top 10 protections, MFA, OAuth2, encryption, audit logging, and security monitoring.'],
      },
    ],
  },
  {
    id: 54,
    title: 'AI Engineering for Full Stack Developers',
    sections: [
      {
        title: 'AI Fundamentals',
        topics: ['Artificial Intelligence', 'Machine Learning', 'Deep Learning', 'NLP', 'Computer Vision', 'Generative AI'],
      },
      {
        title: 'LLM Fundamentals',
        topics: ['Large Language Models', 'Tokens', 'Embeddings', 'Context Windows', 'Temperature', 'Prompt Engineering'],
      },
      {
        title: 'AI APIs',
        topics: ['OpenAI API', 'Gemini API', 'Anthropic Claude API', 'Grok API', 'Hugging Face Inference API'],
      },
      {
        title: 'Prompt Engineering',
        topics: ['Zero-shot', 'One-shot', 'Few-shot', 'Chain of Thought', 'Structured Output', 'Function Calling'],
      },
      {
        title: 'Embeddings',
        topics: ['Sentence Embeddings', 'Semantic Search', 'Similarity Search'],
      },
      {
        title: 'Vector Databases',
        topics: ['Pinecone', 'Weaviate', 'Milvus', 'Qdrant', 'ChromaDB', 'pgvector'],
      },
      {
        title: 'Retrieval-Augmented Generation (RAG)',
        topics: ['Chunking', 'Indexing', 'Retrieval', 'Re-ranking', 'Context Injection', 'Hybrid Search'],
      },
      {
        title: 'AI Frameworks',
        topics: ['LangChain', 'LangGraph', 'LlamaIndex', 'Haystack'],
      },
      {
        title: 'AI Agents',
        topics: ['Agent Architecture', 'Tool Calling', 'Memory', 'Planning', 'Multi-Agent Systems', 'MCP (Model Context Protocol)'],
      },
      {
        title: 'AI Security',
        topics: ['Prompt Injection', 'Jailbreak Attacks', 'Data Leakage', 'Model Hallucination', 'AI Guardrails'],
      },
      {
        title: 'AI Deployment',
        topics: ['GPU Basics', 'Model Serving', 'vLLM', 'Ollama', 'Inference Optimization'],
      },
      {
        title: 'Projects',
        topics: ['AI Customer Support System', 'AI Coding Assistant', 'AI Document Chat (RAG)', 'AI Resume Analyzer', 'AI Research Assistant'],
      },
    ],
  },
  {
    id: 55,
    title: 'Blockchain & Web3 (Optional)',
    sections: [
      {
        title: 'Blockchain Basics',
        topics: ['Distributed Ledger', 'Blocks', 'Hashing', 'Consensus', 'Mining', 'Nodes'],
      },
      {
        title: 'Cryptography',
        topics: ['SHA', 'Merkle Trees', 'Digital Signatures', 'Wallets', 'Public/Private Keys'],
      },
      {
        title: 'Ethereum',
        topics: ['EVM', 'Gas', 'Accounts', 'Transactions'],
      },
      {
        title: 'Smart Contracts',
        topics: ['Solidity', 'ERC20', 'ERC721', 'ERC1155'],
      },
      {
        title: 'Web3 Development',
        topics: ['ethers.js', 'web3.js', 'WalletConnect', 'MetaMask Integration'],
      },
      {
        title: 'DeFi',
        topics: ['DEX', 'AMM', 'Liquidity Pools', 'Staking'],
      },
      {
        title: 'NFTs',
        topics: ['Minting', 'Metadata', 'Marketplaces'],
      },
      {
        title: 'Security',
        topics: ['Reentrancy', 'Integer Overflow', 'Flash Loan Attacks', 'Smart Contract Auditing'],
      },
      {
        title: 'Project',
        topics: ['Develop a decentralized marketplace with NFT support and MetaMask authentication.'],
      },
    ],
  },
  {
    id: 56,
    title: 'Low-Level Systems & Performance Engineering',
    sections: [
      {
        title: 'Computer Architecture',
        topics: [
          'Von Neumann Architecture',
          'Harvard Architecture',
          'CPU Architecture',
          'Registers',
          'ALU',
          'Control Unit',
          'Instruction Cycle',
          'Instruction Set Architecture (ISA)',
          'x86',
          'ARM',
          'RISC',
          'CISC',
        ],
      },
      {
        title: 'Memory',
        topics: [
          'Stack',
          'Heap',
          'Memory Allocation',
          'Virtual Memory',
          'Paging',
          'Segmentation',
          'Memory Mapping',
          'Memory Leaks',
          'Fragmentation',
          'Garbage Collection',
        ],
      },
      {
        title: 'CPU',
        topics: ['Threads', 'Processes', 'Context Switching', 'Scheduling Algorithms', 'Hyperthreading', 'Multi-Core CPUs'],
      },
      {
        title: 'Concurrency',
        topics: ['Race Conditions', 'Deadlocks', 'Starvation', 'Livelock', 'Mutex', 'Semaphore', 'Spinlock', 'Read Write Lock', 'Atomic Operations'],
      },
      {
        title: 'Multithreading',
        topics: ['Thread Pools', 'Worker Threads', 'Parallel Programming', 'Async Programming'],
      },
      {
        title: 'Networking Internals',
        topics: ['TCP Three-Way Handshake', 'TCP Four-Way Termination', 'UDP', 'Socket Programming', 'Keep Alive', 'MTU', 'Packet Fragmentation'],
      },
      {
        title: 'HTTP Internals',
        topics: ['HTTP Headers', 'HTTP Request Lifecycle', 'Compression', 'Caching', 'Cookies', 'Sessions', 'HTTP/2', 'HTTP/3', 'QUIC'],
      },
      {
        title: 'Performance Profiling',
        topics: ['CPU Profiling', 'Memory Profiling', 'Flame Graphs', 'Benchmarking', 'Performance Hooks', 'Chrome DevTools Profiling'],
      },
      {
        title: 'Garbage Collection',
        topics: ['Mark and Sweep', 'Reference Counting', 'Incremental GC', 'Generational GC', 'V8 Garbage Collection'],
      },
      {
        title: 'Project',
        topics: ['Build a high-performance API capable of handling 100,000+ requests per minute and profile its CPU, memory, and network usage.'],
      },
    ],
  },
  {
    id: 57,
    title: 'Enterprise Software Engineering & Engineering Management',
    sections: [
      {
        title: 'Software Development Life Cycle (SDLC)',
        topics: ['Waterfall', 'Agile', 'Scrum', 'Kanban', 'Spiral Model', 'V-Model', 'DevOps Lifecycle'],
      },
      {
        title: 'Agile',
        topics: ['Sprint Planning', 'Daily Standups', 'Sprint Review', 'Sprint Retrospective', 'Backlog Grooming', 'Story Points', 'Velocity'],
      },
      {
        title: 'Project Management',
        topics: ['Jira', 'Azure DevOps', 'Trello', 'Linear', 'ClickUp', 'Asana'],
      },
      {
        title: 'Version Control Workflow',
        topics: ['Git Flow', 'GitHub Flow', 'Trunk Based Development', 'Branch Protection', 'Code Ownership'],
      },
      {
        title: 'Code Review',
        topics: ['Pull Requests', 'Review Checklist', 'Static Analysis', 'Refactoring', 'Technical Debt'],
      },
      {
        title: 'Documentation',
        topics: ['README', 'API Documentation', 'Architecture Documentation', 'ADR (Architecture Decision Records)', 'UML', 'Sequence Diagram', 'Class Diagram'],
      },
      {
        title: 'Software Quality',
        topics: ['Maintainability', 'Reliability', 'Availability', 'Testability', 'Scalability', 'Security'],
      },
      {
        title: 'Estimation',
        topics: ['Planning Poker', 'Story Points', 'Risk Analysis', 'Cost Estimation'],
      },
      {
        title: 'Team Collaboration',
        topics: ['Pair Programming', 'Mob Programming', 'Knowledge Sharing', 'Mentoring', 'Technical Communication'],
      },
      {
        title: 'Leadership',
        topics: ['Technical Leadership', 'Engineering Management', 'Conflict Resolution', 'Hiring Process', 'Interviewing Candidates', 'Performance Reviews'],
      },
      {
        title: 'Project',
        topics: ['Lead a simulated enterprise project using Agile, Jira, GitHub Projects, CI/CD, documentation, and code reviews.'],
      },
    ],
  },
  {
    id: 58,
    title: 'Enterprise Capstone Projects',
    sections: [
      {
        title: 'Project 1 - Enterprise ERP System',
        topics: ['HR Management', 'Payroll', 'Inventory', 'CRM', 'Finance', 'Reporting', 'Role-Based Access', 'Audit Logs', 'Notifications', 'Multi-Tenant Architecture', 'React', 'Next.js', 'Node.js', 'NestJS', 'PostgreSQL', 'Redis', 'Kafka', 'Docker', 'Kubernetes', 'AWS'],
      },
      {
        title: 'Project 2 - Enterprise Learning Management System',
        topics: ['Authentication', 'Course Management', 'Video Streaming', 'Live Classes', 'Quizzes', 'Certificates', 'Payments', 'AI Tutor', 'Analytics', 'Real-Time Chat'],
      },
      {
        title: 'Project 3 - Enterprise E-Commerce Platform',
        topics: ['Customer Portal', 'Admin Dashboard', 'Warehouse Management', 'Order Tracking', 'Coupons', 'Inventory', 'Payment Gateway', 'Recommendation System', 'AI Search', 'Notifications'],
      },
      {
        title: 'Project 4 - Enterprise Social Media Platform',
        topics: ['Posts', 'Comments', 'Stories', 'Messaging', 'Video Upload', 'Notifications', 'Search', 'Moderation', 'AI Content Recommendation', 'Live Streaming'],
      },
      {
        title: 'Project 5 - Banking System',
        topics: ['Account Management', 'Transactions', 'KYC', 'Statements', 'MFA', 'Fraud Detection', 'Audit Logs', 'Secure APIs', 'Notifications'],
      },
      {
        title: 'Project 6 - Healthcare Management System',
        topics: ['Patients', 'Doctors', 'Appointments', 'Medical Records', 'Prescriptions', 'Billing', 'Insurance', 'AI Diagnosis Assistant'],
      },
      {
        title: 'Project 7 - SaaS Platform',
        topics: ['Multi-Tenant', 'Subscription Billing', 'Team Management', 'API Keys', 'Analytics', 'Webhooks', 'Audit Logs', 'Integrations'],
      },
      {
        title: 'Project 8 - AI Enterprise Platform',
        topics: ['RAG', 'Vector Database', 'AI Agents', 'MCP', 'Workflow Automation', 'Knowledge Base', 'Document Processing', 'AI Search'],
      },
    ],
  },
  {
    id: 59,
    title: 'Open Source, Technical Leadership & Career Engineering',
    sections: [
      {
        title: 'Open Source',
        topics: ['What is Open Source', 'Open Source Licenses', 'MIT License', 'Apache 2.0', 'GPL', 'BSD', 'Mozilla Public License', 'Contributor License Agreement (CLA)', 'Code of Conduct'],
      },
      {
        title: 'GitHub Advanced',
        topics: ['Organizations', 'Teams', 'Repository Management', 'Branch Protection Rules', 'GitHub Projects', 'GitHub Discussions', 'GitHub Issues', 'GitHub Wiki', 'GitHub Pages', 'GitHub Packages'],
      },
      {
        title: 'Contributing to Open Source',
        topics: ['Finding Beginner Issues', 'Reading Existing Codebases', 'Fork Workflow', 'Pull Requests', 'Code Reviews', 'Issue Discussions', 'Feature Requests', 'Bug Reports', 'Semantic Commit Messages'],
      },
      {
        title: 'Code Quality',
        topics: ['ESLint Advanced', 'Prettier', 'Husky', 'lint-staged', 'Commitlint', 'SonarQube', 'Static Code Analysis'],
      },
      {
        title: 'Documentation',
        topics: ['Technical Writing', 'Markdown', 'README.md', 'CHANGELOG.md', 'CONTRIBUTING.md', 'API Documentation', 'Architecture Documentation', 'UML', 'Sequence Diagrams', 'ER Diagrams', 'C4 Model'],
      },
      {
        title: 'Engineering Communication',
        topics: ['Writing RFCs (Request for Comments)', 'Design Documents', 'Architecture Decision Records (ADR)', 'Technical Presentations', 'Engineering Blogs', 'Internal Documentation'],
      },
      {
        title: 'Technical Leadership',
        topics: ['Mentoring Junior Developers', 'Knowledge Sharing', 'Pair Programming', 'Code Review Best Practices', 'Technical Decision Making', 'Estimation', 'Risk Analysis', 'Technical Debt Management'],
      },
      {
        title: 'Engineering Metrics',
        topics: ['DORA Metrics', 'Cycle Time', 'Lead Time', 'Deployment Frequency', 'Change Failure Rate', 'Mean Time To Recovery (MTTR)'],
      },
      {
        title: 'Career Engineering',
        topics: ['Resume Writing', 'Portfolio Building', 'GitHub Portfolio', 'LinkedIn Optimization', 'Technical Interviews', 'System Design Interviews', 'Behavioral Interviews', 'Salary Negotiation', 'Personal Branding'],
      },
      {
        title: 'Freelancing',
        topics: ['Client Communication', 'Proposal Writing', 'Contracts', 'Pricing', 'Time Tracking', 'Project Delivery', 'Maintenance Contracts'],
      },
      {
        title: 'Consulting',
        topics: ['Requirement Gathering', 'Stakeholder Communication', 'Solution Architecture', 'Cost Estimation', 'Project Planning'],
      },
      {
        title: 'Project',
        topics: ['Contribute meaningful code to at least 5 open-source repositories, maintain your own library/package, and publish technical documentation and articles.'],
      },
    ],
  },
  {
    id: 60,
    title: 'Emerging Technologies & Continuous Learning',
    sections: [
      {
        title: 'AI-Assisted Development',
        topics: ['GitHub Copilot', 'ChatGPT', 'Gemini', 'Claude', 'Cursor', 'Windsurf', 'AI Code Review', 'AI Pair Programming'],
      },
      {
        title: 'Low-Code / No-Code',
        topics: ['Retool', 'Appsmith', 'Budibase', 'Power Apps'],
      },
      {
        title: 'Modern Build Systems',
        topics: ['Turborepo', 'Nx', 'Monorepos', 'Module Federation', 'Micro Frontends'],
      },
      {
        title: 'Edge Computing',
        topics: ['Edge Functions', 'Cloudflare Workers', 'Vercel Edge Functions', 'Deno Deploy'],
      },
      {
        title: 'Serverless',
        topics: ['AWS Lambda', 'Azure Functions', 'Google Cloud Functions', 'Serverless Framework'],
      },
      {
        title: 'WebAssembly',
        topics: ['WASM Fundamentals', 'Rust + WASM', 'Performance Use Cases'],
      },
      {
        title: 'Modern JavaScript Runtime',
        topics: ['Deno', 'Bun', 'Node.js Comparison'],
      },
      {
        title: 'Real-Time Infrastructure',
        topics: ['Event Streaming', 'Kafka Streams', 'Real-Time Analytics', 'Live Collaboration Systems'],
      },
      {
        title: 'Platform Engineering',
        topics: ['Internal Developer Platforms', 'Golden Paths', 'Self-Service Infrastructure'],
      },
      {
        title: 'Green Software Engineering',
        topics: ['Energy-Efficient Computing', 'Sustainable Cloud', 'Carbon-Aware Applications'],
      },
      {
        title: 'Research Skills',
        topics: ['Reading RFCs', 'Reading Technical Papers', 'Understanding Specifications', 'Benchmarking Technologies', 'Evaluating Frameworks'],
      },
      {
        title: 'Lifelong Learning',
        topics: ['Learning New Languages', 'Evaluating New Frameworks', 'Migration Strategies', 'Backward Compatibility', 'Deprecation Planning'],
      },
    ],
  },
  {
    id: 61,
    title: 'Data Engineering',
    sections: [
      {
        title: 'Data Fundamentals',
        topics: ['Data Warehousing', 'Data Lakes', 'Data Lakehouse', 'ETL', 'ELT', 'Data Pipelines', 'Data Modeling', 'Data Governance'],
      },
      {
        title: 'Big Data',
        topics: ['Hadoop', 'Spark', 'Hive', 'HDFS', 'Flink', 'Presto', 'Trino'],
      },
      {
        title: 'Streaming',
        topics: ['Kafka Streams', 'Apache Flink', 'Apache Beam'],
      },
      {
        title: 'Databases',
        topics: ['Snowflake', 'BigQuery', 'Redshift', 'ClickHouse', 'Cassandra'],
      },
      {
        title: 'Workflow Orchestration',
        topics: ['Airflow', 'Dagster', 'Prefect'],
      },
      {
        title: 'Project',
        topics: ['Build a real-time analytics platform processing millions of events.'],
      },
    ],
  },
  {
    id: 62,
    title: 'Machine Learning Engineering',
    sections: [
      {
        topics: ['Python', 'NumPy', 'Pandas', 'Scikit-learn', 'TensorFlow', 'PyTorch', 'XGBoost', 'Feature Engineering', 'Model Evaluation', 'Hyperparameter Tuning', 'MLflow', 'Model Serving', 'MLOps', 'Kubeflow'],
      },
    ],
  },
  {
    id: 63,
    title: 'Cyber Security Engineering',
    sections: [
      {
        topics: ['Ethical Hacking', 'Network Security', 'Reverse Engineering', 'Malware Analysis', 'Digital Forensics', 'Wireshark', 'Metasploit', 'Burp Suite Professional', 'SIEM', 'SOC', 'Incident Response'],
      },
    ],
  },
  {
    id: 64,
    title: 'Mobile Engineering',
    sections: [
      {
        topics: ['Android', 'Kotlin', 'Jetpack Compose', 'iOS', 'Swift', 'SwiftUI', 'Flutter', 'React Native', 'Mobile Architecture', 'Mobile Security'],
      },
    ],
  },
  {
    id: 65,
    title: 'Game Development',
    sections: [
      {
        topics: ['Unity', 'Unreal Engine', 'Godot', 'OpenGL', 'Vulkan', 'DirectX', 'Physics Engines', 'Multiplayer Networking'],
      },
    ],
  },
  {
    id: 66,
    title: 'Embedded Systems & IoT',
    sections: [
      {
        topics: ['C', 'C++', 'ARM', 'STM32', 'ESP32', 'Raspberry Pi', 'Arduino', 'RTOS', 'MQTT', 'BLE', 'Zigbee'],
      },
    ],
  },
  {
    id: 67,
    title: 'Compiler Engineering',
    sections: [
      {
        topics: ['Lexical Analysis', 'Parsing', 'AST', 'Semantic Analysis', 'Intermediate Representation', 'LLVM', 'Bytecode', 'JIT Compilation'],
      },
    ],
  },
  {
    id: 68,
    title: 'Database Engineering',
    sections: [
      {
        topics: ['Query Optimizer', 'Storage Engines', 'B+ Trees', 'LSM Trees', 'WAL', 'MVCC', 'Distributed Databases', 'CockroachDB', 'TiDB'],
      },
    ],
  },
  {
    id: 69,
    title: 'Operating Systems Engineering',
    sections: [
      {
        topics: ['Linux Kernel', 'System Calls', 'Device Drivers', 'Scheduling', 'File Systems', 'Kernel Modules', 'eBPF'],
      },
    ],
  },
  {
    id: 70,
    title: 'Networking Engineering',
    sections: [
      {
        topics: ['Routers', 'Switches', 'BGP', 'OSPF', 'MPLS', 'VPN', 'SDN', 'DNSSEC', 'IPv6'],
      },
    ],
  },
  {
    id: 71,
    title: 'Site Reliability Engineering (Advanced)',
    sections: [
      {
        title: 'Reliability Engineering',
        topics: ['Reliability Principles', 'High Availability', 'Fault Tolerance', 'Redundancy', 'Disaster Recovery', 'Business Continuity'],
      },
      {
        title: 'SRE Metrics',
        topics: ['SLA', 'SLO', 'SLI', 'Error Budget', 'MTBF', 'MTTR', 'MTTA', 'MTTD'],
      },
      {
        title: 'Incident Management',
        topics: ['Incident Lifecycle', 'Incident Commander', 'Escalation', 'On-call Rotation', 'Runbooks', 'Postmortem', 'Root Cause Analysis'],
      },
      {
        title: 'Capacity Planning',
        topics: ['Resource Forecasting', 'Scaling Strategies', 'Cost Optimization'],
      },
      {
        title: 'Chaos Engineering',
        topics: ['Chaos Monkey', 'Fault Injection', 'Failure Simulation', 'Network Chaos', 'CPU Stress Testing'],
      },
      {
        title: 'Observability',
        topics: ['Metrics', 'Logs', 'Traces', 'Distributed Tracing', 'Alerting', 'Dashboards'],
      },
      {
        title: 'Project',
        topics: ['Build an enterprise monitoring platform capable of automatic failure recovery.'],
      },
    ],
  },
  {
    id: 72,
    title: 'Infrastructure as Code (IaC)',
    sections: [
      {
        title: 'Terraform',
        topics: ['Providers', 'Resources', 'Variables', 'Outputs', 'Modules', 'State Files', 'Remote State', 'Workspaces', 'Provisioners'],
      },
      {
        title: 'CloudFormation',
        topics: ['Templates', 'Stacks', 'Nested Stacks', 'StackSets'],
      },
      {
        title: 'Pulumi',
        topics: ['TypeScript IaC', 'Python IaC'],
      },
      {
        title: 'Ansible',
        topics: ['Inventory', 'Playbooks', 'Roles', 'Variables', 'Templates', 'Vault'],
      },
      {
        title: 'Project',
        topics: ['Provision a complete cloud infrastructure automatically.'],
      },
    ],
  },
  {
    id: 73,
    title: 'Enterprise Integration',
    sections: [
      {
        title: 'APIs',
        topics: ['REST', 'GraphQL', 'SOAP', 'gRPC'],
      },
      {
        title: 'Messaging',
        topics: ['Kafka', 'RabbitMQ', 'ActiveMQ', 'MQTT'],
      },
      {
        title: 'Integration Patterns',
        topics: ['Message Broker', 'Event Bus', 'Saga Pattern', 'Outbox Pattern', 'CQRS Integration'],
      },
      {
        title: 'Enterprise Systems',
        topics: ['ERP', 'CRM', 'HRMS', 'Payment Systems', 'Banking Systems'],
      },
      {
        title: 'Project',
        topics: ['Integrate multiple enterprise applications using APIs and event-driven communication.'],
      },
    ],
  },
  {
    id: 74,
    title: 'High Performance Computing (HPC)',
    sections: [
      {
        title: 'Parallel Computing',
        topics: ['Multi-threading', 'SIMD', 'MIMD', 'GPU Computing'],
      },
      {
        title: 'CUDA',
        topics: ['CUDA Programming', 'GPU Memory', 'CUDA Kernels'],
      },
      {
        title: 'OpenCL',
        topics: ['Heterogeneous Computing'],
      },
      {
        title: 'Distributed Computing',
        topics: ['MPI', 'MapReduce', 'Spark Internals'],
      },
      {
        title: 'Project',
        topics: ['Build a distributed computation engine.'],
      },
    ],
  },
  {
    id: 75,
    title: 'Advanced Database Engineering',
    sections: [
      {
        title: 'Storage Engine',
        topics: ['B+ Trees', 'LSM Trees', 'Hash Indexes', 'Heap Files'],
      },
      {
        title: 'Transactions',
        topics: ['ACID', 'MVCC', 'WAL', 'Locking', 'Deadlock Detection'],
      },
      {
        title: 'Distributed Databases',
        topics: ['CockroachDB', 'YugabyteDB', 'TiDB', 'Cassandra', 'ScyllaDB'],
      },
      {
        title: 'Performance',
        topics: ['Query Optimizer', 'Execution Plans', 'Buffer Pool', 'Connection Pooling'],
      },
      {
        title: 'Backup',
        topics: ['Incremental Backup', 'Point-in-Time Recovery', 'Replication', 'Disaster Recovery'],
      },
      {
        title: 'Project',
        topics: ['Design and optimize a globally distributed database architecture.'],
      },
    ],
  },
  {
    id: 76,
    title: 'Computer Networking Engineering',
    sections: [
      {
        title: 'Network Fundamentals',
        topics: ['Network Types (LAN, WAN, MAN, PAN)', 'Topologies', 'Transmission Media', 'Bandwidth', 'Latency', 'Throughput', 'Jitter', 'Packet Loss'],
      },
      {
        title: 'OSI Model',
        topics: [
          'Cables',
          'Fiber Optics',
          'Wireless Communication',
          'MAC Address',
          'Ethernet',
          'VLAN',
          'Switching',
          'ARP',
          'IPv4',
          'IPv6',
          'ICMP',
          'Routing',
          'TCP',
          'UDP',
          'QUIC',
          'Session Layer',
          'Presentation Layer',
          'Application Layer',
        ],
      },
      {
        title: 'Routing',
        topics: ['Static Routing', 'Dynamic Routing', 'RIP', 'OSPF', 'EIGRP', 'BGP'],
      },
      {
        title: 'Switching',
        topics: ['VLAN', 'STP', 'RSTP', 'LACP', 'Trunking'],
      },
      {
        title: 'DNS',
        topics: ['DNS Records', 'Recursive Resolver', 'Root Servers', 'TLD', 'Authoritative Servers', 'DNSSEC'],
      },
      {
        title: 'HTTP Internals',
        topics: ['Request Lifecycle', 'Response Lifecycle', 'Headers', 'Cookies', 'Cache Control', 'ETag', 'Keep Alive', 'Compression', 'TLS'],
      },
      {
        title: 'Network Security',
        topics: ['Firewalls', 'IDS', 'IPS', 'VPN', 'NAT', 'ACL'],
      },
      {
        title: 'Load Balancers',
        topics: ['L4 Load Balancer', 'L7 Load Balancer', 'Reverse Proxy', 'HAProxy', 'NGINX'],
      },
      {
        title: 'CDN',
        topics: ['Edge Servers', 'Cache Invalidation', 'Global Distribution'],
      },
      {
        title: 'Project',
        topics: ['Design a global CDN-enabled infrastructure capable of serving millions of users.'],
      },
    ],
  },
  {
    id: 77,
    title: 'Linux Kernel & System Programming',
    sections: [
      {
        title: 'Linux Internals',
        topics: ['Boot Process', 'Kernel Architecture', 'Init System', 'systemd'],
      },
      {
        title: 'Processes',
        topics: ['Fork', 'Exec', 'Wait', 'Signals', 'Zombie Processes', 'Orphan Processes'],
      },
      {
        title: 'Threads',
        topics: ['POSIX Threads', 'Scheduling', 'Synchronization'],
      },
      {
        title: 'Memory',
        topics: ['Virtual Memory', 'mmap', 'Shared Memory', 'Huge Pages'],
      },
      {
        title: 'File Systems',
        topics: ['ext4', 'XFS', 'Btrfs', 'inode', 'Journaling'],
      },
      {
        title: 'IPC',
        topics: ['Pipes', 'Named Pipes', 'Message Queues', 'Shared Memory', 'Semaphores', 'Unix Sockets'],
      },
      {
        title: 'Kernel Programming',
        topics: ['Kernel Modules', 'Device Drivers', 'Character Devices', 'Block Devices'],
      },
      {
        title: 'eBPF',
        topics: ['eBPF Basics', 'Observability', 'Networking', 'Security'],
      },
      {
        title: 'Project',
        topics: ['Develop a Linux kernel module and analyze system performance using eBPF.'],
      },
    ],
  },
  {
    id: 78,
    title: 'Compiler Engineering',
    sections: [
      {
        title: 'Compiler Fundamentals',
        topics: ['Lexical Analysis', 'Syntax Analysis', 'Semantic Analysis', 'Parsing', 'AST'],
      },
      {
        title: 'Compiler Design',
        topics: ['LL Parser', 'LR Parser', 'Recursive Descent', 'Shift Reduce Parsing'],
      },
      {
        title: 'Intermediate Representation',
        topics: ['Three Address Code', 'SSA', 'LLVM IR'],
      },
      {
        title: 'Optimization',
        topics: ['Constant Folding', 'Dead Code Elimination', 'Loop Optimization', 'Register Allocation'],
      },
      {
        title: 'Code Generation',
        topics: ['Machine Code', 'Bytecode', 'JIT', 'AOT'],
      },
      {
        title: 'Virtual Machines',
        topics: ['JVM', 'CLR', 'V8', 'WebAssembly Runtime'],
      },
      {
        title: 'Project',
        topics: ['Create a toy programming language with a lexer, parser, AST, and interpreter/compiler.'],
      },
    ],
  },
  {
    id: 79,
    title: 'Programming Language Design',
    sections: [
      {
        title: 'Language Theory',
        topics: ['Syntax', 'Semantics', 'Type Systems', 'Scope', 'Lifetime'],
      },
      {
        title: 'Programming Paradigms',
        topics: ['Procedural', 'Object-Oriented', 'Functional', 'Logic', 'Declarative', 'Reactive'],
      },
      {
        title: 'Type Systems',
        topics: ['Static Typing', 'Dynamic Typing', 'Duck Typing', 'Structural Typing', 'Nominal Typing'],
      },
      {
        title: 'Memory Models',
        topics: ['Stack', 'Heap', 'Ownership', 'Borrowing', 'Reference Counting'],
      },
      {
        title: 'Runtime',
        topics: ['Garbage Collection', 'Memory Allocators', 'Exception Handling'],
      },
      {
        title: 'Project',
        topics: ['Design and implement a small programming language with its own runtime.'],
      },
    ],
  },
  {
    id: 80,
    title: 'Robotics & Embedded Systems',
    sections: [
      {
        title: 'Embedded Programming',
        topics: ['Embedded C', 'Embedded C++', 'Assembly Basics'],
      },
      {
        title: 'Microcontrollers',
        topics: ['Arduino', 'ESP32', 'STM32', 'Raspberry Pi Pico'],
      },
      {
        title: 'Electronics',
        topics: ['Digital Logic', 'Analog Electronics', 'GPIO', 'PWM', 'ADC', 'DAC'],
      },
      {
        title: 'Communication Protocols',
        topics: ['UART', 'SPI', 'I2C', 'CAN', 'Modbus', 'MQTT'],
      },
      {
        title: 'IoT',
        topics: ['IoT Architecture', 'Sensors', 'Actuators', 'Edge Devices', 'Cloud Integration'],
      },
      {
        title: 'RTOS',
        topics: ['FreeRTOS', 'Zephyr', 'ThreadX'],
      },
      {
        title: 'Robotics',
        topics: ['ROS2', 'SLAM', 'Computer Vision', 'Motion Planning'],
      },
      {
        title: 'Project',
        topics: ['Build an IoT smart-home system with cloud connectivity and embedded controllers.'],
      },
    ],
  },
  {
    id: 81,
    title: 'AR/VR & Spatial Computing',
    sections: [
      {
        title: 'Fundamentals',
        topics: ['AR vs VR vs MR vs XR', 'Spatial Computing', '3D Coordinate System', 'World Space', 'Local Space'],
      },
      {
        title: 'Mathematics',
        topics: ['Vectors', 'Matrices', 'Quaternions', 'Linear Algebra', 'Transformations'],
      },
      {
        title: 'Graphics',
        topics: ['3D Models', 'Meshes', 'Materials', 'Textures', 'Shaders', 'Lighting', 'Ray Tracing'],
      },
      {
        title: 'Engines',
        topics: ['Unity', 'Unreal Engine', 'Godot', 'Three.js', 'Babylon.js'],
      },
      {
        title: 'AR Development',
        topics: ['ARCore', 'ARKit', 'WebXR', 'Marker Tracking', 'Plane Detection', 'Object Detection'],
      },
      {
        title: 'VR Development',
        topics: ['OpenXR', 'Oculus SDK', 'HTC Vive SDK', 'SteamVR'],
      },
      {
        title: 'Interaction',
        topics: ['Hand Tracking', 'Eye Tracking', 'Gesture Recognition', 'Voice Interaction'],
      },
      {
        title: 'Project',
        topics: ['Develop an enterprise AR application for industrial maintenance.'],
      },
    ],
  },
  {
    id: 82,
    title: 'Quantum Computing',
    sections: [
      {
        title: 'Quantum Fundamentals',
        topics: ['Classical Bits', 'Qubits', 'Superposition', 'Entanglement', 'Measurement'],
      },
      {
        title: 'Quantum Gates',
        topics: ['X Gate', 'Y Gate', 'Z Gate', 'H Gate', 'CNOT', 'Toffoli'],
      },
      {
        title: 'Quantum Algorithms',
        topics: ["Grover's Algorithm", "Shor's Algorithm", 'Quantum Fourier Transform', 'Quantum Search'],
      },
      {
        title: 'Quantum Programming',
        topics: ['Qiskit', 'Cirq', 'PennyLane'],
      },
      {
        title: 'Quantum Hardware',
        topics: ['Superconducting Qubits', 'Trapped Ions', 'Photonic Quantum Computers'],
      },
      {
        title: 'Quantum Cryptography',
        topics: ['Quantum Key Distribution', 'Post-Quantum Cryptography'],
      },
      {
        title: 'Project',
        topics: ['Build quantum algorithms using Qiskit simulators.'],
      },
    ],
  },
  {
    id: 83,
    title: 'Research Methods & Scientific Computing',
    sections: [
      {
        title: 'Research',
        topics: ['Literature Review', 'Research Methodology', 'Problem Identification', 'Hypothesis', 'Experimental Design'],
      },
      {
        title: 'Academic Writing',
        topics: ['IEEE Format', 'ACM Format', 'Citations', 'References', 'LaTeX'],
      },
      {
        title: 'Scientific Computing',
        topics: ['MATLAB', 'NumPy', 'SciPy', 'Julia'],
      },
      {
        title: 'Data Visualization',
        topics: ['Matplotlib', 'Plotly', 'D3.js', 'Tableau'],
      },
      {
        title: 'Statistics',
        topics: ['Probability', 'Statistical Testing', 'Bayesian Statistics', 'Regression', 'Time Series'],
      },
      {
        title: 'Benchmarking',
        topics: ['Performance Evaluation', 'Experimental Design', 'Reproducibility'],
      },
      {
        title: 'Project',
        topics: ['Publish a research paper with reproducible experiments and datasets.'],
      },
    ],
  },
  {
    id: 84,
    title: 'Enterprise Architecture',
    sections: [
      {
        title: 'Enterprise Architecture Fundamentals',
        topics: ['Business Architecture', 'Application Architecture', 'Technology Architecture', 'Data Architecture'],
      },
      {
        title: 'Frameworks',
        topics: ['TOGAF', 'Zachman Framework', 'FEAF'],
      },
      {
        title: 'Enterprise Integration',
        topics: ['ESB', 'API Gateway', 'Service Mesh', 'Event Mesh'],
      },
      {
        title: 'Governance',
        topics: ['Architecture Governance', 'Compliance', 'Risk Management'],
      },
      {
        title: 'Business Analysis',
        topics: ['Requirements Gathering', 'BPMN', 'UML', 'Stakeholder Management'],
      },
      {
        title: 'Enterprise Systems',
        topics: ['ERP', 'CRM', 'SCM', 'HRMS'],
      },
      {
        title: 'Project',
        topics: ['Design the enterprise architecture for a multinational organization.'],
      },
    ],
  },
  {
    id: 85,
    title: 'CTO-Level Engineering & Technology Strategy',
    sections: [
      {
        title: 'Technical Leadership',
        topics: ['Vision', 'Roadmaps', 'Technology Selection', 'Build vs Buy', 'Innovation Management'],
      },
      {
        title: 'Engineering Organization',
        topics: ['Team Structures', 'Hiring', 'Mentorship', 'Performance Management', 'Engineering Culture'],
      },
      {
        title: 'Software Economics',
        topics: ['Cost Optimization', 'Cloud Cost Management', 'Licensing', 'ROI Analysis', 'Budget Planning'],
      },
      {
        title: 'Product Engineering',
        topics: ['Product Lifecycle', 'MVP', 'Product-Market Fit', 'User Feedback', 'Metrics'],
      },
      {
        title: 'Business Strategy',
        topics: ['Digital Transformation', 'Technology Risk', 'Competitive Analysis', 'Business Continuity'],
      },
      {
        title: 'Governance',
        topics: ['GDPR', 'HIPAA', 'SOC 2', 'ISO 27001', 'PCI-DSS'],
      },
      {
        title: 'Executive Communication',
        topics: ['Technical Presentations', 'Board Reporting', 'Stakeholder Communication', 'Architecture Reviews'],
      },
      {
        title: 'Innovation',
        topics: ['Emerging Technologies', 'Research & Development', 'Patent Process', 'Technology Forecasting'],
      },
      {
        title: 'Project',
        topics: ['Create a 5-year technology strategy for a global SaaS company, including architecture, hiring plans, cloud strategy, security roadmap, AI adoption, and financial planning.'],
      },
    ],
  },
  {
    id: 86,
    title: '86-90 Advanced AI, AGI, Multi-Agent Systems, Robotics AI',
    sections: [
      {
        title: 'Advanced AI',
        topics: ['Foundation Models', 'Prompt Engineering', 'Multimodal AI', 'AI Agents', 'Model Evaluation'],
      },
      {
        title: 'AGI',
        topics: ['General Intelligence', 'Reasoning', 'Planning', 'Memory', 'Alignment'],
      },
      {
        title: 'Multi-Agent Systems',
        topics: ['Agent Coordination', 'Task Decomposition', 'Tool Use', 'Orchestration', 'Safety'],
      },
      {
        title: 'Robotics AI',
        topics: ['Perception', 'Control', 'Motion Planning', 'SLAM', 'Human-Robot Interaction'],
      },
      {
        title: 'Project',
        topics: ['Build an autonomous multi-agent robotics assistant.'],
      },
    ],
  },
  {
    id: 91,
    title: '91-95 Blockchain, Cryptography, FinTech Engineering',
    sections: [
      { title: 'Blockchain', topics: ['Distributed Ledgers', 'Consensus', 'Blocks', 'Smart Contracts', 'Nodes'] },
      { title: 'Cryptography', topics: ['Hashing', 'Digital Signatures', 'Public/Private Keys', 'Merkle Trees', 'Wallets'] },
      { title: 'FinTech', topics: ['Payments', 'Ledger Systems', 'Risk Scoring', 'KYC', 'Fraud Detection'] },
      { title: 'Engineering', topics: ['Compliance', 'Auditability', 'Security', 'Scalability', 'Reliability'] },
      { title: 'Project', topics: ['Build a secure FinTech platform with blockchain-backed audit trails.'] },
    ],
  },
  {
    id: 96,
    title: '96-100 Game Engine Development, Graphics Programming',
    sections: [
      { title: 'Game Engines', topics: ['Engine Architecture', 'Scene Graphs', 'ECS', 'Asset Pipelines', 'Scripting'] },
      { title: 'Graphics Programming', topics: ['Rasterization', 'Shaders', 'Textures', 'Lighting', 'Post Processing'] },
      { title: 'Rendering', topics: ['OpenGL', 'Vulkan', 'DirectX', 'Frame Buffers', 'GPU Pipelines'] },
      { title: 'Simulation', topics: ['Physics', 'Animation', 'Collision Detection', 'Audio', 'Input Systems'] },
      { title: 'Project', topics: ['Build a small 3D game engine with a playable demo.'] },
    ],
  },
  {
    id: 101,
    title: '101-105 Compiler Internals, Virtual Machines, Runtime Systems',
    sections: [
      { title: 'Compiler Internals', topics: ['Lexing', 'Parsing', 'AST', 'Semantic Analysis', 'Optimization'] },
      { title: 'Virtual Machines', topics: ['Bytecode', 'VM Design', 'Garbage Collection', 'Stack Machines', 'JIT'] },
      { title: 'Runtime Systems', topics: ['Memory Management', 'Scheduling', 'Threads', 'Exceptions', 'FFI'] },
      { title: 'Project', topics: ['Create a toy language with a VM and runtime.'] },
    ],
  },
  {
    id: 106,
    title: '106-110 Advanced Operating Systems & Kernel Development',
    sections: [
      { title: 'OS Internals', topics: ['Boot Process', 'Kernel Architecture', 'System Calls', 'Init System', 'systemd'] },
      { title: 'Scheduling', topics: ['Processes', 'Threads', 'Context Switching', 'Priority', 'Fairness'] },
      { title: 'Memory', topics: ['Virtual Memory', 'Paging', 'mmap', 'Huge Pages', 'Allocators'] },
      { title: 'Kernel Development', topics: ['Kernel Modules', 'Device Drivers', 'Synchronization', 'IPC', 'eBPF'] },
      { title: 'Project', topics: ['Develop a Linux kernel module and analyze performance with eBPF.'] },
    ],
  },
  {
    id: 111,
    title: '111-115 Advanced Database Engine Development',
    sections: [
      { title: 'Storage Engines', topics: ['B+ Trees', 'LSM Trees', 'Heap Files', 'Hash Indexes', 'Buffer Pool'] },
      { title: 'Transactions', topics: ['ACID', 'MVCC', 'WAL', 'Locking', 'Deadlock Detection'] },
      { title: 'Query Processing', topics: ['Query Optimizer', 'Execution Plans', 'Joins', 'Indexes', 'Caching'] },
      { title: 'Distributed Databases', topics: ['Replication', 'Sharding', 'Consensus', 'CockroachDB', 'TiDB'] },
      { title: 'Project', topics: ['Design and optimize a globally distributed database engine.'] },
    ],
  },
  {
    id: 116,
    title: '116-120 Networking Protocol Engineering',
    sections: [
      { title: 'Protocol Design', topics: ['Protocol State Machines', 'Serialization', 'Compatibility', 'Reliability', 'Telemetry'] },
      { title: 'Routing', topics: ['Static Routing', 'OSPF', 'BGP', 'MPLS', 'IPv6'] },
      { title: 'Transport', topics: ['TCP', 'UDP', 'QUIC', 'Congestion Control', 'Flow Control'] },
      { title: 'Name Resolution', topics: ['DNS', 'DNSSEC', 'Resolvers', 'Authoritative Servers', 'Caching'] },
      { title: 'Project', topics: ['Design a protocol stack for a global distributed service.'] },
    ],
  },
  {
    id: 121,
    title: '121-125 Cloud Platform Engineering (AWS/Azure/GCP Internals)',
    sections: [
      { title: 'AWS Internals', topics: ['VPC', 'ECS', 'EKS', 'Lambda', 'CloudWatch'] },
      { title: 'Azure Internals', topics: ['Virtual Networks', 'App Services', 'Functions', 'Monitor', 'DevOps'] },
      { title: 'GCP Internals', topics: ['VPC', 'Cloud Run', 'Functions', 'Pub/Sub', 'BigQuery'] },
      { title: 'Platform Ops', topics: ['Identity', 'Policy', 'Networking', 'Scaling', 'Observability'] },
      { title: 'Project', topics: ['Build a multi-cloud platform with standardized deployment primitives.'] },
    ],
  },
  {
    id: 126,
    title: '126-130 Browser Engine Development (Chromium/WebKit)',
    sections: [
      { title: 'Parsing', topics: ['HTML Parsing', 'CSS Parsing', 'DOM Construction', 'CSSOM Construction', 'Layout Trees'] },
      { title: 'Rendering', topics: ['Layout', 'Paint', 'Compositing', 'GPU Acceleration', 'Rasterization'] },
      { title: 'JavaScript Integration', topics: ['JS Engine Embedding', 'Event Loop', 'Scheduling', 'Security Sandboxing', 'APIs'] },
      { title: 'Storage/Networking', topics: ['Caching', 'Cookies', 'HTTP', 'TLS', 'Service Workers'] },
      { title: 'Project', topics: ['Implement a simplified browser engine with rendering and scripting.'] },
    ],
  },
  {
    id: 131,
    title: '131-135 Programming Language Design & Runtime Development',
    sections: [
      { title: 'Language Design', topics: ['Syntax', 'Semantics', 'Type Systems', 'Scope', 'Lifetime'] },
      { title: 'Runtime', topics: ['Garbage Collection', 'Memory Allocators', 'Exception Handling', 'Concurrency', 'FFI'] },
      { title: 'Implementation', topics: ['Parser', 'AST', 'Bytecode', 'Interpreter', 'Compiler'] },
      { title: 'Project', topics: ['Design and implement a small language runtime.'] },
    ],
  },
  {
    id: 136,
    title: '136-140 Distributed Systems at Planet Scale',
    sections: [
      { title: 'System Design', topics: ['Scalability', 'Availability', 'Partition Tolerance', 'Resilience', 'Capacity Planning'] },
      { title: 'Data Distribution', topics: ['Replication', 'Sharding', 'Leader Election', 'Consensus', 'Caching'] },
      { title: 'Operations', topics: ['Observability', 'Incident Response', 'Automated Recovery', 'Traffic Management', 'Global Deployments'] },
      { title: 'Project', topics: ['Design a planet-scale service with multi-region failover.'] },
    ],
  },
  {
    id: 141,
    title: '141-145 High Performance Computing (HPC)',
    sections: [
      { title: 'Parallelism', topics: ['Threads', 'SIMD', 'MIMD', 'Task Parallelism', 'Synchronization'] },
      { title: 'GPU Computing', topics: ['CUDA', 'OpenCL', 'Kernel Launches', 'Memory Transfers', 'Acceleration'] },
      { title: 'Distributed Compute', topics: ['MPI', 'MapReduce', 'Spark Internals', 'Scheduling', 'Fault Tolerance'] },
      { title: 'Project', topics: ['Build a distributed computation engine for large workloads.'] },
    ],
  },
  {
    id: 146,
    title: '146-150 Embedded Linux & Firmware',
    sections: [
      { title: 'Embedded Linux', topics: ['Bootloaders', 'Kernel Configuration', 'Cross Compilation', 'Root Filesystems', 'Drivers'] },
      { title: 'Firmware', topics: ['Bare Metal', 'Flash Memory', 'OTA Updates', 'Hardware Interfaces', 'Debugging'] },
      { title: 'Connectivity', topics: ['UART', 'SPI', 'I2C', 'MQTT', 'BLE'] },
      { title: 'Project', topics: ['Build an embedded Linux device with firmware update support.'] },
    ],
  },
  {
    id: 151,
    title: '151-155 Automotive Software (AUTOSAR)',
    sections: [
      { title: 'AUTOSAR', topics: ['Architecture', 'ECUs', 'RTE', 'BSW', 'SWCs'] },
      { title: 'Vehicle Networks', topics: ['CAN', 'LIN', 'FlexRay', 'Ethernet', 'Diagnostics'] },
      { title: 'Safety/Security', topics: ['ISO 26262', 'Secure Boot', 'Threat Modeling', 'Testing', 'Compliance'] },
      { title: 'Project', topics: ['Design automotive software for an ECU network.'] },
    ],
  },
  {
    id: 156,
    title: '156-160 Aerospace & Defense Software',
    sections: [
      { title: 'Safety-Critical Systems', topics: ['Fault Tolerance', 'Determinism', 'Verification', 'Redundancy', 'Certification'] },
      { title: 'Real-Time Systems', topics: ['Scheduling', 'Latency', 'Jitter', 'RTOS', 'Timing Analysis'] },
      { title: 'Aerospace/Defense', topics: ['Avionics', 'Mission Systems', 'Telemetry', 'Secure Communications', 'Compliance'] },
      { title: 'Project', topics: ['Design software for a mission-critical platform.'] },
    ],
  },
  {
    id: 161,
    title: '161-165 Medical Software Engineering',
    sections: [
      { title: 'Clinical Systems', topics: ['EHR', 'EMR', 'Scheduling', 'Billing', 'Reporting'] },
      { title: 'Regulatory', topics: ['HIPAA', 'FDA Considerations', 'Auditability', 'Validation', 'Privacy'] },
      { title: 'Interoperability', topics: ['HL7', 'FHIR', 'APIs', 'Data Exchange', 'Security'] },
      { title: 'Project', topics: ['Build a compliant healthcare platform with patient workflows.'] },
    ],
  },
  {
    id: 166,
    title: '166-170 Bioinformatics',
    sections: [
      { title: 'Genomics', topics: ['Sequences', 'Alignment', 'Variant Calling', 'Genomes', 'Databases'] },
      { title: 'Scientific Computing', topics: ['Python', 'NumPy', 'SciPy', 'Pipelines', 'Visualization'] },
      { title: 'Algorithms', topics: ['Dynamic Programming', 'Graph Algorithms', 'Similarity Search', 'Clustering', 'Statistics'] },
      { title: 'Project', topics: ['Build a bioinformatics pipeline for sequence analysis.'] },
    ],
  },
  {
    id: 171,
    title: '171-175 IoT at Scale',
    sections: [
      { title: 'Device Management', topics: ['Provisioning', 'Telemetry', 'Fleet Management', 'OTA Updates', 'Identity'] },
      { title: 'Messaging', topics: ['MQTT', 'Kafka', 'Event Streaming', 'Routing', 'Retries'] },
      { title: 'Edge and Cloud', topics: ['Edge Compute', 'Cloud Integration', 'Observability', 'Security', 'Scaling'] },
      { title: 'Project', topics: ['Build an IoT platform for millions of devices.'] },
    ],
  },
  {
    id: 176,
    title: '176-180 AR/VR Engine Development',
    sections: [
      { title: 'Spatial Math', topics: ['Vectors', 'Matrices', 'Quaternions', 'Transforms', 'Coordinate Systems'] },
      { title: 'Rendering', topics: ['Meshes', 'Materials', 'Shaders', 'Lighting', 'Optimization'] },
      { title: 'Interaction', topics: ['Hand Tracking', 'Eye Tracking', 'Gestures', 'Voice', 'Haptics'] },
      { title: 'Project', topics: ['Build an immersive AR/VR engine demo.'] },
    ],
  },
  {
    id: 181,
    title: '181-185 Quantum Software Engineering',
    sections: [
      { title: 'Quantum Basics', topics: ['Qubits', 'Superposition', 'Entanglement', 'Measurement', 'Gates'] },
      { title: 'Tooling', topics: ['Qiskit', 'Cirq', 'PennyLane', 'Simulators', 'Workflows'] },
      { title: 'Algorithms', topics: ['Grover', 'Shor', 'QFT', 'Search', 'Optimization'] },
      { title: 'Project', topics: ['Develop quantum algorithms with simulators and benchmarks.'] },
    ],
  },
  {
    id: 186,
    title: '186-190 Enterprise Architecture & Governance',
    sections: [
      { title: 'Architecture', topics: ['Business Architecture', 'Application Architecture', 'Technology Architecture', 'Data Architecture', 'Integration'] },
      { title: 'Frameworks', topics: ['TOGAF', 'Zachman', 'FEAF', 'Service Mesh', 'Event Mesh'] },
      { title: 'Governance', topics: ['Compliance', 'Risk Management', 'Standards', 'Reviews', 'Decision Records'] },
      { title: 'Project', topics: ['Design enterprise architecture for a multinational organization.'] },
    ],
  },
  {
    id: 191,
    title: '191-195 CTO/VP Engineering Leadership',
    sections: [
      { title: 'Leadership', topics: ['Vision', 'Roadmaps', 'Hiring', 'Mentorship', 'Culture'] },
      { title: 'Strategy', topics: ['Build vs Buy', 'Technology Selection', 'Risk', 'Cost', 'ROI'] },
      { title: 'Communication', topics: ['Board Reporting', 'Stakeholders', 'Presentations', 'Reviews', 'Alignment'] },
      { title: 'Project', topics: ['Create a 5-year technology strategy for a global SaaS company.'] },
    ],
  },
  {
    id: 196,
    title: '196-200 Research, Innovation & Future Technologies',
    sections: [
      { title: 'Research', topics: ['Literature Review', 'Hypothesis', 'Experimental Design', 'Reproducibility', 'Benchmarking'] },
      { title: 'Innovation', topics: ['Emerging Tech', 'Prototyping', 'Foresight', 'Evaluation', 'Adoption'] },
      { title: 'Future Tech', topics: ['AI', 'Quantum', 'Spatial Computing', 'Robotics', 'Platform Shifts'] },
      { title: 'Project', topics: ['Publish reproducible research on an emerging technology topic.'] },
    ],
  },
]