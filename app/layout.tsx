
import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import "./globals.css";

export const metadata: Metadata = {
  title: "CyberGuard2 | Everyday cybersecurity for NRC students",
  description:
    "A practical, low-bandwidth cybersecurity awareness and research evaluation platform for NRC students.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <div className="shell">
          <header className="site-header">
            <div className="container header-inner">
              <Link href="/" className="wordmark">
                <span className="mark">
                  <ShieldCheck size={16} />
                </span>
                CyberGuard<span>2</span>
              </Link>

              <nav className="nav">
                <Link href="/learn">Learn</Link>
                <Link href="/assessment">Assessments</Link>
                <Link href="/#about">About the study</Link>
              </nav>

              <div className="nav-actions">
                <Link href="/sign-in" className="btn btn-ghost btn-small">
                  Sign in
                </Link>
                <Link href="/sign-up" className="btn btn-primary btn-small">
                  Join the pilot
                </Link>
              </div>
            </div>
          </header>
          {children}
        </div>
      </body>
    </html>
  );
}
