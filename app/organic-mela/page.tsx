import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CalendarDays, CheckCircle2, HandHeart, MapPin, Megaphone, Sprout, Store, Users } from "lucide-react";
import { JsonLd, breadcrumbJsonLd } from "@/shared/components/seo/jsonLd";

export const metadata: Metadata = {
  title: "Organic Mela | A Farmer-First Marketplace",
  description: "Join Organic Mela from the 25th to the 28th for four days of natural farming, local enterprise, eco-innovation and community in one vibrant marketplace.",
  alternates: { canonical: "/organic-mela" },
  openGraph: { title: "Organic Mela | A Farmer-First Marketplace", description: "Four days celebrating natural farmers, FPOs, terrace gardeners, start-ups and eco-entrepreneurs.", url: "https://agriminds.org/organic-mela", type: "website" },
};

const schedule = [
  ["25th", "Opening day", "Welcome gathering, farmer stories and the marketplace opening."],
  ["26th", "Grower’s day", "Natural farming conversations, FPO showcases and practical learning."],
  ["27th", "Enterprise day", "Meet start-ups, eco-entrepreneurs, mentors and market partners."],
  ["28th", "Community day", "A celebration of local food, sustainable living and shared action."],
];

const people = ["Natural farmers and FPOs", "Terrace gardeners and food makers", "Agri and climate start-ups", "Eco-entrepreneurs and conscious brands"];

