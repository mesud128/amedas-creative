"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactSchema, services, type ContactInput } from "@/lib/validation";
import { btnPrimary } from "@/lib/ui";

const input = "w-full border-2 border-espresso bg-transparent px-4 py-3 outline-none focus:bg-white";

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-semibold">{label}</span>
      {children}
      {error && (
        <span role="alert" className="mt-1 block text-sm text-[#9b2c1a]">
          {error}
        </span>
      )}
    </label>
  );
}

export default function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({ resolver: zodResolver(contactSchema) });
  const [result, setResult] = useState<{ ok: boolean; text: string } | null>(null);

  const onSubmit = async (values: ContactInput) => {
    setResult(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setResult({ ok: false, text: data.error ?? "Something went wrong. Please try again." });
        return;
      }
      reset();
      setResult({ ok: true, text: "Message sent. We will reply by email." });
    } catch {
      setResult({ ok: false, text: "Network error. Check your connection and try again." });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-5">
      <Field label="Name" error={errors.name?.message}>
        <input className={input} autoComplete="name" {...register("name")} />
      </Field>
      <Field label="Email" error={errors.email?.message}>
        <input className={input} type="email" autoComplete="email" {...register("email")} />
      </Field>
      <Field label="Company (optional)" error={errors.company?.message}>
        <input className={input} autoComplete="organization" {...register("company")} />
      </Field>
      <Field label="Service you need" error={errors.service?.message}>
        <select className={input} defaultValue="" {...register("service")}>
          <option value="" disabled>
            Choose a service
          </option>
          {services.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </Field>
      <Field label="Project budget (optional)" error={errors.budget?.message}>
        <input className={input} {...register("budget")} />
      </Field>
      <Field label="Project description" error={errors.message?.message}>
        <textarea className={`${input} min-h-36`} {...register("message")} />
      </Field>
      <button type="submit" className={btnPrimary} disabled={isSubmitting}>
        {isSubmitting ? "Sending..." : "Send message"}
      </button>
      {result && (
        <p
          role={result.ok ? "status" : "alert"}
          className={`border-2 p-3 text-sm ${result.ok ? "border-espresso" : "border-[#9b2c1a] text-[#9b2c1a]"}`}
        >
          {result.text}
        </p>
      )}
    </form>
  );
}
