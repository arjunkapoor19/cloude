import "./tailwind.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cloude — Arjun Kapoor",
  description: "Explore Arjun Kapoor’s projects, engineering internships and skills in a conversation with Cloude.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
