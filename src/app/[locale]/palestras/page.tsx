import {talks} from "@/data/talks";
import {Link} from "@/i18n/navigation";
import { setRequestLocale } from "next-intl/server";

export default async function TalksPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  setRequestLocale(locale);
  
  return <main className="container py-12"><Link href="/" className="text-emerald-800 text-sm">← Início</Link><p className="eyebrow mt-10">Encontros & formação</p><h1 className="section-title mt-3">Palestras e oficinas</h1><p className="mt-3 text-stone-600">Conteúdos para escolas, educadores, famílias e organizações.</p><div className="mt-10 grid md:grid-cols-2 gap-5">{talks.map(t=><Link key={t.slug} href={`/palestras/${t.slug}`} className="card p-7"><p className="text-xs text-emerald-800 font-bold">{t.audience}</p><h2 className="mt-3 text-2xl font-bold">{t.title}</h2><p className="mt-3 leading-7 text-stone-600">{t.summary}</p><div className="mt-5 flex flex-wrap gap-2">{t.topics.map(x=><span className="pill" key={x}>{x}</span>)}</div><p className="mt-7 font-semibold text-emerald-800">Conhecer palestra →</p></Link>)}</div></main>
}
