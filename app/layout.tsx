import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Market Lane",
  description: "A clean ecommerce product card grid built with Next.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
