"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { btnOutline, btnPrimary } from "@/lib/ui";

const lines = [
  { text: "We turn ideas", color: "text-espresso" },
  { text: "into digital", color: "text-caramel" },
  { text: "experiences.", color: "text-espresso" },
];

export default function Hero() {
  const reduce = useReducedMotion();
  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <section className="flex min-h-screen flex-col justify-end px-6 pb-12 pt-32 md:px-12">
      <div className="grid items-end gap-10 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <h1 className="font-display text-[clamp(3.5rem,11vw,10rem)] font-bold uppercase leading-[0.86]">
            {lines.map((l, i) => (
              <span key={l.text} className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  className={`block ${l.color}`}
                  initial={reduce ? false : { y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, delay: 0.15 * i, ease }}
                >
                  {l.text}
                </motion.span>
              </span>
            ))}
          </h1>
          <p className="mt-8 max-w-xl text-lg">
            We help ambitious businesses build their digital presence through powerful visuals,
            strategic content, compelling videos, and modern websites.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/#work" className={btnPrimary}>
              Explore our work
            </Link>
            <Link href="/contact" className={btnOutline}>
              Start a project
            </Link>
          </div>
        </div>
        <motion.div
          className="hidden lg:col-span-4 lg:block"
          initial={reduce ? false : { opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6, ease }}
        >
          <div className="relative aspect-[4/5] overflow-hidden bg-espresso">
            <Image
              src="/work/good-coffee.jpg"
              alt="Sample coffee poster designed for a concept brand"
              fill
              priority
              sizes="30vw"
              className="object-cover"
            />
          </div>
          <p className="mt-2 text-sm">Sample concept work</p>
        </motion.div>
      </div>
      <a href="/#services" className="mt-12 inline-flex items-center gap-2 text-sm font-semibold">
        <ArrowDown size={16} aria-hidden /> Scroll
      </a>
    </section>
  );
}
