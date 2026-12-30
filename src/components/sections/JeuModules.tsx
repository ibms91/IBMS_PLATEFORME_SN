import { ShadowEmbed } from '@/embeds/ShadowEmbed';
import html from '@/embeds/jeuModules.html?raw';
import { initJeuModules } from '@/embeds/jeux';

export function JeuModules() {
  return <ShadowEmbed html={html} init={initJeuModules} />;
}
