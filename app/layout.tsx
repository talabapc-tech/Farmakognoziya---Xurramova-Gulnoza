import type { Metadata, Viewport } from "next";
import { Roboto, Roboto_Mono } from "next/font/google";
import AppBar from "@/components/AppBar";
import Motion from "@/components/Motion";
import { ProgressProvider } from "@/components/ProgressProvider";
import TabBar from "@/components/TabBar";
import "./globals.css";

const body = Roboto({ subsets: ["latin", "latin-ext"], weight: ["400", "500", "700"], variable: "--font-b", display: "swap" });
const mono = Roboto_Mono({ subsets: ["latin", "latin-ext"], weight: ["400", "500"], variable: "--font-m", display: "swap" });

export const metadata: Metadata = {
  title: { default: "Farmakognoziya va botanika asoslari", template: "%s · Farmakognoziya" },
  description: "Farmakognoziya va botanika asoslari modulining ishchi o'quv dasturi: 52 mavzu, bilim kartalari, lotincha lug'at va test.",
  applicationName: "Farmakognoziya",
  appleWebApp: { capable: true, title: "Farmakognoziya", statusBarStyle: "default" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#f4f4f4",
  colorScheme: "light",
};

/**
 * Animatsiyalar faqat foydalanuvchi "harakatni kamaytirish"ni yoqmagan bo'lsa ishlaydi.
 * Agar skriptlar yuklanmasa, 2,5 soniyadan keyin barcha yashirin bloklar ko'rsatiladi.
 */
const MOTION_SCRIPT = `try{var d=document.documentElement;if(!matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('motion');setTimeout(function(){d.classList.add('no-wait')},2500)}}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uz" className={`${body.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: MOTION_SCRIPT }} />
      </head>
      <body>
        <ProgressProvider>
          <Motion />
          <AppBar />
          <main className="col">{children}</main>
          <TabBar />
        </ProgressProvider>
      </body>
    </html>
  );
}
