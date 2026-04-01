import { CssBaseline } from "@mui/material";
import type { Metadata } from "next";
import { AppThemeProvider } from "./shared/ui/theme/AppThemeProvider";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";

export const metadata: Metadata = {
  title: "Upskilling E-Commerce",
  description: "Enterprise React Upskilling",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <AppRouterCacheProvider>
          <AppThemeProvider>
            <CssBaseline>
              {children}
            </CssBaseline>
          </AppThemeProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
