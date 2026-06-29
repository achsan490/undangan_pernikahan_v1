import type { Metadata } from "next";
import { Cormorant_Garamond, Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "The Wedding of Adrian & Alyssa | A Cinematic Celebration",
  description: "An invitation to the union of Adrian & Alyssa. Join us for a luxury cinematic experience of love, elegance, and magic.",
  keywords: ["wedding", "invitation", "luxury wedding", "Adrian Alyssa", "cinematic wedding"],
  authors: [{ name: "Antigravity Dev" }],
  openGraph: {
    title: "The Wedding of Adrian & Alyssa",
    description: "An invitation to the union of Adrian & Alyssa. Join us for a luxury cinematic experience of love, elegance, and magic.",
    type: "website",
    locale: "id_ID",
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
      className={`${cormorant.variable} ${playfair.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="bg-secondary-black text-primary-cream min-h-full flex flex-col font-sans select-none overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
