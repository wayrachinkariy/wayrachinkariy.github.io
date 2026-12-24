
import { talks } from "@/data/talks";
import { notFound } from "next/navigation";
import { Link } from "@/i18n/navigation";
import NextImage from "next/image";
import { mediaPath } from "@/lib/paths";
import { getTranslations, setRequestLocale } from "next-intl/server";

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

  const t = await getTranslations();

  const talk = talks.find((x) => x.slug === slug);

  if (!talk) notFound();

  return (
    <main className="container py-12">
      <Link href="/palestras" className="text-emerald-800 text-sm">
        ← {t("talksPage.goBack")}
      </Link>

      <p className="eyebrow mt-10">{talk.audience}</p>

      <h1 className="display !text-5xl mt-3 max-w-4xl">
        {talk.title}
      </h1>

      <p className="mt-6 max-w-3xl text-xl leading-9 text-stone-600">
        {talk.description}
      </p>

      <div className="mt-10 grid sm:grid-cols-2 gap-4">
        <div className="card p-6">
          <p className="text-xs text-stone-500">{t("talksPage.duration")}</p>
          <p className="mt-2 font-bold text-xl">{talk.duration}</p>
        </div>

        <div className="card p-6">
          <p className="text-xs text-stone-500">{t("talksPage.format")}</p>
          <p className="mt-2 font-bold text-xl">{talk.format}</p>
        </div>
      </div>

      <h2 className="mt-12 text-2xl font-bold">
        {t("talksPage.content")}
      </h2>

      <div className="mt-4 flex flex-wrap gap-2">
        {talk.topics.map((x) => (
          <span className="pill" key={x}>
            {x}
          </span>
        ))}
      </div>

      <h2 className="mt-12 text-2xl font-bold">
        {t("talksPage.gallery")}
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
            src={mediaPath(talk.photos[0])}
            alt={`Imagem da palestra ${talk.title}`}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
            unoptimized
          />
        </div>
      </div>

      <a
        href="mailto:wayrachinkariy@gmail.com?subject=Convite%20para%20palestra"
        className="inline-block mt-10 rounded-full bg-[#174d3b] text-white px-6 py-3"
      >
        {t("talksPage.getTalk")} ↗
      </a>
    </main>
  );
}
