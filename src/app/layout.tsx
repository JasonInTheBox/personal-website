import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Newsreader } from "next/font/google";
import { Footer } from "@/components/Footer";
import { HolidayEffects } from "@/components/HolidayEffects";
import { Navbar } from "@/components/Navbar";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const newsreader = Newsreader({ subsets: ["latin"], variable: "--font-newsreader" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains-mono" });

export const metadata: Metadata = {
  metadataBase: new URL("https://junjieliu.dev"),
  title: "Junjie Liu | New Grad Software Engineer",
  description:
    "Junjie Liu is a UC Santa Barbara Computer Science graduate and part-time UIUC MCS student building full-stack, AI-powered, desktop, web, and mobile applications.",
  applicationName: "Junjie Liu Portfolio",
  authors: [{ name: "Junjie Liu" }],
  keywords: ["Junjie Liu", "software engineer", "UC Santa Barbara", "portfolio"],
  openGraph: {
    title: "Junjie Liu | New Grad Software Engineer",
    description:
      "UC Santa Barbara Computer Science graduate building practical software across web, desktop, mobile, and AI.",
    type: "website",
    locale: "en_US",
    siteName: "Junjie Liu Portfolio",
  },
  twitter: {
    card: "summary",
    title: "Junjie Liu | New Grad Software Engineer",
    description:
      "UC Santa Barbara Computer Science graduate building practical software across web, desktop, mobile, and AI.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${newsreader.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <HolidayEffects />
        <a className="skip-link" href="#main-content">
          Skip to main content
        </a>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
