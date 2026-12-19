
import { talks } from "@/data/talks";
import { notFound } from "next/navigation";
import { Link } from "@/i18n/navigation";
import NextImage from "next/image";
import { mediaPath } from "@/lib/paths";
import { setRequestLocale } from "next-intl/server";

export function generateStaticParams() {
  return talks.map((t) => ({ slug: t.slug }));
}

export default async function TalkDetail({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;

  setRequestLocale(locale);

  const t = talks.find((x) => x.slug === slug);

  if (!t) notFound();

  return (
    <main className="container py-12">
      <Link href="/palestras" className="text-emerald-800 text-sm">
        ← Todas as palestras
      </Link>

      <p className="eyebrow mt-10">{t.audience}</p>

      <h1 className="display !text-5xl mt-3 max-w-4xl">
        {t.title}
      </h1>

      <p className="mt-6 max-w-3xl text-xl leading-9 text-stone-600">
        {t.description}
      </p>

      <div className="mt-10 grid sm:grid-cols-2 gap-4">
        <div className="card p-6">
          <p className="text-xs text-stone-500">Duração</p>
          <p className="mt-2 font-bold text-xl">{t.duration}</p>
        </div>

        <div className="card p-6">
          <p className="text-xs text-stone-500">Formato</p>
          <p className="mt-2 font-bold text-xl">{t.format}</p>
        </div>
      </div>

      <h2 className="mt-12 text-2xl font-bold">
        Conteúdos abordados
      </h2>

      <div className="mt-4 flex flex-wrap gap-2">
        {t.topics.map((x) => (
          <span className="pill" key={x}>
            {x}
          </span>
        ))}
      </div>

      <h2 className="mt-12 text-2xl font-bold">
        Galeria e materiais
      </h2>

      <p className="mt-3 text-stone-600">
        Adicione aqui fotos, vídeos incorporados do YouTube/Vimeo,
        depoimentos e materiais para download.
      </p>

      <div className="mt-5 grid md:grid-cols-2 gap-4">
        <div className="aspect-video rounded-2xl bg-stone-200 flex items-center justify-center text-stone-500">
          Espaço para vídeo
        </div>

        <div className="aspect-video rounded-2xl bg-[#e5ece5] relative overflow-hidden">
          <NextImage
            src={mediaPath(t.photos[0])}
            alt={`Imagem da palestra ${t.title}`}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
            unoptimized
          />
        </div>
      </div>

      <a
        href="mailto:seuemail@exemplo.com?subject=Convite%20para%20palestra"
        className="inline-block mt-10 rounded-full bg-[#174d3b] text-white px-6 py-3"
      >
        Solicitar esta palestra ↗
      </a>
    </main>
  );
}
