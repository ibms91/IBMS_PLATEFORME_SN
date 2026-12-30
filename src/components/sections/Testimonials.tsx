import { Reveal } from '@/components/ui/Reveal';
import { testimonials } from '@/data/site';

export function Testimonials() {
  const [principal, ...autres] = testimonials;
  return (
    <section className="section-pad bg-white">
      <div className="container-ibms">
        <Reveal>
          <h2 className="mb-10 text-section-title font-extrabold text-ibms-ink">
            Ce qu’ils <span className="text-gradient">disent.</span>
          </h2>
        </Reveal>
        <div className="grid gap-6 lg:grid-cols-[1.25fr_1fr] lg:grid-rows-2">
          <figure className="flex flex-col items-start justify-center gap-6 rounded-[28px] bg-[#183C78] p-7 text-white md:p-12 lg:row-span-2">
            <img src={principal.image} alt="" loading="lazy" className="h-40 w-40 rounded-full object-cover md:h-[200px] md:w-[200px]" />
            <blockquote className="text-2xl font-bold leading-snug tracking-tight md:text-[1.8rem]">«&nbsp;{principal.text}&nbsp;»</blockquote>
            <figcaption>
              <div className="text-xl font-bold">{principal.name}</div>
              <div className="text-[#cfe0f3]">{principal.role}</div>
            </figcaption>
          </figure>
          {autres.map((t) => (
            <figure key={t.name} className="flex flex-col justify-center gap-5 rounded-[28px] bg-[#eaf4fb] p-7 md:p-8">
              <figcaption className="flex items-center gap-5">
                <img src={t.image} alt="" loading="lazy" className="h-24 w-24 shrink-0 rounded-full object-cover" />
                <div>
                  <div className="text-xl font-bold leading-snug text-ibms-ink">{t.name}</div>
                  <div className="text-ibms-slateDark">{t.role}</div>
                </div>
              </figcaption>
              <blockquote className="text-lg leading-relaxed text-ibms-ink">«&nbsp;{t.text}&nbsp;»</blockquote>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
