import { Link } from 'react-router-dom';
import { ArrowRight, Clock } from 'lucide-react';
import { PageLayout } from '@/components/layout/PageLayout';
import { Reveal } from '@/components/ui/Reveal';
import { ShadowEmbed } from '@/embeds/ShadowEmbed';
import coursHtml from '@/embeds/cours.html?raw';
import { initCours } from '@/embeds/cours';
import { guides } from '@/data/site';

export function GuidesPage() {
  const categories = [...new Set(guides.map((guide) => guide.category))];
  return <PageLayout num="08" label="Ressources et cours gratuits" title={<>Ressources et <span className="text-ibms-cyan">cours gratuits.</span></>} intro="L’essentiel de chaque outil, en quelques minutes. À la fin, un quiz te dit ce que tu as retenu.">
    <ShadowEmbed html={coursHtml} init={initCours} />
    <section className="section-pad bg-white"><div className="container-ibms"><h2 className="mb-6 text-3xl font-extrabold text-ibms-ink">Les guides à lire</h2><div className="mb-10 flex flex-wrap gap-2">{categories.map((category) => <span key={category} className="rounded-full border border-ibms-veil bg-ibms-cream px-4 py-2 text-sm font-semibold text-ibms-slate">{category}</span>)}</div><div className="grid gap-6 md:grid-cols-2">{guides.map((guide, index) => <Reveal key={guide.num} delay={index * 70}><Link to={`/guides/${guide.num}`} className="group block overflow-hidden border border-ibms-veil bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-ibms-blue/5"><div className="relative h-56 overflow-hidden"><img src={guide.image} alt="" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" /><span className="absolute left-4 top-4 rounded-lg bg-white/90 px-3 py-1 text-xs font-bold text-ibms-blue">{guide.category}</span></div><div className="p-6"><div className="mb-3 flex items-center gap-2 text-xs text-ibms-slate"><Clock className="h-3.5 w-3.5" /> {guide.readTime} de lecture</div><h3 className="mb-3 text-xl font-extrabold text-ibms-ink group-hover:text-ibms-blue">{guide.title}</h3><p className="mb-5 text-sm leading-relaxed text-ibms-slate">{guide.desc}</p><span className="inline-flex items-center gap-2 text-sm font-bold text-ibms-blue">Lire le guide <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span></div></Link></Reveal>)}</div></div></section>
  </PageLayout>;
}
