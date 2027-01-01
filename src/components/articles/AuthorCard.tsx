import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

type Author = { photo?: string; page: string; fr: string; en: string };

// Pour ajouter la photo : la ranger dans public/assets/images/equipe et donner son adresse dans « photo ».
// Sans photo, la fiche affiche les initiales.
const authors: Record<string, Author> = {
  'Mouhamed Ndiaye': {
    page: '/#mot-du-ceo',
    fr: 'Il pilote la vision stratégique d’IBMS et accompagne le développement de l’entreprise autour de l’informatique, de la formation et de l’innovation numérique.',
    en: 'He leads the strategic vision of IBMS and supports the growth of the company in computing, training and digital innovation.',
  },
};

export function AuthorCard({ name, role, lang }: { name: string; role?: string; lang: 'fr' | 'en' }) {
  const author = authors[name];
  if (!author) return null;
  const initials = name.split(' ').map((word) => word[0]).join('');
  return (
    <aside className="mx-auto mb-20 max-w-[42.5rem] px-5 md:mb-28 md:px-8 lg:px-0" aria-label={lang === 'fr' ? "L'auteur" : 'The author'}>
      <div className="flex flex-col gap-6 border-y border-ibms-ink/15 py-8 sm:flex-row sm:items-start sm:gap-8">
        {author.photo ? (
          <img src={author.photo} alt={name} loading="lazy" className="h-28 w-28 shrink-0 rounded-full object-cover object-top" />
        ) : (
          <span aria-hidden="true" className="flex h-28 w-28 shrink-0 items-center justify-center rounded-full bg-ibms-blue font-serif text-5xl text-white">{initials}</span>
        )}
        <div>
          <p className="font-serif text-3xl leading-tight text-ibms-ink">{name}</p>
          {role && <p className="mt-1 font-bold text-ibms-blue">{role}</p>}
          <p className="mt-3 font-reading text-lg leading-relaxed text-ibms-ink">{author[lang]}</p>
          <Link to={author.page} className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-ibms-blue hover:underline">
            {lang === 'fr' ? 'Lire le mot du CEO' : "Read the CEO's message (in French)"}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </aside>
  );
}
