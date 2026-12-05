import "./globals.css";

export const metadata = {
  title: "ShonkHonil — Heritage Fashion",
  description: "Bespoke fashion and curated collections for celebrations across Bangladesh.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
