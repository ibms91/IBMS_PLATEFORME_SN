import { Link } from 'react-router-dom';
import { Logo } from '@/components/ui/Logo';
import { ArrowUpRight, Phone, Mail, MapPin, ArrowRight, Facebook, Instagram, Music2 } from 'lucide-react';
import { useNewsletter } from '@/hooks/useNewsletter';

const footerNav = [
  {
    title: 'Navigation',
    links: [
      { label: 'Accueil', path: '/' },
      { label: 'À propos', path: '/a-propos' },
      { label: 'Formations', path: '/formations' },
      { label: 'Services & Consultance', path: '/services' },
      { label: 'Projets', path: '/projets' },
{ label: 'Équipe', path: '/equipe' },
    ],
  },
  {
    title: 'Formations',
    links: [
      { label: 'Cybersécurité', path: '/formations/01' },
      { label: 'Développeur Web et IA', path: '/formations/02' },
      { label: 'Développeur Fullstack', path: '/formations/03' },
      { label: 'UX design', path: '/formations/04' },
      { label: 'Data Analyst', path: '/formations/05' },
      { label: 'Marketing digital', path: '/formations/10' },
    ],
  },
  {
    title: 'Ressources',
    links: [
      { label: 'Blog et articles', path: '/blog' },
      { label: 'Cours gratuits et quiz', path: '/ressources-gratuites' },
      { label: 'Guides', path: '/guides' },
      { label: 'Événements', path: '/evenements' },
      { label: 'Partenaires', path: '/partenaires' },
      { label: 'FAQ', path: '/faq' },
      { label: 'Contact', path: '/contact' },
    ],
  },
];

export function Footer() {
  const { email, setEmail, firstName, setFirstName, state, submit } = useNewsletter('Bas de page');

  return (
    <footer className="bg-gradient-navy text-white pt-20 pb-8">
      <div className="container-ibms">
        {/* Top section */}
        <div className="grid grid-cols-12 gap-6 mb-16">
          {/* Logo + description + newsletter */}
          <div className="col-span-12 md:col-span-4">
            <Logo variant="light" />
            <p className="mt-6 text-sm text-white/50 leading-relaxed max-w-xs">
              Façonner l'avenir par la technologie, l'éducation et la collaboration.
              Startup tech de formation et d'innovation.
            </p>
            <div className="mt-6 flex items-center gap-2">
              <div className="h-1.5 w-12 bg-ibms-blue rounded-full" />
              <div className="h-1.5 w-6 bg-ibms-cyan rounded-full" />
              <div className="h-1.5 w-3 bg-white/20 rounded-full" />
            </div>

            {/* Newsletter */}
            <div className="mt-8">
              <div className="label text-white/40 mb-3">Newsletter</div>
              <p className="mb-4 max-w-sm text-sm text-white/80">Les dates de rentrée et les nouvelles formations d’IBMS, une fois par mois.</p>
              {state === 'done' ? (
                <p role="status" className="text-sm font-semibold text-white">C’est noté, merci ! Votre inscription est bien envoyée.</p>
              ) : (
                <form className="max-w-sm space-y-2" onSubmit={submit}>
                  <input
                    type="text"
                    autoComplete="given-name"
                    maxLength={60}
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="Votre prénom (facultatif)"
                    aria-label="Votre prénom (facultatif)"
                    className="w-full rounded-xl border border-white/20 bg-white/5 px-4 py-3 text-base text-white placeholder:text-white/60 focus:border-white/60 focus:outline-none"
                  />
                  <div className="flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 p-1.5 focus-within:border-white/60">
                    <input
                      type="email"
                      required
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Votre adresse e-mail"
                      aria-label="Votre adresse e-mail"
                      className="min-w-0 flex-1 bg-transparent px-2.5 py-1.5 text-base text-white placeholder:text-white/60 focus:outline-none"
                    />
                    <button
                      type="submit"
                      disabled={state === 'sending'}
                      className="group shrink-0 rounded-lg bg-ibms-blue px-4 py-2.5 transition-colors duration-300 hover:bg-ibms-blueLight disabled:opacity-60"
                      aria-label="S’inscrire à la newsletter"
                    >
                      <ArrowRight className="h-4 w-4 text-white transition-transform duration-300 group-hover:translate-x-0.5" strokeWidth={2} />
                    </button>
                  </div>
                </form>
              )}
              {state === 'error' && <p role="alert" className="mt-2 text-sm font-semibold text-white">L’inscription n’est pas partie. Réessayez dans un instant.</p>}
            </div>
          </div>

          {/* Nav columns */}
          <div className="col-span-12 md:col-span-5 grid grid-cols-2 md:grid-cols-3 gap-6">
            {footerNav.map((col) => (
              <div key={col.title}>
                <div className="label text-white/40 mb-4">{col.title}</div>
                <ul className="space-y-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.path}
                        className="group inline-flex items-center gap-1 text-sm text-white/70 transition-colors duration-300 hover:text-ibms-cyan"
                      >
                        {link.label}
                        <ArrowUpRight
                          className="h-3 w-3 opacity-0 -translate-x-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0"
                          strokeWidth={2}
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Contact */}
          <div className="col-span-12 md:col-span-3">
            <div className="label text-white/40 mb-4">Contactez-nous</div>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm text-white/70">
                <Phone className="h-4 w-4 text-ibms-cyan shrink-0" strokeWidth={2} />
                +221 77 396 27 07
              </li>
              <li className="flex items-center gap-2 text-sm text-white/70">
                <Mail className="h-4 w-4 text-ibms-cyan shrink-0" strokeWidth={2} />
                startupibms@gmail.com
              </li>
              <li className="flex items-start gap-2 text-sm text-white/70">
                <MapPin className="h-4 w-4 text-ibms-cyan shrink-0 mt-0.5" strokeWidth={2} />
                <span>
                  Thiès, Angle Serigne Fallou
                  <br />
                  Dakar, Sacré-Cœur
                </span>
              </li>
            </ul>

            {/* Social */}
            <div className="mt-6">
              <div className="label text-white/40 mb-3">Suivez-nous</div>
              <div className="flex items-center gap-3">
                {[
                  { label: 'Facebook', href: 'https://www.facebook.com/ibmsofficiel?mibextid=wwXIfr&mibextid=wwXIfr', icon: Facebook },
                  { label: 'TikTok', href: 'https://www.tiktok.com/@ibmsafrica773962707?_r=1&_t=ZS-98wTVOU7C45', icon: Music2 },
                  { label: 'Instagram', href: 'https://www.instagram.com/ibms_officiel?igsh=OTBzNjNqYTBuMDVq&igsi=OTBzNjNqYTBuMDVq&utm_source=qr', icon: Instagram },
                ].map((social) => {
                  const Icon = social.icon;

                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white/70 transition-all duration-300 hover:border-ibms-blue hover:bg-ibms-blue hover:text-white"
                    >
                      <Icon className="h-4 w-4" strokeWidth={2.2} />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-4 flex-wrap">
            <span className="label text-white/40">IBMS — 2026</span>
            <span className="hidden md:inline h-px w-8 bg-white/20" />
            <span className="label text-white/40">Thiès / Dakar</span>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/mentions-legales" className="label text-white/40 hover:text-ibms-cyan transition-colors duration-300">Mentions légales</Link>
            <Link to="/confidentialite" className="label text-white/40 hover:text-ibms-cyan transition-colors duration-300">Politique de confidentialité</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
