import Image from 'next/image';
import NextLink from 'next/link';
import { IconArrow } from './ui';

export const serviceCardClass =
  'group flex overflow-hidden rounded-2xl border border-stone-200 bg-white transition-shadow hover:shadow-xl hover:shadow-forest-900/10 sm:flex-col';

export const ServiceCardBody = ({ imageSrc, imageAlt, title, description, linkLabel = 'Více o službě' }) => (
  <>
    <div className="relative w-28 shrink-0 overflow-hidden bg-stone-100 sm:aspect-[4/3] sm:w-auto">
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        sizes="(max-width: 640px) 112px, (max-width: 1024px) 50vw, 290px"
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />
    </div>
    <div className="flex flex-1 flex-col p-4 sm:p-5">
      <h3 className="text-lg font-extrabold leading-snug text-forest-900">{title}</h3>
      <p className="mt-1.5 flex-1 text-[15px] leading-relaxed text-stone-600 sm:mt-2">{description}</p>
      <span className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-emerald-700 sm:mt-4">
        {linkLabel}
        <IconArrow className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </span>
    </div>
  </>
);

const ServiceCard = ({ slug, service }) => (
  <NextLink href={`/sluzby/${slug}`} className={serviceCardClass}>
    <ServiceCardBody
      imageSrc={service.imageSrc}
      imageAlt={service.title}
      title={service.title}
      description={service.description}
    />
  </NextLink>
);

export default ServiceCard;
