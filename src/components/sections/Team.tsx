import { Reveal } from '@/components/ui/Reveal';
import { TeamGrid } from '@/components/ui/TeamCard';
import { team } from '@/data/site';

export function Team() {
  return (
    <section id="equipe" className="section-pad bg-[#eaf4fb]">
      <div className="container-ibms">
        <Reveal>
          <h2 className="text-section-title font-extrabold text-ibms-ink">
            Notre <span className="text-gradient">équipe</span>
          </h2>
          <p className="mb-10 mt-4 max-w-xl text-base leading-relaxed text-ibms-slateDark md:text-lg">
            Une équipe passionnée qui transforme les idées en solutions innovantes.
          </p>
        </Reveal>
        <TeamGrid members={team} />
      </div>
    </section>
  );
}
