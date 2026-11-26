"use client";

import { SessionProvider } from "next-auth/react";
import "./globals.css"; // Keep this if you have a globals.css file

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* We put the title here to avoid Next.js metadata errors */}
        <title>VarsityAccom</title>
        <meta name="description" content="Find your perfect Res" />
      </head>
      <body>
        <SessionProvider>
          {children}
        </SessionProvider>
      </body>
    </html>
  );
}