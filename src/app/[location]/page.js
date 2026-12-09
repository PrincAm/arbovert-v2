import Image from 'next/image';
import NextLink from 'next/link';
import { ArticleHeading, ArticleLayout, ArticleSections, articleLead, articleParagraph } from '../../components/Article';
import FAQ from '../../components/FAQ';
import { RealizationGrid } from '../../components/RealizationCard';
import { Container, IconPin, JsonLd, PageHero, SectionHeading } from '../../components/ui';
import { offices } from '../../data/company';
import { localServices, locations } from '../../data/locations';
import { realizations } from '../../data/realizations';
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from '../../data/schema';

const IMAGE = '/images/service/kaceni.jpg';

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(locations).map((location) => ({ location }));
}

export async function generateMetadata({ params }) {
  const { location: slug } = await params;
  const { seoTitle, seoDescription, breadcrumb } = locations[slug];

  return {
    title: seoTitle,
    description: seoDescription,
    alternates: { canonical: `/${slug}` },
    openGraph: {
      title: seoTitle,
      description: seoDescription,
      images: [{ url: `https://arbovert.cz${IMAGE}`, width: 576, height: 431, alt: breadcrumb }],
    },
  };
}

export default async function LocationPage({ params }) {
  const { location: slug } = await params;
  const location = locations[slug];
  const office = offices[location.office];
  const trail = [{ name: location.breadcrumb, path: `/${slug}` }];
  const related = location.realizationSlugs.map((realizationSlug) =>
    realizations.find((realization) => realization.slug === realizationSlug),
  );

  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          path: `/${slug}`,
          name: location.h1,
          description: location.seoDescription,
          image: IMAGE,
          serviceType: 'Kácení stromů',
          areaServed: location.areaServed,
        })}
      />
      <JsonLd data={breadcrumbJsonLd(trail)} />
      {location.faq.length > 0 && <JsonLd data={faqJsonLd(location.faq)} />}

      <PageHero trail={trail} title={location.h1} lead={location.lead}>
        <p className="mt-6 flex items-center gap-2 text-sm text-white/75">
          <IconPin className="h-4 w-4 text-brand-lime" />
          {office.label}: {office.street}, {office.postalCode} {office.city}
        </p>
      </PageHero>

      <ArticleLayout>
        <ArticleHeading>{location.heading}</ArticleHeading>
        <Image
          src={IMAGE}
          width={576}
          height={431}
          alt={location.breadcrumb}
          priority
          sizes="(max-width: 1024px) 100vw, 700px"
          className="mt-6 aspect-[16/9] w-full rounded-3xl object-cover"
        />
        {location.paragraphs.map((paragraph) => (
          <p key={paragraph} className={articleParagraph}>
            {paragraph}
          </p>
        ))}

        <p className={`${articleLead} mt-10!`}>{location.servicesHeading}</p>
        <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {localServices.map(({ title, href, description }) => (
            <li key={title} className="rounded-2xl border border-stone-200 bg-white p-5">
              <p className="font-extrabold text-forest-900">
                {href ? (
                  <NextLink href={href} className="text-forest-900 underline decoration-emerald-600 decoration-2 underline-offset-4 hover:text-emerald-700">
                    {title}
                  </NextLink>
                ) : (
                  title
                )}
              </p>
              <p className="mt-1.5 text-[15px] leading-relaxed text-stone-600">{description}</p>
            </li>
          ))}
        </ul>

        <ArticleSections sections={location.sections} />
        <p className={`${articleLead} mt-10!`}>{location.closing}</p>
      </ArticleLayout>

      <section className="bg-white py-14 md:py-20">
        <Container>
          <SectionHeading eyebrow="Realizace" title={location.realizationsHeading} />
          <div className="mt-8">
            <RealizationGrid items={related} />
          </div>
        </Container>
      </section>

      {location.faq.length > 0 && <FAQ items={location.faq} title={`Časté otázky: ${location.linkText}`} />}
    </>
  );
}
