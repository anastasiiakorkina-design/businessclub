import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Edinburgh Chamber of Commerce | Scotland's Business Infrastructure",
  description:
    "Scotland's most influential business community. Connecting 1,000+ organisations and 120,000+ employees across Edinburgh. Join the business ecosystem shaping Scotland's capital.",
  keywords:
    "Edinburgh Chamber of Commerce, Edinburgh business, Scotland business network, Edinburgh networking, business membership Edinburgh",
  openGraph: {
    title: "Edinburgh Chamber of Commerce | Scotland's Business Infrastructure",
    description: "Where Edinburgh's future gets built. Join Scotland's most influential business community.",
    type: "website",
    locale: "en_GB",
    siteName: "Edinburgh Chamber of Commerce",
  },
  twitter: {
    card: "summary_large_image",
    title: "Edinburgh Chamber of Commerce",
    description: "Where Edinburgh's future gets built.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full`}>
      <body className={`${inter.className} min-h-full`} style={{ backgroundColor: "#030712" }}>
        {children}
      </body>
    </html>
  );
}
