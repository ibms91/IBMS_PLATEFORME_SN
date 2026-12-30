import { useState } from 'react';
import type { ReactNode } from 'react';
import { team } from '@/data/site';

type Choix = { id: string; label: string; image?: string };
type Question = { texte: string; choix: Choix[]; bonne: string; explication: string };

const melanger = <T,>(liste: T[]): T[] =>
  liste.map((v) => [Math.random(), v] as const).sort((a, b) => a[0] - b[0]).map(([, v]) => v);

const bouton = 'mt-3 inline-flex min-h-[48px] items-center rounded-xl bg-[#FF6B00] px-6 font-extrabold text-[#1d0c00]';

function Jeu({ titre, consigne, creer, fin, portraits = false }: {
  titre: string;
  consigne: string;
  creer: () => Question[];
  fin: (score: number, total: number) => ReactNode;
  portraits?: boolean;
}) {
  const [questions, setQuestions] = useState(creer);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [reponse, setReponse] = useState<string | null>(null);
  const total = questions.length;
  const question = questions[index];

  const repondre = (id: string) => {
    if (reponse) return;
    setReponse(id);
    if (id === question.bonne) setScore(score + 1);
  };
  const suivant = () => { setReponse(null); setIndex(index + 1); };
  const rejouer = () => { setQuestions(creer()); setIndex(0); setScore(0); setReponse(null); };

  const couleur = (id: string) => {
    if (!reponse) return 'border-[#7fb4dc] hover:border-white';
    if (id === question.bonne) return portraits ? 'border-[#6fe08c]' : 'border-[#c9f0d2] bg-[#c9f0d2] text-[#0c3b1a]';
    if (id === reponse) return portraits ? 'border-[#ff8a70]' : 'border-[#ffd8cf] bg-[#ffd8cf] text-[#5a1708]';
    return 'border-[#7fb4dc]';
  };

  return (
    <div className="rounded-[30px] bg-[#183C78] p-6 text-white md:p-10">
      <h2 className="text-3xl font-extrabold leading-tight md:text-4xl">{titre}</h2>
      <p className="mb-5 mt-2 text-lg text-[#d3e2f4]">{consigne}</p>
      {question ? (
        <>
          <p className="mb-3 font-extrabold text-[#ffb27a]">Question {index + 1} sur {total}. Score : {score}</p>
          <p className="mb-5 min-h-[2.7em] text-xl font-bold leading-snug md:text-2xl">{question.texte}</p>
          <div className={portraits ? 'grid grid-cols-3 gap-3 md:grid-cols-5' : 'flex flex-wrap gap-3'}>
            {question.choix.map((c) => (
              <button
                key={c.id}
                type="button"
                disabled={reponse !== null}
                onClick={() => repondre(c.id)}
                className={`${portraits ? 'overflow-hidden rounded-2xl border-4 bg-[#0a1f4d] text-sm' : 'min-h-[52px] rounded-xl border-2 px-5 py-2.5 text-left'} font-bold transition-colors ${couleur(c.id)}`}
              >
                {c.image && <img src={c.image} alt="" className="aspect-square w-full object-cover object-[50%_14%]" />}
                <span className={portraits ? 'block px-1.5 py-2.5 leading-tight' : ''}>{c.label}</span>
              </button>
            ))}
          </div>
          <div className="mt-5 min-h-[110px]" role="status">
            {reponse && (
              <>
                <p className="text-lg text-[#e8f1fb]">{reponse === question.bonne ? 'Bravo !' : 'Presque.'} {question.explication}</p>
                <button type="button" onClick={suivant} className={bouton}>{index + 1 < total ? 'Suivant' : 'Voir mon score'}</button>
              </>
            )}
          </div>
        </>
      ) : (
        <div role="status">
          <p className="text-3xl font-extrabold">Ton score : {score} sur {total}</p>
          <p className="mt-3 text-lg text-[#e8f1fb]">{fin(score, total)}</p>
          <button type="button" onClick={rejouer} className={bouton}>Rejouer</button>
        </div>
      )}
    </div>
  );
}

const MODULES: [string, string[], number, string][] = [
  ['« J’aime les réseaux sociaux et je veux animer la page d’une marque. »', ['Community manager', 'Excel avancé', 'Cybersécurité'], 0, 'Le community manager crée les contenus et répond aux clients.'],
  ['« Mon patron me demande des tableaux de bord chaque lundi. »', ['UX design', 'Excel avancé', 'Modélisation et animation 3D'], 1, 'Formules, graphiques et tableaux croisés : c’est le bon module.'],
  ['« Je veux protéger les comptes et le réseau de mon entreprise. »', ['Marketing digital', 'Bureautique', 'Cybersécurité'], 2, 'On y apprend à repérer une attaque et à réagir.'],
  ['« Je dirige un service et je veux gagner du temps avec l’IA. »', ['L’IA pour les hauts cadres et les dirigeants', 'Développeur Fullstack', 'Community manager'], 0, 'Quatre sessions de 3 heures, sur de vrais dossiers.'],
  ['« J’ai une idée de commerce, mais je ne sais pas par où commencer. »', ['Data Analyst', 'Entreprendre avec l’IA', 'Cybersécurité'], 1, 'Étude du marché, offre, prix et communication.'],
];

export function JeuModules() {
  return (
    <Jeu
      titre="Le petit jeu des modules"
      consigne="Un jeune te parle de son projet. Quelle formation IBMS lui conseilles-tu ?"
      creer={() => melanger(MODULES).map(([texte, choix, bonne, explication]) => ({ texte, choix: choix.map((label) => ({ id: label, label })), bonne: choix[bonne], explication }))}
      fin={(score, total) => (score === total ? 'Tu connais nos modules par cœur. Et toi, lequel est fait pour toi ?' : 'Regarde nos modules : l’un d’eux est peut-être fait pour toi.')}
    />
  );
}

const QUI: Record<string, string> = {
  '01': 'Qui dirige IBMS ?',
  '02': 'Qui crée des applications complètes et fait apprendre les machines ?',
  '03': 'Qui est formatrice senior ?',
  '04': 'Qui prépare un doctorat en intelligence artificielle ?',
  '05': 'Qui est développeuse ?',
};

export function JeuEquipe() {
  const joueurs = team.filter((m) => QUI[m.num]);
  return (
    <Jeu
      titre="Qui fait quoi ?"
      consigne="Touche la bonne personne."
      portraits
      creer={() => melanger(joueurs).map((m) => ({ texte: QUI[m.num], choix: melanger(joueurs).map((j) => ({ id: j.num, label: j.name, image: j.image })), bonne: m.num, explication: `${m.name} : ${m.role}.` }))}
      fin={(score, total) => (score === total ? 'Tu connais toute l’équipe. Viens nous voir !' : 'Maintenant, tu nous connais un peu mieux. Viens nous voir !')}
    />
  );
}
