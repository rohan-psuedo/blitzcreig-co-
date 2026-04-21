import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FIND Real Estate | Purchase, Rent or Sell",
  description: "Expert agents. Real guidance. A clear path to find what's next.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} antialiased scroll-smooth`}
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@100;400;700;900&display=swap" rel="stylesheet" />
      </head>
      <body className="min-h-screen text-white flex flex-col font-sans" style={{ backgroundColor: '#05060f' }}>
        {children}
      </body>
    </html>
  );
}
