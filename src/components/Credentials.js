import Image from 'next/image';

const credentials = [
  {
    href: 'https://www.eac-arboriculture.com/eac-intro.aspx',
    src: '/images/etw.png',
    alt: 'European Tree Worker',
    title: 'Evropská certifikace ETW',
    text: 'European Tree Worker',
  },
  {
    href: 'https://szkt.cz/',
    src: '/images/szkt.svg',
    alt: 'SZKT',
    title: 'Členové SZKT',
    text: 'Společnost pro zahradní a krajinářskou tvorbu',
  },
];

const Credentials = ({ className = '' }) => (
  <div className={`grid grid-cols-1 gap-3 sm:grid-cols-2 ${className}`}>
    {credentials.map(({ href, src, alt, title, text }) => (
      <a
        key={href}
        href={href}
        target="_blank"
        rel="noopener"
        className="flex items-center gap-4 rounded-2xl border border-stone-200 bg-white p-4 hover:border-emerald-600"
      >
        <Image src={src} width={64} height={64} alt={alt} className="h-14 w-16 shrink-0 object-contain" />
        <span>
          <span className="block font-extrabold text-forest-900">{title}</span>
          <span className="block text-sm text-stone-600">{text}</span>
        </span>
      </a>
    ))}
  </div>
);

export default Credentials;
