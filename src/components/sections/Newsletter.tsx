import { Reveal } from '@/components/ui/Reveal';
import { ArrowRight } from 'lucide-react';
import { useNewsletter } from '@/hooks/useNewsletter';

export function Newsletter() {
  const { email, setEmail, firstName, setFirstName, state, submit } = useNewsletter('Accueil');
  const field = 'w-full bg-white/10 border border-white/40 rounded-xl px-5 py-3.5 text-base text-white placeholder:text-white/80 focus:outline-none focus:border-white transition-colors duration-300';

  return (
    <section className="section-pad bg-white">
      <div className="container-ibms">
        <Reveal>
          <div className="relative rounded-3xl bg-gradient-ibms p-8 md:p-16 overflow-hidden">
            {/* Decorative */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl" aria-hidden="true" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-ibms-cyan/10 rounded-full blur-3xl" aria-hidden="true" />

            <div className="relative grid grid-cols-12 gap-6 items-center">
              <div className="col-span-12 md:col-span-7">
                <div className="label text-white/70 mb-4">Passez à l’action</div>
                <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
                  Votre prochaine compétence commence aujourd’hui.
                </h2>
                <p className="text-base text-white/90 max-w-md">
                  Recevez la newsletter IBMS : les dates de rentrée et les nouvelles formations, une fois par mois.
                </p>
              </div>
              <div className="col-span-12 md:col-span-5">
                {state === 'done' ? (
                  <p role="status" className="text-lg font-semibold text-white">C’est noté, merci ! Votre inscription est bien envoyée.</p>
                ) : (
                  <form className="flex flex-col gap-3" onSubmit={submit}>
                    <input
                      type="text"
                      autoComplete="given-name"
                      maxLength={60}
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="Votre prénom (facultatif)"
                      aria-label="Votre prénom (facultatif)"
                      className={field}
                    />
                    <input
                      type="email"
                      required
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Votre adresse e-mail"
                      aria-label="Votre adresse e-mail"
                      className={field}
                    />
                    <button
                      type="submit"
                      disabled={state === 'sending'}
                      className="group inline-flex items-center justify-center gap-2 bg-white px-6 py-3.5 text-sm font-semibold text-ibms-blue rounded-xl transition-all duration-300 ease-ibms hover:gap-3 hover:bg-ibms-cream disabled:opacity-60"
                    >
                      {state === 'sending' ? 'Envoi...' : 'S’inscrire à la newsletter'}
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={2} />
                    </button>
                  </form>
                )}
                {state === 'error' && <p role="alert" className="mt-3 text-sm font-semibold text-white">L’inscription n’est pas partie. Réessayez dans un instant.</p>}
                <p className="mt-3 text-xs text-white/80">
                  Votre adresse sert uniquement à la newsletter. Désinscription quand vous voulez, en nous écrivant.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
