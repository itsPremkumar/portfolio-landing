import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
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
  title: "Developer Portfolio | Full-Stack Engineer & Open Source Contributor",
  description:
    "Full-stack developer specializing in TypeScript, React, Node.js, and cloud infrastructure. Building products that matter — from AI tools to developer platforms.",
  keywords: [
    "developer",
    "full-stack",
    "TypeScript",
    "React",
    "Next.js",
    "open source",
  ],
  authors: [{ name: "Developer" }],
  openGraph: {
    title: "Developer Portfolio",
    description:
      "Full-stack developer specializing in TypeScript, React, Node.js, and cloud infrastructure.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Developer Portfolio",
    description:
      "Full-stack developer specializing in TypeScript, React, Node.js, and cloud infrastructure.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${spaceGrotesk.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
