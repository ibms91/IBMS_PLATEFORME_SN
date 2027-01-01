import { Fragment, useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Reveal } from '@/components/ui/Reveal';
import { ArrowLeft, ArrowRight, Check, Download, Languages, Link2, Linkedin, Pause, Play, Square } from 'lucide-react';
import { articlePath, articles, type Article } from '@/data/site';
import { AuthorCard } from '@/components/articles/AuthorCard';
import { ArticleNewsletter } from '@/components/articles/ArticleNewsletter';
import { articleExtras } from '@/data/articleExtras';

const IMAGE = /^!\[(.*?)\]\((.*)\)$/;
const STEP = /^(\d)\. (.*)$/;
const column = 'mx-auto max-w-[42.5rem] px-5 md:px-8 lg:px-0';

// Les photos Pexels sont demandées à la bonne taille selon leur place dans la page.
const photo = (src: string, width: number) => src.replace(/([?&]w=)\d+/, `$1${width}`);

// Espaces insécables : pas de « ? » seul en début de ligne, ni de « 50 000 » coupé en deux.
const fr = (text: string) => text.replace(/ ([?!:;»%])/g, '\u00a0$1').replace(/« /g, '«\u00a0').replace(/(\d) (?=\d{3}\b)/g, '$1\u00a0');

type Lang = 'fr' | 'en';

const labels = {
  fr: { by: 'Par', read: 'de lecture', copy: 'Copier le lien', copied: 'Lien copié', courses: 'Voir les formations IBMS', back: 'Retour au blog', next: 'Articles liés', other: 'Read in English', listen: "Écouter l'article", pause: 'Pause', resume: 'Reprendre', stop: 'Arrêter', noVoice: "La lecture ne marche pas sur ce navigateur. Essaie avec Chrome ou Safari.", download: "Télécharger l'article (PDF)", linkedin: "Résumé copié. S'il n'apparaît pas dans LinkedIn, il suffit de le coller." },
  en: { by: 'By', read: 'read', copy: 'Copy link', copied: 'Link copied', courses: 'See IBMS courses', back: 'Back to the blog', next: 'Related articles (in French)', other: 'Lire en français', listen: 'Listen to the article', pause: 'Pause', resume: 'Resume', stop: 'Stop', noVoice: 'Audio does not work in this browser. Try Chrome or Safari.', download: 'Download the article (PDF)', linkedin: 'Summary copied. If it does not appear in LinkedIn, just paste it.' },
};

// Les espaces insécables ne concernent que le français.
const typo = (text: string, lang: Lang) => (lang === 'fr' ? fr(text) : text);

// « Titre : sous-titre » devient un grand titre suivi d'un sous-titre.
function splitTitle(title: string) {
  const cut = title.match(/ ?: /);
  if (!cut || cut.index === undefined) return { main: title, sub: '' };
  const sub = title.slice(cut.index + cut[0].length);
  return { main: title.slice(0, cut.index), sub: sub.charAt(0).toUpperCase() + sub.slice(1) };
}

function Photo({ alt, src, wide }: { alt: string; src: string; wide: boolean }) {
  return (
    <figure className={wide ? 'my-14 md:my-20' : 'mx-auto my-14 max-w-5xl md:my-20 md:px-8'}>
      <img
        src={photo(src, wide ? 2000 : 1600)}
        alt={alt}
        loading="lazy"
        className={`w-full object-cover ${wide ? 'object-center' : 'object-[center_25%]'} ${wide ? 'aspect-[4/3] md:aspect-auto md:h-[82vh]' : 'aspect-[4/3] md:aspect-[3/2]'}`}
      />
      <figcaption className={`mt-3 px-5 text-sm text-ibms-slate ${wide ? 'md:px-8' : 'md:px-0'}`}>
        {alt}.{src.includes('pexels.com') && <span className="opacity-80"> Photo : Pexels</span>}
      </figcaption>
    </figure>
  );
}

