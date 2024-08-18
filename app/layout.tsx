// IF SOMEONE SAID
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import ShawarmaWrap from "@/redux/ShawarmaWrap";
import ThemeModeProvider from "@/components/CustomThemeProvider";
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
    <html lang="en">
      <body className={inter.className}>
        <ShawarmaWrap>
          <ThemeModeProvider>{children}</ThemeModeProvider>
        </ShawarmaWrap>
      </body>
    </html>
  );
}
