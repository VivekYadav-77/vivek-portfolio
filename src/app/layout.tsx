import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vivek Yadav | Full Stack Developer",
  description:
    "An immersive, interactive developer portfolio featuring a live AI assistant, dynamic app windows, GitHub repository syncing, and a sleek modern UI.",
  keywords: [
    "Vivek Yadav",
    "Full Stack Developer",
    "Portfolio",
    "React",
    "Next.js",
    "MERN Stack",
    "Web Developer",
  ],
  authors: [{ name: "Vivek Yadav" }],
  openGraph: {
    title: "Vivek Yadav | Full Stack Developer",
    description:
      "An immersive, interactive developer portfolio with a live AI assistant and modern UI.",
    type: "website",
    locale: "en_US",
  },
};

import { ThemeProvider } from "@/components/portfolio/ThemeToggle/ThemeProvider";
import { ColorThemeProvider } from "@/components/portfolio/ThemeToggle/ColorThemeProvider";
import AnalyticsTracker from "@/components/portfolio/AnalyticsTracker";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth">
      <head>
        {/* Google Fonts — Inter, Manrope, JetBrains Mono, Space Grotesk */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Anton&family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;700&family=Manrope:wght@400;500;600;700;800&family=Space+Grotesk:wght@400;500;600;700&family=Press+Start+2P&display=swap"
          rel="stylesheet"
        />
        {/* Material Symbols */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200"
        />
        {/* Devicon CSS */}
        <link 
          rel="stylesheet" 
          type="text/css" 
          href="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/devicon.min.css" 
        />
      </head>
      <body className="antialiased">
        <AnalyticsTracker />
        <ColorThemeProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem={false}
          >
            {children}
          </ThemeProvider>
        </ColorThemeProvider>
      </body>
    </html>
  );
}
