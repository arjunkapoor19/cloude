import "./tailwind.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Arjun Kapoor — Software Engineer",
  description: "Computer science student at Shiv Nadar University building developer tools and cloud infrastructure. Open to work.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="motion-safe:scroll-smooth">
      <body className="bg-white text-[#18191d] antialiased selection:bg-blue-200">
        {children}
      </body>
    </html>
  );
}
