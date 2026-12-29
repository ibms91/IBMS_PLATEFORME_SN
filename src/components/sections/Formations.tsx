import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Reveal } from '@/components/ui/Reveal';
import { ArrowLink } from '@/components/ui/ArrowLink';
import { FormatBadge } from '@/components/ui/FormatBadge';
import { formations } from '@/data/site';

export function Formations() {
  const trackRef = useRef<HTMLUListElement>(null);
  const [progress, setProgress] = useState({ start: true, end: false });

  const update = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    setProgress({
      start: track.scrollLeft < 8,
      end: track.scrollLeft + track.clientWidth > track.scrollWidth - 8,
    });
  }, []);

  useEffect(() => {
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [update]);

  const move = (direction: 1 | -1) => {
    const track = trackRef.current;
    const card = track?.querySelector('li');
    if (!track || !card) return;
    const step = card.offsetWidth + 24;
    const visible = Math.max(1, Math.floor(track.clientWidth / step));
    track.scrollBy({ left: direction * step * visible, behavior: 'smooth' });
  };

  const arrowClass =
    'flex h-11 w-11 items-center justify-center rounded-full border border-ibms-blue text-ibms-blue transition-colors duration-300 hover:bg-ibms-blue hover:text-white disabled:pointer-events-none disabled:border-ibms-veil disabled:text-ibms-slate/50';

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
          <div className="flex items-center gap-6">
            <ArrowLink to="/formations" variant="blue">Voir le catalogue complet</ArrowLink>
            <div className="hidden gap-2 sm:flex">
              <button type="button" onClick={() => move(-1)} disabled={progress.start} aria-label="Formations précédentes" className={arrowClass}>
                <ArrowLeft className="h-5 w-5" />
              </button>
              <button type="button" onClick={() => move(1)} disabled={progress.end} aria-label="Formations suivantes" className={arrowClass}>
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        <Reveal>
          <ul
            ref={trackRef}
            onScroll={update}
            className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-6 pt-1 [scrollbar-color:#0A4D9C_#E3E8EE] [scrollbar-width:thin]"
          >
            {formations.map((formation) => (
              <li key={formation.num} className="w-[82%] shrink-0 snap-start sm:w-[320px] lg:w-[calc((100%-3rem)/3)]">
                <Link
                  to={`/formations/${formation.num}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-ibms-veil bg-white transition-all duration-300 hover:border-ibms-blue/40 hover:shadow-lg"
                >
                  <div className="relative h-52 overflow-hidden">
                    <img
                      src={formation.image}
                      alt={formation.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-ibms group-hover:scale-105"
                    />
                    <span className="label absolute left-3 top-3 rounded-lg bg-white px-3 py-1.5 text-ibms-blue">{formation.category}</span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="mb-2 text-xl font-extrabold text-ibms-ink transition-colors duration-300 group-hover:text-ibms-blue">{formation.title}</h3>
                    <p className="mb-4 text-sm leading-relaxed text-ibms-slateDark">{formation.desc}</p>
                    <div className="mt-auto">
                      <div className="mb-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-ibms-slate">
                        <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5 text-ibms-blue" />{formation.duration}</span>
                      </div>
                      <FormatBadge />
                      <p className="mt-4 text-sm font-extrabold text-ibms-blue">{formation.price}</p>
                      <span className="mt-5 flex items-center gap-2 text-sm font-bold text-ibms-blue">
                        Voir le programme
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </span>
                    </div>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
