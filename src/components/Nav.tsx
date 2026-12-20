"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { btnPrimary } from "@/lib/ui";

const links = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/#services" },
  { label: "Our work", href: "/#work" },
  { label: "Process", href: "/#process" },
  { label: "Contact", href: "/contact" },
];

export default function Nav() {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [path]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors ${
        scrolled || open ? "border-b border-espresso/15 bg-cream" : "bg-transparent"
      }`}
    >
      <nav
        aria-label="Main"
        className="flex items-center justify-between px-6 py-4 md:px-12"
      >
        <Link href="/" className="flex items-center gap-3 font-display text-2xl font-bold uppercase tracking-wide">
          <Image src="/brand/logo-mark.png" alt="" width={36} height={36} priority />
          <span>
            Amedas <span className="text-caramel">Creative</span>
          </span>
        </Link>
        <ul className="hidden items-center gap-8 text-sm font-semibold md:flex">
          {links.map((l) => (
            <li key={l.label}>
              <Link
                href={l.href}
                aria-current={l.href === path ? "page" : undefined}
                className="underline-offset-8 hover:underline aria-[current=page]:underline"
              >
                {l.label}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/contact" className={btnPrimary}>
              Start a project
            </Link>
          </li>
        </ul>
        <button
          className="md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      {open && (
        <div className="fixed inset-0 -z-10 flex flex-col gap-6 bg-cream px-6 pt-28 md:hidden">
          {links.map((l) => (
            <Link key={l.label} href={l.href} className="font-display text-5xl font-bold uppercase">
              {l.label}
            </Link>
          ))}
          <Link href="/contact" className={`${btnPrimary} mt-4`}>
            Start a project
          </Link>
          <p className="mt-auto pb-8 text-sm">{siteConfig.name}</p>
        </div>
      )}
    </header>
  );
}
