import type { Metadata } from "next";
import "@fontsource-variable/anek-latin";
import "@fontsource/martel/latin-400.css";
import "./globals.css";
import "./site.css";

export const metadata: Metadata = {
  title: "Janak BC, educator, researcher and writer",
  description: "The academic portfolio of Janak BC: teaching, research, writing, and ideas.",
  metadataBase: new URL("https://janakbahadur.com.np"),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
