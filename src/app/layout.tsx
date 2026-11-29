import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "../styles/globals.css";

const neueMontreal = localFont({
  src: [
    {
      path: "../../public/fonts/NeueMontreal-Light.otf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../public/fonts/NeueMontreal-Regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/NeueMontreal-Italic.otf",
      weight: "400",
      style: "italic",
    },
    {
      path: "../../public/fonts/NeueMontreal-Bold.otf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../public/fonts/NeueMontreal-BoldItalic.otf",
      weight: "700",
      style: "italic",
    },
  ],
  variable: "--font-neue-montreal",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ai.sakilahammed.workers.dev"),
  title: "Sakil Ahammed • Full-Stack AI & Automation Architect",
  description:
    "Official Portfolio of Sakil Ahammed • Full-Stack AI & Automation Architect engineering resilient autonomous AI ecosystems, intelligent multi-agent swarms, and enterprise workflow architectures.",
  keywords: [
    "Sakil Ahammed",
    "শাকিল আহাম্মেদ",
    "Sakil Ahammed AI",
    "Full-Stack AI & Automation Architect",
    "AI Automation Architect",
    "Autonomous Operations",
    "Multi-Agent Systems",
    "Enterprise AI Workflows",
    "Full-Stack Architect",
    "n8n Automation",
    "Workflow Automation Architect",
    "Sakil Ahammed Portfolio",
  ],
  authors: [{ name: "Sakil Ahammed", url: "https://ai.sakilahammed.workers.dev" }],
  creator: "Sakil Ahammed",
  publisher: "Sakil Ahammed",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://ai.sakilahammed.workers.dev",
    title: "Sakil Ahammed • Full-Stack AI & Automation Architect",
    description:
      "Engineering resilient autonomous AI ecosystems, intelligent multi-agent swarms, and enterprise workflow architectures that scale businesses with precision and ethics.",
    siteName: "Sakil Ahammed Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sakil Ahammed • Full-Stack AI & Automation Architect",
    description:
      "Engineering resilient autonomous AI ecosystems and enterprise workflow architectures.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://ai.sakilahammed.workers.dev/#person",
      name: "Sakil Ahammed",
      alternateName: [
        "শাকিল আহাম্মেদ",
        "Sakil Ahammed AI",
        "sakilahammed-dev",
        "Sakil"
      ],
      jobTitle: "Full-Stack AI & Automation Architect",
      description:
        "Full-Stack AI & Automation Architect specializing in autonomous agent workflows, enterprise n8n architectures, modern full-stack web and mobile systems, and business solutions.",
      url: "https://ai.sakilahammed.workers.dev",
      image: "https://ai.sakilahammed.workers.dev/images/projects/ai_automation_promo_thumb.png",
      sameAs: [
        "https://github.com/sakilahammed-dev",
        "https://www.linkedin.com/in/sakilahammed-ai/",
        "https://www.facebook.com/sakilahammedai",
        "https://www.instagram.com/sakilahammed.ai/"
      ],
      knowsAbout: [
        "Artificial Intelligence",
        "AI Agents",
        "Workflow Automation",
        "n8n",
        "Next.js",
        "Full-Stack Web Development",
        "Cloudflare Workers",
        "Mobile Applications",
        "Business Solutions"
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://ai.sakilahammed.workers.dev/#website",
      url: "https://ai.sakilahammed.workers.dev",
      name: "Sakil Ahammed Portfolio",
      description: "Official Portfolio of Sakil Ahammed - Full-Stack AI & Automation Architect",
      publisher: {
        "@id": "https://ai.sakilahammed.workers.dev/#person"
      }
    }
  ]
};

export const viewport: Viewport = {
  themeColor: "#08090A",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${neueMontreal.variable} font-sans dark`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-background text-text-primary min-h-screen antialiased selection:bg-brand-blue selection:text-white">
        {children}
      </body>
    </html>
  );
}
