import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Español en 15 minutos",
  description: "Learn Spanish in 10-15 minutes a day, with a conversation-practice AI partner.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="he" dir="rtl" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-slate-50 font-sans">{children}</body>
    </html>
  );
}
