"use client";

import { motion, useReducedMotion } from "framer-motion";
import { steps } from "@/data/content";

export default function Process() {
  const reduce = useReducedMotion();
  return (
    <section id="process" className="px-6 py-24 md:px-12">
      <h2 className="font-display text-5xl font-bold uppercase leading-none md:text-7xl">
        How we work
      </h2>
      <div className="relative mt-16">
        <motion.div
          aria-hidden
          className="absolute left-0 top-0 hidden h-0.5 w-full origin-left bg-espresso md:block"
          initial={reduce ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: "-20%" }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        />
        <ol className="grid gap-10 md:grid-cols-5 md:gap-6 md:pt-8">
          {steps.map((s, i) => (
            <li key={s.title} className="border-t-2 border-espresso/30 pt-6 md:border-0 md:pt-0">
              <span className="font-display text-6xl font-bold text-caramel">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-2 font-display text-2xl font-semibold uppercase">{s.title}</h3>
              <p className="mt-2 text-sm">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
