// IF SOMEONE SAID
import type { Metadata } from "next";
import { Inter } from "next/font/google";

import ControlPanelWrapper from "@/components/wrapper/ControlPanelWrapper";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "IMC Studio Control Panel",
  description: "Control Panel",
};

export default function ControlPanelLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ControlPanelWrapper>{children}</ControlPanelWrapper>
      </body>
    </html>
  );
}
