import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Toaster } from "sonner";
import { cn } from "@/lib/utils";
import FireOverlay from "@/components/FireOverlay";
import GlobalTimer from "@/components/GlobalTimer";
import { EVENT_BRANDING } from "@/config/branding";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: `${EVENT_BRANDING.fullName} — ${EVENT_BRANDING.tagline}`,
  description: EVENT_BRANDING.description,
  icons: {
    icon: [
      { url: EVENT_BRANDING.faviconPath, type: "image/svg+xml" },
    ],
    apple: EVENT_BRANDING.logoPath,
  },
  openGraph: {
    title: EVENT_BRANDING.fullName,
    description: `${EVENT_BRANDING.fullName}: Real-time monitored hackathon system.`,
    type: "website",
    url: "https://hack-arena-snowy.vercel.app/",
    siteName: EVENT_BRANDING.name,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} scroll-smooth`} suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {/* Pre-hydration black cover — renders as raw HTML before React. Removed by FireOverlay when WebGL is ready */}
        <div
          id="fire-precover"
          style={{ position: "fixed", inset: 0, zIndex: 99999, background: "#000", pointerEvents: "none" }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){
              setTimeout(function(){
                var e=document.getElementById('fire-precover');
                if(e){e.style.transition='opacity 0.3s';e.style.opacity='0';setTimeout(function(){e.remove()},400)}
              },4000)
            })();`,
          }}
        />
        <FireOverlay />
        <GlobalTimer />
        {children}
        <Toaster theme="dark" position="bottom-right" richColors />
      </body>
    </html>
  );
}
