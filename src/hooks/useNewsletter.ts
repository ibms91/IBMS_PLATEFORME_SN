import { useState } from 'react';
import type { FormEvent } from 'react';
import emailjs from '@emailjs/browser';

// Une inscription = un e-mail envoyé à IBMS, avec le même service que le formulaire de contact.
// Utilisé par les trois formulaires : accueil, bas de page et articles.
export function useNewsletter(source: string, lang: 'fr' | 'en' = 'fr') {
  const [email, setEmail] = useState('');
  const [firstName, setFirstName] = useState('');
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (state === 'sending') return;
    setState('sending');
    const name = firstName.trim();
    try {
      await emailjs.send(
        'service_kmdjs9s',
        'template_7thqxfa',
        {
          name: name || 'Inscription newsletter',
          email: email.trim(),
          project: 'Newsletter',
          message: `Nouvelle inscription à la newsletter. Prénom : ${name || 'non donné'}. E-mail : ${email.trim()}. Langue : ${lang}. Page : ${source}`,
        },
        { publicKey: 'mQztiLH4V-2sqb4j0' },
      );
      setEmail('');
      setFirstName('');
      setState('done');
    } catch {
      setState('error');
    }
  };

  return { email, setEmail, firstName, setFirstName, state, submit };
}
