import { getTranslations, getMessages, setRequestLocale } from "next-intl/server";
import BookDetailsClient from "./BookDetailsClient";
import { Book } from "@/data/books";
import pt from "../../../../../messages/pt.json";
import es from "../../../../../messages/es.json";
import en from "../../../../../messages/en.json";
import qu from "../../../../../messages/qu.json";
import type { Metadata } from "next";

const messages = { pt, es, en, qu };

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

export function generateStaticParams({
  params,
}: {
  params: { locale: string };
}) {
  const localeMessages = messages[params.locale as keyof typeof messages];

  return localeMessages.bookDetails.map((book: Book) => ({
    slug: book.slug,
  }));
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { locale, slug  } = await params;

  const t = await getTranslations({
    locale,
    namespace: "Metadata",
  });

  const messages = await getMessages({ locale });

  const books: Array<Book> = messages.bookDetails;
  
  const book = books.find((b) => b.slug === slug);

  const title = book?.title;

  const description = book?.shortDescription;

  return {
    title: title ?? t("bookDetail"),
    description: book?.shortDescription ?? t("bookDetailDescription"),

    openGraph: {
      type: "book",
      title: title + " | WAYRA CHINKARIY",
      description: description ?? "",
      url: `https://wayrachinkariy.github.io/${locale}/livros/${slug}`,
      images: [
        {
          url: book?.cover.replace("01.png", "og.jpg") ?? "",
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title: title + " | WAYRA CHINKARIY",
      description: description ?? "",
      images: [book?.cover ?? ""],
    },
  };
};


export default async function BookDetail({
  params,
}: Props) {
  const { locale, slug } = await params;

  setRequestLocale(locale);

  const t = await getTranslations();

  return (
    <BookDetailsClient
      books={t.raw("bookDetails")}
      slug={slug}
    />
  );
}