import type { Metadata } from "next";
import { ContactPage } from "@/components/home/MarketingPage";
import { getContactEmail } from "@/content/site-contact";
import { getHomeContent } from "@/lib/cms-api";

const title = "Contact DHI Software Systems in Hyderabad | DHISOFT";
const description = "Contact DHI Software Systems in Hyderabad to discuss a custom software, SaaS, workflow, or integration project.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/contact" },
  openGraph: { title, description, url: "/contact" },
};

export default async function Page() {
  const { footer } = await getHomeContent();
  return <ContactPage email={getContactEmail(footer.email)} />;
}
