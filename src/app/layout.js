import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import inter from "@/components/ui/inter";
import Container from "@/components/ui/Container";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";

const interFont = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
});

const playfairFont = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
});

export const metadata = {
  title: "ShonkHonil — Heritage Fashion",
  description: "Bespoke fashion and curated collections for celebrations across Bangladesh.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${interFont.variable} ${playfairFont.variable}`}>
      <body className={inter}>
        <header className="pointer-events-none fixed inset-x-0 top-0 z-40">
          <Container className="pointer-events-auto relative">
            <Navbar />
          </Container>
        </header>
        {children}
        <Footer />
      </body>
    </html>
  );
}
