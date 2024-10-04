// IF SOMEONE SAID

import ClientPageWrapper from "@/components/wrapper/ClientPageWrapper";
import type { Metadata } from "next";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "IMC Studio",
  description: "Voice over service",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ClientPageWrapper>{children}</ClientPageWrapper>
      </body>
    </html>
  );
}
