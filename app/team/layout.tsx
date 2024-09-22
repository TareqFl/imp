// IF SOMEONE SAID
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import ShawarmaWrap from "@/redux/ShawarmaWrap";
import dynamic from "next/dynamic";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "IMC Team Page",
  description: "Control Panel",
};

const TeamWrapper = dynamic(
  () => import("@/components/teamPageComps/TeamWrapper"),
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
          <TeamWrapper>{children}</TeamWrapper>
        </ShawarmaWrap>
      </body>
    </html>
  );
}
