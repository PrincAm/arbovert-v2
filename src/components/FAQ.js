import { faqItems } from '../data/faq';
import { Container, IconChevron, SectionHeading } from './ui';

const FAQ = ({ items = faqItems, title = 'Časté otázky ke kácení stromů' }) => (
  <section className="bg-white py-16 md:py-24">
    <Container className="max-w-4xl!">
      <SectionHeading center eyebrow="Poradna" title={title} />
      <div className="mt-10 divide-y divide-stone-200 border-y border-stone-200">
        {items.map((item) => (
          <details key={item.question} className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-bold text-forest-900 hover:text-emerald-700">
              <h3 className="text-lg font-bold">{item.question}</h3>
              <IconChevron className="h-5 w-5 transition-transform group-open:rotate-180" />
            </summary>
            <p className="pb-6 pr-8 text-base leading-relaxed text-stone-600 md:text-[17px]">{item.answer}</p>
          </details>
        ))}
      </div>
    </Container>
  </section>
);

export default FAQ;
