import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Ekram Asrar | Backend Software Engineer",
  description:
    "4th Year Software Engineering Student specializing in Node.js, PostgreSQL, and Scalable API Architecture.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body>
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}
