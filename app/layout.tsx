import type { Metadata, Viewport } from "next";
import { Familjen_Grotesk, IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import AppBar from "@/components/AppBar";
import { ProgressProvider } from "@/components/ProgressProvider";
import TabBar from "@/components/TabBar";
import "./globals.css";

const display = Familjen_Grotesk({ subsets: ["latin", "latin-ext"], weight: ["600", "700"], variable: "--font-d", display: "swap" });
const body = IBM_Plex_Sans({ subsets: ["latin", "latin-ext"], weight: ["400", "500", "600"], variable: "--font-b", display: "swap" });
const mono = IBM_Plex_Mono({ subsets: ["latin", "latin-ext"], weight: ["400", "500"], variable: "--font-m", display: "swap" });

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
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7faf7" },
    { media: "(prefers-color-scheme: dark)", color: "#121c17" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uz" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>
        <ProgressProvider>
          <AppBar />
          <main className="col">{children}</main>
          <TabBar />
        </ProgressProvider>
      </body>
    </html>
  );
}
