import type { Metadata } from "next";
import "./globals.css";
import { LocaleProvider } from "@/lib/i18n";
import { SessionProvider } from "next-auth/react";

export const metadata: Metadata = {
  title: "Español en 15 minutos",
  description: "Learn Spanish in 10-15 minutes a day, with a conversation-practice AI partner.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="he" dir="rtl" className="h-full antialiased" suppressHydrationWarning>
      <body className="min-h-full flex flex-col bg-slate-950 text-slate-50 font-sans" suppressHydrationWarning>
        <SessionProvider>
          <LocaleProvider>{children}</LocaleProvider>
        </SessionProvider>
      </body>
    </html>
  );
}
