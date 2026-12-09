import NextLink from 'next/link';
import { company } from '../data/company';

const icon = (path, viewBox = '0 0 24 24') =>
  function Icon({ className = 'h-5 w-5' }) {
    return (
      <svg viewBox={viewBox} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`shrink-0 ${className}`}>
        {path}
      </svg>
    );
  };

export const IconPhone = icon(
  <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />,
);
export const IconMail = icon(
  <>
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-10 6L2 7" />
  </>,
);
export const IconCheck = icon(<path d="M20 6 9 17l-5-5" />);
export const IconArrow = icon(<path d="M5 12h14m-6-6 6 6-6 6" />);
export const IconPin = icon(
  <>
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" />
    <circle cx="12" cy="10" r="3" />
  </>,
);
export const IconChevron = icon(<path d="m6 9 6 6 6-6" />);

export const Container = ({ className = '', children }) => (
  <div className={`mx-auto w-full max-w-6xl px-5 md:px-8 ${className}`}>{children}</div>
);

export const SectionHeading = ({ eyebrow, title, lead, center = false, onDark = false }) => (
  <div className={`max-w-3xl ${center ? 'mx-auto text-center' : ''}`}>
    {eyebrow && (
      <p className={`mb-3 text-sm font-bold uppercase tracking-[0.14em] ${onDark ? 'text-brand-lime' : 'text-emerald-700'}`}>
        {eyebrow}
      </p>
    )}
    <h2 className={`text-3xl font-extrabold leading-tight md:text-[2.6rem] ${onDark ? 'text-white' : 'text-forest-900'}`}>
      {title}
    </h2>
    {lead && (
      <p className={`mt-4 text-lg leading-relaxed ${onDark ? 'text-white/80' : 'text-stone-600'}`}>{lead}</p>
    )}
  </div>
);

const buttonBase =
  'inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-7 py-3 text-base font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2';

const quoteTones = {
  light: 'bg-emerald-700 text-white hover:bg-emerald-800 hover:text-white focus-visible:outline-emerald-700 shadow-lg shadow-emerald-900/15',
  dark: 'bg-brand-lime text-forest-950 hover:bg-white hover:text-forest-950 focus-visible:outline-brand-lime shadow-lg shadow-black/20',
};

export const QUOTE_ANCHOR = '#poptavka';

export const QuoteButton = ({ tone = 'light', className = '', children = 'Nezávazná poptávka' }) => (
  <a href={QUOTE_ANCHOR} className={`${buttonBase} ${quoteTones[tone]} ${className}`}>
    {children}
  </a>
);

const phoneTones = {
  light: 'border-2 border-forest-900/15 bg-white text-forest-900 hover:border-forest-900/40 hover:text-forest-900 focus-visible:outline-forest-900',
  dark: 'border-2 border-white/40 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20 hover:text-white focus-visible:outline-white',
};

export const PhoneButton = ({ tone = 'light', className = '' }) => (
  <a href={company.phone.href} className={`${buttonBase} ${phoneTones[tone]} ${className}`}>
    <IconPhone />
    {company.phone.display}
  </a>
);

export const ArrowLink = ({ href, children, className = '' }) => (
  <NextLink
    href={href}
    className={`group inline-flex items-center gap-2 font-bold text-emerald-700 hover:text-emerald-800 ${className}`}
  >
    {children}
    <IconArrow className="h-4 w-4 transition-transform group-hover:translate-x-1" />
  </NextLink>
);

export const JsonLd = ({ data }) => (
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
);

export const Breadcrumbs = ({ trail }) => (
  <nav aria-label="Drobečková navigace" className="mb-5 text-sm text-white/70">
    <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
      <li>
        <NextLink href="/" className="text-white/70 hover:text-white">
          Domů
        </NextLink>
      </li>
      {trail.map(({ name, path }, index) => (
        <li key={path} className="flex items-center gap-2">
          <span aria-hidden="true">/</span>
          {index === trail.length - 1 ? (
            <span className="text-white" aria-current="page">
              {name}
            </span>
          ) : (
            <NextLink href={path} className="text-white/70 hover:text-white">
              {name}
            </NextLink>
          )}
        </li>
      ))}
    </ol>
  </nav>
);

export const PageHero = ({ trail, title, lead, cta = true, children }) => (
  <section className="bg-forest-900 text-white">
    <Container className="py-10 md:py-16">
      <Breadcrumbs trail={trail} />
      <h1 className="max-w-4xl text-4xl font-extrabold leading-[1.1] text-white md:text-6xl">{title}</h1>
      {lead && <p className="mt-5 max-w-3xl text-lg leading-relaxed text-white/85 md:text-xl">{lead}</p>}
      {cta && (
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <QuoteButton tone="dark" />
          <PhoneButton tone="dark" />
        </div>
      )}
      {children}
    </Container>
  </section>
);

export const CheckList = ({ items, onDark = false, className = '' }) => (
  <ul className={`space-y-2.5 ${className}`}>
    {items.map((item) => (
      <li key={item} className="flex items-start gap-3">
        <IconCheck className={`mt-1 h-5 w-5 ${onDark ? 'text-brand-lime' : 'text-emerald-600'}`} />
        <span>{item}</span>
      </li>
    ))}
  </ul>
);
