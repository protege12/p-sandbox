import type { Metadata } from "next";
import "./globals.css";
import { StoreProvider } from "@/lib/store";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Protégé — Creative mentorship, in person, in Indianapolis",
  description:
    "Protégé connects mentees ages 16–21 with vetted creative mentors for real 1-on-1, in-person mentorship in Indianapolis. Graphic design, illustration, photography, filmmaking, music production, writing.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-cream font-sans text-ink antialiased">
        <StoreProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </StoreProvider>
      </body>
    </html>
  );
}
