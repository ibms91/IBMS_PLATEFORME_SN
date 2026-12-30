import type { EventItem } from '@/data/site';

export function EventCard({ event }: { event: EventItem }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-3xl bg-[#eaf4fb]">
      <img src={event.image} alt={event.imageAlt} loading="lazy" className="aspect-[16/10] w-full object-cover object-[50%_25%]" />
      <div className="flex flex-1 flex-col items-start p-6">
        <p className="mb-1.5 font-extrabold text-[#b34700]">{event.when}</p>
        <h3 className="mb-2.5 text-2xl font-extrabold leading-tight text-[#183C78]">{event.title}</h3>
        <p className="mb-5 text-ibms-slateDark">{event.desc}</p>
        <a
          href={event.href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto inline-flex min-h-[48px] items-center rounded-xl bg-[#FF6B00] px-6 font-extrabold text-[#1d0c00]"
        >
          {event.cta}
        </a>
      </div>
    </article>
  );
}
