import { Container, IconMail, IconPhone, IconPin, JsonLd, PageHero } from '../../components/ui';
import Credentials from '../../components/Credentials';
import { company, getYearsSinceFounded, offices, openingHoursText } from '../../data/company';
import { breadcrumbJsonLd } from '../../data/schema';

const TITLE = 'Kontakt - Arbovert s.r.o. | Kácení stromů Praha a jižní Čechy';
const trail = [{ name: 'Kontakt', path: '/kontakt' }];

export const metadata = {
  alternates: {
    canonical: '/kontakt',
  },
  title: TITLE,
  description: `Kontaktujte nás pro kácení a ošetřování stromů. Telefon ${company.phone.display}. Sídlo ve Vimperku, pobočka v Praze. Lukáš Kačer, certifikovaný arborista s ${getYearsSinceFounded()}+ lety zkušeností.`,
  openGraph: {
    title: TITLE,
    description:
      'Kontaktujte nás pro kácení a ošetřování stromů. Sídlo ve Vimperku, pobočka v Praze. Lukáš Kačer, certifikovaný arborista.',
    images: [
      {
        url: 'https://arbovert.cz/images/aboutUs.jpg',
        width: 1144,
        height: 1144,
        alt: 'Kontakt Arbovert',
      },
    ],
  },
};

const cardClass = 'rounded-2xl border border-stone-200 bg-white p-6';
const cardLabel = 'text-sm font-bold uppercase tracking-[0.12em] text-emerald-700';

export default function Contact() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(trail)} />
      <PageHero
        trail={trail}
        title="Kontakt"
        lead={`${company.contactPerson}, certifikovaný arborista. Zavolejte, napište nebo pošlete nezávaznou poptávku.`}
      />
      <section className="bg-paper py-12 md:py-16">
        <Container>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <a href={company.phone.href} className={`${cardClass} hover:border-emerald-600`}>
              <p className={cardLabel}>Telefon</p>
              <p className="mt-2 flex items-center gap-3 text-2xl font-extrabold text-forest-900 md:text-3xl">
                <IconPhone className="h-6 w-6 text-emerald-700" />
                {company.phone.international}
              </p>
              <p className="mt-2 text-stone-600">{openingHoursText}</p>
            </a>
            <a href={`mailto:${company.email}`} className={`${cardClass} hover:border-emerald-600`}>
              <p className={cardLabel}>E-mail</p>
              <p className="mt-2 flex items-center gap-3 text-2xl font-extrabold text-forest-900 md:text-3xl">
                <IconMail className="h-6 w-6 text-emerald-700" />
                {company.email}
              </p>
              <p className="mt-2 text-stone-600">Odpovíme do příštího pracovního dne</p>
            </a>
            {Object.values(offices).map((office) => (
              <div key={office.city} className={cardClass}>
                <h2 className={cardLabel}>{office.label}</h2>
                <address className="mt-2 flex items-start gap-3 text-lg not-italic leading-relaxed text-stone-700">
                  <IconPin className="mt-1 h-5 w-5 text-emerald-700" />
                  <span>
                    {company.name}
                    <br />
                    {office.street}
                    <br />
                    {office.postalCode} {office.city}
                  </span>
                </address>
              </div>
            ))}
          </div>
          <p className="mt-6 text-stone-600">
            {company.name}, IČO {company.ico}, DIČ {company.dic}
          </p>
          <Credentials className="mt-8 md:max-w-2xl" />
        </Container>
      </section>
    </>
  );
}
