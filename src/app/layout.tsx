import type { Metadata } from "next";
import { Instrument_Serif, Plus_Jakarta_Sans } from "next/font/google";
import { SpatialLayer } from "@/components/canvas/SpatialLayer";
import { Footer } from "@/components/layout/Footer";
import { LoadingCurtain } from "@/components/layout/LoadingCurtain";
import { Navbar } from "@/components/layout/Navbar";
import { AppProvider } from "@/providers/app-provider";
import { MotionProvider } from "@/providers/motion-provider";
import "@/styles/globals.css";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Shreya Maindargikar",
  description: "Portfolio of Shreya Maindargikar: AI, data science and FinTech.",
};

// Applies a stored theme before first paint (light-first by default).
const themeScript = `try{if(localStorage.getItem("theme")==="obsidian")document.documentElement.dataset.theme="obsidian"}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${instrumentSerif.variable} ${jakarta.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <AppProvider>
          <MotionProvider>
            <a
              href="#main"
              className="btn btn-primary sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50"
            >
              Skip to main content
            </a>
            <SpatialLayer />
            <LoadingCurtain />
            <Navbar />
            {children}
            <Footer />
          </MotionProvider>
        </AppProvider>
      </body>
    </html>
  );
}
