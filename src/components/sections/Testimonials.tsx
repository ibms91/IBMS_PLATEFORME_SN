import { Reveal } from '@/components/ui/Reveal';
import { Quote } from 'lucide-react';
import { testimonials } from '@/data/site';

// Cadrage vertical de chaque portrait, pour garder le visage bien visible.
const photoPosition: Record<string, string> = {
  'M. Diome': 'center 16%',
  'Aminata Diop': 'center 32%',
  'Ousmane Taha Niang': 'center 24%',
};

export function Testimonials() {
  return (
    <section className="section-pad bg-ibms-light">
      <div className="container-ibms">
        <Reveal>
          <div className="text-center mb-12 md:mb-16">
            <div className="label text-ibms-blue mb-4">Témoignages</div>
            <h2 className="text-section-title font-extrabold text-ibms-ink">
              Ce qu’ils <span className="text-gradient">disent.</span>
            </h2>
          </div>
        </Reveal>

        <div className="mx-auto grid max-w-md grid-cols-1 gap-8 md:max-w-none md:grid-cols-3 md:gap-6 lg:gap-8">
          {testimonials.map((t, idx) => (
            <Reveal key={t.name} delay={idx * 100} className="h-full">
              <figure className="group flex h-full flex-col rounded-[28px] bg-white p-3 shadow-lg shadow-ibms-navy/10 transition-all duration-500 ease-ibms hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-ibms-navy/20">
                <div className="relative">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[20px] bg-gradient-ibms">
                    <img
                      src={t.image}
                      alt={t.name}
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-ibms group-hover:scale-105"
                      style={{ objectPosition: photoPosition[t.name] ?? 'center' }}
                      loading="lazy"
                      onError={(event) => {
                        event.currentTarget.hidden = true;
                      }}
                    />
                    <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-ibms-navyDark/95 via-ibms-navyDark/60 to-transparent" />
                    <figcaption className="absolute inset-x-0 bottom-0 p-5 pr-20">
                      <div className="text-lg font-bold leading-tight text-white">{t.name}</div>
                      <div className="mt-1 text-sm text-white/85">{t.role}</div>
                    </figcaption>
                  </div>
                  <div className="absolute -bottom-6 right-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-ibms text-white shadow-lg shadow-ibms-blue/30 ring-4 ring-white">
                    <Quote className="h-6 w-6" strokeWidth={2} aria-hidden="true" />
                  </div>
                </div>
                <blockquote className="flex-1 px-4 pb-6 pt-10 text-base leading-relaxed text-ibms-ink lg:text-[17px]">
                  « {t.text} »
                </blockquote>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
