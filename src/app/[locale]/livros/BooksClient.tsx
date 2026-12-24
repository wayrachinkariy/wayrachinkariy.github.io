"use client";

import { useMemo, useState } from "react";
import { Book } from "@/data/books";
import { Link } from "@/i18n/navigation";
import NextImage from "next/image";
import { mediaPath } from "@/lib/paths";

type FilterConfig = {
  label: string;
  value: string;
  setter: (value: string) => void;
  options: string[];
};

interface Props {
  books: Book[];
  t: Record<string, any>;
}

export default function BooksClient({ books, t }: Props) {

  const [age, setAge] = useState(t.common.AllFilter);
  const [genre, setGenre] = useState(t.common.AllFilter);
  const [theme, setTheme] = useState(t.common.AllFilter);

  const ages = [
    t.common.AllFilter,
    ...Array.from(new Set(books.map((b) => b.age))),
  ];

  const genres = [
    t.common.AllFilter,
    ...Array.from(new Set(books.map((b) => b.genre))),
  ];

  const themes = [
    t.common.AllFilter,
    ...Array.from(new Set(books.flatMap((b) => b.themes))),
  ];

  const filtered = useMemo(
    () =>
      books.filter(
        (b) =>
          (age === t.common.AllFilter || b.age === age) &&
          (genre === t.common.AllFilter || b.genre === genre) &&
          (theme === t.common.AllFilter || b.themes.includes(theme))
      ),
    [age, genre, theme]
  );

  const filters: FilterConfig[] = [
    {
      label: t.booksPage.age,
      value: age,
      setter: setAge,
      options: ages,
    },
    {
      label: t.booksPage.genre,
      value: genre,
      setter: setGenre,
      options: genres,
    },
    {
      label: t.booksPage.topic,
      value: theme,
      setter: setTheme,
      options: themes,
    },
  ];

  return (
    <main className="container py-12">
      <Link href="/" className="text-emerald-800 text-sm">
        ← {t.common.Homepage}
      </Link>

      <p className="eyebrow mt-10">{t.booksPage.eyebrow}</p>

      <h1 className="section-title mt-3">{t.booksPage.title}</h1>

      <p className="mt-3 text-stone-600">
        {t.booksPage.subtitle}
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
    </main>
  );
}