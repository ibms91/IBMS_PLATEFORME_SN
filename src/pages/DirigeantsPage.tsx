import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { PAGE_DIRIGEANTS, monterDiagnostic } from '@/pack/dirigeants.js';
import '@/pack/nouveautes.css';

const CONTENU = { __html: PAGE_DIRIGEANTS };

/** Formation 13 : L'IA pour les hauts cadres et les dirigeants. */
export function DirigeantsPage() {
  const zone = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (zone.current) monterDiagnostic(zone.current);
  }, []);

  return (
    <div className="pt-[13.75rem] sm:pt-[14.75rem]">
      <div ref={zone} className="pk" dangerouslySetInnerHTML={CONTENU} />
      <div className="container-ibms py-10">
        <Link to="/formations" className="inline-flex items-center gap-2 font-semibold text-ibms-blue">
          <ArrowLeft className="h-4 w-4" />
          Toutes les formations
        </Link>
      </div>
    </div>
  );
}
