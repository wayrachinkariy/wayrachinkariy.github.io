import "../globals.css";
import { NextIntlClientProvider } from "next-intl";
import {
  getMessages,
  setRequestLocale,
} from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import type { Metadata } from "next";

const siteUrl = "https://wayrachinkariy.github.io";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "WAYRA CHINKARIY | Portafolio",
    template: "%s | Wayra Chinkariy",
  },
  description: "Conheça meus livros, projetos literários, palestras e trabalhos educacionais.",

  openGraph: {
    type: "website",
    siteName: "Mi Portafolio",
    title: "WAYRA CHINKARIY | Portafolio",
    description:
      "Livros, literatura, educação e palestras.",
    images: [
      {
        url: "/media/og/default.jpg",
        width: 1200,
        height: 630,
        alt: "Portafolio de Wayra Chinkariy",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    images: ["/media/og/default.jpg"],
  },
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as never)) {
    notFound();
  }

  setRequestLocale(locale);

  const messages = await getMessages();

  return (
    <html lang={locale}>
      <body>
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}