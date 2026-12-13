import { Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import DeferredFloatingContactWidget from "@/components/ui/DeferredFloatingContactWidget";
import { CartProvider } from "@/context/CartContext";
import { WishlistProvider } from "@/context/WishlistContext";
import { AddToCartAnimationProvider } from "@/components/ui/AddToCartAnimationProvider";

const poppins = Poppins({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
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
    <html lang="en" className={poppins.variable}>
      <body className={poppins.className}>
        <CartProvider>
          <AddToCartAnimationProvider>
            <WishlistProvider>
              <Navbar />
              {children}
              <Footer />
              <DeferredFloatingContactWidget />
            </WishlistProvider>
          </AddToCartAnimationProvider>
        </CartProvider>
      </body>
    </html>
  );
}