// « ## » : intertitre, « > » : phrase forte, « ![texte](adresse) » : image, « 1. » : étape.
function Block({ text, lead, wide, lang }: { text: string; lead: boolean; wide: boolean; lang: Lang }) {
  const image = text.match(IMAGE);
  if (image) return <Photo alt={image[1]} src={image[2]} wide={wide} />;

  const step = text.match(STEP);
  if (step) {
    return (
      <div className={column}>
        <div className="flex gap-5 border-t border-ibms-ink/15 py-5 md:gap-8">
          <span className="w-9 shrink-0 font-serif text-5xl leading-[0.9] text-ibms-blue md:w-12 md:text-6xl md:leading-[0.85]">{step[1]}</span>
          <p className="font-reading text-[1.1875rem] leading-[1.6] text-ibms-ink md:text-xl md:leading-[1.6]">{typo(step[2], lang)}</p>
        </div>
      </div>
    );
  }
  if (text.startsWith('## ')) {
    return <h2 className={`${column} mb-5 mt-14 text-balance font-serif text-[2.375rem] leading-[1.05] tracking-[-0.01em] text-ibms-ink md:mt-20 md:text-[3.25rem]`}>{typo(text.slice(3), lang)}</h2>;
  }
  if (text.startsWith('> ')) {
    return (
      <blockquote className="mx-auto my-14 max-w-4xl px-5 text-center md:my-20 md:px-8">
        <span className="mx-auto mb-7 block h-1 w-16 bg-ibms-blue" aria-hidden="true" />
        <p className="text-balance font-serif text-[2.5rem] italic leading-[1.08] text-ibms-blue md:text-[4rem]">{typo(text.slice(2), lang)}</p>
      </blockquote>
    );
  }
  if (/^Sources? ?: /.test(text)) {
    return (
      <div className={column}>
        <p className="mt-14 border-t border-ibms-ink/15 pt-5 text-sm leading-relaxed text-ibms-slate">{text}</p>
      </div>
    );
  }
  return (
    <div className={column}>
      <p className={`mb-6 font-reading text-[1.1875rem] leading-[1.7] text-ibms-ink md:text-[1.3125rem] md:leading-[1.7] ${lead ? 'article-lead' : ''}`}>{typo(text, lang)}</p>
    </div>
  );
}

function Progress() {
  const [value, setValue] = useState(0);
  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setValue(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);
  return <div className="fixed left-0 top-0 z-[55] h-1 w-full origin-left bg-ibms-cyanLight" style={{ transform: `scaleX(${value})` }} aria-hidden="true" />;
}

