// IF SOMEONE SAID
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v14-appRouter";
import RootWrapper from "@/components/wrapper/RootWrapper";
import ReduxWrapper from "@/components/wrapper/ReduxWrapper";
import { CssBaseline } from "@mui/material";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "IMPC Studio",
  description: "Voice over service",
   icons: {
    icon: '/favicon-32x32.png',        // main favicon (PNG or .ico)
    shortcut: '/favicon-16x16.png',    // smaller size shortcut icon
    apple: '/apple-touch-icon.png',    // Apple touch icon (180x180)
    // You can optionally add 'manifest' outside icons if needed
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AppRouterCacheProvider>
          <CssBaseline />
          <ReduxWrapper>
            <RootWrapper>{children}</RootWrapper>
          </ReduxWrapper>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
