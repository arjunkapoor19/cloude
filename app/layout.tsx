import "./tailwind.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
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
