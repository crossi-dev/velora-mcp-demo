import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Velora MCP — public demo",
  description: "Free, always-on demo MCP server for the Velora agentic-commerce toolkit.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400..700&family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        style={{
          fontFamily: "'DM Sans', system-ui, sans-serif",
          margin: 0,
          background: "#FAF6EE",
          color: "#1A2540",
        }}
      >
        {children}
      </body>
    </html>
  );
}