// Texte lu à voix haute : sans les images, les sources ni les signes de mise en page.
// Découpé en phrases, car certains navigateurs coupent les longues lectures.
function spoken(title: string, excerpt: string, content: string[]) {
  return [title, excerpt, ...content.filter((text) => !IMAGE.test(text) && !/^Sources? ?: /.test(text))]
    .map((text) => text.replace(/^(## |> )/, '').replace(/^(\d)\. /, '$1, '))
    .flatMap((text) => text.match(/[^.!?]+(?:[.!?]+(?=\s|$)|[.!?]+|$)[»"]?\s*/g) ?? [text])
    .map((text) => text.trim())
    .filter((text) => /[\p{L}\d]/u.test(text));
}

// La voix est celle du téléphone ou de l'ordinateur : gratuite, sans fichier à charger.
function Listen({ parts, lang }: { parts: string[]; lang: Lang }) {
  const [state, setState] = useState<'idle' | 'playing' | 'paused' | 'error'>('idle');
  const position = useRef(0);
  const run = useRef(0);
  const t = labels[lang];
  const button = 'inline-flex h-11 items-center gap-2 rounded-full border border-ibms-ink/20 px-4 text-sm font-semibold text-ibms-ink transition-colors hover:border-ibms-blue hover:text-ibms-blue';

  const halt = () => {
    run.current += 1;
    window.speechSynthesis?.cancel();
  };
  useEffect(() => {
    window.speechSynthesis?.getVoices();
    return () => {
      run.current += 1;
      window.speechSynthesis?.cancel();
    };
  }, []);

  const speak = (id: number) => {
    if (id !== run.current) return;
    if (position.current >= parts.length) {
      position.current = 0;
      setState('idle');
      return;
    }
    const sentence = new SpeechSynthesisUtterance(parts[position.current]);
    sentence.lang = lang === 'fr' ? 'fr-FR' : 'en-GB';
    const voice = window.speechSynthesis.getVoices().find((v) => v.lang.toLowerCase().startsWith(lang));
    if (voice) sentence.voice = voice;
    sentence.onend = () => {
      if (id !== run.current) return;
      position.current += 1;
      speak(id);
    };
    sentence.onerror = () => {
      if (id === run.current) setState('error');
    };
    window.speechSynthesis.speak(sentence);
  };
  const play = () => {
    if (!('speechSynthesis' in window)) {
      setState('error');
      return;
    }
    halt();
    setState('playing');
    speak(run.current);
  };
  // La pause reprend au début de la phrase : c'est plus fiable sur Android.
  const pause = () => {
    halt();
    setState('paused');
  };
  const stop = () => {
    halt();
    position.current = 0;
    setState('idle');
  };

  return (
    <>
      <button type="button" className={button} onClick={state === 'playing' ? pause : play}>
        {state === 'playing' ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        {state === 'playing' ? t.pause : state === 'paused' ? t.resume : t.listen}
      </button>
      {(state === 'playing' || state === 'paused') && (
        <button type="button" className={button} onClick={stop}>
          <Square className="h-4 w-4" />{t.stop}
        </button>
      )}
      {state === 'error' && <p role="status" className="w-full text-sm text-ibms-slate">{t.noVoice}</p>}
    </>
  );
}

function Share({ article, title, lang, post }: { article: Article; title: string; lang: Lang; post?: string }) {
  const [copied, setCopied] = useState(false);
  const [postCopied, setPostCopied] = useState(false);
  const t = labels[lang];
  const url = `https://ibms.sn${articlePath(article)}${lang === 'en' ? '?lang=en' : ''}`;
  const button = 'inline-flex h-11 items-center gap-2 rounded-full border border-ibms-ink/20 px-4 text-sm font-semibold text-ibms-ink transition-colors hover:border-ibms-blue hover:text-ibms-blue';
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };
  // LinkedIn ne reprend pas toujours le texte prérempli (surtout sur téléphone) : on le copie aussi.
  const copyPost = () => {
    if (!post) return;
    navigator.clipboard?.writeText(post).then(() => setPostCopied(true), () => setPostCopied(false));
  };
  const linkedin = post
    ? `https://www.linkedin.com/feed/?shareActive=true&text=${encodeURIComponent(post)}`
    : `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;
  return (
    <div>
      <div className="flex flex-wrap gap-2">
        <a className={button} target="_blank" rel="noopener noreferrer" href={`https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`}>WhatsApp</a>
        <a className={button} target="_blank" rel="noopener noreferrer" href={linkedin} onClick={copyPost}>
          <Linkedin className="h-4 w-4" />LinkedIn
        </a>
        <button type="button" className={button} onClick={copy}>
          {copied ? <Check className="h-4 w-4" /> : <Link2 className="h-4 w-4" />}{copied ? t.copied : t.copy}
        </button>
      </div>
      <p role="status" className={postCopied ? 'mt-3 max-w-sm text-sm text-ibms-slate' : 'sr-only'}>{postCopied && t.linkedin}</p>
    </div>
  );
}

export function MagazineArticle({ article }: { article: Article }) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [params, setParams] = useSearchParams();
  const extras = article.slug ? articleExtras[article.slug] : undefined;
  const lang: Lang = extras?.en && params.get('lang') === 'en' ? 'en' : 'fr';
  const view = lang === 'en' && extras?.en ? { ...article, ...extras.en } : article;
  const t = labels[lang];

  const { main, sub } = splitTitle(view.title);
  const summary = splitTitle(view.excerpt);
  const images = view.content.filter((t) => IMAGE.test(t));
  // Même rubrique d'abord, puis les plus récents.
  const others = articles
    .filter((a) => a.num !== article.num)
    .sort((a, b) => Number(b.category === article.category) - Number(a.category === article.category))
    .slice(0, 3);

  return (
    <article lang={lang} className="bg-white pt-[13.9rem] sm:pt-[14.65rem]">
      <Progress />

      <header className="flex flex-col lg:grid lg:min-h-[max(38rem,calc(100svh-14.65rem))] lg:grid-cols-2">
        <div className="relative order-2 aspect-[4/5] overflow-hidden bg-ibms-veil sm:aspect-[16/11] lg:aspect-auto">
          <img src={photo(article.image, 1600)} alt="" className="absolute inset-0 h-full w-full object-cover object-[center_25%]" />
        </div>
        <div className="flex flex-col justify-center bg-[#183C78] px-5 py-9 text-white md:px-10 md:py-12 lg:px-14 lg:py-14 xl:px-20">
          {extras?.en && (
            <button
              type="button"
              lang={lang === 'fr' ? 'en' : 'fr'}
              onClick={() => setParams(lang === 'fr' ? { lang: 'en' } : {}, { replace: true, preventScrollReset: true })}
              className="mb-7 inline-flex h-11 items-center gap-2 self-start rounded-full bg-white px-5 text-sm font-semibold text-[#183C78] transition-opacity hover:opacity-90"
            >
              <Languages className="h-4 w-4" />{t.other}
            </button>
          )}
          <p className="mb-5 text-base font-bold text-white">{view.category}<span className="font-normal text-white/85"> · {view.readTime} {t.read}</span></p>
          <h1 className="text-balance font-sans text-[2.25rem] font-extrabold leading-[1.08] tracking-[-0.02em] text-white sm:text-[3.25rem] lg:text-[clamp(2.75rem,3.7vw,4.25rem)]">
            {main}
            {sub && <span className="sr-only"> : </span>}
            {sub && <span className="mt-5 block text-[1.5rem] font-bold leading-[1.2] tracking-normal text-ibms-cyanLight sm:text-[1.875rem] lg:mt-7">{sub}</span>}
          </h1>
        </div>
      </header>

      <div className={`${column} pb-12 pt-8 md:pb-16 lg:pt-20`}>
        <p className="text-pretty font-serif text-[1.75rem] leading-[1.22] text-ibms-ink md:text-[2.25rem] md:leading-[1.2]">
          {summary.sub && <strong className="mb-4 block font-sans text-[1.875rem] font-extrabold leading-[1.15] tracking-[-0.01em] text-ibms-blue md:text-[2.75rem]">{typo(summary.main, lang)}<span className="sr-only"> : </span></strong>}
          {typo(summary.sub || summary.main, lang)}
        </p>
        <div className="mt-9 flex flex-wrap items-end justify-between gap-x-8 gap-y-5 border-t border-ibms-ink/15 pt-6">
          <div>
            <p className="text-base font-bold text-ibms-ink">{t.by} {article.author}</p>
            {view.authorRole && <p className="text-base text-ibms-ink">{view.authorRole}</p>}
            <p className="mt-0.5 text-sm text-ibms-slate">{view.date}</p>
          </div>
          <Share key={lang} article={article} title={view.title} lang={lang} post={extras?.linkedin?.[lang]} />
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-2">
          <Listen key={lang} parts={spoken(view.title, view.excerpt, view.content)} lang={lang} />
          {extras?.pdf?.[lang] && (
            <a
              className="inline-flex h-11 items-center gap-2 rounded-full border border-ibms-ink/20 px-4 text-sm font-semibold text-ibms-ink transition-colors hover:border-ibms-blue hover:text-ibms-blue"
              href={extras.pdf[lang]}
              download={`${main.replace(/[\\/:*?"<>|]/g, '').trim()}.pdf`}
            >
              <Download className="h-4 w-4" />{t.download}
            </a>
          )}
        </div>
      </div>

      <div>
        {view.content.map((text, idx) => (
          <Fragment key={idx}>
            {idx > 0 && STEP.test(view.content[idx - 1]) && !STEP.test(text) && <div className="h-8" aria-hidden="true" />}
            <Block text={text} lead={idx === 0} wide={images.indexOf(text) % 2 === 1} lang={lang} />
          </Fragment>
        ))}
      </div>

      <div className={`${column} pb-20 pt-12 md:pb-28`}>
        <div className="flex flex-wrap items-center justify-between gap-5">
          <Link to="/formations" className="btn-primary">
            {t.courses}
            <ArrowRight className="h-5 w-5" />
          </Link>
          <Link to="/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-ibms-slate transition-colors hover:text-ibms-blue">
            <ArrowLeft className="h-4 w-4" />
            {t.back}
          </Link>
        </div>
      </div>

      <AuthorCard name={article.author} role={view.authorRole} lang={lang} />

      <ArticleNewsletter key={lang} lang={lang} source={view.title} />

      {others.length > 0 && (
        <section className="border-t border-ibms-ink/15 bg-ibms-cream py-16 md:py-24">
          <div className="mx-auto max-w-[88rem] px-5 md:px-10">
            <h2 className="mb-9 font-serif text-4xl text-ibms-ink md:mb-12 md:text-6xl">{t.next}</h2>
            <div className="grid gap-12 md:grid-cols-3 md:gap-8">
              {others.map((a, idx) => (
                <Reveal key={a.num} delay={idx * 80}>
                  <Link to={articlePath(a)} className="group block">
                    <div className="overflow-hidden bg-ibms-veil">
                      <img src={photo(a.image, 900)} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-ibms group-hover:scale-105" />
                    </div>
                    <p className="mt-5 text-sm font-bold text-ibms-blue">{a.category}</p>
                    <h3 className="mt-2 text-balance font-serif text-[2rem] leading-[1.08] text-ibms-ink transition-colors duration-300 group-hover:text-ibms-blue">{a.title}</h3>
                    <p className="mt-3 text-sm text-ibms-slate">{a.date}, {a.readTime}</p>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
