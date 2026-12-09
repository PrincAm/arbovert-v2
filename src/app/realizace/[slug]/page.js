import Image from "next/image";
import NextLink from "next/link";
import { ArticleLayout } from "../../../components/Article";
import { ArrowLink, IconPin, JsonLd, PageHero } from "../../../components/ui";
import { serviceContent } from "../../../data/arbo";
import { realizations } from "../../../data/realizations";
import { ORGANIZATION_ID, breadcrumbJsonLd } from "../../../data/schema";

export const dynamicParams = false;

export function generateStaticParams() {
  return realizations.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const realization = realizations.find((r) => r.slug === slug);

  return {
    title: `${realization.title} | Arbovert`,
    description: realization.excerpt,
    alternates: {
      canonical: `/realizace/${slug}`,
    },
    openGraph: {
      title: realization.title,
      description: realization.excerpt,
      images: [
        {
          url: `https://arbovert.cz${realization.imageSrc}`,
          width: 800,
          height: 600,
          alt: realization.title,
        },
      ],
    },
  };
}

export default async function RealizaceDetailPage({ params }) {
  const { slug } = await params;
  const realization = realizations.find((r) => r.slug === slug);

  const path = `/realizace/${slug}`;
  const trail = [
    { name: "Realizace", path: "/realizace" },
    { name: realization.title, path },
  ];
  const date = new Date(realization.date).toLocaleDateString("cs-CZ", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  const services = (realization.services ?? []).filter((serviceSlug) => serviceContent[serviceSlug]);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `https://arbovert.cz${path}#article`,
    headline: realization.title,
    description: realization.excerpt,
    datePublished: realization.date,
    image: [`https://arbovert.cz${realization.imageSrc}`],
    author: { "@id": ORGANIZATION_ID },
    publisher: { "@id": ORGANIZATION_ID },
    mainEntityOfPage: `https://arbovert.cz${path}`,
  };

  return (
    <>
      <JsonLd data={articleJsonLd} />
      <JsonLd data={breadcrumbJsonLd(trail)} />

      <PageHero trail={trail} title={realization.title} cta={false}>
        <p className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-white/80">
          <span className="flex items-center gap-1.5">
            <IconPin className="h-4 w-4 text-brand-lime" />
            {realization.location}
          </span>
          <time dateTime={realization.date}>{date}</time>
        </p>
      </PageHero>

      <ArticleLayout>
        <div className="relative aspect-[3/2] w-full overflow-hidden rounded-3xl bg-stone-100">
          <Image
            src={realization.imageSrc}
            alt={realization.title}
            fill
            priority
            fetchPriority="high"
            sizes="(max-width: 1024px) 100vw, 700px"
            className="object-cover"
          />
        </div>

        <div
          className="mt-8 space-y-4 text-[17px] leading-relaxed text-stone-700"
          dangerouslySetInnerHTML={{ __html: realization.content }}
        />

        {realization.gallery?.length > 1 && (
          <div className="mt-10">
            <h2 className="text-2xl font-extrabold text-forest-900">Fotogalerie</h2>
            <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-3">
              {realization.gallery.map((image, index) => (
                <div key={image} className="relative aspect-square overflow-hidden rounded-2xl bg-stone-100">
                  <Image
                    src={image}
                    alt={`${realization.title} - foto ${index + 1}`}
                    fill
                    sizes="(max-width: 768px) 50vw, 230px"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {services.length > 0 && (
          <div className="mt-10 rounded-2xl border border-stone-200 bg-white p-6">
            <h2 className="text-lg font-extrabold text-forest-900">Související služby</h2>
            <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
              {services.map((serviceSlug) => (
                <NextLink
                  key={serviceSlug}
                  href={`/sluzby/${serviceSlug}`}
                  className="font-bold text-emerald-700 underline underline-offset-4"
                >
                  {serviceContent[serviceSlug].title}
                </NextLink>
              ))}
            </div>
          </div>
        )}

        <ArrowLink href="/realizace" className="mt-8">
          Všechny realizace
        </ArrowLink>
      </ArticleLayout>
    </>
  );
}
