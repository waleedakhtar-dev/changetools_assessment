import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const aptos = localFont({
  variable: "--font-aptos",
  display: "swap",
  src: [
    { path: "../../public/Aptos-Fonts/Aptos.ttf", weight: "400", style: "normal" },
    { path: "../../public/Aptos-Fonts/Aptos-Italic.ttf", weight: "400", style: "italic" },
    { path: "../../public/Aptos-Fonts/Aptos-SemiBold.ttf", weight: "600", style: "normal" },
    { path: "../../public/Aptos-Fonts/Aptos-SemiBold-Italic.ttf", weight: "600", style: "italic" },
    { path: "../../public/Aptos-Fonts/Aptos-Bold.ttf", weight: "700", style: "normal" },
    { path: "../../public/Aptos-Fonts/Aptos-Bold-Italic.ttf", weight: "700", style: "italic" },
  ],
});

const aptosDisplay = localFont({
  variable: "--font-aptos-display",
  display: "swap",
  src: [
    { path: "../../public/Aptos-Fonts/Aptos-Display.ttf", weight: "400", style: "normal" },
    { path: "../../public/Aptos-Fonts/Aptos-Display-Italic.ttf", weight: "400", style: "italic" },
    { path: "../../public/Aptos-Fonts/Aptos-Display-Bold.ttf", weight: "700", style: "normal" },
    { path: "../../public/Aptos-Fonts/Aptos-Display-Bold-Italic.ttf", weight: "700", style: "italic" },
  ],
});

export const metadata: Metadata = {
  title: "ChangeTools",
  description: "Obsidian Group AI Agent Interface",
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn(
        "h-full",
        "antialiased",
        aptos.variable,
        aptosDisplay.variable,
      )}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[100] focus:bg-background focus:px-4 focus:py-2 focus:rounded-md focus:border focus:border-border"
        >
          Skip to content
        </a>
        <ThemeProvider
          defaultTheme="light"
          disableTransitionOnChange
        >
          <TooltipProvider>{children}</TooltipProvider>
          <Toaster
            closeButton
            duration={1700}
            position="bottom-right"
            richColors
            theme="light"
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
