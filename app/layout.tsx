import type { Metadata } from "next";
import "./globals.css";
import RevealProvider from "./components/RevealProvider";

export const metadata: Metadata = {
  title: "Isallkun | Portfolio",
  description: "Shaping the future through Web3.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inconsolata:wght@400;700&display=swap" rel="stylesheet" />
        <link rel="shortcut icon" href="https://cdn.prod.website-files.com/618abe97960ba0fd418b7490/618abe97960ba0d0278b74c0_favicon_white.png" type="image/x-icon" />
      </head>
      <body>
        <RevealProvider>{children}</RevealProvider>
      </body>
    </html>
  );
}
