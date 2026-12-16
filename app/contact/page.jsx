import ContactForm from "./ContactForm";
import { pageMeta } from "../../lib/seo";

export const metadata = pageMeta({
  title: "Contact CZone Software | Bengaluru & Hyderabad",
  description:
    "Talk to CZone Software about IT staffing, managed IT operations, application support, PMaaS, back office or web services. Offices in Bengaluru and Hyderabad.",
  path: "/contact",
  ogTitle: "Contact CZone Software | Bengaluru & Hyderabad",
  ogDescription:
    "Talk to CZone Software about IT staffing, managed IT operations, application support, PMaaS, back office or web services. Offices in Bengaluru and Hyderabad.",
});

export default function ContactPage() {
  return <ContactForm />;
}
