import Image from 'next/image';
import NextLink from 'next/link';
import { company, offices } from '../data/company';
import { serviceContent } from '../data/arbo';
import { locations } from '../data/locations';
import { Container, IconMail, IconPhone } from '../components/ui';

const FooterLink = ({ href, external = false, children }) => {
  const className = 'text-sm text-white/70 hover:text-white';
  return external ? (
    <a href={href} target="_blank" rel="noopener" className={className}>
      {children}
    </a>
  ) : (
    <NextLink href={href} className={className}>
      {children}
    </NextLink>
  );
};

const FooterColumn = ({ title, children }) => (
  <div>
    <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.12em] text-brand-lime">{title}</h3>
    <div className="flex flex-col gap-2.5">{children}</div>
  </div>
);

const Footer = () => (
  <footer className="bg-forest-950 pb-24 text-white md:pb-0">
    <Container className="py-14">
      <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <Image
            src="/images/arbovert-logo-cropped.svg"
            width={64}
            height={64}
            alt="Arbovert"
            className="rounded-xl bg-white p-2"
          />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/70">
            Kácení stromů a arboristika v Praze, středních a jižních Čechách. Certifikovaní arboristé od roku 2011.
          </p>
          <div className="mt-5 flex flex-col gap-2">
            <a href={company.phone.href} className="flex items-center gap-2.5 text-lg font-extrabold text-white hover:text-brand-lime">
              <IconPhone className="h-5 w-5 text-brand-lime" />
              {company.phone.international}
            </a>
            <a href={`mailto:${company.email}`} className="flex items-center gap-2.5 text-sm text-white/80 hover:text-white">
              <IconMail className="h-5 w-5 text-brand-lime" />
              {company.email}
            </a>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-4 text-sm text-white/70">
            {Object.values(offices).map((office) => (
              <address key={office.city} className="not-italic leading-relaxed">
                <span className="block font-bold text-white">{office.label}</span>
                {office.street}
                <br />
                {office.postalCode} {office.city}
              </address>
            ))}
          </div>
        </div>

        <FooterColumn title="Služby">
          {Object.entries(serviceContent).map(([slug, service]) => (
            <FooterLink key={slug} href={`/sluzby/${slug}`}>
              {service.title}
            </FooterLink>
          ))}
        </FooterColumn>

        <FooterColumn title="Kde působíme">
          {Object.entries(locations).map(([slug, location]) => (
            <FooterLink key={slug} href={`/${slug}`}>
              {location.breadcrumb}
            </FooterLink>
          ))}
          <FooterLink href="/realizace">Realizace prací</FooterLink>
        </FooterColumn>

        <FooterColumn title={company.name}>
          <FooterLink href="/o-nas">O nás</FooterLink>
          <FooterLink href="/sluzby">Všechny služby</FooterLink>
          <FooterLink href="/povoleni-ke-kaceni-stromu">Povolení ke kácení stromů</FooterLink>
          <FooterLink href="/kontakt">Kontakt</FooterLink>
          <FooterLink href="/gdpr">Ochrana osobních údajů</FooterLink>
          <FooterLink href={company.heightWorksUrl} external>
            Výškové práce
          </FooterLink>
          <FooterLink href={company.facebook} external>
            Facebook
          </FooterLink>
        </FooterColumn>
      </div>

      <div className="mt-12 border-t border-white/10 pt-6 text-xs text-white/50">
        © {new Date().getFullYear()} {company.name}, IČO {company.ico}. Kácení stromů a arboristika v Praze, středních a jižních Čechách.
      </div>
    </Container>
  </footer>
);

export default Footer;
