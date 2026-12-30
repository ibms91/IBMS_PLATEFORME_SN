import { ShadowEmbed } from '@/embeds/ShadowEmbed';
import html from '@/embeds/temoignages.html?raw';

export function Testimonials() {
  return <ShadowEmbed html={html} />;
}
