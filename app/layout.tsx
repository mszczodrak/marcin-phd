import type { Metadata } from "next";
import { Orbitron, Roboto, Space_Mono } from "next/font/google";
import FirebaseAnalyticsInit from "@/components/FirebaseAnalyticsInit";
import ScientificBackground from "@/components/ScientificBackground";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import "@/app/globals.css";

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
});

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-roboto",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://marcin.phd"),
  title: {
    default: "Marcin Szczodrak, PhD | Deterministic Cyber-Physical Systems",
    template: "%s | Marcin Szczodrak, PhD",
  },
  description:
    "Founder & CEO of Refract Systems (VirtMCU). Building deterministic digital twins for cyber-physical systems—simulating multi-MCU networks, buses, and physical plant interactions.",
  keywords: [
    "Marcin Szczodrak",
    "Martin Szczodrak",
    "Refract Systems",
    "VirtMCU",
    "Deterministic Cyber-Physical Systems",
    "Cyber-Physical Systems",
    "Digital Twins",
    "Deterministic Simulation",
    "Microcontroller Emulation",
    "Distributed Embedded Systems",
    "Embedded Security",
    "Model Context Protocol",
    "Robotics",
    "Columbia University",
  ],
  authors: [{ name: "Marcin Szczodrak", url: "https://marcin.phd" }],
  creator: "Marcin Szczodrak",
  alternates: {
    canonical: "/",
    types: {
      "text/markdown": "https://marcin.phd/llms.txt",
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://marcin.phd",
    title: "Marcin Szczodrak, PhD | Deterministic Cyber-Physical Systems",
    description:
      "What EDA does at the transistor level, Refract Systems does at the microcontroller level—deterministic digital twins for vehicles, homes, robots, and drones.",
    siteName: "Marcin Szczodrak, PhD",
  },
  twitter: {
    card: "summary_large_image",
    title: "Marcin Szczodrak, PhD | Deterministic Cyber-Physical Systems",
    description:
      "What EDA does at the transistor level, Refract Systems does at the microcontroller level—deterministic digital twins for vehicles, homes, robots, and drones.",
    creator: "@mszczodrak",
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
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://marcin.phd/#person",
      name: "Marcin Szczodrak",
      alternateName: "Martin Szczodrak",
      honorificSuffix: "PhD",
      url: "https://marcin.phd",
      email: "mailto:contact@marcin.phd",
      jobTitle: "Founder & CEO",
      worksFor: {
        "@id": "https://refractsystems.com/#organization",
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Columbia University",
      },
      knowsAbout: [
        "Deterministic Cyber-Physical Systems",
        "Digital Twins",
        "Microcontroller Simulation",
        "Distributed Embedded Systems",
        "Embedded Security",
        "Hardware-in-the-Loop Virtualization",
        "Model Context Protocol",
        "Robotics",
      ],
      sameAs: [
        "https://www.linkedin.com/in/szczodrak",
        "https://github.com/mszczodrak",
        "https://x.com/mszczodrak",
        "https://refractsystems.com",
        "https://virtmcu.com",
      ],
    },
    {
      "@type": "Organization",
      "@id": "https://refractsystems.com/#organization",
      name: "Refract Systems",
      url: "https://refractsystems.com",
      founder: {
        "@id": "https://marcin.phd/#person",
      },
      description:
        "Deterministic, agent-native digital twins of cyber-physical systems, starting with the CPUs and buses inside embedded systems.",
      sameAs: ["https://virtmcu.com"],
    },
    {
      "@type": "SoftwareApplication",
      name: "VirtMCU",
      url: "https://virtmcu.com",
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Cloud",
      creator: {
        "@id": "https://refractsystems.com/#organization",
      },
      description:
        "Instruction-accurate, multi-node microcontroller simulator with deterministic virtual time, time-travel debugging, and MCP-native agent control.",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="overflow-x-hidden">
      <body
        className={`${orbitron.variable} ${roboto.variable} ${spaceMono.variable} font-sans antialiased`}
      >
        <FirebaseAnalyticsInit />
        <ScientificBackground />
        <Navbar />
        {children}
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
