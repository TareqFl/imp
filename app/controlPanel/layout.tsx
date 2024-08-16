// IF SOMEONE SAID
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import ShawarmaWrap from "@/redux/ShawarmaWrap";

import ControlPanelDrawer from "@/components/adminDrawer/ControlPanelDrawer";
const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "IMP Studio Control Panel",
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
          <ControlPanelDrawer>{children}</ControlPanelDrawer>
        </ShawarmaWrap>
      </body>
    </html>
  );
}
