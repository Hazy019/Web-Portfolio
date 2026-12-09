import type { Metadata, Viewport } from "next";
import { Syne, Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { LenisProvider } from "@/components/LenisProvider";
import { ThemeProvider } from "@/context/ThemeContext";

const syne = Syne({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-manrope",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-jetbrains",
  display: "swap",
});

const SITE_URL = "https://hazy.cosedevs.com";

export const viewport: Viewport = {
  themeColor: "#07090e",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Kyrell Santillan — Full-Stack Developer & Systems Architect | HAZY",
    template: "%s | HAZY",
  },
  description:
    "Kyrell Santillan (HAZY / Hazy019) is a full-stack developer in the Philippines building Next.js web apps, government queue systems, and AI cloud pipelines.",
  keywords: [
    "Kyrell Santillan",
    "Hazy",
    "Hazy019",
    "HAZY",
    "Full-Stack Developer Philippines",
    "Next.js Developer",
    "TypeScript",
    "Systems Architect",
    "Bacolod City Developer",
  ],
  authors: [{ name: "Kyrell Santillan", url: SITE_URL }],
  creator: "Kyrell Santillan",
  publisher: "Kyrell Santillan",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_PH",
    url: SITE_URL,
    siteName: "HAZY — Kyrell Santillan",
    title: "Kyrell Santillan — Full-Stack Developer & Systems Architect | HAZY",
    description:
      "Portfolio of Kyrell Santillan (Hazy019), full-stack developer in the Philippines. Featured work: DTI Queue System, YouTube Shorts Pipeline, Polycon, SpellGate, IDEE-CLI, SentinelView.",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Kyrell Santillan (HAZY / Hazy019) — Full-Stack Developer & Systems Architect",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kyrell Santillan — Full-Stack Developer & Systems Architect | HAZY",
    description:
      "Full-stack developer in the Philippines building Next.js apps, government infrastructure, and automated cloud pipelines.",
    images: ["/opengraph-image.png"],
  },
  icons: {
    icon: [{ url: "/logo.png", type: "image/png" }],
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
  verification: {
    google: "ZL-rIBLn4dRYbQvp5nrjL1SfCtzVrel-UX-sP3Pl9ME",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const SITE_DATE_PUBLISHED = "2026-09-01T00:00:00.000Z";
  const SITE_DATE_MODIFIED = "2026-10-26T00:00:00.000Z";

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: "Kyrell Santillan",
        alternateName: ["HAZY", "Hazy019", "Satoraiko"],
        identifier: [
          { "@type": "PropertyValue", name: "GitHub", value: "Hazy019" },
          { "@type": "PropertyValue", name: "LinkedIn", value: "kyrell-santillan" },
        ],
        jobTitle: "Full-Stack Developer & Systems Architect",
        description:
          "Kyrell Santillan (Hazy019) is a full-stack developer and systems architect from Bacolod City, Philippines, specializing in Next.js, TypeScript, Python, and cloud automation.",
        url: SITE_URL,
        // TODO: Add a portrait photo at public/kyrell-santillan.jpg and update this URL
        image: `${SITE_URL}/opengraph-image.png`,
        email: "mailto:santillankyrell@gmail.com",
        nationality: {
          "@type": "Country",
          name: "Philippines",
        },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Bacolod City",
          addressRegion: "Negros Occidental",
          addressCountry: "PH",
        },
        alumniOf: {
          "@type": "EducationalOrganization",
          name: "STI West Negros University",
          url: "https://wnu.sti.edu/",
        },
        knowsAbout: [
          "Full-Stack Web Development",
          "Next.js",
          "React",
          "TypeScript",
          "Python",
          "FastAPI",
          "Node.js",
          "AWS Lambda",
          "PostgreSQL",
          "Supabase",
          "Docker",
          "WebSockets",
          "Systems Architecture",
          "Cloud Automation",
        ],
        hasCredential: [
          {
            "@type": "EducationalOccupationalCredential",
            name: "Foundations of Cybersecurity",
            recognizedBy: { "@type": "Organization", name: "Google Career Certificates" },
          },
          {
            "@type": "EducationalOccupationalCredential",
            name: "Play It Safe: Manage Security Risks",
            recognizedBy: { "@type": "Organization", name: "Google Career Certificates" },
          },
          {
            "@type": "EducationalOccupationalCredential",
            name: "Foundations of User Experience (UX) Design",
            recognizedBy: { "@type": "Organization", name: "Google Career Certificates" },
          },
          {
            "@type": "EducationalOccupationalCredential",
            name: "Responsive Web Design Certification",
            recognizedBy: { "@type": "Organization", name: "freeCodeCamp" },
          },
        ],
        sameAs: [
          "https://github.com/Hazy019",
          "https://www.linkedin.com/in/kyrell-santillan",
          "https://www.youtube.com/@Hazy_Insight",
          "https://www.facebook.com/profile.php?id=61592218332539",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "HAZY — Kyrell Santillan Portfolio",
        description:
          "Personal developer portfolio and technical case studies by Kyrell Santillan (Hazy019).",
        inLanguage: "en-PH",
        publisher: { "@id": `${SITE_URL}/#person` },
        author: { "@id": `${SITE_URL}/#person` },
        datePublished: SITE_DATE_PUBLISHED,
        dateModified: SITE_DATE_MODIFIED,
      },
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/#profilepage`,
        url: SITE_URL,
        name: "Kyrell Santillan — Full-Stack Developer & Systems Architect",
        description:
          "Engineering portfolio, open-source projects, and technical case studies by Kyrell Santillan (Hazy019).",
        inLanguage: "en-PH",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        mainEntity: { "@id": `${SITE_URL}/#person` },
        about: { "@id": `${SITE_URL}/#person` },
        datePublished: SITE_DATE_PUBLISHED,
        dateModified: SITE_DATE_MODIFIED,
      },
      {
        "@type": "SoftwareSourceCode",
        "@id": `${SITE_URL}/#project-dti-queue`,
        name: "DTI Local Queue & Ticket System",
        description:
          "Government service queue ticketing and real-time counter orchestration system with WebSocket concurrency and SQLite transaction safety.",
        codeRepository: "https://github.com/Hazy019/DTI-Queue-System",
        url: `${SITE_URL}/projects/dti-queue`,
        programmingLanguage: ["TypeScript", "JavaScript"],
        creator: { "@id": `${SITE_URL}/#person` },
      },
      {
        "@type": "SoftwareSourceCode",
        "@id": `${SITE_URL}/#project-yt-shorts`,
        name: "YouTube Shorts Automated Pipeline",
        description:
          "Autonomous programmatic video production pipeline using Gemini AI, Edge-TTS, AWS Lambda, and Remotion React.",
        codeRepository: "https://github.com/Hazy019/youtube-shorts-automation",
        url: `${SITE_URL}/projects/yt-shorts`,
        programmingLanguage: ["Python", "TypeScript"],
        creator: { "@id": `${SITE_URL}/#person` },
      },
      {
        "@type": "SoftwareSourceCode",
        "@id": `${SITE_URL}/#project-polycon`,
        name: "Polycon LMS",
        description:
          "Full-stack educational consultation portal with real-time faculty booking, AI session audio transcription, and grade analytics.",
        codeRepository: "https://github.com/xenhusk/POLYCON",
        url: `${SITE_URL}/projects/polycon`,
        programmingLanguage: ["TypeScript", "Python"],
        creator: { "@id": `${SITE_URL}/#person` },
      },
      {
        "@type": "SoftwareSourceCode",
        "@id": `${SITE_URL}/#project-spellgate`,
        name: "SpellGate",
        description:
          "Educational screen-time management kiosk locking PCs behind AI-generated spelling challenges with a parent dashboard.",
        url: `${SITE_URL}/projects/spell-gate`,
        programmingLanguage: ["TypeScript"],
        creator: { "@id": `${SITE_URL}/#person` },
      },
      {
        "@type": "SoftwareSourceCode",
        "@id": `${SITE_URL}/#project-idee-cli`,
        name: "IDEE-CLI",
        description:
          "Developer CLI tool for opinionated project scaffolding, boilerplate generation, and security configuration setup.",
        url: `${SITE_URL}/projects/idee-cli`,
        programmingLanguage: ["TypeScript", "Node.js"],
        creator: { "@id": `${SITE_URL}/#person` },
      },
      {
        "@type": "SoftwareSourceCode",
        "@id": `${SITE_URL}/#project-sentinelview`,
        name: "SentinelView",
        description:
          "Real-time cybersecurity threat visualizer streaming pattern-based intrusion alerts over WebSockets to a 3D Three.js globe.",
        codeRepository: "https://github.com/Hazy019/SentinelView",
        url: `${SITE_URL}/projects/sentinel-view`,
        programmingLanguage: ["TypeScript", "Python"],
        creator: { "@id": `${SITE_URL}/#person` },
      },
    ],
  };

  const safeJsonLd = JSON.stringify(jsonLd).replace(/</g, "\\u003c");

  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${syne.variable} ${manrope.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("hazy_theme");if(t==="light"||t==="dark"){document.documentElement.setAttribute("data-theme",t);}else if(window.matchMedia("(prefers-color-scheme: light)").matches){document.documentElement.setAttribute("data-theme","light");}else{document.documentElement.setAttribute("data-theme","dark");}}catch(e){document.documentElement.setAttribute("data-theme","dark");}})();`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd }}
        />
      </head>
      <body
        suppressHydrationWarning
        className="antialiased selection:bg-emerald-500/30 selection:text-emerald-300"
      >
        <ThemeProvider>
          <LenisProvider>{children}</LenisProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
