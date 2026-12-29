import "./globals.css";
import Navbar from "@/app/components/layout/Navbar/Navbar";
import Footer from "@/app/components/layout/Navbar/Footer";
import localFont from "next/font/local";
import { Montserrat } from "next/font/google";
import { Poppins } from "next/font/google";
// Meta data
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Barr-Portfolio2026",
  openGraph: {
    title: "Barr-Portfolio2026",
    url: "https://barr-portfolio-2026.vercel.app/",
    images: [
      {
        url: "https://barr-portfolio-2026.vercel.app/images/og-image.jpg",
      },
    ],
    type: "website",
  },
};

// Google font
const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "900"],
  variable: "--font-montserrat",
});
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "900"],
  variable: "--font-poppins",
});

const ClashDisplay = localFont({
  src: [
    { path: "./fonts/ClashDisplay-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/ClashDisplay-Bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-clash-display",
  display: "swap",
});

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={`${ClashDisplay.variable} ${montserrat.variable} ${poppins.variable}`}>
      {/* Tambahkan font-sans di body */}
      <body className="min-h-screen bg-editorial-grid font-sans text-[#1f2a44] antialiased">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
