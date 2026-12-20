"use client";

import Link from "next/link";
import QRCode from "qrcode";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Copy, Download, ExternalLink, Share2 } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { btnLight, btnOutline } from "@/lib/ui";

const FILE = "amedas-creative-portfolio-qr";
const options = {
  errorCorrectionLevel: "Q" as const,
  margin: 4,
  color: { dark: "#0E0F13", light: "#FFFFFF" },
};

function saveFile(href: string, name: string) {
  const a = document.createElement("a");
  a.href = href;
  a.download = name;
  a.click();
}

export default function QRCodeCard({ compact = false }: { compact?: boolean }) {
  const url = siteConfig.url;
  const reduce = useReducedMotion();
  const [png, setPng] = useState("");
  const [svg, setSvg] = useState("");
  const [note, setNote] = useState("");

  useEffect(() => {
    QRCode.toDataURL(url, { ...options, width: 1200 })
      .then(setPng)
      .catch(() => setNote("The QR code could not be generated."));
    QRCode.toString(url, { ...options, type: "svg" })
      .then(setSvg)
      .catch(() => setNote("The QR code could not be generated."));
  }, [url]);

  const downloadSvg = () => {
    const href = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }));
    saveFile(href, `${FILE}.svg`);
    setTimeout(() => URL.revokeObjectURL(href), 1000);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setNote("Link copied.");
    } catch {
      setNote("Copy failed. Select the link text and copy it manually.");
    }
  };

  const share = async () => {
    if (!navigator.share) return copy();
    try {
      await navigator.share({ title: siteConfig.name, url });
    } catch {
      setNote("Sharing was cancelled.");
    }
  };

  const image = png ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={png} alt={`QR code that opens ${url}`} className="h-full w-full" />
  ) : (
    <div className="h-full w-full" />
  );

  if (compact) {
    return (
      <div className="flex items-center gap-4">
        <div className="h-24 w-24 shrink-0 bg-white">{image}</div>
        <Link href="/contact#qr" className="text-sm underline underline-offset-4">
          Download or share our QR code
        </Link>
      </div>
    );
  }

  return (
    <motion.div
      className="grid items-center gap-10 md:grid-cols-2"
      initial={reduce ? false : { opacity: 0, scale: 0.96 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="mx-auto w-full max-w-sm border-2 border-cream bg-white p-3 shadow-[10px_10px_0_var(--color-caramel)]">
        <div className="aspect-square">{image}</div>
        <p className="px-1 pb-1 pt-3 text-center text-sm text-espresso">
          Open your phone camera and point it at the code.
        </p>
      </div>
      <div>
        <p className="break-all text-sm text-cream/80">{url}</p>
        {!siteConfig.urlIsFinal && (
          <p role="status" className="mt-4 border-2 border-caramel p-3 text-sm">
            This code points to a temporary address. Set NEXT_PUBLIC_SITE_URL to your production
            domain and redeploy before printing or sharing it.
          </p>
        )}
        <div className="mt-6 flex flex-wrap gap-3">
          <button className={btnLight} disabled={!png} onClick={() => saveFile(png, `${FILE}.png`)}>
            <Download size={16} aria-hidden /> Download PNG
          </button>
          <button className={btnLight} disabled={!svg} onClick={downloadSvg}>
            <Download size={16} aria-hidden /> Download SVG
          </button>
          <button className={`${btnOutline} border-cream text-cream hover:bg-cream hover:text-espresso`} onClick={copy}>
            <Copy size={16} aria-hidden /> Copy link
          </button>
          <button className={`${btnOutline} border-cream text-cream hover:bg-cream hover:text-espresso`} onClick={share}>
            <Share2 size={16} aria-hidden /> Share
          </button>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className={`${btnOutline} border-cream text-cream hover:bg-cream hover:text-espresso`}
          >
            <ExternalLink size={16} aria-hidden /> Open portfolio
          </a>
        </div>
        <p aria-live="polite" className="mt-4 min-h-6 text-sm">
          {note}
        </p>
      </div>
    </motion.div>
  );
}
