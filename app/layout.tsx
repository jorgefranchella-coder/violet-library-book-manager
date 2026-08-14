import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Violet Library — Find your next story",
  description: "Search, discover, and reserve books from your school library.",
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
