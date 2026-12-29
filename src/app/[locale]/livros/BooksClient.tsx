
"use client";

import { useMemo, useState, useEffect } from "react";
import { Book } from "@/data/books";
import { Link, useRouter } from "@/i18n/navigation";
import NextImage from "next/image";
import { LocaleSwitcher } from "@/components/locale-switcher";
import { mediaPath } from "@/lib/paths";
import { useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";

type FilterConfig = {
  label: string;
  value: string;
  setter: (value: string) => void;
  param: "age" | "genre" | "category" | "topic";
  options: string[];
};

interface Props {
  books: Book[];
}

export default function BooksClient({ books }: Props) {
  const t = useTranslations();
  const router = useRouter();
  const searchParams = useSearchParams();

  const allFilter = t("common.AllFilter");

  const [age, setAge] = useState(
    searchParams.get("age") || allFilter
  );

  const [genre, setGenre] = useState(
    searchParams.get("genre") || allFilter
  );

  const [category, setCategory] = useState(
    searchParams.get("category") || allFilter
  );

  const [theme, setTheme] = useState(
    searchParams.get("topic") || allFilter
  );

  // Sincroniza os filtros quando a URL muda,
  // inclusive ao utilizar voltar/avançar do navegador.
  useEffect(() => {
    setAge(searchParams.get("age") || allFilter);
    setGenre(searchParams.get("genre") || allFilter);
    setCategory(searchParams.get("category") || allFilter);
    setTheme(searchParams.get("topic") || allFilter);
  }, [searchParams, allFilter]);

  // Atualiza a URL preservando os demais filtros.
  function updateFilter(
    param: "age" | "genre" | "category" | "topic",
    value: string
  ) {
    const params = new URLSearchParams(searchParams.toString());

    if (value === allFilter) {
      params.delete(param);
    } else {
      params.set(param, value);
    }

    const query = {
      age: params.get("age") || allFilter,
      genre: params.get("genre") || allFilter,
      category: params.get("category") || allFilter,
      topic: params.get("topic") || allFilter,
    };

    router.replace(
      {
        pathname: "/livros",
        query,
      },
      { scroll: false }
    );
  }

  const ages = [
    allFilter,
    ...Array.from(new Set(books.map((b) => b.age))),
  ];

  const genres = [
    allFilter,
    ...Array.from(new Set(books.map((b) => b.genre))).sort(),
  ];

  const categories = [
    allFilter,
    ...Array.from(new Set(books.map((b) => b.category))).sort(),
  ];

  const themes = [
    allFilter,
    ...Array.from(new Set(books.flatMap((b) => b.themes))).sort(),
  ];

  const filtered = useMemo(
    () =>
      books.filter(
        (b) =>
          (age === allFilter || b.age === age) &&
          (genre === allFilter || b.genre === genre) &&
          (category === allFilter || b.category === category) &&
          (theme === allFilter || b.themes.includes(theme))
      ),
    [books, age, genre, category, theme, allFilter]
  );

  const filters: FilterConfig[] = [
    {
      label: t("booksPage.age"),
      value: age,
      setter: setAge,
      param: "age",
      options: ages,
    },
    {
      label: t("booksPage.genre"),
      value: genre,
      setter: setGenre,
      param: "genre",
      options: genres,
    },
    {
      label: t("booksPage.category"),
      value: category,
      setter: setCategory,
      param: "category",
      options: categories,
    },
    {
      label: t("booksPage.topic"),
      value: theme,
      setter: setTheme,
      param: "topic",
      options: themes,
    },
  ];

  return (
    <main>
      <header className="container flex items-center justify-between py-6 border-b border-[#dcded4]">
        <Link href="/" className="leading-none">
          <span className="studio-mark text-2xl">
            WAYRA CHINKARIY
          </span>
          <span className="block sans text-[9px] tracking-[.22em] text-stone-500 mt-1">
            {t("nav.subtitle")}
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-7 sans text-[11px] uppercase tracking-[.12em] text-stone-600">
          <Link href="/">{t("common.Homepage")}</Link>
          <Link href={{ pathname: "/", hash: "sobre" }}>
            {t("nav.about")}
          </Link>
          <Link href={{ pathname: "/", hash: "livros" }}>
            {t("nav.books")}
          </Link>
          <Link href={{ pathname: "/", hash: "palestras" }}>
            {t("nav.talks")}
          </Link>
          <Link href={{ pathname: "/", hash: "projetos" }}>
            {t("nav.projects")}
          </Link>
        </nav>

        <div className="flex items-center gap-4">
          <LocaleSwitcher />
          <a
            href="mailto:wayrachinkariy@gmail.com"
            className="sans text-[11px] uppercase tracking-[.12em] border-b border-[#244b38] pb-1"
          >
            {t("nav.contact")} ↗
          </a>
        </div>
      </header>

      <section className="container py-12">
        <p className="eyebrow mt-0">
          {t("booksPage.eyebrow")}
        </p>

        <h1 className="section-title mt-3">
          {t("booksPage.title")}
        </h1>

        <p className="mt-3 text-stone-600">
          {t("booksPage.subtitle")}
        </p>

        {/* Filtros */}
        <div className="mt-8 grid sm:grid-cols-4 gap-3">
          {filters.map(
            ({ label, value, setter, param, options }) => (
              <label key={param} className="text-sm font-semibold">
                {label}

                <select
                  value={value}
                  onChange={(e) => {
                    const newValue = e.target.value;
                    setter(newValue);
                    updateFilter(param, newValue);
                  }}
                  className="mt-2 block w-full rounded-xl border border-stone-300 bg-white p-3 font-normal"
                >
                  {options.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>
            )
          )}
        </div>

        {/* Resultado e limpeza dos filtros */}
        <div className="mt-6 flex items-center justify-between flex-wrap gap-3">
          <p className="text-sm text-stone-500">
            {filtered.length} {t("booksPage.itemLabel")}
          </p>

          {(age !== allFilter ||
            genre !== allFilter ||
            category !== allFilter ||
            theme !== allFilter) && (
            <button
              type="button"
              onClick={() => {
                setAge(allFilter);
                setGenre(allFilter);
                setCategory(allFilter);
                setTheme(allFilter);

                router.replace(
                  { pathname: "/livros" },
                  { scroll: false }
                );
              }}
              className="text-sm text-emerald-800 underline"
            >
              Limpar filtros
            </button>
          )}
        </div>

        {/* Livros */}
        <div className="mt-4 grid md:grid-cols-3 gap-5">
          {filtered.map((b) => (
            <article key={b.slug} className="card">
              <Link href={`/livros/${b.slug}`}>
                <div className="relative h-80 bg-[#e8eee7] flex items-center justify-center overflow-visible z-10">
                  <div className="relative h-full w-full flex items-center justify-center">
                    {b.cover ? (
                      <>
                        <NextImage
                          src={mediaPath(b.cover)}
                          alt=""
                          fill
                          className="object-cover scale-125 blur-2xl opacity-70"
                          unoptimized
                        />

                        <div className="absolute inset-0 bg-[#e8eee7]/50" />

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
                      <div className="aspect-[1414/2000] h-4/5 bg-[#174d3b] text-white p-4 flex flex-col justify-between text-center shadow-2xl">
                        <span>✳</span>
                        <b className="text-xl">{b.title}</b>
                        <small>{b.author}</small>
                      </div>
                    )}
                  </div>
                </div>
              </Link>

              <div className="relative p-5 pt-7">
                <p className="text-xs text-emerald-800">
                  {b.category} · {b.age} · {b.status}
                </p>

                <Link href={`/livros/${b.slug}`}>
                  <h2 className="mt-2 text-xl font-bold">
                    {b.title}
                  </h2>
                </Link>

                <p className="mt-2 text-sm text-stone-600">
                  {b.shortDescription}
                </p>

                {/* Tags clicáveis */}
                <div className="mt-4 flex flex-wrap gap-2">
                  {b.themes.map((x) => (
                    <Link
                      key={x}
                      href={{
                        pathname: "/livros",
                        query: {
                          age: age !== allFilter ? age : undefined,
                          genre: genre !== allFilter ? genre : undefined,
                          topic: x,
                        },
                      }}
                      className="pill hover:bg-[#dce8df] transition-colors"
                    >
                      {x}
                    </Link>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="mt-12 text-center text-stone-500">
            {t("booksPage.notFind")}
          </p>
        )}
      </section>
    </main>
  );
}
