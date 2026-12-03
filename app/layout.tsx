import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, DM_Sans, JetBrains_Mono } from "next/font/google";
import { MotionProvider } from "@/components/MotionProvider";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-dm-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://kishore-vs.github.io";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Kishore V S — RF, Antenna & Embedded Systems Engineer",
    template: "%s | Kishore V S",
  },
  description:
    "Personal engineering portfolio of Kishore V S — Electronics and Communication Engineering student specializing in RF and antenna engineering, UWB & wearable fractal antennas, radar servo systems, and embedded hardware.",
  keywords: [
    "Kishore V S",
    "RF Engineering",
    "Antenna Design",
    "Wearable Fractal Antenna",
    "UWB Dual Band Notch Antenna",
    "Doppler Weather Radar",
    "Embedded Systems",
    "Renesas RA6E2",
    "ESP32",
    "Electronics and Communication Engineering",
  ],
  authors: [{ name: "Kishore V S" }],
  creator: "Kishore V S",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Kishore V S — Engineering Portfolio",
    title: "Kishore V S — RF, Antenna & Embedded Systems Engineer",
    description:
      "Designing planar, fractal, and band-notched radiating structures where electromagnetic theory meets physical hardware.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kishore V S — RF, Antenna & Embedded Systems Engineer",
    description:
      "Electronics and Communication Engineering portfolio focused on RF, antennas, radar control models, and embedded hardware.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#0B0D0B",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${cormorant.variable} ${dmSans.variable} ${jetbrainsMono.variable} dark h-full antialiased`}
    >
      <body className="min-h-full bg-[#0B0D0B] text-[#F4F4EF] font-sans selection:bg-[#314A37] selection:text-[#F4F4EF]">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
