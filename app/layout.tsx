import "./globals.css";
import Navbar from "@/app/components/layout/Navbar/Navbar";
import Footer from "@/app/components/layout/Navbar/Footer";
import localFont from "next/font/local";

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
    <html lang="id" className={ClashDisplay.variable}>
      <body className="min-h-screen bg-editorial-grid text-[#1f2a44] antialiased">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
