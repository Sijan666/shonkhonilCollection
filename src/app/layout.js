import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import inter from "@/components/ui/inter";
import Container from "@/components/ui/Container";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import FloatingContactWidget from "@/components/ui/FloatingContactWidget";
import { CartProvider } from "@/context/CartContext";
import { WishlistProvider } from "@/context/WishlistContext";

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
  title: "Shonkhonil — Heritage Fashion",
  description: "Bespoke fashion and curated collections for celebrations across Bangladesh.",
  icons: {
    icon: [{ url: "/images/logo.png", type: "image/png" }],
    apple: [{ url: "/images/logo.png", type: "image/png" }],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${interFont.variable} ${playfairFont.variable}`}>
      <body className={inter}>
        <CartProvider>
          <WishlistProvider>
            <header className="pointer-events-none fixed inset-x-0 top-0 z-40">
              <Container className="pointer-events-auto relative">
                <Navbar />
              </Container>
            </header>
            {children}
            <Footer />
            <FloatingContactWidget />
          </WishlistProvider>
        </CartProvider>
      </body>
    </html>
  );
}
