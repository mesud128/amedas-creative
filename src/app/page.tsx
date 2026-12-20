import Image from "next/image";
import Link from "next/link";
import Hero from "@/components/Hero";
import Process from "@/components/Process";
import { projects, services, type Project } from "@/data/content";
import { btnPrimary } from "@/lib/ui";

function ProjectCard({ p }: { p: Project }) {
  const inner = (
    <>
      <div className={`relative overflow-hidden bg-espresso ${p.ratio}`}>
        {p.img ? (
          <Image
            src={p.img}
            alt={`${p.title}: ${p.text}`}
            fill
            sizes="(min-width: 768px) 40vw, 100vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full flex-col justify-between p-8 text-cream">
            <span className="text-sm text-cream/75">Live project</span>
            <span className="font-display text-5xl font-bold uppercase leading-none md:text-7xl">
              {p.title}
            </span>
          </div>
        )}
      </div>
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <h3 className="font-display text-2xl font-semibold uppercase">{p.title}</h3>
        <span className="text-sm">{p.category}</span>
      </div>
      <p className="mt-1 max-w-md text-sm text-espresso/80">{p.text}</p>
      <p className="mt-2 text-sm font-semibold">{p.href ? "View project" : "Sample concept"}</p>
    </>
  );
  return p.href ? (
    <a href={p.href} target="_blank" rel="noopener noreferrer" className={`group block ${p.span}`}>
      {inner}
    </a>
  ) : (
    <div className={`group ${p.span}`}>{inner}</div>
  );
}

export default function Home() {
  return (
    <>
      <Hero />

      <section id="services" className="bg-espresso px-6 py-24 text-cream md:px-12">
        <h2 className="max-w-3xl font-display text-5xl font-bold uppercase leading-none md:text-7xl">
          Four skills. One studio.
        </h2>
        <p className="mt-6 max-w-xl text-cream/80">
          One team handles your video, visuals, content and website, so your brand looks and sounds
          the same everywhere.
        </p>
        <div className="mt-16">
          {services.map((s) => (
            <div
              key={s.title}
              className="group grid gap-4 border-t border-cream/25 py-8 transition-colors hover:border-caramel md:grid-cols-12 md:items-baseline"
            >
              <h3 className="font-display text-4xl font-semibold uppercase transition-colors group-hover:text-caramel md:col-span-7 md:text-6xl">
                {s.title}
              </h3>
              <p className="max-w-md text-cream/80 md:col-span-5">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="work" className="px-6 py-24 md:px-12">
        <h2 className="font-display text-5xl font-bold uppercase leading-none md:text-7xl">
          Selected work
        </h2>
        <p className="mt-6 max-w-xl">
          EthioExam Prep is a live project. Pieces marked as samples are concept work made to show
          our style.
        </p>
        <div className="mt-16 grid items-start gap-x-6 gap-y-14 md:grid-cols-12">
          {projects.map((p) => (
            <ProjectCard key={p.title} p={p} />
          ))}
        </div>
      </section>

      <Process />

      <section className="bg-caramel px-6 py-24 text-espresso md:px-12">
        <h2 className="max-w-4xl font-display text-5xl font-bold uppercase leading-none md:text-8xl">
          Let&rsquo;s build something great together.
        </h2>
        <p className="mt-6 max-w-xl text-xl font-semibold">
          Have an idea, a brand to grow, or a project waiting to happen? Let&rsquo;s make it real.
        </p>
        <Link href="/contact" className={`${btnPrimary} mt-8`}>
          Start your project
        </Link>
      </section>
    </>
  );
}
