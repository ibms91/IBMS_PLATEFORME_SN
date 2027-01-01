import { useNewsletter } from '@/hooks/useNewsletter';
import { ArrowRight } from 'lucide-react';

const texts = {
  fr: {
    title: 'La newsletter IBMS',
    intro: "Les dates de rentrée et les nouvelles formations d'IBMS, une fois par mois.",
    firstName: 'Ton prénom (facultatif)',
    label: 'Ton adresse e-mail',
    send: "S'inscrire",
    sending: 'Envoi...',
    done: "C'est noté, merci ! Ton inscription est bien envoyée.",
    error: "L'inscription n'est pas partie. Réessaie dans un instant.",
    note: 'Ton adresse sert uniquement à cet envoi. Tu peux te désinscrire quand tu veux, en nous écrivant.',
  },
  en: {
    title: 'The IBMS newsletter',
    intro: 'Intake dates and new IBMS courses, once a month.',
    firstName: 'Your first name (optional)',
    label: 'Your email address',
    send: 'Sign up',
    sending: 'Sending...',
    done: 'Thank you! Your sign-up has been sent.',
    error: 'Your sign-up was not sent. Please try again in a moment.',
    note: 'Your address is used only for this. You can unsubscribe at any time by writing to us.',
  },
};

export function ArticleNewsletter({ lang, source }: { lang: 'fr' | 'en'; source: string }) {
  const { email, setEmail, firstName, setFirstName, state, submit } = useNewsletter(source, lang);
  const t = texts[lang];
  const field = 'h-14 min-w-0 flex-none rounded-full sm:flex-1 bg-white px-6 text-base text-ibms-ink placeholder:text-ibms-slate focus:outline-none focus:ring-4 focus:ring-white/40';

  return (
    <section className="bg-ibms-blue px-5 py-16 text-white md:px-8 md:py-20">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-balance font-serif text-4xl leading-tight md:text-6xl">{t.title}</h2>
        <p className="mx-auto mt-4 max-w-xl text-lg">{t.intro}</p>
        {state === 'done' ? (
          <p role="status" className="mt-8 text-xl font-semibold">{t.done}</p>
        ) : (
          <form onSubmit={submit} className="mx-auto mt-8 flex max-w-2xl flex-col gap-3">
            <div className="flex flex-col gap-3 sm:flex-row">
            <input
              type="text"
              autoComplete="given-name"
              maxLength={60}
              value={firstName}
              onChange={(event) => setFirstName(event.target.value)}
              placeholder={t.firstName}
              aria-label={t.firstName}
              className={field}
            />
            <input
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder={t.label}
              aria-label={t.label}
              className={field}
            />
            </div>
            <button type="submit" disabled={state === 'sending'} className="inline-flex sm:self-center h-14 items-center justify-center gap-2 rounded-full bg-ibms-ink px-7 font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-60">
              {state === 'sending' ? t.sending : t.send}
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        )}
        {state === 'error' && <p role="alert" className="mt-4 font-semibold">{t.error}</p>}
        <p className="mt-5 text-sm text-white/85">{t.note}</p>
      </div>
    </section>
  );
}
