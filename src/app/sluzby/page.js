import ServiceCard, { ServiceCardBody, serviceCardClass } from '../../components/ServiceCard';
import { Container, JsonLd, PageHero } from '../../components/ui';
import { serviceContent } from '../../data/arbo';
import { company } from '../../data/company';
import { breadcrumbJsonLd } from '../../data/schema';

const TITLE = 'Kácení stromů a arboristika Praha, Šumava - Služby | Arbovert';
const trail = [{ name: 'Služby', path: '/sluzby' }];

export const metadata = {
  alternates: {
    canonical: '/sluzby',
  },
  title: TITLE,
  description:
    'Profesionální kácení stromů v Praze a na Šumavě. Rizikové kácení, ošetřování stromů, péče o památné stromy, inventarizace dřevin. Certifikovaní arboristé pro jižní Čechy.',
  openGraph: {
    title: TITLE,
    description:
      'Profesionální kácení stromů v Praze a na Šumavě. Rizikové kácení, ošetřování stromů, péče o památné stromy, inventarizace dřevin.',
    images: [
      {
        url: 'https://arbovert.cz/images/service/kaceni.jpg',
        width: 576,
        height: 431,
        alt: 'Kácení stromů a arboristické služby',
      },
    ],
  },
};

export default function Services() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(trail)} />
      <PageHero
        trail={trail}
        title="Kácení stromů a arboristické služby"
        lead="Rizikové kácení, prořez a ošetřování stromů, frézování pařezů, výsadba i inventarizace dřevin. V Praze, středních a jižních Čechách."
      />
      <section className="bg-paper py-12 md:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {Object.entries(serviceContent).map(([slug, service]) => (
              <ServiceCard key={slug} slug={slug} service={service} />
            ))}
            <a href={company.heightWorksUrl} target="_blank" rel="noopener" className={serviceCardClass}>
              <ServiceCardBody
                imageSrc="/images/service/vysky.webp"
                imageAlt="Výškové práce z lana"
                title="Výškové práce"
                description="Mytí a opravy fasád, nátěry, opravy střech a klempířských prvků z lana."
                linkLabel="vyskoveprace-arbovert.cz"
              />
            </a>
          </div>
        </Container>
      </section>
    </>
  );
}
