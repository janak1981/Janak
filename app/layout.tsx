import type { Metadata } from "next";
import "@fontsource/cardo/400.css";
import "@fontsource/cardo/400-italic.css";
import "@fontsource/cardo/700.css";
import "@fontsource-variable/anek-latin";
import "@fontsource/martel/400.css";
import "@fontsource/martel/600.css";
import "@fontsource/martel/700.css";
import "@fontsource/mukta/400.css";
import "@fontsource/mukta/500.css";
import "@fontsource/mukta/600.css";
import "@fontsource/mukta/700.css";
import "@fontsource-variable/source-sans-3";
import "@fontsource-variable/source-sans-3/wght-italic.css";
import "@fontsource-variable/lora";
import "@fontsource-variable/lora/wght-italic.css";
import "@fontsource-variable/source-serif-4";
import "@fontsource-variable/source-serif-4/wght-italic.css";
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
