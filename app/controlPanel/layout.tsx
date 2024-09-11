// IF SOMEONE SAID
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import ShawarmaWrap from "@/redux/ShawarmaWrap";
import dynamic from "next/dynamic";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "IMC Studio Control Panel",
  description: "Control Panel",
};

const ControlPanelDrawer = dynamic(
  () => import("@/components/adminDrawer/ControlPanelDrawer"),
  { ssr: false }
);

export default function ControlPanelLayout({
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
