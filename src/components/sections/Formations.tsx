import { ArrowRight, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Reveal } from '@/components/ui/Reveal';
import { ArrowLink } from '@/components/ui/ArrowLink';
import { FormatBadge } from '@/components/ui/FormatBadge';
import { formations } from '@/data/site';

// Tout le catalogue est visible d'un coup : 4 formations par ligne sur grand écran.
export function Formations() {
  const dirigeants = formations.find((formation) => formation.num === '13');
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
          {formations.filter((formation) => formation.num !== '13').map((formation) => (
            <li key={formation.num}>
              <Link
                to={`/formations/${formation.num}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-ibms-veil bg-white transition-all duration-300 hover:border-ibms-blue/40 hover:shadow-lg"
              >
                <div className="h-44 overflow-hidden">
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
          ))}
          {dirigeants && (
            <li className="col-span-full">
              <Link
                to={`/formations/${dirigeants.num}`}
                className="group grid overflow-hidden rounded-2xl bg-gradient-to-r from-[#0a1f4d] to-[#1a5796] text-white transition-shadow duration-300 hover:shadow-xl md:grid-cols-[2fr_3fr]"
              >
                <img src={dirigeants.image} alt="" loading="lazy" className="h-56 w-full object-cover md:h-full md:max-h-80" />
                <div className="flex flex-col items-start justify-center p-6 md:p-10">
                  <span className="mb-4 rounded-lg bg-[#FF6B00] px-3 py-1 text-xs font-extrabold text-[#1d0c00]">Nouveau</span>
                  <h3 className="max-w-lg text-2xl font-extrabold leading-tight md:text-3xl">{dirigeants.title}</h3>
                  <p className="mt-3 text-white/85">{dirigeants.duration}</p>
                  <p className="mt-2 text-lg font-extrabold text-[#ffb27a]">{dirigeants.price}</p>
                  <span className="mt-5 flex items-center gap-2 font-bold">
                    Voir le programme
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </li>
          )}
        </ul>
      </div>
    </section>
  );
}
