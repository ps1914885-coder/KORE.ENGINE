import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KORE ENGINE",
  description: "Engineered patient acquisition and growth infrastructure for modern dental practices.",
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
