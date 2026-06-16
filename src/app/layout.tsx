import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AJAVEDA | Safe Ayurvedic Medicine & Natural Wellness Products",
  description: "Buy pure forest-sourced Ayurvedic products online for diabetes wellness, joint lubrication, constipation relief, and hair care. Lab-tested and steroid-free.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className={`${inter.variable} ${playfair.variable}`}>
          <Navbar />
          {children}
          <Footer />

          {/* Floating WhatsApp Widget */}
          <a 
            href="https://api.whatsapp.com/send/?phone=917838311988&text=Namaste%2C%20I%20would%20like%20to%20consult%20an%20Ayurvedic%20physician%20regarding%20my%20health." 
            target="_blank" 
            rel="noopener noreferrer" 
            className="whatsapp-float"
            aria-label="Contact support on WhatsApp"
          >
            <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
              <path d="M12.012 2c-5.506 0-9.988 4.482-9.988 9.988 0 1.758.459 3.473 1.332 4.984L2 22l5.166-1.355c1.459.797 3.102 1.219 4.846 1.219h.004c5.502 0 9.984-4.482 9.984-9.988 0-2.66-1.035-5.16-2.914-7.039A9.924 9.924 0 0 0 12.012 2zm5.797 13.918c-.246.695-1.43 1.277-1.961 1.348-.484.062-.977.297-3.086-.535-2.543-1.004-4.148-3.586-4.273-3.754-.125-.168-1.023-1.36-1.023-2.59 0-1.23.645-1.836.875-2.09.23-.254.504-.316.672-.316.168 0 .336.004.48.012.152.008.355-.062.559.426.207.496.711 1.734.773 1.86.063.125.106.273.02.445-.086.172-.133.277-.266.43-.133.156-.281.348-.402.469-.137.133-.281.277-.121.55.16.27.711 1.172 1.523 1.895.836.746 1.543.977 1.762 1.082.219.105.348.086.477-.063.129-.148.555-.648.703-.871.148-.223.297-.184.504-.106.207.078 1.316.621 1.543.734.227.113.379.168.434.262.055.094.055.547-.191 1.242z"/>
            </svg>
            <span className="whatsapp-tooltip">Talk to us?</span>
          </a>
        </body>
    </html>
  );
}
