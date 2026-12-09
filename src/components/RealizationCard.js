import Image from 'next/image';
import NextLink from 'next/link';
import { IconPin } from './ui';

const RealizationCard = ({ realization, showExcerpt = false }) => (
  <NextLink
    href={`/realizace/${realization.slug}`}
    className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white transition-shadow hover:shadow-xl hover:shadow-forest-900/10"
  >
    <div className="relative aspect-[3/2] overflow-hidden bg-stone-100">
      <Image
        src={realization.imageSrc}
        alt={realization.title}
        fill
        sizes="(max-width: 768px) 100vw, 370px"
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />
    </div>
    <div className="flex flex-1 flex-col p-5">
      <p className="flex items-center gap-1.5 text-sm font-semibold text-emerald-700">
        <IconPin className="h-4 w-4" />
        {realization.location}
      </p>
      <h3 className="mt-1.5 text-lg font-extrabold leading-snug text-forest-900">{realization.title}</h3>
      {showExcerpt && <p className="mt-2 text-[15px] leading-relaxed text-stone-600">{realization.excerpt}</p>}
    </div>
  </NextLink>
);

export const RealizationGrid = ({ items, showExcerpt = false }) => (
  <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
    {items.map((realization) => (
      <RealizationCard key={realization.slug} realization={realization} showExcerpt={showExcerpt} />
    ))}
  </div>
);

export default RealizationCard;
