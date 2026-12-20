import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { ServicePageContent } from "@/content/service-pages";
import { aboutDhi, getServicePage, servicePages, travelIndustry } from "@/content/service-pages";
import { caseStudyHref, getCaseStudy, type CaseStudy } from "@/content/case-studies";
import { siteContact } from "@/content/site-contact";
import ContactForm from "@/components/contact/ContactForm";
import SiteMotion from "@/components/home/SiteMotion";
import "./editorial-home.css";

function SiteHeader() {
  return <header className="ed-header"><div className="ed-container ed-nav">
    <Link className="ed-brand ed-brand-logo" href="/" aria-label="DHISOFT homepage"><Image src="/images/dhisoft-logo.png" alt="DHISOFT" width={625} height={451} priority /></Link>
    <nav className="ed-sub-nav" aria-label="Primary navigation"><Link href="/#work">Work</Link><Link href="/services">Services</Link><Link href="/industries/travel-hospitality">Travel & hospitality</Link><Link href="/about">About</Link></nav>
    <details className="ed-sub-mobile-nav"><summary>Menu</summary><nav aria-label="Mobile navigation"><Link href="/#work">Work</Link><Link href="/services">Services</Link><Link href="/industries/travel-hospitality">Travel & hospitality</Link><Link href="/about">About</Link><Link href="/contact">Contact</Link></nav></details>
    <Link className="ed-btn ed-btn-dark ed-nav-cta" href="/contact">Discuss your project <ArrowUpRight size={14} aria-hidden="true" /></Link>
  </div></header>;
}

function SiteFooter({ email = siteContact.email }: { email?: string }) {
  return <footer className="ed-footer"><div className="ed-container ed-footer-grid">
    <div><Link className="ed-brand ed-brand-logo" href="/" aria-label="DHISOFT homepage"><Image src="/images/dhisoft-logo.png" alt="DHISOFT" width={625} height={451} /></Link><p>Custom software, SaaS products and operational systems shaped around real work.</p></div>
    <div><h2>Explore</h2><Link href="/services">Services</Link><Link href="/industries/travel-hospitality">Travel & hospitality</Link><Link href="/#work">Selected work</Link><Link href="/about">About DHI</Link></div>
    <div><h2>Talk to us</h2><a href={`mailto:${email}`}>{email}</a><a href={`tel:${siteContact.telephone}`}>{siteContact.phoneLabel}</a><Link href="/contact">Start a project <ArrowUpRight size={13} aria-hidden="true" /></Link></div>
  </div><div className="ed-container ed-footer-wordmark ed-reveal" aria-hidden="true">DHISOFT</div><div className="ed-container ed-footer-bottom"><span>© {new Date().getFullYear()} DHI Software Systems Private Limited</span><Link href="/">DHISOFT homepage</Link></div></footer>;
}

function PageFrame({ children, contactEmail }: { children: React.ReactNode; contactEmail?: string }) {
  return <main className="ed ed-subpage"><SiteMotion /><a className="ed-skip" href="#main-content">Skip to content</a><SiteHeader />{children}<SiteFooter email={contactEmail} /></main>;
}

function ContactCallout() {
  return <section className="ed-sub-contact" id="contact"><div className="ed-container ed-sub-contact-grid"><div><h2>Tell us what needs to work better.</h2><p>Share the workflow, the people involved and what is getting in the way. We’ll start with the problem and work out a sensible next step.</p><a className="ed-sub-email" href={`mailto:${siteContact.email}`}>{siteContact.email} <ArrowUpRight size={16} aria-hidden="true" /></a></div><ContactForm endpoint="/api/leads" /></div></section>;
}

export function ContactPage({ email }: { email: string }) {
  return (
    <PageFrame contactEmail={email}>
      <section id="main-content" className="ed-sub-hero ed-contact-page">
        <div className="ed-container ed-sub-contact-grid">
          <div>
            <h1>Contact DHI Software Systems</h1>
            <p>Tell our Hyderabad team what you’re building, who will use it, and which workflow or integration you need help with.</p>
            <div className="ed-contact-links">
              <a className="ed-btn ed-btn-ghost" href={`mailto:${email}`}>{email}</a>
              <a className="ed-btn ed-btn-ghost" href={`tel:${siteContact.telephone}`}>{siteContact.phoneLabel}</a>
            </div>
          </div>
          <div className="w-full"><ContactForm endpoint="/api/leads" /></div>
        </div>
      </section>
    </PageFrame>
  );
}

const portfolioSlugByTitle: Record<string, string> = {
  "Rural Skill & Livelihood OS": "rural-skill-os",
  "RainWood Direct Booking Engine": "rainwood",
  "Community Events SaaS": "community-events",
  "Travel OS": "travel-os",
  "Mortgage UWA": "mortgage-uwa",
  "Voya Vendor Platform": "voya-vendor-platform",
  "Yes We Care": "yes-we-care",
  "Yes We Care Admin Panel": "yes-we-care-admin",
};

