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
    "Backend engineer and tech lead, building software since 2007. The work I do best is redesigning a backend while it keeps running and teaching the team the new design. Mostly Ruby and Rails, with Node.js and TypeScript alongside. I've worked on payments, healthcare, a crypto exchange, eCommerce and vehicle telematics. I lean on functional Domain-Driven Design, because it leaves little doubt about where each piece of code goes. I'll take boring infrastructure that works over clever infrastructure that doesn't.",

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
        'Core team of a vehicle-tracking platform with nearly 500,000 vehicles across México. Led the team that built DeviceManager (Rails), where equipment inventory and device commands live.',
        'Lead engineer on Encontrol, mostly on the Node/Express backend behind its React Native app.',
        'Support and extend iotHub, the Rust layer that processes device messages in real time. I joined after the initial build and have added features and new device models.',
        'Maintain device communications and message processing.',
        'DeviceManager and Encontrol both started as prototypes. They reached production because people kept using them every day.',
      ],
      stack: ['Rust', 'Ruby on Rails', 'Node.js', 'Express', 'React Native'],
    },
    {
      company: 'Monato',
      role: 'Senior Engineer (Contract)',
      period: 'Mar 2025 – Mar 2026',
      location: 'Remote',
      highlights: [
        'Led the audit and redesign of a Rails bill-payments API around functional DDD, hexagonal and event-driven patterns. V1 kept its interface and ran on the new domain underneath.',
        'Built the canary proxy that sent V1 payments to the new domain, one biller at a time, by percentage or by client, with a kill switch.',
        'Trained 4–5 developers who were new to DDD. By the sixth month they were writing their own use cases, so the work could go on after my contract ended.',
        'Worked with the team on a payment-provider integration after the redesign. It took one week; I was told earlier ones had taken up to two months.',
        'Built and deployed a V2 REST API on the same domain. It never opened to clients because the company changed scope first.',
        'Started a written proposal process so the team could argue on paper before writing code. I wrote 13 of the first 15 proposals.',
        'Built an experimental Claude Code plugin that took a proposal through planning, implementation and review.',
        'Added a persisted event store, dependency injection with dry-system, OpenTelemetry tracing and an E2E regression suite.',
      ],
      stack: [
        'Ruby on Rails',
        'dry-rb',
        'dry-system',
        'DDD',
        'Hexagonal',
        'Event-Driven',
        'OpenTelemetry',
      ],
    },
    {
      company: 'Invoy',
      role: 'Senior Full Stack Engineer',
      period: 'Sep 2019 – Mar 2025',
      location: 'Irvine, CA (Remote)',
      highlights: [
        'Proposed folding the microservices of a multi-tenant HIPAA healthcare platform back into a monolith. Deploys were complex, integrations kept shifting, and we had to understand the business before splitting it again.',
        'Our team replaced a 30-day charge with monthly subscriptions. We could replace the whole flow because it lived in a single use case.',
        'Worked with an outside DevOps engineer on the move from Heroku to AWS, then maintained and extended the infrastructure with Terraform and Docker.',
        'Built and maintained the core Sinatra APIs and React frontends.',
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
      role: 'Senior Software Engineer',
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
        'First engagement: assigned full-time by Pay By Group when Maker was short of developers. Second: part-time contract, covering backend support and maintenance after the tech lead left.',
        'Planned a step-by-step, zero-downtime upgrade of a Rails app that was out of support, and helped take it to Rails 5. Designed the hiring evaluation and gave the technical approval for two senior Rails hires.',
        'Built a Rails Engine generating email templates from marketing pages (MJML + Inkscape), tuned for Outlook.',
      ],
      stack: ['Ruby on Rails', 'React', 'Elasticsearch', 'MJML', 'AWS Lambda'],
    },
    {
      company: 'eFORMance',
      role: 'Senior Software Engineer (Contract)',
      period: 'Jul 2017 – Mar 2019',
      location: 'Edmonton, Canada (Remote)',
      highlights: [
        'Rewrote an underperforming Rails prototype into a production B2B SaaS; refocused scope to core needs.',
        'Stayed on part-time for support, security updates and small features where it was adopted.',
      ],
      stack: ['Ruby on Rails', 'Node.js', 'Kendo UI', 'DigitalOcean'],
    },
    {
      company: 'Pay By Group',
      role: 'Senior Software Engineer',
      period: 'Apr 2016 – May 2018',
      location: 'San Francisco Bay Area',
      highlights: [
        'Led the move to an API-first model for group payments: the Rails app became a modular Sinatra API with a React frontend, as part of API 2.0.',
        'Migrated payments to Stripe Connected Accounts — compliance and efficiency.',
        'Introduced Domain-Driven Design for the payment domain; XP practices.',
      ],
      stack: ['Ruby on Rails', 'Sinatra', 'React', 'Stripe', 'DDD'],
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
      role: 'Senior Software Engineer',
      period: 'Mar 2013 – Oct 2015',
      location: 'Colima, México',
      highlights: [
        'Led the team for Igobono, a high-demand social marketplace.',
        "Built a Sinatra API for Red Bull's photo-sharing media system, with Angular on the front end.",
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
        "Maintained a nonprofit organization's PHP website; worked on the ModCloth eCommerce platform.",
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
        'First professional role: worked on the laboratory module, for blood and other lab tests, of SAECCOL, the electronic medical records system that replaced handwritten paper records in Colima (PHP, Flex 3).',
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
