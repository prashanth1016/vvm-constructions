import type { Metadata } from "next";
import "./globals.css";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Navigation from "@/components/layout/Navigation";
import Footer from "@/components/layout/Footer";
import LoadingScreen from "@/components/layout/LoadingScreen";
import CustomCursor from "@/components/ui/CustomCursor";
import { BRAND_NAME, BRAND_TAGLINE } from "@/lib/constants";

export const metadata: Metadata = {
  title: `${BRAND_NAME} | ${BRAND_TAGLINE}`,
  description: "Sri VVM Construction is Chennai's premier builder and real estate construction company, specializing in luxury villas, residential houses, commercial spaces, and turnkey solutions with top-tier finishing and engineering excellence.",
  keywords: "sri vvm construction, vvm construction, builders in chennai, construction company in madipakkam, premium villas chennai, independent house construction, commercial building constructors chennai",
  openGraph: {
    title: `${BRAND_NAME} | Chennai Premium Builders`,
    description: "Premium residential and commercial construction focusing on quality, timely delivery, and long-term customer satisfaction in Chennai.",
    type: "website",
    locale: "en_IN",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <SmoothScroll>
          <LoadingScreen />
          <CustomCursor />
          <Navigation />
          <main style={{ minHeight: "100vh", position: "relative" }}>
            {children}
          </main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
