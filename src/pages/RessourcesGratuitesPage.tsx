import { useEffect, useRef } from 'react';
import type { MouseEvent } from 'react';
import { Navigate, useLocation, useNavigate, useParams } from 'react-router-dom';
import { COURS_SLUGS, monterRessources } from '@/pack/ressources.js';
import '@/pack/ressources.css';

/** « Ressources et cours gratuits » : l'accueil des cours, ou un cours selon l'adresse. */
export function RessourcesGratuitesPage() {
  const { slug = '' } = useParams();
  const zone = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const { hash } = useLocation();
  const connu = slug === '' || COURS_SLUGS.includes(slug);

  useEffect(() => {
    const hote = zone.current;
    if (!hote || !connu) return;
    // Un nœud neuf à chaque cours : les écouteurs du précédent partent avec lui.
    const app = document.createElement('div');
    hote.replaceChildren(app);
    monterRessources(app, slug, hash);
    window.scrollTo(0, 0);
  }, [slug, hash, connu]);

  if (!connu) return <Navigate to="/ressources-gratuites" replace />;

  const suivreLien = (event: MouseEvent<HTMLDivElement>) => {
    const lien = (event.target as HTMLElement).closest('a');
    const adresse = lien?.getAttribute('href');
    if (!adresse?.startsWith('/') || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    navigate(adresse);
  };

  return (
    <div className="pt-[13.75rem] sm:pt-[14.75rem]">
      <div ref={zone} className="pk-res" onClick={suivreLien} />
    </div>
  );
}
