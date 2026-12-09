import Image from 'next/image';
import ClientLogos from '../../components/ClientLogos';
import Credentials from '../../components/Credentials';
import { ArticleHeading, ArticleLayout, articleParagraph } from '../../components/Article';
import { JsonLd, PageHero } from '../../components/ui';
import { getYearsSinceFounded } from '../../data/company';
import { breadcrumbJsonLd } from '../../data/schema';

const TITLE = 'O nás - Arbovert s.r.o. | Certifikovaní arboristé od roku 2011';
const trail = [{ name: 'O nás', path: '/o-nas' }];

export const metadata = {
  alternates: {
    canonical: '/o-nas',
  },
  title: TITLE,
  description: `Arbovert s.r.o. - tým certifikovaných arboristů s ${getYearsSinceFounded()}+ lety zkušeností. Specializujeme se na rizikové kácení, ošetřování stromů, inventarizace dřevin a údržbu zahrad.`,
  openGraph: {
    title: TITLE,
    description: `Arbovert s.r.o. - tým certifikovaných arboristů s ${getYearsSinceFounded()}+ lety zkušeností. Specializujeme se na rizikové kácení, ošetřování stromů a údržbu zahrad.`,
    images: [
      {
        url: 'https://arbovert.cz/images/aboutUs.jpg',
        width: 1144,
        height: 1144,
        alt: 'Arborista Arbovert při práci',
      },
    ],
  },
};

export default function AboutUs() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(trail)} />
      <PageHero
        trail={trail}
        title="O nás"
        lead={`Tým certifikovaných arboristů. Kácíme a ošetřujeme stromy ${getYearsSinceFounded()} let.`}
      />
      <ArticleLayout>
        <ArticleHeading>Arbovert</ArticleHeading>
        <Image
          src="/images/aboutUs.jpg"
          width={1144}
          height={1144}
          alt="Arborista Arbovert při práci"
          priority
          sizes="(max-width: 1024px) 100vw, 700px"
          className="mt-6 aspect-[16/10] w-full rounded-3xl object-cover"
        />
        <p className={articleParagraph}>
          Arboristikou se zabýváme již od roku 2011. Jsme tým certifikovaných pracovníků. Naší hlavní činností není
          jen rizikové kácení a těžba stromů, ale i ošetřování a prořezávání stromů, které rostou na nejrůznějších
          špatně přístupných místech. Součástí naší práce je také ošetřování ovocných stromů a údržba zahrad, včetně
          likvidace dřeva, biomasy a dřevní hmoty.
        </p>
        <p className={articleParagraph}>
          Arbovert se orientuje na arboristiku, kompletní péči o dřeviny, rizikové kácení, instalaci stabilizačních
          systémů, odborné posudky a poradenství. Příroda, stromy a naše práce nás baví a inspiruje, proto se stále v
          oboru vzděláváme a chceme jít dopředu, pro 100% odbornost na Vašich stromech a zahradách.
        </p>
        <p className={articleParagraph}>
          Arboristice se věnujeme od roku 2011, od roku 2020 působíme jako společnost Arbovert s.r.o. Tým vede Lukáš
          Kačer, certifikovaný arborista. Naši arboristé jsou držiteli evropské certifikace ETW (European Tree
          Worker) a jsme členy Společnosti pro zahradní a krajinářskou tvorbu (SZKT).
        </p>
        <Credentials className="mt-8" />
      </ArticleLayout>
      <ClientLogos />
    </>
  );
}
