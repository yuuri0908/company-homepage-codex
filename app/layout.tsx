import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NOVA STRIDE | Corporate Site",
  description: "A modern corporate website built with Next.js and Tailwind CSS.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body>
        <div className="noise" />
        {children}
      </body>
    </html>
  );
}