function portfolioHref(title: string) {
  const slug = portfolioSlugByTitle[title];
  if (slug && getCaseStudy(slug)) return caseStudyHref(slug);
  return slug ? `/#project=${encodeURIComponent(slug)}` : "/#work";
}

export function ServicesLandingPage() {
  return <PageFrame><div id="main-content" className="ed-sub-main">
    <section className="ed-sub-hero"><div className="ed-container"><Link className="ed-back-link" href="/"><ArrowLeft size={15} aria-hidden="true" /> DHISOFT</Link><h1>Software development services</h1><p>DHISOFT builds custom applications and SaaS products, connects existing systems through APIs, and turns manual business processes into software.</p><Link className="ed-btn ed-btn-dark" href="#contact">Discuss your project <ArrowUpRight size={15} aria-hidden="true" /></Link></div></section>
    <section className="ed-sub-section ed-services-list"><div className="ed-container"><h2>Ways we can help</h2><div className="ed-service-links">{servicePages.map((service) => <ServiceLink key={service.slug} service={service} />)}</div></div></section>
    <ContactCallout />
  </div></PageFrame>;
}

function ServiceLink({ service }: { service: ServicePageContent }) {
  return <Link href={`/services/${service.slug}`} className="ed-service-link"><span><strong>{service.title}</strong><small>{service.summary}</small></span><ArrowUpRight size={19} aria-hidden="true" /></Link>;
}

