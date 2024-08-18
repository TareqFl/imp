// IF SOMEONE SAID
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import ShawarmaWrap from "@/redux/ShawarmaWrap";
import dynamic from "next/dynamic";

import ControlPanelDrawer from "@/components/adminDrawer/ControlPanelDrawer";
const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "IMP Studio Control Panel",
  description: "Voice over service",
};

const AdminWrapper = dynamic(
  () => import("@/components/adminDrawer/AdminWrapper"),
  { ssr: false }
);

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ShawarmaWrap>
          <AdminWrapper>
            <ControlPanelDrawer>{children}</ControlPanelDrawer>
          </AdminWrapper>
        </ShawarmaWrap>
      </body>
    </html>
  );
}
