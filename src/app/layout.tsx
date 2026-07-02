import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import { CustomCursor } from "@/components/custom-cursor";
import { GridLines } from "@/components/grid-lines";
import { ScrollProvider } from "@/components/scroll-provider";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
});

export const metadata: Metadata = {
  title: "DREAMZ Architects | Designed for the Way You Live",
  description: "Official digital presence of DREAMZ Architects, India's premier multidisciplinary architectural practice.",
  openGraph: {
    title: "DREAMZ Architects | Designed for the Way You Live",
    description: "India's premier multidisciplinary architectural practice.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-background text-foreground flex flex-col font-sans selection:bg-maroon selection:text-white">
        <ScrollProvider>
          <CustomCursor />
          <GridLines />
          <div className="relative z-10 flex flex-col min-h-screen">
            {children}
          </div>
        </ScrollProvider>
      </body>
    </html>
  );
}
