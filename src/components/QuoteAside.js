import { company } from '../data/company';
import { CheckList, IconPhone, QuoteButton } from './ui';

const QuoteAside = () => (
  <aside className="rounded-3xl bg-forest-900 p-7 text-white lg:sticky lg:top-28">
    <p className="text-2xl font-extrabold leading-snug text-white">Prohlídka a cenová nabídka zdarma</p>
    <CheckList
      onDark
      className="mt-5 text-white/90"
      items={['Odpovíme do příštího pracovního dne', 'Poradíme s povolením ke kácení', 'Úklid, štěpkování a odvoz dřeva']}
    />
    <QuoteButton tone="dark" className="mt-7 w-full" />
    <a
      href={company.phone.href}
      className="mt-4 flex items-center justify-center gap-2.5 text-xl font-extrabold text-white hover:text-brand-lime"
    >
      <IconPhone className="h-5 w-5 text-brand-lime" />
      {company.phone.international}
    </a>
    <p className="mt-2 text-center text-sm text-white/65">{company.contactPerson}, certifikovaný arborista</p>
  </aside>
);

export default QuoteAside;
