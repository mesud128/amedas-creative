const envUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "";

export const siteConfig = {
  name: "Amedas Creative",
  description:
    "Video, design, social media and web development for ambitious brands.",
  url: (envUrl || "http://localhost:3000").replace(/\/$/, ""),
  urlIsFinal: envUrl !== "" && !envUrl.includes("localhost"),
  email: "email-placeholder@example.com",
  phone: "Phone placeholder",
  location: "Location placeholder",
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/amedasdigitalsolution" },
    { label: "TikTok", href: "https://www.tiktok.com/@amedasdigitalsolution" },
  ],
};
