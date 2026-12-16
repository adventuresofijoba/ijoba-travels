import type { Metadata } from "next";
import { Lato, Playfair_Display } from "next/font/google";
import "./globals.css";
import { cn, SITE_URL } from "@/lib/utils";
import { pageMetadata, SITE_NAME } from "@/lib/seo";
import NextTopLoader from "nextjs-toploader";
import { Toaster } from "sonner";
import WhatsAppFAB from "@/components/website/_shared/whatsapp-fab";

const lato = Lato({
  weight: ["100", "300", "400", "700", "900"],
  subsets: ["latin"],
  variable: "--font-lato",
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  variable: "--font-playfair-display",
});

// Site-wide fallbacks. Every page sets its own canonical URL, so the
// defaults carry none (otherwise the 404 page would claim to be the homepage).
const { alternates: _alternates, ...defaults } = pageMetadata({ path: "/" });
delete (defaults.openGraph as { url?: unknown }).url;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...defaults,
  title: {
    default: `${SITE_NAME} | Curated Travel Experiences`,
    template: `%s | ${SITE_NAME}`,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={cn(lato.variable, playfairDisplay.variable)}
        suppressHydrationWarning
      >
        <NextTopLoader color="#F4A261" showSpinner={false} height={4} />
        <Toaster position="top-center" richColors />
        {children}
      </body>
    </html>
  );
}
