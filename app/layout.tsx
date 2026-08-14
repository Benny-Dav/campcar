import type { Metadata, Viewport } from "next";
import "maplibre-gl/dist/maplibre-gl.css";
import "react-phone-input-2/lib/style.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "CampusRide MVP",
  description: "Demo-ready campus mobility workflow for riders, operators, and admins."
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#b80035"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
