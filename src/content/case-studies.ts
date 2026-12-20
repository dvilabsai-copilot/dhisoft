export type CaseStudy = {
  slug: string;
  title: string;
  searchTitle: string;
  summary: string;
  challenge: string;
  workflow: { title: string; description: string }[];
  result: string;
  screenshot?: { src: string; alt: string; caption: string; width: number; height: number };
  demoUrl?: string;
  recording?: string;
  sourceUrl?: string;
  serviceSlug: string;
  industry?: "travel-hospitality";
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "rainwood",
    title: "RainWood Direct Booking Engine",
    searchTitle: "RainWood Direct Booking Engine Case Study",
    summary: "How DHISOFT built a direct hotel booking engine that connects room availability, occupancy-based pricing, reservations, and payments.",
    challenge: "Guests need to trust that the room they choose is still available when they check out. The booking system also needs to handle delayed payment callbacks, expired holds, and cancellations without leaving rooms incorrectly reserved.",
    workflow: [
      { title: "Search rooms and prices", description: "Guests choose a property, dates, and occupancy to search for suitable rooms and rates." },
      { title: "Hold inventory during checkout", description: "A temporary hold reserves capacity while guests complete payment. The reservation workflow accounts for concurrent attempts to book the same inventory." },
      { title: "Confirm, issue, or release", description: "Payment webhooks use idempotency so a repeated callback does not confirm a booking twice. The workflow covers vouchers, cancellations, and returning inventory when a hold expires or a reservation is cancelled." },
    ],
    result: "The open-source system brings the guest booking flow and the reservation lifecycle together. The public demo shows the room search entry point, and the source is available for reviewing how the booking application is built.",
    screenshot: {
      src: "/images/projects/rainwood-direct-booking.jpg",
      alt: "RainWood Hotels booking form with hotel, travel dates, rooms, and guest counts",
      caption: "The RainWood public demo starts with a room search by property, dates, and occupancy.",
      width: 1280,
      height: 800,
    },
    demoUrl: "https://demo.dhisoft.in/rainwood",
    sourceUrl: "https://github.com/kkversile/rainwood",
    serviceSlug: "api-integrations",
    industry: "travel-hospitality",
  },
  {
    slug: "voya-vendor-platform",
    title: "Voya Vendor Platform",
    searchTitle: "Voya Travel Vendor Platform Case Study",
    summary: "How DHISOFT built a B2B travel platform that connects vendor onboarding, tour and attraction catalogues, and agent bookings.",
    challenge: "A tours marketplace needs a clear path from a new vendor signing up to an agent booking an experience. Product details, availability, fulfilment, and settlements need to stay connected as different teams handle each step.",
    workflow: [
      { title: "Onboard and verify vendors", description: "The partner hub gives vendors an entry point to register and start verification before listing experiences." },
      { title: "Publish bookable experiences", description: "Vendors manage tours, tickets, and attractions as catalogue items with inventory and availability that agents can use to find bookable options." },
      { title: "Manage bookings and fulfilment", description: "The platform brings agent bookings, fulfilment, payment and settlement workflows into the same system so marketplace operators can work from shared booking records." },
    ],
    result: "The portfolio demo shows how the partner, agent, and operations workflows fit together. The recording walks through the platform, and the live demo opens the partner hub.",
    screenshot: {
      src: "/images/projects/voya-vendor-console.jpg",
      alt: "Voya Partner Hub with the registration entry point for tours and attractions vendors",
      caption: "The public Voya Partner Hub introduces the vendor registration process.",
      width: 1280,
      height: 800,
    },
    demoUrl: "https://demo.dhisoft.in/voya/",
    recording: "/media/projects/voya-vendor-platform-updated-i.mp4",
    serviceSlug: "saas-product-engineering",
    industry: "travel-hospitality",
  },
  {
    slug: "travel-os",
    title: "Travel OS",
    searchTitle: "Travel OS: Travel Operations Workflow Case Study",
    summary: "Explore the Travel OS portfolio project, a multi-tenant workflow system for travel enquiries, itineraries, quotations, bookings, and operations.",
    challenge: "A travel enquiry changes hands as teams put together an itinerary, calculate costs, prepare a quote, and coordinate a booking. Each handoff needs the context from the previous step.",
    workflow: [
      { title: "Capture the travel enquiry", description: "Start with the customer and enquiry, which provide the context for planning the trip." },
      { title: "Build and cost the itinerary", description: "Use the itinerary and costing workflow to prepare a quotation for the enquiry." },
      { title: "Carry the booking into operations", description: "The workflow connects booking and payment records with the role-based work of the operations team." },
    ],
    result: "The portfolio system brings enquiry, itinerary, costing, quotation, booking, payment, and operations into the same multi-tenant application.",
    sourceUrl: "https://github.com/kkversile/dhisoft-travel-os",
    serviceSlug: "enterprise-workflows",
    industry: "travel-hospitality",
  },
  {
    slug: "yes-we-care-admin",
    title: "Yes We Care Admin Panel",
    searchTitle: "Yes We Care: Care Enquiry Workflow Case Study",
    summary: "See how the Yes We Care portfolio demo organizes care service enquiries, follow-ups, and coordination in an administrative workspace.",
    challenge: "Care service enquiries can involve different kinds of assistance. Staff need a common place to see incoming requests and keep track of follow-ups while coordinating the next step.",
    workflow: [
      { title: "Organize incoming enquiries", description: "Review incoming care service and assistance requests in the administrative workspace." },
      { title: "Track follow-ups", description: "Keep follow-up work visible alongside the requests it relates to." },
      { title: "Coordinate assistance", description: "Use the workspace to support coordination across hospital assistance, home care, elder care, and healthcare concierge services." },
    ],
    result: "The portfolio demo shows a central administrative interface for reviewing service enquiries and organizing the follow-up work that supports day-to-day care operations.",
    screenshot: {
      src: "/images/projects/yes-we-care-admin-pr6.jpg",
      alt: "Yes We Care admin workspace with navigation for content, services, FAQs, and enquiries",
      caption: "The Yes We Care portfolio demo includes an Enquiries area alongside its content tools.",
      width: 1196,
      height: 546,
    },
    serviceSlug: "enterprise-workflows",
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((study) => study.slug === slug);
}

export function caseStudyHref(slug: string) {
  return `/case-studies/${slug}`;
}
