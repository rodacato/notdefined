// Single source of truth for professional history.
// /cv renders this in full; /about reads a curated subset.
// English on purpose: the CV is an artifact for international applications.

export const cv = {
  name: 'Adrian Castillo',
  title: 'Senior Backend Engineer · Tech Lead',
  lane: 'Functional DDD · LLM integrations',
  location: 'Colima, México',
  email: 'rodacato@gmail.com',
  links: [
    { label: 'github.com/rodacato', href: 'https://github.com/rodacato' },
    {
      label: 'linkedin.com/in/rodacato',
      href: 'https://www.linkedin.com/in/rodacato/',
    },
    { label: 'notdefined.dev', href: 'https://notdefined.dev' },
  ],
  summary:
    "Backend engineer and tech lead with 17+ years shipping production systems — fintech payments, HIPAA healthcare, crypto exchanges, eCommerce, and IoT/telematics. Core stack Ruby/Rails and Node.js/TypeScript, with Rust in production for real-time device communications. Designs around functional Domain-Driven Design, hexagonal architecture, and event-driven patterns, and has led teams through redesigns and migrations. Builds with AI every day and keeps the result reviewable: functional DDD for the system, deliberate practice for the people. Prefers boring infrastructure that works over clever infrastructure that doesn't.",

  // Curated skills taxonomy — professional/proven first. LinkedIn's dated
  // endorsements (jQuery, CoffeeScript, ActionScript, etc.) are intentionally
  // left out; they date the profile without adding signal.
  skills: [
    {
      group: 'Backend',
      items: [
        'Ruby',
        'Ruby on Rails',
        'Sinatra',
        'Node.js',
        'TypeScript',
        'Rust',
        'API design (REST & GraphQL)',
        'Event-driven systems',
      ],
    },
    {
      group: 'Architecture',
      items: [
        'Domain-Driven Design',
        'Hexagonal architecture',
        'Clean architecture',
        'Microservices & modular monoliths',
        'dry-rb / dry-system',
      ],
    },
    {
      group: 'Frontend',
      items: ['JavaScript', 'React', 'React Native'],
    },
    {
      group: 'Data & messaging',
      items: ['PostgreSQL', 'MySQL', 'Redis', 'RabbitMQ'],
    },
    {
      group: 'Cloud & DevOps',
      items: [
        'AWS (EC2, Lambda, VPC)',
        'Terraform',
        'Docker',
        'Kamal',
        'CI/CD',
      ],
    },
    {
      group: 'Practices',
      items: [
        'TDD / BDD (RSpec)',
        'Agile / XP',
        'Technical leadership & mentoring',
      ],
    },
  ],

  experience: [
    {
      company: 'Encontrack',
      role: 'Senior Software Engineer (Contract)',
      period: 'Jun 2025 – Present',
      location: 'Remote',
      highlights: [
        'Core software team for a vehicle-tracking platform covering 200,000+ vehicles across México — maintaining the device-communications and message-processing systems.',
        'iotHub — the Rust processing layer for real-time device communications; joined after the initial build to support it in production and extend it with new features and new device models.',
        'DeviceManager (Rails) — equipment inventory and command dispatch; led the team building it.',
        'Encontrol — React Native apps with a Node/Express backend; lead engineer.',
        'DeviceManager and Encontrol both started as prototypes and consolidated into production internal systems and products by proving their value in daily operations.',
      ],
      stack: ['Rust', 'Ruby on Rails', 'Node.js', 'Express', 'React Native'],
    },
    {
      company: 'Monato',
      role: 'Senior Engineer (Contract)',
      period: 'Mar 2025 – Mar 2026',
      location: 'Remote',
      highlights: [
        'Led the audit and redesign of a bill-payments API (Ruby) around DDD, hexagonal and event-driven patterns; the new domain layer went live behind the existing V1.',
        'Helped the team build a payment-provider integration on the new design in one week, against up to two months reported before.',
        'Built and deployed the V2 REST interface behind a routing proxy for a gradual migration; a change in company scope stopped it before client release.',
        'Trained a team of 4–5 developers in the new architecture, so they could carry it on after my contract ended.',
        'Established a formal technical-proposal process — authored and documented 17 FIPs (Finco Improvement Proposals) — to guide engineering decisions across the team.',
        'Built an experimental AI-assisted workflow (Claude Code skills and commands) that guided a FIP from proposal through implementation and review.',
        'Implemented a persisted Event Store for domain events, dependency injection with dry-system, and OAuth 2.0 for the V2 API.',
        'Set up an E2E regression suite and a DevContainer to streamline team onboarding.',
      ],
      stack: [
        'Ruby',
        'dry-rb',
        'dry-system',
        'DDD',
        'Hexagonal',
        'Event-Driven',
        'OAuth 2.0',
      ],
    },
    {
      company: 'Invoy',
      role: 'Senior Full Stack Engineer',
      period: 'Sep 2019 – Mar 2025',
      location: 'Irvine, CA (Remote)',
      highlights: [
        'Core team scaling a HIPAA healthcare platform to 10x traffic — multi-tenancy, real-time availability, strict security on medical data.',
        'Migrated infrastructure from Heroku to AWS — better performance and cost.',
        'Proposed consolidating the microservices back into a monolith: deployment complexity and constant shifts in features and integrations made it clear the business had to be understood before splitting it again.',
        'Implemented HIPAA-compliant safeguards for sensitive medical data.',
        'Built and maintained core Sinatra/Ruby APIs and React frontends.',
      ],
      stack: [
        'Ruby',
        'Sinatra',
        'Sequel',
        'dry-rb',
        'React',
        'AWS',
        'Terraform',
        'Docker',
      ],
    },
    {
      company: 'michelada.io',
      role: 'Senior Software Engineer · Team Lead',
      period: 'Feb 2018 – Sep 2019',
      location: 'Colima, México',
      highlights: [
        'Led a team of 5 building a cryptocurrency exchange; RabbitMQ for order-book processing.',
        'Built a reporting microservice over a legacy system with JasperReports.',
        'Worked directly with clients; established reading clubs, blog posts, and internal training.',
      ],
      stack: ['Ruby on Rails', 'Sinatra', 'React', 'RabbitMQ'],
    },
    {
      company: 'Maker',
      role: 'Senior Software Engineer',
      period: '2017 – 2019 (two engagements)',
      location: 'San Francisco Bay Area',
      highlights: [
        'Led a Rails version upgrade for security and maintainability; designed the hiring eval and hired 2 senior Rails engineers.',
        'Built a Rails Engine generating email templates from marketing pages (MJML + Inkscape), tuned for Outlook.',
      ],
      stack: ['Ruby on Rails', 'React', 'Elasticsearch', 'MJML', 'AWS Lambda'],
    },
    {
      company: 'eFORMance',
      role: 'Senior Software Engineer',
      period: 'Jul 2017 – Mar 2019',
      location: 'Edmonton, Canada (Remote)',
      highlights: [
        'Rewrote an underperforming Rails prototype into a production B2B SaaS; refocused scope to core needs.',
        'Integrated Kendo UI; deployed on DigitalOcean for cost efficiency.',
      ],
      stack: ['Ruby on Rails', 'Node.js', 'Kendo UI', 'DigitalOcean'],
    },
    {
      company: 'Pay By Group',
      role: 'Senior Software Engineer',
      period: 'Apr 2016 – May 2018',
      location: 'San Francisco Bay Area',
      highlights: [
        'Led the transition to an API-first model for group-payment integrations.',
        'Migrated payments to Stripe Connected Accounts — compliance and efficiency.',
        'Introduced Domain-Driven Design for the payment domain; Sinatra APIs; XP practices.',
      ],
      stack: ['Ruby', 'Sinatra', 'Stripe', 'DDD'],
    },
    {
      company: 'Grupo Regalii (now Arcus, a Mastercard company)',
      earlier: true,
      role: 'Senior Software Engineer',
      period: 'Feb 2016 – May 2016',
      location: 'Remote',
      highlights: [
        'Maintained and improved cross-border payment APIs; private network links with providers in El Salvador & Costa Rica.',
        'AWS VPC setup for secure provider communication.',
      ],
      stack: ['Ruby on Rails', 'AWS (VPC)'],
    },
    {
      company: 'MagmaLabs (formerly Crowd Interactive)',
      earlier: true,
      role: 'Senior Software Engineer',
      period: 'Oct 2015 – Feb 2016',
      location: 'Colima, México',
      highlights: [
        'PayPal integration for eCommerce refunds; return-label automation; Heroku infrastructure.',
      ],
      stack: ['Ruby on Rails', 'PayPal', 'Heroku'],
    },
    {
      company: 'Crowd Interactive',
      earlier: true,
      role: 'Senior Software Engineer · Team Lead',
      period: 'Mar 2013 – Oct 2015',
      location: 'Colima, México',
      highlights: [
        'Led the team for Igobono, a high-demand social marketplace.',
        "Built a Sinatra & Angular API for Red Bull's photo-sharing media system.",
        'Balanced Heroku & Engine Yard; direct client engagement on product and feasibility.',
      ],
      stack: ['Ruby on Rails', 'Sinatra', 'AngularJS', 'Heroku', 'Engine Yard'],
    },
    {
      company: 'Freshout',
      earlier: true,
      role: 'Backend & DevOps Engineer',
      period: 'Nov 2010 – Mar 2013',
      location: 'Guadalajara, México',
      highlights: [
        'Built Rails backends for eCommerce, marketing, and social platforms.',
        'Managed Engine Yard / Rackspace infra; CI pipelines with RSpec.',
      ],
      stack: ['Ruby on Rails', 'Chef', 'Engine Yard', 'Rackspace', 'RSpec'],
    },
    {
      company: 'Crowd Interactive',
      earlier: true,
      role: 'Agile Web Developer',
      period: 'Dec 2008 – Nov 2010',
      location: 'Colima, México',
      highlights: [
        'Transitioned from PHP/Flex to Ruby on Rails; Flex UI for AI-powered assistants and Google Ads monitoring.',
        "Maintained a nonprofit organization's PHP website; built the Modcloth eCommerce platform.",
      ],
      stack: ['PHP', 'Flex', 'Ruby on Rails'],
    },
    {
      company: 'Secretaría de Salud',
      earlier: true,
      role: 'Web Developer',
      period: 'Dec 2007 – Dec 2008',
      location: 'Colima, México',
      highlights: [
        'First professional role: a digital medical-records system replacing manual workflows.',
        'Built a parallel prototype for a smooth legacy transition (PHP, Flex 3).',
      ],
      stack: ['PHP', 'Flex 3'],
    },
  ],

  education: [
    {
      school: 'Universidad de Colima',
      degree: 'B.E. Telemática',
      period: '2003 – 2007',
    },
  ],

  awards: ['Rails Rumble 2015 — 6th overall, 2nd among solo developers'],

  interests: [
    'Woodworking & DIY',
    'Board games & miniature painting',
    'Boxing',
  ],

  languages: [
    { name: 'Spanish', level: 'Native' },
    { name: 'English', level: 'Professional working' },
  ],
};
