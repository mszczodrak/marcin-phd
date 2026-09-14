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
    default: "Martin Szczodrak | Homepage",
    template: "%s | Martin Szczodrak",
  },
  description:
    "Martin Szczodrak's homepage. Exploring the intersection of construction, IoT, robotics, and AI.",
  keywords: [
    "Marcin Szczodrak",
    "Martin Szczodrak",
    "Software Engineer",
    "Robotics",
    "IoT",
    "Columbia University",
    "AI",
    "Cyber Physical Systems",
  ],
  authors: [{ name: "Martin Szczodrak", url: "https://marcin.phd" }],
  creator: "Martin Szczodrak",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://marcin.phd",
    title: "Martin Szczodrak | Homepage",
    description:
      "Architect. Simulate. Scale. Engineering the Cyber-Physical Future.",
    siteName: "Martin Szczodrak",
  },
  twitter: {
    card: "summary_large_image",
    title: "Martin Szczodrak | Homepage",
    description:
      "Architect. Simulate. Scale. Engineering the Cyber-Physical Future.",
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
      </body>
    </html>
  );
}
