import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import Breadcrumbs from "@/shared/components/seo/breadcrumbs";

export const metadata: Metadata = {
  title: "Terms & Services | Organic Mela",
  description: "Read the terms that apply to Organic Mela registrations, stall bookings, payments and participation.",
  alternates: { canonical: "/organic-mela/terms" },
};

const sections = [
  ["1. Acceptance of Terms", "By registering, accessing, or using the Platform, you (“User”) consent to these legally binding Terms & Conditions (“Terms”). Organic Mela payments, including stall booking and event participation payments, will be collected through organicmela.org. The organicmela.org website is managed by the AgriMinds team, and organicmela.org and agriminds.org follow the same Terms & Conditions and Refund & Cancellation Policy for Organic Mela services."],
  ["2. User Eligibility", "Users must be 18 years or older, or under parental supervision.\nAll information provided must be accurate and up to date."],
  ["3. Account Creation & Management", "User is responsible for all actions under their account.\nUnauthorized access or breach must be reported immediately."],
  ["4. Product Listings & Orders", "All product information (pricing, availability, specs) is subject to change and may be revised post-order in case of genuine errors.\nOrder confirmation is contingent on payment authorization and stock availability.\nWe reserve the right to reject or process partial orders, with appropriate refunds."],
  ["5. Payment Terms", "Only accredited payment gateways and methods listed on the Platform may be used.\nAll payments are subject to industry-standard security checks.\nFraudulent, unauthorized, or unsuccessful payments will result in suspension or cancellation of orders/services."],
  ["6. Delivery & Shipping", "Logistics and shipping are handled via authorized third-party providers.\nDelivery schedules are estimates; actual timelines may vary due to uncontrollable circumstances."],
  ["7. Returns, Refunds & Cancellation", "All requests are processed per our Refund & Cancellation Policy. Decision regarding refund, return or cancellation is at the sole discretion of the Platform subject to compliance with applicable law."],
  ["8. License & Intellectual Property", "All content, software, logos, trademarks, and data on the Platform are owned by agriDNA Ventures (OPC) Pvt Ltd. Users are granted a limited, revocable license for personal and non-commercial use only."],
  ["9. Limitation of Liability", "Our liability is limited to direct damages only, up to the value of the disputed transaction. We are not responsible for indirect, consequential, or punitive damages."],
  ["10. Governing Law & Dispute Resolution", "All disputes will be resolved under the exclusive jurisdiction of courts of Andhra Pradesh, India, and in accordance with Indian law. Arbitration may be invoked if mutually agreed under the Arbitration & Conciliation Act, 1996."],
  ["11. Changes to Terms", "Platform reserves the right to modify Terms at any time, which will be notified on the Platform. Contact: contact@organicmela.org or contact@agriminds.org."],
] as const;

export default function TermsPage() {
  return <div className="mx-auto max-w-4xl px-5 py-16 sm:px-8 sm:py-24"><Breadcrumbs items={[{ name: "Organic Mela", href: "/organic-mela" }, { name: "Terms & Services" }]} /><div className="rounded-[2rem] border border-[#d8e2cf] bg-white/70 p-7 sm:p-12"><div className="flex items-start gap-4 border-b border-[#e1e8dc] pb-8"><span className="flex h-12 w-12 flex-none items-center justify-center rounded-2xl bg-[#e8f0e2] text-[#d36e35]"><ShieldCheck className="h-6 w-6" /></span><div><p className="text-sm font-bold uppercase tracking-[0.18em] text-[#d36e35]">Organicmela.org privacy &amp; participation terms</p><h1 className="mt-2 font-display text-4xl font-bold text-[#193b2a] sm:text-5xl">Terms &amp; Services</h1></div></div><div className="mt-9 space-y-9">{sections.map(([title, body]) => <section key={title}><h2 className="text-lg font-bold text-[#193b2a]">{title}</h2><div className="mt-2 space-y-2 text-[1rem] leading-7 text-[#4d6653]">{body.split("\n").map((line) => <p key={line}>{line}</p>)}</div></section>)}</div><p className="mt-10 border-t border-[#e1e8dc] pt-7 text-sm text-[#5e735f]">For refund requests, please read our <Link href="/organic-mela/refund-cancellation" className="font-semibold text-[#d36e35] underline">Refund &amp; Cancellation Policy</Link>.</p></div></div>;
}
