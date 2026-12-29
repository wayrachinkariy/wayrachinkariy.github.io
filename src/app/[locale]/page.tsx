import {getTranslations} from "next-intl/server";
import {Link} from "@/i18n/navigation";
import {ArrowUpRight, BookOpen, Mic2, Globe2, Mail, ArrowRight} from "lucide-react";
import {talks} from "@/data/talks";
import {Project} from "@/data/projects";
import {LocaleSwitcher} from "@/components/locale-switcher";
import { setRequestLocale } from "next-intl/server";
import NextImage from "next/image";
import { mediaPath } from "@/lib/paths";
import { Book } from "@/data/books";
import type { Metadata } from "next";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { locale } = await params;

  const t = await getTranslations({
    locale,
    namespace: "Metadata",
  });

  return {
    title: t("title"),
    description: t("description"),

    openGraph: {
      type: "website",
      title: t("title"),

      description: t("description"),
      url: `https://wayrachinkariy.github.io/${locale}`,
      images: [
        {
        url: "/media/og/default.png",
        width: 1200,
        height: 630,
        alt: "Portafolio de Wayra Chinkariy",
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title: t("title"),
      description: t("description"),
      images: ["/media/og/default.png"],
    },
  };
};

export default async function HomePage({
  params,
}: Props) {
  const { locale } = await params;

  setRequestLocale(locale);
  
  const t = await getTranslations();

  const books = t.raw("bookDetails") as Book[];

  return <main>
    <header className="container flex items-center justify-between py-6 border-b border-[#dcded4]">
      <Link href="/" className="leading-none"><span className="studio-mark text-2xl">WAYRA CHINKARIY</span><span className="block sans text-[9px] tracking-[.22em] text-stone-500 mt-1">{t("nav.subtitle")}</span></Link>
      <nav className="hidden lg:flex items-center gap-7 sans text-[11px] uppercase tracking-[.12em] text-stone-600">
        <a href="#sobre">{t("nav.about")}</a><a href="#livros">{t("nav.books")}</a><a href="#palestras">{t("nav.talks")}</a><a href="#projetos">{t("nav.projects")}</a>
      </nav>
      <div className="flex items-center gap-4"><LocaleSwitcher /><a href={`mailto:${t("contact.email")}`} className="sans text-[11px] uppercase tracking-[.12em] border-b border-[#244b38] pb-1">{t("nav.contact")} ↗</a></div>
    </header>

    <section className="container grid lg:grid-cols-[1.12fr_.88fr] gap-12 items-center py-20 md:py-28">
      <div><p className="eyebrow mb-7">{t("hero.kicker")}</p><h1 className="display max-w-4xl">{t("hero.title")}<br/><em className="text-[#244b38]">{t("hero.highlight")}</em></h1>
        <p className="mt-8 max-w-xl text-lg leading-8 text-[#687168]">{t("hero.description")}</p>
        <div className="mt-9 flex flex-wrap gap-5 items-center"><a className="bg-[#244b38] text-[#f5f3ec] px-6 py-3 sans text-xs uppercase tracking-[.12em]" href="#livros">{t("hero.ctaBooks")} <ArrowUpRight className="inline" size={15}/></a><a className="sans text-xs uppercase tracking-[.12em] border-b border-stone-400 pb-2" href="#sobre">{t("hero.ctaAbout")}</a></div>
        <div className="mt-14 flex items-center gap-3 sans text-[10px] uppercase tracking-[.12em] text-stone-500"><Globe2 size={15}/>{t("hero.languages")}</div>
      </div>
      <div className="relative">
        <div className="h-135 aspect-[473/825] bg-[#dfe4d9] relative overflow-hidden flex flex-col justify-between p-8 md:p-10">
          <NextImage
                    src={mediaPath("/media/profile/photo.png")}
                    alt="Profile photo"
                    fill
                    unoptimized
                  />
          {/* <div className="absolute inset-0 opacity-60" style={{backgroundImage:"linear-gradient(135deg, transparent 48%, rgba(36,75,56,.12) 49%, transparent 50%), radial-gradient(ellipse at 70% 25%, #f5f3ec 0%, transparent 45%)",backgroundSize:"42px 42px,100% 100%"}}/>
          <div className="relative flex justify-between items-start"><span className="eyebrow !text-[#244b38]">Independent practice</span><span className="sans text-xs">01 — 04</span></div>
          <div className="relative"><p className="eyebrow !text-[#244b38]">{t("hero.visualLabel")}</p><p className="mt-3 text-5xl md:text-6xl leading-[.9] tracking-[-.06em]">Ideas<br/><em>into</em><br/>impact.</p></div>
          <div className="relative flex justify-between items-end sans text-[10px] uppercase tracking-[.14em]"><span>Literature<br/>Education<br/>Data</span><span>Brazil · Peru<br/>Global perspective</span></div> */}
        </div>
        <div className="absolute -bottom-5 -left-5 bg-[#f5f3ec] border border-[#dcded4] p-5 max-w-[230px]"><p className="eyebrow">{t("about.citationLevel1")}</p><p className="mt-2 text-xl leading-tight">{t("about.citationLevel2")}</p></div>
      </div>
    </section>


    <section id="sobre" className="bg-[#eae8dd] py-20 md:py-24">
      <div className="container grid md:grid-cols-[.65fr_1.35fr] gap-12">
        <div>
          <p className="eyebrow">{t("about.eyebrow")}</p>
          <h2 className="section-title mt-5">{t("about.title")}</h2>
        </div>
        <div>
          <p className="text-2xl md:text-3xl leading-[1.35]">{t("about.body")}</p>
          <p className="mt-7 sans text-sm leading-7 text-[#687168] max-w-2xl">{t("about.detail")}</p>
          <div className="mt-8 flex flex-wrap gap-2">
            {(t.raw("about.skills")).map((skill:string) => (
              <span key={skill} className="pill">{skill}</span>
            ))}
          </div>
        </div>
      </div>
    </section>

    <section id="livros" className="container py-20 md:py-24">
      <div className="flex flex-wrap justify-between gap-5 items-end">
        <div>
          <p className="eyebrow">{t("books.eyebrow")}</p>
          <h2 className="section-title mt-4">{t("books.title")}</h2>
          <p className="mt-4 sans text-sm text-stone-500">{t("books.subtitle")}</p>
        </div>
        <Link href={{pathname: "/livros", query: {genre: t("books.NovelsGenre")}}} className="sans text-xs uppercase tracking-[.12em] text-[#244b38] border-b border-[#244b38] pb-2">{t("common.viewAll")} <ArrowRight className="inline" size={14}/></Link>
      </div>
      
      <div className="mt-10 grid md:grid-cols-3 gap-5">
        {books.filter((book) => book.genre == t("books.NovelsGenre")).slice(0,3).map((book,i)=>
          <Link key={book.slug} href={`/livros/${book.slug}`} className="group">
          <div className="aspect-[4/4.4] bg-[#e8e6dc] flex items-center justify-center p-8 relative overflow-hidden">
            <span className="absolute top-5 left-5 sans text-[10px] tracking-[.15em] text-stone-500 uppercase">0{i+1} / {book.status}</span>
             {book.cover? (
              <div className="w-40 stext-[#f5f3ec] shadow-xl flex flex-col justify-between rotate-[-3deg] group-hover:rotate-0 transition duration-500">
                {/* Fundo desfocado */}
                <NextImage
                  src={mediaPath(book.cover)}
                  alt=""
                  fill
                  className="object-cover scale-240 blur-3xl opacity-30"
                  unoptimized
                />
    
                <div className="absolute inset-0 bg-[#e8eee7]/50" />
    
                {/* Capa */}
                <div className="relative aspect-[1414/2000] h-4/5 shadow-2xl">
                  <NextImage
                    src={mediaPath(book.cover)}
                    alt={`Capa do livro ${book.title}`}
                    fill
                    sizes="(max-width: 768px) 66vw, 33vw"
                    className="object-cover"
                    unoptimized
                  />
                </div>
              </div>
              ) : (
              <div className="w-40 h-56 bg-[#244b38] text-[#f5f3ec] shadow-xl p-5 flex flex-col justify-between rotate-[-3deg] group-hover:rotate-0 transition duration-500">
                  <BookOpen size={18}/>
              
                  <span className="text-2xl leading-[.95]">{book.title}</span>
                  <span className="sans text-[9px] tracking-[.12em]">{book.author}</span>
              </div>
              )}
                  
          </div>
          <div className="relative pt-5 border-b border-[#dcded4] pb-5">
            <p className="eyebrow !text-[.6rem]">{book.category}</p>
            <h3 className="mt-2 text-2xl">{book.title}</h3>
            <p className="mt-2 sans text-xs leading-6 text-stone-500">{book.shortDescription}</p>
          </div>
        </Link>)}
      </div>
      
      <div className="flex flex-wrap justify-between gap-5 items-end">
        <div>
          <h2 className="section-title mt-4">{t("books.title2")}</h2>
          <p className="mt-4 sans text-sm text-stone-500">{t("books.subtitle2")}</p>
        </div>
        <Link href={{pathname: "/livros", query: {category: t("books.ChildrenCategory")}}} className="sans text-xs uppercase tracking-[.12em] text-[#244b38] border-b border-[#244b38] pb-2">{t("common.viewAll")} <ArrowRight className="inline" size={14}/></Link>
      </div>

      <div className="mt-10 grid md:grid-cols-3 gap-5">{books.filter((book) => book.category == t("books.ChildrenCategory")).slice(0,3).map((book,i)=><Link key={book.slug} href={`/livros/${book.slug}`} className="group"><div className="aspect-[4/4.4] bg-[#e8e6dc] flex items-center justify-center p-8 relative overflow-hidden"><span className="absolute top-5 left-5 sans text-[10px] tracking-[.15em] text-stone-500 uppercase">0{i+1} / {book.status}</span><div className="w-40 h-56 bg-[#244b38] text-[#f5f3ec] shadow-xl p-5 flex flex-col justify-between rotate-[-3deg] group-hover:rotate-0 transition duration-500"><BookOpen size={18}/><span className="text-2xl leading-[.95]">{book.title}</span><span className="sans text-[9px] tracking-[.12em]">{book.author}</span></div></div><div className="pt-5 border-b border-[#dcded4] pb-5"><p className="eyebrow !text-[.6rem]">{book.category}</p><h3 className="mt-2 text-2xl">{book.title}</h3><p className="mt-2 sans text-xs leading-6 text-stone-500">{book.shortDescription}</p></div></Link>)}</div>
    </section>

    <section id="palestras" className="bg-[#244b38] text-[#f5f3ec] py-20 md:py-24"><div className="container"><div className="flex flex-wrap items-end justify-between gap-5"><div><p className="eyebrow !text-[#d5a58e]">{t("talks.eyebrow")}</p><h2 className="section-title mt-4">{t("talks.title")}</h2><p className="mt-4 sans text-sm text-white/65">{t("talks.subtitle")}</p></div><Link href="/palestras" className="sans text-xs uppercase tracking-[.12em] text-[#e5c0ad] border-b border-[#e5c0ad] pb-2">{t("common.viewAll")} <ArrowRight className="inline" size={14}/></Link></div>
      <div className="mt-10 grid md:grid-cols-3 gap-0 border-t border-white/25">{talks.slice(0,3).map((talk,i)=><Link key={talk.slug} href={`/palestras/${talk.slug}`} className="py-7 md:px-6 first:pl-0 border-b md:border-b-0 md:border-r border-white/25 last:border-0 hover:bg-white/5 transition"><div className="flex justify-between sans text-[10px] text-white/55"><span>0{i+1} / {talk.audience}</span><Mic2 size={17} className="text-[#e5c0ad]"/></div><h3 className="mt-12 text-2xl leading-tight">{talk.title}</h3><p className="mt-4 sans text-xs leading-6 text-white/65">{talk.summary}</p></Link>)}</div>
    </div></section>

    <section id="projetos" className="container py-20 md:py-24">
      <div className="flex flex-wrap justify-between items-end gap-5">
        <div>
          <p className="eyebrow">{t("projects.eyebrow")}</p>
          <h2 className="section-title mt-4">{t("projects.title")}</h2>
          <p className="mt-4 sans text-sm text-stone-500">{t("projects.subtitle")}</p>
        </div>
        {/* <span className="sans text-[10px] uppercase tracking-[.14em] text-stone-500">Selected case studies</span> */}
      </div>
      <div className="mt-10 grid md:grid-cols-2 gap-5">
        {(t.raw("projectDetails") as Project[]).map((p,i)=>
        <article key={p.slug} className="card p-7 md:p-9">
          <div className="flex justify-between items-center">
            <span className="eyebrow !text-[.6rem]">{p.category}</span>
            <span className="sans text-xs text-stone-400">0{i+1}</span>
          </div>
          <h3 className="mt-5 text-3xl">{p.title}</h3>
          <p className="mt-3 sans text-sm leading-7 text-stone-600">{p.summary}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {p.stack.map((s:string)=>
            <span className="pill" key={s}>{s}</span>)
            }
          </div>
          <p className="mt-8 sans text-[10px] uppercase tracking-[.13em] text-[#244b38]">{p.status}</p>
        </article>)
        }
      </div>
    </section>

    {/* <section id="dados" className="bg-[#eae8dd] py-20"><div className="container grid md:grid-cols-[.8fr_1.2fr] gap-12"><div><p className="eyebrow">{t("data.eyebrow")}</p><h2 className="section-title mt-4">{t("data.title")}</h2><p className="mt-5 sans text-sm leading-7 text-stone-600">{t("data.body")}</p></div><div className="grid grid-cols-2 sm:grid-cols-3 gap-px bg-[#d4d8ce] border border-[#d4d8ce]">{skills.map(skill=><div key={skill} className="bg-[#f5f3ec] p-5"><Database size={16} className="mb-7 text-[#244b38]"/><span className="sans text-sm font-semibold">{skill}</span></div>)}</div></div></section> */}

    <footer id="contato" className="bg-[#172d23] text-[#f5f3ec] py-16"><div className="container flex flex-col md:flex-row justify-between gap-8"><div><p className="eyebrow !text-[#d5a58e]">{t("contact.eyebrow")}</p><h2 className="mt-4 text-4xl md:text-6xl leading-[.95] tracking-[-.05em]">{t("contact.title")}</h2><p className="mt-5 sans text-sm text-white/60">{t("contact.body")}</p></div><a href={`mailto:${t("contact.email")}`} className="self-start border border-white/35 px-6 py-3 sans text-xs uppercase tracking-[.12em] hover:bg-white hover:text-[#172d23] transition"><Mail className="inline mr-2" size={15}/>{t("contact.cta")} ↗</a></div><div className="container mt-16 border-t border-white/20 pt-6 flex justify-between sans text-[10px] uppercase tracking-[.12em] text-white/45"><span>WAYRA CHINKARIY</span><span>© {new Date().getFullYear()} · {t("footer.rights")}</span></div></footer>
  </main>;
}
