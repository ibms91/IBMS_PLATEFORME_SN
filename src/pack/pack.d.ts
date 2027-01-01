declare module '@/pack/ressources.js' {
  export const COURS_SLUGS: string[];
  export function monterRessources(app: HTMLElement, slug: string, ancre?: string): void;
}
declare module '@/pack/dirigeants.js' {
  export const PAGE_DIRIGEANTS: string;
  export function monterDiagnostic(root: HTMLElement): void;
}
declare module '@/pack/orbite.js' {
  export const ORBITE: string;
}
