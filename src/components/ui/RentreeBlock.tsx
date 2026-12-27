import { ArrowRight, CalendarDays } from 'lucide-react';

export const INSCRIPTION_URL = 'https://tally.so/r/Nq0240';

type RentreeBlockProps = {
  variant?: 'dark' | 'light';
  className?: string;
};

/** Bloc « Rentrée 2027 » bien visible, avec le bouton d'inscription Tally. */
export function RentreeBlock({ variant = 'dark', className = '' }: RentreeBlockProps) {
  const dark = variant === 'dark';
  return (
    <div
      className={`relative overflow-hidden rounded-2xl border-2 border-ibms-cyan p-5 shadow-xl sm:p-6 ${
        dark ? 'bg-white/10 shadow-black/30 backdrop-blur-sm' : 'bg-gradient-to-r from-ibms-navy via-ibms-blue to-ibms-navy shadow-ibms-blue/20'
      } ${className}`}
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-ibms-blueBright text-white shadow-lg shadow-ibms-navyDark/40">
            <CalendarDays className="h-7 w-7" strokeWidth={2.2} />
          </span>
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-ibms-cyan px-3 py-0.5 text-xs font-extrabold uppercase tracking-widest text-ibms-navy">
              Inscriptions ouvertes
            </span>
            <p className="mt-2 text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
              Rentrée le <span className="text-ibms-cyanLight">18 janvier 2027</span>
            </p>
          </div>
        </div>
        <a
          href={INSCRIPTION_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#ff6a00] px-8 py-4 text-lg font-extrabold sm:text-xl text-white shadow-lg shadow-ibms-navyDark/40 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#ff7d1f]"
        >
          Je m'inscris
          <ArrowRight className="h-6 w-6" strokeWidth={2.5} />
        </a>
      </div>
    </div>
  );
}
