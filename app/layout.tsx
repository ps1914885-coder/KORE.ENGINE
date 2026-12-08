import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://kore-engine.ps1914885.workers.dev"),
  title: "KORE ENGINE",
  description: "Engineered patient acquisition and growth infrastructure for modern dental practices.",
  openGraph: {
    title: "KORE ENGINE",
    description: "Engineered patient acquisition and growth infrastructure for modern dental practices.",
    url: "https://kore-engine.ps1914885.workers.dev/",
    siteName: "KORE ENGINE",
    type: "website",
    images: [
      {
        url: "/images/og-hero.jpg",
        width: 1000,
        height: 520,
        alt: "KORE ENGINE",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "KORE ENGINE",
    description: "Engineered patient acquisition and growth infrastructure for modern dental practices.",
    images: ["/images/og-hero.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="bg-[#000000] text-[#f4f4f5] overflow-x-hidden antialiased">
      <body className="font-manrope bg-void text-light selection:bg-white selection:text-void">
        {children}
      </body>
    </html>
  );
}
