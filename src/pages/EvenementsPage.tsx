import { PageLayout } from '@/components/layout/PageLayout';
import { EventCard } from '@/components/ui/EventCard';
import { events } from '@/data/site';

export function EvenementsPage() {
  return (
    <PageLayout
      num="10"
      label="Événements"
      title={<>Nos prochains <span className="text-ibms-cyan">rendez-vous.</span></>}
      intro="Ateliers, conférences et rencontres organisés par IBMS autour du numérique."
    >
      <section className="section-pad bg-white">
        <div className="container-ibms grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => <EventCard key={event.title} event={event} />)}
        </div>
      </section>
    </PageLayout>
  );
}
