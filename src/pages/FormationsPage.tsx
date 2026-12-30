
import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  Search,
  X,
} from 'lucide-react';
import { PageLayout } from '@/components/layout/PageLayout';
import { Reveal } from '@/components/ui/Reveal';
import { JeuModules } from '@/components/sections/Jeux';
import { FormatBadge } from '@/components/ui/FormatBadge';
import { RentreeBlock, INSCRIPTION_URL } from '@/components/ui/RentreeBlock';
import { formations, trainingProjects, PAIEMENT_2027, COACH_2027 } from '@/data/site';

export function FormationsPage() {
  const [query, setQuery] = useState('');
  const filtered = formations.filter(
    (f) =>
      f.title.toLowerCase().includes(query.toLowerCase()) ||
      f.desc.toLowerCase().includes(query.toLowerCase())
  );

  const resetFilters = () => setQuery('');

  return (
    <PageLayout
      num="03"
      label="Formations"
      title={
        <>
          Les compétences pour le{' '}
          <span className="text-ibms-cyan">monde de demain.</span>
        </>
      }
      highlight={<RentreeBlock variant="dark" />}
      intro="Des programmes structurants et certifiants, conçus pour répondre aux besoins réels du marché et accompagner chaque talent vers l'excellence."
    >
      <section className="section-pad bg-white">
        <div className="container-ibms">

          {/* Recherche et filtres */}
          <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ibms-slate" />

              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Rechercher une formation..."
                className="w-full rounded-xl border border-ibms-veil bg-ibms-cream py-3 pl-11 pr-4 text-sm text-ibms-ink placeholder:text-ibms-slate focus:border-ibms-blue focus:outline-none"
              />
            </div>

            {query && (
              <button
                onClick={resetFilters}
                className="inline-flex items-center gap-1 rounded-xl border border-ibms-veil px-3 py-3 text-sm text-ibms-slate hover:text-ibms-blue"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <p className="mb-6 rounded-xl bg-ibms-light px-4 py-3 text-sm font-semibold text-ibms-ink">
            {PAIEMENT_2027}. {COACH_2027}
          </p>

          <div className="mb-6 text-sm text-ibms-slate">
            {filtered.length} formation{filtered.length > 1 ? 's' : ''}
          </div>

          {/* Liste des formations */}
          {filtered.length === 0 ? (
            <div className="py-20 text-center">
              <p className="text-lg font-semibold text-ibms-ink">
                Aucune formation ne correspond à votre recherche.
              </p>

              <button
                onClick={resetFilters}
                className="mt-4 text-sm font-bold text-ibms-blue"
              >
                Réinitialiser les filtres
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((f, idx) => (
                <Reveal key={f.num} delay={idx * 80}>
                  <div className="group h-full overflow-hidden rounded-2xl border border-ibms-veil bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">

                    {/* Image */}
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={f.image}
                        alt={f.title}
                        className="h-full w-full object-cover transition-transform duration-700 ease-ibms group-hover:scale-105"
                        loading="lazy"
                      />

                      <div className="absolute left-3 top-3 bg-white/90 px-3 py-1 backdrop-blur-sm">
                        <span className="label text-ibms-blue">
                          {f.category}
                        </span>
                      </div>
                    </div>

                    {/* Informations */}
                    <div className="p-6">
                      <div className="mb-3 flex items-center gap-2">
                        <span className="label text-ibms-slate">
                          {f.num}
                        </span>
                        <span className="h-px w-6 bg-ibms-veil" />
                      </div>

                      <h3 className="mb-2 text-xl font-bold text-ibms-ink transition-colors duration-300 group-hover:text-ibms-blue">
                        {f.title}
                      </h3>

                      <p className="mb-4 text-sm leading-relaxed text-ibms-slate">
                        {f.desc}
                      </p>

                      <div className="flex flex-wrap items-center gap-4 text-xs text-ibms-slate">
                        <span className="flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5" />
                          {f.duration}
                        </span>

                        <FormatBadge />
                      </div>

                      <p className="mt-4 text-sm font-extrabold text-ibms-blue">{f.price}</p>

                      {/* Boutons d'action */}
                      <div className="mt-6 flex flex-wrap items-center gap-3">
                        <Link
                          to={`/formations/${f.num}`}
                          className="inline-flex items-center gap-2 rounded-xl border border-ibms-blue px-4 py-3 text-sm font-semibold text-ibms-blue transition-colors hover:bg-ibms-blue hover:text-white"
                        >
                          En savoir plus
                          <ArrowRight className="h-4 w-4" />
                        </Link>

                        <a
                          href={INSCRIPTION_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-primary inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold"
                        >
                          S'inscrire
                          <ArrowRight className="h-4 w-4" />
                        </a>
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="bg-white pb-20 md:pb-28">
        <div className="container-ibms"><JeuModules /></div>
      </section>

      {/* Projets réalisés */}
      <section id="projets-realises" className="section-pad bg-ibms-cream">
        <div className="container-ibms">
          <div className="mb-10 max-w-3xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="label text-ibms-blue">Sur le terrain</span>
              <span className="h-px w-12 bg-ibms-blue" />
              <span className="label text-ibms-slate">Nos réalisations</span>
            </div>

            <h2 className="text-3xl font-extrabold text-ibms-ink md:text-4xl">
              Nos projets de formation.
            </h2>

            <p className="mt-4 text-base leading-relaxed text-ibms-slateDark">
              Des programmes construits avec des partenaires pour transmettre
              des compétences numériques concrètes, de la programmation au
              marketing digital.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {trainingProjects.map((project, index) => (
              <Reveal key={project.title} delay={index * 70}>
                <Link
                  to={`/formations/projets/${project.slug}`}
                  className="group block h-full overflow-hidden rounded-2xl border border-ibms-veil bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="relative h-52 overflow-hidden">
                    <img
                      src={project.image}
                      alt={`Projet de formation ${project.title}`}
                      className="h-full w-full object-cover transition-transform duration-700 ease-ibms group-hover:scale-105"
                      loading="lazy"
                    />

                    <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-ibms-blue shadow-sm">
                      {project.theme}
                    </span>
                  </div>

                  <div className="p-6">
                    <div className="mb-3 flex items-center justify-between">
                      <span className="label text-ibms-slate">
                        Projet de formation
                      </span>
                      <ArrowUpRight className="h-5 w-5 text-ibms-slate transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ibms-blue" />
                    </div>

                    <h3 className="mb-3 text-xl font-extrabold text-ibms-ink">
                      {project.title}
                    </h3>

                    <p className="text-sm leading-relaxed text-ibms-slateDark">
                      {project.desc}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
