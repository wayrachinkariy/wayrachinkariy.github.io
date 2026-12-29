import { getTranslations, setRequestLocale } from "next-intl/server";
import BooksClient from "./BooksClient";
import { Book } from "@/data/books";
import { Suspense } from "react";
import type { Metadata } from "next";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { locale } = await params;

  const t = await getTranslations({
    locale,
    namespace: "Metadata",
  });

  return {
    title: t("books"),
    description: t("booksDescription"),
  };
};

export default async function BooksPage({
  params,
}: Props) {
  const { locale } = await params;

  setRequestLocale(locale);

  const t = await getTranslations();

  return (
  <Suspense fallback={<div>Carregando livros...</div>}>
    <BooksClient
      books={t.raw("bookDetails") as Book[]}
    />
  </Suspense>
);
}