import { Book } from "@/data/books";
import { notFound } from "next/navigation";
import { Link } from "@/i18n/navigation";
import NextImage from "next/image";
import {LocaleSwitcher} from "@/components/locale-switcher";
import { mediaPath } from "@/lib/paths";
import { useTranslations } from "next-intl";
import {generateMailTo } from "@/lib/utils";
 
interface Props {
  books: Book[];
  slug: string
}

export default function BooksClient({ books, slug }: Props) {

  const t = useTranslations();

  const book = books.find((item) => item.slug === slug);

  if (!book) {
    notFound();
  }

  const bookInfo: string[][] = [
      [t("booksPage.age"), book.age],
      [t("booksPage.RecommendedAge"), book.RecommendedAge],
      [t("booksPage.genre"), book.genre],
      [t("booksPage.pages"), book.pages? String(book.pages) : "-"],
      [t("booksPage.category"), book.category],
      [t("booksPage.language"), book.language]
  ];

  const links: {
      label: string;
      url: string
  }[] = book.links.map((x) => {
    return x.sendMail? {
      label: x.label,
      url: generateMailTo({
        to: t("contact.email"), 
        toName: t("contact.emailName"), 
        subject: t(`emails.${x.sendMail}.subject`).replace('%bookTitle%', book.title), 
        body: t(`emails.${x.sendMail}.body`).replace('%bookTitle%', book.title)
      })
    } : {
      label: x.label,
      url: x.url ?? ""
    }
  });

  if (book.isbn) {
    bookInfo.push(
      [t("booksPage.year"), String(book.year)],
      [t("booksPage.publisher"), book.publisher ?? ""],
      [t("booksPage.ISBN"), book.isbn]
    )
  } else {
    bookInfo.push(
      [t("booksPage.year"), String(book.year)],
      [t("booksPage.status"), book.status]
    );

    if (!book.publisher)
    links.push(
      {label: t("booksPage.publishThisBook"), url: generateMailTo({to: t("contact.email"), toName: t("contact.emailName"), subject: t("emails.publish.subject"), body: t("emails.publish.body").replace('%bookTitle%', book.title)})}
    );
};

  return (
  <main>
    <header className="container flex items-center justify-between py-6 border-b border-[#dcded4]">
      <Link href="/" className="leading-none"><span className="studio-mark text-2xl">WAYRA CHINKARIY</span><span className="block sans text-[9px] tracking-[.22em] text-stone-500 mt-1">{t("nav.subtitle")}</span></Link>
      <nav className="hidden lg:flex items-center gap-7 sans text-[11px] uppercase tracking-[.12em] text-stone-600">
        <Link href="/">{t("common.Homepage")}</Link>
        <Link href={{pathname: '/', hash: 'sobre'}}>{t("nav.about")}</Link>
        <Link href={{pathname: '/', hash: 'livros'}}>{t("nav.books")}</Link>
        <Link href={{pathname: '/', hash: 'palestras'}}>{t("nav.talks")}</Link>
        <Link href={{pathname: '/', hash: 'projetos'}}>{t("nav.projects")}</Link>
      </nav>
      <div className="flex items-center gap-4"><LocaleSwitcher /><a href="mailto:wayrachinkariy@gmail.com" className="sans text-[11px] uppercase tracking-[.12em] border-b border-[#244b38] pb-1">{t("nav.contact")} ↗</a></div>
    </header>

    <section className="container py-12">
      <Link href="/livros" className="text-emerald-800 text-sm">← {t("booksPage.goBack")}</Link>
      <div className="grid md:grid-cols-[.7fr_1.3fr] gap-12 mt-12 items-start">

        {/* CAPA */}
        <div className="rounded-2xl bg-[#e8eee7] h-[560px] max-h-[80vh]
                        relative flex items-center justify-center
                        overflow-hidden p-10">

          {book.cover ? (
            <>
              {/* Fundo desfocado */}
              <NextImage
                src={mediaPath(book.cover)}
                alt=""
                fill
                className="object-cover scale-125 blur-2xl opacity-40"
                unoptimized
              />

              <div className="absolute inset-0 bg-[#e8eee7]/50" />

              {/* Capa: mantém proporção original */}
              <div className="relative z-10 w-full h-full flex items-center justify-center">
                <NextImage
                  src={mediaPath(book.cover)}
                  alt={`Capa do livro ${book.title}`}
                  width={600}
                  height={900}
                  sizes="(max-width: 768px) 80vw, 40vw"
                  className="max-w-full max-h-full w-auto h-auto object-contain shadow-2xl"
                  unoptimized
                />
              </div>
            </>
          ) : (
              <div className="aspect-[3/4] h-4/5 bg-[#174d3b] text-white p-4 flex flex-col justify-between text-center shadow-xl">
                <span>✳</span>
                <b className="text-3xl">{book.title}</b>
                <small>{book.author}</small>
              </div>
          )}

        </div>

        {/* INFORMAÇÕES */}
        <div>
          <p className="eyebrow">{book.category}</p>
          <h1 className="display !text-5xl mt-3">{book.title}</h1>
          <p className="mt-6 text-lg text-stone-600 leading-8">{book.description}</p>
          <div className="mt-8 grid grid-cols-2 gap-4">{bookInfo.filter((item) => item[1]).map(
            ([k,v])=>
            <div key={k} className="border-b border-stone-200 pb-3">
              <p className="text-xs text-stone-500">{k}</p>
              <p className="mt-1 font-semibold">{v}</p>
            </div>)
          }</div>
          <p className="mt-6 text-sm font-bold">{t("booksPage.topic")}</p>
          
          <div className="mt-2 flex flex-wrap gap-2">
            {book.themes.map(x=>
              <Link
                key={x}
                href={{
                  pathname: "/livros",
                  query: {
                    topic: x,
                  },
                }}
                className="pill hover:bg-[#dce8df] transition-colors"
              >{x}</Link>
            )}
            </div>
            <h2 className="mt-9 text-xl font-bold">{t("booksPage.links")}</h2>
            <div className="mt-3 flex flex-wrap gap-3">
              {links.map(l=><a key={l.label} href={l.url} target="_blank" rel="noreferrer" className="rounded-full bg-[#174d3b] text-white px-5 py-3 text-sm">{l.label} ↗</a>)}
            </div>
          </div>
        </div>
    </section>
    </main>
  );
}
