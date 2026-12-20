import type { Metadata, Viewport } from "next";
import { Fira_Code, JetBrains_Mono } from "next/font/google";
import type { ReactNode } from "react";
import { siteConfig } from "@/lib/site";
import "./globals.css";
import NavigationBar from "./Components/NavigationBar";
import Footer from "./Footer/Footer";

const firaCode = Fira_Code({
  variable: "--font-fira-code",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `S/I — ${siteConfig.title}`,
    template: `S/I — %s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "Shakibul Islam",
    "Full Stack Developer",
    "MERN Stack Developer",
    "Next.js Developer",
    "React Developer",
    "Node.js Developer",
    "Web Developer Dhaka",
    "JavaScript Developer",
    "TypeScript Developer",
    "Portfolio",
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.socials.github }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  alternates: {
    canonical: siteConfig.url,
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `S/I — ${siteConfig.title}`,
    description: siteConfig.description,
    images: [
      {
        url: "/profilepic.png",
        width: 512,
        height: 512,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `S/I — ${siteConfig.title}`,
    description: siteConfig.description,
    images: ["/profilepic.png"],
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

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#d4d4d8",
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.name,
  url: siteConfig.url,
  image: `${siteConfig.url}/profilepic.png`,
  jobTitle: "Full Stack Developer",
  email: siteConfig.author.email,
  telephone: siteConfig.author.phone,
  sameAs: [
    siteConfig.socials.github,
    siteConfig.socials.linkedin,
    siteConfig.socials.facebook,
    siteConfig.socials.whatsapp,
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <body
        suppressHydrationWarning
        className={`${firaCode.variable} ${jetbrainsMono.variable} font-sans bg-background text-foreground antialiased min-h-full flex flex-col`}
      >
        <NavigationBar />
        <main className="mx-auto w-full max-w-7xl flex-1 px-4 sm:px-6 lg:px-8">
          {children}
        </main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </body>
    </html>
  );
}
