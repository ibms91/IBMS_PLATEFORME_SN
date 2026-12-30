import { ShadowEmbed } from '@/embeds/ShadowEmbed';
import html from '@/embeds/jeuEquipe.html?raw';
import { initJeuEquipe } from '@/embeds/jeux';

export function JeuEquipe() {
  return <ShadowEmbed html={html} init={initJeuEquipe} className="mt-14" />;
}
