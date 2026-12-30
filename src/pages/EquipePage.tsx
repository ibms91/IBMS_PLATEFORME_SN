import { PageLayout } from '@/components/layout/PageLayout';
import { TeamGrid } from '@/components/ui/TeamCard';
import { JeuEquipe } from '@/components/sections/Jeux';
import { team } from '@/data/site';

export function EquipePage() {
  return (
    <PageLayout
      num="08"
      label="Équipe"
      title={<>Notre <span className="text-ibms-cyan">équipe</span></>}
      intro="Une équipe passionnée qui transforme les idées en solutions innovantes."
    >
      <section className="section-pad bg-white">
        <div className="container-ibms space-y-12">
          <TeamGrid members={team} />
          <JeuEquipe />
        </div>
      </section>
    </PageLayout>
  );
}