export default function OrganicMelaPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Organic Mela", url: "https://agriminds.org/organic-mela" }])} />
      <section className="relative overflow-hidden bg-[#193b2a] px-5 py-20 text-[#f7f3e7] sm:px-8 sm:py-28">
        <div className="absolute -right-20 -top-24 h-80 w-80 rounded-full bg-[#e8a43a]/25 blur-3xl" aria-hidden="true" />
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.08fr_0.92fr]">
          <div className="relative z-10 max-w-2xl"><p className="mb-5 text-sm font-bold uppercase tracking-[0.24em] text-[#e8a43a]">A Farmer-First celebration</p><h1 className="font-display text-5xl font-bold leading-[0.95] tracking-tight sm:text-7xl">Good food.<br /><span className="text-[#e8a43a]">Good soil.</span><br />Good people.</h1><p className="mt-7 max-w-xl text-lg leading-8 text-[#d7e3d3]">Organic Mela brings natural farmers, FPOs, terrace gardeners, start-ups and eco-entrepreneurs together in one vibrant marketplace.</p><div className="mt-9 flex flex-wrap gap-3"><a href="https://organicmela.org/" className="rounded-full bg-[#e8a43a] px-6 py-3.5 font-bold text-[#193b2a] transition hover:bg-[#f1bb60]">Book a stall</a><Link href="#schedule" className="rounded-full border border-[#8fab91] px-6 py-3.5 font-bold text-white transition hover:bg-white/10">View the schedule</Link></div><div className="mt-9 flex flex-wrap gap-5 text-sm text-[#d7e3d3]"><span className="flex items-center gap-2"><CalendarDays className="h-4 w-4 text-[#e8a43a]" />25th–28th</span><span className="flex items-center gap-2"><MapPin className="h-4 w-4 text-[#e8a43a]" />Andhra Pradesh</span></div></div>
          <div className="relative mx-auto w-full max-w-md overflow-hidden rounded-[2rem] border-8 border-[#f1e6ce] shadow-2xl"><Image src="/organic-mela-poster.jpeg" alt="Visakha Organic Mela 2026 poster featuring farmers, FPOs, organic brands and event details" width={1199} height={1312} priority className="h-auto w-full object-cover" /></div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28"><div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start"><div><p className="text-sm font-bold uppercase tracking-[0.2em] text-[#d36e35]">More than a market</p><h2 className="mt-3 font-display text-4xl font-bold leading-tight text-[#193b2a] sm:text-5xl">A place to meet the hands behind our food.</h2></div><div><p className="text-lg leading-8 text-[#4d6653]">Organic Mela is a four-day gathering for people who care about the way food is grown, made and shared. Come to discover honest products, exchange practical ideas, support local enterprise and find your place in the movement.</p><div className="mt-8 grid gap-3 sm:grid-cols-2">{people.map((item) => <div key={item} className="flex items-start gap-3 rounded-2xl border border-[#d8e2cf] bg-white/70 p-4 text-sm font-semibold text-[#31523d]"><CheckCircle2 className="mt-0.5 h-5 w-5 flex-none text-[#d36e35]" />{item}</div>)}</div></div></div></section>

      <section id="schedule" className="bg-[#eaf0e2] px-5 py-20 sm:px-8 sm:py-28"><div className="mx-auto max-w-7xl"><p className="text-sm font-bold uppercase tracking-[0.2em] text-[#d36e35]">Save the dates</p><h2 className="mt-3 font-display text-4xl font-bold text-[#193b2a] sm:text-5xl">Four days of discovery</h2><div className="mt-10 grid gap-4 md:grid-cols-4">{schedule.map(([date, title, description]) => <article key={date} className="rounded-3xl border border-[#d0ddc9] bg-[#fbf7ed] p-6"><p className="font-display text-4xl font-bold text-[#d36e35]">{date}</p><h3 className="mt-6 text-lg font-bold text-[#193b2a]">{title}</h3><p className="mt-2 text-sm leading-6 text-[#5e735f]">{description}</p></article>)}</div></div></section>

      <section id="stall-booking" className="bg-[#d36e35] px-5 py-20 text-white sm:px-8 sm:py-24"><div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-center"><div><p className="text-sm font-bold uppercase tracking-[0.2em] text-[#ffe0a2]">Bring your work to the mela</p><h2 className="mt-3 font-display text-4xl font-bold sm:text-5xl">Your stall belongs in the story.</h2><p className="mt-5 max-w-2xl text-lg leading-8 text-[#fff2df]">Share your harvest, products, ideas or services with a community that values thoughtful enterprise. Stall enquiries are now open.</p></div><div className="rounded-3xl bg-[#193b2a] p-7"><Store className="h-8 w-8 text-[#e8a43a]" /><h3 className="mt-5 text-xl font-bold">Reserve a stall</h3><p className="mt-2 text-sm leading-6 text-[#d7e3d3]">Tell us what you would like to showcase and our team will get back to you with the next steps.</p><a href="https://organicmela.org/" className="mt-6 inline-flex rounded-full bg-[#e8a43a] px-5 py-3 font-bold text-[#193b2a] transition hover:bg-[#f1bb60]">Book a stall</a></div></div></section>

      <section id="sponsors" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28"><div className="grid gap-6 md:grid-cols-3"><div className="rounded-3xl border border-[#d8e2cf] bg-white/70 p-7"><Megaphone className="h-7 w-7 text-[#d36e35]" /><h2 className="mt-5 text-xl font-bold">Sponsor the movement</h2><p className="mt-3 text-sm leading-7 text-[#5e735f]">Help make a farmer-first marketplace possible and connect your brand with a more sustainable food future.</p></div><div id="volunteer" className="rounded-3xl border border-[#d8e2cf] bg-white/70 p-7"><HandHeart className="h-7 w-7 text-[#d36e35]" /><h2 className="mt-5 text-xl font-bold">Volunteer with us</h2><p className="mt-3 text-sm leading-7 text-[#5e735f]">Lend your time, energy and local knowledge to help visitors, makers and farmers feel at home.</p></div><div className="rounded-3xl border border-[#d8e2cf] bg-white/70 p-7"><Users className="h-7 w-7 text-[#d36e35]" /><h2 className="mt-5 text-xl font-bold">Bring your people</h2><p className="mt-3 text-sm leading-7 text-[#5e735f]">Bring your family, team or community. Everyone who cares about better food is welcome.</p></div></div><div className="mt-10 rounded-[2rem] bg-[#193b2a] p-8 text-[#f7f3e7] sm:p-12"><div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center"><div><p className="text-sm font-bold uppercase tracking-[0.2em] text-[#e8a43a]">Be part of it</p><h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">The best marketplaces are made by communities.</h2></div><a href="mailto:contact@organicmela.org" className="inline-flex w-fit rounded-full bg-[#e8a43a] px-6 py-3.5 font-bold text-[#193b2a] transition hover:bg-[#f1bb60]">Contact the team</a></div></div></section>

      <section id="gallery" className="bg-[#f0e5d0] px-5 py-20 sm:px-8 sm:py-24"><div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center"><div><Sprout className="h-8 w-8 text-[#d36e35]" /><h2 className="mt-5 font-display text-4xl font-bold text-[#193b2a]">Come curious. Leave connected.</h2><p className="mt-5 text-lg leading-8 text-[#4d6653]">Walk through the marketplace, taste something new, hear a farmer’s story and leave with one small action you can take home.</p></div><Image src="/brand/images/hero-banner.webp" alt="A lively agricultural community gathering" width={1600} height={900} loading="lazy" className="h-72 w-full rounded-[2rem] object-cover sm:h-96" /></div></section>
    </>
  );
}
