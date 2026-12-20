"use client";

import { ArrowUp } from "lucide-react";

export default function BackToTop() {
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="inline-flex items-center gap-2 text-sm font-semibold"
    >
      <ArrowUp size={16} aria-hidden /> Back to top
    </button>
  );
}
