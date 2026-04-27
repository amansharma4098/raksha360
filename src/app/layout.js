import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Raksha 360 - India's Most Trusted Healthcare Platform",
  description:
    "Raksha 360 provides advanced surgical care with top doctors across 40+ cities in India. Book free consultation for laparoscopy, proctology, gynecology, ENT, ophthalmology, urology & more.",
  keywords:
    "healthcare, surgery, laparoscopy, piles treatment, hernia surgery, cataract surgery, gynecologist, ENT specialist, orthopedic surgeon, India",
  openGraph: {
    title: "Raksha 360 - India's Most Trusted Healthcare Platform",
    description:
      "Advanced surgical care with top doctors. Free consultation, insurance assistance & post-surgery care.",
    url: "https://raksha360.co.in",
    siteName: "Raksha 360",
    type: "website",
  },
  robots: "index, follow",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="theme-color" content="#0e7490" />
      </head>
      <body className={`${inter.className} antialiased`}>
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
