import type { Metadata } from "next";
import "./globals.scss";

export const metadata: Metadata = {
  title: "Dessert Fire",
  description: "Restaurant service notification app",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
