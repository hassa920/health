import { Poppins } from "next/font/google";
import Header from "../components/Header";
import Footer from "../components/Footer";
import CookieBanner from "../components/CookieBanner";
import LottieSplash from "../components/LottieSplash";
import PageTransition from "../components/PageTransition";
import { brand } from "../data/content";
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

const splashBootScript = `
  try {
    if (!sessionStorage.getItem("synovo-splash-seen")) {
      document.documentElement.classList.add("splash-active");
    }
  } catch (e) {}
`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={poppins.className}>
        <script dangerouslySetInnerHTML={{ __html: splashBootScript }} />
        <div id="splash-instant" className="splash-instant" aria-hidden="true">
          <div className="splash-gradient-bg" />
          <div className="splash-orb splash-orb--1" />
          <div className="splash-orb splash-orb--2" />
          <div className="lottie-splash-inner">
            <div className="splash-lottie-ring splash-lottie-ring--loading" />
            <p className="splash-text">{brand.name}</p>
            <p className="splash-tagline">{brand.tagline}</p>
            <div className="splash-progress">
              <div className="splash-progress-bar" />
            </div>
          </div>
        </div>

        <LottieSplash />

        <div className="app-shell">
          <Header />
          <main className="site-main">
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
          <CookieBanner />
        </div>
      </body>
    </html>
  );
}
