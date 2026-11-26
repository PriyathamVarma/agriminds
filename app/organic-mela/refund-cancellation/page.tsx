import type { Metadata } from "next";
import Link from "next/link";
import { RotateCcw } from "lucide-react";
import Breadcrumbs from "@/shared/components/seo/breadcrumbs";

export const metadata: Metadata = {
  title: "Refund & Cancellation Policy | Organic Mela",
  description: "Understand cancellation windows, refund timelines and eligible scenarios for Organic Mela stall bookings and event participation.",
  alternates: { canonical: "/organic-mela/refund-cancellation" },
};

const sections = [
  ["1. Scope", "This policy applies exclusively to services involving stall booking, slot reservations, or event participation fees made via organicmela.org and operated by agriDNA Ventures (OPC) Pvt Ltd. Organic Mela payments will be collected through organicmela.org, which is managed by the AgriMinds team. For these Organic Mela services, organicmela.org and agriminds.org follow the same Terms & Conditions and Refund & Cancellation Policy. There is no sale or shipment of physical goods under these bookings."],
  ["2. Cancellation & Refund Requests", "Bookings for stalls or slots may be cancelled at any time up to 72 hours before the scheduled event date or slot start time, through written request to our support team (contact@organicmela.org or WhatsApp/phone). Cancellations requested less than 72 hours before the booked stall or slot time may not be eligible for a refund, except in cases of event cancellation by the organizer, technical failure, or other exceptional circumstances determined at the sole discretion of the Platform."],
  ["3. Event Organizer-Driven Cancellation", "If a booking is cancelled by the event organizer due to reasons such as force majeure, government directives, or safety protocols, all affected users will receive a full refund to their original payment method."],
  ["4. Refund Terms", "Refunds for eligible cancellations will be processed and the amount credited to the original payment method within 3–5 business days from the date of approval. Users will receive written confirmation of cancellation and refund initiation via registered contact details. Any payment gateway or convenience fee, where applicable, may be non-refundable unless the event itself is cancelled by the organizer."],
  ["5. Non-Refundable/Non-Cancellable Scenarios", "Refunds or cancellations will not be processed for:\nNo-show or absence at the booked stall or slot.\nRequests made after the completion of the event or booked slot time.\nBreach of terms, code of conduct, or engagement in fraudulent activity."],
  ["6. Dispute Resolution", "Any disputes or grievances must be raised with our support team at contact@organicmela.org or via phone/WhatsApp within 7 days of the scheduled event date. The Platform will review all requests in good faith and respond within 5 business days."],
  ["7. Changes to Policy", "Organic Mela reserves the right to amend this policy at any time. Changes will be effective upon posting on the Organicmela.org website."],
  ["8. Jurisdiction", "All matters relating to cancellation, refund, or dispute resolution shall be governed by the laws of Andhra Pradesh, India, and subject to the exclusive jurisdiction of its courts."],
] as const;

export default function RefundCancellationPage() {
  return <div className="mx-auto max-w-4xl px-5 py-16 sm:px-8 sm:py-24"><Breadcrumbs items={[{ name: "Organic Mela", href: "/organic-mela" }, { name: "Refund & Cancellation Policy" }]} /><div className="rounded-[2rem] border border-[#d8e2cf] bg-white/70 p-7 sm:p-12"><div className="flex items-start gap-4 border-b border-[#e1e8dc] pb-8"><span className="flex h-12 w-12 flex-none items-center justify-center rounded-2xl bg-[#e8f0e2] text-[#d36e35]"><RotateCcw className="h-6 w-6" /></span><div><p className="text-sm font-bold uppercase tracking-[0.18em] text-[#d36e35]">Refund</p><h1 className="mt-2 font-display text-4xl font-bold text-[#193b2a] sm:text-5xl">Refund &amp; Cancellation Policy</h1></div></div><div className="mt-9 space-y-9">{sections.map(([title, body]) => <section key={title}><h2 className="text-lg font-bold text-[#193b2a]">{title}</h2><div className="mt-2 space-y-2 text-[1rem] leading-7 text-[#4d6653]">{body.split("\n").map((line) => <p key={line}>{line}</p>)}</div></section>)}</div><div className="mt-10 rounded-2xl bg-[#eaf0e2] p-5 text-sm leading-7 text-[#31523d]"><p className="font-bold text-[#193b2a]">Contact for refunds and cancellations</p><p>Email: contact@organicmela.org</p><p>Email: contact@agriminds.org</p><p>Phone/WhatsApp: +91 8500124351</p></div><p className="mt-7 text-sm text-[#5e735f]">Need the participation rules? Read our <Link href="/organic-mela/terms" className="font-semibold text-[#d36e35] underline">Terms &amp; Services</Link>.</p></div></div>;
}
