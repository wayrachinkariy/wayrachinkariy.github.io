import { getTranslations, getMessages, setRequestLocale } from "next-intl/server";
import BooksClient from "./BooksClient";

export default async function BooksPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  setRequestLocale(locale);

  const t = await getTranslations();
  const messages = await getMessages();

  return (
    <BooksClient
      books={t.raw("bookDetails")}
      t={messages}
    />
  );
}