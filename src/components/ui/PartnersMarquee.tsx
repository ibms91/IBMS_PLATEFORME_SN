import { partners } from '@/data/site';

/** Bande de logos partenaires qui défile en continu, comme un film. */
export function PartnersMarquee() {
  return (
    <div className="group overflow-hidden motion-reduce:overflow-x-auto [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]">
      <div className="flex w-max animate-marquee items-center group-hover:[animation-play-state:paused]">
        {[0, 1, 2, 3].map((copy) => (
          <ul key={copy} aria-hidden={copy > 0} className="flex shrink-0 items-center">
            {partners.map((partner) => (
              <li key={partner.name} className="flex h-24 w-44 shrink-0 items-center justify-center px-5 md:h-32 md:w-64 md:px-8">
                <img src={partner.image} alt={copy === 0 ? partner.name : ''} className="max-h-full max-w-full object-contain" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
