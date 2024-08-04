// IF SOMEONE SAID
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ContextWrapper } from "@/contextApi";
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
    <ContextWrapper>
      <html lang="en">
        <body className={inter.className}>
          <ControlPanelDrawer>{children}</ControlPanelDrawer>
        </body>
      </html>
    </ContextWrapper>
  );
}
