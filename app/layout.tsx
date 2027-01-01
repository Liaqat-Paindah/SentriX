import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import { dark } from "@clerk/ui/themes";
import { Suspense } from "react";
import SiteFooter from "./components/site-footer";
import SiteHeader from "./components/site-header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SentriX",
  description: "A welcoming home for your SentriX workspace.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans">
        <ClerkProvider
          appearance={{
            theme: dark,
            cssLayerName: "clerk",
            variables: {
              borderRadius: "5px",
              colorBackground: "#0f172a",
              colorBorder: "#334155",
              colorDanger: "#fb7185",
              colorForeground: "#f1f5f9",
              colorInput: "#020617",
              colorInputForeground: "#e2e8f0",
              colorModalBackdrop: "rgba(2, 6, 23, 0.82)",
              colorMuted: "#1e293b",
              colorMutedForeground: "#94a3b8",
              colorNeutral: "#94a3b8",
              colorPrimary: "#67e8f9",
              colorPrimaryForeground: "#083344",
              colorRing: "#67e8f9",
              colorShadow: "#020617",
              colorSuccess: "#34d399",
              colorWarning: "#fbbf24",
              fontFamily: "var(--font-geist-sans), sans-serif",
              fontFamilyButtons: "var(--font-geist-sans), sans-serif",
            },
            elements: {
              button: {
                borderRadius: "5px",
              },
              cardBox: {
                backgroundColor: "#0f172a",
                border: "1px solid rgba(103, 232, 249, 0.16)",
                borderRadius: "5px",
                boxShadow:
                  "0 0 0 1px rgba(103, 232, 249, 0.04), 0 24px 64px rgba(2, 6, 23, 0.6)",
              },
              formButtonPrimary: {
                backgroundColor: "#67e8f9",
                borderRadius: "5px",
                boxShadow: "0 0 24px rgba(34, 211, 238, 0.18)",
                color: "#083344",
                "&:hover": {
                  backgroundColor: "#a5f3fc",
                  boxShadow: "0 0 28px rgba(34, 211, 238, 0.28)",
                },
                "&:focus": {
                  backgroundColor: "#a5f3fc",
                  boxShadow: "0 0 28px rgba(34, 211, 238, 0.28)",
                },
              },
              formFieldInput: {
                backgroundColor: "#020617",
                borderColor: "#334155",
                borderRadius: "5px",
                borderWidth: "1px",
                color: "#f1f5f9",
              },
              formFieldLabel: {
                color: "#cbd5e1",
              },
              headerSubtitle: {
                color: "#94a3b8",
              },
              headerTitle: {
                color: "#f1f5f9",
                letterSpacing: "-0.02em",
              },
              socialButtonsBlockButton: {
                backgroundColor: "#0b1220",
                border: "1px solid #334155",
                borderRadius: "5px",
                color: "#e2e8f0",
                "&:hover": {
                  backgroundColor: "#1e293b",
                  borderColor: "rgba(103, 232, 249, 0.5)",
                },
              },
              popoverBox: {
                backgroundColor: "#0f172a",
                border: "1px solid rgba(103, 232, 249, 0.16)",
                borderRadius: "5px",
                boxShadow: "0 20px 48px rgba(2, 6, 23, 0.55)",
              },
            },
          }}
        >
          <SiteHeader />
          <Suspense
            fallback={
              <div className="flex flex-1 items-center justify-center">
                <span className="text-sm text-slate-400" role="status">
                  Loading your workspace…
                </span>
              </div>
            }
          >
            <div className="flex flex-1 flex-col">{children}</div>
          </Suspense>
          <SiteFooter />
        </ClerkProvider>
      </body>
    </html>
  );
}
