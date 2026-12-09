"use client";

import { useState } from 'react';
import emailjs from '@emailjs/browser';
import NextLink from 'next/link';
import { company } from '../data/company';

const inputClass =
  'mt-1.5 w-full rounded-xl border border-stone-300 bg-white px-4 py-3 text-base text-stone-900 placeholder:text-stone-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/25';
const labelClass = 'block text-sm font-bold text-forest-900';

const Field = ({ label, optional = false, children }) => (
  <label className={labelClass}>
    {label}
    {optional && <span className="ml-1 font-normal text-stone-500">(nepovinné)</span>}
    {children}
  </label>
);

const ContactForm = () => {
  const [status, setStatus] = useState('idle');

  const onSubmit = async (event) => {
    event.preventDefault();
    if (status === 'sending') return;
    const fields = Object.fromEntries(new FormData(event.currentTarget));
    const problem = fields.lokalita ? `Místo: ${fields.lokalita}\n\n${fields.problem}` : fields.problem;

    setStatus('sending');
    try {
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE,
        { ...fields, problem, stranka: window.location.pathname },
        process.env.NEXT_PUBLIC_EMAILJS_USER,
      );
      setStatus('sent');
      window.dataLayer?.push({ event: 'generate_lead', form: 'poptavka' });
    } catch {
      setStatus('failed');
    }
  };

  if (status === 'sent') {
    return (
      <div role="status" className="rounded-2xl bg-emerald-50 p-8 text-center">
        <p className="text-2xl font-extrabold text-forest-900">Děkujeme, poptávku máme.</p>
        <p className="mt-3 text-stone-700">
          Ozveme se vám do příštího pracovního dne. Pokud to spěchá, volejte{' '}
          <a href={company.phone.href} className="font-bold text-emerald-700">
            {company.phone.display}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form name="contact" onSubmit={onSubmit} className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field label="Jméno">
          <input name="name" required autoComplete="name" className={inputClass} />
        </Field>
        <Field label="Telefon" optional>
          <input name="telefon" type="tel" autoComplete="tel" placeholder="+420" className={inputClass} />
        </Field>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field label="E-mail">
          <input name="email" type="email" required autoComplete="email" className={inputClass} />
        </Field>
        <Field label="Obec" optional>
          <input name="lokalita" autoComplete="address-level2" placeholder="např. Praha 6" className={inputClass} />
        </Field>
      </div>
      <Field label="Co potřebujete">
        <textarea
          name="problem"
          required
          rows={4}
          placeholder="Např. pokácet smrk u domu, výška asi 15 m, přístup jen přes zahradu."
          className={inputClass}
        />
      </Field>

      <label className="flex items-start gap-3 text-sm text-stone-600">
        {/* The live GTM container (GTM-5V7DRKB) fires its form conversion only after a click on an element with this legacy class. */}
        <input
          type="checkbox"
          name="gdpr"
          value="on"
          required
          className="nextui-checkbox-input mt-0.5 h-5 w-5 shrink-0 rounded border-stone-300 accent-emerald-700"
        />
        <span>
          Souhlasím se{' '}
          <NextLink href="/gdpr" target="_blank" className="font-semibold text-emerald-700 underline">
            zpracováním osobních údajů
          </NextLink>
        </span>
      </label>

      {status === 'failed' && (
        <p role="alert" className="rounded-xl bg-red-50 p-4 text-sm font-semibold text-red-800">
          Poptávku se nepodařilo odeslat. Zkuste to prosím znovu, zavolejte na{' '}
          <a href={company.phone.href} className="text-red-800 underline">
            {company.phone.display}
          </a>{' '}
          nebo napište na{' '}
          <a href={`mailto:${company.email}`} className="text-red-800 underline">
            {company.email}
          </a>
          .
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="flex min-h-13 w-full items-center justify-center rounded-full bg-emerald-700 px-8 py-3.5 text-lg font-bold text-white shadow-lg shadow-emerald-900/20 transition-colors hover:bg-emerald-800 disabled:cursor-wait disabled:opacity-70"
      >
        {status === 'sending' ? 'Odesílám…' : 'Odeslat poptávku'}
      </button>
      <p className="text-center text-sm text-stone-500">Nezávazně a zdarma. Odpovíme do příštího pracovního dne.</p>
    </form>
  );
};

export default ContactForm;
