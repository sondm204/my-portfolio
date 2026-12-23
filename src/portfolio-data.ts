import cvUrl from '../DuongMinhSon_SoftwareEngineer_CV.pdf?url&no-inline';

const asset = (name: string) => `${import.meta.env.BASE_URL}${name}`;

export const profile = {
  name: 'Duong Minh Son',
  email: 'sondm204.work@gmail.com',
  phone: '+84 852 187 503',
  github: 'https://github.com/sondm204',
  linkedin: 'https://www.linkedin.com/in/sondm204',
  toeicCertificate:
    'https://drive.google.com/file/d/1Tj-CZMKr97WcST3vPlIpHhX_BGXYjyEN/view?usp=sharing',
  cv: cvUrl,
  portrait: asset('avatar.png'),
};

export const experiences = [
  {
    company: 'Lendbiz / Finy / 3Gang',
    role: 'Backend Developer',
    date: 'May 2026 — Present',
    category: 'FINANCIAL TECHNOLOGY',
    description: 'Building the services behind connected financial platforms.',
    highlights: [
      'Design backend microservices through the full lifecycle: architecture, database and API design, technical documentation, implementation, and testing.',
      'Build reusable notification, storage, and partner API documentation services, alongside credit limit and referral services.',
      'Integrate financial providers including Fmarket and PSI, handling data mapping, validation, and integration workflows.',
      'Use Kafka, distributed locking, synchronization, and the Outbox Pattern to keep processing consistent across service instances.',
      'Improve production diagnostics with distributed tracing, centralized logging, health checks, and Grafana.',
    ],
    technologies: [
      'Java',
      'Spring Boot',
      'PostgreSQL',
      'Kafka',
      'Microservices',
      'Grafana',
    ],
  },
  {
    company: 'Pandas Software',
    role: 'Fullstack Web Developer · Hybrid',
    date: 'Oct 2024 — Present',
    category: 'SOCIAL COMMERCE & IoT',
    description:
      'Connecting user-facing experiences with reliable backend systems.',
    highlights: [
      'Develop frontend and backend features for a Facebook page management platform covering orders, publishing, transactions, and messages.',
      'Separate core domains into microservices to improve scalability and maintainability, and build RESTful APIs with caching strategies.',
      'Optimize React state management and frontend performance while integrating third-party payment, content, and messaging services.',
      'Contribute to automated vending machines and motion detection systems, using MQTT for real-time communication between devices and backend services.',
    ],
    technologies: [
      'React',
      'TypeScript',
      'Spring Boot',
      'MongoDB',
      'Docker',
      'MQTT',
    ],
  },
  {
    company: 'FPT Software',
    role: 'Software Engineer Intern',
    date: 'Dec 2024 — Apr 2025',
    category: 'HEALTHCARE',
    description:
      'Helping healthcare teams manage appointments and medical records.',
    highlights: [
      'Contribute to a healthcare management system for doctors and patients.',
      'Develop a reusable authentication and authorization service with Keycloak to manage API permissions across applications.',
      'Build an OpenAI-powered assistant to help doctors manage schedules, answer queries, and suggest prescriptions.',
    ],
    technologies: [
      'Spring Cloud',
      'Spring Security',
      'Keycloak',
      'OAuth2',
      'Redis',
      'React',
    ],
  },
];

export const projects = [
  {
    name: 'AGSS',
    subtitle: 'Automated Grading Support System',
    category: 'WEB APPLICATION · TEAM PROJECT',
    description:
      'An AI-assisted grading system for FPT University lecturers, supporting assignment assessment and exam generation for the SWT301 testing course.',
    image: asset('agss-project.png'),
    imageAlt: 'AGSS dashboard with grading and exam management tools',
    color: 'sage',
    technologies: [
      'React',
      'TypeScript',
      'Spring Boot',
      'PostgreSQL',
      'AI fine-tuning',
    ],
    links: [
      {
        label: 'View demo',
        url: 'https://drive.google.com/file/d/1Z_o8N60EdDVYHR8XEtfAusnBr0cemXHm/view',
      },
    ],
  },
  {
    name: 'Divido',
    subtitle: 'Expense Tracker Application',
    category: 'MOBILE APPLICATION · TEAM PROJECT',
    description:
      'A mobile expense tracking application, bringing everyday spending into a focused React Native experience with a Java backend.',
    image: asset('divido-project.png'),
    imageAlt: 'Divido mobile expense tracker application screens',
    color: 'lavender',
    technologies: ['React Native', 'TypeScript', 'Java', 'PostgreSQL'],
    links: [
      {
        label: 'Source code',
        url: 'https://github.com/search?q=topic:divido+user:sondm204&type=repositories',
      },
      {
        label: 'View demo',
        url: 'https://drive.google.com/drive/folders/1UReEkhxKTj_eEqSZJdWXJ1cV7b3qcce3',
      },
    ],
  },
  {
    name: 'CoffeeShop',
    subtitle: 'Coffee Shop Management System',
    category: 'WEB APPLICATION · PERSONAL PROJECT',
    description:
      'A coffee shop management application built with the Spring ecosystem, a server-rendered interface, and a MySQL database.',
    image: asset('coffeeshop-project.png'),
    imageAlt: 'CoffeeShop management application interface',
    color: 'sand',
    technologies: ['Java', 'Spring Boot', 'Spring MVC', 'MySQL'],
    links: [
      { label: 'Source code', url: 'https://github.com/sondm204/CoffeeShop' },
    ],
  },
];

export const skillGroups = [
  {
    name: 'Backend & architecture',
    detail: 'The foundation.',
    icon: 'server',
    skills: [
      'Java',
      'Spring Boot',
      'Spring Cloud',
      'Spring Security',
      'JPA / Hibernate',
      'Microservices',
      'RESTful APIs',
      'Outbox & Saga patterns',
      'Distributed locking',
    ],
  },
  {
    name: 'Frontend & applications',
    detail: 'The experience.',
    icon: 'code',
    skills: [
      'TypeScript',
      'JavaScript',
      'React',
      'Next.js',
      'Express.js',
      'C#',
      '.NET',
    ],
  },
  {
    name: 'Data & messaging',
    detail: 'The connections.',
    icon: 'database',
    skills: [
      'PostgreSQL',
      'MySQL',
      'MongoDB',
      'SQL Server',
      'Redis',
      'Kafka',
      'MQTT',
      'Event-driven architecture',
    ],
  },
  {
    name: 'Delivery & observability',
    detail: 'The bigger picture.',
    icon: 'workflow',
    skills: [
      'Docker',
      'Jenkins',
      'GitLab',
      'Google Cloud',
      'CI/CD',
      'Grafana',
      'Distributed tracing',
      'Centralized logging',
      'Git',
      'Jira',
    ],
  },
];
