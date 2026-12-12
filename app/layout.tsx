import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://portfolio.manupawick.men";
const siteTitle = "Manupa Wickramasinghe | Cloud Infrastructure Engineer (Kubernetes, Azure, Platform Security)";
const siteDescription =
  "Cloud Infrastructure Engineer at Sitecore operating 65+ production AKS clusters with Terraform, Flux and GitOps, and leading infrastructure security. Kubernetes, Azure, Rust, Go and Python, plus embedded firmware and PCB design.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description: siteDescription,
  keywords: [
    "Cloud Infrastructure Engineer",
    "Site Reliability Engineer",
    "Platform Engineer",
    "DevOps",
    "Kubernetes",
    "Azure AKS",
    "Terraform",
    "Flux CD",
    "GitOps",
    "Infrastructure Security",
    "Rust",
    "Embedded Systems",
  ],
  authors: [{ name: "Manupa Wickramasinghe", url: siteUrl }],
  openGraph: {
    type: "profile",
    url: siteUrl,
    siteName: "Manupa Wickramasinghe",
    title: siteTitle,
    description: siteDescription,
    images: [{ url: "/profile-pic.jpg", alt: "Manupa Wickramasinghe" }],
  },
  twitter: {
    card: "summary",
    title: siteTitle,
    description: siteDescription,
    images: ["/profile-pic.jpg"],
  },
};

// Structured data so search engines can show a proper profile result.
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Manupa Wickramasinghe",
  url: siteUrl,
  image: `${siteUrl}/profile-pic.jpg`,
  jobTitle: "Cloud Infrastructure Engineer",
  worksFor: { "@type": "Organization", name: "Sitecore" },
  address: { "@type": "PostalAddress", addressLocality: "Colombo", addressCountry: "LK" },
  knowsAbout: ["Kubernetes", "Microsoft Azure", "Terraform", "GitOps", "Infrastructure security", "Rust", "Embedded systems"],
  sameAs: [
    "https://www.linkedin.com/in/manupa-wickramasinghe/",
    "https://github.com/manupawickramasinghe",
  ],
};


import { ThemeProvider } from "./components/theme-provider";
import { SkipLink } from "./components/skip-link";
import { ScrollToTop } from "./components/scroll-to-top";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <SkipLink />
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
        >
          {children}
          <ScrollToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}
