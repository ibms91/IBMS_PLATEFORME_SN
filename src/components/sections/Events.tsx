import { Reveal } from '@/components/ui/Reveal';
import { ArrowLink } from '@/components/ui/ArrowLink';
import { EventCard } from '@/components/ui/EventCard';
import { events } from '@/data/site';

export function Events() {
  return (
    <section id="evenements" className="section-pad bg-white">
      <div className="container-ibms">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <h2 className="text-section-title font-extrabold text-ibms-ink">
              Nos prochains <span className="text-gradient">rendez-vous</span>
            </h2>
          </Reveal>
          <ArrowLink to="/evenements" variant="blue">Voir tous les événements</ArrowLink>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {events.map((event, idx) => (
            <Reveal key={event.title} delay={idx * 100} className="h-full">
              <EventCard event={event} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
