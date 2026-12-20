import { NextResponse } from "next/server";
import { ensureTable, getSql } from "@/lib/db";
import { contactSchema } from "@/lib/validation";

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Please check the form fields." }, { status: 400 });
  }

  const sql = getSql();
  if (!sql) {
    return NextResponse.json(
      { error: "The form is not connected yet. Please contact us directly." },
      { status: 501 },
    );
  }

  const d = parsed.data;
  try {
    await ensureTable(sql);
    await sql`INSERT INTO submissions (name, email, company, service, budget, message)
      VALUES (${d.name}, ${d.email}, ${d.company || null}, ${d.service}, ${d.budget || null}, ${d.message})`;
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Saving submission failed", error);
    return NextResponse.json(
      { error: "We could not save your message. Please try again." },
      { status: 500 },
    );
  }
}
