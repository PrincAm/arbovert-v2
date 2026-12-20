import { company, openingHoursText } from '../data/company';
import ContactForm from './ContactForm';
import { Container, IconMail, IconPhone, SectionHeading } from './ui';

const steps = [
  'Ozveme se vám do příštího pracovního dne.',
  'Strom si zdarma prohlédneme na místě.',
  'Dostanete nezávaznou cenovou nabídku.',
];

const ContactSection = () => (
  <section id="poptavka" className="bg-forest-900 py-16 md:py-24">
    <Container>
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        <div className="text-white">
          <SectionHeading
            onDark
            eyebrow="Nezávazná poptávka"
            title="Popište nám strom. Prohlídka a nabídka jsou zdarma."
          />
          <ol className="mt-8 space-y-4">
            {steps.map((step, index) => (
              <li key={step} className="flex items-start gap-4 text-lg text-white/90">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-lime text-sm font-extrabold text-forest-950">
                  {index + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
          <div className="mt-10 border-t border-white/15 pt-8">
            <p className="text-sm font-bold uppercase tracking-[0.12em] text-brand-lime">Raději zavoláte?</p>
            <a
              href={company.phone.href}
              className="mt-3 flex items-center gap-3 text-3xl font-extrabold text-white hover:text-brand-lime md:text-4xl"
            >
              <IconPhone className="h-7 w-7 text-brand-lime" />
              {company.phone.international}
            </a>
            <p className="mt-2 text-white/70">
              {company.contactPerson}, certifikovaný arborista. {openingHoursText}.
            </p>
            <a
              href={`mailto:${company.email}`}
              className="mt-4 inline-flex items-center gap-2.5 text-lg font-semibold text-white hover:text-brand-lime"
            >
              <IconMail className="h-5 w-5 text-brand-lime" />
              {company.email}
            </a>
          </div>
        </div>
        <div className="rounded-3xl bg-white p-6 shadow-2xl shadow-black/30 md:p-9">
          <ContactForm />
        </div>
      </div>
    </Container>
  </section>
);

export default ContactSection;
