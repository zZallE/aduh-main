import { Plus_Jakarta_Sans, Fraunces } from "next/font/google";
import "./globals.css";
import OfflineBanner from "@/components/OfflineBanner";
import BottomNav from "@/components/BottomNav";
import Navbar from "@/components/Navbar";
import RegisterSW from "@/components/RegisterSW";
import MotionProvider from "@/components/MotionProvider";

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
});
const serif = Fraunces({
  subsets: ["latin"],
  variable: "--font-serif",
});

export const metadata = {
  title: "Samasta AI",
  description: "Orkestrasi desa wisata untuk perjalanan yang lebih bermakna.",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#183B52",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={`${sans.variable} ${serif.variable}`}>
      <body className="soft-mesh font-sans text-ink antialiased">
        <MotionProvider>
          <RegisterSW />
          <Navbar />
          <BottomNav />
          <OfflineBanner />
          {children}
        </MotionProvider>
      </body>
    </html>
  );
}
