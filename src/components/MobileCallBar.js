import { company } from '../data/company';
import { IconPhone, QUOTE_ANCHOR } from './ui';

const MobileCallBar = () => (
  <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-[2fr_3fr] gap-2 border-t border-stone-200 bg-white/95 p-2.5 backdrop-blur-md md:hidden">
    <a
      href={company.phone.href}
      className="flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-forest-900/15 text-base font-bold text-forest-900"
    >
      <IconPhone />
      Zavolat
    </a>
    <a
      href={QUOTE_ANCHOR}
      className="flex min-h-12 items-center justify-center rounded-full bg-emerald-700 text-base font-bold text-white hover:text-white"
    >
      Nezávazná poptávka
    </a>
  </div>
);

export default MobileCallBar;
