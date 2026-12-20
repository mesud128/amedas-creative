import type { Metadata } from "next";
import { ensureTable, getSql } from "@/lib/db";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Inquiries", robots: { index: false, follow: false } };

type Row = {
  id: number;
  created_at: string | Date;
  name: string;
  email: string;
  company: string | null;
  service: string;
  budget: string | null;
  message: string;
};

export default async function AdminPage() {
  const sql = getSql();
  if (!sql) {
    return <section className="px-6 pb-24 pt-36 md:px-12">DATABASE_URL is not set.</section>;
  }
  await ensureTable(sql);
  const rows = (await sql`SELECT * FROM submissions ORDER BY created_at DESC LIMIT 200`) as Row[];

  return (
    <section className="px-6 pb-24 pt-36 md:px-12">
      <h1 className="font-display text-5xl font-bold uppercase">Inquiries ({rows.length})</h1>
      {rows.length === 0 && <p className="mt-8">No inquiries yet.</p>}
      <div className="mt-10 grid gap-6">
        {rows.map((r) => (
          <article key={r.id} className="border-2 border-espresso p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-display text-2xl font-semibold uppercase">{r.name}</h2>
              <time className="text-sm">{new Date(r.created_at).toLocaleString("en-GB")}</time>
            </div>
            <p className="mt-2 text-sm">
              <a href={`mailto:${r.email}`} className="underline">
                {r.email}
              </a>
              {r.company ? ` · ${r.company}` : ""}
            </p>
            <p className="mt-2 text-sm font-semibold">
              {r.service}
              {r.budget ? ` · Budget: ${r.budget}` : ""}
            </p>
            <p className="mt-4 whitespace-pre-wrap">{r.message}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
