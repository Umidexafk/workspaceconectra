import type React from "react";
import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { ThemeProvider } from "@/components/theme-provider";
import { PermissionsProvider } from "@/components/auth/permissions";
import { WorkspaceProvider } from "@/context/workspace-context";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://conectra.app"),
  title: {
    default:
      "Conectra - Premium Staff Management Platform | Team Collaboration Made Simple",
    template: "%s | Conectra",
  },
  description:
    "Conectra is the all-in-one premium platform for unified team communication, intelligent task management, role assignments, and company blogging. Join 10,000+ teams worldwide. Start your free trial today.",
  keywords: [
    "staff management",
    "team collaboration",
    "task management",
    "team communication",
    "project management",
    "employee management",
    "workplace productivity",
    "remote team tools",
    "team chat",
    "workflow automation",
    "enterprise collaboration",
    "SaaS platform",
  ],
  authors: [{ name: "Conectra", url: "https://conectra.app" }],
  creator: "Conectra",
  publisher: "Conectra",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://conectra.app",
    siteName: "Conectra",
    title: "Conectra - Premium Staff Management Platform",
    description:
      "The all-in-one premium platform for unified team communication, intelligent task management, and seamless collaboration. Start free today.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Conectra - Premium Staff Management Platform",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@conectra",
    creator: "@conectra",
    title: "Conectra - Premium Staff Management Platform",
    description:
      "The all-in-one premium platform for unified team communication, intelligent task management, and seamless collaboration.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  manifest: "/manifest.json",
  alternates: {
    canonical: "https://conectra.app",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a12" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  colorScheme: "dark light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
      <html lang="en" suppressHydrationWarning>
        <head>
          <link rel="preconnect" href="https://fonts.googleapis.com" />
          <link
            rel="preconnect"
            href="https://fonts.gstatic.com"
            crossOrigin="anonymous"
          />
          <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
          <link rel="dns-prefetch" href="https://fonts.gstatic.com" />
        </head>
        <body
          className={`${inter.variable} ${spaceGrotesk.variable} font-sans antialiased`}
        >
          <WorkspaceProvider>
            <PermissionsProvider>
              <ThemeProvider attribute="data-theme" defaultTheme="system" enableSystem disableTransitionOnChange>
                {children}
                <Analytics />
              </ThemeProvider>
            </PermissionsProvider>
          </WorkspaceProvider>
        </body>
      </html>
  );
}
