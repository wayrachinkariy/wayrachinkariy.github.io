"use client";

import { useMemo, useState, useEffect } from "react";
import { Book } from "@/data/books";
import { Link } from "@/i18n/navigation";
import NextImage from "next/image";
import {LocaleSwitcher} from "@/components/locale-switcher";
import { mediaPath } from "@/lib/paths";
import { useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";

type FilterConfig = {
  label: string;
  value: string;
  setter: (value: string) => void;
  options: string[];
};

interface Props {
  books: Book[];
}

export default function BooksClient({ books }: Props) {

  const t = useTranslations();
  const searchParams = useSearchParams();

  const [age, setAge] = useState(t("common.AllFilter"));
  const [genre, setGenre] = useState(t("common.AllFilter"));
  const [theme, setTheme] = useState(t("common.AllFilter"));

  useEffect(() => {
    setGenre(searchParams.get("genre") || t("common.AllFilter"));
    setTheme(searchParams.get("topic") || t("common.AllFilter"));
    setAge(searchParams.get("age") || t("common.AllFilter"));
  }, [searchParams]);

  const ages = [
    t("common.AllFilter"),
    ...Array.from(new Set(books.map((b) => b.age))),
  ];

  const genres = [
    t("common.AllFilter"),
    ...Array.from(new Set(books.map((b) => b.genre))),
  ];

  const themes = [
    t("common.AllFilter"),
    ...Array.from(new Set(books.flatMap((b) => b.themes))),
  ];

  const filtered = useMemo(
    () =>
      books.filter(
        (b) =>
          (age === t("common.AllFilter") || b.age === age) &&
          (genre === t("common.AllFilter") || b.genre === genre) &&
          (theme === t("common.AllFilter") || b.themes.includes(theme))
      ),
    [age, genre, theme]
  );

  const filters: FilterConfig[] = [
    {
      label: t("booksPage.age"),
      value: age,
      setter: setAge,
      options: ages,
    },
    {
      label: t("booksPage.genre"),
      value: genre,
      setter: setGenre,
      options: genres,
    },
    {
      label: t("booksPage.topic"),
      value: theme,
      setter: setTheme,
      options: themes,
    },
  ];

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

        <p className="eyebrow mt-0">{t("booksPage.eyebrow")}</p>

        <h1 className="section-title mt-3">{t("booksPage.title")}</h1>

        <p className="mt-3 text-stone-600">
          {t("booksPage.subtitle")}
        </p>

        <div className="mt-8 grid sm:grid-cols-3 gap-3">
          {filters.map(({ label, value, setter, options }) => (
            <label
              key={label}
              className="text-sm font-semibold"
            >
              {label}

              <select
                value={value}
                onChange={(e) => setter(e.target.value)}
                className="mt-2 block w-full rounded-xl border border-stone-300 bg-white p-3 font-normal"
              >
                {options.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>
          ))}
        </div>

        <p className="mt-6 text-sm text-stone-500">
          {filtered.length} obra(s)
        </p>

        <div className="mt-4 grid md:grid-cols-3 gap-5">
          {filtered.map((b) => (
            <Link
              key={b.slug}
              href={`/livros/${b.slug}`}
              className="card"
            >
              <div className="relative h-80 bg-[#e8eee7] flex items-center justify-center">
                {b.cover ? (
                  <>
                    {/* Fundo desfocado */}
                    <NextImage
                      src={mediaPath(b.cover)}
                      alt=""
                      fill
                      className="object-cover scale-125 blur-2xl opacity-70"
                      unoptimized
                    />
        
                    <div className="absolute inset-0 bg-[#e8eee7]/50" />
        
                    {/* Capa */}
                    <div className="relative aspect-[1414/2000] h-4/5 shadow-2xl">
                      <NextImage
                        src={mediaPath(b.cover)}
                        alt={`Capa do livro ${b.title}`}
                        fill
                        sizes="(max-width: 768px) 66vw, 33vw"
                        className="object-cover"
                        unoptimized
                      />
                    </div>
                  </>
                ) : (
                  /* Capa alternativa sem imagem */
                  <div className="aspect-[3/4] h-4/5 bg-[#174d3b] text-white p-4 flex flex-col justify-between shadow-xl">
                    <span>✳</span>
                    <b className="text-xl">{b.title}</b>
                    <small>{b.author}</small>
                  </div>
                )}
              
                
              </div>

              <div className="p-5">
                <p className="text-xs text-emerald-800">
                  {b.genre} · {b.age}
                </p>

                <h2 className="mt-2 text-xl font-bold">
                  {b.title}
                </h2>

                <p className="mt-2 text-sm text-stone-600">
                  {b.shortDescription}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {b.themes.map((x) => (
                    <span key={x} className="pill">
                      {x}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}