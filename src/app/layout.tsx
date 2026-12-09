import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NextBlog — Ideas worth staying up for",
  description: "A quieter corner of the internet for curious minds. Honest perspectives, unexpected ideas, and stories with something to say.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className="antialiased">
        <a href="#main-content" className="skip-link">Skip to content</a>
        <a href="#site-navigation" className="skip-link" style={{ top: 61 }}>Skip to navigation</a>
        {children}
      </body>
    </html>
  );
}
