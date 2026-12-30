import { useEffect } from 'react';
import { ShadowEmbed } from '@/embeds/ShadowEmbed';
import html from '@/embeds/moduleIA.html?raw';
import { initModuleIA } from '@/embeds/moduleIA';

/** Formation 13 : L'IA pour les hauts cadres et les dirigeants. */
export function ModuleIAPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return <ShadowEmbed html={html} init={initModuleIA} />;
}
