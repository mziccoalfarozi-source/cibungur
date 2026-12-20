import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import { desaData } from "@/data/desa";
import { INTRO_SEEN_KEY } from "@/lib/introState";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: {
    default: `Website Resmi ${desaData.identitas.namaLengkap} | ${desaData.identitas.kabupaten}`,
    template: `%s | ${desaData.identitas.namaLengkap}`,
  },
  description: desaData.identitas.tagline,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={plusJakartaSans.variable}
      suppressHydrationWarning
    >
      <head>
        {/* Runs before first paint so returning visitors never see the intro. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem("${INTRO_SEEN_KEY}")==="1")document.documentElement.dataset.introSeen="true"}catch(e){}`,
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-white text-slate-900 antialiased">
        <SmoothScrollProvider>
          <Navbar />
          <main className="flex-1 pt-28">{children}</main>
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