function ProjectPlanningSection({ planning }: { planning: NonNullable<ServicePageContent["planning"]> }) {
  if ("intro" in planning) {
    return (
      <section className="ed-sub-section ed-project-planning">
        <div className="ed-container ed-about-copy">
          <h2>{planning.title}</h2>
          <p>{planning.intro}</p>
        </div>
      </section>
    );
  }

  return (
    <section className="ed-sub-section ed-project-planning">
      <div className="ed-container ed-service-story">
        <div>
          <h2>{planning.title}</h2>
          <ol>
            {planning.items.map(({ title, description }) => (
              <li key={title}><h3>{title}</h3><p>{description}</p></li>
            ))}
          </ol>
        </div>
        <div>
          <h2>Questions before you start</h2>
          <div className="ed-planning-answers">
            {planning.questions.map(({ question, answer }) => (
              <div key={question}><h3>{question}</h3><p>{answer}</p></div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ServiceDetailPage({ service }: { service: ServicePageContent }) {
  return <PageFrame><div id="main-content" className="ed-sub-main">
    <section className="ed-sub-hero"><div className="ed-container"><Link className="ed-back-link" href="/services"><ArrowLeft size={15} aria-hidden="true" /> All services</Link><h1>{service.title}</h1><p>{service.summary}</p><Link className="ed-btn ed-btn-dark" href="#contact">Discuss your project <ArrowUpRight size={15} aria-hidden="true" /></Link></div></section>
    <section className="ed-sub-section"><div className="ed-container ed-service-story"><div><h2>The problem</h2><p>{service.problem}</p><h2>How we approach it</h2><p>{service.approach}</p></div><div><h2>What we can build</h2><ul>{service.solution.map((item) => <li key={item}>{item}</li>)}</ul><h2>Common use cases</h2><ul>{service.useCases.map((item) => <li key={item}>{item}</li>)}</ul></div></div></section>
    {service.relatedWork.length > 0 && <section className="ed-sub-work"><div className="ed-container"><h2>Related work in the portfolio</h2><p>Explore the systems and demos already represented in the DHISOFT portfolio.</p><div className="ed-sub-project-links">{service.relatedWork.map((name) => <Link key={name} href={portfolioHref(name)}>{name}<ArrowUpRight size={15} aria-hidden="true" /></Link>)}</div></div></section>}
    {service.planning && <ProjectPlanningSection planning={service.planning} />}
    <section className="ed-sub-section ed-sub-back"><div className="ed-container"><Link href="/services"><ArrowLeft size={15} aria-hidden="true" /> Browse all services</Link></div></section>
    <ContactCallout />
  </div></PageFrame>;
}

export function TravelIndustryPage() {
  return (
    <PageFrame>
      <div id="main-content" className="ed-sub-main">
        <section className="ed-sub-hero ed-travel-hero">
          <div className="ed-container">
            <Link className="ed-back-link" href="/services"><ArrowLeft size={15} aria-hidden="true" /> Services</Link>
            <h1>{travelIndustry.title}</h1>
            <p>{travelIndustry.summary}</p>
            <Link className="ed-btn ed-btn-dark" href="#contact">Discuss a travel product <ArrowUpRight size={15} aria-hidden="true" /></Link>
          </div>
        </section>

        <div className="ed-sub-section">
          <div className="ed-container grid gap-12">
            {travelIndustry.offerings.map((offering) => (
              <section key={offering.id} id={offering.id} aria-labelledby={`${offering.id}-heading`} className="ed-service-story border-b border-slate-200 pb-12 last:border-b-0 last:pb-0">
                <div>
                  <h2 id={`${offering.id}-heading`}>{offering.title}</h2>
                  <p>{offering.description}</p>
                  <div className="ed-actions">
                    <Link href="#contact" className="ed-btn ed-btn-dark">{offering.enquiryLabel} <ArrowUpRight size={15} aria-hidden="true" /></Link>
                    <Link href={caseStudyHref(offering.caseStudySlug)} className="ed-inline-link">{offering.caseStudyLabel} <ArrowUpRight size={15} aria-hidden="true" /></Link>
                  </div>
                </div>
                <div>
                  <ul>{offering.capabilities.map((capability) => <li key={capability}>{capability}</li>)}</ul>
                </div>
              </section>
            ))}
          </div>
        </div>

        <section className="ed-sub-section">
          <div className="ed-container ed-service-story">
            <div>
              <h2>{travelIndustry.foodTours.title}</h2>
              <p>{travelIndustry.foodTours.description}</p>
            </div>
            <div>
              <ul>{travelIndustry.foodTours.workflow.map((step) => <li key={step}>{step}</li>)}</ul>
            </div>
          </div>
        </section>

        <ProjectPlanningSection planning={travelIndustry.planning} />
        <ContactCallout />
      </div>
    </PageFrame>
  );
}

export function CaseStudyPage({ study }: { study: CaseStudy }) {
  const service = getServicePage(study.serviceSlug);
  const screenshot = study.screenshot;

  return (
    <PageFrame>
      <article id="main-content" className="ed-sub-main">
        <header className={screenshot ? "ed-sub-hero ed-case-hero" : "ed-sub-hero"}>
          <div className="ed-container">
            <div>
              <Link className="ed-back-link" href="/#work"><ArrowLeft size={15} aria-hidden="true" /> Selected work</Link>
              <h1>{study.title}</h1>
              <p>{study.summary}</p>
              {(study.demoUrl || study.sourceUrl || study.recording) && <div className="ed-actions">
                {study.demoUrl && <a className="ed-btn ed-btn-dark" href={study.demoUrl}>Open public demo <ArrowUpRight size={15} aria-hidden="true" /></a>}
                {study.sourceUrl && <a className="ed-btn ed-btn-ghost" href={study.sourceUrl}>View source on GitHub <ArrowUpRight size={15} aria-hidden="true" /></a>}
                {study.recording && <a className="ed-btn ed-btn-ghost" href="#recording">Watch the recording</a>}
              </div>}
            </div>
            {screenshot && <figure className="ed-case-shot">
              <Image src={screenshot.src} alt={screenshot.alt} width={screenshot.width} height={screenshot.height} sizes="(max-width: 900px) 95vw, (max-width: 1440px) 52vw, 720px" />
              <figcaption>{screenshot.caption}</figcaption>
            </figure>}
          </div>
        </header>
        <section className="ed-sub-section ed-case-body">
          <div className="ed-container">
            <div className="ed-service-story">
              <div>
                <h2>The challenge</h2>
                <p>{study.challenge}</p>
                <h2>What the project delivered</h2>
                <p>{study.result}</p>
              </div>
              <div>
                <h2>How it works</h2>
                <ol className="ed-case-workflow">
                  {study.workflow.map((step) => (
                    <li key={step.title}><h3>{step.title}</h3><p>{step.description}</p></li>
                  ))}
                </ol>
              </div>
            </div>
            {study.recording && <section id="recording" className="ed-case-recording">
              <h2>Project walkthrough</h2>
              <video controls preload="none" playsInline width={1280} height={800} poster={screenshot?.src} aria-label={`${study.title} walkthrough`}>
                <source src={study.recording} type="video/mp4" />
                <a href={study.recording}>Open the walkthrough video</a>
              </video>
            </section>}
          </div>
        </section>
        <section className="ed-sub-work">
          <div className="ed-container">
            <h2>Build a similar system</h2>
            <div className="ed-sub-project-links">
              {study.industry === "travel-hospitality" && <Link href="/industries/travel-hospitality">Travel software development <ArrowUpRight size={15} aria-hidden="true" /></Link>}
              {service && <Link href={`/services/${service.slug}`}>{service.title} <ArrowUpRight size={15} aria-hidden="true" /></Link>}
              <Link href="/contact">Discuss your project <ArrowUpRight size={15} aria-hidden="true" /></Link>
            </div>
          </div>
        </section>
      </article>
    </PageFrame>
  );
}

export function AboutPage() {
  return <PageFrame><div id="main-content" className="ed-sub-main">
    <section className="ed-sub-hero"><div className="ed-container"><Link className="ed-back-link" href="/"><ArrowLeft size={15} aria-hidden="true" /> DHISOFT</Link><h1>{aboutDhi.title}</h1><p>{aboutDhi.summary}</p></div></section>
    <section className="ed-sub-section"><div className="ed-container ed-about-copy"><p className="ed-about-lead">{aboutDhi.description}</p><h2>How we think about engineering</h2><ul>{aboutDhi.principles.map((item) => <li key={item}>{item}</li>)}</ul><Link className="ed-btn ed-btn-dark" href="/#work">Explore selected work <ArrowUpRight size={15} aria-hidden="true" /></Link></div></section>
    <ContactCallout />
  </div></PageFrame>;
}
