import { clients } from '../data/clients';
import { Container } from './ui';

const ClientLogos = ({ className = 'bg-white' }) => (
  <section className={`py-12 md:py-16 ${className}`}>
    <Container>
      <h2 className="text-center text-sm font-bold uppercase tracking-[0.14em] text-stone-500">
        Pracujeme pro města, správce památek i firmy
      </h2>
      <ul className="mt-8 flex flex-wrap justify-center gap-3 *:w-[calc(50%-0.375rem)] sm:*:w-40 lg:*:w-[calc((100%-4.5rem)/7)]">
        {clients.map(({ name, logo, height }) => (
          <li
            key={name}
            className="flex h-28 items-center justify-center rounded-2xl border border-stone-200 bg-white px-4"
          >
            <img src={logo} alt={name} loading="lazy" style={{ height }} className="w-auto max-w-full object-contain" />
          </li>
        ))}
      </ul>
    </Container>
  </section>
);

export default ClientLogos;
