import Image from "next/image";
import Link from "next/link";
import { services } from "@/data/content";
import { siteConfig } from "@/lib/site-config";
import BackToTop from "./BackToTop";
import QRCodeCard from "./QRCodeCard";

export default function Footer() {
  return (
    <footer className="bg-espresso px-6 py-16 text-cream md:px-12">
      <div className="grid gap-12 md:grid-cols-12">
        <div className="md:col-span-4">
          <Image
            src="/brand/logo-full.jpg"
            alt={`${siteConfig.name}: Digital, Design, Innovation`}
            width={240}
            height={187}
          />
          <p className="mt-3 max-w-xs text-sm text-cream/80">{siteConfig.description}</p>
          <div className="mt-6">
            <QRCodeCard compact />
          </div>
        </div>
        <div className="md:col-span-3">
          <h2 className="font-semibold">Services</h2>
          <ul className="mt-3 space-y-2 text-sm text-cream/80">
            {services.map((s) => (
              <li key={s.title}>{s.title}</li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-2">
          <h2 className="font-semibold">Pages</h2>
          <ul className="mt-3 space-y-2 text-sm text-cream/80">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/#services">Services</Link></li>
            <li><Link href="/#work">Our work</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </div>
        <div className="md:col-span-3">
          <h2 className="font-semibold">Contact</h2>
          <ul className="mt-3 space-y-2 text-sm text-cream/80">
            <li>{siteConfig.email}</li>
            <li>{siteConfig.phone}</li>
            <li>{siteConfig.location}</li>
            {siteConfig.socials.map((s) => (
              <li key={s.label}><a href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-cream/25 pt-6 text-sm">
        <p>&copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
        <BackToTop />
      </div>
    </footer>
  );
}
