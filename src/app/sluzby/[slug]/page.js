import Image from 'next/image';
import NextLink from 'next/link';
import { ArticleHeading, ArticleLayout, ArticleSections, articleLead, articleParagraph } from '../../../components/Article';
import { RealizationGrid } from '../../../components/RealizationCard';
import { Container, IconCheck, JsonLd, PageHero, SectionHeading } from '../../../components/ui';
import { serviceContent } from '../../../data/arbo';
import { locations } from '../../../data/locations';
import { realizations } from '../../../data/realizations';
import { breadcrumbJsonLd, serviceJsonLd } from '../../../data/schema';

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(serviceContent).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = serviceContent[slug];

  return {
    title: service.seoTitle,
    description: service.seoDescription,
    alternates: { canonical: `/sluzby/${slug}` },
    openGraph: {
      title: service.seoTitle,
      description: service.seoDescription,
      images: [{ url: `https://arbovert.cz${service.imageSrc}`, width: 800, height: 600, alt: service.title }],
    },
  };
}

export default async function ServicePage({ params }) {
  const { slug } = await params;
  const service = serviceContent[slug];

  const path = `/sluzby/${slug}`;
  const trail = [
    { name: 'Služby', path: '/sluzby' },
    { name: service.title, path },
  ];
  const related = realizations.filter((realization) => realization.services?.includes(slug)).slice(0, 3);

  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          path,
          name: service.title,
          description: service.seoDescription,
          image: service.imageSrc,
          serviceType: service.title,
          areaServed: [
            { '@type': 'City', name: 'Praha' },
            { '@type': 'City', name: 'Vimperk' },
            { '@type': 'AdministrativeArea', name: 'Jihočeský kraj' },
          ],
        })}
      />
      <JsonLd data={breadcrumbJsonLd(trail)} />

      <PageHero trail={trail} title={service.title} lead={service.description} />

      <ArticleLayout>
        <ArticleHeading>{service.subtitle || service.title}</ArticleHeading>
        <Image
          src={service.imageSrc}
          width={800}
          height={600}
          alt={service.title}
          priority
          sizes="(max-width: 1024px) 100vw, 700px"
          className="mt-6 aspect-[16/9] w-full rounded-3xl object-cover"
        />
        <p className={articleParagraph}>{service.longDescription}</p>

        <p className={`${articleLead} mt-10!`}>Jaké služby nabízíme?</p>
        <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {service.benefits.map(({ title, description }) => (
            <li key={title} className="flex gap-3 rounded-2xl border border-stone-200 bg-white p-5">
              <IconCheck className="mt-0.5 h-5 w-5 text-emerald-600" />
              <p className="text-[15px] leading-relaxed text-stone-600">
                <span className="block text-base font-extrabold text-forest-900">{title}</span>
                {description}
              </p>
            </li>
          ))}
        </ul>

        {service.sections && <ArticleSections sections={service.sections} />}

        <p className={`${articleLead} mt-10!`}>{service.question}</p>
        <p className={articleParagraph}>
          Pracujeme v Praze, středních a jižních Čechách. Podívejte se na{' '}
          {Object.entries(locations).map(([locationSlug, location], index, all) => (
            <span key={locationSlug}>
              <NextLink href={`/${locationSlug}`} className="font-bold text-emerald-700 underline underline-offset-4">
                {location.linkText}
              </NextLink>
              {index < all.length - 2 ? ', ' : index === all.length - 2 ? ' a ' : '.'}
            </span>
          ))}
        </p>
      </ArticleLayout>

      {related.length > 0 && (
        <section className="bg-white py-14 md:py-20">
          <Container>
            <SectionHeading eyebrow="Realizace" title="Ukázky naší práce" />
            <div className="mt-8">
              <RealizationGrid items={related} />
            </div>
          </Container>
        </section>
      )}
    </>
  );
}
