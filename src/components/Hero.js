import { getYearsSinceFounded } from '../data/company';
import { Container, IconCheck, PhoneButton, QuoteButton } from './ui';

const CLOUDINARY = 'https://res.cloudinary.com/dznxs2k2a/image/upload';
const MOBILE_IMAGE = `${CLOUDINARY}/w_828,f_auto,q_auto/v1727335383/arbovert/background-small_fx4luw.webp`;
const DESKTOP_IMAGE = `${CLOUDINARY}/w_1920,f_auto,q_auto/v1727335383/arbovert/background_ehubfy.webp`;

const assurances = [
  'Prohlídka a cenová nabídka zdarma',
  'Odpovíme do příštího pracovního dne',
  'Úklid, štěpkování a odvoz dřeva',
];

const Hero = () => (
  <section className="relative isolate overflow-hidden bg-forest-950">
    <picture>
      <source media="(min-width: 650px)" srcSet={DESKTOP_IMAGE} />
      <img
        src={MOBILE_IMAGE}
        alt="Arborista na laně v koruně vzrostlého stromu"
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      />
    </picture>
    <div className="absolute inset-0 -z-10 bg-gradient-to-b from-forest-950/85 via-forest-950/80 to-forest-950/95 md:bg-gradient-to-r md:from-forest-950/95 md:via-forest-950/70 md:to-forest-950/20" />

    <Container className="flex min-h-[calc(100svh-68px)] flex-col justify-center py-12 md:min-h-[640px] md:py-24">
      <div className="max-w-2xl animate-fade-up">
        <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-sm font-bold text-white backdrop-blur-sm">
          <span className="h-2 w-2 rounded-full bg-brand-lime" />
          Certifikovaní arboristé ETW, {getYearsSinceFounded()} let praxe
        </p>
        <h1 className="text-[2.6rem] font-extrabold leading-[1.05] text-white md:text-7xl">
          Kácení stromů <span className="text-brand-lime">Praha a jižní Čechy</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/90 md:text-xl">
          Bezpečně pokácíme i strom u domu, nad střechou nebo u elektrického vedení. Stromolezecky, z plošiny i jeřábem.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <QuoteButton tone="dark" className="text-lg!" />
          <PhoneButton tone="dark" className="text-lg!" />
        </div>
        <ul className="mt-8 flex flex-col gap-2.5 text-base font-semibold text-white/95 md:text-[17px]">
          {assurances.map((item) => (
            <li key={item} className="flex items-center gap-2.5">
              <IconCheck className="h-5 w-5 text-brand-lime" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </Container>
  </section>
);

export default Hero;
