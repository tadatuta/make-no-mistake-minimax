import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
});

export const metadata: Metadata = {
  title: "Content Butterfly - Transform Your Content Into Infinite Formats",
  description: "One click. Unlimited reach. The AI-powered tool that turns one piece of content into blogs, tweets, emails, and more.",
  keywords: ["content repurposing", "AI", "content marketing", "twitter thread", "linkedin post"],
  authors: [{ name: "Content Butterfly" }],
  openGraph: {
    title: "Content Butterfly - Transform Your Content Into Infinite Formats",
    description: "One click. Unlimited reach. The AI-powered tool that turns one piece of content into blogs, tweets, emails, and more.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${jetbrainsMono.variable} font-sans min-h-screen bg-background antialiased`}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
