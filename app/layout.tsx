import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://gsridoydip-portfolio-bd.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Ridoy Chandro Sarkar Dip (gsridoydip) — Digital Marketing Trainer",
  description:
    "Digital Marketing Trainer | SEO | Social Media Marketing | Freelancing. Turning beginners into confident, job-ready freelancers in Kurigram, Bangladesh.",
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Ridoy Chandro Sarkar Dip (gsridoydip) — Digital Marketing Trainer",
    description:
      "Turning beginners into confident, job-ready freelancers. SEO, SEM, social media marketing and freelancing training in Kurigram, Bangladesh.",
    siteName: "gsridoydip",
    images: [{ url: "/profile.jpg", width: 1200, height: 630, alt: "Ridoy Chandro Sarkar Dip" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ridoy Chandro Sarkar Dip (gsridoydip) — Digital Marketing Trainer",
    description:
      "Turning beginners into confident, job-ready freelancers in Kurigram, Bangladesh.",
    images: ["/profile.jpg"],
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Ridoy Chandro Sarkar Dip",
  alternateName: "gsridoydip",
  jobTitle: "Digital Marketing Trainer",
  address: { "@type": "PostalAddress", addressLocality: "Kurigram", addressCountry: "BD" },
  email: "ridoydip593@gmail.com",
  url: siteUrl,
  sameAs: [
    "https://www.linkedin.com/in/ridoy-chandro-sarkar-dip",
    "https://www.instagram.com/gsridoydip",
    "https://www.facebook.com/gsridoydip",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body suppressHydrationWarning className="min-h-full flex flex-col">
        <a
          href="#about"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-indigo-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>
        {children}
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
