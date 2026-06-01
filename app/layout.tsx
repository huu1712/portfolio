import type { Metadata, Viewport } from "next";
import { DM_Sans, Syne, Space_Mono } from "next/font/google";
import "./globals.css";
import ScrollProgress from "./components/ScrollProgress";
import CustomCursor from "./components/CustomCursor";
import GrainOverlay from "./components/GrainOverlay";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600", "700", "800"],
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://huutc.dev"),
  title: {
    default: "Trần Chí Hữu — Frontend Developer",
    template: "%s · Trần Chí Hữu",
  },
  description:
    "Frontend Developer with 3+ years of experience specializing in Angular, TypeScript and WordPress. Building scalable SPAs, ERP systems, and editorial websites for Korean and Japanese clients.",
  keywords: [
    "Tran Chi Huu",
    "Trần Chí Hữu",
    "frontend developer",
    "Angular",
    "TypeScript",
    "Next.js",
    "WordPress",
    "portfolio",
    "Ho Chi Minh City",
  ],
  authors: [{ name: "Trần Chí Hữu" }],
  creator: "Trần Chí Hữu",
  openGraph: {
    type: "website",
    title: "Trần Chí Hữu — Frontend Developer",
    description:
      "Frontend Developer specializing in Angular and WordPress. Building scalable SPAs and editorial sites for Korean and Japanese clients.",
    siteName: "Trần Chí Hữu",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Trần Chí Hữu — Frontend Developer",
    description: "I build things for the web.",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#050505" },
    { media: "(prefers-color-scheme: light)", color: "#fafaf9" },
  ],
  width: "device-width",
  initialScale: 1,
};

const themeBootstrap = `(function(){try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t=window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';}document.documentElement.setAttribute('data-theme',t);}catch(e){document.documentElement.setAttribute('data-theme','dark');}})();`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${syne.variable} ${spaceMono.variable}`}
      suppressHydrationWarning
    >
      <body className="cursor-custom relative min-h-screen bg-background text-foreground antialiased">
        <script dangerouslySetInnerHTML={{ __html: themeBootstrap }} />
        <ScrollProgress />
        <CustomCursor />
        <GrainOverlay />
        {children}
      </body>
    </html>
  );
}
