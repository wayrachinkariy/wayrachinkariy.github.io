import { Book } from "@/data/books";
import { notFound } from "next/navigation";
import { Link } from "@/i18n/navigation";
import NextImage from "next/image";
import {LocaleSwitcher} from "@/components/locale-switcher";
import { mediaPath } from "@/lib/paths";
import { useTranslations } from "next-intl";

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
      <div className="grid md:grid-cols-[.7fr_1.3fr] gap-12 mt-12">
        <div className="rounded-2xl bg-[#e8eee7] aspect-[3/4] 
                        relative flex items-center justify-center overflow-hidden">

          {book.cover ? (
            <>
              {/* Fundo desfocado */}
              <NextImage
                src={mediaPath(book.cover)}
                alt=""
                fill
                className="object-cover scale-125 blur-2xl opacity-70"
                unoptimized
              />

              <div className="absolute inset-0 bg-[#e8eee7]/50" />

              {/* Capa */}
              <div className="relative w-2/3 h-4/5 shadow-2xl">
                <NextImage
                  src={mediaPath(book.cover)}
                  alt={`Capa do livro ${book.title}`}
                  fill
                  sizes="(max-width: 768px) 66vw, 33vw"
                  className="object-cover"
                  unoptimized
                />
              </div>
            </>
          ) : (
            /* Capa alternativa sem imagem */
            <div className="relative z-10 w-2/3 h-4/5 bg-[#174d3b] text-white shadow-2xl p-6 flex flex-col justify-between text-center">
              <span>✳</span>
              <strong className="text-3xl">{book.title}</strong>
              <span>{book.author}</span>
            </div>
          )}

        </div>
        <div>
          <p className="eyebrow">{book.genre}</p>
          <h1 className="display !text-5xl mt-3">{book.title}</h1>
          <p className="mt-6 text-lg text-stone-600 leading-8">{book.description}</p>
          <div className="mt-8 grid grid-cols-2 gap-4">{[
            [t("booksPage.age"), book.age],
            [t("booksPage.RecommendedAge"), book.RecommendedAge],
            [t("booksPage.year"), String(book.year)],
            [t("booksPage.pages"), String(book.pages)],
            [t("booksPage.language"), book.language],
            [t("booksPage.publisher"), book.publisher],
            // [t("booksPage.ISBN"), book.isbn]
          ].map(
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
              {book.buyLinks.map(l=><a key={l.label} href={l.url} target="_blank" rel="noreferrer" className="rounded-full bg-[#174d3b] text-white px-5 py-3 text-sm">{l.label} ↗</a>)}
            </div>
          </div>
        </div>
    </section>
    </main>
  );
}
