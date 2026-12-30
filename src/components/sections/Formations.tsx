import { ArrowRight, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Reveal } from '@/components/ui/Reveal';
import { ArrowLink } from '@/components/ui/ArrowLink';
import { FormatBadge } from '@/components/ui/FormatBadge';
import { formations } from '@/data/site';

// Tout le catalogue est visible d'un coup : 4 formations par ligne sur grand écran.
export function Formations() {
  return (
    <section id="formations" className="section-pad bg-ibms-cream">
      <div className="container-ibms">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-6">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="h-px w-12 bg-ibms-blue" />
              <h2 className="label text-xl font-extrabold tracking-wide text-ibms-slate md:text-2xl">CATALOGUE DE FORMATIONS</h2>
            </div>
          </Reveal>
          <ArrowLink to="/formations" variant="blue">Voir le détail des formations</ArrowLink>
        </div>

        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {formations.map((formation, index) => {
            // Une formation seule sur la dernière ligne prend toute la largeur.
            const wide = index === formations.length - 1 && formations.length % 12 === 1;
            return (
            <li key={formation.num} className={wide ? 'sm:col-span-2 lg:col-span-3 xl:col-span-4' : undefined}>
              <Link
                to={`/formations/${formation.num}`}
                className={`group flex h-full flex-col ${wide ? 'sm:flex-row' : ''} overflow-hidden rounded-2xl border border-ibms-veil bg-white transition-all duration-300 hover:border-ibms-blue/40 hover:shadow-lg`}
              >
                <div className={`h-44 overflow-hidden ${wide ? 'sm:h-auto sm:max-h-80 sm:w-2/5 sm:shrink-0' : ''}`}>
                  <img
                    src={formation.image}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-ibms group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="mb-2 text-lg font-extrabold leading-snug text-ibms-ink transition-colors duration-300 group-hover:text-ibms-blue">{formation.title}</h3>
                  <p className="mb-4 text-sm leading-relaxed text-ibms-slateDark">{formation.desc}</p>
                  <div className="mt-auto">
                    <p className="mb-3 flex items-center gap-1 text-xs text-ibms-slate"><Clock className="h-3.5 w-3.5 text-ibms-blue" />{formation.duration}</p>
                    <FormatBadge />
                    <p className="mt-4 text-sm font-extrabold text-ibms-blue">{formation.price}</p>
                    <span className="mt-4 flex items-center gap-2 text-sm font-bold text-ibms-blue">
                      Voir le programme
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>
              </Link>
            </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
