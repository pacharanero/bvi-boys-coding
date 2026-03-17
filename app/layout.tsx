import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NHS Virtual Psychiatric Intake",
  description: "NHS AI-assisted psychiatric intake interview for mental health assessment",
  themeColor: "#005eb8", // NHS Blue
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
