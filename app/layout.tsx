import CustomProvider from "@/components/CustomProvider";
import { CssBaseline } from "@mui/material";
import type { Metadata } from "next";
import { Inter } from "next/font/google";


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
        <CssBaseline />
      <CustomProvider>
      {children}
      </CustomProvider>
      </body>
    </html>
  );
}
