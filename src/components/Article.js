import { Container } from './ui';
import QuoteAside from './QuoteAside';

export const ArticleLayout = ({ children }) => (
  <section className="bg-paper py-12 md:py-20">
    <Container>
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-14">
        <div className="min-w-0">{children}</div>
        <div>
          <QuoteAside />
        </div>
      </div>
    </Container>
  </section>
);

export const ArticleHeading = ({ children }) => (
  <h2 className="text-2xl font-extrabold leading-tight text-forest-900 md:text-[2rem]">{children}</h2>
);

export const ArticleSections = ({ sections }) =>
  sections.map(({ heading, paragraphs }) => (
    <section key={heading} className="mt-10">
      <h3 className="text-xl font-extrabold text-forest-900 md:text-2xl">{heading}</h3>
      {paragraphs.map((paragraph) => (
        <p key={paragraph} className="mt-3 text-[17px] leading-relaxed text-stone-700">
          {paragraph}
        </p>
      ))}
    </section>
  ));

export const articleParagraph = 'mt-4 text-[17px] leading-relaxed text-stone-700';
export const articleLead = 'mt-4 text-xl font-bold leading-relaxed text-forest-900';
