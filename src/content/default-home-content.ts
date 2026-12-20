import type { HomeContent } from "../types/cms";
import { homeSearchDescription, homeSearchTitle } from "./home-seo";
import { siteContact } from "./site-contact";

export const defaultHomeContent: HomeContent = {
  navigation: {
    brandName: "DHISOFT",
    logoText: "D",
    links: [
      { label: "Work", href: "#work" },
      { label: "Capabilities", href: "#capabilities" },
      { label: "Engineering", href: "#engineering" },
      { label: "Process", href: "#process" },
    ],
    cta: { label: "Discuss your project", href: "#contact" },
  },
  seo: {
    title: homeSearchTitle,
    description: homeSearchDescription,
    keywords: [
      "SaaS product engineering",
      "multi-tenant platforms",
      "workflow systems",
      "NestJS development",
      "API engineering",
    ],
    ogImage: "/images/cloud-bg.avif",
  },
  hero: {
    backgroundImage: "/images/cloud-bg.avif",
    badge: "Multi-domain SaaS & product engineering",
    titlePrefix: "Big ideas.",
    titleHighlight: "Working software.",
    description:
      "A product engineering partner for the systems your business runs on. We connect thoughtful design with the engineering underneath.",
    primaryCta: { label: "Discuss your project", href: "#contact" },
    secondaryCta: { label: "Explore our expertise", href: "#capabilities" },
  },
  audiences: [
    "SaaS platforms",
    "Workflow systems",
    "APIs & integrations",
    "Transaction engines",
    "Automation",
    "AI-enabled products",
    "Dashboards",
    "Multi-tenant systems",
  ],
  products: {
    eyebrow: "What we build",
    heading: "Software shaped around work.",
    items: [
      {
        key: "saas-platforms",
        icon: "Layers3",
        title: "SaaS platforms",
        text: "Multi-tenant operational software with roles, permissions, dashboards, audit trails and the domain model to support real teams.",
        sortOrder: 10,
        isActive: true,
      },
      {
        key: "workflow-systems",
        icon: "Workflow",
        title: "Workflow systems",
        text: "State-driven products that replace spreadsheets, email and fragmented manual operations with visible, accountable processes.",
        sortOrder: 20,
        isActive: true,
      },
      {
        key: "apis-integrations",
        icon: "Network",
        title: "APIs & integrations",
        text: "Secure application layers, supplier boundaries, payment flows, webhooks and background workers that keep systems connected.",
        sortOrder: 30,
        isActive: true,
      },
      {
        key: "transactional-products",
        icon: "BadgeCheck",
        title: "Transactional products",
        text: "Booking, inventory, reservations and payment systems where consistency, idempotency and recovery are part of the product.",
        sortOrder: 40,
        isActive: true,
      },
    ],
  },
  platform: {
    eyebrow: "The engineering underneath",
    heading: "One discipline. Many domains.",
    description:
      "The visible product is only one layer. We connect experience design to domain services, data, integrations and delivery so the system holds together after launch.",
    features: [
      "React / Next.js product surfaces",
      "Node.js / NestJS application layers",
      "PostgreSQL, MySQL & Prisma",
      "Queues, workers & webhooks",
      "Role-based access & auditability",
      "Docker, CI/CD & observability",
    ],
  },
  capabilities: {
    items: [
      {
        key: "product-discovery",
        icon: "ScanSearch",
        title: "Understand the workflow",
        text: "Map users, decisions, states, data and integrations before writing the first screen.",
        sortOrder: 10,
        isActive: true,
      },
      {
        key: "product-design",
        icon: "PanelsTopLeft",
        title: "Design the product",
        text: "Turn domain complexity into interfaces that make the next action obvious for every role.",
        sortOrder: 20,
        isActive: true,
      },
      {
        key: "full-stack-build",
        icon: "Code2",
        title: "Engineer the system",
        text: "Build the frontend, backend, APIs, automation and delivery path as one coherent product.",
        sortOrder: 30,
        isActive: true,
      },
    ],
  },
  pricing: {
    heading: "Have a workflow to improve?",
    description:
      "Bring the messy version: spreadsheets, approval chains, disconnected APIs or a product idea that needs a technical shape. We will help find the smallest credible path to a working system.",
    cardLabel: "A good first conversation covers",
    priceText: "Workflow → Product",
    cardDescription:
      "Industry, current process, users, integrations, constraints and the next useful milestone.",
    cta: { label: "Start the conversation", href: "#contact" },
  },
  footer: {
    brandName: "DHISOFT",
    description: "SaaS & product engineering for complex businesses.",
    email: siteContact.email,
  },
  dashboard: {
    enabled: false,
    revenue: "",
    revenueTarget: "",
    uptime: "",
    dataPoints: "",
    growth: "",
  },
  portfolio: {
    eyebrow: "Selected work",
    heading: "Products we have engineered.",
    description:
      "A cross-section of operational platforms, transaction engines and API systems. The interface is only the surface; the workflow is the work.",
    projects: [
      {
        key: "rural-skill-os",
        slug: "rural-skill-os",
        title: "Rural Skill & Livelihood OS",
        eyebrow: "Workforce & livelihood",
        category: "Enterprise workflow",
        shortDescription:
          "A multi-tenant operating system for the journey from candidate to income outcome.",
        description:
          "Candidate, counselling, training, assessment, certification, apprenticeship, employment and retention in one auditable workflow.",
        visual: "rural",
        stack: ["React", "NestJS", "PostgreSQL"],
        capabilities: ["Multi-tenancy", "RBAC", "Outcome tracking"],
        status: "Portfolio system",
        featured: true,
        sortOrder: 10,
        isActive: true,
        videoSource: "mp4",
        videoUrl: "/media/projects/rural-skill-os-i.mp4",
        githubUrl:
          "https://github.com/kkversile/dhisoft-rural-skill-livelihood-os",
      },
      {
        key: "rainwood",
        slug: "rainwood",
        title: "RainWood Direct Booking Engine",
        eyebrow: "Travel & hospitality",
        category: "Transactional platform",
        shortDescription:
          "Find available RainWood rooms by date and occupancy, then book online.",
        description:
          "Availability, occupancy-aware pricing, holds, reservations, payments, webhooks, vouchers, cancellations and inventory restoration.",
        visual: "rainwood",
        stack: ["Next.js", "NestJS", "Prisma", "PostgreSQL"],
        capabilities: [
          "Concurrency safety",
          "Idempotent webhooks",
          "Supplier boundary",
        ],
        status: "Open-source system",
        featured: true,
        sortOrder: 20,
        isActive: true,
        videoSource: "none",
        posterImage: "/images/projects/rainwood-direct-booking.jpg",
        liveDemoUrl: "https://demo.dhisoft.in/rainwood",
        githubUrl: "https://github.com/kkversile/rainwood",
      },
      {
        key: "community-events",
        slug: "community-events",
        title: "Community Events SaaS",
        eyebrow: "Communities & membership",
        category: "Operational SaaS",
        shortDescription:
          "A community operations platform that connects residents, events, capacity and contributions.",
        description:
          "Resident onboarding, CSV import, events, slot capacity, waitlists, contributions, payments, expenses and reports.",
        visual: "community",
        stack: ["React", "Node.js", "PostgreSQL"],
        capabilities: ["Capacity workflows", "Waitlists", "Reporting"],
        status: "Portfolio system",
        featured: true,
        sortOrder: 30,
        isActive: true,
        videoSource: "mp4",
        videoUrl: "/media/projects/community-project-demo.mp4",
        githubUrl: "https://github.com/kkversile/community-events-saas",
      },
      {
        key: "travel-os",
        slug: "travel-os",
        title: "Travel OS",
        eyebrow: "Travel operations",
        category: "Workflow platform",
        shortDescription:
          "A workflow system that moves a trip from enquiry to operation without losing the thread.",
        description:
          "Customer, enquiry, itinerary, costing, quotation, booking, payment and operations in a multi-tenant product surface.",
        visual: "travel",
        stack: ["React", "NestJS", "MySQL"],
        capabilities: [
          "Workflow modelling",
          "Quotations",
          "Role-based operations",
        ],
        status: "Portfolio system",
        featured: false,
        sortOrder: 40,
        isActive: true,
        videoSource: "mp4",
        videoUrl: "/media/projects/community-project-demo.mp4",
        githubUrl: "https://github.com/kkversile/dhisoft-travel-os",
      },
      {
        key: "mortgage-uwa",
        slug: "mortgage-uwa",
        title: "Mortgage UWA",
        eyebrow: "Financial workflow",
        category: "Demo / synthetic data",
        shortDescription:
          "A portfolio demonstration of consumer, operations and underwriting workflows.",
        description:
          "Document processing, private object storage, queue-driven OCR, conditions, tasks and audit trails. Synthetic/demo software; not a lending decision engine.",
        visual: "mortgage",
        stack: ["Next.js", "NestJS", "PostgreSQL"],
        capabilities: [
          "Queue processing",
          "Document workflows",
          "Audit trails",
        ],
        status: "Portfolio demo",
        featured: false,
        sortOrder: 50,
        isActive: true,
        videoSource: "mp4",
        videoUrl: "/media/projects/mortgage-uwa.mp4",
        githubUrl: "https://github.com/kkversile/mortgage-uwa-v0.1",
      },
      
{
  key: "voya-vendor-platform",
  slug: "voya-vendor-platform",
  title: "Voya Vendor Platform",
  eyebrow: "TRAVEL",
  category: "B2B PLATFORM",
  shortDescription:
    "A unified B2B platform for onboarding travel vendors, managing experiences and powering agent bookings.",
  description:
    "Vendor verification, product catalogue, inventory, availability, bookings, fulfilment, payments, settlements, performance and marketplace operations.",
  visual: "travel",
  stack: [],
  capabilities: [
    "Vendor onboarding",
    "Experience catalogue",
    "Booking operations",
  ],
  status: "Portfolio system",
  featured: false,
  sortOrder: 60,
  isActive: true,
 
  videoSource: "mp4",
  videoUrl: "/media/projects/voya-vendor-platform-updated-i.mp4",
  liveDemoUrl: "https://demo.dhisoft.in/voya",

},
      {
        key: "yes-we-care",
        slug: "yes-we-care",
        title: "Yes We Care",
        eyebrow: "HEALTHCARE",
        category: "CARE SERVICES WEBSITE",
        shortDescription:
          "A comprehensive healthcare and personal assistance website connecting individuals, families and organisations with compassionate, coordinated care and support services.",
        description:
          "An integrated service experience covering hospital assistance, home care, elder care, pre- and post-operative support, travel companionship, healthcare concierge, corporate care programmes and volunteer initiatives.",
        visual: "community",
        stack: ["HTML", "CSS", "JavaScript"],
        capabilities: [
          "Hospital assistance",
          "Home & elder care",
          "Healthcare concierge",
        ],
        status: "Portfolio demo",
        featured: false,
        sortOrder: 70,
        isActive: true,

        videoSource: "mp4",
        videoUrl: "/media/projects/yes-we-care(2).mp4",
        liveDemoUrl: "https://demo.dhisoft.in/ywc/index.html",
      },
      {
        key: "yes-we-care-admin",
        slug: "yes-we-care-admin",
        title: "Yes We Care Admin Panel",
        eyebrow: "HEALTHCARE",
        category: "CARE OPERATIONS ADMIN PANEL",
        shortDescription:
          "A centralised administration interface for managing care service enquiries, coordinating assistance requests and supporting day-to-day operations.",
        description:
          "An administrative workspace for organising incoming requests, tracking follow-ups and coordinating hospital assistance, home care, elder care and healthcare concierge services.",
        visual: "community",
        stack: [],
        capabilities: [
          "Service enquiries",
          "Care coordination",
          "Admin operations",
        ],
        status: "Portfolio demo",
        featured: false,
        sortOrder: 80,
        isActive: true,
        videoSource: "mp4",
        videoUrl: "/media/projects/yes-we-care-admin(2).mp4",
        liveDemoUrl: "https://demo.dhisoft.in/ywc/admin.html",
      },
      {
        key: "bizdiary",
        slug: "bizdiary",
        title: "BizDiary",
        eyebrow: "BUSINESS PRODUCTIVITY",
        category: "BUSINESS MANAGEMENT PLATFORM",
        shortDescription:
          "A centralised business organiser for managing contacts, follow-ups, meetings, financial records and everyday business activities.",
        description:
          "A mobile-friendly business management platform that brings together contact management, task scheduling, business transactions, goals, events, ticket records, learning resources and workspace administration in one organised digital environment.",
        visual: "community",
        stack: [],
        capabilities: [
          "Contact management",
          "Business activity tracking",
          "Financial record management",
        ],
        status: "Portfolio demo",
        featured: false,
        sortOrder: 90,
        isActive: true,
        videoSource: "mp4",
        videoUrl: "/media/projects/bizdiary.mp4",
        liveDemoUrl: "https://demo.dhisoft.in/bizdiary/",
      },
      {
        key: "giver",
        slug: "giver",
        title: "GIVER",
        eyebrow: "TOURISM & HERITAGE",
        category: "VISITOR MANAGEMENT PLATFORM",
        shortDescription:
          "A unified digital platform for temples, cultural institutions and heritage destinations to manage visitor reservations, entry services and donations.",
        description:
          "A visitor-facing booking platform and administrative workspace supporting darshan reservations, guided heritage tours, timed entry tickets, service pricing, slot availability, donation records, gate entry management and financial ledgers.",
        visual: "travel",
        stack: [],
        capabilities: [
          "Visitor reservations",
          "Donations and ticketing",
          "Institutional operations",
        ],
        status: "Portfolio demo",
        featured: false,
        sortOrder: 100,
        isActive: true,
        videoSource: "mp4",
        videoUrl: "/media/projects/giver.mp4",
        liveDemoUrl: "https://demo.dhisoft.in/giver/",
      },
     {
        key: "dvi-transport",
        slug: "dvi-transport",
        title: "DVI Transport",
        eyebrow: "TRAVEL & TRANSPORTATION",
        category: "TRANSPORT OPERATIONS PLATFORM",
        shortDescription:
          "A centralised transport management platform connecting customer enquiries, quotations, reservations, fleet allocation, dispatch operations and financial management.",
        description:
          "An end-to-end transport operations platform covering customer management, booking workflows, vehicle and driver allocation, trip sheets, supplier coordination, fleet maintenance, compliance, route management, tariff cards, invoicing, settlements and operational reporting.",
        visual: "travel",
        stack: [],
        capabilities: [
          "Fleet and dispatch management",
          "Quotations and reservations",
          "Transport finance and reporting",
        ],
        status: "Portfolio demo",
        featured: false,
        sortOrder: 110,
        isActive: true,
        videoSource: "mp4",
        videoUrl: "/media/projects/dvi-transport.mp4",
        liveDemoUrl: "https://demo.dhisoft.in/dvi-transport/",
      },
    ],
  },
  domains: {


    eyebrow: "Where the work applies",
    heading: "Software for complex industries.",
    items: [
      {
        key: "travel",
        title: "Travel & hospitality",
        description:
          "Operations, inventory, itineraries, reservations and supplier integrations.",
        items: ["Booking flows", "Availability", "Quotations", "Payments"],
        sortOrder: 10,
        isActive: true,
      },
      {
        key: "workforce",
        title: "Workforce & livelihood",
        description:
          "Longitudinal journeys where outcomes depend on many hand-offs.",
        items: ["Candidates", "Training", "Certification", "Employment"],
        sortOrder: 20,
        isActive: true,
      },
      {
        key: "communities",
        title: "Communities & membership",
        description:
          "The daily operating layer for people, events, capacity and communication.",
        items: ["Onboarding", "Events", "Waitlists", "Contributions"],
        sortOrder: 30,
        isActive: true,
      },
      {
        key: "financial",
        title: "Financial workflows",
        description:
          "Document-heavy systems that need queues, conditions and auditability.",
        items: [
          "Documents",
          "OCR queues",
          "Underwriting tasks",
          "Audit trails",
        ],
        sortOrder: 40,
        isActive: true,
      },
      {
        key: "commerce",
        title: "Commerce",
        description:
          "Connected catalogue and transaction systems with a clean API boundary.",
        items: ["Catalogue", "Variants", "Promotions", "Orders"],
        sortOrder: 50,
        isActive: true,
      },
      {
        key: "custom",
        title: "Custom SaaS",
        description:
          "If the operation is complex, the product should make the complexity legible.",
        items: ["Multi-tenancy", "RBAC", "Dashboards", "Reporting"],
        sortOrder: 60,
        isActive: true,
      },
    ],
  },
  principles: {
    eyebrow: "Product engineering principles",
    heading: "Dependable by design.",
    description:
      "These are not decorative badges. They are the decisions that keep a workflow product understandable and safe as more users, states and integrations arrive.",
    items: [
      {
        key: "multi-tenancy",
        title: "Multi-tenancy",
        description:
          "Boundaries are designed into the data and authorization model.",
        icon: "Building2",
        sortOrder: 10,
        isActive: true,
      },
      {
        key: "workflow-modelling",
        title: "Workflow modelling",
        description:
          "States, transitions and ownership stay explicit instead of hiding in screens.",
        icon: "GitBranch",
        sortOrder: 20,
        isActive: true,
      },
      {
        key: "transaction-integrity",
        title: "Transaction integrity",
        description:
          "Reservations, payments and inventory change together or recover cleanly.",
        icon: "ShieldCheck",
        sortOrder: 30,
        isActive: true,
      },
      {
        key: "idempotency",
        title: "Idempotency",
        description:
          "Retries and webhooks do not create duplicate business events.",
        icon: "RefreshCw",
        sortOrder: 40,
        isActive: true,
      },
      {
        key: "auditability",
        title: "Auditability",
        description:
          "Important decisions leave a useful trail for operators and teams.",
        icon: "History",
        sortOrder: 50,
        isActive: true,
      },
      {
        key: "observability",
        title: "Observability",
        description:
          "Health, jobs, failures and integrations are visible after deployment.",
        icon: "Activity",
        sortOrder: 60,
        isActive: true,
      },
    ],
  },
  engagement: {
    eyebrow: "How we build",
    heading:
      "Every stage has a clear next step.",
    description:
      "The work stays grounded in the workflow, then gets progressively more real: model, interface, system, deployment and learning.",
    steps: [
      {
        key: "discover",
        title: "Discover",
        description:
          "Understand users, workflow, data, decisions and integration landscape.",
        sortOrder: 10,
        isActive: true,
      },
      {
        key: "design",
        title: "Design",
        description:
          "Shape the domain model, architecture, UX and API contracts.",
        sortOrder: 20,
        isActive: true,
      },
      {
        key: "build",
        title: "Build",
        description:
          "Engineer frontend, backend, integrations, automation and tests.",
        sortOrder: 30,
        isActive: true,
      },
      {
        key: "launch",
        title: "Launch",
        description:
          "Deploy with sensible monitoring, documentation and production readiness.",
        sortOrder: 40,
        isActive: true,
      },
      {
        key: "evolve",
        title: "Evolve",
        description:
          "Improve the system as the operation, users and constraints change.",
        sortOrder: 50,
        isActive: true,
      },
    ],
  },
};
