import { Reveal } from '@/components/ui/Reveal';
import { Link } from 'react-router-dom';
import { PartnersMarquee } from '@/components/ui/PartnersMarquee';

export function Partners() {
  return (
    <section id="partenaires" className="bg-white py-10 md:py-14">
      <div className="container-ibms">
        <Reveal>
          <div className="text-center mb-6">
            <div className="label text-ibms-blue mb-2">Partenaires</div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-ibms-ink">
              Ils nous <span className="text-gradient">font confiance.</span>
            </h2>
          </div>
        </Reveal>
      </div>

      <PartnersMarquee />

      <div className="container-ibms">
        <Reveal delay={200}>
          <div className="mt-6 text-center">
            <Link to="/partenaires" className="btn-secondary">Voir tous nos partenaires</Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
