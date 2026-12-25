import { getTranslations, setRequestLocale } from "next-intl/server";
import BooksClient from "./BooksClient";
import { Book } from "@/data/books";
import { Suspense } from "react";

export default async function BooksPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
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