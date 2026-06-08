import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Fresh Juice | Blend Anywhere, Anytime",
  description:
    "Premium portable blenders crafted for the future. Experience the ease of Fresh Juice like never before.",
  keywords: ["blender", "portable blender", "premium", "fresh juice", "smoothie maker"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={outfit.variable}>
      <body className={`${outfit.className} antialiased`} suppressHydrationWarning>{children}</body>
    </html>
  );
}
