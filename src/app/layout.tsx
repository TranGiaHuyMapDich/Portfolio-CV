import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Gia Huy | Futuristic Developer Portfolio",
  description: "Modern portfolio for a network engineer, backend developer and Flutter engineer.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
