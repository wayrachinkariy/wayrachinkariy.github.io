import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import BookDetailsClient from "./BookDetailsClient";
import { Book } from "@/data/books";
import pt from "../../../../../messages/pt.json";
import es from "../../../../../messages/es.json";
import en from "../../../../../messages/en.json";
import qu from "../../../../../messages/qu.json";

const messages = { pt, es, en, qu };

export function generateStaticParams({
  params,
}: {
  params: { locale: string };
}) {
  const localeMessages = messages[params.locale as keyof typeof messages];

  console.log(localeMessages.bookDetails.map((book: Book) => ({
    slug: book.slug,
  })));

  return localeMessages.bookDetails.map((book: Book) => ({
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
  const messages = await getMessages();

  return (
    <BookDetailsClient
      books={t.raw("bookDetails")}
      t={messages}
      slug={slug}
    />
  );
}