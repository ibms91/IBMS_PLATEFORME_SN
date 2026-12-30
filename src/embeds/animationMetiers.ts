export function initAnimationMetiers(root: ShadowRoot) {
  const section = root.querySelector('.mt');
  const button = root.querySelector('.ps');
  button?.addEventListener('click', () => {
    const stopped = section?.classList.toggle('stop') ?? false;
    button.setAttribute('aria-pressed', String(stopped));
    button.textContent = stopped ? 'Relancer l’animation' : 'Mettre l’animation en pause';
  });
}
