import { Poppins } from "next/font/google";
import Header from "../components/Header";
import Footer from "../components/Footer";
import CookieBanner from "../components/CookieBanner";
import LottieSplash from "../components/LottieSplash";
import PageTransition from "../components/PageTransition";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata = {
  title: {
    default: "SynovoLabsCare — Medical Billing & Revenue Cycle",
    template: "%s | SynovoLabsCare",
  },
  description: "SynovoLabsCare provides precision medical billing, denial management, and revenue analytics for healthcare practices.",
  metadataBase: new URL("https://synovolabscare.com"),
  icons: { icon: "/images/logo-light.png", apple: "/images/logo-light.png" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={poppins.className}>
        <LottieSplash />
        <Header />
        <main className="site-main">
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
        <CookieBanner />
      </body>
    </html>
  );
}
