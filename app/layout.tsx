// IF SOMEONE SAID
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import ShawarmaWrap from "@/redux/ShawarmaWrap";
import RootProvider from "@/components/wrapper/RootProvider";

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
        <ShawarmaWrap>
          <RootProvider>{children}</RootProvider>
        </ShawarmaWrap>
      </body>
    </html>
  );
}
