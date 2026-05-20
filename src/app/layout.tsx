import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Sidebar } from "@/components/sidebar";
import { TopBar } from "@/components/topbar";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { DetailTabsProvider } from "@/components/detail-tabs-context";
import { VariantProvider } from "@/components/variant-context";
import { VariantsRail } from "@/components/variants-rail";

export const metadata: Metadata = {
  title: "Zia AI — Component Explorer",
  description:
    "Browse, customize, and copy AI design system components into Figma.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-background font-sans antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <TooltipProvider delayDuration={150}>
            <DetailTabsProvider>
              <VariantProvider>
                <div className="flex h-screen w-screen overflow-hidden">
                  <Sidebar />
                  <div className="flex flex-1 flex-col overflow-hidden">
                    <TopBar />
                    <div className="flex flex-1 overflow-hidden">
                      <main className="flex-1 overflow-y-auto">{children}</main>
                      <VariantsRail />
                    </div>
                  </div>
                </div>
                <Toaster />
              </VariantProvider>
            </DetailTabsProvider>
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
