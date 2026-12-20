import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import QRCodeCard from "@/components/QRCodeCard";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact",
  description: "Tell us about your project and we will reply by email.",
};

export default function ContactPage() {
  return (
    <>
      <section className="px-6 pb-24 pt-36 md:px-12">
        <h1 className="font-display text-6xl font-bold uppercase leading-none md:text-9xl">
          Start a project
        </h1>
        <div className="mt-16 grid gap-16 md:grid-cols-12">
          <div className="md:col-span-7">
            <ContactForm />
          </div>
          <div className="md:col-span-4 md:col-start-9">
            <h2 className="font-display text-3xl font-semibold uppercase">Reach us directly</h2>
            <ul className="mt-4 space-y-2">
              <li>{siteConfig.email}</li>
              <li>{siteConfig.phone}</li>
              <li>{siteConfig.location}</li>
            </ul>
            <ul className="mt-6 space-y-2 font-semibold">
              {siteConfig.socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="qr" className="bg-espresso px-6 py-24 text-cream md:px-12">
        <h2 className="max-w-3xl font-display text-5xl font-bold uppercase leading-none md:text-8xl">
          Our work. One scan away.
        </h2>
        <p className="mb-14 mt-6 max-w-xl text-cream/80">
          Discover our creative work, explore our services, and connect with our team. Scan the code
          to experience what we create.
        </p>
        <QRCodeCard />
      </section>
    </>
  );
}
