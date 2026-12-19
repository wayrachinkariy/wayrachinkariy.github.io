import { getTranslations, setRequestLocale } from "next-intl/server";
import BookDetailsClient from "./BookDetailsClient";
import { books } from "@/data/books";

export function generateStaticParams() {  

  return books.map((book) => ({
    slug: book.slug,
  }));
}

export default async function BookDetail({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;

  setRequestLocale(locale);

  const t = await getTranslations();

  return (
    <BookDetailsClient
      books={t.raw("bookDetails")}
      translations={t.raw("books")}
      slug={slug}
    />
  );
}