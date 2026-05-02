import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { LocaleProvider } from "@/components/i18n/locale-provider";
import { getCurrentLocale } from "@/i18n/server";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-sans-stack",
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin", "cyrillic"],
  variable: "--font-display-stack",
});

export const metadata: Metadata = {
  title: {
    default: "Atelier Eight",
    template: "%s | Atelier Eight",
  },
  description:
    "A premium women-first cross-border shopping platform bringing trusted US and EU fashion and beauty to Uzbekistan.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getCurrentLocale();

  return (
    <html lang={locale} className={`h-full antialiased ${inter.variable} ${playfairDisplay.variable}`}>
      <body className="min-h-full flex flex-col">
        <LocaleProvider initialLocale={locale}>
          {children}
        </LocaleProvider>
      </body>
    </html>
  );
}
