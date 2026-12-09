"use client";

import { useEffect, useState } from 'react';
import NextLink from 'next/link';
import Image from 'next/image';
import { company } from '../data/company';
import { IconPhone, QuoteButton } from '../components/ui';
import useLockBodyScroll from '../hooks/use-lock-body-scroll';

const navItems = [
  { label: 'Služby', href: '/sluzby' },
  { label: 'Realizace', href: '/realizace' },
  { label: 'O nás', href: '/o-nas' },
  { label: 'Kontakt', href: '/kontakt' },
];

const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false);
  useLockBodyScroll(isOpen);
  const close = () => setIsOpen(false);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1024px)');
    desktop.addEventListener('change', close);
    return () => desktop.removeEventListener('change', close);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-stone-200/70 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-[68px] w-full max-w-6xl items-center justify-between gap-4 px-5 md:h-[76px] md:px-8">
        <NextLink href="/" onClick={close} className="shrink-0" aria-label="Arbovert, úvodní stránka">
          <Image
            src="/images/arbovert-logo.svg"
            width={180}
            height={58}
            priority
            className="h-11 w-auto md:h-[52px]"
            alt="Arbovert"
          />
        </NextLink>

        <nav aria-label="Hlavní navigace" className="hidden items-center gap-7 lg:flex">
          {navItems.map(({ href, label }) => (
            <NextLink
              key={href}
              href={href}
              className="text-[15px] font-semibold text-forest-900 hover:text-emerald-700"
            >
              {label}
            </NextLink>
          ))}
        </nav>

        <div className="flex items-center gap-2 md:gap-4">
          <a
            href={company.phone.href}
            className="hidden items-center gap-2 text-lg font-extrabold text-forest-900 hover:text-emerald-700 md:flex"
          >
            <IconPhone className="h-5 w-5 text-emerald-700" />
            {company.phone.display}
          </a>
          <div className="hidden md:block">
            <QuoteButton className="min-h-11! px-5! py-2! text-sm!" />
          </div>
          <a
            href={company.phone.href}
            aria-label={`Zavolejte nám: ${company.phone.display}`}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-700 text-white hover:text-white md:hidden"
          >
            <IconPhone />
          </a>
          <button
            type="button"
            aria-label={isOpen ? 'Zavřít menu' : 'Otevřít menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            onClick={() => setIsOpen(!isOpen)}
            className="relative flex h-11 w-11 items-center justify-center lg:hidden"
          >
            <span className={`absolute h-0.5 w-6 bg-forest-900 transition-transform ${isOpen ? 'rotate-45' : '-translate-y-2'}`} />
            <span className={`absolute h-0.5 w-6 bg-forest-900 transition-opacity ${isOpen ? 'opacity-0' : ''}`} />
            <span className={`absolute h-0.5 w-6 bg-forest-900 transition-transform ${isOpen ? '-rotate-45' : 'translate-y-2'}`} />
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        hidden={!isOpen}
        className="absolute inset-x-0 top-full h-[calc(100dvh-68px)] overflow-y-auto border-t border-stone-200 bg-white px-5 pb-28 pt-4 lg:hidden"
      >
        <nav aria-label="Mobilní navigace" className="flex flex-col">
          {navItems.map(({ href, label }) => (
            <NextLink
              key={href}
              href={href}
              onClick={close}
              className="border-b border-stone-100 py-4 text-2xl font-extrabold text-forest-900"
            >
              {label}
            </NextLink>
          ))}
        </nav>
        <div className="mt-8 flex flex-col gap-3">
          <a
            href="#poptavka"
            onClick={close}
            className="flex min-h-12 items-center justify-center rounded-full bg-emerald-700 px-6 text-base font-bold text-white hover:text-white"
          >
            Nezávazná poptávka
          </a>
          <a
            href={company.phone.href}
            className="flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-forest-900/15 px-6 text-base font-bold text-forest-900"
          >
            <IconPhone />
            {company.phone.international}
          </a>
        </div>
      </div>
    </header>
  );
};

export default NavBar;
