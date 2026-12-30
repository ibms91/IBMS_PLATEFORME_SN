import { useEffect, useRef } from 'react';

type ShadowEmbedProps = {
  /** Styles et HTML du bloc, isolés du reste du site. */
  html: string;
  /** Rend le bloc interactif. Peut renvoyer une fonction de nettoyage. */
  init?: (root: ShadowRoot) => void | (() => void);
  className?: string;
};

/** Affiche un bloc HTML autonome dans un shadow DOM : ses styles ne touchent pas ceux du site. */
export function ShadowEmbed({ html, init, className = '' }: ShadowEmbedProps) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const root = el.shadowRoot ?? el.attachShadow({ mode: 'open' });
    root.innerHTML = html;
    const cleanup = init?.(root);

    // Liens internes au bloc (#paiement, #diag…)
    const onClick = (event: Event) => {
      const link = (event.target as Element).closest?.('a[href^="#"]');
      const target = link && root.getElementById(link.getAttribute('href')!.slice(1));
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    };
    root.addEventListener('click', onClick);

    return () => {
      root.removeEventListener('click', onClick);
      cleanup?.();
    };
  }, [html, init]);

  return <div ref={host} className={`scroll-mt-52 ${className}`} />;
}
