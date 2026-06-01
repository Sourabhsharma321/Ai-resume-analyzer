import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "AI Resume & Interview Pro",
  description: "Next Generation AI Resume Analyzer and Virtual Interview Prep",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <nav className="nav-bar">
          <Link href="/" className="nav-logo">
            <span className="text-gradient">AI</span> ResumePro
          </Link>
          <div style={{ display: "flex", gap: "1rem" }}>
            <Link href="/login">
              <button className="btn-secondary" style={{ padding: "0.5rem 1.5rem", fontSize: "0.9rem" }}>Login</button>
            </Link>
            <Link href="/register">
              <button className="btn-primary" style={{ padding: "0.5rem 1.5rem", fontSize: "0.9rem" }}>Get Started</button>
            </Link>
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}
