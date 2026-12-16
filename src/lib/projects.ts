export type Project = {
  slug: string;
  number: string;
  title: string;
  category: string;
  role: string;
  company: string;
  stack: string[];
  description: string;
  headline: string;
  year: string;
  externalUrl: string;
  image: string;
  imageAlt: string;
  accent: string;
  contributions: string[];
  context: string;
  workflow: string[];
  outcome: string;
  scopeNote?: string;
};

export type Experience = {
  company: string;
  role: string;
  period: string;
  description: string[];
};

export type AdditionalWork = {
  title: string;
  description: string;
  stack: string[];
  href?: string;
};

export type SkillGroup = {
  label: string;
  items: string[];
};

// Labels describe the employment context; individual project dates were not supplied.
export const projects: Project[] = [
  {
    slug: "evisa",
    number: "01",
    title: "Global eVisa",
    category: "Full-stack / Admin systems",
    role: "Full-stack Developer",
    company: "The One Digi Corp",
    stack: ["Next.js", "Laravel", "React", "Inertia.js"],
    description:
      "Customer order management and editable public content for an online visa-services website.",
    headline: "From customer submissions to internal operations.",
    year: "Current work",
    externalUrl: "https://global-evisa.com/en",
    image: "/images/evisa.webp",
    imageAlt:
      "The public Global eVisa website, introducing its online visa services.",
    accent: "#A7B8FF",
    context:
      "Global eVisa connects a Next.js visa-services website with a dedicated React, Inertia.js and Laravel admin portal for orders and website content.",
    contributions: [
      "Built the database and set up the project.",
      "Developed admin order management using information submitted through customer application forms.",
      "Built admin tools for managing blogs, pricing, FAQs, and other public website content.",
      "Connected content configured in the admin system to the content displayed on the public website.",
    ],
    workflow: [
      "Customers submit their application information through the public forms.",
      "The admin system presents that information for internal order management.",
      "Administrators manage blogs, pricing, FAQs, and configurable website content.",
      "The public website displays the content configured in the admin system.",
    ],
    outcome:
      "Delivered the administration capabilities that connect customer submissions, order management, and editable public content within the application.",
    scopeNote:
      "The preview shows the public website. My main contribution was the admin system, database, and project setup within a team-built product.",
  },
  {
    slug: "valqua",
    number: "02",
    title: "VALQUA SPM",
    category: "Frontend / Industrial software",
    role: "Frontend Developer",
    company: "MIDOTA Software Company",
    stack: ["Vue 2", "Vue 3", "TypeScript", "Vuex", "Bootstrap", "SCSS"],
    description:
      "Vue frontend modules for daily equipment reports, OCR-assisted input, and flange reporting.",
    headline: "Practical interfaces for industrial reporting.",
    year: "Earlier work",
    externalUrl: "https://spm.valqua.co.jp/",
    image: "/images/valqua.webp",
    imageAlt:
      "The VALQUA SPM product introduction website, rather than the reporting application.",
    accent: "#B5D2B7",
    context:
      "VALQUA SPM is an industrial application for factory work and maintenance management.",
    contributions: [
      "Implemented daily-report interfaces for entering equipment measurements.",
      "Built frontend workflows for OCR-assisted input from captured images.",
      "Implemented interfaces for capturing and attaching photos to daily reports.",
      "Developed flange-report interfaces for recording flange parameters.",
      "Built reusable frontend components and integrated interfaces with the application backend.",
    ],
    workflow: [
      "Daily-report interfaces combine equipment readings with captured report photos.",
      "OCR-assisted input brings image-derived values into the reporting workflow.",
      "Flange-report interfaces provide a dedicated workflow for recording flange parameters.",
    ],
    outcome:
      "Delivered frontend modules for structured industrial reporting, including measurements, photos, and OCR-assisted input, with reusable components and backend integration.",
    scopeNote:
      "My contribution was frontend development on selected modules, including the OCR-related interfaces. The linked website introduces the product; it is not the reporting application I developed.",
  },
  {
    slug: "skyservice",
    number: "03",
    title: "Vietnam Sky Service",
    category: "Full-stack / Service website",
    role: "Full-stack Developer",
    company: "The One Digi Corp",
    stack: ["Next.js", "Laravel", "React", "Inertia.js"],
    description:
      "A customer-facing website for airport and travel services, with substantial full-stack participation.",
    headline: "An entry point to airport and travel services.",
    year: "Current work",
    externalUrl: "https://vietnamskyservice.com/en",
    image: "/images/skyservice.webp",
    imageAlt:
      "Vietnam Sky Service's public website for airport and travel services.",
    accent: "#F0CD9B",
    context:
      "Vietnam Sky Service presents airport assistance and travel services to customers.",
    contributions: [
      "Contributed full-stack development within the Next.js and Laravel application.",
      "Worked on a substantial portion of the website alongside the development team.",
    ],
    workflow: [
      "The public website introduces airport assistance and travel-service options.",
      "Travelers can explore services and enter their trip details in a price-enquiry form.",
      "The website provides entry points for booking or requesting a personalized quote.",
    ],
    outcome:
      "Delivered full-stack work within a live website that presents airport and travel services to customers.",
    scopeNote:
      "The service-selection and enquiry flow describes the public product. This was a team-built project, with substantial full-stack participation on my part.",
  },
  {
    slug: "offshore",
    number: "04",
    title: "Global Offshore",
    category: "Frontend / Corporate services",
    role: "Full-stack Developer / UI contribution",
    company: "The One Digi Corp",
    stack: ["Next.js", "Laravel"],
    description:
      "UI implementation for an international company-formation and corporate-services website.",
    headline: "A public interface for international corporate services.",
    year: "Current work",
    externalUrl: "https://global-offshore.org/en",
    image: "/images/offshore.webp",
    imageAlt:
      "Global Offshore's public website for international corporate services.",
    accent: "#D5BCEB",
    context:
      "Global Offshore presents international company-formation and corporate services.",
    contributions: [
      "Implemented user-interface work within the Next.js and Laravel project.",
      "Contributed to the customer-facing presentation of the corporate-services website.",
    ],
    workflow: [
      "The public website introduces international company-formation and corporate services.",
      "Visitors explore the service information and the website's contact entry points.",
    ],
    outcome:
      "Delivered UI work for the public corporate-services website as part of the development team.",
    scopeNote:
      "My company role was Full-stack Developer; my contribution to this project focused primarily on the UI.",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export const experiences: Experience[] = [
  {
    company: "The One Digi Corp",
    role: "Full-stack Developer",
    period: "Dec 2025 - Present",
    description: [
      "Build Next.js websites and dedicated React, Inertia.js and Laravel admin portals across four web platforms.",
      "Contribute to Global eVisa, Vietnam Sky Service, Global Offshore, and Fly Corp (TODC).",
      "For Global eVisa, develop the database, project setup, admin order management, and configurable public content.",
    ],
  },
  {
    company: "MIDOTA Software Company",
    role: "Web Developer",
    period: "Oct 2022 - Dec 2025",
    description: [
      "Developed Vue frontend modules for VALQUA SPM, including equipment reports, photos, OCR-assisted input, and flange reporting.",
      "Built reusable frontend components and collaborated with backend teams on application integration.",
      "On Chat Meeting, contributed frontend and backend real-time features while coordinating development tasks, team progress, and guidance for teammates.",
    ],
  },
];

export const additionalWork: AdditionalWork[] = [
  {
    title: "Fly Corp (TODC)",
    description:
      "A travel platform for flight search, visa and related services, developed within the team at The One Digi Corp.",
    stack: [],
    href: "https://todc.site/vi",
  },
  {
    title: "Chat Meeting",
    description:
      "Real-time messaging, group video calls, and project planning. As Web Developer and Team Leader on this project (Jan-Jun 2023), I contributed frontend and backend features and coordinated development tasks and team progress.",
    stack: ["Vue.js", "Vuex", "Laravel", "MySQL", "Docker", "WebSocket"],
  },
  {
    title: "Pharmastream-net",
    description:
      "Frontend and UI/UX contribution to an e-learning platform for doctors, with video courses and interactive exams (Oct 2023-Feb 2024). Collaborated with clients and backend teams.",
    // The earlier CV contains conflicting stack descriptions for this project.
    stack: [],
  },
];

export const personalProjects = [
  {
    title: "Smart Text-Cycle",
    label: "Personal project / Book circulation demo",
    description:
      "A book-circulation demo connecting a Laravel API and admin with a React Native / Expo mobile app.",
    stack: ["Laravel", "React Native", "Expo", "TypeScript", "PostgreSQL"],
    contributions: [
      "Role-based student and admin workflows for book contributions, review and pickup scheduling.",
      "QR handover and a points ledger connect the physical book exchange with application records.",
    ],
    links: [
      { label: "API & admin source", href: "https://github.com/vuhoang123/text-cycle-ueh" },
      { label: "Mobile source", href: "https://github.com/vuhoang123/text-cycle-ueh-mobile" },
    ],
  },
  {
    title: "Shorts Factory",
    label: "Personal project / Video workflow prototype",
    description:
      "A video workflow prototype that turns reviewed content into rendered MP4 output, with optional OpenAI adapters.",
    stack: ["Next.js", "Node.js", "PostgreSQL", "Redis", "BullMQ", "Remotion"],
    contributions: [
      "Redis / BullMQ queues run background video jobs; PostgreSQL stores workflow state.",
      "Remotion renders MP4 output for human review. Live social publishing is outside the current prototype.",
    ],
    links: [
      { label: "Explore the source", href: "https://github.com/vuhoang123/short-factory" },
    ],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    label: "Frontend",
    items: ["React", "Next.js", "Vue 2 / 3", "Inertia.js", "JavaScript", "TypeScript"],
  },
  {
    label: "Mobile",
    items: ["React Native", "Expo"],
  },
  {
    label: "Backend & data",
    items: ["PHP", "Laravel", "Node.js", "MySQL", "PostgreSQL", "Redis", "BullMQ", "WebSocket"],
  },
  {
    label: "Application work",
    items: [
      "Admin systems",
      "Order management",
      "Configurable content",
      "Reporting workflows",
    ],
  },
  {
    label: "State & tools",
    items: [
      "Vuex",
      "Redux / Redux Toolkit",
      "Git",
      "GitHub Actions",
      "Docker",
      "Postman",
      "Figma",
    ],
  },
  {
    label: "Collaboration",
    items: [
      "Team communication",
      "Agile / Scrum",
      "Project task coordination",
      "Technical documentation in English",
    ],
  },
  {
    label: "AI-assisted development",
    items: ["GPT", "Claude", "Solution design", "Code review", "Testing"],
  },
];
