import { ArticleHeading, ArticleLayout, ArticleSections, articleParagraph } from '../../components/Article';
import FAQ from '../../components/FAQ';
import { JsonLd, PageHero, PhoneButton, QuoteButton } from '../../components/ui';
import { permit } from '../../data/permit';
import { breadcrumbJsonLd, faqJsonLd } from '../../data/schema';

const trail = [{ name: permit.breadcrumb, path: permit.path }];

export const metadata = {
  title: permit.seoTitle,
  description: permit.seoDescription,
  alternates: { canonical: permit.path },
  openGraph: {
    title: permit.seoTitle,
    description: permit.seoDescription,
  },
};

export default function PermitGuide() {
  const { sources, template, help } = permit;

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(trail)} />
      <JsonLd data={faqJsonLd(permit.faq)} />

      <PageHero trail={trail} title={permit.h1} lead={permit.lead}>
        <p className="mt-6 text-sm text-white/75">
          {sources.asOf}:{' '}
          {sources.laws.map((law, index) => (
            <span key={law.href}>
              {index > 0 && ' a '}
              <a href={law.href} target="_blank" rel="noopener" className="text-white underline underline-offset-4 hover:text-brand-lime">
                {law.name}
              </a>
            </span>
          ))}
          .
        </p>
      </PageHero>

      <ArticleLayout>
        <ArticleHeading>{permit.heading}</ArticleHeading>
        <ArticleSections sections={permit.sections} />

        <section className="mt-10 rounded-3xl border border-stone-200 bg-white p-6 md:p-8">
          <h3 className="text-xl font-extrabold text-forest-900 md:text-2xl">{template.heading}</h3>
          <p className={articleParagraph}>{template.intro}</p>
          <pre className="mt-5 overflow-x-auto whitespace-pre-wrap rounded-2xl bg-paper p-5 font-sans text-[15px] leading-relaxed text-stone-800">
            {template.text}
          </pre>
        </section>

        <ArticleSections sections={[help]} />
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <QuoteButton />
          <PhoneButton />
        </div>
      </ArticleLayout>

      <FAQ items={permit.faq} title="Časté otázky k povolení ke kácení" />
    </>
  );
}
