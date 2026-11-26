import Link from "next/link";
import { Leaf, Mail, Phone } from "lucide-react";

const navigation = [
  ["Home", "/organic-mela"],
  ["About", "/organic-mela#about"],
  ["Event Schedule", "/organic-mela#schedule"],
  ["Stall Booking", "/organic-mela#stall-booking"],
  ["Sponsors", "/organic-mela#sponsors"],
  ["Volunteer", "/organic-mela#volunteer"],
  ["Gallery", "/organic-mela#gallery"],
  ["Contact", "/organic-mela#contact"],
] as const;

export default function OrganicMelaLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#fbf7ed] text-[#193b2a]">
      <header className="sticky top-0 z-50 border-b border-[#d8e2cf] bg-[#fbf7ed]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-5 py-4 sm:px-8">
          <Link href="/organic-mela" className="flex items-center gap-2.5" aria-label="Organic Mela home">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#e8a43a] text-[#193b2a]"><Leaf className="h-5 w-5" /></span>
            <span className="font-display text-xl font-bold tracking-tight sm:text-2xl">Organic Mela</span>
          </Link>
          <nav aria-label="Organic Mela navigation" className="hidden items-center gap-5 lg:flex">
            {navigation.map(([label, href]) => <Link key={href} href={href} className="text-sm font-medium text-[#4d6653] transition hover:text-[#d36e35]">{label}</Link>)}
          </nav>
          <a href="https://organicmela.org/" className="rounded-full bg-[#d36e35] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#b95927]">Book a stall</a>
        </div>
        <nav aria-label="Mobile Organic Mela navigation" className="scrollbar-hide flex gap-4 overflow-x-auto border-t border-[#e6ecdf] px-5 py-2.5 lg:hidden">
          {navigation.map(([label, href]) => <Link key={href} href={href} className="whitespace-nowrap text-xs font-semibold text-[#4d6653]">{label}</Link>)}
        </nav>
      </header>
      <main>{children}</main>
      <footer className="bg-[#193b2a] text-[#f4f1e5]">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5"><span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#e8a43a] text-[#193b2a]"><Leaf className="h-5 w-5" /></span><span className="font-display text-2xl font-bold">Organic Mela</span></div>
            <p className="mt-5 max-w-md text-sm leading-7 text-[#d7e3d3]">A Farmer-First celebration that unites natural farmers, FPOs, terrace gardeners, start-ups and eco-entrepreneurs in one vibrant marketplace.</p>
          </div>
          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#e8a43a]">Explore</h2>
            <div className="mt-5 grid gap-3 text-sm text-[#d7e3d3]">{navigation.slice(0, 4).map(([label, href]) => <Link key={href} href={href} className="transition hover:text-white">{label}</Link>)}<Link href="/organic-mela/terms" className="transition hover:text-white">Terms &amp; Services</Link><Link href="/organic-mela/refund-cancellation" className="transition hover:text-white">Refund &amp; Cancellation Policy</Link></div>
          </div>
          <div id="contact">
            <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#e8a43a]">Contact</h2>
            <div className="mt-5 space-y-4 text-sm text-[#d7e3d3]"><a className="flex items-center gap-2.5 hover:text-white" href="tel:+918500124351"><Phone className="h-4 w-4" />+91 850 012 4351</a><a className="flex items-center gap-2.5 hover:text-white" href="mailto:contact@organicmela.org"><Mail className="h-4 w-4" />contact@organicmela.org</a><p>Managed by agriDNA Ventures (OPC) Pvt Ltd.</p></div>
          </div>
        </div>
        <div className="border-t border-[#365542] px-5 py-5 text-center text-xs text-[#afc3b0]">Copyright © 2026 Organic Mela, Managed by agriDNA Ventures</div>
      </footer>
    </div>
  );
}
