
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Book Taxi in Nagpur | RC Tours & Travels",
  description:
    "Book reliable taxi services in Nagpur. Airport pickup, local taxi, outstation trips, luxury cars and Tempo Traveller. Call or WhatsApp RC Tours & Travels.",
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0b1f45",
};

export default function GoogleAdsLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <>{children}</>;
}
