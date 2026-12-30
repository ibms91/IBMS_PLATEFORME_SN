import { useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { INSCRIPTION_URL } from '@/components/ui/RentreeBlock';
import { ORBITE } from '@/pack/orbite.js';
import '@/pack/orbite.css';

const CONTENU = { __html: ORBITE };

/** Le logo au centre et deux cercles de formations qui tournent en sens contraires. */
export function MetiersNumerique() {
  const [pause, setPause] = useState(false);
  return (
    <section
      className="overflow-hidden text-white"
      style={{ background: 'radial-gradient(circle at 28% 46%, #1E84C6 0, #183C78 38%, #0a1f4d 74%)' }}
    >
      <div className="container-ibms grid items-center gap-8 py-12 lg:grid-cols-2">
        <div className="pk-orb">
          <div className={pause ? 'stop' : ''} dangerouslySetInnerHTML={CONTENU} />
        </div>
        <div>
          <h2 className="text-section-title font-extrabold">Les métiers du numérique</h2>
          <p className="mb-7 mt-5 max-w-md text-lg leading-relaxed text-[#dbe8f7]">
            De la bureautique à l’intelligence artificielle, choisissez la formation qui correspond à votre projet, à Thiès, à Dakar ou en ligne.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={INSCRIPTION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[52px] items-center rounded-xl bg-[#FF6B00] px-7 font-extrabold text-[#1d0c00]"
            >
              Je m’inscris
            </a>
            <button
              type="button"
              onClick={() => setPause(!pause)}
              className="inline-flex min-h-[52px] items-center gap-2 rounded-xl border-2 border-white/60 px-5 font-bold text-white"
            >
              {pause ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
              {pause ? 'Reprendre l’animation' : 'Mettre l’animation en pause'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
