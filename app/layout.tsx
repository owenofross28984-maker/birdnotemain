import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BirdNote - Capture Your Thoughts Instantly",
  description: "The fastest way to capture and organize your thoughts. Join the waitlist for early access.",
  keywords: ["note taking", "productivity", "capture", "snippets", "desktop app"],
  authors: [{ name: "BirdNote" }],
  openGraph: {
    title: "BirdNote - Capture Your Thoughts Instantly",
    description: "The fastest way to capture and organize your thoughts. Join the waitlist for early access.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
