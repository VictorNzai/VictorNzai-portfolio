import localFont from "next/font/local";
import "./globals.css";
import GridPattern from "@/components/ui/grid-pattern";
import { cn } from "@/lib/utils";
import { ThemeProvider } from "@/components/Providers/Theme";
import Header from "@/components/Header";
import { Toaster } from "sonner";
import Footer from "@/components/Footer";
import NextTopLoader from "nextjs-toploader";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});

const siteName = "Victor's Portfolio";
const description = "Full stack engineer in Nairobi with a frontend focus. I build products people depend on, from real-time fleet tracking and multi-tenant POS to lost-and-found platforms.";

export const metadata = {
  // Pages set their own title; it renders as "Projects | Victor's Portfolio".
  title: { default: siteName, template: `%s | ${siteName}` },
  icons:{
icon: "/logo.svg"
  },
  description,
  keywords: "full stack engineer, frontend engineer, React, Next.js, TypeScript, TailwindCSS, Node.js, Nairobi, portfolio",
  authors: [{ name: "Victor Musembi" }],
  robots: "index, follow",
  // Link previews on LinkedIn, WhatsApp, X, Slack, etc.
  openGraph: { title: siteName, description, siteName, type: "website", locale: "en_KE" },
  twitter: { card: "summary", title: siteName, description },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.className} antialiased`}
      >

        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >

          <NextTopLoader />
          <Header />

          {children}

          <Footer />
          <Toaster
            position="top-right"
            toastOptions={{
              className: 'font-semibold backdrop-blur-md text-black rounded-3xl',
            }}
          />

          <GridPattern
            width={200}
            height={200}
            x={-1}
            y={-1}
            className={cn(
              "[mask-image:linear-gradient(to_bottom,white,transparent)]",
            )}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
