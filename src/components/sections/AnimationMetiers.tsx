import { ShadowEmbed } from '@/embeds/ShadowEmbed';
import html from '@/embeds/animationMetiers.html?raw';
import { initAnimationMetiers } from '@/embeds/animationMetiers';

export function AnimationMetiers() {
  return <ShadowEmbed html={html} init={initAnimationMetiers} />;
}
