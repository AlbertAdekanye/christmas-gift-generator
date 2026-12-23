
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL("https://your-domain.vercel.app"),
  title: "MerryMade | Find the Perfect Christmas Gift",
  description:
    "Make Christmas gifting magical with MerryMade. Discover thoughtful, AI-powered Christmas gift recommendations tailored to your loved ones and your budget.",
  applicationName: "MerryMade",
  openGraph: {
    title: "MerryMade | Find the Perfect Christmas Gift",
    description:
      "Discover thoughtful Christmas gifts with your personal AI gift assistant.",
    siteName: "MerryMade",
    type: "website",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "MerryMade Christmas Gift Generator",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MerryMade | Find the Perfect Christmas Gift",
    description:
      "Find thoughtful Christmas gifts with MerryMade.",
    images: ["/opengraph-image.png"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
