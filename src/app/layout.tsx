import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CinemaProvider } from "@/components/cinema/CinemaProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "NextBlog, a quieter corner of the internet",
  description: "Independent writing for curious minds. Honest perspectives, unexpected ideas, and stories with something to say.",
};

const themeInitScript = `(function(){try{var p=localStorage.getItem("theme");var d=p==="dark"||(p!=="light"&&window.matchMedia("(prefers-color-scheme: dark)").matches);var t=d?"dark":"light";document.documentElement.dataset.theme=t;document.documentElement.style.colorScheme=t;}catch(e){}})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <CinemaProvider>
          <a href="#main-content" className="skip-link">Skip to content</a>
          <Header />
          <main id="main-content">{children}</main>
          <Footer />
        </CinemaProvider>
      </body>
    </html>
  );
}
