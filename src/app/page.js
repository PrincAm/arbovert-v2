import Image from 'next/image';
import NextLink from 'next/link';
import Hero from '../components/Hero';
import ClientLogos from '../components/ClientLogos';
import ServiceCard from '../components/ServiceCard';
import Credentials from '../components/Credentials';
import FAQ from '../components/FAQ';
import { RealizationGrid } from '../components/RealizationCard';
import { ArrowLink, Container, IconArrow, IconPin, JsonLd, PhoneButton, QuoteButton, SectionHeading } from '../components/ui';
import { serviceContent } from '../data/arbo';
import { getYearsSinceFounded, offices } from '../data/company';
import { faqItems } from '../data/faq';
import { locations } from '../data/locations';
import { realizations } from '../data/realizations';
import { faqJsonLd } from '../data/schema';

const processSteps = [
  {
    title: 'Ozvěte se nám',
    text: 'Zavolejte nebo vyplňte poptávku. Stačí popsat strom a místo. Odpovíme do příštího pracovního dne.',
  },
  {
    title: 'Prohlídka zdarma',
    text: 'Strom a jeho okolí si prohlédneme na místě, navrhneme postup a poradíme s povolením ke kácení.',
  },
  {
    title: 'Nezávazná nabídka',
    text: 'Dostanete cenovou nabídku na celý zásah. Rozhodnutí je na vás.',
  },
  {
    title: 'Kácení a úklid',
    text: 'Strom bezpečně pokácíme, větve seštěpkujeme, dřevo nařežeme nebo odvezeme a pozemek uklidíme.',
  },
];

const regions = [
  {
    slug: 'kaceni-stromu-praha',
    title: 'Praha a střední Čechy',
    text: 'Stromy ve vnitroblocích, u fasád a na zahradách. Vyjíždíme z pobočky v Praze 8.',
    office: offices.praha,
  },
  {
    slug: 'kaceni-stromu-jizni-cechy',
    title: 'Jižní Čechy a Šumava',
    text: 'Prachaticko, Strakonicko, Českokrumlovsko i Šumava. Stromolezecky i z plošiny.',
    office: offices.vimperk,
  },
  {
    slug: 'kaceni-stromu-vimperk',
    title: 'Vimperk a okolí',
    text: 'Sídlíme přímo ve Vimperku, takže u vás můžeme být rychle a bez dlouhého dojíždění.',
    office: offices.vimperk,
  },
];

const stats = [
  { value: getYearsSinceFounded(), label: 'let praxe v oboru' },
  { value: 2, label: 'pobočky, Praha a Vimperk' },
  { value: 'ETW', label: 'evropská certifikace' },
];

const latestFelling = realizations.find((realization) => realization.services?.includes('rizikove-kaceni-stromu'));
const featuredRealizations = [latestFelling, ...realizations.filter((realization) => realization !== latestFelling).slice(0, 2)];

export default function Home() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqItems)} />
      <Hero />
      <ClientLogos />

      <section className="bg-paper py-16 md:py-24">
        <Container>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="Služby"
              title="Kácení stromů a arboristické služby"
              lead="Od rizikového kácení u domů po péči o památné stromy v zámeckých parcích."
            />
            <ArrowLink href="/sluzby" className="shrink-0">
              Všechny služby
            </ArrowLink>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {Object.entries(serviceContent).map(([slug, service]) => (
              <ServiceCard key={slug} slug={slug} service={service} />
            ))}
            <div className="flex flex-col justify-between rounded-2xl bg-forest-900 p-6 text-white">
              <div>
                <h3 className="text-xl font-extrabold leading-snug text-white">Nevíte, co váš strom potřebuje?</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-white/80">
                  Zavolejte nám. Poradíme, jestli strom stačí ošetřit, nebo je nutné ho pokácet.
                </p>
              </div>
              <PhoneButton tone="dark" className="mt-6 w-full" />
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-white py-16 md:py-24">
        <Container>
          <SectionHeading center eyebrow="Jak to probíhá" title="Od prvního telefonátu po uklizenou zahradu" />
          <ol className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map(({ title, text }, index) => (
              <li key={title} className="relative">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-forest-900 text-lg font-extrabold text-brand-lime">
                  {index + 1}
                </span>
                <h3 className="mt-4 text-xl font-extrabold text-forest-900">{title}</h3>
                <p className="mt-2 leading-relaxed text-stone-600">{text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <QuoteButton />
            <PhoneButton />
          </div>
        </Container>
      </section>

      <section className="bg-paper py-16 md:py-24">
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="relative">
              <Image
                src="/images/we.webp"
                width={800}
                height={800}
                alt="Arborista Arbovert u pokáceného kmene"
                sizes="(max-width: 1024px) 100vw, 540px"
                className="aspect-[4/3] w-full rounded-3xl object-cover"
              />
              <ul className="mt-4 grid grid-cols-3 gap-3 lg:absolute lg:-bottom-8 lg:left-6 lg:right-6 lg:mt-0">
                {stats.map(({ value, label }) => (
                  <li key={label} className="rounded-2xl bg-forest-900 p-4 text-center shadow-xl">
                    <span className="block text-2xl font-extrabold text-brand-lime md:text-3xl">{value}</span>
                    <span className="mt-1 block text-xs leading-snug text-white/80 md:text-sm">{label}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <SectionHeading eyebrow="Proč Arbovert" title="Certifikovaní arboristé s praxí od roku 2011" />
              <p className="mt-5 text-lg leading-relaxed text-stone-600">
                Arboristice se věnujeme {getYearsSinceFounded()} let. Tým vede Lukáš Kačer, certifikovaný arborista. Kácíme stromy
                tam, kde není prostor na chybu: u domů, nad střechami, u elektrického vedení a v zámeckých parcích.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-stone-600">
                Díky pobočkám v <strong>Praze</strong> a <strong>Vimperku na Šumavě</strong> zajišťujeme kácení
                stromů a péči o stromy v Praze, středních a jižních Čechách.
              </p>
              <Credentials className="mt-7" />
              <ArrowLink href="/o-nas" className="mt-6">
                Více o nás
              </ArrowLink>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-forest-900 py-16 md:py-24">
        <Container>
          <SectionHeading
            onDark
            eyebrow="Kde působíme"
            title="Kácení stromů v Praze, středních a jižních Čechách"
          />
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {regions.map(({ slug, title, text, office }) => (
              <NextLink
                key={slug}
                href={`/${slug}`}
                className="group flex flex-col rounded-2xl border border-white/15 bg-white/5 p-6 text-white transition-colors hover:border-brand-lime hover:bg-white/10 hover:text-white"
              >
                <h3 className="text-2xl font-extrabold text-white">{title}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-white/80">{text}</p>
                <p className="mt-5 flex items-center gap-2 text-sm text-white/70">
                  <IconPin className="h-4 w-4 text-brand-lime" />
                  {office.street}, {office.city}
                </p>
                <span className="mt-5 inline-flex items-center gap-2 font-bold text-brand-lime">
                  {locations[slug].breadcrumb}
                  <IconArrow className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </NextLink>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-16 md:py-24">
        <Container>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="Realizace"
              title="Naše poslední práce"
              lead="Ukázky kácení a ošetřování stromů z Prahy, středních a jižních Čech."
            />
            <ArrowLink href="/realizace" className="shrink-0">
              Všechny realizace
            </ArrowLink>
          </div>
          <div className="mt-10">
            <RealizationGrid items={featuredRealizations} showExcerpt />
          </div>
        </Container>
      </section>

      <FAQ />
    </>
  );
}
