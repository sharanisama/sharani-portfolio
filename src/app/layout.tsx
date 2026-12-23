import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import { Header } from "@/components/Header";
import { profile } from "@/content/site";
import "./globals.css";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const siteUrl = "https://sharanireddy.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Sama Sharani Reddy | Software Developer in Dublin", template: "%s | Sama Sharani Reddy" },
  description: "Portfolio of Sama Sharani Reddy, a Dublin-based software and full-stack developer working with JavaScript, Node.js, Express.js, MySQL and Python.",
  keywords: ["Sama Sharani Reddy", "software developer Dublin", "full stack developer Ireland", "Node.js developer", "backend developer Dublin"],
  authors: [{ name: profile.name }],
  creator: profile.name,
  alternates: { canonical: "/" },
  openGraph: { type: "profile", url: siteUrl, title: "Sama Sharani Reddy | Software Developer", description: profile.summary, siteName: `${profile.name} Portfolio`, images: [{ url: "/sharani-profile.jpg", width: 1200, height: 1200, alt: "Sama Sharani Reddy" }] },
  twitter: { card: "summary_large_image", title: "Sama Sharani Reddy | Software Developer", description: profile.summary, images: ["/sharani-profile.jpg"] },
  robots: { index: true, follow: true },
  icons: { icon: "/icon.svg", shortcut: "/icon.svg", apple: "/icon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={manrope.variable}><a className="skip-link" href="#main">Skip to content</a><Header />{children}</body></html>;
}
