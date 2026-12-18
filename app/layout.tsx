import "./tailwind.css";
import type { Metadata, Viewport } from "next";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#faf9f5",
};

export const metadata: Metadata = {
  icons: { icon: "/ak.ico" },
  title: "Arjun Kapoor — Home & Ask Cloude",
  description: "Explore Arjun Kapoor’s projects, engineering internships and skills or ask Cloude about his work.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
