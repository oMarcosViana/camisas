import type { Metadata } from "next";
import { DM_Sans, Inter } from "next/font/google";
import { readSiteConfig } from "@/lib/site-config/server";
import "./globals.css";

export const dynamic = "force-dynamic";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dm-sans",
});

export const metadata: Metadata = {
  title: "Official Store | World Cup 2026 Jerseys",
  description: "Shop World Cup 2026 national team jerseys.",
};

function extractHeadScripts(scripts: string[]) {
  const out: Array<{ attrs: Record<string, string | boolean>; content: string }> = [];

  scripts.forEach((code) => {
    const matches = code.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi);
    let found = false;

    for (const match of matches) {
      found = true;
      const attrs: Record<string, string | boolean> = {};
      const rawAttrs = match[1] ?? "";

      for (const attr of rawAttrs.matchAll(/([a-zA-Z:-]+)(?:=["']([^"']*)["']|=([^\s>]+))?/g)) {
        attrs[attr[1]] = attr[2] ?? attr[3] ?? true;
      }

      out.push({ attrs, content: match[2] ?? "" });
    }

    if (!found && code.trim()) {
      out.push({ attrs: {}, content: code });
    }
  });

  return out;
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const config = await readSiteConfig();
  const headScripts = extractHeadScripts(config.globalScripts);

  return (
    <html lang="en" className={inter.variable}>
      <head>
        {headScripts.map((script, index) => (
          <script
            key={`${script.attrs.src ?? "inline"}-${index}`}
            {...script.attrs}
            dangerouslySetInnerHTML={
              script.content
                ? {
                    __html: script.content,
                  }
                : undefined
            }
          />
        ))}
      </head>
      <body className={dmSans.variable}>{children}</body>
    </html>
  );
}
