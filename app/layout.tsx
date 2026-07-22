import type { Metadata } from "next";
import "@/app/globals.css";
import { QueryProvider } from "@/components/query-provider";

export const metadata: Metadata = {
  title: { default: "Frameflow", template: "%s · Frameflow" },
  description: "Create polished talking-avatar videos from a script.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  );
}
