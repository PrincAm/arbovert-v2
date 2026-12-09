import RealizationCard from "../../components/RealizationCard";
import { Container, JsonLd, PageHero } from "../../components/ui";
import { realizations } from "../../data/realizations";
import { breadcrumbJsonLd } from "../../data/schema";

export const metadata = {
  alternates: {
    canonical: "/realizace",
  },
  title: "Realizace kácení stromů a arboristiky - Praha, Šumava | Arbovert",
  description:
    "Ukázky našich prací: kácení stromů v Praze, ošetřování stromů na Šumavě, péče o památné stromy v jižních Čechách. Rizikové kácení, havarijní zásahy, arboristika.",
  openGraph: {
    title: "Realizace kácení stromů a arboristiky - Praha, Šumava | Arbovert",
    description:
      "Ukázky našich prací: kácení stromů v Praze, ošetřování stromů na Šumavě, péče o památné stromy v jižních Čechách. Rizikové kácení, havarijní zásahy.",
    images: [
      {
        url: "https://arbovert.cz/images/service/kaceni.jpg",
        width: 800,
        height: 600,
        alt: "Realizace arboristických prací",
      },
    ],
  },
};

const trail = [{ name: "Realizace", path: "/realizace" }];

export default function RealizacePage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(trail)} />
      <PageHero
        trail={trail}
        title="Realizace kácení a ošetřování stromů"
        lead="Ukázky naší práce z Prahy, středních a jižních Čech. Rizikové kácení, havarijní zásahy i péče o památné stromy."
      />
      <section className="bg-paper py-12 md:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {realizations.map((realization) => (
              <RealizationCard key={realization.slug} realization={realization} showExcerpt />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
