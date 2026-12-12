import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Innovator — Invention Generation Studio",
  description: "Generate and structure invention candidates from your own problem specification, with explicit evidence gaps and validation questions.",
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#04070d",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <div className="backdrop" aria-hidden="true" />
        <div className="backdrop-grid" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
