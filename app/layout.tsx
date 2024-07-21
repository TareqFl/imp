// IF SOMEONE SAID
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ContextWrapper } from "@/contextApi";
const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "IMP Studio",
  description: "Voice over service",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ContextWrapper>
      <html lang="en">
        <body className={inter.className}>{children}</body>
      </html>
    </ContextWrapper>
  );
}
