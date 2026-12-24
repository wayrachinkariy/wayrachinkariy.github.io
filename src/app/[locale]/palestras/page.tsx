import {talks} from "@/data/talks";
import {Link} from "@/i18n/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import {LocaleSwitcher} from "@/components/locale-switcher";

export default async function TalksPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  setRequestLocale(locale);

  const t = await getTranslations();
  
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
      <Link href="/" className="text-emerald-800 text-sm">← {t("common.Homepage")}</Link>
      <p className="eyebrow mt-10">{t("talksPage.eyebrow")}</p>
      <h1 className="section-title mt-3">{t("talksPage.title")}</h1>
      <p className="mt-3 text-stone-600">{t("talksPage.subtitle")}</p>
      <div className="mt-10 grid md:grid-cols-2 gap-5">{talks.map(talk=>
        <Link key={talk.slug} href={`/palestras/${talk.slug}`} className="card p-7">
          <p className="text-xs text-emerald-800 font-bold">{talk.audience}</p>
          <h2 className="mt-3 text-2xl font-bold">{talk.title}</h2>
          <p className="mt-3 leading-7 text-stone-600">{talk.summary}</p>
          <div className="mt-5 flex flex-wrap gap-2">{talk.topics.map(x=>
            <span className="pill" key={x}>{x}</span>)}
          </div>
          <p className="mt-7 font-semibold text-emerald-800">{t("talksPage.seeTalk")} →</p>
        </Link>)}
      </div>
    </section>
  </main>)
}
